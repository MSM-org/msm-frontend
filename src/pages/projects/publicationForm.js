import { changedFields, fieldProblem } from '../../api/staff'
import { publicationFields } from '../../config/projectsConfig'

export const systemFields = [
  { name: 'discipline', label: 'Discipline', required: true },
  { name: 'system_type', label: 'System type' },
  { name: 'manufacturer', label: 'Manufacturer' },
  { name: 'capacity_tr', label: 'Capacity (TR)', type: 'number', min: 0, max: 99999999.99, step: '0.01' },
]

function textValue(value) {
  return String(value ?? '').replace(/\r\n?/g, '\n').trim() || null
}

function selectedImage(form, key) {
  const file = form.get(key)
  if (!file?.name) return null
  if (file.size > 10 * 1024 * 1024) throw fieldProblem(key, 'Choose an image of 10 MiB or smaller.')
  if (file.type && !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw fieldProblem(key, 'Choose a JPEG, PNG or WebP image.')
  }
  return file
}

function systemValues(getValue) {
  return Object.fromEntries(systemFields.map(({ name }) => [name, textValue(getValue(name))]))
}

function galleryValues(id, file, alt, caption) {
  return { ...(file ? { file } : { id }), alt_text: textValue(alt), caption: textValue(caption) }
}

export function publicationBody(form, saved, galleryRows, systemRows) {
  const values = {}
  const original = {}
  for (const { name } of publicationFields) {
    values[name] = textValue(form.get(name))
    original[name] = textValue(saved?.[name])
  }
  values.is_featured = form.has('is_featured')
  values.sort_order = Number(form.get('sort_order'))
  original.is_featured = saved?.is_featured ?? false
  original.sort_order = saved?.sort_order ?? 0
  const changes = changedFields(values, original)
  const cover = selectedImage(form, 'cover')
  const alt = textValue(form.get('cover_alt_text'))
  if (cover) changes.cover = cover
  if (cover || alt !== textValue(saved?.profile_image?.alt_text)) changes.cover_alt_text = alt

  const gallery = galleryRows.map((row, index) => {
    const prefix = 'gallery.' + index + '.'
    return galleryValues(row.id, selectedImage(form, prefix + 'file'), form.get(prefix + 'alt_text'), form.get(prefix + 'caption'))
  })
  const originalGallery = (saved?.detail_images ?? []).map(image => galleryValues(image.id, null, image.alt_text, image.caption))
  if (JSON.stringify(gallery) !== JSON.stringify(originalGallery)) changes.gallery = gallery
  const systems = systemRows.map((_, index) => systemValues(name => form.get('systems.' + index + '.' + name)))
  const originalSystems = (saved?.systems ?? []).map(system => systemValues(name => system[name]))
  if (JSON.stringify(systems) !== JSON.stringify(originalSystems)) changes.systems = systems

  if (!cover && !gallery.some(image => image.file)) return changes
  const body = new FormData()
  for (const [key, value] of Object.entries(changes)) {
    if (Array.isArray(value)) {
      // PHP multipart supports indexed rows. Only JSON can express an empty list.
      if (!value.length) throw fieldProblem(key, 'Save the empty ' + key + ' list separately from new file uploads.')
      value.forEach((row, index) => {
        for (const [field, item] of Object.entries(row)) body.append(key + '[' + index + '][' + field + ']', item ?? '')
      })
    } else if (typeof value === 'boolean') {
      body.set(key, value ? '1' : '0')
    } else {
      body.set(key, value ?? '')
    }
  }
  return body
}
