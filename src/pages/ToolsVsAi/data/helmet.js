import { BASE_URL, buildPageUrl } from '../../../config/site'

// Kept at /ai on purpose: this URL used to be the Lora AI assistant, and the
// article reuses its links and indexing instead of starting a new page cold.
export const SLUG       = 'ai'
export const PAGE_URL   = buildPageUrl(SLUG)
// No dedicated card yet — the old /ai image was a screenshot of the chat UI.
export const OG_IMAGE   = `${BASE_URL}/seo/og.jpg`
export const PAGE_TITLE = 'Claude Code or an Online Tool? When the Browser Wins | Abect'
export const PAGE_DESC  = 'Claude Code and Codex write code. For converting, compressing and encoding files, a browser tool is faster, exact and private. See when each one wins.'

export const PUBLISHED     = '2026-12-01'
export const PUBLISHED_TXT = 'December 1, 2026'
