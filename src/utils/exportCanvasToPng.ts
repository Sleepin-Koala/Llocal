import { writeFile, BaseDirectory } from '@tauri-apps/plugin-fs';

export const exportCanvasToPng = (canvas: HTMLCanvasElement , filename : string) => {
  canvas.toBlob(async (blob) => {
    if (!blob) return;

    console.log("ok")

    const bytes = new Uint8Array(await blob.arrayBuffer());

    await writeFile(filename, bytes, {
      baseDir: BaseDirectory.Picture,
    });
  }, 'image/png');
};