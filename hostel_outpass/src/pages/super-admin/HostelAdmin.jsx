
import { useMemo, useState } from "react";
import {
  ShieldCheck,
  Search,
  Plus,
  Download,
  Eye,
  Pencil,
  Trash2,
  X,
  Building2,
  Users,
  CheckCircle2,
  UserX,
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
} from "lucide-react";

const initialAdmins = [
  {
    id: 1,
    name: "Rahul Reddy",
    email: "rahul.admin@gmail.com",
    phone: "9876543210",
    employeeId: "HA001",
    hostel: "Boys Hostel - A",
    blocks: "Block A",
    students: 320,
    status: "Active",
    joined: "12 Nov 2026",
  },
  {
    id: 2,
    name: "Suresh Kumar",
    email: "suresh.admin@gmail.com",
    phone: "9876543211",
    employeeId: "HA002",
    hostel: "Boys Hostel - B",
    blocks: "Block B",
    students: 280,
    status: "Active",
    joined: "14 Nov 2026",
  },
  {
    id: 3,
    name: "Anjali Sharma",
    email: "anjali.admin@gmail.com",
    phone: "9876543212",
    employeeId: "HA003",
    hostel: "Girls Hostel - A",
    blocks: "Block C",
    students: 350,
    status: "Active",
    joined: "16 Nov 2026",
  },
  {
    id: 4,
    name: "Lakshmi Devi",
    email: "lakshmi.admin@gmail.com",
    phone: "9876543213",
    employeeId: "HA004",
    hostel: "Girls Hostel - B",
    blocks: "Block D",
    students: 290,
    status: "Inactive",
    joined: "18 Nov 2026",
  },
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  employeeId: "",
  hostel: "",
  blocks: "",
  students: 0,
  status: "Active",
};

