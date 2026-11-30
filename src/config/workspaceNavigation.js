import { directoryPath, managesDirectory } from './staffConfig'

export const adminLinks = [
  { to: '/admin', icon: 'home', label: 'Home' },
  { to: '/admin/projects', icon: 'building', label: 'Projects', end: false },
  { to: directoryPath('admin'), icon: 'groups', label: 'Staff', end: false },
  { to: '/admin/profile', icon: 'home', label: 'My profile' },
]

export const staffLinks = [
  { to: '/staff', icon: 'home', label: 'My profile' },
  { to: '/staff/projects', icon: 'building', label: 'Projects', end: false },
  { to: directoryPath('staff'), icon: 'groups', label: 'Staff', end: false, visibleTo: managesDirectory },
]
