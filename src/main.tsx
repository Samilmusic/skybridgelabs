import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
// Hydrate only when the prerendered markup belongs to this exact URL
// (client-only sub-routes such as /demo/agents are rewritten to /demo).
const prerendered = root.dataset.path
const here = window.location.pathname.replace(/\/+$/, '') || '/'
if (root.hasChildNodes() && (prerendered === '*' || prerendered === here)) hydrateRoot(root, app)
else {
  root.innerHTML = ''
  createRoot(root).render(app)
}
