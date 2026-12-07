import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { COOKIE_NOTICE_EVENT } from '../../lib/cookieNotice'

const STORAGE_KEY = 'plan-cookie-notice'
function wasClosed(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'closed'
  } catch {
    // хранилище может быть отключено, тогда просто показываем сообщение
    return false
  }
}

export function CookieNotice() {
  const [open, setOpen] = useState(() => !wasClosed())

  useEffect(() => {
    const reopen = () => setOpen(true)
    window.addEventListener(COOKIE_NOTICE_EVENT, reopen)
    return () => window.removeEventListener(COOKIE_NOTICE_EVENT, reopen)
  }, [])

  if (!open) return null

  const close = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, 'closed')
    } catch {
      // ничего страшного, покажем ещё раз при следующем визите
    }
    setOpen(false)
  }

  return (
    <section
      aria-label="Сообщение о cookie"
      className="fixed inset-x-3 bottom-3 z-[55] border border-line bg-paper p-5 shadow-soft sm:inset-x-auto sm:right-6 sm:bottom-6 sm:max-w-md"
    >
      <p className="text-sm text-ink-2">
        Мы не используем рекламные и аналитические cookie. В браузере сохраняется только отметка о том, что вы
        закрыли это сообщение. Фотографии загружаются с Unsplash.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="button"
          onClick={close}
          className="bg-ink px-5 py-2.5 font-display text-sm font-semibold text-paper transition-colors hover:bg-ocean"
        >
          Понятно
        </button>
        <Link to="/cookies" className="link-underline text-sm">
          Подробнее о cookie
        </Link>
      </div>
    </section>
  )
}
