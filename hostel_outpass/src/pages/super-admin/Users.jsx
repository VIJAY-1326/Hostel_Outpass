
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

function Users() {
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
    return users.filter((user) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        user.name.toLowerCase().includes(searchText) ||
        user.email.toLowerCase().includes(searchText) ||
        user.phone.includes(search) ||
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

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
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
    setForm(emptyForm);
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

    if (editingUser) {
      setUsers((prev) =>
        prev.map((user) =>
          user.id === editingUser.id
            ? { ...user, ...form }
            : user
        )
      );
    } else {
      const newUser = {
        ...form,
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
    setForm(emptyForm);
    setCurrentPage(1);
  };

  // DELETE USER
  const handleDelete = () => {
    setUsers((prev) =>
      prev.filter((user) => user.id !== deleteId)
    );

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
              `"${String(value).replaceAll('"', '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "hostel-users.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // ROLE COLORS
  const roleStyle = {
    Student: "bg-blue-50 text-blue-700",
    "Hostel Admin": "bg-violet-50 text-violet-700",
    Caretaker: "bg-orange-50 text-orange-700",
    Security: "bg-teal-50 text-teal-700",
  };

  // ROLE ICON
  const RoleIcon = ({ role }) => {
    const Icon =
      role === "Student"
        ? GraduationCap
        : role === "Hostel Admin"
        ? ShieldCheck
        : role === "Caretaker"
        ? UserCog
        : UserRound;

    return <Icon size={13} />;
  };

  return (
    <div className="space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span>Super Admin</span>
            <span>/</span>
            <span className="text-[#416FB5]">User Management</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-[#123C78]">
            All Users
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage students, hostel admins, caretakers and security staff.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            <Download size={16} />
            Export CSV
          </button>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 rounded-lg bg-[#123C78] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D2E60]"
          >
            <Plus size={17} />
            Add New User
          </button>
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Users",
            value: users.length,
            icon: UsersIcon,
            color: "blue",
          },
          {
            title: "Students",
            value: studentCount,
            icon: GraduationCap,
            color: "violet",
          },
          {
            title: "Staff Members",
            value: staffCount,
            icon: ShieldCheck,
            color: "orange",
          },
          {
            title: "Active Users",
            value: activeCount,
            icon: UserRound,
            color: "green",
          },
        ].map((card) => {
          const Icon = card.icon;

          const colors = {
            blue: "bg-blue-50 text-blue-600",
            violet: "bg-violet-50 text-violet-600",
            orange: "bg-orange-50 text-orange-600",
            green: "bg-green-50 text-green-600",
          };

          return (
            <div
              key={card.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {card.title}
                </p>

                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${colors[card.color]}`}>
                  <Icon size={20} />
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-bold text-slate-800">
                {card.value}
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Demo user records
              </p>
            </div>
          );
        })}
      </div>

      {/* USER TABLE */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        {/* FILTER BAR */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="font-bold text-slate-800">
              User Directory
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              {filteredUsers.length} users found
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">

            <div className="relative">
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
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#416FB5] sm:w-64"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => {
                setRoleFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-[#416FB5]"
            >
              <option value="All">All Roles</option>
              <option value="Student">Student</option>
              <option value="Hostel Admin">Hostel Admin</option>
              <option value="Caretaker">Caretaker</option>
              <option value="Security">Security</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-[#416FB5]"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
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
                  className="transition hover:bg-slate-50"
                >
                  {/* USER */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-sm font-bold text-[#123C78]">
                        {user.name
                          .split(" ")
                          .map((word) => word[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-700">
                          {user.name}
                        </p>

                        <p className="mt-1 text-[11px] text-slate-400">
                          ID: USR-{String(user.id).padStart(4, "0")}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* CONTACT */}
                  <td className="px-5 py-4">
                    <p className="text-sm text-slate-700">
                      {user.email}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      +91 {user.phone}
                    </p>
                  </td>

                  {/* ROLE */}
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-semibold ${roleStyle[user.role] || "bg-slate-100 text-slate-600"}`}>
                      <RoleIcon role={user.role} />
                      {user.role}
                    </span>
                  </td>

                  {/* HOSTEL */}
                  <td className="px-5 py-4 text-sm text-slate-600">
                    {user.hostel}
                  </td>

                  {/* STATUS */}
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      user.status === "Active"
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-600"
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${
                        user.status === "Active"
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`} />

                      {user.status}
                    </span>
                  </td>

                  {/* JOINED */}
                  <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                    {user.joined}
                  </td>

                  {/* ACTIONS */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button
                        title="View User"
                        onClick={() => setViewingUser(user)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        title="Edit User"
                        onClick={() => openEditModal(user)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-orange-50 hover:text-orange-600"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title="Delete User"
                        onClick={() => setDeleteId(user.id)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedUsers.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-14 text-center">
                    <UsersIcon
                      size={32}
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
        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            Showing{" "}
            {filteredUsers.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}
            {" "}to{" "}
            {Math.min(currentPage * pageSize, filteredUsers.length)}
            {" "}of {filteredUsers.length} users
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="rounded-lg bg-[#123C78] px-3 py-2 text-xs font-semibold text-white">
              {currentPage} / {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

      </section>

      {/* ADD / EDIT MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
          <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-2xl">

            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-[#123C78]">
                  {editingUser ? "Edit User" : "Add New User"}
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Enter the user information below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Full Name *
                  </label>

                  <input
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    placeholder="Enter full name"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Email Address *
                  </label>

                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="example@email.com"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Phone Number *
                  </label>

                  <input
                    required
                    type="tel"
                    pattern="[0-9]{10}"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="10 digit phone number"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    User Role *
                  </label>

                  <select
                    value={form.role}
                    onChange={(e) =>
                      setForm({ ...form, role: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                  >
                    <option>Student</option>
                    <option>Hostel Admin</option>
                    <option>Caretaker</option>
                    <option>Security</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Hostel / Location *
                  </label>

                  <input
                    required
                    value={form.hostel}
                    onChange={(e) =>
                      setForm({ ...form, hostel: e.target.value })
                    }
                    placeholder="Enter hostel or location"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Account Status
                  </label>

                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>

              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#123C78] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D2E60]"
                >
                  {editingUser ? "Save Changes" : "Add User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW USER MODAL */}
      {viewingUser && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#123C78]">
                User Details
              </h2>

              <button
                type="button"
                onClick={() => setViewingUser(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF4FF] text-xl font-bold text-[#123C78]">
                {viewingUser.name
                  .split(" ")
                  .map((word) => word[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase()}
              </div>

              <h3 className="mt-3 text-lg font-bold text-slate-800">
                {viewingUser.name}
              </h3>

              <span className={`mt-2 rounded-full px-3 py-1 text-xs font-semibold ${roleStyle[viewingUser.role] || "bg-slate-100 text-slate-600"}`}>
                {viewingUser.role}
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {[
                ["Email", viewingUser.email],
                ["Phone", viewingUser.phone],
                ["Hostel / Location", viewingUser.hostel],
                ["Status", viewingUser.status],
                ["Joined Date", viewingUser.joined],
                [
                  "User ID",
                  `USR-${String(viewingUser.id).padStart(4, "0")}`,
                ],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-3 border-b border-slate-100 pb-3"
                >
                  <span className="text-xs text-slate-400">
                    {label}
                  </span>

                  <span className="text-right text-sm font-semibold text-slate-700">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setViewingUser(null)}
              className="mt-6 w-full rounded-lg bg-[#123C78] py-3 text-sm font-semibold text-white hover:bg-[#0D2E60]"
            >
              Close
            </button>

          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {deleteId !== null && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h2 className="mt-4 text-lg font-bold text-slate-800">
              Delete User?
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Are you sure you want to delete this user from the demo list?
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Users;
