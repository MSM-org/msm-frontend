import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router'
import WorkspaceGate from './auth/WorkspaceGate'
import { adminLoginPath, othersLogin } from './auth/authApi'
import WorkspaceLayout from './components/layout/WorkspaceLayout'
import { adminLinks, staffLinks } from './config/workspaceNavigation'
import AdminHomePage from './pages/admin/AdminHomePage'
import WorkspaceLogin from './pages/WorkspaceLogin'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import HomePage from './pages/public/HomePage'
import AboutPage from './pages/public/AboutPage'
import HseQualityPage from './pages/public/HseQualityPage'
import ContactRfqPage from './pages/public/ContactRfqPage'
import StaffList, { DirectoryGate } from './pages/staff/staffList'
import StaffProfile from './pages/staff/staffProfile'
import StaffManagement from './pages/staff/staffMangement'

function directoryRoutes(path) {
  return (
    <Route path={path} element={<DirectoryGate />}>
      <Route index element={<StaffList />} />
      <Route path="new" element={<StaffManagement />} />
      <Route path=":staffId" element={<StaffProfile />} />
    </Route>
  )
}

function PublicLayout() {
  const { pathname } = useLocation()

  return (
    <div className="flex min-h-svh flex-col justify-between">
      <Navbar key={pathname} />
      <Outlet />
      <Footer />
    </div>
  )
}

function WorkspaceHeading({ children }) {
  return <header className="border-b border-[#C4C6CF] bg-white px-6 py-5"><h1 className="mx-auto max-w-6xl font-heading text-2xl font-bold text-[#0B2545] md:text-3xl">{children}</h1></header>
}

export default function App() {
  return (
    <Routes>
      <Route element={<WorkspaceGate guestOnly />}>
        <Route path={adminLoginPath} element={<WorkspaceLogin key="admin" />} />
        <Route path={othersLogin} element={<WorkspaceLogin key="staff" operationPortal />} />
      </Route>
      <Route path="/admin" element={<WorkspaceGate requiredRole="admin" />}>
        <Route element={<WorkspaceLayout panel="Admin" links={adminLinks} />}>
          <Route index element={<AdminHomePage />} />
          <Route path="projects" element={<WorkspaceHeading>Projects</WorkspaceHeading>} />
          <Route path="profile" element={<StaffProfile />} />
          {directoryRoutes('staff')}
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Route>
      <Route path="/staff" element={<WorkspaceGate requiredRole="staff" />}>
        <Route element={<WorkspaceLayout panel="Staff" links={staffLinks} />}>
          <Route index element={<StaffProfile />} />
          {directoryRoutes('directory')}
          <Route path="*" element={<Navigate to="/staff" replace />} />
        </Route>
      </Route>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/hse-quality" element={<HseQualityPage />} />
        <Route path="/contact" element={<ContactRfqPage />} />
        <Route path="*" element={<></>} />
      </Route>
    </Routes>
  )
}
