import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import club from './src/content/club.json' with { type: 'json' };

const escapeAttr = (s: string): string => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escapeText = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// The browser tab's title and the search description come from club.json, so
// officers can change them in the panel. They are written into the page's
// HTML here, at build time, because search engines read the HTML as served.
function pageDetails(): Plugin {
  return {
    name: 'page-details-from-club-json',
    transformIndexHtml(html) {
      let out = html;
      if (club.pageTitle?.trim()) out = out.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeText(club.pageTitle!.trim())}</title>`);
      if (club.pageDescription?.trim()) {
        out = out.replace(/(<meta name="description" content=")[^"]*(")/, (_m, a: string, b: string) => `${a}${escapeAttr(club.pageDescription!.trim())}${b}`);
      }
      return out;
    },
  };
}

// Automatically discovers any drop-in anime video entrances (`public/intros/<code>.mp4`
// or `<code>.webm`) so adding a new rendered anime clip requires zero TypeScript edits.
function introVideosPlugin(): Plugin {
  const virtualId = 'virtual:intro-videos';
  const resolvedId = '\0virtual:intro-videos';
  const introsDir = path.resolve(process.cwd(), 'public/intros');

  function scan(): Record<string, { mp4?: string; webm?: string }> {
    const out: Record<string, { mp4?: string; webm?: string }> = {};
    if (!fs.existsSync(introsDir)) return out;
    for (const file of fs.readdirSync(introsDir)) {
      const m = /^([a-z0-9_-]+)\.(mp4|webm)$/i.exec(file);
      if (!m) continue;
      const code = m[1]!.toLowerCase();
      const ext = m[2]!.toLowerCase() as 'mp4' | 'webm';
      (out[code] ??= {})[ext] = file;
    }
    return out;
  }

  return {
    name: 'intro-videos-discovery',
    resolveId(id) {
      return id === virtualId ? resolvedId : null;
    },
    load(id) {
      if (id !== resolvedId) return null;
      return `export default ${JSON.stringify(scan())};`;
    },
    configureServer(server) {
      server.watcher.add(introsDir);
      const reload = (file: string): void => {
        if (!file.startsWith(introsDir) || !/\.(mp4|webm)$/i.test(file)) return;
        const mod = server.moduleGraph.getModuleById(resolvedId);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', reload);
      server.watcher.on('unlink', reload);
    },
  };
}

// Relative base so the same build works at mtguwt.github.io and at
// username.github.io/mtguwt without changes.
export default defineConfig({
  base: './',
  build: { target: 'es2022' },
  plugins: [pageDetails(), introVideosPlugin()],
});
