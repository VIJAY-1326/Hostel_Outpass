
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
  BriefcaseBusiness,
  CalendarDays,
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

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#416FB5] focus:ring-4 focus:ring-blue-50";

const hostelOptions = [
  "Boys Hostel - A",
  "Boys Hostel - B",
  "Girls Hostel - A",
  "Girls Hostel - B",
];

const blockOptions = ["Block A", "Block B", "Block C", "Block D"];

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

function StatusBadge({ status }) {
  const active = status === "Active";

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold sm:text-xs ${
        active
          ? "bg-emerald-50 text-emerald-700"
          : "bg-rose-50 text-rose-600"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          active ? "bg-emerald-500" : "bg-rose-500"
        }`}
      />
      {status}
    </span>
  );
}

function StatCard({ title, value, description, icon: Icon, color }) {
  const colorStyles = {
    blue: "bg-blue-50 text-blue-600 ring-blue-100",
    green: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    red: "bg-rose-50 text-rose-600 ring-rose-100",
    violet: "bg-violet-50 text-violet-600 ring-violet-100",
  };

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-shadow hover:border-blue-200 hover:shadow-lg sm:p-5"
    >
      <div className="absolute -right-7 -top-7 h-24 w-24 rounded-full bg-slate-50 transition-transform duration-500 group-hover:scale-150" />

      <div className="relative flex items-center justify-between gap-3">
        <p className="text-xs font-semibold text-slate-500 sm:text-sm">
          {title}
        </p>

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 ${colorStyles[color]}`}
        >
          <Icon size={20} />
        </div>
      </div>

      <div className="relative mt-4">
        <h3 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
          {value}
        </h3>
        <p className="mt-1 text-[11px] text-slate-400 sm:text-xs">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

function ModalHeader({ title, subtitle, onClose, reduceMotion }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6">
      <div className="min-w-0">
        <h2 className="text-base font-bold text-[#123C78] sm:text-lg">
          {title}
        </h2>
        <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
      </div>

      <motion.button
        type="button"
        onClick={onClose}
        aria-label="Close modal"
        whileHover={reduceMotion ? {} : { rotate: 90 }}
        whileTap={reduceMotion ? {} : { scale: 0.9 }}
        className="shrink-0 rounded-xl p-2 text-slate-400 transition-all hover:bg-slate-100 hover:text-slate-700"
      >
        <X size={20} />
      </motion.button>
    </div>
  );
}

function DetailItem({ label, value, icon: Icon }) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-100 bg-white p-3">
      {Icon && (
        <div className="mt-0.5 rounded-lg bg-blue-50 p-2 text-[#416FB5]">
          <Icon size={15} />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <p className="text-[11px] text-slate-400">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold text-slate-700">
          {value || "—"}
        </p>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center px-5 py-12 text-center"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
        <ShieldCheck size={27} />
      </div>

      <p className="mt-4 text-sm font-semibold text-slate-700">
        No hostel administrators found
      </p>

      <p className="mt-1 text-xs text-slate-400">
        Try changing your search or filters.
      </p>
    </motion.div>
  );
}

