import { createBrowserRouter } from "react-router-dom";

// Layouts
import MainLayout from "../layouts/MainLayout";
import ApplicantDashboardLayout from "../layouts/ApplicantDashboardLayout";

// Public Pages
import Home from "../pages/public/Home";
import Signup from "../pages/auth/SignUp";
import Signin from "../pages/auth/SignIn";
import NotFound from "../pages/error/NotFound";
import RecruitmentCirculars from "../pages/RecruitmentCicularPage/RecruitmentCirculars";
import RecruitmentCircularDetails from "../pages/RecruitmentCicularPage/RecruitmentCircularDetails";
import ForgotPassword from "../pages/auth/ForgetPassword";

// Applicant Dashboard Pages
import ApplicantDashboard from "../pages/applicant/ApplicantDashboard";
import ApplicantProfile from "../pages/applicant/ApplicantProfile";
import Education from "../pages/applicant/Education";
import Experience from "../pages/applicant/Experience";
import Training from "../pages/applicant/Training";
import Skills from "../pages/applicant/Skills";
import ResearchPublication from "../pages/applicant/ResearchPublication";
import References from "../pages/applicant/Reference";
import Documents from "../pages/applicant/Document";
import ProfileCompleteness from "../pages/applicant/ProfileCompleteness";
import SmartEligibilityChecker from "../pages/applicant/SmartEligibilityChecker";
import MyApplications from "../pages/applicant/MyApplication";
import ApplicationDetails from "../pages/applicant/ApplicationDetails";
import ApplicationCorrection from "../pages/applicant/ApplicationCorrection";
import PaymentHistory from "../pages/applicant/PaymentHistory";
import AdmitCard from "../pages/applicant/AdmitCard";
import Notifications from "../pages/applicant/Notifications";
import Results from "../pages/applicant/Results";
import AccountSettings from "../pages/applicant/AccountSettings";
import RegisterOfficeLayout from "../layouts/RegisterOfficeLayout";
import Overview from "../pages/registerOffice/Overview";
import DepartmentManagement from "../pages/registerOffice/DepartmentManagement";
import RecruitmentCircularManagement from "../pages/registerOffice/RecruitmentCircularManagement";
import ApplicationManagement from "../pages/registerOffice/ApplicationManagement";
import ForwardApplications from "../pages/registerOffice/ForwardApplication";
import PaymentVerification from "../pages/registerOffice/PaymentVerification";
import DepartmentVerificationMonitoring from "../pages/registerOffice/DepartmentVerificationMonitoring";
import ShortlistingManagement from "../pages/registerOffice/ShortlistingManagement";
import SelectionEventManagement from "../pages/registerOffice/SelectionEventManagement";
import ResultsManagement from "../pages/registerOffice/ResultsManagement";
import NotificationManagement from "../pages/registerOffice/NotificationManagement";
import ReportsManagement from "../pages/registerOffice/ReportsManagement";
import UserRoleManagement from "../pages/registerOffice/UserRoleManagement";
import DelegatedAccessManagement from "../pages/registerOffice/DelegatedAccessManagement";
import AuditTrailManagement from "../pages/registerOffice/AuditTrailManagement";
import RegAccountSettings from "../pages/registerOffice/RegAccountSettings";
import DepartmentOfficeLayout from "../layouts/DepartmentOfficeLayout";
import DepartmentOverview from "../pages/departmentOffice/DepartmentOverview";
import ForwardedApplications from "../pages/departmentOffice/ForwardedApplications";
import ApplicationReviewDetails from "../pages/departmentOffice/ApplicationReviewDetails";
import ResubmittedApplications from "../pages/departmentOffice/ResubmittedApplications";
import ReverificationDetails from "../pages/departmentOffice/ReverificationDetails";
import ReportedIssues from "../pages/departmentOffice/ReportedIssues";
import VerifiedApplications from "../pages/departmentOffice/VerifiedApplications";
import AuditHistory from "../pages/departmentOffice/AuditHistory";
import DepartmentNotifications from "../pages/departmentOffice/DepartmentNotifications";
import DepartmentAccountSettings from "../pages/departmentOffice/DepartmentAccountSettings";
import AuditLayout from "../layouts/AuditLayout";
import AuditOverview from "../pages/audit/AuditOverview";
import AssignedTasks from "../pages/audit/AssignedTasks";
import CompletedTasks from "../pages/audit/CompletedTasks";
import AuditNotifications from "../pages/audit/AuditNotifications";
import AuditAccountSettings from "../pages/audit/AuditAccountSettings";

