import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import './PromoBanner.scss'

/**
 * Cross-promotion for Abect Web Studio, the agency side of the same brand.
 *
 * Deliberately NOT framed as advertising: the tools are free and stay free,
 * and this is the same person offering paid development work. The copy says
 * exactly that, because several pages promise "no ads" and that promise is
 * about third-party ad networks, not about linking to your own services.
 *
 * It appears in exactly two places:
 *   placement="top"     the home page, above everything (mounted by Layout)
 *   placement="inline"  every tool page, in the gap ToolSection leaves
 *                       between the tool itself and the article under it
 *                       (mounted by ToolSection, so no page has to remember)
 * Nowhere else — not /about, /changelog, the legal pages or the /ai article.
 *
 * The block is a visual quote of agency.abect.com's home hero
 * (AgencyAbect/frontend: Hero.scss, PageHero.scss, ArrowButton.scss): black
 * ground, vertical stripes, one blue radial glow low and centred, a #000248
 * band along the bottom edge, oversized uppercase headline, the blue pill
 * with a glass arrow circle hanging off its right edge, the hand holding the
 * laptop, and their intro cascade. Everything except the laptop is CSS — the
 * agency already serves the stripes as a gradient token, and their glow SVG
 * is a blurred circle a radial-gradient can match.
 *
 * KEPT OUT OF THE PRERENDERED HTML. The build renders every route to static
 * HTML, and this block has no business being in it: it would put the same
 * 40 words of boilerplate and the same cross-domain link into 56 indexed
 * pages. So the contents mount only after hydration — but the <aside> and
 * its background DO render on the server, at full height. That part is not
 * optional: filling an empty gap after hydration is one thing, creating the
 * gap after hydration is a 280px layout shift on every page, and CLS is a
 * ranking signal in a way that boilerplate is not. Reserving the space is
 * what makes this an SEO win instead of an SEO loss.
 *
 * The consequence to be aware of: the link is invisible to crawlers, so it
 * passes nothing to agency.abect.com. That is the deal — no risk, no credit.
 *
 * Constraints that matter and should survive any restyling:
 *   - no <h1>–<h6>: on the home page this renders BEFORE the page's own <h1>
 *     in document order, so a heading here would break the outline. __title
 *     only looks like a heading; it is a <p>
 *   - no web font, and no image beyond the laptop
 *   - fixed height, no dismiss button — see the layout-shift note above
 *   - it stays black in both themes on purpose — it is a quote of another
 *     site's brand, not a surface of this one
 */

// Hydration flag. useSyncExternalStore is the sanctioned way to render
// something on the client only: the server snapshot is false, the client
// snapshot is true, and React re-renders once after hydrating instead of
// warning about a mismatch. Declared at module scope so the subscribe
// callback keeps a stable identity across renders.
const NEVER_CHANGES = () => () => {}
const ON_CLIENT = () => true
const ON_SERVER = () => false

const HREF = 'https://agency.abect.com/en/calculator'

const CTA = 'Estimate your project'

// Lifted from the agency's /icons/arrow-36.svg so it costs no request here.
function ArrowIcon() {
  return (
    <svg viewBox="0 0 36 36" width="36" height="36" focusable="false" aria-hidden="true">
      <rect width="36" height="36" rx="18" fill="#255cfc" fillOpacity="0.2" />
      <path
        d="M13 22L13.6247 22.7809L23.6247 14.7809L23 14L22.3753 13.2191L12.3753 21.2191L13 22ZM23.9939 14.1104C24.0549 13.5615 23.6593 13.0671 23.1104 13.0061L14.1655 12.0122C13.6166 11.9512 13.1222 12.3468 13.0612 12.8957C13.0002 13.4446 13.3957 13.939 13.9446 14L21.8957 14.8835L21.0122 22.8345C20.9512 23.3834 21.3468 23.8778 21.8957 23.9388C22.4446 23.9998 22.939 23.6043 23 23.0554L23.9939 14.1104Z"
        fill="#ffffff"
      />
    </svg>
  )
}

export default function PromoBanner({ placement = 'inline' }) {
  const ref = useRef(null)
  const [revealed, setRevealed] = useState(false)
  const hydrated = useSyncExternalStore(NEVER_CHANGES, ON_CLIENT, ON_SERVER)

  // The intro cascade is a load-time CSS animation, which is right at the top
  // of the home page and useless halfway down a tool page — by the time the
  // reader scrolls that far it finished long ago, unseen. So below the fold
  // the cascade waits for the block to come into view.
  //
  // Same shape as the agency's ScrollReveal, including its one subtle rule:
  // a block that is ALREADY on screen when the page loads is left alone. The
  // markup is prerendered and therefore already painted, so starting the
  // cascade now would blink it out and fade it back in.
  //
  // Nothing is hidden until this runs, so no-JS and pre-hydration readers see
  // the finished banner rather than an empty box.
  useEffect(() => {
    if (placement !== 'inline') return undefined

    const el = ref.current
    if (!el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    if (!('IntersectionObserver' in window)) return undefined
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return undefined

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      // Start as soon as it clears the bottom edge of the screen.
      { rootMargin: '0px 0px -2% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [placement])

  // utm instead of a JS event: analytics here are consent-gated, and these
  // land in the agency's own analytics with no script and no consent needed.
  const href = `${HREF}?utm_source=devtools&utm_medium=banner&utm_campaign=${placement}`

  const animate = placement === 'top' || revealed
  const className = `PromoBanner PromoBanner--${placement}${animate ? ' PromoBanner--animate' : ''}`

  // The shell and its painted ground ship in the static HTML so the space is
  // held; everything with words or a URL in it waits for the client.
  return (
    <aside
      ref={ref}
      className={className}
      aria-label={hydrated ? 'Abect Web Studio' : undefined}
    >
      <span className="PromoBanner__bg" aria-hidden="true" />

      {hydrated && (
        <>
          {/* The agency's hand-and-laptop shot, decorative — hence the empty
              alt. Two sizes: on the home page it carries a 227px slot, on a
              phone it runs nearly half the width, and srcset picks per width
              and DPR. Eager on the home page, lazy on a tool page, where it
              starts well below the fold. */}
          <span className="PromoBanner__visual" aria-hidden="true">
            <img
              className="PromoBanner__laptop"
              src="/image/agency-laptop.webp"
              srcSet="/image/agency-laptop-sm.webp 420w, /image/agency-laptop.webp 566w"
              sizes="(max-width: 767px) 50vw, 227px"
              width="566"
              height="659"
              alt=""
              loading={placement === 'top' ? 'eager' : 'lazy'}
              decoding="async"
            />
          </span>

          <p className="PromoBanner__eyebrow">Abect Web Studio</p>

          {/* A <p>, never a heading — see the note at the top of this file. */}
          <p className="PromoBanner__title">Need the site itself built?</p>

          <p className="PromoBanner__text">
            These tools are free, with no account and no limits — and that is not going to
            change. Building the websites is my day job: landing pages, corporate sites, online
            stores and web apps.
          </p>

          <a className="PromoBanner__cta" href={href} target="_blank" rel="noopener">
            <span className="PromoBanner__cta-label">{CTA}</span>
            <span className="PromoBanner__cta-arrow">
              <ArrowIcon />
            </span>
          </a>
        </>
      )}
    </aside>
  )
}
