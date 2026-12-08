import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Canlı sitede HTML önceden üretilmiş geliyor (prerender): React onu "canlandırır" (hydrate).
// Geliştirme modunda (npm run dev) ise kutu boş gelir, React sıfırdan çizer.
if (container.firstElementChild) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