const router = createBrowserRouter([
  // Public Website Layout
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "signup",
        element: <Signup />,
      },
      {
        path: "signin",
        element: <Signin />,
      },
      {
        path: "forgot-password",
        element: <ForgotPassword />,
      },
      {
        path: "circulars",
        element: <RecruitmentCirculars />,
      },
      {
        path: "circulars/:slug",
        element: <RecruitmentCircularDetails />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },

  // Applicant Dashboard Layout
  {
    path: "/applicant",
    element: <ApplicantDashboardLayout />,
    children: [
      {
        path: "dashboard",
        element: <ApplicantDashboard />,
      },
      {
        path: "profile",
        element: <ApplicantProfile />,
      },
      {
        path: "education",
        element: <Education />,
      },
      {
        path: "experience",
        element: <Experience />,
      },
      {
        path: "training",
        element: <Training />,
      },
      {
        path: "skills",
        element: <Skills />,
      },
      {
        path: "research-publication",
        element: <ResearchPublication />,
      },
      {
        path: "references",
        element: <References />,
      },
      {
        path: "documents",
        element: <Documents />,
      },
      {
        path: "profile-completeness",
        element: <ProfileCompleteness />,
      },
      {
        path: "eligibility-checker",
        element: <SmartEligibilityChecker />,
      },
      {
        path: "my-applications",
        element: <MyApplications />,
      },
      {
        path: "my-applications/:applicationId",
        element: <ApplicationDetails />,
      },
      {
        path: "application-correction/:applicationId",
        element: <ApplicationCorrection />,
      },
      {
        path: "payment-history",
        element: <PaymentHistory />,
      },
      { path: "admit-card", element: <AdmitCard /> },
      { path: "notifications", element: <Notifications /> },
      { path: "results", element: <Results /> },
      { path: "account-settings", element: <AccountSettings /> },
    ],
  },
  {
    path: "/register-office",
    element: <RegisterOfficeLayout />,
    children: [
      {
        index: true,
        element: <Overview />,
      },
      {
        path: "departments",
        element: <DepartmentManagement />,
      },
      {
        path: "circulars",
        element: <RecruitmentCircularManagement />,
      },
      {
        path: "applications",
        element: <ApplicationManagement />,
      },
      {
        path: "forward-applications",
        element: <ForwardApplications />,
      },
      {
        path: "payment-verification",
        element: <PaymentVerification />,
      },
      {
        path: "department-verification",
        element: <DepartmentVerificationMonitoring />,
      },
      {
        path: "shortlisting",
        element: <ShortlistingManagement />,
      },
      {
        path: "selection-events",
        element: <SelectionEventManagement />,
      },
      {
        path: "results",
        element: <ResultsManagement />,
      },
      {
        path: "notifications",
        element: <NotificationManagement />,
      },
      {
        path: "reports",
        element: <ReportsManagement />,
      },
      {
        path: "users",
        element: <UserRoleManagement />,
      },
      { path: "delegated-access", element: <DelegatedAccessManagement /> },
      { path: "audit-trail", element: <AuditTrailManagement /> },
      { path: "account-settings", element: <RegAccountSettings /> },
    ],
  },
  {
    path: "/department-office",
    element: <DepartmentOfficeLayout />,
    children: [
      {
        index: true,
        element: <DepartmentOverview />,
      },
      {
        path: "forwarded-applications",
        element: <ForwardedApplications />,
      },
      {
        path: "application-review/:id",
        element: <ApplicationReviewDetails />,
      },
      {
        path: "resubmitted-applications",
        element: <ResubmittedApplications />,
      },
      {
        path: "reverification/:id",
        element: <ReverificationDetails />,
      },
      {
        path: "reported-issues",
        element: <ReportedIssues />,
      },
      {
        path: "verified-applications",
        element: <VerifiedApplications />,
      },
      {
        path: "audit-history",
        element: <AuditHistory />,
      },
      {
        path: "notifications",
        element: <DepartmentNotifications />,
      },
      {
        path: "account-settings",
        element: <DepartmentAccountSettings />,
      },
    ],
  },

{
  path: "/audit",
  element: <AuditLayout />,
  children: [
    {
      index: true,
      element:<AuditOverview />,
    },
    {
      path: "assigned-tasks",
      element: <AssignedTasks />,
    },
    {
      path: "completed-tasks",
      element: <CompletedTasks />,
    },
    {
      path: "notifications",
      element: <AuditNotifications />,
    },
    {
      path: "account-settings",
      element: <AuditAccountSettings />
    },
  ],
}

]);

export default router;
