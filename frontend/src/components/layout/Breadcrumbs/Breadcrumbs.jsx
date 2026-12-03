import { Link, useMatches } from "react-router";
import styles from "./Breadcrumbs.module.scss";

export function Breadcrumbs() {
  const crumbs = useMatches().filter((match) => match.handle?.crumb);

  return (
    <nav className={styles.breadcrumbs} aria-label="Хлібні крихти">
      <ol className={styles.list}>
        {crumbs.map((match, index) => {
          const label = match.handle.crumb(match.params);
          const isLast = index === crumbs.length - 1;

          return (
            <li key={match.id} className={styles.item}>
              {isLast ? (
                <span aria-current="page">{label}</span>
              ) : (
                <Link to={match.pathname} className={styles.link}>
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
