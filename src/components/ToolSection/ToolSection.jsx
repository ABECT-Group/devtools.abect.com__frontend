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
 * instead of ten identical edits that page eleven would forget. /ai is the
 * one tool-ish page with no ToolSection, and it must not have the banner
 * anyway: it sizes its chat to the viewport and extra flow content would
 * push it off screen.
 */
export default function ToolSection({ children }) {
  return (
    <>
      <section className="ToolSection">{children}</section>
      <PromoBanner placement="inline" />
    </>
  )
}
