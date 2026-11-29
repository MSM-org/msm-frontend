import { getCSRF, request } from './client'

export async function writeStaff(path, method, body, signal) {
  const csrf = await getCSRF(signal)
  return request(path, { method, body, csrf, signal })
}

export function changedFields(fields, original) {
  if (!original) return fields
  return Object.fromEntries(Object.entries(fields).filter(([key, value]) => value !== original[key]))
}

export function fieldProblem(field, message) {
  const error = new Error('Check the highlighted field and try again.')
  error.errors = { [field]: [message] }
  return error
}

export function staffProblem(error) {
  switch (error.status) {
    case 403: return 'You do not have permission to access this record or perform this action.'
    case 404: return 'This staff record or document could not be found.'
    case 419: return 'Your security token expired. Try again to request a fresh token.'
    default: return error instanceof TypeError ? 'Could not reach the staff service. Please try again.' : error.message
  }
}
