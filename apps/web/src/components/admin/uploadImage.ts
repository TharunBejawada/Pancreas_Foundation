const MAX_SIDE = 1600;
const MAX_BYTES = 1024 * 1024;

const encode = (canvas: HTMLCanvasElement, type: string) => new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.85));

/**
 * Shrinks the picture in the browser before sending it. Redrawing also drops
 * camera metadata such as the place a photo was taken.
 */
export async function uploadImage(file: File) {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) throw new Error("That file is not an image we can read.");
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

  let blob = await encode(canvas, "image/webp");
  // A browser that cannot write WebP returns PNG, which can be large for photos.
  if (!blob || blob.size > MAX_BYTES) blob = await encode(canvas, "image/jpeg");
  if (!blob || blob.size > MAX_BYTES) throw new Error("That image is still too large. Try a smaller one.");

  const response = await fetch("/api/admin/media", { method: "POST", headers: { "Content-Type": blob.type }, body: blob }).catch(() => null);
  const data = (await response?.json().catch(() => null)) as { src?: string; error?: string } | null;
  if (!response?.ok || !data?.src) throw new Error(data?.error ?? "The upload failed. Please try again.");
  return data.src;
}
