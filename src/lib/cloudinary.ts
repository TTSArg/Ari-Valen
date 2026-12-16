import type { CloudinaryPhoto } from "@/content/landing";

const cloudName = import.meta.env.PUBLIC_CLOUDINARY_CLOUD_NAME;

export function cloudinaryImage(photo?: CloudinaryPhoto, width = 1400, sharpen = 0): string | undefined {
  if (!photo?.publicId || !cloudName) return undefined;
  const publicId = photo.publicId.replace(/^\/+/, "");
  const sharpenEffect = sharpen > 0 ? `,e_sharpen:${sharpen}` : "";
  return `https://res.cloudinary.com/${cloudName}/image/upload/f_webp,q_auto,w_${width},c_limit${sharpenEffect}/${publicId}`;
}
