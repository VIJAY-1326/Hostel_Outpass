
import { useState } from "react";
import {
  Settings,
  Bell,
  Shield,
  Lock,
  User,
  Save,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  Mail,
  ChevronRight,
  SlidersHorizontal,
  KeyRound,
  Building2,
  Phone,
  Briefcase,
  Pencil,
  X,
  Camera,
} from "lucide-react";

const initialSettings = {
  language: "English",
  timezone: "Asia/Kolkata",
  dateFormat: "DD/MM/YYYY",
  emailNotifications: true,
  smsNotifications: true,
  pushNotifications: true,
  outpassAlerts: true,
  otpAlerts: true,
  gateAlerts: true,
  lateReturnAlerts: true,
  twoFactor: true,
  loginAlerts: true,
  sessionTimeout: "30",
  passwordExpiry: "90",
};

const initialProfile = {
  name: "Ramesh Kumar",
  employeeId: "CT-2026-001",
  email: "ramesh.caretaker@hostel.edu",
  phone: "+91 98765 43210",
  designation: "Hostel Caretaker",
  department: "Hostel Administration",
  hostel: "Boys Hostel",
  block: "Block A",
};

const sections = [
  { id: "my-profile", label: "My Profile", icon: User },
  { id: "general", label: "General Settings", icon: Settings },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security Settings", icon: Shield },
  { id: "password", label: "Change Password", icon: Lock },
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

function SettingsCard({ children }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 sm:px-5">
      {children}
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
        <p className="mt-1 text-[10px] leading-5 text-slate-500 sm:text-xs">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? "bg-[#123C78]" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  disabled = false,
  type = "text",
  placeholder = "",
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
        disabled={disabled}
        placeholder={placeholder}
        className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#123C78] focus:ring-4 focus:ring-blue-50 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500"
      />
    </div>
  );
}

function ProfileInfo({ icon: Icon, label, value }) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#123C78]">
        <Icon size={17} />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-medium text-slate-500">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold text-slate-800">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

/* ---------------- MAIN PAGE ---------------- */

