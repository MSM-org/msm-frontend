export const reportsPath = '/operations/site-reports'
export const declaration = 'I confirm that the information provided in this daily site report is accurate and complete.'
export const statuses = { draft: 'Draft', submitted: 'Submitted', approved: 'Approved' }
export const representativeFields = [
  ['representative_name', 'Site representative’s name'], ['representative_position', 'Position'],
  ['representative_phone', 'Phone number (optional)'],
]
export const projectKeys = ['project_id', 'project_name', 'project_location', 'main_contractor_name']

export function canManageReports(role) {
  return role === 'admin' || role === 'management'
}

export function canReviewReports(role) {
  return canManageReports(role) || role === 'supervisor'
}

export function canViewReports(role) {
  return role === 'technician' || canReviewReports(role)
}

export function reportTime(value) {
  return value ? new Date(value).toLocaleString() : '—'
}

export function reportProblem(error) {
  if (error.errors) return 'Check the highlighted fields.'
  switch (error.status) {
    case 403: return 'You do not have permission to access this report or perform this action.'
    case 404: return 'This report or file is unavailable.'
    case 409: return 'The report changed. Check its current status.'
    case 413: return 'The file exceeds the upload limit.'
    case 419: return 'Your security token expired. Try again to request a fresh token.'
    default: return 'The report request could not be completed. Please try again.'
  }
}
