import { documentUrl, writeWithCSRF } from './client'
import { reportsPath } from '../config/reportsConfig'

export function writeReport(path, method, body, signal) {
  return writeWithCSRF(reportsPath + path, method, body, signal, { fieldMessages: true })
}

export async function savedSignaturePng(file, signal) {
  const response = await fetch(documentUrl(file.view_url), { credentials: 'include', cache: 'no-store', signal })
  if (!response.ok) throw Object.assign(new Error('Unable to read the saved signature.'), { status: response.status })
  const blob = await response.blob()
  if (blob.type === 'image/png') return new File([blob], 'signature.png', { type: 'image/png' })
  // Drafts created with the original upload control may contain a JPEG.
  const bitmap = await createImageBitmap(blob)
  const canvas = document.createElement('canvas')
  const scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height))
  canvas.width = Math.max(1, Math.round(bitmap.width * scale))
  canvas.height = Math.max(1, Math.round(bitmap.height * scale))
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  const png = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))
  if (!png || png.size > 5 * 1024 * 1024) throw new Error('Unable to export the saved signature.')
  return new File([png], 'signature.png', { type: 'image/png' })
}

