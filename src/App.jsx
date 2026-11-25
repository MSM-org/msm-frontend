import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router'
import WorkspaceGate from './auth/WorkspaceGate'
import AdminLayout from './components/layout/AdminLayout'
import AdminHomePage from './pages/admin/AdminHomePage'
import WorkspaceLogin from './pages/WorkspaceLogin'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import HomePage from './pages/public/HomePage'
import AboutPage from './pages/public/AboutPage'
import HseQualityPage from './pages/public/HseQualityPage'
import ContactRfqPage from './pages/public/ContactRfqPage'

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
      <Route path="/login" element={<WorkspaceLogin />} />
      <Route path="/admin" element={<WorkspaceGate role="admin" />}>
        <Route element={<AdminLayout />}>
          <Route index element={<AdminHomePage />} />
          <Route path="projects" element={<WorkspaceHeading>Projects</WorkspaceHeading>} />
          <Route path="staff" element={<WorkspaceHeading>Staff</WorkspaceHeading>} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Route>
      <Route path="/staff" element={<WorkspaceGate role="staff" />}>
        <Route element={<AdminLayout staff />}>
          <Route index element={<WorkspaceHeading>Staff Home</WorkspaceHeading>} />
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
