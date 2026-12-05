import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollTo, scrollToId } from '../lib/scroll'

// При открытии страницы скроллим наверх или к секции из хэша
export function useScrollToHash(): void {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      scrollTo(0, { immediate: true })
      return
    }
    const id = decodeURIComponent(hash.slice(1))
    const timer = window.setTimeout(() => scrollToId(id), 400)
    return () => window.clearTimeout(timer)
  }, [hash])
}
