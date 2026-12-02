
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  UserRound,
  Settings,
  Bell,
  ShieldCheck,
  LockKeyhole,
  Save,
  RotateCcw,
  CheckCircle2,
  Info,
  Eye,
  EyeOff,
  GraduationCap,
} from "lucide-react";

// Initial Profile Data
const initialProfile = {
  name: "Vijay Sai",
  rollNumber: "23A91A6201",
  email: "vijaysaimalla@gmail.com",
  phone: "8074325649",
  alternatePhone: "",
  department: "CSD - Data Science",
  year: "3rd Year",
  hostel: "Boys Hostel - Block A",
  room: "A-204",
  address: "",
  parentName: "Ramesh Kumar",
  parentPhone: "",
};

// Initial Preferences
const initialPreferences = {
  language: "English",
  dateFormat: "DD/MM/YYYY",
  theme: "Light",

  emailNotifications: true,
  outpassUpdates: true,
  parentVerification: true,
  gateTransactions: true,
  lateReturnAlerts: true,
  announcements: true,

  loginAlerts: true,
  twoFactor: false,
  sessionTimeout: "30 Minutes",
};

// Settings Navigation
const sections = [
  { id: "profile", label: "My Profile", icon: UserRound },
  { id: "general", label: "General Settings", icon: Settings },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security Settings", icon: ShieldCheck },
  { id: "password", label: "Change Password", icon: LockKeyhole },
];

