import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import { pages } from './pages/registry.js'

const links = pages
  .filter((page) => page.indexable)
  .map(({ path, title, label = title }) => ({ path, label }))

function Site({ page }) {
  const isHome = page.path === '/'

  return (
    <div className="flex min-h-screen flex-col bg-[#faf8f5] font-sans text-gray-800">
      <Header
        layout={isHome ? 'overlay' : 'solid'}
        nameAs={isHome ? 'h1' : 'p'}
        links={links}
        currentPath={page.path}
      />
      {/* Grows so that the footer stays at the bottom of short pages. */}
      <div className="grow">
        <page.Component />
      </div>
      <Footer />
    </div>
  )
}

export default Site
