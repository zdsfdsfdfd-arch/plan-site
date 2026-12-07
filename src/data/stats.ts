import type { Stat } from '../types'
import { company } from './company'
import { getCountries, tours } from './tours'
import { overallRating } from './reviews'

export const stats: Stat[] = [
  { id: 'st-1', value: getCountries().length, label: 'стран в каталоге' },
  { id: 'st-2', value: tours.length, label: 'готовых маршрутов' },
  { id: 'st-3', value: new Date().getFullYear() - company.founded, suffix: ' лет', label: 'собираем путешествия' },
  { id: 'st-4', value: overallRating, decimals: 1, suffix: '/5', label: 'средняя оценка туров' },
]
