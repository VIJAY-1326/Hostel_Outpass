
import { useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  Building2,
  CalendarDays,
  ShieldCheck,
  Pencil,
  Save,
  X,
  IdCard,
  GraduationCap,
  Clock3,
  CheckCircle2,
  BriefcaseBusiness,
  Hash,
  Contact,
} from "lucide-react";

const initialProfile = {
  name: "Ramesh Kumar",
  employeeId: "CT-2026-001",
  email: "ramesh.caretaker@hostel.edu",
  phone: "9876543210",
  alternatePhone: "9123456780",
  gender: "Male",
  dateOfBirth: "1990-05-15",
  address: "Srikakulam, Andhra Pradesh",
  hostel: "Boys Hostel",
  block: "Block A",
  assignedRooms: "A-101 to A-150",
  joiningDate: "2023-06-12",
  qualification: "Degree",
  shift: "Morning Shift",
  status: "Active",
};

function DetailCard({ icon: Icon, label, value }) {
  return (
    <div className="group flex min-w-0 items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-4 transition-all duration-200 hover:border-blue-200 hover:shadow-sm">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-600 transition group-hover:bg-blue-50 group-hover:text-blue-700">
        <Icon size={19} strokeWidth={1.8} />
      </div>

      <div className="min-w-0 pt-0.5">
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold leading-5 text-slate-800">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

function Section({ icon: Icon, title, subtitle, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
          <Icon size={20} />
        </div>
        <div>
          <h2 className="text-base font-bold text-slate-900">{title}</h2>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{subtitle}</p>
        </div>
      </div>

      {children}
    </section>
  );
}

function FormField({ label, name, value, onChange, type = "text" }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required
        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
      />
    </label>
  );
}

export default function CaretakerMyProfile() {
  const [profile, setProfile] = useState(initialProfile);
  const [formData, setFormData] = useState(initialProfile);
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setSaved(false);
  };

  const openEdit = () => {
    setFormData(profile);
    setEditing(true);
    setSaved(false);
  };

  const closeEdit = () => {
    setFormData(profile);
    setEditing(false);
  };

  const handleSave = (event) => {
    event.preventDefault();
    setProfile(formData);
    setEditing(false);
    setSaved(true);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1500px] space-y-6">

        {/* Page heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400">
              <span>Caretaker</span>
              <span>/</span>
              <span className="text-blue-700">My Profile</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              My Profile
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              Manage your personal information and caretaker account details.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck size={16} className="text-emerald-600" />
            Secure Staff Profile
          </div>
        </div>

        {/* Success message */}
        {saved && (
          <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
            <CheckCircle2 size={19} />
            Profile updated successfully in this demo session.
          </div>
        )}

        {/* Profile overview */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Banner */}
          <div className="relative h-36 overflow-hidden bg-gradient-to-r from-[#101d38] via-[#173b75] to-[#2456a5] sm:h-40">
            <div className="absolute -right-12 -top-24 h-64 w-64 rounded-full border-[35px] border-white/5" />
            <div className="absolute right-32 top-12 h-32 w-32 rounded-full border border-white/10" />

            <div className="absolute bottom-5 left-6 text-white/80 sm:left-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em]">
                Staff Account
              </p>
              <p className="mt-1 text-sm text-white/60">
                Hostel Outpass Management System
              </p>
            </div>
          </div>

          {/* Profile information row */}
          <div className="px-5 pb-6 sm:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="-mt-9 flex min-w-0 flex-col gap-4 sm:-mt-10 sm:flex-row sm:items-end">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-[#e8efff] text-[#214b94] shadow-md sm:h-28 sm:w-28">
                  <UserRound size={48} strokeWidth={1.5} />
                  <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-[3px] border-white bg-emerald-500" />
                </div>

                <div className="min-w-0 pb-1 sm:pb-2">
                  <h2 className="break-words text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                    {profile.name}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Hostel Caretaker
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
                      <IdCard size={14} />
                      {profile.employeeId}
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 size={14} />
                      {profile.status}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={openEdit}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#183b73] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#102d59] focus:outline-none focus:ring-4 focus:ring-blue-200"
              >
                <Pencil size={16} />
                Edit Profile
              </button>
            </div>
          </div>
        </section>

        {/* Quick information */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <Building2 size={21} />
            </div>
            <div>
              <p className="text-xs text-slate-500">Assigned Hostel</p>
              <p className="mt-1 font-bold text-slate-900">{profile.hostel}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="rounded-xl bg-violet-50 p-3 text-violet-700">
              <MapPin size={21} />
            </div>
            <div>
              <p className="text-xs text-slate-500">Assigned Block</p>
              <p className="mt-1 font-bold text-slate-900">{profile.block}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
              <Clock3 size={21} />
            </div>
            <div>
              <p className="text-xs text-slate-500">Duty Schedule</p>
              <p className="mt-1 font-bold text-slate-900">{profile.shift}</p>
            </div>
          </div>
        </div>

        {/* Personal details */}
        <Section
          icon={Contact}
          title="Personal Information"
          subtitle="Your basic personal and contact information."
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            <DetailCard icon={UserRound} label="Full Name" value={profile.name} />
            <DetailCard icon={Mail} label="Email Address" value={profile.email} />
            <DetailCard icon={Phone} label="Phone Number" value={profile.phone} />
            <DetailCard icon={Phone} label="Alternate Phone" value={profile.alternatePhone} />
            <DetailCard icon={CalendarDays} label="Date of Birth" value={profile.dateOfBirth} />
            <DetailCard icon={MapPin} label="Residential Address" value={profile.address} />
            <DetailCard icon={GraduationCap} label="Qualification" value={profile.qualification} />
            <DetailCard icon={UserRound} label="Gender" value={profile.gender} />
          </div>
        </Section>

        {/* Employment details */}
        <Section
          icon={BriefcaseBusiness}
          title="Employment & Hostel Assignment"
          subtitle="Your official staff and hostel duty information."
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            <DetailCard icon={Hash} label="Employee ID" value={profile.employeeId} />
            <DetailCard icon={Building2} label="Assigned Hostel" value={profile.hostel} />
            <DetailCard icon={MapPin} label="Assigned Block" value={profile.block} />
            <DetailCard icon={IdCard} label="Assigned Rooms" value={profile.assignedRooms} />
            <DetailCard icon={Clock3} label="Duty Shift" value={profile.shift} />
            <DetailCard icon={CalendarDays} label="Date of Joining" value={profile.joiningDate} />
          </div>
        </Section>

        {/* Role permissions */}
        <section className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
              <ShieldCheck size={23} />
            </div>

            <div>
              <h2 className="font-bold text-slate-900">
                Role & Access Permissions
              </h2>
              <p className="mt-1 max-w-4xl text-sm leading-6 text-slate-600">
                As a caretaker, you can monitor assigned hostel students,
                outpass requests, parent OTP verification status, QR code
                status, gate transactions, and late returns. Final outpass
                approval and gate movement recording remain with authorized
                hostel administrators and security staff.
              </p>
            </div>
          </div>
        </section>

        <p className="pb-3 text-center text-xs text-slate-400">
          Hostel Outpass Management System · Caretaker Portal
        </p>
      </div>

      {/* Edit profile modal */}
      {editing && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4 sm:px-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Edit Profile
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Update your personal contact information.
                </p>
              </div>

              <button
                onClick={closeEdit}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                aria-label="Close edit profile"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5 p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
                <FormField
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                />
                <FormField
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
                <FormField
                  label="Alternate Phone"
                  name="alternatePhone"
                  value={formData.alternatePhone}
                  onChange={handleChange}
                />
                <FormField
                  label="Date of Birth"
                  name="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                />
                <FormField
                  label="Qualification"
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                />
                <div className="sm:col-span-2">
                  <FormField
                    label="Residential Address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeEdit}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#183b73] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#102d59]"
                >
                  <Save size={17} />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
