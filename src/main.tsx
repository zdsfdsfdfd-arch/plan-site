import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// шрифты лежат в сборке, а не грузятся с Google Fonts
import '@fontsource-variable/manrope'
import '@fontsource-variable/inter'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import './styles/index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
