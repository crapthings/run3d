import 'three-hex-tiling'
import '@/i18n'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from '@/app'
import '@/styles.css'

function reserveTabForGameControls (event) {
  if (event.key !== 'Tab') return
  if (!(event.target instanceof window.Element)) return
  if (event.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]')) return
  event.preventDefault()
}

window.addEventListener('keydown', reserveTabForGameControls)

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    window.removeEventListener('keydown', reserveTabForGameControls)
  })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
