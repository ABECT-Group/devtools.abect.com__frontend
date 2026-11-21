import { useEffect, useRef, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Navigate, useLocation } from 'react-router-dom'
import FAQ from '../../components/FAQ/FAQ'
import PageHeader from '../../components/PageHeader/PageHeader'
import RelatedTools from '../../components/RelatedTools/RelatedTools'
import DropZone from '../../components/DropZone/DropZone'
import ToolSection from '../../components/ToolSection/ToolSection'
import ContentSection from '../../components/ContentSection/ContentSection'
import CodeBox from '../../components/CodeBox/CodeBox'
import Table from '../../components/Table/Table'
import ConvertFileTable from './components/ConvertFileTable/ConvertFileTable'
import FormatSelector from './components/FormatSelector/FormatSelector'
import { CONVERSIONS, FORMAT_CARD_DESC, QUALITY_STEP } from './data/content'
import {
  DEFAULT_QUALITY, FORMAT_LABELS, OUTPUT_EXT, OUTPUT_HAS_QUALITY, OUTPUT_MIME,
  SOURCE_ACCEPT,
} from './data/formats'
import { OG_IMAGE, buildHelmet } from './data/helmet'
import { buildJsonLdApp, buildJsonLdFaq, buildJsonLdHowTo } from './data/jsonld'
import { buildZip } from './utils/buildZip'
import { convertHeicImage } from './utils/convertHeicImage'
import { convertImage } from './utils/convertImage'
import { triggerDownload } from './utils/download'
import JsonLd from '../../components/JsonLd/JsonLd'
import './ImageConverter.scss'

function renderText(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/)
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**')
      ? <strong key={i}>{part.slice(2, -2)}</strong>
      : part
  )
}

// A finished result belongs to the quality it was encoded at, so changing the
// slider sends the file back to "ready" instead of leaving a stale blob that
// no longer matches what the row displays.
function withQuality(file, quality) {
  if (file.quality === quality) return file
  if (file.status === 'done') {
    return { ...file, quality, status: 'ready', resultBlob: null, resultSize: null }
  }
  return { ...file, quality }
}

