import { writeWithCSRF } from './client'

export const inboxPath = '/operations/rfqs'
export const catalogPath = '/operations/settings/rfq-services'

export async function writeRfq(path, method, body, signal) {
  const write = () => writeWithCSRF(path, method, body, signal, { fieldMessages: true })
  try {
    return await write()
  } catch (error) {
    if (error.status !== 419) throw error
    return write()
  }
}

export function rfqProblem(error) {
  switch (error.status) {
    case 403: return 'Your account does not have permission to perform this action.'
    case 404: return 'This item is no longer available.'
    case 413: return 'The upload is too large. Choose smaller files and try again.'
    case 419: return 'Your security token expired. Please try again.'
    case 422: return 'Please check the highlighted fields.'
    case 429: return error.retryAfter > 0
      ? `Too many requests. Try again in ${error.retryAfter} seconds.`
      : 'Too many requests. Please wait a minute and try again.'
    default: return 'Could not reach the quotation service. Please try again.'
  }
}
