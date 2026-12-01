import PromoBanner from '../PromoBanner/PromoBanner'
import './ToolSection.scss'

/**
 * The tool itself — the interactive part at the top of every tool page,
 * ruled off from the article below it.
 *
 * It also emits the Abect Web Studio banner as its next sibling, which is
 * why this renders a fragment rather than a bare <section>. That lands the
 * banner exactly between the tool and the first ContentSection on all ten
 * tool components — and therefore on all ~55 tool routes — from one place,
 * instead of ten identical edits that page eleven would forget. Pages that
 * are articles rather than tools (/about, /ai) have no ToolSection and so no
 * inline banner.
 */
export default function ToolSection({ children }) {
  return (
    <>
      <section className="ToolSection">{children}</section>
      <PromoBanner placement="inline" />
    </>
  )
}
