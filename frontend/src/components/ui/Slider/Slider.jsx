import { useEffect, useState } from "react";
import { Link } from "react-router";
import styles from "./Slider.module.scss";

export function Slider({ slides, interval = 5000 }) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const showNext = () => setCurrent((index) => (index + 1) % slides.length);
  const showPrev = () =>
    setCurrent((index) => (index - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (isPaused || slides.length < 2) return undefined;

    const timer = setInterval(() => {
      setCurrent((index) => (index + 1) % slides.length);
    }, interval);

    return () => clearInterval(timer);
  }, [isPaused, slides.length, interval]);

  return (
    <section
      className={styles.slider}
      aria-roledescription="carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className={styles.track}
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <Link
            key={slide.id}
            to={`/movies/${slide.id}`}
            className={styles.slide}
            style={{
              backgroundImage: `linear-gradient(90deg, rgb(0 0 0 / 70%), transparent 70%), url(${slide.image})`,
            }}
            aria-hidden={index !== current}
            tabIndex={index === current ? 0 : -1}
          >
            <span className={styles.subtitle}>{slide.subtitle}</span>
            <span className={styles.title}>{slide.title}</span>
          </Link>
        ))}
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            className={`${styles.arrow} ${styles.prev}`}
            onClick={showPrev}
            aria-label="Попередній слайд"
          >
            ‹
          </button>
          <button
            type="button"
            className={`${styles.arrow} ${styles.next}`}
            onClick={showNext}
            aria-label="Наступний слайд"
          >
            ›
          </button>

          <div className={styles.dots}>
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={
                  index === current
                    ? `${styles.dot} ${styles.activeDot}`
                    : styles.dot
                }
                onClick={() => setCurrent(index)}
                aria-label={`Слайд ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
