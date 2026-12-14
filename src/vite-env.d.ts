/// <reference types="vite/client" />

declare module 'virtual:intro-videos' {
  export interface IntroVideoFiles {
    mp4?: string;
    webm?: string;
  }
  const introVideos: Record<string, IntroVideoFiles>;
  export default introVideos;
}

declare module 'node:fs' {
  export function existsSync(path: string): boolean;
  export function readdirSync(path: string): string[];
}

declare module 'node:path' {
  export function resolve(...segments: string[]): string;
}

declare const process: { cwd(): string };
