export const workspaceProjects = '/operations/projects'
export const assignmentStatusLabels = { open: 'Active', closed: 'Finished' }
export const workStatusLabels = { ongoing: 'Ongoing', finished: 'Finished' }

export function canManageProject(role) {
  return role === 'admin' || role === 'management'
}

export function canManageAssignments(role) {
  return canManageProject(role) || role === 'supervisor'
}

export function canPublishProject(role) {
  return canManageProject(role) || role === 'supervisor'
}

export function projectProblem(error) {
  if (error.errors) return 'Check the highlighted project fields.'
  switch (error.status) {
    case 403: return 'Your account does not have permission to view this project or perform this action.'
    case 404: return 'This project is unavailable.'
    case 413: return 'The upload is too large. Choose smaller images and try again.'
    case 419: return 'Your security token expired. Try again to request a fresh token.'
    case 422: return 'Check the highlighted project fields.'
    case 500: return 'The project service could not complete the request. Please try again.'
    default: return 'Could not reach the projects service. Please try again.'
  }
}

export const projectFields = [
  { name: 'name', label: 'Project name', required: true },
  { name: 'client_name', label: 'Client' },
  { name: 'main_contractor_name', label: 'Main contractor' },
  { name: 'location', label: 'Location', multiline: true, maxLength: 16000 },
  { name: 'description', label: 'Description', multiline: true, maxLength: undefined },
  { name: 'scope_of_work', label: 'Scope of work', multiline: true, maxLength: undefined },
]

export const publicationFields = [
  { name: 'title', label: 'Public title', required: true },
  { name: 'location', label: 'Public location', multiline: true, maxLength: 16000 },
  { name: 'client_name', label: 'Public client name' },
  { name: 'main_contractor_name', label: 'Public main contractor' },
  { name: 'status', label: 'Website display status' },
  { name: 'slug', label: 'Slug', pattern: '[A-Za-z0-9_\\-]+', hint: 'Letters, numbers, dashes and underscores.' },
  { name: 'summary', label: 'Public summary', multiline: true, maxLength: 16000 },
  { name: 'description', label: 'Public description', multiline: true, maxLength: undefined },
  { name: 'scope_of_work', label: 'Public scope of work', multiline: true, maxLength: undefined },
]

export function projectLocation(project) {
  return project.location || [project.area, project.city].filter(Boolean).join(', ')
}
