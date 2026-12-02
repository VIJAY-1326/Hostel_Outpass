
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  CalendarDays,
  Moon,
  Download,
  Eye,
  Pencil,
  Trash2,
  X,
  Phone,
  Mail,
  Building2,
  Clock,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Filter,
  UserRound,
  BriefcaseBusiness,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const initialCaretakers = [
  {
    id: 1,
    name: "Ramesh Kumar",
    employeeId: "CT-2026-001",
    phone: "9876543210",
    email: "ramesh.kumar@example.com",
    gender: "Male",
    hostel: "Boys Hostel A",
    shift: "Morning",
    floor: "Ground, First",
    joiningDate: "2025-06-12",
    status: "Active",
    emergencyContact: "9876501234",
  },
  {
    id: 2,
    name: "Suresh Naidu",
    employeeId: "CT-2026-002",
    phone: "9876543211",
    email: "suresh.naidu@example.com",
    gender: "Male",
    hostel: "Boys Hostel B",
    shift: "Night",
    floor: "Second, Third",
    joiningDate: "2024-11-20",
    status: "Active",
    emergencyContact: "9876501235",
  },
  {
    id: 3,
    name: "Lakshmi Devi",
    employeeId: "CT-2026-003",
    phone: "9876543212",
    email: "lakshmi.devi@example.com",
    gender: "Female",
    hostel: "Girls Hostel A",
    shift: "Evening",
    floor: "Ground, First",
    joiningDate: "2025-01-15",
    status: "Active",
    emergencyContact: "9876501236",
  },
  {
    id: 4,
    name: "Padma Rao",
    employeeId: "CT-2026-004",
    phone: "9876543213",
    email: "padma.rao@example.com",
    gender: "Female",
    hostel: "Girls Hostel B",
    shift: "Morning",
    floor: "First, Second",
    joiningDate: "2025-03-10",
    status: "On Leave",
    emergencyContact: "9876501237",
  },
  {
    id: 5,
    name: "Ravi Teja",
    employeeId: "CT-2026-005",
    phone: "9876543214",
    email: "ravi.teja@example.com",
    gender: "Male",
    hostel: "Boys Hostel A",
    shift: "Night",
    floor: "Third",
    joiningDate: "2024-08-05",
    status: "Active",
    emergencyContact: "9876501238",
  },
  {
    id: 6,
    name: "Anitha Kumari",
    employeeId: "CT-2026-006",
    phone: "9876543215",
    email: "anitha.kumari@example.com",
    gender: "Female",
    hostel: "Girls Hostel A",
    shift: "General",
    floor: "Ground, Second",
    joiningDate: "2025-09-01",
    status: "Inactive",
    emergencyContact: "9876501239",
  },
  {
    id: 7,
    name: "Prasad Rao",
    employeeId: "CT-2026-007",
    phone: "9876543216",
    email: "prasad.rao@example.com",
    gender: "Male",
    hostel: "Boys Hostel B",
    shift: "Evening",
    floor: "First, Third",
    joiningDate: "2025-04-18",
    status: "Active",
    emergencyContact: "9876501240",
  },
];

