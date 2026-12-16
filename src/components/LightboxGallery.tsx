import { useEffect, useState } from "react";

interface GalleryPhoto {
  src: string;
  alt: string;
}

interface LightboxGalleryProps {
  photos: GalleryPhoto[];
}

export default function LightboxGallery({ photos }: LightboxGalleryProps) {
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    if (!activePhoto) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePhoto(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhoto]);

  if (!photos.length) return null;

  return (
    <>
      <div className="gallery-grid">
        {photos.map((photo) => (
          <button
            aria-label={photo.alt}
            className="gallery-image"
            key={photo.src}
            onClick={() => setActivePhoto(photo)}
            type="button"
          >
            <img alt={photo.alt} loading="lazy" src={photo.src} />
          </button>
        ))}
      </div>
      {activePhoto && (
        <div
          aria-label={activePhoto.alt}
          aria-modal="true"
          className="lightbox"
          onClick={() => setActivePhoto(null)}
          role="dialog"
        >
          <button
            aria-label="Close image"
            className="lightbox-close"
            onClick={() => setActivePhoto(null)}
            type="button"
          >
            ×
          </button>
          <img alt={activePhoto.alt} src={activePhoto.src} />
        </div>
      )}
    </>
  );
}
