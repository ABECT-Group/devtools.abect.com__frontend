/**
 * Converts a File to the target MIME type using the Canvas API.
 * quality: 0–1 for jpeg/webp, undefined for png (lossless — toBlob ignores it).
 */
export async function convertImage(file, mimeType, quality) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight
      const ctx = canvas.getContext('2d')
      // JPEG has no alpha channel. A fresh canvas is transparent, and toBlob
      // composites that transparency onto BLACK — a cut-out logo would come
      // out on a black square. Every *-to-jpg page's copy promises white, so
      // paint it before drawing. PNG and WebP keep the alpha, so no fill.
      if (mimeType === 'image/jpeg') {
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }
      ctx.drawImage(img, 0, 0)
      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(url)
          blob ? resolve(blob) : reject(new Error('Conversion failed'))
        },
        mimeType,
        quality,
      )
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Failed to load image'))
    }
    img.src = url
  })
}
