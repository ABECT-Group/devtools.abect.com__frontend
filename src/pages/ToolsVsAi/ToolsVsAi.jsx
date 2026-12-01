import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import PageHeader     from '../../components/PageHeader/PageHeader'
import ContentSection from '../../components/ContentSection/ContentSection'
import Table          from '../../components/Table/Table'
import FAQ            from '../../components/FAQ/FAQ'
import JsonLd         from '../../components/JsonLd/JsonLd'
import { PAGE_TITLE, PAGE_DESC, PAGE_URL, OG_IMAGE, PUBLISHED, PUBLISHED_TXT } from './data/helmet'
import { jsonLdArticle, jsonLdFaq, jsonLdBreadcrumb } from './data/jsonld'
import { H1, SUBTITLE, RETIRED_NOTE, INTRO, SECTIONS, FAQ as FAQ_ITEMS } from './data/content'
import './ToolsVsAi.scss'

// **bold** and [label](/route). Internal routes go through <Link> so the
// article navigates client-side like the sidebar does.
function renderText(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      return <Link key={i} to={link[2]} className="ToolsVsAi__link">{link[1]}</Link>
    }
    return part
  })
}

function renderBlock(block, i) {
  if (block.type === 'p')  return <p key={i} className="ContentSection__text">{renderText(block.text)}</p>
  if (block.type === 'h3') return <h3 key={i} className="ContentSection__subsection-title">{block.text}</h3>
  if (block.type === 'ul') return (
    <ul key={i} className="ContentSection__list">
      {block.items.map((item, j) => <li key={j}>{renderText(item)}</li>)}
    </ul>
  )
  if (block.type === 'table') return (
    <Table key={i} columns={block.headers}>
      {block.rows.map((row, j) => (
        <tr key={j}>
          <th scope="row">{row[0]}</th>
          {row.slice(1).map((cell, k) => <td key={k}>{cell}</td>)}
        </tr>
      ))}
    </Table>
  )
  return null
}

export default function ToolsVsAi() {
  return (
    <main className="ToolsVsAi">
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESC} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESC} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="article:published_time" content={PUBLISHED} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESC} />
        <meta name="twitter:image" content={OG_IMAGE} />
      </Helmet>

      <JsonLd data={jsonLdArticle} />
      <JsonLd data={jsonLdBreadcrumb} />
      <JsonLd data={jsonLdFaq} />

      <PageHeader title={H1} subtitle={SUBTITLE} />

      <p className="ToolsVsAi__meta">
        By <Link to="/about" className="ToolsVsAi__link">Roman Popovych</Link>
        {' · '}
        <time dateTime={PUBLISHED}>{PUBLISHED_TXT}</time>
      </p>

      <aside className="ToolsVsAi__note">
        {RETIRED_NOTE}{' '}
        <Link to="/changelog#01-12-2026" className="ToolsVsAi__link">Read the changelog entry →</Link>
      </aside>

      <div className="ToolsVsAi__intro">
        {INTRO.map((text, i) => <p key={i} className="ContentSection__text">{renderText(text)}</p>)}
      </div>

      {SECTIONS.map(section => (
        <ContentSection key={section.heading} title={section.heading}>
          {section.blocks.map(renderBlock)}

          {section.tools && (
            <div className="ToolsVsAi__tools">
              <p className="ToolsVsAi__tools-label">Try it in the browser</p>
              <div className="ToolsVsAi__tools-grid">
                {section.tools.map(tool => (
                  <Link key={tool.to} to={tool.to} className="ToolsVsAi__tool">
                    <span className="ToolsVsAi__tool-name">{tool.name} →</span>
                    <span className="ToolsVsAi__tool-desc">{tool.desc}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </ContentSection>
      ))}

      <FAQ items={FAQ_ITEMS} />
    </main>
  )
}
