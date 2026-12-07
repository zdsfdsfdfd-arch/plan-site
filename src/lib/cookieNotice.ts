export const COOKIE_NOTICE_EVENT = 'plan:cookie-notice'

// открывает сообщение о cookie заново, например по ссылке в подвале
export function reopenCookieNotice(): void {
  window.dispatchEvent(new Event(COOKIE_NOTICE_EVENT))
}
