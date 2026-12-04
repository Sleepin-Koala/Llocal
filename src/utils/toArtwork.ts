export function toArtworkSrc(artworkPath?: string | null): string | null {
  if (!artworkPath || artworkPath.trim() === '') {
    return null;
  }

  return artworkPath.replace(/\\/g, '/');
}