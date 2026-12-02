
import { useMemo, useState } from "react";
import {
  Users as UsersIcon,
  Search,
  Plus,
  Download,
  Eye,
  Pencil,
  Trash2,
  X,
  UserRound,
  GraduationCap,
  ShieldCheck,
  UserCog,
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
  Building2,
  CalendarDays,
  Filter,
} from "lucide-react";

// DEMO USERS
const initialUsers = [
  {
    id: 1,
    name: "Arjun Kumar",
    email: "arjun@gmail.com",
    phone: "9876543210",
    role: "Student",
    hostel: "Boys Hostel - A",
    status: "Active",
    joined: "12 Nov 2026",
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    phone: "9876543211",
    role: "Student",
    hostel: "Girls Hostel - A",
    status: "Active",
    joined: "14 Nov 2026",
  },
  {
    id: 3,
    name: "Rahul Reddy",
    email: "rahul@gmail.com",
    phone: "9876543212",
    role: "Hostel Admin",
    hostel: "Boys Hostel - A",
    status: "Active",
    joined: "16 Nov 2026",
  },
  {
    id: 4,
    name: "Sneha Rao",
    email: "sneha@gmail.com",
    phone: "9876543213",
    role: "Caretaker",
    hostel: "Girls Hostel - B",
    status: "Active",
    joined: "17 Nov 2026",
  },
  {
    id: 5,
    name: "Kiran Kumar",
    email: "kiran@gmail.com",
    phone: "9876543214",
    role: "Security",
    hostel: "Main Gate",
    status: "Inactive",
    joined: "18 Nov 2026",
  },
  {
    id: 6,
    name: "Meena Devi",
    email: "meena@gmail.com",
    phone: "9876543215",
    role: "Student",
    hostel: "Girls Hostel - A",
    status: "Active",
    joined: "19 Nov 2026",
  },
  {
    id: 7,
    name: "Ramesh Babu",
    email: "ramesh@gmail.com",
    phone: "9876543216",
    role: "Caretaker",
    hostel: "Boys Hostel - B",
    status: "Active",
    joined: "20 Nov 2026",
  },
  {
    id: 8,
    name: "Ananya Singh",
    email: "ananya@gmail.com",
    phone: "9876543217",
    role: "Student",
    hostel: "Girls Hostel - B",
    status: "Inactive",
    joined: "21 Nov 2026",
  },
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  role: "Student",
  hostel: "",
  status: "Active",
};

const roleStyle = {
  Student: "bg-blue-50 text-blue-700",
  "Hostel Admin": "bg-violet-50 text-violet-700",
  Caretaker: "bg-orange-50 text-orange-700",
  Security: "bg-teal-50 text-teal-700",
};

const statusStyle = {
  Active: "bg-emerald-50 text-emerald-700",
  Inactive: "bg-rose-50 text-rose-600",
};

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const RoleIcon = ({ role, size = 14 }) => {
  const Icon =
    role === "Student"
      ? GraduationCap
      : role === "Hostel Admin"
      ? ShieldCheck
      : role === "Caretaker"
      ? UserCog
      : UserRound;

  return <Icon size={size} />;
};

function RoleBadge({ role }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-semibold ${
        roleStyle[role] || "bg-slate-100 text-slate-600"
      }`}
    >
      <RoleIcon role={role} size={13} />
      {role}
    </span>
  );
}

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
        statusStyle[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "Active" ? "bg-emerald-500" : "bg-rose-500"
        }`}
      />
      {status}
    </span>
  );
}