// Reusable Input Field
function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  disabled = false,
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-700">
        {label}
      </label>

      <input
        type={type}
        value={value}
        disabled={disabled}
        placeholder={placeholder || `Enter ${label.toLowerCase()}`}
        onChange={(e) => onChange?.(e.target.value)}
        className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
          disabled
            ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400"
            : "border-slate-200 bg-white text-slate-700 focus:border-[#123C78] focus:ring-2 focus:ring-blue-100"
        }`}
      />
    </div>
  );
}

// Reusable Select Field
function SelectField({ label, value, onChange, options }) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-700">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-[#123C78] focus:ring-2 focus:ring-blue-100"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

// Reusable Toggle
function Toggle({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-slate-700">
          {label}
        </p>

        {description && (
          <p className="mt-1 text-xs leading-5 text-slate-400">
            {description}
          </p>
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
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

// Reusable Settings Card
function SettingsCard({ title, description, children }) {
  return (
    <div className="rounded-xl border border-slate-200 p-4 sm:p-5">
      <div className="mb-4">
        <h3 className="text-sm font-bold text-slate-800">
          {title}
        </h3>

        {description && (
          <p className="mt-1 text-xs text-slate-500">
            {description}
          </p>
        )}
      </div>

      {children}
    </div>
  );
}

// Information Box
function InfoBox({ children }) {
  return (
    <div className="flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50 p-4 text-xs leading-5 text-blue-800">
      <Info size={17} className="mt-0.5 shrink-0" />
      <p>{children}</p>
    </div>
  );
}

// Password Input
function PasswordField({ label, value, onChange }) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label className="text-sm font-semibold text-slate-700">
        {label}
      </label>

      <div className="relative mt-2">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={`Enter ${label.toLowerCase()}`}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-12 text-sm outline-none focus:border-[#123C78] focus:ring-2 focus:ring-blue-100"
        />

        <button
          type="button"
          onClick={() => setVisible(!visible)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}

function AccountSettings() {
  const [activeSection, setActiveSection] = useState("profile");

  const [profile, setProfile] = useState(initialProfile);

  const [preferences, setPreferences] = useState(initialPreferences);

  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Update Profile
  const updateProfile = (key, value) => {
    setProfile((previous) => ({
      ...previous,
      [key]: value,
    }));

    setMessage("");
    setError("");
  };

  // Update Preferences
  const updatePreference = (key, value) => {
    setPreferences((previous) => ({
      ...previous,
      [key]: value,
    }));

    setMessage("");
    setError("");
  };

  // Update Password
  const updatePassword = (key, value) => {
    setPasswords((previous) => ({
      ...previous,
      [key]: value,
    }));

    setError("");
    setMessage("");
  };

  // Save Settings
  const saveSettings = () => {
    setError("");
    setMessage("");

    if (activeSection === "password") {
      if (
        !passwords.current ||
        !passwords.newPassword ||
        !passwords.confirm
      ) {
        setError("Please fill in all password fields.");
        return;
      }

      if (passwords.newPassword.length < 8) {
        setError("New password must contain at least 8 characters.");
        return;
      }

      if (passwords.newPassword !== passwords.confirm) {
        setError("New password and confirmation do not match.");
        return;
      }

      setMessage(
        "Password form validated. Backend authentication is required to change your actual password."
      );

      return;
    }

    setMessage("Settings updated in this demo session.");
  };

  // Reset Current Section
  const resetSettings = () => {
    if (activeSection === "profile") {
      setProfile(initialProfile);
    }

    if (
      activeSection === "general" ||
      activeSection === "notifications" ||
      activeSection === "security"
    ) {
      setPreferences(initialPreferences);
    }

    if (activeSection === "password") {
      setPasswords({
        current: "",
        newPassword: "",
        confirm: "",
      });
    }

    setError("");
    setMessage("This section has been reset.");
  };

  const activeItem = sections.find(
    (item) => item.id === activeSection
  );

  const ActiveIcon = activeItem.icon;

  return (
    <div className="min-h-screen bg-[#F5F7FB] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px] space-y-6">

        {/* Page Header */}
        <section>
          <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
            <Link
              to="/student/dashboard"
              className="hover:text-[#123C78]"
            >
              Student Portal
            </Link>

            <span>/</span>

            <span className="font-medium text-[#123C78]">
              Settings
            </span>
          </div>

          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Account Settings
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your personal information, preferences and account security.
          </p>
        </section>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">

          {/* Settings Sidebar */}
          <aside className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm lg:sticky lg:top-5 lg:col-span-3">

            <div className="px-3 pb-3 pt-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Account Preferences
              </p>
            </div>

            <nav className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
              {sections.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveSection(item.id);
                      setMessage("");
                      setError("");
                    }}
                    className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition lg:w-full ${
                      active
                        ? "bg-blue-50 text-[#123C78]"
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        active
                          ? "bg-[#123C78] text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <Icon size={17} />
                    </span>

                    <span className="whitespace-nowrap">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-4 hidden rounded-xl bg-slate-50 p-4 lg:block">
              <div className="flex items-center gap-2 text-[#123C78]">
                <ShieldCheck size={17} />
                <p className="text-xs font-bold">
                  Account Protection
                </p>
              </div>

              <p className="mt-2 text-xs leading-5 text-slate-500">
                Keep your contact details updated and never share your password or outpass QR code.
              </p>
            </div>
          </aside>

          {/* Main Settings Panel */}
          <main className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-9">

            {/* Panel Header */}
            <div className="border-b border-slate-100 bg-gradient-to-r from-white to-slate-50 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                  <ActiveIcon size={23} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {activeItem.label}
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    {activeSection === "profile" &&
                      "View and update your student profile information."}

                    {activeSection === "general" &&
                      "Customize your portal experience."}

                    {activeSection === "notifications" &&
                      "Choose which account updates you receive."}

                    {activeSection === "security" &&
                      "Manage your student account security."}

                    {activeSection === "password" &&
                      "Update your account password securely."}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6 p-5 sm:p-6">

              {/* ================= MY PROFILE ================= */}
              {activeSection === "profile" && (
                <>
                  <SettingsCard
                    title="Personal Information"
                    description="Your basic personal and contact details."
                  >
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                      <Field
                        label="Full Name"
                        value={profile.name}
                        onChange={(value) =>
                          updateProfile("name", value)
                        }
                      />

                      <Field
                        label="Roll Number"
                        value={profile.rollNumber}
                        disabled
                      />

                      <Field
                        label="Email Address"
                        type="email"
                        value={profile.email}
                        onChange={(value) =>
                          updateProfile("email", value)
                        }
                      />

                      <Field
                        label="Mobile Number"
                        value={profile.phone}
                        onChange={(value) =>
                          updateProfile("phone", value)
                        }
                      />

                      <Field
                        label="Alternate Mobile Number"
                        value={profile.alternatePhone}
                        onChange={(value) =>
                          updateProfile("alternatePhone", value)
                        }
                      />

                      <Field
                        label="Residential Address"
                        value={profile.address}
                        onChange={(value) =>
                          updateProfile("address", value)
                        }
                      />

                    </div>
                  </SettingsCard>

                  <SettingsCard
                    title="Academic & Hostel Information"
                    description="Institution and hostel details assigned to your account."
                  >
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                      <Field
                        label="Department"
                        value={profile.department}
                        disabled
                      />

                      <Field
                        label="Academic Year"
                        value={profile.year}
                        disabled
                      />

                      <Field
                        label="Hostel"
                        value={profile.hostel}
                        disabled
                      />

                      <Field
                        label="Room Number"
                        value={profile.room}
                        disabled
                      />

                    </div>

                    <div className="mt-4">
                      <InfoBox>
                        Academic, roll number and hostel assignment details are managed by the administration. Contact your Hostel Admin if any information is incorrect.
                      </InfoBox>
                    </div>
                  </SettingsCard>

                  <SettingsCard
                    title="Parent / Guardian Information"
                    description="Contact details used for outpass verification."
                  >
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                      <Field
                        label="Parent / Guardian Name"
                        value={profile.parentName}
                        onChange={(value) =>
                          updateProfile("parentName", value)
                        }
                      />

                      <Field
                        label="Parent Mobile Number"
                        value={profile.parentPhone}
                        onChange={(value) =>
                          updateProfile("parentPhone", value)
                        }
                      />

                    </div>

                    <div className="mt-4">
                      <InfoBox>
                        Keep your parent's mobile number updated to avoid OTP verification issues during outpass applications.
                      </InfoBox>
                    </div>
                  </SettingsCard>
                </>
              )}

              {/* ================= GENERAL SETTINGS ================= */}
              {activeSection === "general" && (
                <>
                  <SettingsCard
                    title="Portal Preferences"
                    description="Customize how information is displayed."
                  >
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                      <SelectField
                        label="Language"
                        value={preferences.language}
                        onChange={(value) =>
                          updatePreference("language", value)
                        }
                        options={[
                          "English",
                          "Telugu",
                          "Hindi",
                        ]}
                      />

                      <SelectField
                        label="Date Format"
                        value={preferences.dateFormat}
                        onChange={(value) =>
                          updatePreference("dateFormat", value)
                        }
                        options={[
                          "DD/MM/YYYY",
                          "MM/DD/YYYY",
                          "YYYY-MM-DD",
                        ]}
                      />

                      <SelectField
                        label="Theme"
                        value={preferences.theme}
                        onChange={(value) =>
                          updatePreference("theme", value)
                        }
                        options={[
                          "Light",
                          "Dark",
                          "System Default",
                        ]}
                      />

                    </div>
                  </SettingsCard>

                  <SettingsCard
                    title="Display Information"
                    description="Portal display preferences."
                  >
                    <InfoBox>
                      These preferences currently update the settings form only. Applying language and theme throughout the portal requires connecting them to the global application theme and localization system.
                    </InfoBox>
                  </SettingsCard>
                </>
              )}

              {/* ================= NOTIFICATIONS ================= */}
              {activeSection === "notifications" && (
                <>
                  <SettingsCard
                    title="Outpass Notifications"
                    description="Receive updates about your outpass requests."
                  >
                    <Toggle
                      label="Outpass Status Updates"
                      description="Get updates when your request is approved or rejected."
                      checked={preferences.outpassUpdates}
                      onChange={(value) =>
                        updatePreference("outpassUpdates", value)
                      }
                    />

                    <div className="border-t border-slate-100">
                      <Toggle
                        label="Parent Verification Updates"
                        description="Receive notifications when parent verification is completed."
                        checked={preferences.parentVerification}
                        onChange={(value) =>
                          updatePreference("parentVerification", value)
                        }
                      />
                    </div>

                    <div className="border-t border-slate-100">
                      <Toggle
                        label="Gate Transaction Updates"
                        description="Receive check-out and check-in status updates."
                        checked={preferences.gateTransactions}
                        onChange={(value) =>
                          updatePreference("gateTransactions", value)
                        }
                      />
                    </div>

                    <div className="border-t border-slate-100">
                      <Toggle
                        label="Late Return Alerts"
                        description="Receive reminders and alerts about return timings."
                        checked={preferences.lateReturnAlerts}
                        onChange={(value) =>
                          updatePreference("lateReturnAlerts", value)
                        }
                      />
                    </div>
                  </SettingsCard>

                  <SettingsCard
                    title="Other Notifications"
                    description="Manage general account communication."
                  >
                    <Toggle
                      label="Email Notifications"
                      description="Receive supported notifications through email."
                      checked={preferences.emailNotifications}
                      onChange={(value) =>
                        updatePreference("emailNotifications", value)
                      }
                    />

                    <div className="border-t border-slate-100">
                      <Toggle
                        label="College Announcements"
                        description="Receive important college and hostel announcements."
                        checked={preferences.announcements}
                        onChange={(value) =>
                          updatePreference("announcements", value)
                        }
                      />
                    </div>
                  </SettingsCard>
                </>
              )}

              {/* ================= SECURITY SETTINGS ================= */}
              {activeSection === "security" && (
                <>
                  <SettingsCard
                    title="Login Security"
                    description="Control how your student account is protected."
                  >
                    <Toggle
                      label="Login Alerts"
                      description="Receive an alert when a new login is detected."
                      checked={preferences.loginAlerts}
                      onChange={(value) =>
                        updatePreference("loginAlerts", value)
                      }
                    />

                    <div className="border-t border-slate-100">
                      <Toggle
                        label="Two-Factor Authentication"
                        description="Enable an additional verification step during login when supported."
                        checked={preferences.twoFactor}
                        onChange={(value) =>
                          updatePreference("twoFactor", value)
                        }
                      />
                    </div>
                  </SettingsCard>

                  <SettingsCard
                    title="Session Management"
                    description="Choose the inactivity period after which your session should expire."
                  >
                    <SelectField
                      label="Session Timeout"
                      value={preferences.sessionTimeout}
                      onChange={(value) =>
                        updatePreference("sessionTimeout", value)
                      }
                      options={[
                        "15 Minutes",
                        "30 Minutes",
                        "1 Hour",
                        "2 Hours",
                      ]}
                    />
                  </SettingsCard>

                  <InfoBox>
                    Actual login alerts, two-factor authentication and session expiry must be enforced by the backend authentication system. These controls are currently UI preferences only.
                  </InfoBox>
                </>
              )}

              {/* ================= CHANGE PASSWORD ================= */}
              {activeSection === "password" && (
                <>
                  <SettingsCard
                    title="Change Account Password"
                    description="Use a strong password that you do not share with others."
                  >
                    <div className="space-y-5">

                      <PasswordField
                        label="Current Password"
                        value={passwords.current}
                        onChange={(value) =>
                          updatePassword("current", value)
                        }
                      />

                      <PasswordField
                        label="New Password"
                        value={passwords.newPassword}
                        onChange={(value) =>
                          updatePassword("newPassword", value)
                        }
                      />

                      <PasswordField
                        label="Confirm New Password"
                        value={passwords.confirm}
                        onChange={(value) =>
                          updatePassword("confirm", value)
                        }
                      />

                    </div>

                    <div className="mt-5 rounded-xl bg-slate-50 p-4">
                      <p className="text-xs font-bold text-slate-700">
                        Password Requirements
                      </p>

                      <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-500">
                        <li>Minimum 8 characters.</li>
                        <li>Use a combination of letters and numbers.</li>
                        <li>Avoid using easily guessed personal information.</li>
                        <li>Do not reuse your previous password.</li>
                      </ul>
                    </div>
                  </SettingsCard>

                  <InfoBox>
                    Password changes must be handled by the backend authentication service. This frontend only validates the entered values; it does not change or store your actual password.
                  </InfoBox>
                </>
              )}

              {/* Error Message */}
              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  <Info size={17} className="mt-0.5 shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              {/* Success Message */}
              {message && (
                <div className="flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                  <p>{message}</p>
                </div>
              )}

              {/* Bottom Actions */}
              <div className="flex flex-col-reverse justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">

                <button
                  type="button"
                  onClick={resetSettings}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  <RotateCcw size={16} />
                  Reset Section
                </button>

                <button
                  type="button"
                  onClick={saveSettings}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-900"
                >
                  <Save size={16} />
                  Save Changes
                </button>

              </div>
            </div>
          </main>
        </div>

        {/* Footer */}
        <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-400">
          Hostel Outpass Management System · Student Portal
        </footer>

      </div>
    </div>
  );
}

export default AccountSettings;
