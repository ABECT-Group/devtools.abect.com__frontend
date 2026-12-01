import { BASE_URL } from '../../../config/site'
import { ORGANIZATION_ID } from '../../../config/schema'
import { PAGE_URL, PAGE_TITLE, PAGE_DESC, OG_IMAGE, PUBLISHED } from './helmet'
import { H1, FAQ } from './content'

export const jsonLdArticle = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  'headline': H1,
  'name': PAGE_TITLE,
  'description': PAGE_DESC,
  'url': PAGE_URL,
  'mainEntityOfPage': PAGE_URL,
  'image': OG_IMAGE,
  'datePublished': PUBLISHED,
  'dateModified': PUBLISHED,
  'inLanguage': 'en',
  'author': {
    '@type': 'Person',
    'name': 'Roman Popovych',
    'url': `${BASE_URL}/about`,
  },
  'publisher': { '@id': ORGANIZATION_ID },
}

// Must match the <FAQ> rendered on the page — built from the same array.
export const jsonLdFaq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  'mainEntity': FAQ.map(item => ({
    '@type': 'Question',
    'name': item.question,
    'acceptedAnswer': { '@type': 'Answer', 'text': item.answer },
  })),
}

// /ai is not in tools.js any more, so Layout's tool breadcrumb skips it and the
// page declares its own trail, like /about does.
export const jsonLdBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  'itemListElement': [
    { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${BASE_URL}/` },
    { '@type': 'ListItem', 'position': 2, 'name': 'Tools vs AI', 'item': PAGE_URL },
  ],
}
