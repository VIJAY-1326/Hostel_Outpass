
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
  DoorOpen,
  CheckCircle2,
  UserX,
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const initialStaff = [
  {
    id: 1,
    name: "Kiran Kumar",
    employeeId: "SEC001",
    email: "kiran.security@gmail.com",
    phone: "9876543210",
    gate: "Main Gate",
    shift: "Morning",
    status: "Active",
    joined: "10 Nov 2026",
  },
  {
    id: 2,
    name: "Ravi Teja",
    employeeId: "SEC002",
    email: "ravi.security@gmail.com",
    phone: "9876543211",
    gate: "Boys Hostel Gate",
    shift: "Night",
    status: "Active",
    joined: "12 Nov 2026",
  },
  {
    id: 3,
    name: "Srinivas Rao",
    employeeId: "SEC003",
    email: "srinivas.security@gmail.com",
    phone: "9876543212",
    gate: "Girls Hostel Gate",
    shift: "Evening",
    status: "Active",
    joined: "14 Nov 2026",
  },
  {
    id: 4,
    name: "Mahesh Babu",
    employeeId: "SEC004",
    email: "mahesh.security@gmail.com",
    phone: "9876543213",
    gate: "Main Gate",
    shift: "Night",
    status: "Inactive",
    joined: "16 Nov 2026",
  },
  {
    id: 5,
    name: "Ramesh Kumar",
    employeeId: "SEC005",
    email: "ramesh.security@gmail.com",
    phone: "9876543214",
    gate: "Boys Hostel Gate",
    shift: "Morning",
    status: "Active",
    joined: "18 Nov 2026",
  },
];

const emptyForm = {
  name: "",
  employeeId: "",
  email: "",
  phone: "",
  gate: "",
  shift: "Morning",
  status: "Active",
};

