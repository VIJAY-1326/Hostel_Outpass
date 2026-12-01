
import React, { useState } from "react";
import {
  Settings,
  Building2,
  Shield,
  Bell,
  FileText,
  Lock,
  User,
  Save,
  RotateCcw,
  Clock,
  Mail,
  Smartphone,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";

const initialSettings = {
  institutionName: "Aditya Institute of Technology and Management",
  systemName: "Hostel Outpass Management System",
  supportEmail: "hostel.support@example.com",
  supportPhone: "9876543210",
  academicYear: "2026-2027",

  boysHostel: true,
  girlsHostel: true,
  totalGates: "3",

  maxOutpassHours: "12",
  advanceBooking: true,
  requireParentOtp: true,
  requireApproval: true,
  allowWeekendOutpass: true,

  otpExpiry: "5",
  maxOtpAttempts: "3",
  resendCooldown: "60",

  emailNotifications: true,
  smsNotifications: true,
  approvalNotifications: true,
  lateReturnNotifications: true,
  securityAlerts: true,

  twoFactor: true,
  sessionTimeout: "30",
  passwordExpiry: "90",
  loginAlerts: true,
};

const sections = [
  { id: "general", label: "General Settings", icon: Settings },
  { id: "hostel", label: "Hostel Configuration", icon: Building2 },
  { id: "outpass", label: "Outpass Settings", icon: FileText },
  { id: "otp", label: "OTP Configuration", icon: Smartphone },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security Settings", icon: Shield },
  { id: "profile", label: "Admin Profile", icon: User },
];

function Toggle({ checked, onChange, label, description }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-medium text-slate-800">{label}</p>
        {description && (
          <p className="mt-1 text-xs text-slate-500">{description}</p>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-[#123C78]" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", placeholder }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#123C78] focus:ring-2 focus:ring-blue-100"
      />
    </div>
  );
}

export default function SuperAdminSettings() {
  const [activeSection, setActiveSection] = useState("general");
  const [settings, setSettings] = useState(initialSettings);
  const [saved, setSaved] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const update = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
    setSaved(false);
  };

  const saveSettings = () => {
    // Frontend demo: save changes only in React state.
    setSaved(true);
  };

  const resetSettings = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all settings?"
    );

    if (confirmed) {
      setSettings(initialSettings);
      setSaved(false);
    }
  };

  const renderGeneral = () => (
    <div className="space-y-6">
      <SectionTitle
        title="General Settings"
        description="Manage institution and system information."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Field
          label="Institution Name"
          value={settings.institutionName}
          onChange={(e) => update("institutionName", e.target.value)}
        />
        <Field
          label="System Name"
          value={settings.systemName}
          onChange={(e) => update("systemName", e.target.value)}
        />
        <Field
          label="Support Email"
          type="email"
          value={settings.supportEmail}
          onChange={(e) => update("supportEmail", e.target.value)}
        />
        <Field
          label="Support Phone"
          value={settings.supportPhone}
          onChange={(e) => update("supportPhone", e.target.value)}
        />
        <Field
          label="Academic Year"
          value={settings.academicYear}
          onChange={(e) => update("academicYear", e.target.value)}
        />
      </div>
    </div>
  );

  const renderHostel = () => (
    <div className="space-y-6">
      <SectionTitle
        title="Hostel Configuration"
        description="Configure hostel availability and gate information."
      />

      <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 px-4">
        <Toggle
          label="Boys Hostel"
          description="Enable boys hostel management."
          checked={settings.boysHostel}
          onChange={(v) => update("boysHostel", v)}
        />
        <Toggle
          label="Girls Hostel"
          description="Enable girls hostel management."
          checked={settings.girlsHostel}
          onChange={(v) => update("girlsHostel", v)}
        />
      </div>

      <div className="max-w-sm">
        <Field
          label="Total Active Gates"
          type="number"
          value={settings.totalGates}
          onChange={(e) => update("totalGates", e.target.value)}
        />
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
        <div className="flex gap-3">
          <Building2 className="shrink-0 text-[#123C78]" size={21} />
          <div>
            <p className="text-sm font-semibold text-[#123C78]">
              Hostel Configuration
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-600">
              Hostel blocks, rooms and occupancy are managed separately
              through the Hostel Blocks module.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderOutpass = () => (
    <div className="space-y-6">
      <SectionTitle
        title="Outpass Settings"
        description="Configure outpass request and approval rules."
      />

      <div className="max-w-sm">
        <Field
          label="Maximum Outpass Duration (Hours)"
          type="number"
          value={settings.maxOutpassHours}
          onChange={(e) => update("maxOutpassHours", e.target.value)}
        />
      </div>

      <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 px-4">
        <Toggle
          label="Advance Booking"
          description="Allow students to apply for future dates."
          checked={settings.advanceBooking}
          onChange={(v) => update("advanceBooking", v)}
        />
        <Toggle
          label="Parent OTP Verification"
          description="Require parent OTP verification for outpass requests."
          checked={settings.requireParentOtp}
          onChange={(v) => update("requireParentOtp", v)}
        />
        <Toggle
          label="Admin Approval"
          description="Require authorized approval before QR generation."
          checked={settings.requireApproval}
          onChange={(v) => update("requireApproval", v)}
        />
        <Toggle
          label="Weekend Outpasses"
          description="Allow outpass applications during weekends."
          checked={settings.allowWeekendOutpass}
          onChange={(v) => update("allowWeekendOutpass", v)}
        />
      </div>
    </div>
  );

  const renderOtp = () => (
    <div className="space-y-6">
      <SectionTitle
        title="OTP Configuration"
        description="Manage parent OTP verification rules."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <Field
          label="OTP Expiry (Minutes)"
          type="number"
          value={settings.otpExpiry}
          onChange={(e) => update("otpExpiry", e.target.value)}
        />
        <Field
          label="Maximum OTP Attempts"
          type="number"
          value={settings.maxOtpAttempts}
          onChange={(e) => update("maxOtpAttempts", e.target.value)}
        />
        <Field
          label="Resend Cooldown (Seconds)"
          type="number"
          value={settings.resendCooldown}
          onChange={(e) => update("resendCooldown", e.target.value)}
        />
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <div className="flex gap-3">
          <AlertCircle className="shrink-0 text-amber-600" size={21} />
          <div>
            <p className="text-sm font-semibold text-amber-800">
              Security Recommendation
            </p>
            <p className="mt-1 text-xs leading-5 text-amber-700">
              OTP values must be generated and verified securely on the
              backend. Never store plain OTP values in client-side code
              or expose them in audit logs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-6">
      <SectionTitle
        title="Notification Preferences"
        description="Choose which system notifications should be enabled."
      />

      <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 px-4">
        <Toggle
          label="Email Notifications"
          description="Send system notifications through email."
          checked={settings.emailNotifications}
          onChange={(v) => update("emailNotifications", v)}
        />
        <Toggle
          label="SMS Notifications"
          description="Send alerts through SMS."
          checked={settings.smsNotifications}
          onChange={(v) => update("smsNotifications", v)}
        />
        <Toggle
          label="Approval Notifications"
          description="Notify students when requests are approved or rejected."
          checked={settings.approvalNotifications}
          onChange={(v) => update("approvalNotifications", v)}
        />
        <Toggle
          label="Late Return Alerts"
          description="Notify authorized staff about late returns."
          checked={settings.lateReturnNotifications}
          onChange={(v) => update("lateReturnNotifications", v)}
        />
        <Toggle
          label="Security Alerts"
          description="Receive alerts about suspicious system activity."
          checked={settings.securityAlerts}
          onChange={(v) => update("securityAlerts", v)}
        />
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-6">
      <SectionTitle
        title="Security Settings"
        description="Configure account security and session preferences."
      />

      <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 px-4">
        <Toggle
          label="Two-Factor Authentication"
          description="Require an additional verification step for admin login."
          checked={settings.twoFactor}
          onChange={(v) => update("twoFactor", v)}
        />
        <Toggle
          label="Login Alerts"
          description="Notify admins about account login activity."
          checked={settings.loginAlerts}
          onChange={(v) => update("loginAlerts", v)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Field
          label="Session Timeout (Minutes)"
          type="number"
          value={settings.sessionTimeout}
          onChange={(e) => update("sessionTimeout", e.target.value)}
        />
        <Field
          label="Password Expiry (Days)"
          type="number"
          value={settings.passwordExpiry}
          onChange={(e) => update("passwordExpiry", e.target.value)}
        />
      </div>

      <div className="rounded-xl border border-slate-200 p-4">
        <div className="flex items-center gap-3">
          <Lock className="text-[#123C78]" size={22} />
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Admin Account Protection
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Password policies and session enforcement must be implemented
              by the authentication backend.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      <SectionTitle
        title="Admin Profile"
        description="View the current Super Admin profile."
      />

      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#123C78] text-2xl font-bold text-white">
          SA
        </div>
        <div>
          <h3 className="font-semibold text-slate-800">Super Administrator</h3>
          <p className="mt-1 text-sm text-slate-500">
            superadmin@example.com
          </p>
          <span className="mt-2 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Active Account
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Field
          label="Display Name"
          value="Super Administrator"
          onChange={() => {}}
        />
        <Field
          label="Email Address"
          value="superadmin@example.com"
          onChange={() => {}}
        />
      </div>

      <div className="rounded-xl border border-slate-200 p-4">
        <h3 className="text-sm font-semibold text-slate-800">
          Account Security
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Password changes and account recovery should be handled through
          the authentication system.
        </p>
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="mt-4 flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          {showPassword ? "Hide demo password field" : "Show demo password field"}
        </button>

        {showPassword && (
          <div className="mt-4 max-w-sm">
            <Field
              label="Demo Password"
              type="password"
              value="demo-password"
              onChange={() => {}}
            />
          </div>
        )}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "general":
        return renderGeneral();
      case "hostel":
        return renderHostel();
      case "outpass":
        return renderOutpass();
      case "otp":
        return renderOtp();
      case "notifications":
        return renderNotifications();
      case "security":
        return renderSecurity();
      case "profile":
        return renderProfile();
      default:
        return renderGeneral();
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>Super Admin</span>
            <span>/</span>
            <span className="text-[#123C78]">Settings</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-slate-800">
            System Settings
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage system preferences, security and operational configurations.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">

          {/* Sidebar */}
          <aside className="h-fit rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
            <h2 className="px-3 py-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              Settings Menu
            </h2>

            <nav className="space-y-1">
              {sections.map((section) => {
                const Icon = section.icon;
                const active = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition ${
                      active
                        ? "bg-[#EAF2FF] text-[#123C78]"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Icon size={18} />
                    {section.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Settings Content */}
          <main className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            {renderContent()}

            <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                onClick={resetSettings}
                className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Reset All Settings
              </button>

              <button
                onClick={saveSettings}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#123C78] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0d2e5e]"
              >
                <Save size={17} />
                Save Changes
              </button>
            </div>

            {saved && (
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
                <CheckCircle size={18} />
                Settings saved in the current demo session.
              </div>
            )}
          </main>
        </div>

        <p className="text-xs text-slate-400">
          Demo interface only. Settings are held in temporary React state and
          reset when the page reloads. Connect a backend to persist settings
          and enforce security policies.
        </p>
      </div>
    </div>
  );
}

function SectionTitle({ title, description }) {
  return (
    <div className="mb-5">
      <h2 className="text-lg font-bold text-slate-800">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  );
}
