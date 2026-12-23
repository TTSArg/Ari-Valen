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
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 900px)");
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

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
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || paused) return;

    const interval = window.setInterval(() => {
      move(1);
    }, 7000);

    return () => window.clearInterval(interval);
  }, [activeIndex, mobile, paused]);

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
    <div
      className="duo-carousel"
      aria-label={label}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="duo-carousel-track" ref={trackRef}>
        {photos.slice(0, 8).map((photo, index) => (
          <article className="duo-portrait-card" key={photo.src}>
            <img alt={photo.alt} loading="lazy" src={photo.src} />
            {index < signatures[language].length && (
              <p className="duo-portrait-signature">
                {signatures[language][index]}
              </p>
            )}
          </article>
        ))}
      </div>
      {mobile && (
        <button
          aria-label={language === "es" ? "Siguiente retrato" : "Next portrait"}
          className="duo-carousel-arrow"
          onClick={() => move(1)}
          type="button"
        >
          <span aria-hidden="true">→</span>
        </button>
      )}
    </div>
  );
}
