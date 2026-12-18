import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import Site from './Site.jsx'
import { findPage } from './pages/registry.js'

const root = document.getElementById('root')
const page = findPage(window.location.pathname)
const app = (
  <StrictMode>
    <Site page={page} />
  </StrictMode>
)

// The dev server serves index.html without prerendered content.
if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
