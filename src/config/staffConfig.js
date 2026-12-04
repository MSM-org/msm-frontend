export const assignableRoles = ['management', 'technician', 'supervisor', 'hse_engineer', 'store_keeper']

export function isOperationsRole(role) {
  return role === 'staff' || assignableRoles.includes(role)
}

export function managesDirectory(role) {
  return role === 'admin' || role === 'management'
}

export function canManagePerson(actorRole, targetRole) {
  return managesDirectory(actorRole) && isOperationsRole(targetRole)
    && (targetRole !== 'management' || actorRole === 'admin')
}

export function directoryPath(role) {
  return role === 'admin' ? '/admin/staff' : '/staff/directory'
}

export function roleLabel(role) {
  if (role === 'hse_engineer') return 'HSE engineer'
  return role.charAt(0).toUpperCase() + role.slice(1).replaceAll('_', ' ')
}

export function documentExpiryWarning(expiryDate, today) {
  // Compare calendar dates so daylight-saving changes don't shift the warning by a day.
  const currentDay = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  const expiryDay = Date.parse(expiryDate + 'T00:00:00Z')
  const daysLeft = (expiryDay - currentDay) / 86_400_000
  if (!Number.isFinite(daysLeft) || daysLeft > 30) return null
  if (daysLeft < 0) return { tone: 'expired', label: 'Expired' }
  if (daysLeft === 0) return { tone: 'soon', label: 'Expires today' }
  if (daysLeft === 1) return { tone: 'soon', label: 'Expires tomorrow' }
  return { tone: 'soon', label: `Expires in ${daysLeft} days` }
}
