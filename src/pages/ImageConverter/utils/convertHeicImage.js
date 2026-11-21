/**
 * Converts a HEIC/HEIF File to the target MIME type.
 *
 * quality: 0–1, from the same slider as every other input format — it used
 * to be pinned at 0.8 here, which silently gave HEIC a worse JPG than the
 * other routes.
 *
 * Safari supports HEIC natively via createImageBitmap — no library needed.
 * Chrome/Firefox fall back to heic-to (WebAssembly, lazy-loaded on first use).
 */
export async function convertHeicImage(file, mimeType, quality) {
  // Safari native path — zero bundle cost
  try {
    const bitmap = await createImageBitmap(file)
    const canvas = document.createElement('canvas')
    canvas.width = bitmap.width
    canvas.height = bitmap.height
    const ctx = canvas.getContext('2d')
    if (mimeType === 'image/jpeg') {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
    ctx.drawImage(bitmap, 0, 0)
    bitmap.close()
    return new Promise((resolve, reject) => {
      canvas.toBlob(
        blob => (blob ? resolve(blob) : reject(new Error('Conversion failed'))),
        mimeType,
        quality,
      )
    })
  } catch {
    // Chrome/Firefox: lazy-load heic-to (WASM, ~1.2 MB, cached after first load)
    const { heicTo } = await import('heic-to')
    return heicTo({ blob: file, type: mimeType, quality })
  }
}
