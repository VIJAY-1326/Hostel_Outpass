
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
  Mail,
  Phone,
  CalendarDays,
  Filter,
  UserRound,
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

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#416FB5] focus:ring-4 focus:ring-blue-50";

const labelClass =
  "mb-1.5 block text-xs font-semibold tracking-wide text-slate-600";

function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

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

  const filteredCaretakers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return caretakers.filter((caretaker) => {
      const matchesSearch =
        caretaker.name.toLowerCase().includes(query) ||
        caretaker.employeeId.toLowerCase().includes(query) ||
        caretaker.email.toLowerCase().includes(query) ||
        caretaker.phone.includes(search.trim()) ||
        caretaker.hostel.toLowerCase().includes(query);

      const matchesHostel =
        hostelFilter === "All" || caretaker.hostel === hostelFilter;

      const matchesShift =
        shiftFilter === "All" || caretaker.shift === shiftFilter;

      const matchesStatus =
        statusFilter === "All" || caretaker.status === statusFilter;

      return (
        matchesSearch &&
        matchesHostel &&
        matchesShift &&
        matchesStatus
      );
    });
  }, [caretakers, search, hostelFilter, shiftFilter, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCaretakers.length / pageSize)
  );

  const paginatedCaretakers = filteredCaretakers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const activeCount = caretakers.filter(
    (item) => item.status === "Active"
  ).length;

  const inactiveCount = caretakers.length - activeCount;

  const morningCount = caretakers.filter(
    (item) => item.shift === "Morning"
  ).length;

  const openAddModal = () => {
    setEditingCaretaker(null);
    setForm({ ...emptyForm });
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

  const closeFormModal = () => {
    setShowModal(false);
    setEditingCaretaker(null);
    setForm({ ...emptyForm });
  };

  const handleSave = (e) => {
    e.preventDefault();

    const duplicateId = caretakers.some(
      (item) =>
        item.employeeId.trim().toLowerCase() ===
          form.employeeId.trim().toLowerCase() &&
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

      setCaretakers((prev) => [newCaretaker, ...prev]);
    }

    closeFormModal();
    setCurrentPage(1);
  };

  const handleDelete = () => {
    setCaretakers((prev) =>
      prev.filter((item) => item.id !== deleteId)
    );

    setDeleteId(null);
    setCurrentPage(1);
  };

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

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "hostel-caretakers.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setSearch("");
    setHostelFilter("All");
    setShiftFilter("All");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const stats = [
    {
      title: "Total Caretakers",
      value: caretakers.length,
      icon: Users,
      color: "blue",
      description: "Registered caretakers",
    },
    {
      title: "Active Caretakers",
      value: activeCount,
      icon: CheckCircle2,
      color: "green",
      description: "Currently active",
    },
    {
      title: "Inactive Caretakers",
      value: inactiveCount,
      icon: UserX,
      color: "red",
      description: "Inactive accounts",
    },
    {
      title: "Morning Shift",
      value: morningCount,
      icon: Clock,
      color: "violet",
      description: "Morning duty staff",
    },
  ];

  const statColors = {
    blue: "bg-blue-50 text-blue-600 ring-blue-100",
    green: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    red: "bg-rose-50 text-rose-600 ring-rose-100",
    violet: "bg-violet-50 text-violet-600 ring-violet-100",
  };

  return (
    <div className="min-w-0 space-y-5 pb-6 sm:space-y-6">
      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
            <span>Super Admin</span>
            <span>/</span>
            <span>User Management</span>
            <span>/</span>
            <span className="text-[#416FB5]">Caretakers</span>
          </div>

          <h1 className="mt-2 text-xl font-bold tracking-tight text-[#123C78] sm:text-2xl lg:text-3xl">
            Caretaker Management
          </h1>

          <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500 sm:text-sm">
            Manage caretaker profiles, hostel assignments and duty shifts.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <button
            type="button"
            onClick={exportCSV}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md active:translate-y-0 sm:px-4 sm:text-sm"
          >
            <Download size={16} />
            Export CSV
          </button>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0D2E60] hover:shadow-lg active:translate-y-0 sm:px-4 sm:text-sm"
          >
            <Plus size={17} />
            Add Caretaker
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 xl:grid-cols-4 sm:gap-4">
        {stats.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-5"
            >
              <div className="absolute -right-7 -top-7 h-24 w-24 rounded-full bg-slate-50 transition-transform duration-500 group-hover:scale-150" />

              <div className="relative flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-slate-500 sm:text-sm">
                  {card.title}
                </p>

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 ${statColors[card.color]}`}
                >
                  <Icon size={19} />
                </div>
              </div>

              <div className="relative mt-4 flex items-end justify-between">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                    {card.value}
                  </h2>
                  <p className="mt-1 text-[11px] text-slate-400 sm:text-xs">
                    {card.description}
                  </p>
                </div>
                <span className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                  Overview
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* CARETAKER DIRECTORY */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* DIRECTORY HEADER */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#416FB5]">
                <Users size={18} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-800 sm:text-base">
                  Caretaker Directory
                </h2>
                <p className="mt-0.5 text-[11px] text-slate-400 sm:text-xs">
                  {filteredCaretakers.length} caretakers found
                </p>
              </div>
            </div>
          </div>

          {/* FILTERS */}
          <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 sm:grid-cols-2 lg:flex lg:flex-wrap">
            <div className="relative min-w-0 sm:col-span-2 lg:col-span-1">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search name, ID, email..."
                aria-label="Search caretakers"
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-xs outline-none transition-all focus:border-[#416FB5] focus:ring-4 focus:ring-blue-50 sm:text-sm lg:w-56"
              />
            </div>

            <select
              value={hostelFilter}
              onChange={(e) => {
                setHostelFilter(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by hostel"
              className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-600 outline-none transition-all focus:border-[#416FB5] focus:ring-4 focus:ring-blue-50 sm:text-sm"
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
              aria-label="Filter by shift"
              className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-600 outline-none transition-all focus:border-[#416FB5] focus:ring-4 focus:ring-blue-50 sm:text-sm"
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
              aria-label="Filter by status"
              className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-600 outline-none transition-all focus:border-[#416FB5] focus:ring-4 focus:ring-blue-50 sm:text-sm"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-500 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:text-sm"
            >
              <Filter size={14} />
              Reset
            </button>
          </div>
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50/80">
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
                  className="transition-colors duration-200 hover:bg-blue-50/40"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-sm font-bold text-[#123C78] ring-1 ring-blue-100">
                        {getInitials(caretaker.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-700">
                          {caretaker.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {caretaker.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-[#123C78]">
                    {caretaker.employeeId}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4">
                    <p className="text-sm text-slate-700">
                      {caretaker.phone}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Contact number
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Building2
                        size={16}
                        className="shrink-0 text-[#416FB5]"
                      />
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

                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-1.5 text-xs font-semibold text-violet-700">
                      <Clock size={13} />
                      {caretaker.shift}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={caretaker.status} />
                  </td>

                  <td className="px-5 py-4">
                    <ActionButtons
                      caretaker={caretaker}
                      onView={() => setViewingCaretaker(caretaker)}
                      onEdit={() => openEditModal(caretaker)}
                      onDelete={() => setDeleteId(caretaker.id)}
                    />
                  </td>
                </tr>
              ))}

              {paginatedCaretakers.length === 0 && (
                <EmptyState />
              )}
            </tbody>
          </table>
        </div>

        {/* MOBILE AND TABLET CARDS */}
        <div className="grid grid-cols-1 gap-3 bg-slate-50/50 p-3 min-[560px]:grid-cols-2 md:hidden sm:p-4">
          {paginatedCaretakers.map((caretaker) => (
            <div
              key={caretaker.id}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-sm font-bold text-[#123C78]">
                    {getInitials(caretaker.name)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-slate-800">
                      {caretaker.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#416FB5]">
                      {caretaker.employeeId}
                    </p>
                  </div>
                </div>
                <StatusBadge status={caretaker.status} />
              </div>

              <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-3">
                <InfoLine icon={Mail} value={caretaker.email} />
                <InfoLine icon={Phone} value={caretaker.phone} />
                <InfoLine
                  icon={Building2}
                  value={`${caretaker.hostel} · ${caretaker.block}`}
                />
                <InfoLine
                  icon={Clock}
                  value={`${caretaker.shift} Shift`}
                />
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-[11px] text-slate-400">
                  Joined {caretaker.joined || "Recently"}
                </span>
                <ActionButtons
                  caretaker={caretaker}
                  onView={() => setViewingCaretaker(caretaker)}
                  onEdit={() => openEditModal(caretaker)}
                  onDelete={() => setDeleteId(caretaker.id)}
                />
              </div>
            </div>
          ))}

          {paginatedCaretakers.length === 0 && (
            <div className="col-span-full">
              <EmptyState />
            </div>
          )}
        </div>

        {/* PAGINATION */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
          <p className="text-center text-xs text-slate-500 sm:text-left">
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

          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              aria-label="Previous page"
              className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="min-w-16 rounded-lg bg-[#123C78] px-3 py-2 text-center text-xs font-semibold text-white">
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              aria-label="Next page"
              className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* ADD / EDIT MODAL */}
      {showModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeFormModal();
          }}
        >
          <div className="my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl animate-[modalIn_0.2s_ease-out]">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5">
              <div>
                <h2 className="text-base font-bold text-[#123C78] sm:text-lg">
                  {editingCaretaker ? "Edit Caretaker" : "Add Caretaker"}
                </h2>
                <p className="mt-1 text-[11px] text-slate-400 sm:text-xs">
                  Enter caretaker details and duty assignment.
                </p>
              </div>

              <button
                type="button"
                onClick={closeFormModal}
                aria-label="Close modal"
                className="rounded-xl p-2 text-slate-400 transition-all hover:rotate-90 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={handleSave}
              className="max-h-[calc(100dvh-150px)] space-y-4 overflow-y-auto p-4 sm:p-6"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelClass}>Full Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    placeholder="Enter caretaker name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Employee ID *</label>
                  <input
                    required
                    value={form.employeeId}
                    onChange={(e) =>
                      setForm({ ...form, employeeId: e.target.value })
                    }
                    placeholder="Example: CT006"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Phone Number *</label>
                  <input
                    required
                    type="tel"
                    inputMode="numeric"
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
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Email Address *</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="caretaker@email.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Assigned Hostel *</label>
                  <select
                    required
                    value={form.hostel}
                    onChange={(e) =>
                      setForm({ ...form, hostel: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="">Select Hostel</option>
                    <option>Boys Hostel - A</option>
                    <option>Boys Hostel - B</option>
                    <option>Girls Hostel - A</option>
                    <option>Girls Hostel - B</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Assigned Block *</label>
                  <select
                    required
                    value={form.block}
                    onChange={(e) =>
                      setForm({ ...form, block: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="">Select Block</option>
                    <option>Block A</option>
                    <option>Block B</option>
                    <option>Block C</option>
                    <option>Block D</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Duty Shift *</label>
                  <select
                    required
                    value={form.shift}
                    onChange={(e) =>
                      setForm({ ...form, shift: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option>Morning</option>
                    <option>Evening</option>
                    <option>Night</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Account Status</label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end sm:gap-3">
                <button
                  type="button"
                  onClick={closeFormModal}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition-all hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[#123C78] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#0D2E60] hover:shadow-md active:translate-y-0"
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
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setViewingCaretaker(null);
          }}
        >
          <div className="my-auto w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl animate-[modalIn_0.2s_ease-out] sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#123C78]">
                  Caretaker Details
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Complete caretaker profile
                </p>
              </div>

              <button
                type="button"
                onClick={() => setViewingCaretaker(null)}
                aria-label="Close details"
                className="rounded-xl p-2 text-slate-400 transition-all hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 flex flex-col items-center rounded-2xl bg-slate-50 py-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF4FF] text-xl font-bold text-[#123C78] ring-4 ring-white shadow-sm">
                {getInitials(viewingCaretaker.name)}
              </div>

              <h3 className="mt-3 text-lg font-bold text-slate-800">
                {viewingCaretaker.name}
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                {viewingCaretaker.employeeId}
              </p>

              <div className="mt-2">
                <StatusBadge status={viewingCaretaker.status} />
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {[
                ["Email", viewingCaretaker.email, Mail],
                ["Phone", viewingCaretaker.phone, Phone],
                ["Assigned Hostel", viewingCaretaker.hostel, Building2],
                ["Block", viewingCaretaker.block, Building2],
                ["Duty Shift", viewingCaretaker.shift, Clock],
                [
                  "Joined Date",
                  viewingCaretaker.joined || "New Record",
                  CalendarDays,
                ],
              ].map(([label, value, Icon]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0"
                >
                  <div className="flex min-w-0 items-center gap-2 text-slate-400">
                    <Icon size={15} className="shrink-0" />
                    <span className="text-xs">{label}</span>
                  </div>
                  <span className="break-all text-right text-xs font-semibold text-slate-700 sm:text-sm">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setViewingCaretaker(null)}
              className="mt-5 w-full rounded-xl bg-[#123C78] py-3 text-sm font-semibold text-white transition-all hover:bg-[#0D2E60] hover:shadow-md"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {deleteId !== null && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDeleteId(null);
          }}
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl animate-[modalIn_0.2s_ease-out] sm:p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h2 className="mt-4 text-lg font-bold text-slate-800">
              Delete Caretaker?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Are you sure you want to delete this caretaker from the demo list?
              This action cannot be undone.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition-all hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-red-700 hover:shadow-md"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="pt-1 text-center text-[10px] text-slate-400 sm:text-xs">
        Hostel Outpass Management System · Caretaker Records · Demo Data
      </p>

      <style>{`
        @keyframes modalIn {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 380px) {
          .caretaker-responsive {
            padding-left: 0.75rem;
            padding-right: 0.75rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}

function StatusBadge({ status }) {
  const isActive = status === "Active";

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold sm:text-xs ${
        isActive
          ? "bg-emerald-50 text-emerald-700"
          : "bg-rose-50 text-rose-600"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive ? "bg-emerald-500" : "bg-rose-500"
        }`}
      />
      {status}
    </span>
  );
}

function InfoLine({ icon: Icon, value }) {
  return (
    <div className="flex min-w-0 items-center gap-2 text-slate-500">
      <Icon size={14} className="shrink-0 text-slate-400" />
      <span className="truncate text-xs">{value}</span>
    </div>
  );
}

function ActionButtons({ onView, onEdit, onDelete }) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        title="View Caretaker"
        aria-label="View caretaker"
        onClick={onView}
        className="rounded-lg p-2 text-slate-400 transition-all duration-200 hover:scale-110 hover:bg-blue-50 hover:text-blue-600"
      >
        <Eye size={16} />
      </button>

      <button
        type="button"
        title="Edit Caretaker"
        aria-label="Edit caretaker"
        onClick={onEdit}
        className="rounded-lg p-2 text-slate-400 transition-all duration-200 hover:scale-110 hover:bg-orange-50 hover:text-orange-600"
      >
        <Pencil size={16} />
      </button>

      <button
        type="button"
        title="Delete Caretaker"
        aria-label="Delete caretaker"
        onClick={onDelete}
        className="rounded-lg p-2 text-slate-400 transition-all duration-200 hover:scale-110 hover:bg-red-50 hover:text-red-600"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

function EmptyState() {
  return (
    <tr>
      <td colSpan="7" className="px-5 py-14 text-center">
        <Users size={34} className="mx-auto text-slate-300" />
        <p className="mt-3 text-sm font-semibold text-slate-600">
          No caretakers found
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Try changing your search or filters.
        </p>
      </td>
    </tr>
  );
}

export default Caretaker;
