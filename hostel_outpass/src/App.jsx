
import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/common/Header";
import Login from "./pages/Login";

// SIDEBARS
import SuperAdminSidebar from "./components/organisms/SuperAdminSidebar";
import StudentSidebar from "./components/organisms/StudentSidebar";
import CaretakerSidebar from "./components/organisms/CaretakerSidebar";
import SecuritySidebar from "./components/organisms/SecuritySidebar";
import HostelAdminSidebar from "./components/organisms/HostelAdminSidebar";

// HOSTEL ADMIN PAGES
import HostelAdminDashboard from "./pages/hostel-admin/HostelAdminDashboard";
import OutpassRequests from "./pages/hostel-admin/OutpassRequests";
import OTPVerification from "./pages/hostel-admin/OTPVerification";
import PendingApprovals from "./pages/hostel-admin/PendingApprovals";
import ApprovedOutpasses from "./pages/hostel-admin/ApprovedOutpasses";
import RejectedOutpasses from "./pages/hostel-admin/RejectedOutpasses";
import OutpassHistory from "./pages/hostel-admin/OutpassHistory";
import HostelStudents from "./pages/hostel-admin/HostelStudents";
import RoomsOccupancy from "./pages/hostel-admin/Rooms&Occupancy";
import CaretakerManagement from "./pages/hostel-admin/CaretakerManagement";
import GateReports from "./pages/hostel-admin/Gate&Reports";
import QRCodeRecords from "./pages/hostel-admin/QRCodeRecords";
import GateTransactions from "./pages/hostel-admin/GateTransactions";
import MyProfile from "./pages/hostel-admin/MyProfile";
import AccountSettings from "./pages/hostel-admin/AccountSettings";

// HOME PAGE
function Home() {
  return (
    <>
      <Header />
      <div className="flex min-h-screen items-center justify-center bg-[#F5F7FB]">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#123C78]">
            Welcome to Hostel Outpass ERP
          </h1>
          <p className="mt-3 text-gray-500">
            Hostel Outpass Management System
          </p>
        </div>
      </div>
    </>
  );
}

function App() {
  return (
    <Routes>

      {/* HOME */}
      <Route path="/" element={<Home />} />

      {/* LOGIN */}
      <Route path="/login" element={<Login />} />

      {/* HOSTEL ADMIN - NESTED ROUTES */}
      <Route path="/hostel-admin" element={<HostelAdminSidebar />}>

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
          element={<OutpassRequests />}
        />

        <Route
          path="otp-verification"
          element={<OTPVerification />}
        />

        <Route
          path="pending-approvals"
          element={<PendingApprovals />}
        />

        <Route
          path="approved-outpasses"
          element={<ApprovedOutpasses />}
        />

        <Route
          path="rejected-outpasses"
          element={<RejectedOutpasses />}
        />

        <Route
          path="history"
          element={<OutpassHistory />}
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
          element={<GateTransactions />}
        />

        <Route
          path="profile"
          element={<MyProfile />}
        />

        <Route
          path="settings"
          element={<AccountSettings />}
        />

      </Route>

      {/* OTHER ROLE SIDEBARS */}
      <Route
        path="/super-admin/*"
        element={<SuperAdminSidebar />}
      />

      <Route
        path="/student/*"
        element={<StudentSidebar />}
      />

      <Route
        path="/caretaker/*"
        element={<CaretakerSidebar />}
      />

      <Route
        path="/security/*"
        element={<SecuritySidebar />}
      />

      {/* INVALID URL */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

export default App;