function ModalOverlay({ children, onClose, reduceMotion, zIndex = 100 }) {
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className={`fixed inset-0 z-[${zIndex}] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm sm:p-5`}
      style={{ zIndex }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.97 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function HostelAdmin() {
  const reduceMotion = useReducedMotion();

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

  const filteredAdmins = useMemo(() => {
    return admins.filter((admin) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        admin.name.toLowerCase().includes(query) ||
        admin.email.toLowerCase().includes(query) ||
        admin.employeeId.toLowerCase().includes(query) ||
        admin.phone.includes(search.trim()) ||
        admin.hostel.toLowerCase().includes(query);

      const matchesHostel =
        hostelFilter === "All" || admin.hostel === hostelFilter;

      const matchesStatus =
        statusFilter === "All" || admin.status === statusFilter;

      return matchesSearch && matchesHostel && matchesStatus;
    });
  }, [admins, search, hostelFilter, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAdmins.length / pageSize)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedAdmins = filteredAdmins.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const activeCount = admins.filter(
    (admin) => admin.status === "Active"
  ).length;

  const inactiveCount = admins.length - activeCount;

  const totalStudents = admins.reduce(
    (total, admin) => total + Number(admin.students || 0),
    0
  );

  const openAddModal = () => {
    setEditingAdmin(null);
    setForm({ ...emptyForm });
    setShowModal(true);
  };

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

  const closeFormModal = () => {
    setShowModal(false);
    setEditingAdmin(null);
    setForm({ ...emptyForm });
  };

  const handleSave = (e) => {
    e.preventDefault();

    const normalizedEmployeeId = form.employeeId.trim().toLowerCase();

    const duplicateEmployeeId = admins.some(
      (admin) =>
        admin.employeeId.trim().toLowerCase() === normalizedEmployeeId &&
        admin.id !== editingAdmin?.id
    );

    if (duplicateEmployeeId) {
      window.alert("This Employee ID already exists.");
      return;
    }

    const normalizedForm = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      employeeId: form.employeeId.trim(),
      students: Number(form.students) || 0,
    };

    if (editingAdmin) {
      setAdmins((prev) =>
        prev.map((admin) =>
          admin.id === editingAdmin.id
            ? { ...admin, ...normalizedForm }
            : admin
        )
      );
    } else {
      const newAdmin = {
        ...normalizedForm,
        id: Date.now(),
        joined: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };

      setAdmins((prev) => [newAdmin, ...prev]);
    }

    closeFormModal();
    setCurrentPage(1);
  };

  const handleDelete = () => {
    setAdmins((prev) => prev.filter((admin) => admin.id !== deleteId));
    setDeleteId(null);
  };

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
            (value) => `"${String(value ?? "").replace(/"/g, '""')}"`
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
    link.download = "hostel-admins.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.4 }}
      className="min-w-0 space-y-5 pb-6 sm:space-y-6"
    >
      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
            <ShieldCheck size={15} />
            <span>Super Admin</span>
            <span>/</span>
            <span>User Management</span>
            <span>/</span>
            <span className="text-[#416FB5]">Hostel Admins</span>
          </div>

          <h1 className="mt-2 text-xl font-bold tracking-tight text-[#123C78] sm:text-2xl lg:text-3xl">
            Hostel Admin Management
          </h1>

          <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500 sm:text-sm">
            Manage hostel administrators and their assigned hostel blocks.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <motion.button
            type="button"
            onClick={exportCSV}
            whileHover={reduceMotion ? {} : { y: -2, scale: 1.02 }}
            whileTap={reduceMotion ? {} : { scale: 0.97 }}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:px-4 sm:text-sm"
          >
            <Download size={16} />
            Export CSV
          </motion.button>

          <motion.button
            type="button"
            onClick={openAddModal}
            whileHover={reduceMotion ? {} : { y: -2, scale: 1.02 }}
            whileTap={reduceMotion ? {} : { scale: 0.97 }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#0D2E60] hover:shadow-lg sm:px-4 sm:text-sm"
          >
            <Plus size={17} />
            Add Hostel Admin
          </motion.button>
        </div>
      </div>

      {/* STATISTICS */}
      <motion.div
        variants={containerVariants}
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 xl:grid-cols-4 sm:gap-4"
      >
        <StatCard
          title="Total Admins"
          value={admins.length}
          icon={ShieldCheck}
          color="blue"
          description="All registered administrators"
        />

        <StatCard
          title="Active Admins"
          value={activeCount}
          icon={CheckCircle2}
          color="green"
          description="Currently active accounts"
        />

        <StatCard
          title="Inactive Admins"
          value={inactiveCount}
          icon={UserX}
          color="red"
          description="Currently inactive accounts"
        />

        <StatCard
          title="Managed Students"
          value={totalStudents.toLocaleString("en-IN")}
          icon={Users}
          color="violet"
          description="Students under administration"
        />
      </motion.div>

      {/* ADMIN DIRECTORY */}
      <motion.section
        variants={itemVariants}
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
      >
        {/* FILTER BAR */}
        <div className="flex flex-col gap-4 border-b border-slate-100 p-4 sm:p-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#416FB5]">
              <Building2 size={19} />
            </div>

            <div>
              <h2 className="text-sm font-bold text-slate-800 sm:text-base">
                Hostel Admin Directory
              </h2>

              <p className="mt-0.5 text-[11px] text-slate-400">
                {filteredAdmins.length} administrators found
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:flex">
            <div className="relative min-w-0 xl:w-64">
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
                aria-label="Search hostel administrators"
                className={`${inputClass} pl-10`}
              />
            </div>

            <select
              value={hostelFilter}
              onChange={(e) => {
                setHostelFilter(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by hostel"
              className={`${inputClass} sm:min-w-0 xl:w-48`}
            >
              <option value="All">All Hostels</option>
              {hostelOptions.map((hostel) => (
                <option key={hostel} value={hostel}>
                  {hostel}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by status"
              className={`${inputClass} sm:min-w-0 xl:w-36`}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-slate-50/80">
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
              <AnimatePresence mode="popLayout">
                {paginatedAdmins.map((admin, index) => (
                  <motion.tr
                    key={admin.id}
                    layout={!reduceMotion}
                    initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    transition={{
                      duration: 0.22,
                      delay: reduceMotion ? 0 : index * 0.035,
                    }}
                    className="transition-colors duration-200 hover:bg-blue-50/40"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-sm font-bold text-[#123C78]">
                          {getInitials(admin.name)}
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-700">
                            {admin.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {admin.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-sm font-bold text-[#123C78]">
                      {admin.employeeId}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-700">
                        <Phone size={14} className="text-slate-400" />
                        {admin.phone}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Building2
                          size={16}
                          className="shrink-0 text-[#416FB5]"
                        />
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

                    <td className="px-5 py-4">
                      <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-bold text-blue-700">
                        {admin.students}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={admin.status} />
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <motion.button
                          type="button"
                          title="View Admin"
                          aria-label={`View ${admin.name}`}
                          onClick={() => setViewingAdmin(admin)}
                          whileHover={reduceMotion ? {} : { scale: 1.12 }}
                          whileTap={reduceMotion ? {} : { scale: 0.9 }}
                          className="rounded-lg p-2 text-slate-400 transition-all hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Eye size={16} />
                        </motion.button>

                        <motion.button
                          type="button"
                          title="Edit Admin"
                          aria-label={`Edit ${admin.name}`}
                          onClick={() => openEditModal(admin)}
                          whileHover={reduceMotion ? {} : { scale: 1.12 }}
                          whileTap={reduceMotion ? {} : { scale: 0.9 }}
                          className="rounded-lg p-2 text-slate-400 transition-all hover:bg-orange-50 hover:text-orange-600"
                        >
                          <Pencil size={16} />
                        </motion.button>

                        <motion.button
                          type="button"
                          title="Delete Admin"
                          aria-label={`Delete ${admin.name}`}
                          onClick={() => setDeleteId(admin.id)}
                          whileHover={reduceMotion ? {} : { scale: 1.12 }}
                          whileTap={reduceMotion ? {} : { scale: 0.9 }}
                          className="rounded-lg p-2 text-slate-400 transition-all hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 size={16} />
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>

              {paginatedAdmins.length === 0 && (
                <tr>
                  <td colSpan={7}>
                    <EmptyState />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* MOBILE AND TABLET ADMIN CARDS */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-3 bg-slate-50/50 p-3 min-[560px]:grid-cols-2 lg:hidden sm:p-4"
        >
          <AnimatePresence mode="popLayout">
            {paginatedAdmins.map((admin, index) => (
              <motion.article
                key={admin.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.25,
                  delay: reduceMotion ? 0 : index * 0.04,
                }}
                whileHover={reduceMotion ? {} : { y: -3 }}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-sm font-bold text-[#123C78]">
                      {getInitials(admin.name)}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-800">
                        {admin.name}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#416FB5]">
                        {admin.employeeId}
                      </p>
                    </div>
                  </div>

                  <StatusBadge status={admin.status} />
                </div>

                <div className="mt-4 space-y-3 border-t border-slate-100 pt-3">
                  <div className="flex min-w-0 items-center gap-2 text-xs text-slate-500">
                    <Mail size={14} className="shrink-0 text-slate-400" />
                    <span className="truncate">{admin.email}</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Phone size={14} className="shrink-0 text-slate-400" />
                    {admin.phone}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Building2 size={14} className="shrink-0 text-slate-400" />
                    <span>
                      {admin.hostel} · {admin.blocks}
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                    <span className="text-xs text-slate-500">
                      Managed Students
                    </span>
                    <span className="text-sm font-bold text-[#123C78]">
                      {admin.students}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-[11px] text-slate-400">
                      Joined {admin.joined}
                    </span>

                    <div className="flex items-center gap-1">
                      <motion.button
                        type="button"
                        title="View Admin"
                        onClick={() => setViewingAdmin(admin)}
                        whileTap={reduceMotion ? {} : { scale: 0.9 }}
                        className="rounded-lg p-2 text-slate-400 transition-all hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={16} />
                      </motion.button>

                      <motion.button
                        type="button"
                        title="Edit Admin"
                        onClick={() => openEditModal(admin)}
                        whileTap={reduceMotion ? {} : { scale: 0.9 }}
                        className="rounded-lg p-2 text-slate-400 transition-all hover:bg-orange-50 hover:text-orange-600"
                      >
                        <Pencil size={16} />
                      </motion.button>

                      <motion.button
                        type="button"
                        title="Delete Admin"
                        onClick={() => setDeleteId(admin.id)}
                        whileTap={reduceMotion ? {} : { scale: 0.9 }}
                        className="rounded-lg p-2 text-slate-400 transition-all hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>

          {paginatedAdmins.length === 0 && (
            <div className="col-span-full">
              <EmptyState />
            </div>
          )}
        </motion.div>

        {/* PAGINATION */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
          <p className="text-center text-xs text-slate-500 sm:text-left">
            Showing{" "}
            {filteredAdmins.length === 0
              ? 0
              : (safePage - 1) * pageSize + 1}{" "}
            to {Math.min(safePage * pageSize, filteredAdmins.length)} of{" "}
            {filteredAdmins.length} administrators
          </p>

          <div className="flex items-center justify-center gap-2">
            <motion.button
              type="button"
              disabled={safePage === 1}
              onClick={() =>
                setCurrentPage((p) => Math.max(1, p - 1))
              }
              aria-label="Previous page"
              whileTap={reduceMotion ? {} : { scale: 0.9 }}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </motion.button>

            <span className="min-w-20 rounded-lg bg-[#123C78] px-3 py-2 text-center text-xs font-semibold text-white">
              {safePage} / {totalPages}
            </span>

            <motion.button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
              aria-label="Next page"
              whileTap={reduceMotion ? {} : { scale: 0.9 }}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </motion.button>
          </div>
        </div>
      </motion.section>

      {/* ADD / EDIT MODAL */}
      <AnimatePresence>
        {showModal && (
          <ModalOverlay
            onClose={closeFormModal}
            reduceMotion={reduceMotion}
            zIndex={100}
          >
            <ModalHeader
              title={editingAdmin ? "Edit Hostel Admin" : "Add Hostel Admin"}
              subtitle="Enter administrator details and hostel assignment."
              onClose={closeFormModal}
              reduceMotion={reduceMotion}
            />

            <form onSubmit={handleSave}>
              <div className="max-h-[calc(100dvh-190px)] space-y-4 overflow-y-auto p-4 sm:p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="admin-name"
                      className="mb-1.5 block text-xs font-semibold text-slate-600"
                    >
                      Full Name *
                    </label>

                    <input
                      id="admin-name"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Enter administrator name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admin-employee-id"
                      className="mb-1.5 block text-xs font-semibold text-slate-600"
                    >
                      Employee ID *
                    </label>

                    <input
                      id="admin-employee-id"
                      required
                      value={form.employeeId}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          employeeId: e.target.value,
                        })
                      }
                      placeholder="Example: HA005"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admin-phone"
                      className="mb-1.5 block text-xs font-semibold text-slate-600"
                    >
                      Phone Number *
                    </label>

                    <input
                      id="admin-phone"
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
                    <label
                      htmlFor="admin-email"
                      className="mb-1.5 block text-xs font-semibold text-slate-600"
                    >
                      Email Address *
                    </label>

                    <input
                      id="admin-email"
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="admin@email.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admin-hostel"
                      className="mb-1.5 block text-xs font-semibold text-slate-600"
                    >
                      Assigned Hostel *
                    </label>

                    <select
                      id="admin-hostel"
                      required
                      value={form.hostel}
                      onChange={(e) =>
                        setForm({ ...form, hostel: e.target.value })
                      }
                      className={inputClass}
                    >
                      <option value="">Select Hostel</option>
                      {hostelOptions.map((hostel) => (
                        <option key={hostel} value={hostel}>
                          {hostel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="admin-block"
                      className="mb-1.5 block text-xs font-semibold text-slate-600"
                    >
                      Assigned Block *
                    </label>

                    <select
                      id="admin-block"
                      required
                      value={form.blocks}
                      onChange={(e) =>
                        setForm({ ...form, blocks: e.target.value })
                      }
                      className={inputClass}
                    >
                      <option value="">Select Block</option>
                      {blockOptions.map((block) => (
                        <option key={block} value={block}>
                          {block}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="admin-students"
                      className="mb-1.5 block text-xs font-semibold text-slate-600"
                    >
                      Managed Students
                    </label>

                    <input
                      id="admin-students"
                      type="number"
                      min="0"
                      value={form.students}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          students: Math.max(0, Number(e.target.value)),
                        })
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admin-status"
                      className="mb-1.5 block text-xs font-semibold text-slate-600"
                    >
                      Account Status
                    </label>

                    <select
                      id="admin-status"
                      value={form.status}
                      onChange={(e) =>
                        setForm({ ...form, status: e.target.value })
                      }
                      className={inputClass}
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-slate-100 p-4 sm:flex-row sm:justify-end sm:px-6">
                <motion.button
                  type="button"
                  onClick={closeFormModal}
                  whileTap={reduceMotion ? {} : { scale: 0.97 }}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition-all hover:bg-slate-50"
                >
                  Cancel
                </motion.button>

                <motion.button
                  type="submit"
                  whileHover={reduceMotion ? {} : { y: -2 }}
                  whileTap={reduceMotion ? {} : { scale: 0.97 }}
                  className="rounded-xl bg-[#123C78] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#0D2E60] hover:shadow-md"
                >
                  {editingAdmin ? "Save Changes" : "Add Admin"}
                </motion.button>
              </div>
            </form>
          </ModalOverlay>
        )}
      </AnimatePresence>

      {/* VIEW ADMIN MODAL */}
      <AnimatePresence>
        {viewingAdmin && (
          <ModalOverlay
            onClose={() => setViewingAdmin(null)}
            reduceMotion={reduceMotion}
            zIndex={100}
          >
            <ModalHeader
              title="Administrator Details"
              subtitle="Hostel administrator profile information"
              onClose={() => setViewingAdmin(null)}
              reduceMotion={reduceMotion}
            />

            <div className="max-h-[calc(100dvh-150px)] overflow-y-auto p-4 sm:p-6">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF4FF] text-xl font-bold text-[#123C78] ring-4 ring-blue-50">
                  {getInitials(viewingAdmin.name)}
                </div>

                <h3 className="mt-3 text-lg font-bold text-slate-800">
                  {viewingAdmin.name}
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  {viewingAdmin.employeeId}
                </p>

                <div className="mt-3">
                  <StatusBadge status={viewingAdmin.status} />
                </div>
              </motion.div>

              <div className="mt-6 grid grid-cols-1 gap-3">
                <DetailItem
                  label="Email Address"
                  value={viewingAdmin.email}
                  icon={Mail}
                />

                <DetailItem
                  label="Phone Number"
                  value={viewingAdmin.phone}
                  icon={Phone}
                />

                <DetailItem
                  label="Assigned Hostel"
                  value={viewingAdmin.hostel}
                  icon={Building2}
                />

                <DetailItem
                  label="Assigned Block"
                  value={viewingAdmin.blocks}
                  icon={BriefcaseBusiness}
                />

                <DetailItem
                  label="Managed Students"
                  value={viewingAdmin.students}
                  icon={Users}
                />

                <DetailItem
                  label="Joined Date"
                  value={viewingAdmin.joined || "New Record"}
                  icon={CalendarDays}
                />
              </div>

              <motion.button
                type="button"
                onClick={() => setViewingAdmin(null)}
                whileHover={reduceMotion ? {} : { y: -2 }}
                whileTap={reduceMotion ? {} : { scale: 0.98 }}
                className="mt-5 w-full rounded-xl bg-[#123C78] py-3 text-sm font-semibold text-white transition-all hover:bg-[#0D2E60] hover:shadow-md"
              >
                Close
              </motion.button>
            </div>
          </ModalOverlay>
        )}
      </AnimatePresence>

      {/* DELETE CONFIRMATION */}
      <AnimatePresence>
        {deleteId !== null && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setDeleteId(null);
            }}
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
            >
              <motion.div
                initial={reduceMotion ? false : { scale: 0.7 }}
                animate={{ scale: 1 }}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600"
              >
                <Trash2 size={22} />
              </motion.div>

              <h2 className="mt-4 text-lg font-bold text-slate-800">
                Delete Hostel Admin?
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Are you sure you want to delete this administrator from the demo
                list? This action cannot be undone.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <motion.button
                  type="button"
                  onClick={() => setDeleteId(null)}
                  whileTap={reduceMotion ? {} : { scale: 0.97 }}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition-all hover:bg-slate-50"
                >
                  Cancel
                </motion.button>

                <motion.button
                  type="button"
                  onClick={handleDelete}
                  whileTap={reduceMotion ? {} : { scale: 0.97 }}
                  className="rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-rose-700 hover:shadow-md"
                >
                  Delete
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <p className="pt-1 text-center text-[10px] text-slate-400 sm:text-xs">
        Hostel Outpass Management System · Hostel Admin Records · Demo Data
      </p>

      <style>{`
        @media (max-width: 380px) {
          input,
          select {
            font-size: 13px;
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
    </motion.div>
  );
}

export default HostelAdmin;
