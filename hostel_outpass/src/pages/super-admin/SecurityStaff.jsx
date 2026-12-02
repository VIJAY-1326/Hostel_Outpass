
import React, { useMemo, useState } from "react";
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
  Users,
  Mail,
  Phone,
  Filter,
  CalendarDays,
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

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#416FB5] focus:ring-4 focus:ring-blue-100";

function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function StatusBadge({ status }) {
  const active = status === "Active";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
        active
          ? "border border-emerald-100 bg-emerald-50 text-emerald-700"
          : "border border-red-100 bg-red-50 text-red-600"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          active ? "bg-emerald-500" : "bg-red-500"
        }`}
      />
      {status}
    </span>
  );
}

function ShiftBadge({ shift }) {
  const colors = {
    Morning: "bg-amber-50 text-amber-700",
    Evening: "bg-violet-50 text-violet-700",
    Night: "bg-indigo-50 text-indigo-700",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
        colors[shift] || "bg-slate-100 text-slate-600"
      }`}
    >
      <Clock size={13} />
      {shift}
    </span>
  );
}

function StatCard({ title, value, icon: Icon, color, description }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-800">
            {value}
          </h3>
          <p className="mt-1 text-xs text-slate-400">{description}</p>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${color}`}
        >
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function StaffCard({ person, onView, onEdit, onDelete }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-sm font-bold text-[#123C78]">
            {getInitials(person.name)}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-slate-800">
              {person.name}
            </h3>
            <p className="mt-1 text-xs font-semibold text-[#416FB5]">
              {person.employeeId}
            </p>
          </div>
        </div>

        <StatusBadge status={person.status} />
      </div>

      <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2.5 text-sm text-slate-600">
          <Mail size={15} className="shrink-0 text-slate-400" />
          <span className="min-w-0 break-all">{person.email}</span>
        </div>

        <div className="flex items-center gap-2.5 text-sm text-slate-600">
          <Phone size={15} className="shrink-0 text-slate-400" />
          <span>{person.phone}</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <DoorOpen size={16} className="text-[#416FB5]" />
            <span>{person.gate}</span>
          </div>

          <ShiftBadge shift={person.shift} />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <span className="text-xs text-slate-400">
          Joined: {person.joined || "New Record"}
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            title="View staff"
            aria-label={`View ${person.name}`}
            onClick={() => onView(person)}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
          >
            <Eye size={17} />
          </button>

          <button
            type="button"
            title="Edit staff"
            aria-label={`Edit ${person.name}`}
            onClick={() => onEdit(person)}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-orange-50 hover:text-orange-600"
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            title="Delete staff"
            aria-label={`Delete ${person.name}`}
            onClick={() => onDelete(person.id)}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}

function FormField({ label, children, className = "" }) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-xs font-semibold text-slate-600">
        {label}
      </label>
      {children}
    </div>
  );
}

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

  const filteredStaff = useMemo(() => {
    const query = search.trim().toLowerCase();

    return staff.filter((person) => {
      const matchesSearch =
        person.name.toLowerCase().includes(query) ||
        person.employeeId.toLowerCase().includes(query) ||
        person.email.toLowerCase().includes(query) ||
        person.phone.includes(search.trim()) ||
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

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStaff.length / pageSize)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedStaff = filteredStaff.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const activeCount = staff.filter(
    (person) => person.status === "Active"
  ).length;

  const inactiveCount = staff.length - activeCount;

  const gateCount = new Set(
    staff.map((person) => person.gate)
  ).size;

  const resetFilters = () => {
    setSearch("");
    setGateFilter("All");
    setShiftFilter("All");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const openAddModal = () => {
    setEditingStaff(null);
    setForm({ ...emptyForm });
    setShowModal(true);
  };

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

  const closeFormModal = () => {
    setShowModal(false);
    setEditingStaff(null);
    setForm({ ...emptyForm });
  };

  const handleSave = (e) => {
    e.preventDefault();

    const cleanedForm = {
      ...form,
      name: form.name.trim(),
      employeeId: form.employeeId.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    };

    if (
      !cleanedForm.name ||
      !cleanedForm.employeeId ||
      !cleanedForm.email ||
      !cleanedForm.phone ||
      !cleanedForm.gate
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    const duplicateId = staff.some(
      (person) =>
        person.employeeId.toLowerCase() ===
          cleanedForm.employeeId.toLowerCase() &&
        person.id !== editingStaff?.id
    );

    if (duplicateId) {
      alert("This Employee ID already exists.");
      return;
    }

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

    closeFormModal();
    setCurrentPage(1);
  };

  const handleDelete = () => {
    setStaff((prev) =>
      prev.filter((person) => person.id !== deleteId)
    );

    setDeleteId(null);
  };

  const exportCSV = () => {
    if (filteredStaff.length === 0) {
      alert("No security staff records available to export.");
      return;
    }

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

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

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

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "security-staff.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const stats = [
    {
      title: "Total Security Staff",
      value: staff.length,
      icon: ShieldCheck,
      color: "bg-blue-50 text-blue-600",
      description: "Registered staff members",
    },
    {
      title: "Active Staff",
      value: activeCount,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
      description: "Currently active accounts",
    },
    {
      title: "Inactive Staff",
      value: inactiveCount,
      icon: UserX,
      color: "bg-red-50 text-red-600",
      description: "Inactive staff accounts",
    },
    {
      title: "Assigned Gates",
      value: gateCount,
      icon: DoorOpen,
      color: "bg-violet-50 text-violet-600",
      description: "Gates with assigned staff",
    },
  ];

  return (
    <div className="security-staff-page min-h-full w-full min-w-0 space-y-6 bg-[#F5F7FB] p-3 sm:p-5 lg:p-7">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* PAGE HEADER */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 sm:text-sm">
              <span>Super Admin</span>
              <span>/</span>
              <span>User Management</span>
              <span>/</span>
              <span className="text-[#416FB5]">
                Security Staff
              </span>
            </div>

            <h1 className="mt-2 text-xl font-bold tracking-tight text-[#123C78] sm:text-2xl lg:text-3xl">
              Security Staff Management
            </h1>

            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Manage security personnel, gate assignments and duty shifts.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
            <button
              type="button"
              onClick={exportCSV}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78]"
            >
              <Download size={17} />
              Export CSV
            </button>

            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0D2E60] hover:shadow-lg"
            >
              <Plus size={18} />
              Add Security Staff
            </button>
          </div>
        </div>

        {/* STAT CARDS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((card) => (
            <StatCard key={card.title} {...card} />
          ))}
        </div>

        {/* SECURITY STAFF DIRECTORY */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* SECTION HEADER */}
          <div className="border-b border-slate-100 p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-3 xl:flex-row xl:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-blue-50 p-2 text-[#123C78]">
                    <Users size={18} />
                  </div>
                  <h2 className="font-bold text-slate-800">
                    Security Staff Directory
                  </h2>
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  {filteredStaff.length} staff member(s) found
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:flex xl:flex-wrap">

                {/* SEARCH */}
                <div className="relative sm:col-span-2 xl:col-span-1">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="search"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Search name, ID, email..."
                    className="w-full rounded-xl border border-slate-200 py-3 pl-9 pr-3 text-sm outline-none transition-all focus:border-[#416FB5] focus:ring-4 focus:ring-blue-100 sm:w-full xl:w-60"
                  />
                </div>

                {/* GATE FILTER */}
                <select
                  aria-label="Filter by gate"
                  value={gateFilter}
                  onChange={(e) => {
                    setGateFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-600 outline-none transition-all focus:border-[#416FB5] focus:ring-4 focus:ring-blue-100"
                >
                  <option value="All">All Gates</option>
                  <option value="Main Gate">Main Gate</option>
                  <option value="Boys Hostel Gate">Boys Hostel Gate</option>
                  <option value="Girls Hostel Gate">Girls Hostel Gate</option>
                </select>

                {/* SHIFT FILTER */}
                <select
                  aria-label="Filter by shift"
                  value={shiftFilter}
                  onChange={(e) => {
                    setShiftFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-600 outline-none transition-all focus:border-[#416FB5] focus:ring-4 focus:ring-blue-100"
                >
                  <option value="All">All Shifts</option>
                  <option value="Morning">Morning</option>
                  <option value="Evening">Evening</option>
                  <option value="Night">Night</option>
                </select>

                {/* STATUS FILTER */}
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-600 outline-none transition-all focus:border-[#416FB5] focus:ring-4 focus:ring-blue-100"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-3 text-sm font-semibold text-slate-600 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78]"
                >
                  <Filter size={16} />
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* MOBILE AND TABLET STAFF CARDS */}
          <div className="grid grid-cols-1 gap-3 p-3 md:grid-cols-2 lg:hidden sm:p-4">
            {paginatedStaff.map((person) => (
              <StaffCard
                key={person.id}
                person={person}
                onView={setViewingStaff}
                onEdit={openEditModal}
                onDelete={setDeleteId}
              />
            ))}

            {paginatedStaff.length === 0 && (
              <div className="col-span-full py-12 text-center">
                <ShieldCheck
                  size={38}
                  className="mx-auto text-slate-300"
                />
                <p className="mt-3 text-sm font-semibold text-slate-600">
                  No security staff found
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Try changing your search or filters.
                </p>
              </div>
            )}
          </div>

          {/* DESKTOP TABLE */}
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-slate-50">
                <tr className="border-b border-slate-200">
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
                    className="transition-colors duration-200 hover:bg-blue-50/40"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-sm font-bold text-[#123C78]">
                          {getInitials(person.name)}
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-700">
                            {person.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {person.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-sm font-bold text-[#123C78]">
                      {person.employeeId}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-700">
                        <Phone size={14} className="text-slate-400" />
                        {person.phone}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <DoorOpen
                          size={16}
                          className="shrink-0 text-[#416FB5]"
                        />
                        <span className="text-sm font-medium text-slate-700">
                          {person.gate}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <ShiftBadge shift={person.shift} />
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={person.status} />
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          title="View Security Staff"
                          aria-label={`View ${person.name}`}
                          onClick={() => setViewingStaff(person)}
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          type="button"
                          title="Edit Security Staff"
                          aria-label={`Edit ${person.name}`}
                          onClick={() => openEditModal(person)}
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-orange-50 hover:text-orange-600"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          title="Delete Security Staff"
                          aria-label={`Delete ${person.name}`}
                          onClick={() => setDeleteId(person.id)}
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {paginatedStaff.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-14 text-center">
                      <ShieldCheck
                        size={38}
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
          <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
            <p className="text-xs text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-700">
                {filteredStaff.length === 0
                  ? 0
                  : (safePage - 1) * pageSize + 1}
              </span>{" "}
              to{" "}
              <span className="font-semibold text-slate-700">
                {Math.min(safePage * pageSize, filteredStaff.length)}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-700">
                {filteredStaff.length}
              </span>{" "}
              staff members
            </p>

            <div className="flex items-center justify-between gap-2 sm:justify-end">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() =>
                  setCurrentPage((page) => Math.max(1, page - 1))
                }
                className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft size={17} />
              </button>

              <span className="min-w-[75px] rounded-xl bg-[#123C78] px-3 py-2.5 text-center text-xs font-semibold text-white">
                {safePage} / {totalPages}
              </span>

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() =>
                  setCurrentPage((page) =>
                    Math.min(totalPages, page + 1)
                  )
                }
                className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </section>

        {/* PAGE FOOTER */}
        <p className="text-center text-xs text-slate-400">
          Hostel Outpass Management System · Security Staff Records · Demo Data
        </p>
      </div>

      {/* ADD / EDIT MODAL */}
      {showModal && (
        <div
          className="modal-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/55 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeFormModal();
          }}
        >
          <div className="modal-panel my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5">
              <div>
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-blue-50 p-2 text-[#123C78]">
                    {editingStaff ? (
                      <Pencil size={18} />
                    ) : (
                      <Plus size={18} />
                    )}
                  </div>

                  <h2 className="text-base font-bold text-[#123C78] sm:text-lg">
                    {editingStaff
                      ? "Edit Security Staff"
                      : "Add Security Staff"}
                  </h2>
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  Enter security personnel details and gate assignment.
                </p>
              </div>

              <button
                type="button"
                onClick={closeFormModal}
                aria-label="Close form"
                className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-4 sm:p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <FormField label="Full Name *" className="sm:col-span-2">
                  <input
                    required
                    autoFocus
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    placeholder="Enter security staff name"
                    className={fieldClass}
                  />
                </FormField>

                <FormField label="Employee ID *">
                  <input
                    required
                    value={form.employeeId}
                    onChange={(e) =>
                      setForm({ ...form, employeeId: e.target.value })
                    }
                    placeholder="Example: SEC006"
                    className={fieldClass}
                  />
                </FormField>

                <FormField label="Phone Number *">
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
                    className={fieldClass}
                  />
                </FormField>

                <FormField label="Email Address *" className="sm:col-span-2">
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="security@email.com"
                    className={fieldClass}
                  />
                </FormField>

                <FormField label="Assigned Gate *">
                  <select
                    required
                    value={form.gate}
                    onChange={(e) =>
                      setForm({ ...form, gate: e.target.value })
                    }
                    className={fieldClass}
                  >
                    <option value="">Select Gate</option>
                    <option value="Main Gate">Main Gate</option>
                    <option value="Boys Hostel Gate">Boys Hostel Gate</option>
                    <option value="Girls Hostel Gate">Girls Hostel Gate</option>
                  </select>
                </FormField>

                <FormField label="Duty Shift *">
                  <select
                    required
                    value={form.shift}
                    onChange={(e) =>
                      setForm({ ...form, shift: e.target.value })
                    }
                    className={fieldClass}
                  >
                    <option value="Morning">Morning</option>
                    <option value="Evening">Evening</option>
                    <option value="Night">Night</option>
                  </select>
                </FormField>

                <FormField label="Account Status" className="sm:col-span-2">
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                    className={fieldClass}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </FormField>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end sm:gap-3">
                <button
                  type="button"
                  onClick={closeFormModal}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0D2E60]"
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
        <div
          className="modal-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/55 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setViewingStaff(null);
          }}
        >
          <div className="modal-panel my-auto w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#123C78]">
                  Security Staff Details
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Personnel information
                </p>
              </div>

              <button
                type="button"
                onClick={() => setViewingStaff(null)}
                aria-label="Close details"
                className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 flex flex-col items-center rounded-2xl bg-slate-50 p-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EEF4FF] text-xl font-bold text-[#123C78]">
                {getInitials(viewingStaff.name)}
              </div>

              <h3 className="mt-3 text-lg font-bold text-slate-800">
                {viewingStaff.name}
              </h3>

              <p className="mt-1 text-sm font-semibold text-[#416FB5]">
                {viewingStaff.employeeId}
              </p>

              <div className="mt-3">
                <StatusBadge status={viewingStaff.status} />
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {[
                {
                  label: "Email Address",
                  value: viewingStaff.email,
                  icon: Mail,
                },
                {
                  label: "Phone Number",
                  value: viewingStaff.phone,
                  icon: Phone,
                },
                {
                  label: "Assigned Gate",
                  value: viewingStaff.gate,
                  icon: DoorOpen,
                },
                {
                  label: "Duty Shift",
                  value: viewingStaff.shift,
                  icon: Clock,
                },
                {
                  label: "Joined Date",
                  value: viewingStaff.joined || "New Record",
                  icon: CalendarDays,
                },
              ].map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3"
                >
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Icon size={15} />
                    {label}
                  </div>

                  <span className="max-w-[60%] break-all text-right text-sm font-semibold text-slate-700">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setViewingStaff(null)}
              className="mt-6 w-full rounded-xl bg-[#123C78] py-3 text-sm font-semibold text-white transition hover:bg-[#0D2E60]"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {deleteId !== null && (
        <div
          className="modal-backdrop fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDeleteId(null);
          }}
        >
          <div className="modal-panel w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h2 className="mt-4 text-lg font-bold text-slate-800">
              Delete Security Staff?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Are you sure you want to delete this security staff member from
              the demo list? This action cannot be undone.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Delete Staff
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LOCAL ANIMATIONS */}
      <style>{`
        .security-staff-page {
          animation: staffPageEnter 0.35s ease-out;
        }

        .modal-backdrop {
          animation: backdropEnter 0.2s ease-out;
        }

        .modal-panel {
          animation: modalEnter 0.25s ease-out;
        }

        @keyframes staffPageEnter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes backdropEnter {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes modalEnter {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .security-staff-page,
          .modal-backdrop,
          .modal-panel {
            animation: none !important;
          }

          .security-staff-page *,
          .security-staff-page *::before,
          .security-staff-page *::after {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}

export default SecurityStaff;
