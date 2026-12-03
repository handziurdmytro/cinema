import { useEffect, useRef, useState } from 'react'
import { getUser, renderSignInButton, signOut } from '@/services/auth'
import styles from './UserMenu.module.scss'

export function UserMenu() {
  const [user, setUser] = useState(getUser)
  const [error, setError] = useState(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    if (user) return undefined

    let cancelled = false
    renderSignInButton(buttonRef.current, setUser).catch((signInError) => {
      if (!cancelled) setError(signInError.message)
    })

    return () => {
      cancelled = true
    }
  }, [user])

  const handleSignOut = () => {
    signOut()
    setUser(null)
  }

  if (user) {
    return (
      <div key="user" className={styles.user}>
        {user.picture && (
          <img
            className={styles.avatar}
            src={user.picture}
            alt=""
            width={32}
            height={32}
            referrerPolicy="no-referrer"
          />
        )}
        <span className={styles.name}>{user.name}</span>
        <button type="button" className={styles.signOut} onClick={handleSignOut}>
          Вийти
        </button>
      </div>
    )
  }

  if (error) {
    return <span className={styles.error}>{error}</span>
  }

  return <div key="sign-in" ref={buttonRef} className={styles.signIn} />
}