export default function CaretakerAccountSettings() {
  const [activeSection, setActiveSection] = useState("my-profile");
  const [settings, setSettings] = useState(initialSettings);
  const [profile, setProfile] = useState(initialProfile);
  const [editProfile, setEditProfile] = useState(false);
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");

  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    newPassword: false,
    confirm: false,
  });

  const update = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
    setMessage("");
  };

  const updateProfile = (key, value) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const changeSection = (id) => {
    setActiveSection(id);
    setMessage("");
    setSaved(false);
  };

  const saveSettings = () => {
    setSaved(true);
    setMessage("");
  };

  const resetSettings = () => {
    if (
      window.confirm("Are you sure you want to reset all caretaker settings?")
    ) {
      setSettings({ ...initialSettings });
      setSaved(false);
      setMessage("");
    }
  };

  /* ---------------- MY PROFILE ---------------- */

  const renderMyProfile = () => (
    <div className="space-y-6">
      <SectionTitle
        title="My Profile"
        description="View and manage your personal caretaker account information."
      />

      {/* PROFILE HEADER */}
      <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-blue-50 to-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#123C78] to-[#2864A5] text-2xl font-bold text-white shadow-lg">
            {profile.name
              .split(" ")
              .map((part) => part[0])
              .join("")}

            <button
              type="button"
              title="Profile photo (backend integration required)"
              className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-white text-[#123C78] shadow"
              onClick={() => {
                setMessage("Profile photo upload will be available after backend integration.");
                setMessageType("info");
              }}
            >
              <Camera size={15} />
            </button>
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-bold text-slate-800">
              {profile.name}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {profile.designation}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold text-emerald-700">
                Active Account
              </span>
              <span className="rounded-full bg-blue-100 px-3 py-1 text-[10px] font-bold text-[#123C78]">
                Caretaker
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setEditProfile(true);
              setMessage("");
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#0d2e5e]"
          >
            <Pencil size={15} />
            Edit Profile
          </button>
        </div>
      </div>

      {/* PERSONAL INFORMATION */}
      <div>
        <div className="mb-3 flex items-center gap-2">
          <User size={17} className="text-[#123C78]" />
          <h3 className="text-sm font-bold text-slate-800">
            Personal Information
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ProfileInfo
            icon={User}
            label="Full Name"
            value={profile.name}
          />
          <ProfileInfo
            icon={KeyRound}
            label="Employee ID"
            value={profile.employeeId}
          />
          <ProfileInfo
            icon={Mail}
            label="Email Address"
            value={profile.email}
          />
          <ProfileInfo
            icon={Phone}
            label="Phone Number"
            value={profile.phone}
          />
          <ProfileInfo
            icon={Briefcase}
            label="Designation"
            value={profile.designation}
          />
          <ProfileInfo
            icon={Building2}
            label="Department"
            value={profile.department}
          />
        </div>
      </div>

      {/* HOSTEL ASSIGNMENT */}
      <div>
        <div className="mb-3 flex items-center gap-2">
          <Building2 size={17} className="text-[#123C78]" />
          <h3 className="text-sm font-bold text-slate-800">
            Hostel Assignment
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ProfileInfo
            icon={Building2}
            label="Assigned Hostel"
            value={profile.hostel}
          />
          <ProfileInfo
            icon={Building2}
            label="Assigned Block"
            value={profile.block}
          />
        </div>
      </div>

      <InfoBox icon={Shield} title="Profile Access Information">
        Employee ID, designation and hostel assignment are controlled by
        authorized administrators. Contact your administrator if these
        details need correction.
      </InfoBox>
    </div>
  );

  /* ---------------- EDIT PROFILE MODAL ---------------- */

  const renderEditProfile = () =>
    editProfile && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm">
        <div className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h3 className="text-base font-bold text-slate-800">
                Edit My Profile
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Update your personal information.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEditProfile(false)}
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X size={19} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
            <Field
              label="Full Name"
              value={profile.name}
              onChange={(e) => updateProfile("name", e.target.value)}
            />
            <Field
              label="Employee ID"
              value={profile.employeeId}
              disabled
            />
            <Field
              label="Email Address"
              value={profile.email}
              onChange={(e) => updateProfile("email", e.target.value)}
              type="email"
            />
            <Field
              label="Phone Number"
              value={profile.phone}
              onChange={(e) => updateProfile("phone", e.target.value)}
            />
            <Field
              label="Designation"
              value={profile.designation}
              disabled
            />
            <Field
              label="Department"
              value={profile.department}
              disabled
            />
            <Field
              label="Assigned Hostel"
              value={profile.hostel}
              disabled
            />
            <Field
              label="Assigned Block"
              value={profile.block}
              disabled
            />
          </div>

          <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row">
            <button
              type="button"
              onClick={() => setEditProfile(false)}
              className="rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                setEditProfile(false);
                setSaved(true);
                setMessage(
                  "Profile updated in the current demo session. Backend integration is required for permanent saving."
                );
                setMessageType("info");
              }}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0d2e5e]"
            >
              <Save size={15} />
              Save Profile
            </button>
          </div>
        </div>
      </div>
    );

  /* ---------------- GENERAL SETTINGS ---------------- */

  const renderGeneral = () => (
    <div className="space-y-6">
      <SectionTitle
        title="General Settings"
        description="Manage your caretaker portal preferences."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Preferred Language
          </label>
          <select
            value={settings.language}
            onChange={(e) => update("language", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#123C78]"
          >
            <option>English</option>
            <option>Telugu</option>
            <option>Hindi</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Time Zone
          </label>
          <select
            value={settings.timezone}
            onChange={(e) => update("timezone", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#123C78]"
          >
            <option value="Asia/Kolkata">India Standard Time (IST)</option>
            <option value="UTC">UTC</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Date Format
          </label>
          <select
            value={settings.dateFormat}
            onChange={(e) => update("dateFormat", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#123C78]"
          >
            <option>DD/MM/YYYY</option>
            <option>MM/DD/YYYY</option>
            <option>YYYY-MM-DD</option>
          </select>
        </div>

        <Field label="Assigned Department" value={profile.department} disabled />
      </div>

      <InfoBox icon={Settings} title="Portal Preferences">
        These preferences control how information is displayed in your
        caretaker portal. Hostel assignment and access permissions are
        managed by authorized administrators.
      </InfoBox>
    </div>
  );

  /* ---------------- NOTIFICATIONS ---------------- */

  const renderNotifications = () => (
    <div className="space-y-6">
      <SectionTitle
        title="Notification Preferences"
        description="Choose which caretaker notifications should be enabled."
      />

      <SettingsCard>
        <Toggle
          label="Email Notifications"
          description="Receive updates through your registered email."
          checked={settings.emailNotifications}
          onChange={(v) => update("emailNotifications", v)}
        />
        <div className="border-t border-slate-100" />
        <Toggle
          label="SMS Notifications"
          description="Receive important alerts through SMS."
          checked={settings.smsNotifications}
          onChange={(v) => update("smsNotifications", v)}
        />
        <div className="border-t border-slate-100" />
        <Toggle
          label="Push Notifications"
          description="Receive notifications inside the application."
          checked={settings.pushNotifications}
          onChange={(v) => update("pushNotifications", v)}
        />
      </SettingsCard>

      <div>
        <h3 className="mb-1 text-sm font-bold text-slate-800">
          Hostel Activity Notifications
        </h3>
        <p className="mb-3 text-xs text-slate-500">
          Select which assigned-hostel activities you want to monitor.
        </p>

        <SettingsCard>
          <Toggle
            label="Outpass Request Alerts"
            description="Updates about new student outpass requests."
            checked={settings.outpassAlerts}
            onChange={(v) => update("outpassAlerts", v)}
          />
          <div className="border-t border-slate-100" />
          <Toggle
            label="Parent OTP Alerts"
            description="Updates about parent OTP verification."
            checked={settings.otpAlerts}
            onChange={(v) => update("otpAlerts", v)}
          />
          <div className="border-t border-slate-100" />
          <Toggle
            label="Gate Movement Alerts"
            description="Student check-in and check-out notifications."
            checked={settings.gateAlerts}
            onChange={(v) => update("gateAlerts", v)}
          />
          <div className="border-t border-slate-100" />
          <Toggle
            label="Late Return Alerts"
            description="Alerts when students exceed their expected return time."
            checked={settings.lateReturnAlerts}
            onChange={(v) => update("lateReturnAlerts", v)}
          />
        </SettingsCard>
      </div>

      <InfoBox icon={Mail} title="Notification Channels">
        Email, SMS and push notifications require configured notification
        services in the backend.
      </InfoBox>
    </div>
  );

  /* ---------------- SECURITY SETTINGS ---------------- */

  const renderSecurity = () => (
    <div className="space-y-6">
      <SectionTitle
        title="Security Settings"
        description="Manage account security and session preferences."
      />

      <SettingsCard>
        <Toggle
          label="Two-Factor Authentication"
          description="Additional verification for account login."
          checked={settings.twoFactor}
          onChange={(v) => update("twoFactor", v)}
        />
        <div className="border-t border-slate-100" />
        <Toggle
          label="Login Alerts"
          description="Receive notifications about account login activity."
          checked={settings.loginAlerts}
          onChange={(v) => update("loginAlerts", v)}
        />
      </SettingsCard>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Session Timeout
          </label>
          <select
            value={settings.sessionTimeout}
            onChange={(e) => update("sessionTimeout", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#123C78]"
          >
            <option value="15">15 Minutes</option>
            <option value="30">30 Minutes</option>
            <option value="60">60 Minutes</option>
            <option value="120">120 Minutes</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
            Password Expiry
          </label>
          <select
            value={settings.passwordExpiry}
            onChange={(e) => update("passwordExpiry", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#123C78]"
          >
            <option value="30">30 Days</option>
            <option value="60">60 Days</option>
            <option value="90">90 Days</option>
            <option value="180">180 Days</option>
          </select>
        </div>
      </div>

      <InfoBox icon={Shield} title="Role-Based Access Control">
        Your caretaker account can access only the features and hostel
        information assigned by the institution. Security policies must be
        enforced by the authentication backend.
      </InfoBox>
    </div>
  );

  /* ---------------- CHANGE PASSWORD ---------------- */

  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (!passwords.current || !passwords.newPassword || !passwords.confirm) {
      setMessage("Please complete all password fields.");
      setMessageType("error");
      return;
    }

    if (passwords.newPassword.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      setMessageType("error");
      return;
    }

    if (passwords.newPassword !== passwords.confirm) {
      setMessage("New password and confirmation do not match.");
      setMessageType("error");
      return;
    }

    if (passwords.current === passwords.newPassword) {
      setMessage("New password must be different from current password.");
      setMessageType("error");
      return;
    }

    setMessage(
      "Validation successful. Actual password changes require authentication integration."
    );
    setMessageType("info");
    setPasswords({ current: "", newPassword: "", confirm: "" });
  };

  const renderPassword = () => (
    <div className="space-y-6">
      <SectionTitle
        title="Change Password"
        description="Update your caretaker account password."
      />

      <form onSubmit={handlePasswordChange} className="max-w-xl space-y-5">
        {[
          { key: "current", label: "Current Password" },
          { key: "newPassword", label: "New Password" },
          { key: "confirm", label: "Confirm New Password" },
        ].map((item) => (
          <div key={item.key}>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              {item.label}
            </label>

            <div className="relative">
              <input
                type={showPasswords[item.key] ? "text" : "password"}
                value={passwords[item.key]}
                onChange={(e) => {
                  setPasswords((prev) => ({
                    ...prev,
                    [item.key]: e.target.value,
                  }));
                  setMessage("");
                }}
                placeholder={`Enter ${item.label.toLowerCase()}`}
                autoComplete="off"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 pr-11 text-sm outline-none focus:border-[#123C78] focus:ring-4 focus:ring-blue-50"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPasswords((prev) => ({
                    ...prev,
                    [item.key]: !prev[item.key],
                  }))
                }
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                {showPasswords[item.key] ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>
        ))}

        <InfoBox icon={KeyRound} title="Password Requirements" color="amber">
          Use at least 8 characters. A combination of letters, numbers and
          special characters is recommended. Never share your password.
        </InfoBox>

        <div className="flex justify-end border-t border-slate-100 pt-5">
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#0d2e5e]"
          >
            <Lock size={16} />
            Validate Password Change
          </button>
        </div>
      </form>
    </div>
  );

  /* ---------------- CONTENT RENDERER ---------------- */

  const renderContent = () => {
    switch (activeSection) {
      case "my-profile":
        return renderMyProfile();
      case "general":
        return renderGeneral();
      case "notifications":
        return renderNotifications();
      case "security":
        return renderSecurity();
      case "password":
        return renderPassword();
      default:
        return renderMyProfile();
    }
  };

  const activeItem = sections.find((s) => s.id === activeSection);
  const ActiveIcon = activeItem?.icon;

  /* ---------------- PAGE UI ---------------- */

  return (
    <div className="caretaker-settings min-h-screen w-full min-w-0 bg-[#F5F7FB] p-3 sm:p-5 lg:p-7">
      <div className="mx-auto max-w-[1500px] space-y-5 sm:space-y-6">

        {/* HEADER */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
              <span>Caretaker</span>
              <ChevronRight size={13} />
              <span className="font-semibold text-[#123C78]">Settings</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Account Settings
            </h1>

            <p className="mt-1.5 max-w-2xl text-xs leading-5 text-slate-500 sm:text-sm">
              Manage your profile, account preferences, notifications and
              security configurations.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2 text-[10px] font-bold text-[#123C78] sm:text-xs">
            <SlidersHorizontal size={15} />
            ACCOUNT CONFIGURATION
          </div>
        </header>

        {/* MESSAGE */}
        {message && (
          <div
            role="status"
            className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${
              messageType === "error"
                ? "border-rose-100 bg-rose-50 text-rose-700"
                : "border-blue-100 bg-blue-50 text-blue-800"
            }`}
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <p className="flex-1">{message}</p>
            <button
              type="button"
              onClick={() => setMessage("")}
              aria-label="Dismiss message"
            >
              ×
            </button>
          </div>
        )}

        {/* MAIN LAYOUT */}
        <div className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[270px_minmax(0,1fr)] lg:gap-6">

          {/* SETTINGS SIDEBAR */}
          <aside className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm lg:sticky lg:top-5">
            <div className="hidden px-3 py-3 lg:block">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                Settings Menu
              </p>
              <h2 className="mt-1 text-sm font-bold text-slate-800">
                Configuration
              </h2>
            </div>

            {/* MOBILE MENU */}
            <nav className="flex gap-2 overflow-x-auto pb-1 lg:hidden">
              {sections.map((section) => {
                const Icon = section.icon;
                const active = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => changeSection(section.id)}
                    className={`flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2.5 text-[11px] font-semibold transition ${
                      active
                        ? "border-[#123C78] bg-[#123C78] text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-blue-50"
                    }`}
                  >
                    <Icon size={15} />
                    {section.label}
                  </button>
                );
              })}
            </nav>

            {/* DESKTOP MENU */}
            <nav className="hidden space-y-1 lg:block">
              {sections.map((section) => {
                const Icon = section.icon;
                const active = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => changeSection(section.id)}
                    className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs font-semibold transition ${
                      active
                        ? "bg-[#EAF2FF] text-[#123C78] shadow-sm"
                        : "text-slate-600 hover:bg-slate-50 hover:text-[#123C78]"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        active
                          ? "bg-[#123C78] text-white"
                          : "bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-[#123C78]"
                      }`}
                    >
                      <Icon size={17} />
                    </span>

                    <span className="min-w-0 flex-1">{section.label}</span>

                    {active && <ChevronRight size={15} />}
                  </button>
                );
              })}
            </nav>

            {/* HOSTEL ACCESS */}
            <div className="mt-4 hidden rounded-xl border border-blue-100 bg-blue-50/70 p-3 lg:block">
              <div className="flex items-center gap-2 text-[#123C78]">
                <Building2 size={15} />
                <span className="text-[10px] font-bold">
                  Caretaker Access
                </span>
              </div>
              <p className="mt-1.5 text-[10px] leading-5 text-slate-500">
                {profile.hostel} · {profile.block}
              </p>
            </div>
          </aside>

          {/* CONTENT PANEL */}
          <main className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 bg-gradient-to-r from-white to-slate-50/70 px-4 py-4 sm:px-6 sm:py-5">
              <div className="flex items-center gap-3">
                {ActiveIcon && (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                    <ActiveIcon size={20} />
                  </div>
                )}

                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Caretaker Configuration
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
              {activeSection !== "password" &&
                activeSection !== "my-profile" && (
                  <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="button"
                      onClick={resetSettings}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 sm:w-auto sm:py-2.5"
                    >
                      <RotateCcw size={16} />
                      Reset All Settings
                    </button>

                    <button
                      type="button"
                      onClick={saveSettings}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123C78] px-6 py-3 text-xs font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#0d2e5e] sm:w-auto sm:py-2.5"
                    >
                      <Save size={16} />
                      Save Changes
                    </button>
                  </div>
                )}

              {saved && (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-emerald-700">
                  <CheckCircle size={19} className="mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold">
                      Changes saved successfully!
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
            Caretaker Portal
          </div>
          <p className="max-w-2xl text-[10px] leading-5 text-slate-400">
            Demo interface. Profile and settings are held in React state.
            Backend integration is required for permanent updates.
          </p>
        </footer>
      </div>

      {renderEditProfile()}

      <style>{`
        .caretaker-settings {
          animation: caretakerSettingsEnter 0.35s ease-out;
        }

        .settings-content {
          animation: caretakerContentEnter 0.25s ease-out;
        }

        .caretaker-settings nav::-webkit-scrollbar {
          height: 4px;
        }

        .caretaker-settings nav::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }

        @keyframes caretakerSettingsEnter {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes caretakerContentEnter {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .caretaker-settings,
          .settings-content {
            animation: none !important;
          }
          .caretaker-settings *,
          .caretaker-settings *::before,
          .caretaker-settings *::after {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
