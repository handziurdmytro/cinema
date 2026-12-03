import { useState } from 'react'
import { NavLink } from 'react-router'
import { MAIN_MENU } from '@/constants/navigation'
import styles from './MainMenu.module.scss'

const getLinkClass = ({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)

export function MainMenu() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className={styles.nav} aria-label="Головне меню">
      <button
        type="button"
        className={styles.burger}
        aria-expanded={isOpen}
        aria-controls="main-menu"
        onClick={() => setIsOpen((value) => !value)}
      >
        {isOpen ? '✕' : '☰'}
        <span className="visually-hidden">Меню</span>
      </button>

      <ul
        id="main-menu"
        className={isOpen ? `${styles.menu} ${styles.open}` : styles.menu}
        onClick={(event) => {
          if (event.target.closest('a')) setIsOpen(false)
        }}
      >
        {MAIN_MENU.map((item) => (
          <li key={item.label} className={styles.item}>
            <NavLink to={item.to} end={item.to === '/'} className={getLinkClass}>
              {item.label}
              {item.children && <span className={styles.arrow}>▾</span>}
            </NavLink>
            {item.children && (
              <ul className={styles.submenu}>
                {item.children.map((child) => (
                  <li key={child.label}>
                    <NavLink to={child.to} end className={styles.sublink}>
                      {child.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
