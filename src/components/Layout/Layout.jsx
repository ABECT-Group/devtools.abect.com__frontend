import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import AuthModal from '../AuthModal/AuthModal'
import CookieConsent from '../CookieConsent/CookieConsent'
import Header from '../Header/Header'
import JsonLd from '../JsonLd/JsonLd'
import PromoBanner from '../PromoBanner/PromoBanner'
import Sidebar from '../Sidebar/Sidebar'
import { ORGANIZATION_SCHEMA, buildToolBreadcrumb } from '../../config/schema'
import './Layout.scss'

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { pathname, hash } = useLocation()

  // The router neither resets nor restores scroll on navigation, and the browser
  // only auto-scrolls to a #fragment on a real document load — never on a
  // client-side route change. Both behaviours therefore have to live here.
  //
  // This used to bail out whenever a hash was present, on the assumption that
  // the browser would handle it. It does not, so a link like
  // /changelog#21-11-2026 did neither thing: it landed on the new page still
  // scrolled to wherever the previous one was.
  useEffect(() => {
    if (hash) {
      // A malformed escape (a hand-typed or crawled "#%") makes
      // decodeURIComponent throw, and an uncaught throw in an effect takes the
      // whole tree down — there is no error boundary above this.
      let id = hash.slice(1)
      try {
        id = decodeURIComponent(id)
      } catch {
        id = hash.slice(1)
      }

      // The DOM is committed before any effect runs and no anchor target sits
      // behind a lazy boundary, so the element is present if it exists at all.
      const target = document.getElementById(id)
      if (target) {
        // scrollIntoView honours scroll-margin-top, which is what keeps the
        // target clear of the fixed header (see ChangelogCard.scss).
        target.scrollIntoView({ behavior: 'instant', block: 'start' })
        return
      }
      // A stale anchor — an entry that no longer exists — falls through to the
      // top rather than leaving the page at the previous route's offset.
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  // Site-wide structured data. Declared once here instead of in 50 page
  // components: the publisher entity on every page, and a Home › Tool
  // breadcrumb for every route registered in tools.js.
  const breadcrumb = buildToolBreadcrumb(pathname)

  // The only banner Layout mounts is the home page's, at the very top. Tool
  // pages get their own further down the page, emitted by ToolSection; no
  // other route gets one, so there is nothing here to exclude.
  const isHome = pathname === '/'

  useEffect(() => {
    if (!sidebarOpen) {
      return undefined
    }

    const scrollY = window.scrollY
    const previousBodyStyles = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
      touchAction: document.body.style.touchAction,
    }

    const previousHtmlOverflow = document.documentElement.style.overflow

    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    document.body.style.position = 'fixed'
    document.body.style.top = `-${scrollY}px`
    document.body.style.left = '0'
    document.body.style.right = '0'
    document.body.style.width = '100%'
    document.body.style.touchAction = 'none'

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow
      document.body.style.overflow = previousBodyStyles.overflow
      document.body.style.position = previousBodyStyles.position
      document.body.style.top = previousBodyStyles.top
      document.body.style.left = previousBodyStyles.left
      document.body.style.right = previousBodyStyles.right
      document.body.style.width = previousBodyStyles.width
      document.body.style.touchAction = previousBodyStyles.touchAction
      window.scrollTo(0, scrollY)
    }
  }, [sidebarOpen])

  return (
    <div className="Layout">
      <JsonLd data={ORGANIZATION_SCHEMA} />
      <JsonLd data={breadcrumb} />
      <Header
        isSidebarOpen={sidebarOpen}
        onMenuToggle={() => setSidebarOpen(prev => !prev)}
      />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="Layout__content">
        {isHome && <PromoBanner placement="top" />}
        <Outlet />
      </div>
      <CookieConsent />
      <AuthModal />
    </div>
  )
}
