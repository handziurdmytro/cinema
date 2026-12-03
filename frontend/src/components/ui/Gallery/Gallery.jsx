import styles from "./Gallery.module.scss";

export function Gallery({ images }) {
  return (
    <ul className={styles.gallery}>
      {images.map((image) => (
        <li key={image.id} className={styles.item}>
          <img
            className={styles.image}
            src={image.src}
            alt={image.alt}
            width={300}
            height={300}
            loading="lazy"
          />
        </li>
      ))}
    </ul>
  );
}