const emptyForm = {
  name: "",
  employeeId: "",
  phone: "",
  email: "",
  gender: "Male",
  hostel: "Boys Hostel A",
  shift: "Morning",
  floor: "",
  joiningDate: "",
  status: "Active",
  emergencyContact: "",
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

function StatusBadge({ status }) {
  const styles = {
    Active: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
    "On Leave": "bg-amber-50 text-amber-700 ring-amber-600/15",
    Inactive: "bg-slate-100 text-slate-600 ring-slate-500/15",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
        styles[status] || styles.Inactive
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </h3>
          <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
        </div>
        <div
          className={`rounded-xl p-3 ${color} transition duration-300 group-hover:scale-110`}
        >
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function FormField({ label, children, required = false }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

export default function CaretakerManagement() {
  const [caretakers, setCaretakers] = useState(initialCaretakers);
  const [search, setSearch] = useState("");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [shiftFilter, setShiftFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const pageSize = 5;

  const stats = useMemo(
    () => ({
      total: caretakers.length,
      active: caretakers.filter((item) => item.status === "Active").length,
      leave: caretakers.filter((item) => item.status === "On Leave").length,
      night: caretakers.filter(
        (item) => item.shift === "Night" && item.status === "Active"
      ).length,
    }),
    [caretakers]
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    return caretakers.filter((item) => {
      const matchesSearch =
        !term ||
        item.name.toLowerCase().includes(term) ||
        item.employeeId.toLowerCase().includes(term) ||
        item.phone.includes(term) ||
        item.email.toLowerCase().includes(term);

      return (
        matchesSearch &&
        (hostelFilter === "All" || item.hostel === hostelFilter) &&
        (shiftFilter === "All" || item.shift === shiftFilter) &&
        (statusFilter === "All" || item.status === statusFilter)
      );
    });
  }, [caretakers, search, hostelFilter, shiftFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const openAdd = () => {
    setSelected(null);
    setForm({
      ...emptyForm,
      employeeId: `CT-2026-${String(caretakers.length + 1).padStart(3, "0")}`,
    });
    setError("");
    setModal("form");
  };

  const openEdit = (item) => {
    setSelected(item);
    setForm({ ...item });
    setError("");
    setModal("form");
  };

  const openView = (item) => {
    setSelected(item);
    setModal("view");
  };

  const updateForm = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
  };

  const handleSave = (event) => {
    event.preventDefault();
    setError("");

    if (
      !form.name.trim() ||
      !form.employeeId.trim() ||
      !form.phone.trim() ||
      !form.email.trim() ||
      !form.floor.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }

    if (
      form.emergencyContact &&
      !/^[0-9]{10}$/.test(form.emergencyContact)
    ) {
      setError("Emergency contact must be a valid 10-digit number.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid email address.");
      return;
    }

    const duplicate = caretakers.some(
      (item) =>
        item.id !== selected?.id &&
        (item.employeeId.toLowerCase() ===
          form.employeeId.trim().toLowerCase() ||
          item.email.toLowerCase() === form.email.trim().toLowerCase())
    );

    if (duplicate) {
      setError("Employee ID or email already exists.");
      return;
    }

    if (selected) {
      setCaretakers((previous) =>
        previous.map((item) =>
          item.id === selected.id
            ? { ...form, id: selected.id, name: form.name.trim() }
            : item
        )
      );
    } else {
      setCaretakers((previous) => [
        { ...form, id: Date.now(), name: form.name.trim() },
        ...previous,
      ]);
    }

    setModal(null);
  };

  const deleteCaretaker = () => {
    if (!selected) return;
    setCaretakers((previous) =>
      previous.filter((item) => item.id !== selected.id)
    );
    setModal(null);
    setSelected(null);
  };

  const exportCSV = () => {
    const headers = [
      "Name",
      "Employee ID",
      "Phone",
      "Email",
      "Gender",
      "Hostel",
      "Shift",
      "Assigned Floors",
      "Joining Date",
      "Status",
      "Emergency Contact",
    ];

    const rows = filtered.map((item) => [
      item.name,
      item.employeeId,
      item.phone,
      item.email,
      item.gender,
      item.hostel,
      item.shift,
      item.floor,
      item.joiningDate,
      item.status,
      item.emergencyContact,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "caretaker-management.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const clearFilters = () => {
    setSearch("");
    setHostelFilter("All");
    setShiftFilter("All");
    setStatusFilter("All");
    setPage(1);
  };

  const changeFilter = (setter, value) => {
    setter(value);
    setPage(1);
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
              <span className="font-medium text-blue-600">
                Caretaker Management
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Caretaker Management
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage caretaker details, hostel assignments and duty shifts.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={exportCSV}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
            >
              <Download size={17} />
              Export CSV
            </button>
            <button
              onClick={openAdd}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              <Plus size={18} />
              Add Caretaker
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Caretakers"
            value={stats.total}
            subtitle="Registered staff members"
            icon={Users}
            color="bg-blue-50 text-blue-600"
          />
          <StatCard
            title="Active Caretakers"
            value={stats.active}
            subtitle="Currently working"
            icon={UserCheck}
            color="bg-emerald-50 text-emerald-600"
          />
          <StatCard
            title="On Leave"
            value={stats.leave}
            subtitle="Currently unavailable"
            icon={CalendarDays}
            color="bg-amber-50 text-amber-600"
          />
          <StatCard
            title="Night Shift"
            value={stats.night}
            subtitle="Active night duty staff"
            icon={Moon}
            color="bg-violet-50 text-violet-600"
          />
        </div>

        {/* Search and Filters */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={18} className="text-blue-600" />
            <h2 className="font-semibold text-slate-800">
              Search & Filters
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search name, ID, phone..."
                className={`${inputClass} pl-10`}
              />
            </div>

            <select
              value={hostelFilter}
              onChange={(e) =>
                changeFilter(setHostelFilter, e.target.value)
              }
              className={inputClass}
            >
              <option value="All">All Hostels</option>
              <option value="Boys Hostel A">Boys Hostel A</option>
              <option value="Boys Hostel B">Boys Hostel B</option>
              <option value="Girls Hostel A">Girls Hostel A</option>
              <option value="Girls Hostel B">Girls Hostel B</option>
            </select>

            <select
              value={shiftFilter}
              onChange={(e) =>
                changeFilter(setShiftFilter, e.target.value)
              }
              className={inputClass}
            >
              <option value="All">All Shifts</option>
              <option value="Morning">Morning</option>
              <option value="Evening">Evening</option>
              <option value="Night">Night</option>
              <option value="General">General</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) =>
                changeFilter(setStatusFilter, e.target.value)
              }
              className={inputClass}
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-slate-500">
              Showing {filtered.length} caretaker
              {filtered.length !== 1 ? "s" : ""}
            </p>
            <button
              onClick={clearFilters}
              className="text-xs font-semibold text-blue-600 transition hover:text-blue-800"
            >
              Clear all filters
            </button>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:block">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-slate-900">Caretaker Directory</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Staff details and hostel duty assignments
              </p>
            </div>
            <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              {filtered.length} Records
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Caretaker</th>
                  <th className="px-5 py-4 font-semibold">Contact</th>
                  <th className="px-5 py-4 font-semibold">Hostel</th>
                  <th className="px-5 py-4 font-semibold">Shift</th>
                  <th className="px-5 py-4 font-semibold">Assigned Floors</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginated.map((item) => (
                  <tr
                    key={item.id}
                    className="transition hover:bg-slate-50/80"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-700">
                          {item.name
                            .split(" ")
                            .map((word) => word[0])
                            .slice(0, 2)
                            .join("")}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-400">
                            {item.employeeId}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">{item.phone}</p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {item.email}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 text-sm text-slate-700">
                        <Building2 size={15} className="text-slate-400" />
                        {item.hostel}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-violet-50 px-2.5 py-1.5 text-xs font-semibold text-violet-700">
                        <Clock size={13} />
                        {item.shift}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {item.floor}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => openView(item)}
                          title="View details"
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Eye size={17} />
                        </button>
                        <button
                          onClick={() => openEdit(item)}
                          title="Edit caretaker"
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-amber-50 hover:text-amber-600"
                        >
                          <Pencil size={17} />
                        </button>
                        <button
                          onClick={() => {
                            setSelected(item);
                            setModal("delete");
                          }}
                          title="Delete caretaker"
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="px-5 py-14 text-center">
              <Users className="mx-auto text-slate-300" size={38} />
              <p className="mt-3 font-semibold text-slate-700">
                No caretakers found
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Try changing your search or filters.
              </p>
            </div>
          )}

          {/* Pagination */}
          {filtered.length > 0 && (
            <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4">
              <p className="text-xs text-slate-500">
                Showing {(currentPage - 1) * pageSize + 1}–
                {Math.min(currentPage * pageSize, filtered.length)} of{" "}
                {filtered.length}
              </p>
              <div className="flex items-center gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={17} />
                </button>
                <span className="px-2 text-sm font-semibold text-slate-700">
                  {currentPage} / {totalPages}
                </span>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setPage((p) => Math.min(totalPages, p + 1))
                  }
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Cards */}
        <div className="space-y-3 lg:hidden">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Caretaker Directory</h2>
            <span className="text-xs text-slate-500">
              {filtered.length} Records
            </span>
          </div>

          {paginated.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-700">
                    {item.name
                      .split(" ")
                      .map((word) => word[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-slate-900">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {item.employeeId}
                    </p>
                  </div>
                </div>
                <StatusBadge status={item.status} />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
                <div>
                  <p className="text-xs text-slate-400">Hostel</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {item.hostel}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Shift</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {item.shift}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Phone</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {item.phone}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Assigned Floors</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {item.floor}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
                <button
                  onClick={() => openView(item)}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-50 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                >
                  <Eye size={15} /> View
                </button>
                <button
                  onClick={() => openEdit(item)}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-amber-50 py-2 text-xs font-semibold text-amber-700 transition hover:bg-amber-100"
                >
                  <Pencil size={15} /> Edit
                </button>
                <button
                  onClick={() => {
                    setSelected(item);
                    setModal("delete");
                  }}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-red-50 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                >
                  <Trash2 size={15} /> Delete
                </button>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center">
              <Users className="mx-auto text-slate-300" size={38} />
              <p className="mt-3 font-semibold text-slate-700">
                No caretakers found
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Try changing your search or filters.
              </p>
            </div>
          )}

          {filtered.length > 0 && (
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
              <p className="text-xs text-slate-500">
                Page {currentPage} of {totalPages}
              </p>
              <div className="flex gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-200 p-2 disabled:opacity-40"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setPage((p) => Math.min(totalPages, p + 1))
                  }
                  className="rounded-lg border border-slate-200 p-2 disabled:opacity-40"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Demo Notice */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
          <ShieldCheck className="mt-0.5 shrink-0 text-blue-600" size={19} />
          <div>
            <p className="text-sm font-semibold text-blue-900">
              Caretaker management preview
            </p>
            <p className="mt-1 text-xs leading-relaxed text-blue-700">
              This page currently uses sample data and React state. Changes
              are temporary and will reset when the page is refreshed.
              Backend storage, staff authentication and role permissions
              are not connected yet.
            </p>
          </div>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modal === "form" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setModal(null);
          }}
        >
          <div className="my-auto w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {selected ? "Edit Caretaker" : "Add New Caretaker"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Enter caretaker details and duty assignment.
                </p>
              </div>
              <button
                onClick={() => setModal(null)}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div className="grid max-h-[65vh] grid-cols-1 gap-4 overflow-y-auto p-5 sm:grid-cols-2 sm:p-6">
                <div className="sm:col-span-2">
                  <h3 className="text-sm font-bold text-slate-800">
                    Personal Information
                  </h3>
                </div>

                <FormField label="Full Name" required>
                  <input
                    value={form.name}
                    onChange={(e) => updateForm("name", e.target.value)}
                    className={inputClass}
                    placeholder="Enter full name"
                  />
                </FormField>

                <FormField label="Employee ID" required>
                  <input
                    value={form.employeeId}
                    onChange={(e) =>
                      updateForm("employeeId", e.target.value)
                    }
                    className={inputClass}
                    placeholder="CT-2026-001"
                  />
                </FormField>

                <FormField label="Phone Number" required>
                  <input
                    value={form.phone}
                    maxLength={10}
                    onChange={(e) =>
                      updateForm("phone", e.target.value.replace(/\D/g, ""))
                    }
                    className={inputClass}
                    placeholder="10-digit phone number"
                    inputMode="numeric"
                  />
                </FormField>

                <FormField label="Email Address" required>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => updateForm("email", e.target.value)}
                    className={inputClass}
                    placeholder="name@example.com"
                  />
                </FormField>

                <FormField label="Gender">
                  <select
                    value={form.gender}
                    onChange={(e) => updateForm("gender", e.target.value)}
                    className={inputClass}
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </FormField>

                <FormField label="Emergency Contact">
                  <input
                    value={form.emergencyContact}
                    maxLength={10}
                    onChange={(e) =>
                      updateForm(
                        "emergencyContact",
                        e.target.value.replace(/\D/g, "")
                      )
                    }
                    className={inputClass}
                    placeholder="Emergency phone number"
                    inputMode="numeric"
                  />
                </FormField>

                <div className="border-t border-slate-100 pt-4 sm:col-span-2">
                  <h3 className="text-sm font-bold text-slate-800">
                    Hostel & Duty Assignment
                  </h3>
                </div>

                <FormField label="Assigned Hostel" required>
                  <select
                    value={form.hostel}
                    onChange={(e) => updateForm("hostel", e.target.value)}
                    className={inputClass}
                  >
                    <option>Boys Hostel A</option>
                    <option>Boys Hostel B</option>
                    <option>Girls Hostel A</option>
                    <option>Girls Hostel B</option>
                  </select>
                </FormField>

                <FormField label="Duty Shift" required>
                  <select
                    value={form.shift}
                    onChange={(e) => updateForm("shift", e.target.value)}
                    className={inputClass}
                  >
                    <option>Morning</option>
                    <option>Evening</option>
                    <option>Night</option>
                    <option>General</option>
                  </select>
                </FormField>

                <FormField label="Assigned Floors" required>
                  <input
                    value={form.floor}
                    onChange={(e) => updateForm("floor", e.target.value)}
                    className={inputClass}
                    placeholder="e.g. Ground, First"
                  />
                </FormField>

                <FormField label="Joining Date">
                  <input
                    type="date"
                    value={form.joiningDate}
                    onChange={(e) =>
                      updateForm("joiningDate", e.target.value)
                    }
                    className={inputClass}
                  />
                </FormField>

                <FormField label="Employment Status">
                  <select
                    value={form.status}
                    onChange={(e) => updateForm("status", e.target.value)}
                    className={inputClass}
                  >
                    <option>Active</option>
                    <option>On Leave</option>
                    <option>Inactive</option>
                  </select>
                </FormField>

                {error && (
                  <div className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700 sm:col-span-2">
                    <AlertCircle size={17} className="mt-0.5 shrink-0" />
                    {error}
                  </div>
                )}
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  {selected ? "Save Changes" : "Add Caretaker"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Modal */}
      {modal === "view" && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm sm:p-6">
          <div className="my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-slate-900 px-5 py-5 text-white sm:px-6">
              <div>
                <p className="text-xs font-medium text-slate-400">
                  CARETAKER PROFILE
                </p>
                <h2 className="mt-1 text-xl font-bold">{selected.name}</h2>
                <p className="mt-1 text-xs text-slate-400">
                  {selected.employeeId}
                </p>
              </div>
              <button
                onClick={() => setModal(null)}
                className="rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">
                  Employment Status
                </span>
                <StatusBadge status={selected.status} />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "Phone Number",
                    value: selected.phone,
                    icon: Phone,
                  },
                  {
                    label: "Email Address",
                    value: selected.email,
                    icon: Mail,
                  },
                  {
                    label: "Gender",
                    value: selected.gender,
                    icon: UserRound,
                  },
                  {
                    label: "Assigned Hostel",
                    value: selected.hostel,
                    icon: Building2,
                  },
                  {
                    label: "Duty Shift",
                    value: selected.shift,
                    icon: Clock,
                  },
                  {
                    label: "Assigned Floors",
                    value: selected.floor,
                    icon: BriefcaseBusiness,
                  },
                  {
                    label: "Joining Date",
                    value: selected.joiningDate || "Not provided",
                    icon: CalendarDays,
                  },
                  {
                    label: "Emergency Contact",
                    value: selected.emergencyContact || "Not provided",
                    icon: Phone,
                  },
                ].map(({ label, value, icon: Icon }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-3.5"
                  >
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Icon size={14} />
                      {label}
                    </div>
                    <p className="mt-2 break-words text-sm font-semibold text-slate-800">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button
                  onClick={() => setModal(null)}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  onClick={() => openEdit(selected)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Pencil size={16} />
                  Edit Details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {modal === "delete" && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={23} />
            </div>
            <h2 className="mt-4 text-center text-lg font-bold text-slate-900">
              Delete Caretaker?
            </h2>
            <p className="mt-2 text-center text-sm leading-relaxed text-slate-500">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-slate-800">
                {selected.name}
              </span>
              ? This action will remove the caretaker from this demo list.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row">
              <button
                onClick={() => setModal(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={deleteCaretaker}
                className="flex-1 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
