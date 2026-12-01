
import { useMemo, useState } from "react";
import {
  Users,
  Search,
  Plus,
  Download,
  Eye,
  Pencil,
  Trash2,
  X,
  Building2,
  CheckCircle2,
  UserX,
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const initialCaretakers = [
  {
    id: 1,
    name: "Ramesh Kumar",
    employeeId: "CT001",
    email: "ramesh@gmail.com",
    phone: "9876543210",
    hostel: "Boys Hostel - A",
    block: "Block A",
    shift: "Morning",
    status: "Active",
    joined: "10 Nov 2026",
  },
  {
    id: 2,
    name: "Suresh Babu",
    employeeId: "CT002",
    email: "suresh@gmail.com",
    phone: "9876543211",
    hostel: "Boys Hostel - B",
    block: "Block B",
    shift: "Night",
    status: "Active",
    joined: "12 Nov 2026",
  },
  {
    id: 3,
    name: "Lakshmi Devi",
    employeeId: "CT003",
    email: "lakshmi@gmail.com",
    phone: "9876543212",
    hostel: "Girls Hostel - A",
    block: "Block C",
    shift: "Morning",
    status: "Active",
    joined: "14 Nov 2026",
  },
  {
    id: 4,
    name: "Anitha Rao",
    employeeId: "CT004",
    email: "anitha@gmail.com",
    phone: "9876543213",
    hostel: "Girls Hostel - B",
    block: "Block D",
    shift: "Evening",
    status: "Inactive",
    joined: "16 Nov 2026",
  },
  {
    id: 5,
    name: "Prasad Kumar",
    employeeId: "CT005",
    email: "prasad@gmail.com",
    phone: "9876543214",
    hostel: "Boys Hostel - A",
    block: "Block A",
    shift: "Evening",
    status: "Active",
    joined: "18 Nov 2026",
  },
];

const emptyForm = {
  name: "",
  employeeId: "",
  email: "",
  phone: "",
  hostel: "",
  block: "",
  shift: "Morning",
  status: "Active",
};

function Caretaker() {
  const [caretakers, setCaretakers] = useState(initialCaretakers);
  const [search, setSearch] = useState("");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [shiftFilter, setShiftFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingCaretaker, setEditingCaretaker] = useState(null);
  const [viewingCaretaker, setViewingCaretaker] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 5;

  // FILTER CARETAKERS
  const filteredCaretakers = useMemo(() => {
    return caretakers.filter((caretaker) => {
      const query = search.toLowerCase();

      const matchesSearch =
        caretaker.name.toLowerCase().includes(query) ||
        caretaker.employeeId.toLowerCase().includes(query) ||
        caretaker.email.toLowerCase().includes(query) ||
        caretaker.phone.includes(search) ||
        caretaker.hostel.toLowerCase().includes(query);

      const matchesHostel =
        hostelFilter === "All" ||
        caretaker.hostel === hostelFilter;

      const matchesShift =
        shiftFilter === "All" ||
        caretaker.shift === shiftFilter;

      const matchesStatus =
        statusFilter === "All" ||
        caretaker.status === statusFilter;

      return (
        matchesSearch &&
        matchesHostel &&
        matchesShift &&
        matchesStatus
      );
    });
  }, [
    caretakers,
    search,
    hostelFilter,
    shiftFilter,
    statusFilter,
  ]);

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredCaretakers.length / pageSize)
  );

  const paginatedCaretakers = filteredCaretakers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // STATISTICS
  const activeCount = caretakers.filter(
    (item) => item.status === "Active"
  ).length;

  const inactiveCount = caretakers.length - activeCount;

  const morningCount = caretakers.filter(
    (item) => item.shift === "Morning"
  ).length;

  const openAddModal = () => {
    setEditingCaretaker(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (caretaker) => {
    setEditingCaretaker(caretaker);

    setForm({
      name: caretaker.name,
      employeeId: caretaker.employeeId,
      email: caretaker.email,
      phone: caretaker.phone,
      hostel: caretaker.hostel,
      block: caretaker.block,
      shift: caretaker.shift,
      status: caretaker.status,
    });

    setShowModal(true);
  };

  // SAVE CARETAKER
  const handleSave = (e) => {
    e.preventDefault();

    const duplicateId = caretakers.some(
      (item) =>
        item.employeeId.toLowerCase() ===
          form.employeeId.toLowerCase() &&
        item.id !== editingCaretaker?.id
    );

    if (duplicateId) {
      alert("This Employee ID already exists.");
      return;
    }

    if (editingCaretaker) {
      setCaretakers((prev) =>
        prev.map((item) =>
          item.id === editingCaretaker.id
            ? { ...item, ...form }
            : item
        )
      );
    } else {
      const newCaretaker = {
        ...form,
        id: Date.now(),
        joined: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };

      setCaretakers((prev) => [
        newCaretaker,
        ...prev,
      ]);
    }

    setShowModal(false);
    setEditingCaretaker(null);
    setForm(emptyForm);
    setCurrentPage(1);
  };

  // DELETE CARETAKER
  const handleDelete = () => {
    setCaretakers((prev) =>
      prev.filter((item) => item.id !== deleteId)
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
      "Shift",
      "Status",
      "Joined",
    ];

    const rows = filteredCaretakers.map((item) => [
      item.name,
      item.employeeId,
      item.email,
      item.phone,
      item.hostel,
      item.block,
      item.shift,
      item.status,
      item.joined,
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
    link.download = "hostel-caretakers.csv";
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
            Caretaker Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage caretaker profiles, hostel assignments and duty shifts.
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
            Add Caretaker
          </button>
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Caretakers",
            value: caretakers.length,
            icon: Users,
            color: "blue",
          },
          {
            title: "Active Caretakers",
            value: activeCount,
            icon: CheckCircle2,
            color: "green",
          },
          {
            title: "Inactive Caretakers",
            value: inactiveCount,
            icon: UserX,
            color: "red",
          },
          {
            title: "Morning Shift",
            value: morningCount,
            icon: Clock,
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
                Demo caretaker records
              </p>
            </div>
          );
        })}
      </div>

      {/* CARETAKER DIRECTORY */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        {/* FILTER BAR */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="font-bold text-slate-800">
              Caretaker Directory
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              {filteredCaretakers.length} caretakers found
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
                  "CARETAKER",
                  "EMPLOYEE ID",
                  "CONTACT",
                  "ASSIGNED HOSTEL",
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
              {paginatedCaretakers.map((caretaker) => (
                <tr
                  key={caretaker.id}
                  className="transition hover:bg-slate-50"
                >
                  {/* CARETAKER */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-sm font-bold text-[#123C78]">
                        {caretaker.name
                          .split(" ")
                          .map((word) => word[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-700">
                          {caretaker.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {caretaker.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* EMPLOYEE ID */}
                  <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-[#123C78]">
                    {caretaker.employeeId}
                  </td>

                  {/* CONTACT */}
                  <td className="whitespace-nowrap px-5 py-4">
                    <p className="text-sm text-slate-700">
                      {caretaker.phone}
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
                          {caretaker.hostel}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {caretaker.block}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* SHIFT */}
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-1.5 text-xs font-semibold text-violet-700">
                      <Clock size={13} />
                      {caretaker.shift}
                    </span>
                  </td>

                  {/* STATUS */}
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      caretaker.status === "Active"
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-600"
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${
                        caretaker.status === "Active"
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`} />
                      {caretaker.status}
                    </span>
                  </td>

                  {/* ACTIONS */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button
                        title="View Caretaker"
                        onClick={() => setViewingCaretaker(caretaker)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        title="Edit Caretaker"
                        onClick={() => openEditModal(caretaker)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-orange-50 hover:text-orange-600"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title="Delete Caretaker"
                        onClick={() => setDeleteId(caretaker.id)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedCaretakers.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-14 text-center">
                    <Users
                      size={34}
                      className="mx-auto text-slate-300"
                    />
                    <p className="mt-3 text-sm font-semibold text-slate-600">
                      No caretakers found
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
            {filteredCaretakers.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}
            {" "}to{" "}
            {Math.min(
              currentPage * pageSize,
              filteredCaretakers.length
            )}
            {" "}of {filteredCaretakers.length} caretakers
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
                  {editingCaretaker ? "Edit Caretaker" : "Add Caretaker"}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Enter caretaker details and duty assignment.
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
                    placeholder="Enter caretaker name"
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
                    placeholder="Example: CT006"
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
                    placeholder="caretaker@email.com"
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
                    value={form.block}
                    onChange={(e) =>
                      setForm({ ...form, block: e.target.value })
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
                  {editingCaretaker ? "Save Changes" : "Add Caretaker"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW CARETAKER MODAL */}
      {viewingCaretaker && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
          <div className="my-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#123C78]">
                Caretaker Details
              </h2>
              <button
                onClick={() => setViewingCaretaker(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF4FF] text-xl font-bold text-[#123C78]">
                {viewingCaretaker.name
                  .split(" ")
                  .map((word) => word[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase()}
              </div>

              <h3 className="mt-3 text-lg font-bold text-slate-800">
                {viewingCaretaker.name}
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                {viewingCaretaker.employeeId}
              </p>

              <span className={`mt-2 rounded-full px-3 py-1 text-xs font-semibold ${
                viewingCaretaker.status === "Active"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-600"
              }`}>
                {viewingCaretaker.status}
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {[
                ["Email", viewingCaretaker.email],
                ["Phone", viewingCaretaker.phone],
                ["Assigned Hostel", viewingCaretaker.hostel],
                ["Block", viewingCaretaker.block],
                ["Duty Shift", viewingCaretaker.shift],
                ["Joined Date", viewingCaretaker.joined || "New Record"],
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
              onClick={() => setViewingCaretaker(null)}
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
              Delete Caretaker?
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Are you sure you want to delete this caretaker from the demo list?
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
        Hostel Outpass Management System · Caretaker Records · Demo Data
      </p>

    </div>
  );
}

export default Caretaker;
