import { directoryPath, managesDirectory } from './staffConfig'
import { canViewReports } from './reportsConfig'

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
  { to: '/admin/daily-report-assignments', icon: 'calendar', label: 'Daily Report Assignments' },
  { to: '/admin/daily-site-reports', icon: 'checklist', label: 'Daily Site Reports', end: false },
  ...quotationLinks('/admin'),
  { to: directoryPath('admin'), icon: 'groups', label: 'Staff', end: false },
  { to: '/admin/profile', icon: 'home', label: 'My profile' },
]

export const staffLinks = [
  { to: '/staff', icon: 'home', label: 'My profile' },
  { to: '/staff/projects', icon: 'building', label: 'Projects', end: false },
  { to: '/staff/daily-report-assignments', icon: 'calendar', label: 'Daily Report Assignments' },
  { to: '/staff/daily-site-reports', icon: 'checklist', label: 'Daily Site Reports', end: false, visibleTo: canViewReports },
  { to: directoryPath('staff'), icon: 'groups', label: 'Staff', end: false, visibleTo: managesDirectory },
  ...quotationLinks('/staff'),
  { to: directoryPath('staff'), icon: 'groups', label: 'Staff', end: false, visibleTo: user => managesDirectory(user.role) },
]