export default function ImageConverter() {
  const { pathname } = useLocation()
  const slug = pathname.slice(1)           // '/png-to-jpg' → 'png-to-jpg'
  const config = CONVERSIONS[slug]

  const [files, setFiles] = useState([])
  // Seeds every newly added file; per-file sliders can still override it.
  const [globalQuality, setGlobalQuality] = useState(DEFAULT_QUALITY)
  const filesRef = useRef(files)
  // Synced after commit, not during render: a discarded concurrent render must
  // not leave the ref describing state that was never committed.
  useEffect(() => { filesRef.current = files })

  // Reset files when slug changes (user switches format)
  const prevSlugRef = useRef(slug)
  useEffect(() => {
    if (prevSlugRef.current !== slug) {
      filesRef.current.forEach(f => {
        if (f.previewUrl) URL.revokeObjectURL(f.previewUrl)
      })
      setFiles([])
      prevSlugRef.current = slug
    }
  }, [slug])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      filesRef.current.forEach(f => {
        if (f.previewUrl) URL.revokeObjectURL(f.previewUrl)
      })
    }
  }, [])

  if (!config) return <Navigate to="/png-to-jpg" replace />

  const mimeType   = OUTPUT_MIME[config.to]
  const ext        = OUTPUT_EXT[config.to]
  const hasQuality = OUTPUT_HAS_QUALITY[config.to]
  const fromLabel  = FORMAT_LABELS[config.from]
  const toLabel    = FORMAT_LABELS[config.to]

  const pageUrl = buildHelmet(slug)

  // ── File handlers ──────────────────────────────────────────────────────────

  function addFiles(newFiles) {
    const entries = Array.from(newFiles).map(file => {
      const isHeic = file.type === 'image/heic' || file.type === 'image/heif'
        || file.name.toLowerCase().endsWith('.heic') || file.name.toLowerCase().endsWith('.heif')
      return {
        id: crypto.randomUUID(),
        file,
        name: file.name,
        // A .heic picked from disk often arrives with an empty file.type, which
        // used to render as "UNKNOWN" on the HEIC routes.
        type: isHeic ? 'HEIC' : (file.type.split('/')[1]?.toUpperCase() || 'UNKNOWN'),
        originalSize: file.size,
        quality: globalQuality,
        status: 'ready',
        resultBlob: null,
        resultSize: null,
        previewUrl: isHeic ? null : URL.createObjectURL(file),
      }
    })
    setFiles(prev => [...prev, ...entries])
  }

  function handleDelete(id) {
    setFiles(prev => {
      const target = prev.find(f => f.id === id)
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl)
      return prev.filter(f => f.id !== id)
    })
  }

  function handleClearAll() {
    setFiles(prev => {
      prev.forEach(f => { if (f.previewUrl) URL.revokeObjectURL(f.previewUrl) })
      return []
    })
  }

  async function handleConvert(id) {
    const entry = filesRef.current.find(f => f.id === id)
    if (!entry || entry.status === 'converting') return

    setFiles(prev => prev.map(f => f.id === id ? { ...f, status: 'converting' } : f))

    try {
      // toBlob wants 0–1; PNG is lossless, so it gets no quality at all.
      const encodeQuality = hasQuality ? entry.quality / 100 : undefined
      const blob = config.from === 'heic'
        ? await convertHeicImage(entry.file, mimeType, encodeQuality)
        : await convertImage(entry.file, mimeType, encodeQuality)
      setFiles(prev => prev.map(f =>
        f.id === id ? { ...f, status: 'done', resultBlob: blob, resultSize: blob.size } : f
      ))
    } catch {
      setFiles(prev => prev.map(f =>
        f.id === id ? { ...f, status: 'error' } : f
      ))
    }
  }

  async function handleConvertAll() {
    const ids = filesRef.current
      .filter(f => f.status === 'ready' || f.status === 'error')
      .map(f => f.id)
    for (const id of ids) {
      await handleConvert(id)
    }
  }

  function handleQualityChange(id, quality) {
    setFiles(prev => prev.map(f => f.id === id ? withQuality(f, quality) : f))
  }

  function handleGlobalQualityChange(quality) {
    setGlobalQuality(quality)
    // Files mid-conversion keep the quality they started with; the rest follow.
    setFiles(prev => prev.map(f => f.status === 'converting' ? f : withQuality(f, quality)))
  }

  function handleDownload(id) {
    const entry = files.find(f => f.id === id)
    if (!entry?.resultBlob) return
    const baseName = entry.name.replace(/\.[^.]+$/, '')
    triggerDownload(entry.resultBlob, `${baseName}.${ext}`)
  }

  async function handleDownloadAll() {
    try {
      await buildZip(files, ext)
    } catch {
      // silently ignore zip errors
    }
  }

  // ── Render ─────────────────────────────────────────────────────────────────

  // The quality step applies only to the lossy outputs (JPG, WebP), so it is
  // spliced in after the "drop your files" step instead of being copy-pasted
  // into 15 of the 22 content configs. Both the visible <ol> and the HowTo
  // schema read from this one array, so they cannot drift apart.
  const howToSteps = hasQuality
    ? [config.howTo[0], QUALITY_STEP(toLabel), ...config.howTo.slice(1)]
    : config.howTo

  const jsonLdApp   = buildJsonLdApp(config, pageUrl, fromLabel, toLabel)
  const jsonLdHowTo = buildJsonLdHowTo({ ...config, howTo: howToSteps }, fromLabel, toLabel)
  const jsonLdFaq   = buildJsonLdFaq(config)

  const relatedItems = config.relatedSlugs
    .map(relSlug => {
      const rel = CONVERSIONS[relSlug]
      if (!rel) return null
      return { to: `/${relSlug}`, name: rel.h1, desc: rel.sub }
    })
    .filter(Boolean)

  return (
    <main className="ImageConverter">
      <Helmet>
        <title>{config.title}</title>
        <meta name="description" content={config.description} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={config.title} />
        <meta property="og:description" content={config.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={config.title} />
        <meta name="twitter:description" content={config.description} />
        <meta name="twitter:image" content={OG_IMAGE} />
      </Helmet>

      <JsonLd data={jsonLdApp} />
      <JsonLd data={jsonLdHowTo} />
      <JsonLd data={jsonLdFaq} />

      <PageHeader title={config.h1} subtitle={config.sub} />

      <ToolSection>
        <FormatSelector from={config.from} to={config.to} />
        <DropZone
          onFilesAdded={addFiles}
          accept={SOURCE_ACCEPT[config.from]}
          title={`Drop ${fromLabel} files here or click to select`}
          subtitle={config.from === 'heic'
            ? 'HEIC and HEIF files — drag & drop or click to select'
            : `${fromLabel} files — drag & drop or click to select, multiple files supported`}
        />
        {files.length > 0 && (
          <ConvertFileTable
            files={files}
            toLabel={toLabel}
            hasQuality={hasQuality}
            globalQuality={globalQuality}
            onGlobalQualityChange={handleGlobalQualityChange}
            onQualityChange={handleQualityChange}
            onConvert={handleConvert}
            onConvertAll={handleConvertAll}
            onDownload={handleDownload}
            onDownloadAll={handleDownloadAll}
            onDelete={handleDelete}
            onClearAll={handleClearAll}
          />
        )}
      </ToolSection>

      <ContentSection title={`How to convert ${fromLabel} to ${toLabel}`}>
        <ol className="ContentSection__steps">
          {howToSteps.map((step, i) => <li key={i}>{step}</li>)}
        </ol>
      </ContentSection>

      {(config.sections ?? [config.whatIs]).map((section, si) => (
        <ContentSection key={si} title={section.heading}>
          {section.blocks.map((block, i) => {
            if (block.type === 'p') {
              return <p key={i} className="ContentSection__text">{renderText(block.text)}</p>
            }
            if (block.type === 'h3') {
              return <h3 key={i} className="ContentSection__subsection-title">{block.text}</h3>
            }
            if (block.type === 'ul') {
              return (
                <ul key={i} className="ContentSection__list">
                  {block.items.map((item, j) => <li key={j}>{renderText(item)}</li>)}
                </ul>
              )
            }
            if (block.type === 'table') {
              return (
                <Table key={i} columns={block.headers}>
                  {block.rows.map((row, j) => (
                    <tr key={j}>{row.map((cell, k) => <td key={k}>{cell}</td>)}</tr>
                  ))}
                </Table>
              )
            }
            if (block.type === 'code') {
              return <CodeBox key={i} label={block.label} code={block.code} />
            }
            return null
          })}
        </ContentSection>
      ))}

      <FAQ items={config.faq} />

      <RelatedTools items={relatedItems} />
    </main>
  )
}
