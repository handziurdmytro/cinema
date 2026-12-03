import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs/Breadcrumbs'
import { Header } from '@/components/layout/Header/Header'
import { Sidebar } from '@/components/layout/Sidebar/Sidebar'
import styles from './Layout.module.scss'

export function Layout() {
  const { pathname } = useLocation()
  const contentRef = useRef(null)

  useEffect(() => {
    contentRef.current?.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className={styles.layout}>
      <Header />
      <div className={styles.body}>
        <Sidebar />
        <div className={styles.main}>
          <Breadcrumbs />
          <main ref={contentRef} className={styles.content}>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
