import type { NavItem } from '../types'

export const mainNav: NavItem[] = [
  { label: 'Направления', to: '/#destinations' },
  { label: 'Туры', to: '/tours' },
  { label: 'О нас', to: '/#about' },
  { label: 'Почему PLAN', to: '/#why-plan' },
  { label: 'Отзывы', to: '/#reviews' },
  { label: 'FAQ', to: '/#faq' },
  { label: 'Контакты', to: '/#contacts' },
]

export const footerColumns: { title: string; links: NavItem[] }[] = [
  {
    title: 'Компания',
    links: [
      { label: 'О PLAN', to: '/about' },
      { label: 'Команда', to: '/about#team' },
      { label: 'Карьера', to: '/about#careers' },
      { label: 'Контакты', to: '/#contacts' },
    ],
  },
  {
    title: 'Путешествия',
    links: [
      { label: 'Направления', to: '/#destinations' },
      { label: 'Туры', to: '/tours' },
      { label: 'Истории', to: '/stories' },
    ],
  },
  {
    title: 'Помощь',
    links: [
      { label: 'FAQ', to: '/#faq' },
      { label: 'Оферта', to: '/offer' },
      { label: 'Условия возврата', to: '/refund' },
      { label: 'Персональные данные', to: '/privacy' },
      { label: 'Cookie', to: '/cookies' },
    ],
  },
]

// страницы с тёмной шапкой: навбар там сначала прозрачный
export const darkHeroRoutes = [/^\/$/, /^\/tours\/[^/]+$/, /^\/stories\/[^/]+$/]
