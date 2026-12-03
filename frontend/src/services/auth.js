const USER_KEY = 'cinema:user'
const GOOGLE_SCRIPT_URL = 'https://accounts.google.com/gsi/client'

let scriptPromise = null

function loadGoogleScript() {
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = GOOGLE_SCRIPT_URL
      script.async = true
      script.onload = () => resolve(window.google)
      script.onerror = () => {
        scriptPromise = null
        script.remove()
        reject(new Error('Не вдалося завантажити вхід через Google'))
      }
      document.head.append(script)
    })
  }
  return scriptPromise
}

function parseCredential(credential) {
  const payload = credential.split('.')[1].replaceAll('-', '+').replaceAll('_', '/')
  const bytes = Uint8Array.from(atob(payload), (char) => char.charCodeAt(0))
  const { name, email, picture } = JSON.parse(new TextDecoder().decode(bytes))
  return { name, email, picture }
}

export function getUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY))
  } catch {
    return null
  }
}

export async function renderSignInButton(container, onSignIn) {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID
  if (!clientId) {
    throw new Error('Вхід не налаштовано')
  }

  const google = await loadGoogleScript()
  google.accounts.id.initialize({
    client_id: clientId,
    callback: ({ credential }) => {
      const user = parseCredential(credential)
      localStorage.setItem(USER_KEY, JSON.stringify(user))
      onSignIn(user)
    },
  })
  google.accounts.id.renderButton(container, {
    theme: 'filled_black',
    size: 'medium',
    shape: 'pill',
    text: 'signin',
    locale: 'uk',
  })
}

export function signOut() {
  localStorage.removeItem(USER_KEY)
  window.google?.accounts.id.disableAutoSelect()
}
