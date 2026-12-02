
import React from "react";
import {
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

// COMMON COMPONENTS
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import Login from "./pages/Login";

// PUBLIC WEBSITE COMPONENTS
import Navbar from "./components/public/Navbar";
import PublicFooter from "./components/public/Footer";

// PUBLIC WEBSITE PAGES
import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Features from "./pages/public/Features";
import HowItWorks from "./pages/public/HowItWorks.jsx";
import Contact from "./pages/public/Contact";

// SIDEBARS
import SuperAdminSidebar from "./components/organisms/SuperAdminSidebar";
import HostelAdminSidebar from "./components/organisms/HostelAdminSidebar";
import CaretakerSidebar from "./components/organisms/CaretakerSidebar";
import SecuritySidebar from "./components/organisms/SecuritySidebar";
import StudentSidebar from "./components/organisms/StudentSidebar";

// SUPER ADMIN PAGES
import SuperAdminDashboard from "./pages/super-admin/SuperAdminDashboard";
import Users from "./pages/super-admin/Users";
import Students from "./pages/super-admin/Students";
import HostelAdmin from "./pages/super-admin/HostelAdmin";
import Caretaker from "./pages/super-admin/Caretaker";
import SecurityStaff from "./pages/super-admin/SecurityStaff";
import HostelBlocks from "./pages/super-admin/HostelBlocks";
import Outpass from "./pages/super-admin/Outpass";
import GateTransactions from "./pages/super-admin/GateTransactions";
import OtpVerificationLogs from "./pages/super-admin/OtpVerificationLogs";
import QrCodesRecords from "./pages/super-admin/QrCodesRecords";
import LateReturns from "./pages/super-admin/LateReturns";
import AuditLogs from "./pages/super-admin/AuditLogs";
import Reports from "./pages/super-admin/Reports";
import SuperAdminSettings from "./pages/super-admin/SuperAdminSettings";
import SuperAdminNotifications from "./pages/super-admin/Notifications";

// HOSTEL ADMIN PAGES
import HostelAdminDashboard from "./pages/hostel-admin/HostelAdminDashboard";
import HostelOutpassRequests from "./pages/hostel-admin/OutpassRequests";
import HostelOTPVerification from "./pages/hostel-admin/OTPVerification";
import PendingApprovals from "./pages/hostel-admin/PendingApprovals";
import HostelApprovedOutpasses from "./pages/hostel-admin/ApprovedOutpasses";
import HostelRejectedOutpasses from "./pages/hostel-admin/RejectedOutpasses";
import HostelOutpassHistory from "./pages/hostel-admin/OutpassHistory";
import HostelStudents from "./pages/hostel-admin/HostelStudents";
import RoomsOccupancy from "./pages/hostel-admin/Rooms&Occupancy";
import CaretakerManagement from "./pages/hostel-admin/CaretakerManagement";
import GateReports from "./pages/hostel-admin/Gate&Reports";
import QRCodeRecords from "./pages/hostel-admin/QRCodeRecords";
import HostelGateTransactions from "./pages/hostel-admin/GateTransactions";
import HostelMyProfile from "./pages/hostel-admin/MyProfile";
import HostelAccountSettings from "./pages/hostel-admin/AccountSettings";
import HostelAdminNotifications from "./pages/hostel-admin/Notifications";

// CARETAKER PAGES
import CaretakerDashboard from "./pages/caretaker/CaretakerDashboard";
import CaretakerOutpassRequests from "./pages/caretaker/OutPassRequests";
import CaretakerOTPVerification from "./pages/caretaker/OTPVerification";
import RejectedHistory from "./pages/caretaker/RejectedHistory";
import ApprovalHistory from "./pages/caretaker/ApprovalHistory";
import StudentDetails from "./pages/caretaker/StudentDetails";
import QRCodeStatus from "./pages/caretaker/QRCodeStatus";
import CaretakerGateTransactions from "./pages/caretaker/GateTransactions";
import LateReturn from "./pages/caretaker/LateReturn";
import CaretakerMyProfile from "./pages/caretaker/MyProfile";
import CaretakerAccountSettings from "./pages/caretaker/AccountSettings";
import CaretakerNotifications from "./pages/caretaker/Notifications";

// STUDENT PAGES
import StudentDashboard from "./pages/student/StudentDashboard";
import ApplyForOutpass from "./pages/student/ApplyForOutpass";
import PendingRequestsStudent from "./pages/student/PendingRequests";
import ApprovedOutpassesStudent from "./pages/student/ApprovedOutpasses";
import MyQRCode from "./pages/student/MyQRCode";
import StudentOutpassHistory from "./pages/student/Outpass&History";
import HelpSupport from "./pages/student/Help&Support";
import AccountSettings from "./pages/student/AccountSettings";
import StudentLateReturns from "./pages/student/LateReturns";
import StudentReports from "./pages/student/Reports";
import StudentNotifications from "./pages/student/Notifications";

// SECURITY PAGES
import SecurityDashboard from "./pages/security/SecurityDashboard";
import ScanQRCode from "./pages/security/ScanQRCode";
import ManualQRReference from "./pages/security/ManualQRReference";
import CheckOutRecords from "./pages/security/CheckOutRecords";
import CheckInRecords from "./pages/security/CheckInRecords";
import RecentTransactions from "./pages/security/RecentTransactions";
import SecurityLateReturns from "./pages/security/LateReturns";
import TransactionSearch from "./pages/security/TransactionSearch";
import SecurityMyProfile from "./pages/security/MyProfile";
import SecurityReports from "./pages/security/Reports";
import SecurityOutpassHistory from "./pages/security/OutpassHistory";
import SecurityAccountSettings from "./pages/security/AccountSettings";
import SecurityNotifications from "./pages/security/Notifications";

// APP CONTENT
function AppContent() {
  const location = useLocation();
  const pathname = location.pathname;

  // PUBLIC WEBSITE ROUTES
  const publicPaths = [
    "/",
    "/about",
    "/features",
    "/how-it-works",
    "/contact",
  ];

  const isPublicPage = publicPaths.includes(pathname);

  // LOGIN PAGE
  const isLoginPage = pathname === "/login";

  // DASHBOARD PAGES
  const dashboardPrefixes = [
    "/super-admin",
    "/hostel-admin",
    "/caretaker",
    "/student",
    "/security",
  ];

  const isDashboardPage = dashboardPrefixes.some((prefix) =>
    pathname.startsWith(prefix)
  );

  return (
    <>
      {/* PUBLIC NAVBAR */}
      {isPublicPage && <Navbar />}

      {/* DASHBOARD HEADER */}
      {isDashboardPage && <Header />}

      <Routes>
        {/* ===================================== */}
        {/* PUBLIC WEBSITE ROUTES */}
        {/* ===================================== */}

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/features" element={<Features />} />

        <Route path="/how-it-works" element={<HowItWorks />} />

        <Route path="/contact" element={<Contact />} />

        {/* ===================================== */}
        {/* LOGIN */}
        {/* ===================================== */}

        <Route path="/login" element={<Login />} />

        {/* ===================================== */}
        {/* SUPER ADMIN */}
        {/* ===================================== */}

        <Route
          path="/super-admin"
          element={<SuperAdminSidebar />}
        >
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          <Route
            path="dashboard"
            element={<SuperAdminDashboard />}
          />

          <Route path="users" element={<Users />} />

          <Route path="students" element={<Students />} />

          <Route
            path="hostel-admins"
            element={<HostelAdmin />}
          />

          <Route
            path="caretakers"
            element={<Caretaker />}
          />

          <Route
            path="security-staff"
            element={<SecurityStaff />}
          />

          <Route
            path="hostel-blocks"
            element={<HostelBlocks />}
          />

          <Route
            path="outpasses"
            element={<Outpass />}
          />

          <Route
            path="gate-transactions"
            element={<GateTransactions />}
          />

          <Route
            path="otp-verification-logs"
            element={<OtpVerificationLogs />}
          />

          <Route
            path="qr-codes-records"
            element={<QrCodesRecords />}
          />

          <Route
            path="qr-code-records"
            element={<QrCodesRecords />}
          />

          <Route
            path="late-returns"
            element={<LateReturns />}
          />

          <Route
            path="audit-logs"
            element={<AuditLogs />}
          />

          <Route
            path="reports"
            element={<Reports />}
          />

          <Route
            path="settings"
            element={<SuperAdminSettings />}
          />

          <Route
            path="notifications"
            element={<SuperAdminNotifications />}
          />
        </Route>

        {/* ===================================== */}
        {/* HOSTEL ADMIN */}
        {/* ===================================== */}

        <Route
          path="/hostel-admin"
          element={<HostelAdminSidebar />}
        >
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          <Route
            path="dashboard"
            element={<HostelAdminDashboard />}
          />

          <Route
            path="requests"
            element={<HostelOutpassRequests />}
          />

          <Route
            path="otp-verification"
            element={<HostelOTPVerification />}
          />

          <Route
            path="pending-approvals"
            element={<PendingApprovals />}
          />

          <Route
            path="approved-outpasses"
            element={<HostelApprovedOutpasses />}
          />

          <Route
            path="rejected-outpasses"
            element={<HostelRejectedOutpasses />}
          />

          <Route
            path="history"
            element={<HostelOutpassHistory />}
          />

          <Route
            path="students"
            element={<HostelStudents />}
          />

          <Route
            path="rooms-occupancy"
            element={<RoomsOccupancy />}
          />

          <Route
            path="caretaker-management"
            element={<CaretakerManagement />}
          />

          <Route
            path="gate-reports"
            element={<GateReports />}
          />

          <Route
            path="qr-records"
            element={<QRCodeRecords />}
          />

          <Route
            path="gate-transactions"
            element={<HostelGateTransactions />}
          />

          <Route
            path="profile"
            element={<HostelMyProfile />}
          />

          <Route
            path="settings"
            element={<HostelAccountSettings />}
          />

          <Route
            path="notifications"
            element={<HostelAdminNotifications />}
          />
        </Route>

        {/* ===================================== */}
        {/* CARETAKER */}
        {/* ===================================== */}

        <Route
          path="/caretaker"
          element={<CaretakerSidebar />}
        >
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          <Route
            path="dashboard"
            element={<CaretakerDashboard />}
          />

          <Route
            path="outpass-requests"
            element={<CaretakerOutpassRequests />}
          />

          <Route
            path="otp-verification"
            element={<CaretakerOTPVerification />}
          />

          <Route
            path="rejected-history"
            element={<RejectedHistory />}
          />

          <Route
            path="approval-history"
            element={<ApprovalHistory />}
          />

          <Route
            path="student-details"
            element={<StudentDetails />}
          />

          <Route
            path="qr-code-status"
            element={<QRCodeStatus />}
          />

          <Route
            path="gate-transactions"
            element={<CaretakerGateTransactions />}
          />

          <Route
            path="late-return-monitoring"
            element={<LateReturn />}
          />

          <Route
            path="notifications"
            element={<CaretakerNotifications />}
          />

          <Route
            path="profile"
            element={<CaretakerMyProfile />}
          />

          <Route
            path="settings"
            element={<CaretakerAccountSettings />}
          />
        </Route>

        {/* ===================================== */}
        {/* STUDENT */}
        {/* ===================================== */}

        <Route
          path="/student"
          element={<StudentSidebar />}
        >
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          <Route
            path="dashboard"
            element={<StudentDashboard />}
          />

          <Route
            path="apply-for-outpass"
            element={<ApplyForOutpass />}
          />

          <Route
            path="pending-requests"
            element={<PendingRequestsStudent />}
          />

          <Route
            path="approved-outpasses"
            element={<ApprovedOutpassesStudent />}
          />

          <Route
            path="my-qr-code"
            element={<MyQRCode />}
          />

          <Route
            path="history"
            element={<StudentOutpassHistory />}
          />

          <Route
            path="help-support"
            element={<HelpSupport />}
          />

          <Route
            path="account-settings"
            element={<AccountSettings />}
          />

          <Route
            path="late-returns"
            element={<StudentLateReturns />}
          />

          <Route
            path="reports"
            element={<StudentReports />}
          />

          <Route
            path="notifications"
            element={<StudentNotifications />}
          />
        </Route>

        {/* ===================================== */}
        {/* SECURITY */}
        {/* ===================================== */}

        <Route
          path="/security"
          element={<SecuritySidebar />}
        >
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          <Route
            path="dashboard"
            element={<SecurityDashboard />}
          />

          <Route
            path="scan-qr-code"
            element={<ScanQRCode />}
          />

          <Route
            path="manual-qr-reference"
            element={<ManualQRReference />}
          />

          <Route
            path="check-out-records"
            element={<CheckOutRecords />}
          />

          <Route
            path="check-in-records"
            element={<CheckInRecords />}
          />

          <Route
            path="recent-transactions"
            element={<RecentTransactions />}
          />

          <Route
            path="late-returns"
            element={<SecurityLateReturns />}
          />

          <Route
            path="transaction-search"
            element={<TransactionSearch />}
          />

          <Route
            path="profile"
            element={<SecurityMyProfile />}
          />

          <Route
            path="reports"
            element={<SecurityReports />}
          />

          <Route
            path="outpass-history"
            element={<SecurityOutpassHistory />}
          />

          <Route
            path="settings"
            element={<SecurityAccountSettings />}
          />

          <Route
            path="notifications"
            element={<SecurityNotifications />}
          />
        </Route>

        {/* ===================================== */}
        {/* 404 - UNKNOWN ROUTE */}
        {/* ===================================== */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>

      {/* PUBLIC WEBSITE FOOTER */}
      {isPublicPage && <PublicFooter />}

      {/* DASHBOARD FOOTER */}
      {isDashboardPage && <Footer />}
    </>
  );
}

// MAIN APP
export default function App() {
  return <AppContent />;
}
