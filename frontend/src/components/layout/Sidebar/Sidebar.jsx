import { Link, useLocation } from 'react-router'
import { SIDEBAR_MENU } from '@/constants/navigation'
import styles from './Sidebar.module.scss'

function SidebarItem({ item, level, currentUrl }) {
  const className = `${styles.link} ${styles[`level${level}`]}`

  return (
    <li>
      {item.to ? (
        <Link
          to={item.to}
          className={item.to === currentUrl ? `${className} ${styles.active}` : className}
        >
          {item.label}
        </Link>
      ) : (
        <span className={`${className} ${styles.group}`}>{item.label}</span>
      )}
      {item.children && (
        <ul className={styles.list}>
          {item.children.map((child) => (
            <SidebarItem key={child.label} item={child} level={level + 1} currentUrl={currentUrl} />
          ))}
        </ul>
      )}
    </li>
  )
}

export function Sidebar() {
  const { pathname, search } = useLocation()
  const currentUrl = pathname + search

  return (
    <aside className={styles.sidebar}>
      <nav aria-label="Додаткове меню">
        <ul className={styles.list}>
          {SIDEBAR_MENU.map((item) => (
            <SidebarItem key={item.label} item={item} level={0} currentUrl={currentUrl} />
          ))}
        </ul>
      </nav>
    </aside>
  )
}
