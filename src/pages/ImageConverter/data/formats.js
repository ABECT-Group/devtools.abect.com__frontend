export const FORMAT_LABELS = {
  jpg: 'JPG', jpeg: 'JPEG', png: 'PNG', webp: 'WebP',
  gif: 'GIF', bmp: 'BMP', avif: 'AVIF', tiff: 'TIFF', heic: 'HEIC',
}

export const FROM_OPTIONS = [
  { value: 'jpg',  label: 'JPG'  },
  { value: 'jpeg', label: 'JPEG' },
  { value: 'png',  label: 'PNG'  },
  { value: 'webp', label: 'WebP' },
  { value: 'gif',  label: 'GIF'  },
  { value: 'bmp',  label: 'BMP'  },
  { value: 'avif', label: 'AVIF' },
  { value: 'tiff', label: 'TIFF' },
  { value: 'heic', label: 'HEIC' },
]

export const TO_OPTIONS = [
  { value: 'jpg',  label: 'JPG'  },
  { value: 'png',  label: 'PNG'  },
  { value: 'webp', label: 'WebP' },
]

export const OUTPUT_MIME = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }
export const OUTPUT_EXT  = { jpg: 'jpg', png: 'png', webp: 'webp' }

/**
 * Whether the output encoder takes a quality argument at all. PNG is lossless
 * — canvas.toBlob ignores the third argument for image/png — so the 7
 * *-to-png routes hide the column instead of showing a slider that does
 * nothing. Mirrors `hasQuality` in CompressImage.
 */
export const OUTPUT_HAS_QUALITY = { jpg: true, png: false, webp: true }

/**
 * Seeds every newly added file; the per-row slider and the column-header
 * popover both override it. 92 is the figure every *-to-jpg and *-to-webp page
 * quotes as the default, so changing it means changing that copy too.
 */
export const DEFAULT_QUALITY = 92
export const MIN_QUALITY = 10
export const MAX_QUALITY = 100

/**
 * What the file picker offers per source format. The page title says "Drop PNG
 * files here", so the dialog should not list every image on the disk. Note this
 * only filters the picker — the drop target still accepts anything the browser
 * can decode, and the converter handles it, which is deliberate.
 */
export const SOURCE_ACCEPT = {
  jpg:  'image/jpeg,.jpg,.jpeg',
  jpeg: 'image/jpeg,.jpg,.jpeg',
  png:  'image/png,.png',
  webp: 'image/webp,.webp',
  gif:  'image/gif,.gif',
  bmp:  'image/bmp,.bmp',
  avif: 'image/avif,.avif',
  tiff: 'image/tiff,.tif,.tiff',
  heic: 'image/heic,image/heif,.heic,.heif',
}

export const DEFAULT_SLUG = 'png-to-jpg'
