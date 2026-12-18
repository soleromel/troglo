import App from '../App.jsx'

export const pages = [{ path: '/', Component: App }]

export const findPage = (pathname) => {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  return pages.find((page) => page.path === path) ?? pages[0]
}