function HostelAdmin() {
  const [admins, setAdmins] = useState(initialAdmins);
  const [search, setSearch] = useState("");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [viewingAdmin, setViewingAdmin] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 5;

  // FILTER ADMINS
  const filteredAdmins = useMemo(() => {
    return admins.filter((admin) => {
      const query = search.toLowerCase();

      const matchesSearch =
        admin.name.toLowerCase().includes(query) ||
        admin.email.toLowerCase().includes(query) ||
        admin.employeeId.toLowerCase().includes(query) ||
        admin.phone.includes(search) ||
        admin.hostel.toLowerCase().includes(query);

      const matchesHostel =
        hostelFilter === "All" || admin.hostel === hostelFilter;

      const matchesStatus =
        statusFilter === "All" || admin.status === statusFilter;

      return matchesSearch && matchesHostel && matchesStatus;
    });
  }, [admins, search, hostelFilter, statusFilter]);

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredAdmins.length / pageSize)
  );

  const paginatedAdmins = filteredAdmins.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // STATISTICS
  const activeCount = admins.filter(
    (admin) => admin.status === "Active"
  ).length;

  const inactiveCount = admins.length - activeCount;

  const totalStudents = admins.reduce(
    (total, admin) => total + Number(admin.students || 0),
    0
  );

  // OPEN ADD MODAL
  const openAddModal = () => {
    setEditingAdmin(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  // OPEN EDIT MODAL
  const openEditModal = (admin) => {
    setEditingAdmin(admin);
    setForm({
      name: admin.name,
      email: admin.email,
      phone: admin.phone,
      employeeId: admin.employeeId,
      hostel: admin.hostel,
      blocks: admin.blocks,
      students: admin.students,
      status: admin.status,
    });
    setShowModal(true);
  };

  // SAVE ADMIN
  const handleSave = (e) => {
    e.preventDefault();

    const duplicateEmployeeId = admins.some(
      (admin) =>
        admin.employeeId.toLowerCase() ===
          form.employeeId.toLowerCase() &&
        admin.id !== editingAdmin?.id
    );

    if (duplicateEmployeeId) {
      alert("This Employee ID already exists.");
      return;
    }

    if (editingAdmin) {
      setAdmins((prev) =>
        prev.map((admin) =>
          admin.id === editingAdmin.id
            ? { ...admin, ...form }
            : admin
        )
      );
    } else {
      const newAdmin = {
        ...form,
        id: Date.now(),
        joined: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };

      setAdmins((prev) => [newAdmin, ...prev]);
    }

    setShowModal(false);
    setEditingAdmin(null);
    setForm(emptyForm);
    setCurrentPage(1);
  };

  // DELETE ADMIN
  const handleDelete = () => {
    setAdmins((prev) =>
      prev.filter((admin) => admin.id !== deleteId)
    );
    setDeleteId(null);
  };

  // CSV EXPORT
  const exportCSV = () => {
    const headers = [
      "Name",
      "Employee ID",
      "Email",
      "Phone",
      "Hostel",
      "Block",
      "Students",
      "Status",
      "Joined",
    ];

    const rows = filteredAdmins.map((admin) => [
      admin.name,
      admin.employeeId,
      admin.email,
      admin.phone,
      admin.hostel,
      admin.blocks,
      admin.students,
      admin.status,
      admin.joined,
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
    link.download = "hostel-admins.csv";
    link.click();

    URL.revokeObjectURL(url);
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
            Hostel Admin Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage hostel administrators and their assigned hostel blocks.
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
            Add Hostel Admin
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Admins",
            value: admins.length,
            icon: ShieldCheck,
            color: "blue",
          },
          {
            title: "Active Admins",
            value: activeCount,
            icon: CheckCircle2,
            color: "green",
          },
          {
            title: "Inactive Admins",
            value: inactiveCount,
            icon: UserX,
            color: "red",
          },
          {
            title: "Managed Students",
            value: totalStudents,
            icon: Users,
            color: "violet",
          },
        ].map((card) => {
          const Icon = card.icon;

          const colors = {
            blue: "bg-blue-50 text-blue-600",
            green: "bg-green-50 text-green-600",
            red: "bg-red-50 text-red-600",
            violet: "bg-violet-50 text-violet-600",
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
                Demo management records
              </p>
            </div>
          );
        })}
      </div>

      {/* ADMIN DIRECTORY */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        {/* FILTER BAR */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="font-bold text-slate-800">
              Hostel Admin Directory
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              {filteredAdmins.length} administrators found
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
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
                placeholder="Search name, ID, email..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#416FB5] sm:w-60"
              />
            </div>

            <select
              value={hostelFilter}
              onChange={(e) => {
                setHostelFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-[#416FB5]"
            >
              <option value="All">All Hostels</option>
              <option value="Boys Hostel - A">Boys Hostel - A</option>
              <option value="Boys Hostel - B">Boys Hostel - B</option>
              <option value="Girls Hostel - A">Girls Hostel - A</option>
              <option value="Girls Hostel - B">Girls Hostel - B</option>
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
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50">
              <tr>
                {[
                  "ADMINISTRATOR",
                  "EMPLOYEE ID",
                  "CONTACT",
                  "ASSIGNED HOSTEL",
                  "STUDENTS",
                  "STATUS",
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
              {paginatedAdmins.map((admin) => (
                <tr
                  key={admin.id}
                  className="transition hover:bg-slate-50"
                >
                  {/* ADMIN */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-sm font-bold text-[#123C78]">
                        {admin.name
                          .split(" ")
                          .map((word) => word[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-700">
                          {admin.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {admin.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* EMPLOYEE ID */}
                  <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-[#123C78]">
                    {admin.employeeId}
                  </td>

                  {/* CONTACT */}
                  <td className="whitespace-nowrap px-5 py-4">
                    <p className="text-sm text-slate-700">
                      {admin.phone}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Contact number
                    </p>
                  </td>

                  {/* HOSTEL */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Building2 size={16} className="text-[#416FB5]" />
                      <div>
                        <p className="text-sm font-medium text-slate-700">
                          {admin.hostel}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {admin.blocks}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* STUDENTS */}
                  <td className="px-5 py-4">
                    <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-bold text-blue-700">
                      {admin.students}
                    </span>
                  </td>

                  {/* STATUS */}
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      admin.status === "Active"
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-600"
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${
                        admin.status === "Active"
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`} />
                      {admin.status}
                    </span>
                  </td>

                  {/* ACTIONS */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button
                        title="View Admin"
                        onClick={() => setViewingAdmin(admin)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        title="Edit Admin"
                        onClick={() => openEditModal(admin)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-orange-50 hover:text-orange-600"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title="Delete Admin"
                        onClick={() => setDeleteId(admin.id)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedAdmins.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-14 text-center">
                    <ShieldCheck
                      size={34}
                      className="mx-auto text-slate-300"
                    />
                    <p className="mt-3 text-sm font-semibold text-slate-600">
                      No hostel administrators found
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
            {filteredAdmins.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}
            {" "}to{" "}
            {Math.min(currentPage * pageSize, filteredAdmins.length)}
            {" "}of {filteredAdmins.length} administrators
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
                  {editingAdmin ? "Edit Hostel Admin" : "Add Hostel Admin"}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Assign an administrator to a hostel.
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
                    placeholder="Enter administrator name"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Employee ID *
                  </label>
                  <input
                    required
                    value={form.employeeId}
                    onChange={(e) =>
                      setForm({ ...form, employeeId: e.target.value })
                    }
                    placeholder="Example: HA005"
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

                <div className="sm:col-span-2">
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
                    placeholder="admin@email.com"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Assigned Hostel *
                  </label>
                  <select
                    required
                    value={form.hostel}
                    onChange={(e) =>
                      setForm({ ...form, hostel: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                  >
                    <option value="">Select Hostel</option>
                    <option>Boys Hostel - A</option>
                    <option>Boys Hostel - B</option>
                    <option>Girls Hostel - A</option>
                    <option>Girls Hostel - B</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Assigned Block *
                  </label>
                  <select
                    required
                    value={form.blocks}
                    onChange={(e) =>
                      setForm({ ...form, blocks: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                  >
                    <option value="">Select Block</option>
                    <option>Block A</option>
                    <option>Block B</option>
                    <option>Block C</option>
                    <option>Block D</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Managed Students
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.students}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        students: Number(e.target.value),
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                  />
                </div>

                <div>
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
                  {editingAdmin ? "Save Changes" : "Add Admin"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW ADMIN MODAL */}
      {viewingAdmin && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
          <div className="my-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#123C78]">
                Administrator Details
              </h2>
              <button
                onClick={() => setViewingAdmin(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF4FF] text-xl font-bold text-[#123C78]">
                {viewingAdmin.name
                  .split(" ")
                  .map((word) => word[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase()}
              </div>

              <h3 className="mt-3 text-lg font-bold text-slate-800">
                {viewingAdmin.name}
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                {viewingAdmin.employeeId}
              </p>

              <span className={`mt-2 rounded-full px-3 py-1 text-xs font-semibold ${
                viewingAdmin.status === "Active"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-600"
              }`}>
                {viewingAdmin.status}
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {[
                ["Email", viewingAdmin.email],
                ["Phone", viewingAdmin.phone],
                ["Assigned Hostel", viewingAdmin.hostel],
                ["Block", viewingAdmin.blocks],
                ["Managed Students", viewingAdmin.students],
                ["Joined Date", viewingAdmin.joined || "New Record"],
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
              onClick={() => setViewingAdmin(null)}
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
              Delete Hostel Admin?
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Are you sure you want to delete this administrator from the demo list?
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

      <p className="text-center text-xs text-slate-400">
        Hostel Outpass Management System · Hostel Admin Records · Demo Data
      </p>

    </div>
  );
}

export default HostelAdmin;
