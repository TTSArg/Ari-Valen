import { useEffect, useRef, useState } from "react";

interface PortraitPhoto {
  src: string;
  alt: string;
}

interface DuoPortraitCarouselProps {
  photos: PortraitPhoto[];
  language: "es" | "en";
}

const signatures = {
  es: [
    "La técnica se entrena, la emoción se comparte.",
    "Jugamos, sentimos y contamos: cada tango es una historia.",
    "Donde terminan las palabras, habla el abrazo.",
    "Antes del primer paso, nos escuchamos.",
    "El tango es un idioma universal, y siempre hay lugar para uno más.",
  ],
  en: [
    "Technique is trained, emotion is shared.",
    "We play, we feel, we tell: every tango is a story.",
    "Where words end, the embrace speaks.",
    "Before the first step, we listen.",
    "Tango is a universal language, and there is always room for one more.",
  ],
};

export default function DuoPortraitCarousel({
  photos,
  language,
}: DuoPortraitCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [activePhoto, setActivePhoto] = useState<{
    src: string;
    alt: string;
    index: number;
  } | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 900px)");
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!activePhoto) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePhoto(null);
      if (event.key === "ArrowLeft") moveLightbox(-1);
      if (event.key === "ArrowRight") moveLightbox(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhoto]);

  const moveLightbox = (direction: -1 | 1) => {
    if (!activePhoto) return;
    const nextIndex = (activePhoto.index + direction + photos.length) % photos.length;
    const nextPhoto = photos[nextIndex];
    if (nextPhoto) setActivePhoto({ ...nextPhoto, index: nextIndex });
  };

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>(".duo-portrait-card"));
    if (!cards.length) return;

    const nextIndex = (activeIndex + direction + cards.length) % cards.length;

    setActiveIndex(nextIndex);

    if (mobile) {
      cards[nextIndex]?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    } else if (track) {
      track.scrollTo({
        left: cards[nextIndex]?.offsetLeft ?? 0,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".duo-portrait-card"));
    const card = cards[activeIndex];
    if (!card) return;

    if (mobile) {
      card.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    } else {
      track.scrollTo({
        left: card.offsetLeft,
        behavior: "smooth",
      });
    }
  }, [activeIndex, mobile]);

  if (!photos.length) return null;

  const label = language === "es" ? "Retratos de la dupla" : "Portraits of the duo";

  return (
    <div className="duo-carousel" aria-label={label}>
      <div className="duo-carousel-track" ref={trackRef}>
        {photos.slice(0, 8).map((photo, index) => (
          <article className="duo-portrait-card" key={photo.src}>
            <button
              aria-label={`${language === "es" ? "Ampliar" : "Expand"}: ${photo.alt}`}
              className="duo-portrait-open"
              onClick={() => setActivePhoto({ ...photo, index })}
              type="button"
            >
              <img alt={photo.alt} loading="lazy" src={photo.src} />
            </button>
            {index < signatures[language].length && (
              <p className="duo-portrait-signature">
                {signatures[language][index]}
              </p>
            )}
          </article>
        ))}
      </div>
      <button
        aria-label={language === "es" ? "Retrato anterior" : "Previous portrait"}
        className="duo-carousel-arrow duo-carousel-arrow-prev"
        onClick={() => move(-1)}
        type="button"
      >
        <span aria-hidden="true" className="carousel-chevron carousel-chevron-prev" />
      </button>
      <button
        aria-label={language === "es" ? "Siguiente retrato" : "Next portrait"}
        className="duo-carousel-arrow duo-carousel-arrow-next"
        onClick={() => move(1)}
        type="button"
      >
        <span aria-hidden="true" className="carousel-chevron carousel-chevron-next" />
      </button>
      {activePhoto && (
        <div
          aria-label={language === "es" ? "Imagen ampliada" : "Expanded image"}
          aria-modal="true"
          className="duo-carousel-lightbox"
          role="dialog"
        >
          <button
            aria-label={language === "es" ? "Cerrar imagen ampliada" : "Close expanded image"}
            className="duo-carousel-lightbox-close"
            onClick={() => setActivePhoto(null)}
            type="button"
          >
            ×
          </button>
          <figure className="duo-carousel-lightbox-figure">
            <img alt={activePhoto.alt} src={activePhoto.src} />
            {activePhoto.index < signatures[language].length && (
              <figcaption className="duo-carousel-lightbox-caption">
                {signatures[language][activePhoto.index]}
              </figcaption>
            )}
          </figure>
          <button
            aria-label={language === "es" ? "Imagen anterior" : "Previous image"}
            className="duo-carousel-lightbox-arrow duo-carousel-lightbox-arrow-prev"
            onClick={() => moveLightbox(-1)}
            type="button"
          >
            <span aria-hidden="true" className="lightbox-chevron" />
          </button>
          <button
            aria-label={language === "es" ? "Imagen siguiente" : "Next image"}
            className="duo-carousel-lightbox-arrow duo-carousel-lightbox-arrow-next"
            onClick={() => moveLightbox(1)}
            type="button"
          >
            <span aria-hidden="true" className="lightbox-chevron" />
          </button>
        </div>
      )}
    </div>
  );
}
