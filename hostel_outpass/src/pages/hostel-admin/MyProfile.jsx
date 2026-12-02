
import { useRef, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  Building2,
  ShieldCheck,
  CalendarDays,
  MapPin,
  Pencil,
  Camera,
  Save,
  X,
  LockKeyhole,
  Eye,
  EyeOff,
  BriefcaseBusiness,
  BadgeCheck,
  Clock,
  AlertCircle,
  CheckCircle2,
  KeyRound,
} from "lucide-react";

const initialProfile = {
  name: "Vijay Kumar",
  employeeId: "HA-2026-001",
  email: "hosteladmin@example.com",
  phone: "9876543210",
  gender: "Male",
  designation: "Hostel Administrator",
  hostel: "Boys Hostel A",
  department: "Hostel Administration",
  joiningDate: "2024-06-15",
  address: "Aditya Institute of Technology and Management",
  city: "Tekkali, Andhra Pradesh",
  bio: "Responsible for hostel administration, student outpass approvals, caretaker management and hostel operations.",
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

function Field({ label, icon: Icon, children }) {
  return (
    <div>
      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-700">
        {Icon && <Icon size={15} className="text-slate-400" />}
        {label}
      </label>
      {children}
    </div>
  );
}

function InfoItem({ label, value, icon: Icon }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-3.5">
      <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
        <Icon size={17} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-400">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold text-slate-800">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

export default function MyProfile() {
  const [profile, setProfile] = useState(initialProfile);
  const [form, setForm] = useState(initialProfile);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [photo, setPhoto] = useState("");
  const [passwordModal, setPasswordModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    current: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordError, setPasswordError] = useState("");
  const fileInputRef = useRef(null);

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const updateForm = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setError("");
    setSuccess("");
  };

  const startEditing = () => {
    setForm({ ...profile });
    setEditing(true);
    setError("");
    setSuccess("");
  };

  const cancelEditing = () => {
    setForm({ ...profile });
    setEditing(false);
    setError("");
  };

  const saveProfile = (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError("Please fill in your name, email and phone number.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid email address.");
      return;
    }

    setProfile({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
    });

    setEditing(false);
    setSuccess("Profile details updated successfully.");
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setPhoto(String(reader.result));
      setSuccess("Profile photo preview updated.");
    };
    reader.readAsDataURL(file);
  };

  const updatePasswordField = (key, value) => {
    setPasswordForm((previous) => ({
      ...previous,
      [key]: value,
    }));
    setPasswordError("");
  };

  const handlePasswordChange = (event) => {
    event.preventDefault();
    setPasswordError("");

    if (
      !passwordForm.current ||
      !passwordForm.newPassword ||
      !passwordForm.confirmPassword
    ) {
      setPasswordError("Please complete all password fields.");
      return;
    }

    if (passwordForm.newPassword.length < 8) {
      setPasswordError("New password must contain at least 8 characters.");
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("New password and confirmation do not match.");
      return;
    }

    setPasswordError(
      "Password change is not connected to authentication yet. Connect your authentication provider to enable this action."
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
              <span>Hostel Admin</span>
              <span>/</span>
              <span className="font-medium text-blue-600">My Profile</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              My Profile
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage your personal information and administrator account.
            </p>
          </div>

          {!editing ? (
            <button
              onClick={startEditing}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              <Pencil size={17} />
              Edit Profile
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={cancelEditing}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
              >
                <X size={16} />
                Cancel
              </button>
              <button
                form="profile-form"
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Save size={16} />
                Save Changes
              </button>
            </div>
          )}
        </div>

        {/* Alerts */}
        {success && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 p-3.5 text-sm font-medium text-emerald-700">
            <CheckCircle2 size={18} />
            {success}
            <button
              onClick={() => setSuccess("")}
              className="ml-auto rounded-lg p-1 hover:bg-emerald-100"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 p-3.5 text-sm font-medium text-red-700">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* Profile Hero */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="h-36 bg-gradient-to-r from-slate-900 via-blue-900 to-blue-700 sm:h-44" />

          <div className="px-5 pb-5 sm:px-8 sm:pb-7">
            <div className="-mt-14 flex flex-col gap-4 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end">
                <div className="relative">
                  {photo ? (
                    <img
                      src={photo}
                      alt="Admin profile"
                      className="h-28 w-28 rounded-2xl border-4 border-white object-cover shadow-lg sm:h-32 sm:w-32"
                    />
                  ) : (
                    <div className="flex h-28 w-28 items-center justify-center rounded-2xl border-4 border-white bg-blue-100 text-3xl font-bold text-blue-700 shadow-lg sm:h-32 sm:w-32">
                      {initials}
                    </div>
                  )}

                  <button
                    onClick={() => fileInputRef.current?.click()}
                    title="Upload profile photo"
                    className="absolute -bottom-2 -right-2 rounded-xl border-2 border-white bg-blue-600 p-2 text-white shadow-md transition hover:scale-105 hover:bg-blue-700"
                  >
                    <Camera size={17} />
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                </div>

                <div className="pb-1">
                  <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                    {profile.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {profile.designation}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      <BadgeCheck size={14} />
                      Administrator
                    </span>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {profile.employeeId}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
                <ShieldCheck className="text-blue-600" size={21} />
                <div>
                  <p className="text-xs text-slate-400">Account Role</p>
                  <p className="text-sm font-bold text-slate-800">
                    Hostel Admin
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-500">
              {profile.bio}
            </p>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

          {/* Profile Information */}
          <div className="space-y-6 xl:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
                <div>
                  <h2 className="font-bold text-slate-900">
                    Personal Information
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Your basic profile and contact details
                  </p>
                </div>
                <UserRound className="text-blue-600" size={21} />
              </div>

              {editing ? (
                <form
                  id="profile-form"
                  onSubmit={saveProfile}
                  className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 sm:p-6"
                >
                  <Field label="Full Name" icon={UserRound}>
                    <input
                      value={form.name}
                      onChange={(e) => updateForm("name", e.target.value)}
                      className={inputClass}
                      placeholder="Enter your full name"
                    />
                  </Field>

                  <Field label="Employee ID" icon={BriefcaseBusiness}>
                    <input
                      value={form.employeeId}
                      disabled
                      className={`${inputClass} cursor-not-allowed bg-slate-50 text-slate-400`}
                    />
                  </Field>

                  <Field label="Email Address" icon={Mail}>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => updateForm("email", e.target.value)}
                      className={inputClass}
                      placeholder="Enter email address"
                    />
                  </Field>

                  <Field label="Phone Number" icon={Phone}>
                    <input
                      value={form.phone}
                      maxLength={10}
                      inputMode="numeric"
                      onChange={(e) =>
                        updateForm(
                          "phone",
                          e.target.value.replace(/\D/g, "")
                        )
                      }
                      className={inputClass}
                      placeholder="10-digit phone number"
                    />
                  </Field>

                  <Field label="Gender" icon={UserRound}>
                    <select
                      value={form.gender}
                      onChange={(e) => updateForm("gender", e.target.value)}
                      className={inputClass}
                    >
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </Field>

                  <Field label="Designation" icon={BriefcaseBusiness}>
                    <input
                      value={form.designation}
                      onChange={(e) =>
                        updateForm("designation", e.target.value)
                      }
                      className={inputClass}
                    />
                  </Field>

                  <div className="sm:col-span-2">
                    <Field label="Address" icon={MapPin}>
                      <input
                        value={form.address}
                        onChange={(e) =>
                          updateForm("address", e.target.value)
                        }
                        className={inputClass}
                      />
                    </Field>
                  </div>

                  <Field label="City">
                    <input
                      value={form.city}
                      onChange={(e) => updateForm("city", e.target.value)}
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Department" icon={Building2}>
                    <input
                      value={form.department}
                      onChange={(e) =>
                        updateForm("department", e.target.value)
                      }
                      className={inputClass}
                    />
                  </Field>

                  <div className="sm:col-span-2">
                    <Field label="About Me">
                      <textarea
                        rows={4}
                        value={form.bio}
                        onChange={(e) => updateForm("bio", e.target.value)}
                        className={`${inputClass} resize-y`}
                        placeholder="Write a short description..."
                      />
                    </Field>
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700 sm:col-span-2">
                      <AlertCircle size={17} />
                      {error}
                    </div>
                  )}

                  <div className="flex justify-end border-t border-slate-100 pt-4 sm:col-span-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      <Save size={16} />
                      Save Profile
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 sm:p-6">
                  <InfoItem
                    label="Full Name"
                    value={profile.name}
                    icon={UserRound}
                  />
                  <InfoItem
                    label="Employee ID"
                    value={profile.employeeId}
                    icon={BriefcaseBusiness}
                  />
                  <InfoItem
                    label="Email Address"
                    value={profile.email}
                    icon={Mail}
                  />
                  <InfoItem
                    label="Phone Number"
                    value={profile.phone}
                    icon={Phone}
                  />
                  <InfoItem
                    label="Gender"
                    value={profile.gender}
                    icon={UserRound}
                  />
                  <InfoItem
                    label="Designation"
                    value={profile.designation}
                    icon={BadgeCheck}
                  />
                  <InfoItem
                    label="Address"
                    value={profile.address}
                    icon={MapPin}
                  />
                  <InfoItem
                    label="City"
                    value={profile.city}
                    icon={Building2}
                  />
                  <InfoItem
                    label="Department"
                    value={profile.department}
                    icon={BriefcaseBusiness}
                  />
                  <InfoItem
                    label="Joining Date"
                    value={profile.joiningDate}
                    icon={CalendarDays}
                  />
                </div>
              )}
            </div>

            {/* Hostel Assignment */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2">
                <Building2 className="text-blue-600" size={20} />
                <h2 className="font-bold text-slate-900">
                  Hostel Assignment
                </h2>
              </div>

              <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-blue-600">
                      ASSIGNED HOSTEL
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-slate-900">
                      {profile.hostel}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {profile.department}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-3 text-blue-600 shadow-sm">
                    <Building2 size={24} />
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <InfoItem
                  label="Role"
                  value="Hostel Administrator"
                  icon={ShieldCheck}
                />
                <InfoItem
                  label="Joining Date"
                  value={profile.joiningDate}
                  icon={CalendarDays}
                />
              </div>
            </div>
          </div>

          {/* Sidebar Cards */}
          <div className="space-y-6">
            {/* Account Security */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2">
                <LockKeyhole className="text-blue-600" size={20} />
                <h2 className="font-bold text-slate-900">
                  Account Security
                </h2>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Keep your administrator account secure by using a strong,
                unique password.
              </p>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-50 p-3.5">
                <div className="flex items-center gap-2">
                  <KeyRound className="text-slate-500" size={18} />
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Password
                    </p>
                    <p className="text-xs text-slate-400">
                      Last changed: Not available
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-emerald-600">
                  Protected
                </span>
              </div>

              <button
                onClick={() => {
                  setPasswordForm({
                    current: "",
                    newPassword: "",
                    confirmPassword: "",
                  });
                  setPasswordError("");
                  setPasswordModal(true);
                }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              >
                <LockKeyhole size={16} />
                Change Password
              </button>
            </div>

            {/* Account Information */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-blue-600" size={20} />
                <h2 className="font-bold text-slate-900">
                  Account Information
                </h2>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                    <CheckCircle2 size={17} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Account Status
                    </p>
                    <p className="mt-0.5 text-xs text-emerald-600">
                      Active
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                    <ShieldCheck size={17} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Access Level
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Hostel Administrator
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-violet-50 p-2 text-violet-600">
                    <Clock size={17} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Account Created
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {profile.joiningDate}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Help Card */}
            <div className="rounded-2xl bg-gradient-to-br from-blue-700 to-slate-900 p-5 text-white shadow-lg">
              <div className="rounded-xl bg-white/10 p-3 inline-flex">
                <ShieldCheck size={23} />
              </div>
              <h3 className="mt-4 font-bold">Need Account Assistance?</h3>
              <p className="mt-2 text-sm leading-relaxed text-blue-100">
                Contact the Super Admin if you need help with account access,
                role permissions or profile corrections.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-blue-100">
                <ShieldCheck size={15} />
                Account Support
              </div>
            </div>
          </div>
        </div>

        {/* Demo Notice */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
          <ShieldCheck className="mt-0.5 shrink-0 text-blue-600" size={19} />
          <div>
            <p className="text-sm font-semibold text-blue-900">
              Profile preview
            </p>
            <p className="mt-1 text-xs leading-relaxed text-blue-700">
              Profile changes and photo previews are maintained in temporary
              React state. They are not saved to a database and will reset
              after refreshing the page. Password updates require an
              authentication provider and are not active in this demo.
            </p>
          </div>
        </div>
      </div>

      {/* Change Password Modal */}
      {passwordModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setPasswordModal(false);
          }}
        >
          <div className="my-auto w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h2 className="font-bold text-slate-900">
                  Change Password
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Update your account password
                </p>
              </div>
              <button
                onClick={() => setPasswordModal(false)}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handlePasswordChange} className="space-y-4 p-5">
              <Field label="Current Password" icon={LockKeyhole}>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={passwordForm.current}
                    onChange={(e) =>
                      updatePasswordField("current", e.target.value)
                    }
                    className={`${inputClass} pr-11`}
                    placeholder="Enter current password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </Field>

              <Field label="New Password" icon={KeyRound}>
                <input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) =>
                    updatePasswordField("newPassword", e.target.value)
                  }
                  className={inputClass}
                  placeholder="Minimum 8 characters"
                />
              </Field>

              <Field label="Confirm New Password" icon={LockKeyhole}>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={passwordForm.confirmPassword}
                    onChange={(e) =>
                      updatePasswordField("confirmPassword", e.target.value)
                    }
                    className={`${inputClass} pr-11`}
                    placeholder="Re-enter new password"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((value) => !value)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>
                </div>
              </Field>

              <div className="rounded-xl bg-blue-50 p-3 text-xs leading-relaxed text-blue-700">
                Password must contain at least 8 characters. Never store
                passwords as plain text in your database.
              </div>

              {passwordError && (
                <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-800">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  {passwordError}
                </div>
              )}

              <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setPasswordModal(false)}
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
