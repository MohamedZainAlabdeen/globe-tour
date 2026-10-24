export type ImageAsset = { src: string; name: string };

/** Converts an import.meta.glob result into a naturally sorted list labelled by file name. */
export function loadImages(modules: Record<string, string>): ImageAsset[] {
  return Object.entries(modules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, src]) => ({
      src,
      name: (path.split("/").pop() ?? "")
        .replace(/\.[^.]+$/, "")
        .replace(/[-_]+/g, " "),
    }));
}