function SecurityStaff() {
  const [staff, setStaff] = useState(initialStaff);
  const [search, setSearch] = useState("");
  const [gateFilter, setGateFilter] = useState("All");
  const [shiftFilter, setShiftFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [viewingStaff, setViewingStaff] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 5;

  // FILTER STAFF
  const filteredStaff = useMemo(() => {
    return staff.filter((person) => {
      const query = search.toLowerCase();

      const matchesSearch =
        person.name.toLowerCase().includes(query) ||
        person.employeeId.toLowerCase().includes(query) ||
        person.email.toLowerCase().includes(query) ||
        person.phone.includes(search) ||
        person.gate.toLowerCase().includes(query);

      const matchesGate =
        gateFilter === "All" || person.gate === gateFilter;

      const matchesShift =
        shiftFilter === "All" || person.shift === shiftFilter;

      const matchesStatus =
        statusFilter === "All" || person.status === statusFilter;

      return (
        matchesSearch &&
        matchesGate &&
        matchesShift &&
        matchesStatus
      );
    });
  }, [staff, search, gateFilter, shiftFilter, statusFilter]);

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredStaff.length / pageSize)
  );

  const paginatedStaff = filteredStaff.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // STATISTICS
  const activeCount = staff.filter(
    (person) => person.status === "Active"
  ).length;

  const inactiveCount = staff.length - activeCount;

  const nightShiftCount = staff.filter(
    (person) => person.shift === "Night"
  ).length;

  const gateCount = new Set(
    staff.map((person) => person.gate)
  ).size;

  // ADD STAFF
  const openAddModal = () => {
    setEditingStaff(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  // EDIT STAFF
  const openEditModal = (person) => {
    setEditingStaff(person);

    setForm({
      name: person.name,
      employeeId: person.employeeId,
      email: person.email,
      phone: person.phone,
      gate: person.gate,
      shift: person.shift,
      status: person.status,
    });

    setShowModal(true);
  };

  // SAVE STAFF
  const handleSave = (e) => {
    e.preventDefault();

    const duplicateId = staff.some(
      (person) =>
        person.employeeId.toLowerCase() ===
          form.employeeId.trim().toLowerCase() &&
        person.id !== editingStaff?.id
    );

    if (duplicateId) {
      alert("This Employee ID already exists.");
      return;
    }

    const cleanedForm = {
      ...form,
      name: form.name.trim(),
      employeeId: form.employeeId.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    };

    if (editingStaff) {
      setStaff((prev) =>
        prev.map((person) =>
          person.id === editingStaff.id
            ? { ...person, ...cleanedForm }
            : person
        )
      );
    } else {
      const newPerson = {
        ...cleanedForm,
        id: Date.now(),
        joined: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };

      setStaff((prev) => [newPerson, ...prev]);
    }

    setShowModal(false);
    setEditingStaff(null);
    setForm(emptyForm);
    setCurrentPage(1);
  };

  // DELETE STAFF
  const handleDelete = () => {
    setStaff((prev) =>
      prev.filter((person) => person.id !== deleteId)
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
      "Assigned Gate",
      "Duty Shift",
      "Status",
      "Joined Date",
    ];

    const rows = filteredStaff.map((person) => [
      person.name,
      person.employeeId,
      person.email,
      person.phone,
      person.gate,
      person.shift,
      person.status,
      person.joined,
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
    link.download = "security-staff.csv";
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
            Security Staff Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage security personnel, gate assignments and duty shifts.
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
            Add Security Staff
          </button>
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Security Staff",
            value: staff.length,
            icon: ShieldCheck,
            color: "blue",
          },
          {
            title: "Active Staff",
            value: activeCount,
            icon: CheckCircle2,
            color: "green",
          },
          {
            title: "Inactive Staff",
            value: inactiveCount,
            icon: UserX,
            color: "red",
          },
          {
            title: "Assigned Gates",
            value: gateCount,
            icon: DoorOpen,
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
                Demo security records
              </p>
            </div>
          );
        })}
      </div>

      {/* SECURITY STAFF DIRECTORY */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        {/* FILTER BAR */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="font-bold text-slate-800">
              Security Staff Directory
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              {filteredStaff.length} staff members found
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
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#416FB5] sm:w-56"
              />
            </div>

            <select
              value={gateFilter}
              onChange={(e) => {
                setGateFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-[#416FB5]"
            >
              <option value="All">All Gates</option>
              <option value="Main Gate">Main Gate</option>
              <option value="Boys Hostel Gate">Boys Hostel Gate</option>
              <option value="Girls Hostel Gate">Girls Hostel Gate</option>
            </select>

            <select
              value={shiftFilter}
              onChange={(e) => {
                setShiftFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-[#416FB5]"
            >
              <option value="All">All Shifts</option>
              <option value="Morning">Morning</option>
              <option value="Evening">Evening</option>
              <option value="Night">Night</option>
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
                  "SECURITY STAFF",
                  "EMPLOYEE ID",
                  "CONTACT",
                  "ASSIGNED GATE",
                  "DUTY SHIFT",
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
              {paginatedStaff.map((person) => (
                <tr
                  key={person.id}
                  className="transition hover:bg-slate-50"
                >
                  {/* STAFF */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-sm font-bold text-[#123C78]">
                        {person.name
                          .split(" ")
                          .map((word) => word[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-700">
                          {person.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {person.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* EMPLOYEE ID */}
                  <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-[#123C78]">
                    {person.employeeId}
                  </td>

                  {/* CONTACT */}
                  <td className="whitespace-nowrap px-5 py-4">
                    <p className="text-sm text-slate-700">
                      {person.phone}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Contact number
                    </p>
                  </td>

                  {/* GATE */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <DoorOpen
                        size={16}
                        className="text-[#416FB5]"
                      />
                      <span className="text-sm font-medium text-slate-700">
                        {person.gate}
                      </span>
                    </div>
                  </td>

                  {/* SHIFT */}
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-1.5 text-xs font-semibold text-violet-700">
                      <Clock size={13} />
                      {person.shift}
                    </span>
                  </td>

                  {/* STATUS */}
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      person.status === "Active"
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-600"
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${
                        person.status === "Active"
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`} />
                      {person.status}
                    </span>
                  </td>

                  {/* ACTIONS */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button
                        title="View Security Staff"
                        onClick={() => setViewingStaff(person)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        title="Edit Security Staff"
                        onClick={() => openEditModal(person)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-orange-50 hover:text-orange-600"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title="Delete Security Staff"
                        onClick={() => setDeleteId(person.id)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedStaff.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-14 text-center">
                    <ShieldCheck
                      size={34}
                      className="mx-auto text-slate-300"
                    />
                    <p className="mt-3 text-sm font-semibold text-slate-600">
                      No security staff found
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
            {filteredStaff.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}
            {" "}to{" "}
            {Math.min(currentPage * pageSize, filteredStaff.length)}
            {" "}of {filteredStaff.length} staff members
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
                  {editingStaff ? "Edit Security Staff" : "Add Security Staff"}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Enter security personnel details and gate assignment.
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
                    placeholder="Enter security staff name"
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
                    placeholder="Example: SEC006"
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
                    placeholder="security@email.com"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Assigned Gate *
                  </label>
                  <select
                    required
                    value={form.gate}
                    onChange={(e) =>
                      setForm({ ...form, gate: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                  >
                    <option value="">Select Gate</option>
                    <option>Main Gate</option>
                    <option>Boys Hostel Gate</option>
                    <option>Girls Hostel Gate</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Duty Shift *
                  </label>
                  <select
                    required
                    value={form.shift}
                    onChange={(e) =>
                      setForm({ ...form, shift: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#416FB5]"
                  >
                    <option>Morning</option>
                    <option>Evening</option>
                    <option>Night</option>
                  </select>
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
                  {editingStaff ? "Save Changes" : "Add Staff"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW STAFF MODAL */}
      {viewingStaff && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
          <div className="my-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#123C78]">
                Security Staff Details
              </h2>
              <button
                onClick={() => setViewingStaff(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF4FF] text-xl font-bold text-[#123C78]">
                {viewingStaff.name
                  .split(" ")
                  .map((word) => word[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase()}
              </div>

              <h3 className="mt-3 text-lg font-bold text-slate-800">
                {viewingStaff.name}
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                {viewingStaff.employeeId}
              </p>

              <span className={`mt-2 rounded-full px-3 py-1 text-xs font-semibold ${
                viewingStaff.status === "Active"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-600"
              }`}>
                {viewingStaff.status}
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {[
                ["Email", viewingStaff.email],
                ["Phone", viewingStaff.phone],
                ["Assigned Gate", viewingStaff.gate],
                ["Duty Shift", viewingStaff.shift],
                ["Joined Date", viewingStaff.joined || "New Record"],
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
              onClick={() => setViewingStaff(null)}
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
              Delete Security Staff?
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Are you sure you want to delete this security staff member from the demo list?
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
        Hostel Outpass Management System · Security Staff Records · Demo Data
      </p>

    </div>
  );
}

export default SecurityStaff;
