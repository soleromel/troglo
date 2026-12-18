import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import Site from './Site.jsx'
import { notFoundPage, pages } from './pages/registry.js'

export { notFoundPage, pages }

export const render = (page) =>
  renderToString(
    <StrictMode>
      <Site page={page} />
    </StrictMode>,
  )
