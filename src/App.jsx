import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import './store/themeStore.js'
import Home from './pages/Home/Home'
import NotFound from './pages/NotFound/NotFound'
import CompressImage from './pages/CompressImage/CompressImage'
import MetaTagsGenerator from './pages/MetaTagsGenerator/MetaTagsGenerator'
import FaviconGenerator from './pages/FaviconGenerator/FaviconGenerator'
import QrCodeGenerator from './pages/QrCodeGenerator/QrCodeGenerator'
import ImageConverter from './pages/ImageConverter/ImageConverter'
import PrivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy'
import Terms from './pages/Terms/Terms'
import Changelog from './pages/Changelog/Changelog'
import WebPConverter from './pages/WebPConverter/WebPConverter'
import ImageToPixelArt from './pages/ImageToPixelArt/ImageToPixelArt'
import OGImageGenerator from './pages/OGImageGenerator/OGImageGenerator'
import JsonLdGenerator from './pages/JsonLdGenerator/JsonLdGenerator'
import ToolsVsAi from './pages/ToolsVsAi/ToolsVsAi'
import About from './pages/About/About'
import TextConverter from './pages/TextConverter/TextConverter'

const TEXT_CONVERTER_SLUGS = [
  'html-to-markdown', 'markdown-to-html',
  'html-to-jsx',      'jsx-to-html',
  'html-to-tsx',      'tsx-to-html',
  'json-to-csv',      'csv-to-json',
  'xml-to-json',      'json-to-xml',
  'yaml-to-json',     'json-to-yaml',
  'base64-encode',    'base64-decode',
]

const IMAGE_CONVERTER_SLUGS = [
  'png-to-jpg', 'webp-to-jpg', 'gif-to-jpg', 'bmp-to-jpg', 'avif-to-jpg', 'tiff-to-jpg',
  'jpg-to-png', 'jpeg-to-png', 'webp-to-png', 'gif-to-png', 'bmp-to-png', 'avif-to-png', 'tiff-to-png',
  'png-to-webp', 'jpg-to-webp', 'jpeg-to-webp', 'gif-to-webp', 'bmp-to-webp', 'avif-to-webp', 'tiff-to-webp',
  'heic-to-jpg', 'heic-to-webp',
]

const COMPRESS_SLUGS = ['compress-jpg', 'compress-png', 'compress-webp']

const QR_SLUGS = [
  'qr-code-generator',
  'text-to-qr-code-generator',
  'wifi-qr-code-generator',
  'vcard-qr-code-generator',
]

const SCHEMA_GENERATOR_SLUGS = [
  'product-schema-generator',
  'article-schema-generator',
  'faq-schema-generator',
  'organization-schema-generator',
  'local-business-schema-generator',
  'breadcrumb-schema-generator',
]

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="changelog" element={<Changelog />} />
        <Route path="about" element={<About />} />
        {TEXT_CONVERTER_SLUGS.map(slug => (
          <Route key={slug} path={slug} element={<TextConverter />} />
        ))}
        <Route path="meta-tags-generator" element={<MetaTagsGenerator />} />
        <Route path="og-image-generator" element={<OGImageGenerator />} />
        {SCHEMA_GENERATOR_SLUGS.map(slug => (
          <Route key={slug} path={slug} element={<JsonLdGenerator />} />
        ))}
        <Route path="ai" element={<ToolsVsAi />} />
        <Route path="favicon-generator" element={<FaviconGenerator />} />
        {QR_SLUGS.map(slug => (
          <Route key={slug} path={slug} element={<QrCodeGenerator />} />
        ))}
        <Route path="webp-converter" element={<WebPConverter />} />
        <Route path="image-to-pixel-art" element={<ImageToPixelArt />} />
        {IMAGE_CONVERTER_SLUGS.map(slug => (
          <Route key={slug} path={slug} element={<ImageConverter />} />
        ))}
        {COMPRESS_SLUGS.map(slug => (
          <Route key={slug} path={slug} element={<CompressImage />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
