import { useEffect } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router'
import WorkspaceGate from './auth/WorkspaceGate'
import { adminLoginPath, othersLogin } from './auth/authApi'
import WorkspaceLayout from './components/layout/WorkspaceLayout'
import { adminLinks, staffLinks, canEditServices, canReviewRfqs } from './config/workspaceNavigation'
import { QuotationDetail, QuotationGate, QuotationInbox } from './pages/rfq/QuotationInbox'
import QuotationServices from './pages/rfq/QuotationServices'
import AdminHomePage from './pages/admin/AdminHomePage'
import WorkspaceLogin from './pages/WorkspaceLogin'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import HomePage from './pages/public/HomePage'
import AboutPage from './pages/public/AboutPage'
import HseQualityPage from './pages/public/HseQualityPage'
import ContactRfqPage from './pages/public/ContactRfqPage'
import ServicesPage from './pages/public/services/ServicesPage'
import HvacVentilationPage from './pages/public/services/HvacVentilationPage'
import PlumbingSanitaryPage from './pages/public/services/PlumbingSanitaryPage'
import ElectricalWorksPage from './pages/public/services/ElectricalWorksPage'
import TechnicalFinishingPage from './pages/public/services/TechnicalFinishingPage'
import StaffList, { DirectoryGate } from './pages/staff/staffList'
import StaffProfile from './pages/staff/staffProfile'
import StaffManagement from './pages/staff/staffMangement'
import DailyReportAssignments from './pages/projects/DailyReportAssignments'
import DailySiteReports, { SiteReportsGate } from './pages/reports/DailySiteReports'
import SiteReportDetail from './pages/reports/SiteReportDetail'
import ProjectsList from './pages/projects/projectsList'
import WorkspaceProjectDetails from './pages/projects/projectsDetailes'
import ProjectEditor from './pages/projects/createProject'
import PublicProjects from './pages/public/projects/Projects'
import PublicProjectDetails from './pages/public/projects/projectDetails'

function siteReportRoutes() {
  return <Route path="daily-site-reports" element={<SiteReportsGate />}>
    <Route index element={<DailySiteReports />} />
    <Route path=":reportId" element={<SiteReportDetail />} />
  </Route>
}

function projectRoutes() {
  return <Route path="projects">
    <Route index element={<ProjectsList />} />
    <Route path="new" element={<ProjectEditor />} />
    <Route path=":projectId" element={<WorkspaceProjectDetails />} />
    <Route path=":projectId/edit" element={<ProjectEditor />} />
  </Route>
}

function directoryRoutes(path) {
  return (
    <Route path={path} element={<DirectoryGate />}>
      <Route index element={<StaffList />} />
      <Route path="new" element={<StaffManagement />} />
      <Route path=":staffId" element={<StaffProfile />} />
    </Route>
  )
}

function quotationRoutes() {
  return <>
    <Route path="rfqs" element={<QuotationGate allowed={canReviewRfqs} />}>
      <Route index element={<QuotationInbox />} />
      <Route path=":id" element={<QuotationDetail />} />
    </Route>
    <Route element={<QuotationGate allowed={canEditServices} />}>
      <Route path="settings/rfq-services" element={<QuotationServices />} />
    </Route>
  </>
}

function PublicLayout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="flex min-h-svh flex-col justify-between">
      <Navbar key={pathname} />
      <Outlet />
      <Footer />
    </div>
  )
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
          {projectRoutes()}
          {siteReportRoutes()}
          <Route path="daily-report-assignments" element={<DailyReportAssignments />} />
          {quotationRoutes()}
          <Route path="profile" element={<StaffProfile />} />
          {directoryRoutes('staff')}
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Route>
      <Route path="/staff" element={<WorkspaceGate requiredRole="staff" />}>
        <Route element={<WorkspaceLayout panel="Staff" links={staffLinks} />}>
          <Route index element={<StaffProfile />} />
          {projectRoutes()}
          {siteReportRoutes()}
          <Route path="daily-report-assignments" element={<DailyReportAssignments />} />
          {quotationRoutes()}
          {directoryRoutes('directory')}
          <Route path="*" element={<Navigate to="/staff" replace />} />
        </Route>
      </Route>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/hvac-ventilation" element={<HvacVentilationPage />} />
        <Route path="/services/plumbing-sanitary" element={<PlumbingSanitaryPage />} />
        <Route path="/services/electrical-works" element={<ElectricalWorksPage />} />
        <Route path="/services/technical-finishing" element={<TechnicalFinishingPage />} />
        <Route path="/projects" element={<PublicProjects />} />
        <Route path="/projects/:projectId" element={<PublicProjectDetails />} />
        <Route path="/hse-quality" element={<HseQualityPage />} />
        <Route path="/contact" element={<ContactRfqPage />} />
        <Route path="*" element={<></>} />
      </Route>
    </Routes>
  )
}
