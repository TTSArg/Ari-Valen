import type { CloudinaryPhoto } from "@/content/landing";

const cloudName = import.meta.env.PUBLIC_CLOUDINARY_CLOUD_NAME;

export function cloudinaryImage(photo?: CloudinaryPhoto, width = 1400): string | undefined {
  if (!photo?.publicId || !cloudName) return undefined;
  const publicId = photo.publicId.replace(/^\/+/, "");
  return `https://res.cloudinary.com/${cloudName}/image/upload/f_webp,q_auto,w_${width},c_limit/${publicId}`;
}
