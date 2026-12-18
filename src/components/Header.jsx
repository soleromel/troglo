import { gite } from '../data/gite.js'

const LAYOUTS = {
  overlay: 'absolute top-0 left-0 w-full z-20 bg-gradient-to-b from-black/60 to-transparent',
  solid: 'bg-troglo-dark',
}

// "overlay" sits on top of a full-screen hero image; "solid" precedes plain content.
function Header({ layout, nameAs: Name, links, currentPath }) {
  return (
    <header className={`${LAYOUTS[layout]} flex flex-wrap items-center gap-y-4 p-6 text-white`}>
      <div className="flex items-center">
        <img
          src={`${import.meta.env.BASE_URL}troglo-plume-logo.svg`}
          alt={`Logo ${gite.name}`}
          className="h-14 w-14 mr-4 filter invert"
        />
        <Name className="text-3xl font-bold font-serif tracking-wider drop-shadow-md">
          {gite.name}
        </Name>
      </div>
      {links.length > 1 && (
        <nav aria-label="Navigation principale" className="md:ml-auto">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            {links.map(({ path, label }) => (
              <li key={path}>
                <a
                  href={path}
                  aria-current={path === currentPath ? 'page' : undefined}
                  className="hover:underline aria-[current=page]:underline underline-offset-4"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

export default Header
