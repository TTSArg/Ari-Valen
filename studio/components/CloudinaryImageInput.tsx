import { useState } from "react";
import { set, type StringInputProps } from "sanity";

interface CloudinaryUploadResult {
  public_id: string;
  secure_url: string;
  error?: { message?: string };
}

export function CloudinaryImageInput(props: StringInputProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const cloudName = import.meta.env.SANITY_STUDIO_CLOUDINARY_CLOUD_NAME as string | undefined;
  const uploadPreset = import.meta.env.SANITY_STUDIO_CLOUDINARY_UPLOAD_PRESET as string | undefined;
  const previewUrl =
    cloudName && props.value
      ? `https://res.cloudinary.com/${cloudName}/image/upload/f_webp,q_auto,w_500/${props.value}`
      : undefined;

  async function upload(file?: File) {
    if (!file) return;
    if (!cloudName || !uploadPreset) {
      setError("Configure SANITY_STUDIO_CLOUDINARY_CLOUD_NAME and SANITY_STUDIO_CLOUDINARY_UPLOAD_PRESET in studio/.env.local.");
      return;
    }

    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", uploadPreset);
      const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as CloudinaryUploadResult;
      if (!response.ok || !result.public_id) {
        throw new Error(result.error?.message ?? "Cloudinary image upload failed.");
      }
      props.onChange(set(result.public_id));
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Cloudinary image upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      {previewUrl && <img alt="" src={previewUrl} style={{ display: "block", maxWidth: 240, marginBottom: 12 }} />}
      <input
        accept="image/*"
        aria-label="Upload an image to Cloudinary"
        disabled={uploading}
        onChange={(event) => void upload(event.currentTarget.files?.[0])}
        type="file"
      />
      {uploading && <p>Uploading to Cloudinary…</p>}
      {error && <p role="alert" style={{ color: "var(--cardinality-critical-color)" }}>{error}</p>}
      <div style={{ marginTop: 8 }}>{props.renderDefault(props)}</div>
    </div>
  );
}
