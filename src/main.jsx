import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

if (new URLSearchParams(window.location.search).get('measure') === '1') {
  import('./lib/performance.js').then(({ measurePerformance }) => measurePerformance())
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)
const root = document.getElementById('root')
if (root.dataset.prerendered === 'true') hydrateRoot(root, app)
else createRoot(root).render(app)
