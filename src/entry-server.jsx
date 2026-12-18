import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import Site from './Site.jsx'
import { pages } from './pages/registry.js'

export { pages }

export const render = (page) =>
  renderToString(
    <StrictMode>
      <Site page={page} />
    </StrictMode>,
  )
