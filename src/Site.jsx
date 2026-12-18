import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import { pages } from './pages/registry.js'

const links = pages
  .filter((page) => page.indexable)
  .map(({ path, title, label = title }) => ({ path, label }))

function Site({ page }) {
  const isHome = page.path === '/'

  return (
    <div className="min-h-screen bg-[#faf8f5] font-sans text-gray-800">
      <Header
        layout={isHome ? 'overlay' : 'solid'}
        nameAs={isHome ? 'h1' : 'p'}
        links={links}
        currentPath={page.path}
      />
      <page.Component />
      <Footer />
    </div>
  )
}

export default Site
