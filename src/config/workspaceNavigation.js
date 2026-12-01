import { directoryPath, managesDirectory } from './staffConfig'

export const canReviewRfqs = user => ['admin', 'management', 'supervisor'].includes(user.role)
export const canEditServices = user => user.can_edit_rfq_services === true

function quotationLinks(portal) {
  return [
    { to: portal + '/rfqs', icon: 'mail', label: 'Quotation inbox', end: false, visibleTo: canReviewRfqs },
    { to: portal + '/settings/rfq-services', icon: 'wrench', label: 'Quotation services', visibleTo: canEditServices },
  ]
}

export const adminLinks = [
  { to: '/admin', icon: 'home', label: 'Home' },
  { to: '/admin/projects', icon: 'building', label: 'Projects', end: false },
  ...quotationLinks('/admin'),
  { to: directoryPath('admin'), icon: 'groups', label: 'Staff', end: false },
  { to: '/admin/profile', icon: 'home', label: 'My profile' },
]

export const staffLinks = [
  { to: '/staff', icon: 'home', label: 'My profile' },
  { to: '/staff/projects', icon: 'building', label: 'Projects', end: false },
  ...quotationLinks('/staff'),
  { to: directoryPath('staff'), icon: 'groups', label: 'Staff', end: false, visibleTo: user => managesDirectory(user.role) },
]
