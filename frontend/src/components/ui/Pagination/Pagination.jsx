import styles from "./Pagination.module.scss";

export function Pagination({ currentPage, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav className={styles.pagination} aria-label="Сторінки">
      <button
        type="button"
        className={styles.button}
        disabled={currentPage === 1}
        onClick={() => onChange(currentPage - 1)}
      >
        ←
      </button>
      {pages.map((page) => (
        <button
          key={page}
          type="button"
          className={
            page === currentPage
              ? `${styles.button} ${styles.active}`
              : styles.button
          }
          aria-current={page === currentPage ? "page" : undefined}
          onClick={() => onChange(page)}
        >
          {page}
        </button>
      ))}
      <button
        type="button"
        className={styles.button}
        disabled={currentPage === totalPages}
        onClick={() => onChange(currentPage + 1)}
      >
        →
      </button>
    </nav>
  );
}
