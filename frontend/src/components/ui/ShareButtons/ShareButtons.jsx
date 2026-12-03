import styles from './ShareButtons.module.scss'

function getShareLinks(url, text) {
  const encodedUrl = encodeURIComponent(url)
  const encodedText = encodeURIComponent(text)

  return [
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { name: 'Telegram', href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}` },
    { name: 'X', href: `https://x.com/intent/post?url=${encodedUrl}&text=${encodedText}` },
  ]
}

export function ShareButtons({ text }) {
  return (
    <div className={styles.share}>
      <span className={styles.label}>Поділитися:</span>
      {getShareLinks(window.location.href, text).map((link) => (
        <a
          key={link.name}
          className={styles.button}
          href={link.href}
          target="_blank"
          rel="noreferrer"
        >
          {link.name}
        </a>
      ))}
    </div>
  )
}
