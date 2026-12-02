
import React, { useState } from "react";
import {
  Settings,
  User,
  Shield,
  Bell,
  Lock,
  KeyRound,
  Save,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  SlidersHorizontal,
  Building2,
  CalendarDays,
  Clock,
  BriefcaseBusiness,
  IdCard,
  Smartphone,
  Globe,
  Volume2,
} from "lucide-react";

const initialSettings = {
  name: "Ramesh Kumar",
  employeeId: "SEC-2026-001",
  email: "ramesh.security@aitam.edu.in",
  phone: "9876543210",
  alternatePhone: "9123456780",
  emergencyContact: "9876501234",
  address: "Tekkali, Srikakulam, Andhra Pradesh",

  language: "English",
  dateFormat: "DD/MM/YYYY",
  timeFormat: "12-hour",
  theme: "Light",

  gateAlerts: true,
  lateReturnAlerts: true,
  qrAlerts: true,
  systemNotifications: false,
  emailNotifications: true,
  soundAlerts: true,

  twoFactor: true,
  loginAlerts: true,
  sessionTimeout: "30",
};

const sections = [
  { id: "profile", label: "My Profile", icon: User },
  { id: "general", label: "General Settings", icon: Settings },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security Settings", icon: Shield },
  { id: "password", label: "Change Password", icon: KeyRound },
];

