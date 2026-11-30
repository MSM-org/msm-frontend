import { useEffect } from 'react'

const DEFAULT_TITLE = 'MSM Technical Services L.L.C | HVAC, MEP & Technical Services in Dubai'
const DEFAULT_DESCRIPTION = 'MSM Technical Services L.L.C provides HVAC, ventilation, plumbing, electrical, false ceiling, partition and tiling technical services across Dubai and the UAE.'

function upsertMeta(attribute, key, content) {
  if (!content) return null
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  const created = !element
  const previous = element?.getAttribute('content') ?? null
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
  return () => {
    if (created) element.remove()
    else if (previous !== null) element.setAttribute('content', previous)
  }
}

function upsertLink(rel, href) {
  if (!href) return null
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  const created = !element
  const previous = element?.getAttribute('href') ?? null
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
  return () => {
    if (created) element.remove()
    else if (previous !== null) element.setAttribute('href', previous)
  }
}

export function usePageSeo({ title, description, path = '/', image, jsonLd }) {
  useEffect(() => {
    const previousTitle = document.title
    const resolvedTitle = title || DEFAULT_TITLE
    const resolvedDescription = description || DEFAULT_DESCRIPTION
    const origin = window.location.origin
    const canonicalUrl = new URL(path, origin).href
    const imageUrl = image ? new URL(image, origin).href : null

    document.title = resolvedTitle

    const cleanups = [
      upsertMeta('name', 'description', resolvedDescription),
      upsertLink('canonical', canonicalUrl),
      upsertMeta('property', 'og:title', resolvedTitle),
      upsertMeta('property', 'og:description', resolvedDescription),
      upsertMeta('property', 'og:url', canonicalUrl),
      upsertMeta('property', 'og:type', 'website'),
      imageUrl && upsertMeta('property', 'og:image', imageUrl),
      upsertMeta('name', 'twitter:card', imageUrl ? 'summary_large_image' : 'summary'),
      upsertMeta('name', 'twitter:title', resolvedTitle),
      upsertMeta('name', 'twitter:description', resolvedDescription),
      imageUrl && upsertMeta('name', 'twitter:image', imageUrl),
    ].filter(Boolean)

    let script = null
    if (jsonLd) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.text = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }

    return () => {
      document.title = previousTitle
      cleanups.forEach(cleanup => cleanup())
      script?.remove()
    }
  }, [title, description, path, image, jsonLd])
}
