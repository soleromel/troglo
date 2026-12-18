import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { pages } from './pages/registry.js'

export { pages }

export const render = (page) =>
  renderToString(
    <StrictMode>
      <page.Component />
    </StrictMode>,
  )