/* ---------------- REUSABLE COMPONENTS ---------------- */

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
  required = false,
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
        required={required}
        className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#123C78] focus:ring-4 focus:ring-blue-50 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500"
      />
    </div>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <div className="min-w-0">
      <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
        {label}
      </label>

      <select
        value={value}
        onChange={onChange}
        className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition-all hover:border-slate-300 focus:border-[#123C78] focus:ring-4 focus:ring-blue-50"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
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

function PasswordField({ label, value, onChange }) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
        {label}
      </label>

      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          required
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 pr-11 text-sm text-slate-700 outline-none transition-all focus:border-[#123C78] focus:ring-4 focus:ring-blue-50"
        />

        <button
          type="button"
          onClick={() => setVisible(!visible)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#123C78]"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
    </div>
  );
}

/* ---------------- MAIN SETTINGS PAGE ---------------- */

export default function AccountSettings() {
  const [activeSection, setActiveSection] = useState("profile");
  const [settings, setSettings] = useState(initialSettings);
  const [saved, setSaved] = useState(false);

  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirmPassword: "",
  });

  const update = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setSaved(false);
  };

  const updatePassword = (key, value) => {
    setPasswords((previous) => ({
      ...previous,
      [key]: value,
    }));

    setSaved(false);
  };

  const saveSettings = () => {
    if (activeSection === "password") {
      if (
        !passwords.current ||
        !passwords.newPassword ||
        !passwords.confirmPassword
      ) {
        window.alert("Please fill in all password fields.");
        return;
      }

      if (passwords.newPassword.length < 8) {
        window.alert("Password must contain at least 8 characters.");
        return;
      }

      if (passwords.newPassword !== passwords.confirmPassword) {
        window.alert("New password and confirmation do not match.");
        return;
      }

      window.alert(
        "Demo only: connect password updates to your authentication backend."
      );

      setPasswords({
        current: "",
        newPassword: "",
        confirmPassword: "",
      });

      return;
    }

    // Frontend demo: changes remain in React state only.
    setSaved(true);
  };

  const resetSettings = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset this settings page?"
    );

    if (confirmed) {
      setSettings({ ...initialSettings });
      setPasswords({
        current: "",
        newPassword: "",
        confirmPassword: "",
      });
      setSaved(false);
    }
  };

  const changeSection = (id) => {
    setActiveSection(id);
    setSaved(false);
  };

  /* ---------------- MY PROFILE ---------------- */

  const renderProfile = () => (
    <div className="space-y-6">
      <SectionTitle
        title="My Profile"
        description="Manage your personal and security staff information."
      />

      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:p-5">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#123C78] to-[#2864A5] text-2xl font-bold text-white shadow-md">
          {settings.name
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()}
        </div>

        <div className="min-w-0">
          <h3 className="font-bold text-slate-800">{settings.name}</h3>

          <p className="mt-1 break-all text-xs text-slate-500">
            {settings.email}
          </p>

          <div className="mt-2 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Active Staff
            </span>

            <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-semibold text-blue-700">
              {settings.employeeId}
            </span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-sm font-bold text-slate-800">
          Personal Information
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <Field
            label="Full Name"
            value={settings.name}
            onChange={(e) => update("name", e.target.value)}
          />

          <Field
            label="Employee ID"
            value={settings.employeeId}
            disabled
          />

          <Field
            label="Email Address"
            type="email"
            value={settings.email}
            onChange={(e) => update("email", e.target.value)}
          />

          <Field
            label="Phone Number"
            type="tel"
            value={settings.phone}
            onChange={(e) => update("phone", e.target.value)}
          />

          <Field
            label="Alternate Phone"
            type="tel"
            value={settings.alternatePhone}
            onChange={(e) => update("alternatePhone", e.target.value)}
          />

          <Field
            label="Emergency Contact"
            type="tel"
            value={settings.emergencyContact}
            onChange={(e) => update("emergencyContact", e.target.value)}
          />

          <div className="sm:col-span-2">
            <Field
              label="Residential Address"
              value={settings.address}
              onChange={(e) => update("address", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 pt-5">
        <h3 className="mb-4 text-sm font-bold text-slate-800">
          Employment Information
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <Field
            label="Designation"
            value="Main Gate Security Officer"
            disabled
          />

          <Field
            label="Department"
            value="Campus Security"
            disabled
          />

          <Field
            label="Assigned Gate"
            value="Main Entrance Gate"
            disabled
          />

          <Field
            label="Working Shift"
            value="Morning Shift"
            disabled
          />

          <Field
            label="Joining Date"
            value="15/06/2024"
            disabled
          />

          <Field
            label="Account Role"
            value="Main Gate Security"
            disabled
          />
        </div>
      </div>

      <InfoBox icon={IdCard} title="Staff Information">
        Employee ID, designation, gate assignment and working shift are
        managed by the authorized administrator.
      </InfoBox>
    </div>
  );

  /* ---------------- GENERAL SETTINGS ---------------- */

  const renderGeneral = () => (
    <div className="space-y-6">
      <SectionTitle
        title="General Settings"
        description="Manage your application preferences."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        <SelectField
          label="Language"
          value={settings.language}
          onChange={(e) => update("language", e.target.value)}
          options={[
            { label: "English", value: "English" },
            { label: "Telugu", value: "Telugu" },
            { label: "Hindi", value: "Hindi" },
          ]}
        />

        <SelectField
          label="Date Format"
          value={settings.dateFormat}
          onChange={(e) => update("dateFormat", e.target.value)}
          options={[
            { label: "DD/MM/YYYY", value: "DD/MM/YYYY" },
            { label: "MM/DD/YYYY", value: "MM/DD/YYYY" },
            { label: "YYYY-MM-DD", value: "YYYY-MM-DD" },
          ]}
        />

        <SelectField
          label="Time Format"
          value={settings.timeFormat}
          onChange={(e) => update("timeFormat", e.target.value)}
          options={[
            { label: "12-hour", value: "12-hour" },
            { label: "24-hour", value: "24-hour" },
          ]}
        />

        <SelectField
          label="Appearance"
          value={settings.theme}
          onChange={(e) => update("theme", e.target.value)}
          options={[
            { label: "Light", value: "Light" },
            { label: "Dark", value: "Dark" },
            { label: "System Default", value: "System" },
          ]}
        />
      </div>

      <InfoBox icon={Globe} title="Application Preferences">
        These options represent your preferred display settings. Actual theme
        and language switching will require application-wide integration.
      </InfoBox>
    </div>
  );

  /* ---------------- NOTIFICATIONS ---------------- */

  const renderNotifications = () => (
    <div className="space-y-6">
      <SectionTitle
        title="Notification Preferences"
        description="Choose which security and gate notifications you want to receive."
      />

      <SettingsCard>
        <Toggle
          label="Gate Movement Alerts"
          description="Receive student check-out and check-in notifications."
          checked={settings.gateAlerts}
          onChange={(v) => update("gateAlerts", v)}
        />

        <div className="border-t border-slate-100" />

        <Toggle
          label="Late Return Alerts"
          description="Receive alerts when students do not return on time."
          checked={settings.lateReturnAlerts}
          onChange={(v) => update("lateReturnAlerts", v)}
        />

        <div className="border-t border-slate-100" />

        <Toggle
          label="QR Verification Alerts"
          description="Receive notifications for successful and failed QR verification."
          checked={settings.qrAlerts}
          onChange={(v) => update("qrAlerts", v)}
        />

        <div className="border-t border-slate-100" />

        <Toggle
          label="System Notifications"
          description="Receive important application announcements."
          checked={settings.systemNotifications}
          onChange={(v) => update("systemNotifications", v)}
        />

        <div className="border-t border-slate-100" />

        <Toggle
          label="Email Notifications"
          description="Receive selected alerts through email."
          checked={settings.emailNotifications}
          onChange={(v) => update("emailNotifications", v)}
        />

        <div className="border-t border-slate-100" />

        <Toggle
          label="Sound Alerts"
          description="Play sound for important gate events."
          checked={settings.soundAlerts}
          onChange={(v) => update("soundAlerts", v)}
        />
      </SettingsCard>

      <InfoBox icon={Bell} title="Notification Information">
        Notification delivery requires backend email, SMS or push notification
        integration.
      </InfoBox>
    </div>
  );

  /* ---------------- SECURITY SETTINGS ---------------- */

  const renderSecurity = () => (
    <div className="space-y-6">
      <SectionTitle
        title="Security Settings"
        description="Manage account protection and session preferences."
      />

      <SettingsCard>
        <Toggle
          label="Two-Factor Authentication"
          description="Require an additional verification step during login."
          checked={settings.twoFactor}
          onChange={(v) => update("twoFactor", v)}
        />

        <div className="border-t border-slate-100" />

        <Toggle
          label="Login Alerts"
          description="Receive notifications about new account logins."
          checked={settings.loginAlerts}
          onChange={(v) => update("loginAlerts", v)}
        />
      </SettingsCard>

      <div className="max-w-sm">
        <Field
          label="Session Timeout (Minutes)"
          type="number"
          min="1"
          value={settings.sessionTimeout}
          onChange={(e) => update("sessionTimeout", e.target.value)}
        />
      </div>

      <InfoBox icon={Shield} title="Account Protection">
        Never share your account password or OTP with anyone. Contact your
        administrator if you notice suspicious account activity.
      </InfoBox>
    </div>
  );

  /* ---------------- CHANGE PASSWORD ---------------- */

  const renderPassword = () => (
    <div className="space-y-6">
      <SectionTitle
        title="Change Password"
        description="Update your security staff account password."
      />

      <div className="max-w-xl space-y-5">
        <PasswordField
          label="Current Password"
          value={passwords.current}
          onChange={(e) => updatePassword("current", e.target.value)}
        />

        <PasswordField
          label="New Password"
          value={passwords.newPassword}
          onChange={(e) => updatePassword("newPassword", e.target.value)}
        />

        <PasswordField
          label="Confirm New Password"
          value={passwords.confirmPassword}
          onChange={(e) =>
            updatePassword("confirmPassword", e.target.value)
          }
        />
      </div>

      <InfoBox icon={Lock} title="Password Requirements" color="amber">
        Use at least 8 characters. Choose a strong password and do not reuse
        passwords from other accounts.
      </InfoBox>
    </div>
  );

  /* ---------------- SECTION RENDERER ---------------- */

  const renderContent = () => {
    switch (activeSection) {
      case "profile":
        return renderProfile();
      case "general":
        return renderGeneral();
      case "notifications":
        return renderNotifications();
      case "security":
        return renderSecurity();
      case "password":
        return renderPassword();
      default:
        return renderProfile();
    }
  };

  const activeItem = sections.find(
    (section) => section.id === activeSection
  );

  /* ---------------- PAGE UI ---------------- */

  return (
    <div className="security-settings min-h-screen w-full min-w-0 bg-[#F5F7FB] p-3 sm:p-5 lg:p-7">
      <div className="mx-auto max-w-[1500px] space-y-5 sm:space-y-6">

        {/* PAGE HEADER */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>Security Staff</span>
              <ChevronRight size={13} />
              <span className="font-semibold text-[#123C78]">
                Settings
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Account Settings
            </h1>

            <p className="mt-1.5 max-w-2xl text-xs leading-5 text-slate-500 sm:text-sm">
              Manage your profile, application preferences and account security.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2 text-[10px] font-bold text-[#123C78] sm:text-xs">
            <SlidersHorizontal size={15} />
            ACCOUNT CONFIGURATION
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

            {/* MOBILE NAVIGATION */}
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

            {/* DESKTOP NAVIGATION */}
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
                  Security Staff Access
                </span>
              </div>
              <p className="mt-1.5 text-[10px] leading-5 text-slate-500">
                Manage your own profile and account preferences.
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
                    Account Configuration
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
                  Reset Settings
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
            Security Staff Portal
          </div>

          <p className="max-w-2xl text-[10px] leading-5 text-slate-400">
            Demo interface only. Settings are held in temporary React state
            and reset when the page reloads. Backend integration is required
            for persistent settings and account security.
          </p>
        </footer>
      </div>

      {/* LOCAL ANIMATIONS */}
      <style>{`
        .security-settings {
          animation: securitySettingsEnter 0.35s ease-out;
        }

        .settings-content {
          animation: securityContentEnter 0.25s ease-out;
        }

        .security-settings nav::-webkit-scrollbar {
          height: 4px;
        }

        .security-settings nav::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }

        @keyframes securitySettingsEnter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes securityContentEnter {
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
          .security-settings,
          .settings-content {
            animation: none !important;
          }

          .security-settings *,
          .security-settings *::before,
          .security-settings *::after {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