function Avatar({ name, size = "normal" }) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] font-bold text-[#123C78] ${
        size === "large"
          ? "h-16 w-16 text-xl"
          : "h-10 w-10 text-xs"
      }`}
    >
      {getInitials(name)}
    </div>
  );
}

function ModalShell({ children, onClose, maxWidth = "max-w-xl" }) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-[3px] sm:p-5"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`my-auto w-full ${maxWidth} overflow-hidden rounded-2xl border border-white/50 bg-white shadow-2xl animate-modal`}
      >
        {children}
      </div>
    </div>
  );
}

function ModalHeader({ title, description, onClose }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5">
      <div>
        <h2 className="text-base font-bold text-[#123C78] sm:text-lg">
          {title}
        </h2>
        <p className="mt-1 text-xs text-slate-400">{description}</p>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close modal"
        className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
      >
        <X size={19} />
      </button>
    </div>
  );
}

function FormField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = true,
  pattern,
  maxLength,
}) {
  return (
    <div className="min-w-0">
      <label className="mb-1.5 block text-xs font-semibold text-slate-600">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>

      <input
        type={type}
        required={required}
        pattern={pattern}
        maxLength={maxLength}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#416FB5] focus:ring-4 focus:ring-blue-50"
      />
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    violet: "bg-violet-50 text-violet-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-emerald-50 text-emerald-600",
  };

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-lg sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-medium text-slate-500 sm:text-sm">
          {title}
        </p>

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${colors[color]}`}
        >
          <Icon size={19} />
        </div>
      </div>

      <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
        {value}
      </h2>

      <p className="mt-1 text-[10px] text-slate-400">
        Demo user records
      </p>
    </div>
  );
}

function ActionButton({ icon: Icon, label, onClick, color = "blue" }) {
  const styles = {
    blue: "hover:bg-blue-50 hover:text-blue-600",
    orange: "hover:bg-orange-50 hover:text-orange-600",
    red: "hover:bg-rose-50 hover:text-rose-600",
  };

  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className={`rounded-lg p-2 text-slate-400 transition-all duration-200 ${styles[color]}`}
    >
      <Icon size={16} />
    </button>
  );
}

function UserActions({ user, onView, onEdit, onDelete }) {
  return (
    <div className="flex items-center gap-1">
      <ActionButton
        icon={Eye}
        label="View User"
        onClick={() => onView(user)}
      />
      <ActionButton
        icon={Pencil}
        label="Edit User"
        color="orange"
        onClick={() => onEdit(user)}
      />
      <ActionButton
        icon={Trash2}
        label="Delete User"
        color="red"
        onClick={() => onDelete(user.id)}
      />
    </div>
  );
}

