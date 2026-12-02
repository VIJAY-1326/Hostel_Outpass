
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
  Smartphone,
  CheckCircle,
  AlertCircle,
  Mail,
  ChevronRight,
  SlidersHorizontal,
  Eye,
  EyeOff,
  Clock,
  KeyRound,
  MapPin,
  Phone,
  CalendarDays,
  GraduationCap,
} from "lucide-react";

const initialSettings = {
  institutionName: "Aditya Institute of Technology and Management",
  systemName: "Hostel Outpass Management System",
  supportEmail: "hostel.support@example.com",
  supportPhone: "9876543210",
  academicYear: "2026-2027",

  assignedHostel: "Boys Hostel A",
  boysHostel: true,
  girlsHostel: false,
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
  gateNotifications: true,

  twoFactor: true,
  sessionTimeout: "30",
  passwordExpiry: "90",
  loginAlerts: true,

  adminName: "Hostel Administrator",
  adminEmail: "hosteladmin@example.com",
  employeeId: "HA-2026-001",
  designation: "Hostel Administrator",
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

function SectionTitle({ title, description }) {
  return (
    <div className="mb-6">
      <h2 className="text-lg font-bold tracking-tight text-slate-800 sm:text-xl">
        {title}
      </h2>
      <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
        {description}
      </p>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  disabled = false,
  min,
  max,
}) {
  return (
    <div className="min-w-0">
      <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        min={min}
        max={max}
        className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#123C78] focus:ring-4 focus:ring-blue-50 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500"
      />
    </div>
  );
}

function Toggle({ checked, onChange, label, description }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-slate-800 sm:text-sm">
          {label}
        </p>
        {description && (
          <p className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-xs">
            {description}
          </p>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-blue-100 ${
          checked ? "bg-[#123C78]" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all duration-300 ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

function SettingsCard({ children }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 sm:px-5">
      {children}
    </div>
  );
}

function InfoBox({ icon: Icon, title, children, color = "blue" }) {
  const styles = {
    blue: "border-blue-100 bg-blue-50 text-[#123C78]",
    amber: "border-amber-200 bg-amber-50 text-amber-700",
  };

  return (
    <div className={`rounded-xl border p-4 ${styles[color]}`}>
      <div className="flex items-start gap-3">
        <Icon size={20} className="mt-0.5 shrink-0" />
        <div className="min-w-0">
          <p className="text-xs font-bold sm:text-sm">{title}</p>
          <div className="mt-1 text-[10px] leading-5 text-slate-600 sm:text-xs">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AccountSettings() {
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
    // Demo only: connect this action to your backend.
    setSaved(true);
  };

  const resetSettings = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all settings?"
    );

    if (confirmed) {
      setSettings({ ...initialSettings });
      setSaved(false);
      setShowPassword(false);
    }
  };

  const changeSection = (id) => {
    setActiveSection(id);
    setSaved(false);
  };

  const renderGeneral = () => (
    <div className="space-y-6">
      <SectionTitle
        title="General Settings"
        description="Manage institution and system information for your hostel administration portal."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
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
          type="tel"
          value={settings.supportPhone}
          onChange={(e) => update("supportPhone", e.target.value)}
        />

        <Field
          label="Academic Year"
          value={settings.academicYear}
          onChange={(e) => update("academicYear", e.target.value)}
        />
      </div>

      <InfoBox icon={GraduationCap} title="Institution Information">
        These details identify your college across the Hostel Outpass
        Management System.
      </InfoBox>
    </div>
  );

  const renderHostel = () => (
    <div className="space-y-6">
      <SectionTitle
        title="Hostel Configuration"
        description="Manage your assigned hostel and operational gate information."
      />

      <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123C78] text-white">
            <Building2 size={21} />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
              Assigned Hostel
            </p>
            <h3 className="mt-1 text-base font-bold text-slate-800">
              {settings.assignedHostel}
            </h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
            Assigned Hostel
          </label>
          <select
            value={settings.assignedHostel}
            onChange={(e) => update("assignedHostel", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#123C78] focus:ring-4 focus:ring-blue-50"
          >
            <option>Boys Hostel A</option>
            <option>Boys Hostel B</option>
            <option>Girls Hostel A</option>
            <option>Girls Hostel B</option>
          </select>
        </div>

        <Field
          label="Total Active Gates"
          type="number"
          min="1"
          value={settings.totalGates}
          onChange={(e) => update("totalGates", e.target.value)}
        />
      </div>

      <SettingsCard>
        <Toggle
          label="Boys Hostel Management"
          description="Enable boys hostel management in this administrator configuration."
          checked={settings.boysHostel}
          onChange={(v) => update("boysHostel", v)}
        />
        <div className="border-t border-slate-100" />
        <Toggle
          label="Girls Hostel Management"
          description="Enable girls hostel management in this administrator configuration."
          checked={settings.girlsHostel}
          onChange={(v) => update("girlsHostel", v)}
        />
      </SettingsCard>

      <InfoBox icon={Building2} title="Hostel Operations">
        Room allocation, occupancy, caretaker details and hostel blocks are
        managed through their respective administration modules.
      </InfoBox>
    </div>
  );

  const renderOutpass = () => (
    <div className="space-y-6">
      <SectionTitle
        title="Outpass Settings"
        description="Configure outpass request and approval rules for your hostel."
      />

      <div className="max-w-sm">
        <Field
          label="Maximum Outpass Duration (Hours)"
          type="number"
          min="1"
          value={settings.maxOutpassHours}
          onChange={(e) => update("maxOutpassHours", e.target.value)}
        />
      </div>

      <SettingsCard>
        <Toggle
          label="Advance Booking"
          description="Allow students to apply for future dates."
          checked={settings.advanceBooking}
          onChange={(v) => update("advanceBooking", v)}
        />
        <div className="border-t border-slate-100" />
        <Toggle
          label="Parent OTP Verification"
          description="Require parent OTP verification for outpass requests."
          checked={settings.requireParentOtp}
          onChange={(v) => update("requireParentOtp", v)}
        />
        <div className="border-t border-slate-100" />
        <Toggle
          label="Admin Approval"
          description="Require authorized approval before QR generation."
          checked={settings.requireApproval}
          onChange={(v) => update("requireApproval", v)}
        />
        <div className="border-t border-slate-100" />
        <Toggle
          label="Weekend Outpasses"
          description="Allow outpass applications during weekends."
          checked={settings.allowWeekendOutpass}
          onChange={(v) => update("allowWeekendOutpass", v)}
        />
      </SettingsCard>

      <InfoBox icon={FileText} title="Outpass Workflow">
        Student Request → Parent OTP Verification → Hostel Admin Approval →
        QR Code Generation → Main Gate Verification.
      </InfoBox>
    </div>
  );

  const renderOtp = () => (
    <div className="space-y-6">
      <SectionTitle
        title="OTP Configuration"
        description="Manage parent OTP verification rules and security limits."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
        <Field
          label="OTP Expiry (Minutes)"
          type="number"
          min="1"
          value={settings.otpExpiry}
          onChange={(e) => update("otpExpiry", e.target.value)}
        />

        <Field
          label="Maximum OTP Attempts"
          type="number"
          min="1"
          value={settings.maxOtpAttempts}
          onChange={(e) => update("maxOtpAttempts", e.target.value)}
        />

        <Field
          label="Resend Cooldown (Seconds)"
          type="number"
          min="0"
          value={settings.resendCooldown}
          onChange={(e) => update("resendCooldown", e.target.value)}
        />
      </div>

      <InfoBox
        icon={AlertCircle}
        title="Security Recommendation"
        color="amber"
      >
        OTP values must be generated and verified securely on the backend.
        Never store plain OTP values in client-side code or expose them in
        audit logs.
      </InfoBox>
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-6">
      <SectionTitle
        title="Notification Preferences"
        description="Choose which hostel administration notifications should be enabled."
      />

      <SettingsCard>
        <Toggle
          label="Email Notifications"
          description="Send system notifications through email."
          checked={settings.emailNotifications}
          onChange={(v) => update("emailNotifications", v)}
        />
        <div className="border-t border-slate-100" />
        <Toggle
          label="SMS Notifications"
          description="Send important alerts through SMS."
          checked={settings.smsNotifications}
          onChange={(v) => update("smsNotifications", v)}
        />
        <div className="border-t border-slate-100" />
        <Toggle
          label="Approval Notifications"
          description="Notify students and authorized staff about approval updates."
          checked={settings.approvalNotifications}
          onChange={(v) => update("approvalNotifications", v)}
        />
        <div className="border-t border-slate-100" />
        <Toggle
          label="Late Return Alerts"
          description="Notify authorized staff about late returns."
          checked={settings.lateReturnNotifications}
          onChange={(v) => update("lateReturnNotifications", v)}
        />
        <div className="border-t border-slate-100" />
        <Toggle
          label="Gate Activity Notifications"
          description="Receive student entry and exit activity alerts."
          checked={settings.gateNotifications}
          onChange={(v) => update("gateNotifications", v)}
        />
        <div className="border-t border-slate-100" />
        <Toggle
          label="Security Alerts"
          description="Receive alerts about suspicious system activity."
          checked={settings.securityAlerts}
          onChange={(v) => update("securityAlerts", v)}
        />
      </SettingsCard>

      <InfoBox icon={Mail} title="Notification Channels">
        Email and SMS notifications require configured email and SMS service
        providers in the backend.
      </InfoBox>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-6">
      <SectionTitle
        title="Security Settings"
        description="Configure administrator account security and session preferences."
      />

      <SettingsCard>
        <Toggle
          label="Two-Factor Authentication"
          description="Require an additional verification step for admin login."
          checked={settings.twoFactor}
          onChange={(v) => update("twoFactor", v)}
        />
        <div className="border-t border-slate-100" />
        <Toggle
          label="Login Alerts"
          description="Notify administrators about account login activity."
          checked={settings.loginAlerts}
          onChange={(v) => update("loginAlerts", v)}
        />
      </SettingsCard>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          label="Session Timeout (Minutes)"
          type="number"
          min="1"
          value={settings.sessionTimeout}
          onChange={(e) => update("sessionTimeout", e.target.value)}
        />

        <Field
          label="Password Expiry (Days)"
          type="number"
          min="1"
          value={settings.passwordExpiry}
          onChange={(e) => update("passwordExpiry", e.target.value)}
        />
      </div>

      <InfoBox icon={Lock} title="Admin Account Protection">
        Password policies and session enforcement must be implemented by the
        authentication backend. These settings alone do not enforce security.
      </InfoBox>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      <SectionTitle
        title="Admin Profile"
        description="View your assigned hostel administrator account information."
      />

      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:p-5">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#123C78] to-[#2864A5] text-2xl font-bold text-white shadow-md">
          HA
        </div>

        <div className="min-w-0">
          <h3 className="font-bold text-slate-800">
            {settings.adminName}
          </h3>
          <p className="mt-1 break-all text-xs text-slate-500">
            {settings.adminEmail}
          </p>
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Active Account
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          label="Display Name"
          value={settings.adminName}
          onChange={(e) => update("adminName", e.target.value)}
        />

        <Field
          label="Email Address"
          type="email"
          value={settings.adminEmail}
          onChange={(e) => update("adminEmail", e.target.value)}
        />

        <Field
          label="Employee ID"
          value={settings.employeeId}
          disabled
        />

        <Field
          label="Designation"
          value={settings.designation}
          onChange={(e) => update("designation", e.target.value)}
        />
      </div>

      <div className="rounded-2xl border border-slate-200 p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
            <Lock size={19} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              Account Security
            </h3>
            <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
              Password changes must be handled through the authentication system.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78]"
        >
          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          {showPassword ? "Hide information" : "Password security information"}
        </button>

        {showPassword && (
          <div className="mt-4 rounded-xl bg-blue-50 p-4 text-xs leading-relaxed text-blue-800">
            Use a strong password with at least 8 characters. Never store
            plain-text passwords in your database. Connect your authentication
            provider to implement password updates.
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

  const activeItem = sections.find(
    (section) => section.id === activeSection
  );

  return (
    <div className="hostel-settings min-h-screen w-full min-w-0 bg-[#F5F7FB] p-3 sm:p-5 lg:p-7">
      <div className="mx-auto max-w-[1500px] space-y-5 sm:space-y-6">

        {/* PAGE HEADER */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>Hostel Admin</span>
              <ChevronRight size={13} />
              <span className="font-semibold text-[#123C78]">
                Settings
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Account Settings
            </h1>

            <p className="mt-1.5 max-w-2xl text-xs leading-5 text-slate-500 sm:text-sm">
              Manage hostel preferences, outpass rules, OTP verification,
              notifications and administrator security.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2 text-[10px] font-bold text-[#123C78] sm:text-xs">
            <SlidersHorizontal size={15} />
            HOSTEL CONFIGURATION
          </div>
        </header>

        {/* MAIN SETTINGS LAYOUT */}
        <div className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[270px_minmax(0,1fr)] lg:gap-6">

          {/* SETTINGS NAVIGATION */}
          <aside className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm lg:sticky lg:top-5">
            <div className="hidden px-3 py-3 lg:block">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                Settings Menu
              </p>
              <h2 className="mt-1 text-sm font-bold text-slate-800">
                Configuration
              </h2>
            </div>

            {/* Mobile navigation */}
            <nav className="flex gap-2 overflow-x-auto pb-1 lg:hidden">
              {sections.map((section) => {
                const Icon = section.icon;
                const active = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => changeSection(section.id)}
                    aria-current={active ? "page" : undefined}
                    className={`flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2.5 text-[11px] font-semibold transition-all duration-200 ${
                      active
                        ? "border-[#123C78] bg-[#123C78] text-white shadow-md shadow-blue-900/10"
                        : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78]"
                    }`}
                  >
                    <Icon size={15} />
                    {section.label}
                  </button>
                );
              })}
            </nav>

            {/* Desktop navigation */}
            <nav className="hidden space-y-1 lg:block">
              {sections.map((section) => {
                const Icon = section.icon;
                const active = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => changeSection(section.id)}
                    aria-current={active ? "page" : undefined}
                    className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs font-semibold transition-all duration-200 ${
                      active
                        ? "bg-[#EAF2FF] text-[#123C78] shadow-sm"
                        : "text-slate-600 hover:bg-slate-50 hover:text-[#123C78]"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-200 ${
                        active
                          ? "bg-[#123C78] text-white"
                          : "bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-[#123C78]"
                      }`}
                    >
                      <Icon size={17} />
                    </span>

                    <span className="min-w-0 flex-1">
                      {section.label}
                    </span>

                    {active && (
                      <ChevronRight size={15} className="shrink-0" />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mt-4 hidden rounded-xl border border-blue-100 bg-blue-50/70 p-3 lg:block">
              <div className="flex items-center gap-2 text-[#123C78]">
                <Shield size={15} />
                <span className="text-[10px] font-bold">
                  Hostel Admin Access
                </span>
              </div>
              <p className="mt-1.5 text-[10px] leading-5 text-slate-500">
                Manage your assigned hostel and permitted administrative
                configurations.
              </p>
            </div>
          </aside>

          {/* SETTINGS CONTENT */}
          <main className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 bg-gradient-to-r from-white to-slate-50/70 px-4 py-4 sm:px-6 sm:py-5">
              <div className="flex items-center gap-3">
                {activeItem && (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                    <activeItem.icon size={20} />
                  </div>
                )}

                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Hostel Administration
                  </p>
                  <h2 className="mt-0.5 text-sm font-bold text-slate-800 sm:text-base">
                    {activeItem?.label}
                  </h2>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 lg:p-7">
              <div key={activeSection} className="settings-content">
                {renderContent()}
              </div>

              {/* ACTION BUTTONS */}
              <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={resetSettings}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-600 transition-all duration-200 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 sm:w-auto sm:py-2.5"
                >
                  <RotateCcw size={16} />
                  Reset All Settings
                </button>

                <button
                  type="button"
                  onClick={saveSettings}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123C78] px-6 py-3 text-xs font-bold text-white shadow-md shadow-blue-900/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0d2e5e] hover:shadow-lg sm:w-auto sm:py-2.5"
                >
                  <Save size={16} />
                  Save Changes
                </button>
              </div>

              {/* SAVE CONFIRMATION */}
              {saved && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-emerald-700"
                >
                  <CheckCircle size={19} className="mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold">
                      Settings saved successfully!
                    </p>
                    <p className="mt-1 text-[10px] leading-5 text-emerald-600">
                      Changes are saved in the current demo session only.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>

        {/* FOOTER */}
        <footer className="flex flex-col items-center justify-center gap-2 border-t border-slate-200 pt-5 text-center">
          <div className="flex items-center gap-2 text-[10px] text-slate-400">
            <CheckCircle size={13} className="text-emerald-500" />
            Hostel Outpass Management System
            <span className="text-slate-300">•</span>
            Hostel Admin Portal
          </div>

          <p className="max-w-2xl text-[10px] leading-5 text-slate-400">
            Demo interface only. Settings are held in temporary React state
            and reset when the page reloads. Connect a backend to persist
            settings and enforce security policies.
          </p>
        </footer>
      </div>

      {/* LOCAL ANIMATIONS */}
      <style>{`
        .hostel-settings {
          animation: hostelSettingsEnter 0.35s ease-out;
        }

        .settings-content {
          animation: hostelContentEnter 0.25s ease-out;
        }

        .hostel-settings nav::-webkit-scrollbar {
          height: 4px;
        }

        .hostel-settings nav::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }

        @keyframes hostelSettingsEnter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes hostelContentEnter {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hostel-settings,
          .settings-content {
            animation: none !important;
          }

          .hostel-settings *,
          .hostel-settings *::before,
          .hostel-settings *::after {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
