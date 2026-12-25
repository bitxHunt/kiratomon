const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_SIDE = 1200;

/** Shrinks a chosen photo in the browser. Redrawing it also drops location data from the file. */
export async function readPicture(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Choose an image file.");
  if (file.size > MAX_FILE_BYTES) throw new Error("Choose a picture under 10 MB.");

  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error("This picture could not be opened. Try a JPG or PNG.");
  });
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d")!;
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  return canvas.toDataURL("image/jpeg", 0.86);
}