export default function Users() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [viewingUser, setViewingUser] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [currentPage, setCurrentPage] = useState(1);
  const [deleteId, setDeleteId] = useState(null);

  const pageSize = 6;

  // FILTER USERS
  const filteredUsers = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchText) ||
        user.email.toLowerCase().includes(searchText) ||
        user.phone.includes(search.trim()) ||
        user.hostel.toLowerCase().includes(searchText);

      const matchesRole =
        roleFilter === "All" || user.role === roleFilter;

      const matchesStatus =
        statusFilter === "All" || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / pageSize)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedUsers = filteredUsers.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  // STATISTICS
  const activeCount = users.filter(
    (user) => user.status === "Active"
  ).length;

  const studentCount = users.filter(
    (user) => user.role === "Student"
  ).length;

  const staffCount = users.filter(
    (user) => user.role !== "Student"
  ).length;

  // ADD USER
  const openAddModal = () => {
    setEditingUser(null);
    setForm({ ...emptyForm });
    setShowModal(true);
  };

  // EDIT USER
  const openEditModal = (user) => {
    setEditingUser(user);

    setForm({
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      hostel: user.hostel,
      status: user.status,
    });

    setShowModal(true);
  };

  // SAVE USER
  const handleSave = (e) => {
    e.preventDefault();

    const normalizedEmail = form.email.trim().toLowerCase();
    const normalizedPhone = form.phone.trim();

    const duplicate = users.some(
      (user) =>
        user.id !== editingUser?.id &&
        (user.email.toLowerCase() === normalizedEmail ||
          user.phone === normalizedPhone)
    );

    if (duplicate) {
      window.alert("A user with this email or phone number already exists.");
      return;
    }

    const cleanForm = {
      ...form,
      name: form.name.trim(),
      email: normalizedEmail,
      phone: normalizedPhone,
      hostel: form.hostel.trim(),
    };

    if (editingUser) {
      setUsers((prev) =>
        prev.map((user) =>
          user.id === editingUser.id
            ? { ...user, ...cleanForm }
            : user
        )
      );
    } else {
      const newUser = {
        ...cleanForm,
        id: Date.now(),
        joined: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };

      setUsers((prev) => [newUser, ...prev]);
    }

    setShowModal(false);
    setEditingUser(null);
    setForm({ ...emptyForm });
    setCurrentPage(1);
  };

  // DELETE USER
  const handleDelete = () => {
    setUsers((prev) => prev.filter((user) => user.id !== deleteId));
    setDeleteId(null);
  };

  // CSV EXPORT
  const exportCSV = () => {
    const headers = [
      "Name",
      "Email",
      "Phone",
      "Role",
      "Hostel",
      "Status",
      "Joined",
    ];

    const rows = filteredUsers.map((user) => [
      user.name,
      user.email,
      user.phone,
      user.role,
      user.hostel,
      user.status,
      user.joined,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(value ?? "").replaceAll('"', '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "hostel-users.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setSearch("");
    setRoleFilter("All");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  return (
    <div className="users-page min-w-0 space-y-5 sm:space-y-6">

      {/* PAGE HEADER */}
      <header className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-400 sm:text-xs">
            <span>Super Admin</span>
            <span>/</span>
            <span className="font-semibold text-[#416FB5]">
              User Management
            </span>
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#123C78] sm:text-3xl">
            All Users
          </h1>

          <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
            Manage students, hostel admins, caretakers and security staff.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex">
          <button
            type="button"
            onClick={exportCSV}
            disabled={filteredUsers.length === 0}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78] disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 sm:text-sm"
          >
            <Download size={16} />
            Export CSV
          </button>

          <button
            type="button"
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-3 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-900/10 transition-all hover:-translate-y-0.5 hover:bg-[#0D2E60] hover:shadow-lg sm:px-4 sm:text-sm"
          >
            <Plus size={17} />
            Add New User
          </button>
        </div>
      </header>

      {/* STAT CARDS */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4 sm:gap-4">
        <StatCard
          title="Total Users"
          value={users.length}
          icon={UsersIcon}
          color="blue"
        />

        <StatCard
          title="Students"
          value={studentCount}
          icon={GraduationCap}
          color="violet"
        />

        <StatCard
          title="Staff Members"
          value={staffCount}
          icon={ShieldCheck}
          color="orange"
        />

        <StatCard
          title="Active Users"
          value={activeCount}
          icon={UserRound}
          color="green"
        />
      </div>

      {/* USER DIRECTORY */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* FILTER HEADER */}
        <div className="border-b border-slate-100 p-4 sm:p-5">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                  <UsersIcon size={18} />
                </div>

                <h2 className="text-sm font-bold text-slate-800 sm:text-base">
                  User Directory
                </h2>
              </div>

              <p className="mt-2 text-[11px] text-slate-400">
                {filteredUsers.length} users found
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:flex">

              {/* SEARCH */}
              <div className="relative sm:col-span-2 xl:col-span-1">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search name, email, phone..."
                  aria-label="Search users"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-xs outline-none transition focus:border-[#416FB5] focus:ring-4 focus:ring-blue-50 sm:w-full xl:w-64"
                />
              </div>

              {/* ROLE FILTER */}
              <select
                value={roleFilter}
                onChange={(e) => {
                  setRoleFilter(e.target.value);
                  setCurrentPage(1);
                }}
                aria-label="Filter by role"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-600 outline-none transition focus:border-[#416FB5] focus:ring-4 focus:ring-blue-50 sm:w-full xl:w-36"
              >
                <option value="All">All Roles</option>
                <option value="Student">Student</option>
                <option value="Hostel Admin">Hostel Admin</option>
                <option value="Caretaker">Caretaker</option>
                <option value="Security">Security</option>
              </select>

              {/* STATUS FILTER */}
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                aria-label="Filter by status"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-600 outline-none transition focus:border-[#416FB5] focus:ring-4 focus:ring-blue-50 sm:w-full xl:w-36"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              {(search || roleFilter !== "All" || statusFilter !== "All") && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-rose-600"
                >
                  <X size={14} />
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* MOBILE USER CARDS */}
        <div className="divide-y divide-slate-100 md:hidden">
          {paginatedUsers.map((user) => (
            <article
              key={user.id}
              className="p-4 transition-colors hover:bg-slate-50/70"
            >
              <div className="flex items-start gap-3">
                <Avatar name={user.name} />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="truncate text-sm font-bold text-slate-800">
                      {user.name}
                    </h3>

                    <StatusBadge status={user.status} />
                  </div>

                  <p className="mt-1 text-[10px] text-slate-400">
                    ID: USR-{String(user.id).padStart(4, "0")}
                  </p>

                  <div className="mt-2">
                    <RoleBadge role={user.role} />
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 rounded-xl bg-slate-50 p-3">
                <div className="flex min-w-0 items-center gap-2 text-xs text-slate-600">
                  <Mail size={14} className="shrink-0 text-slate-400" />
                  <span className="truncate">{user.email}</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Phone size={14} className="shrink-0 text-slate-400" />
                  <span>+91 {user.phone}</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Building2 size={14} className="shrink-0 text-slate-400" />
                  <span className="truncate">{user.hostel}</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <CalendarDays size={14} className="shrink-0 text-slate-400" />
                  <span>Joined {user.joined}</span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-[10px] font-semibold text-slate-400">
                  USER ACTIONS
                </span>

                <UserActions
                  user={user}
                  onView={setViewingUser}
                  onEdit={openEditModal}
                  onDelete={setDeleteId}
                />
              </div>
            </article>
          ))}

          {paginatedUsers.length === 0 && (
            <div className="px-5 py-14 text-center">
              <UsersIcon size={34} className="mx-auto text-slate-300" />
              <p className="mt-3 text-sm font-semibold text-slate-600">
                No users found
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Try changing your search or filters.
              </p>
            </div>
          )}
        </div>

        {/* TABLET / DESKTOP TABLE */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50">
              <tr>
                {[
                  "USER",
                  "CONTACT",
                  "ROLE",
                  "HOSTEL / LOCATION",
                  "STATUS",
                  "JOINED DATE",
                  "ACTIONS",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="whitespace-nowrap px-5 py-4 text-[10px] font-bold tracking-wider text-slate-500"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {paginatedUsers.map((user) => (
                <tr
                  key={user.id}
                  className="transition-colors duration-200 hover:bg-blue-50/30"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={user.name} />

                      <div>
                        <p className="text-sm font-semibold text-slate-700">
                          {user.name}
                        </p>

                        <p className="mt-1 text-[10px] text-slate-400">
                          ID: USR-{String(user.id).padStart(4, "0")}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs text-slate-700">
                      {user.email}
                    </p>

                    <p className="mt-1 text-[11px] text-slate-400">
                      +91 {user.phone}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <RoleBadge role={user.role} />
                  </td>

                  <td className="px-5 py-4 text-xs text-slate-600">
                    {user.hostel}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={user.status} />
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                    {user.joined}
                  </td>

                  <td className="px-5 py-4">
                    <UserActions
                      user={user}
                      onView={setViewingUser}
                      onEdit={openEditModal}
                      onDelete={setDeleteId}
                    />
                  </td>
                </tr>
              ))}

              {paginatedUsers.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-16 text-center">
                    <UsersIcon
                      size={34}
                      className="mx-auto text-slate-300"
                    />

                    <p className="mt-3 text-sm font-semibold text-slate-600">
                      No users found
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
          <p className="text-[11px] text-slate-500 sm:text-xs">
            Showing{" "}
            {filteredUsers.length === 0
              ? 0
              : (safePage - 1) * pageSize + 1}
            {" "}to{" "}
            {Math.min(safePage * pageSize, filteredUsers.length)}
            {" "}of {filteredUsers.length} users
          </p>

          <div className="flex items-center justify-between gap-2 sm:justify-end">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              aria-label="Previous page"
              className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="rounded-lg bg-[#123C78] px-3.5 py-2 text-xs font-semibold text-white">
              {safePage} / {totalPages}
            </span>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
              aria-label="Next page"
              className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* ADD / EDIT USER MODAL */}
      {showModal && (
        <ModalShell onClose={() => setShowModal(false)}>
          <ModalHeader
            title={editingUser ? "Edit User" : "Add New User"}
            description="Enter the user information below."
            onClose={() => setShowModal(false)}
          />

          <form onSubmit={handleSave} className="space-y-5 p-4 sm:p-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <FormField
                  label="Full Name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter full name"
                />
              </div>

              <FormField
                label="Email Address"
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="example@email.com"
              />

              <FormField
                label="Phone Number"
                type="tel"
                pattern="[0-9]{10}"
                maxLength={10}
                value={form.phone}
                onChange={(e) =>
                  setForm({
                    ...form,
                    phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                  })
                }
                placeholder="10 digit phone number"
              />

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  User Role *
                </label>

                <select
                  required
                  value={form.role}
                  onChange={(e) =>
                    setForm({ ...form, role: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#416FB5] focus:ring-4 focus:ring-blue-50"
                >
                  <option>Student</option>
                  <option>Hostel Admin</option>
                  <option>Caretaker</option>
                  <option>Security</option>
                </select>
              </div>

              <FormField
                label="Hostel / Location"
                value={form.hostel}
                onChange={(e) =>
                  setForm({ ...form, hostel: e.target.value })
                }
                placeholder="Enter hostel or location"
              />

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Account Status
                </label>

                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#416FB5] focus:ring-4 focus:ring-blue-50"
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end sm:gap-3">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="rounded-xl bg-[#123C78] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0D2E60]"
              >
                {editingUser ? "Save Changes" : "Add User"}
              </button>
            </div>
          </form>
        </ModalShell>
      )}

      {/* VIEW USER MODAL */}
      {viewingUser && (
        <ModalShell
          onClose={() => setViewingUser(null)}
          maxWidth="max-w-md"
        >
          <ModalHeader
            title="User Details"
            description="Complete user account information."
            onClose={() => setViewingUser(null)}
          />

          <div className="p-4 sm:p-6">
            <div className="flex flex-col items-center rounded-2xl bg-slate-50 p-5">
              <Avatar name={viewingUser.name} size="large" />

              <h3 className="mt-3 text-lg font-bold text-slate-800">
                {viewingUser.name}
              </h3>

              <p className="mt-1 text-[10px] text-slate-400">
                USR-{String(viewingUser.id).padStart(4, "0")}
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                <RoleBadge role={viewingUser.role} />
                <StatusBadge status={viewingUser.status} />
              </div>
            </div>

            <div className="mt-5 space-y-0">
              {[
                {
                  label: "Email Address",
                  value: viewingUser.email,
                  icon: Mail,
                },
                {
                  label: "Phone Number",
                  value: viewingUser.phone,
                  icon: Phone,
                },
                {
                  label: "Hostel / Location",
                  value: viewingUser.hostel,
                  icon: Building2,
                },
                {
                  label: "Joined Date",
                  value: viewingUser.joined,
                  icon: CalendarDays,
                },
              ].map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 border-b border-slate-100 py-3"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#416FB5]">
                    <Icon size={15} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] text-slate-400">
                      {label}
                    </p>
                    <p className="mt-1 break-all text-xs font-semibold text-slate-700">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setViewingUser(null)}
              className="mt-5 w-full rounded-xl bg-[#123C78] py-3 text-xs font-semibold text-white transition hover:bg-[#0D2E60]"
            >
              Close
            </button>
          </div>
        </ModalShell>
      )}

      {/* DELETE CONFIRMATION */}
      {deleteId !== null && (
        <ModalShell
          onClose={() => setDeleteId(null)}
          maxWidth="max-w-sm"
        >
          <div className="p-5 sm:p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
              <Trash2 size={22} />
            </div>

            <h2 className="mt-4 text-lg font-bold text-slate-800">
              Delete User?
            </h2>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              Are you sure you want to delete this user from the demo list?
              This action cannot be undone.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-rose-700"
              >
                Delete User
              </button>
            </div>
          </div>
        </ModalShell>
      )}

      {/* LOCAL ANIMATIONS */}
      <style>{`
        .users-page {
          animation: usersPageEnter 0.35s ease-out;
        }

        .animate-modal {
          animation: modalEnter 0.22s ease-out;
        }

        @keyframes usersPageEnter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes modalEnter {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.985);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .users-page,
          .animate-modal {
            animation: none !important;
          }

          .users-page *,
          .users-page *::before,
          .users-page *::after {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
