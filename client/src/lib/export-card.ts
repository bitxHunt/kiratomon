import { toBlob } from "html-to-image";

export const cardFileName = (name: string) =>
  `${
    name
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-|-$/g, "") || "card"
  }.png`;

export async function downloadCard(node: HTMLElement, name: string): Promise<void> {
  await document.fonts.ready;
  const blob = await toBlob(node, { pixelRatio: 2.5 });
  if (!blob) throw new Error("The card could not be turned into a picture.");

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = cardFileName(name);
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
