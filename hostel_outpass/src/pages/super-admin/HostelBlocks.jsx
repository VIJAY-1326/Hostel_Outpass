import React, { useMemo, useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Search, Plus, Building2, BedDouble, CheckCircle2, XCircle,
  Pencil, Trash2, Eye, Download, ChevronLeft, ChevronRight,
  X, DoorOpen, MapPin, Filter
} from "lucide-react";

const initialBlocks = [
  { id: 1, blockName: "Block A", blockCode: "BA-01", hostelType: "Boys", floors: 4, totalRooms: 40, totalBeds: 160, occupiedBeds: 142, warden: "Ramesh Kumar", location: "North Campus", status: "Active" },
  { id: 2, blockName: "Block B", blockCode: "BB-02", hostelType: "Boys", floors: 3, totalRooms: 30, totalBeds: 120, occupiedBeds: 105, warden: "Suresh Reddy", location: "North Campus", status: "Active" },
  { id: 3, blockName: "Block C", blockCode: "BC-03", hostelType: "Girls", floors: 4, totalRooms: 36, totalBeds: 144, occupiedBeds: 130, warden: "Lakshmi Devi", location: "South Campus", status: "Active" },
  { id: 4, blockName: "Block D", blockCode: "BD-04", hostelType: "Girls", floors: 2, totalRooms: 20, totalBeds: 80, occupiedBeds: 0, warden: "Not Assigned", location: "South Campus", status: "Inactive" },
  { id: 5, blockName: "Block E", blockCode: "BE-05", hostelType: "Boys", floors: 3, totalRooms: 32, totalBeds: 128, occupiedBeds: 110, warden: "Prasad Rao", location: "East Campus", status: "Active" },
];

const emptyForm = {
  blockName: "", blockCode: "", hostelType: "Boys", floors: "",
  totalRooms: "", totalBeds: "", occupiedBeds: "0",
  warden: "", location: "", status: "Active"
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-700 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

const enter = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 }
};

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <motion.div
      variants={enter}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-blue-200 hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">{value}</h3>
          <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
        </div>
        <div className={`rounded-xl p-3 transition-transform group-hover:scale-110 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </motion.div>
  );
}

function StatusBadge({ status }) {
  const active = status === "Active";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
      active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"
    }`}>
      {active ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
      {status}
    </span>
  );
}

function ModalHeader({ title, description, onClose, reduceMotion }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
      <div>
        <h2 className="text-lg font-bold text-slate-800">{title}</h2>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>
      <motion.button
        type="button"
        onClick={onClose}
        aria-label="Close modal"
        whileHover={reduceMotion ? {} : { rotate: 90 }}
        whileTap={reduceMotion ? {} : { scale: 0.9 }}
        className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
      >
        <X size={20} />
      </motion.button>
    </div>
  );
}

function DetailItem({ label, value }) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-slate-700">{value}</p>
    </div>
  );
}

function HostelBlocks() {
  const reduceMotion = useReducedMotion();

  const [blocks, setBlocks] = useState(initialBlocks);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [modal, setModal] = useState("");
  const [selectedBlock, setSelectedBlock] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  const totalBlocks = blocks.length;
  const activeBlocks = blocks.filter(b => b.status === "Active").length;
  const totalRooms = blocks.reduce((sum, b) => sum + Number(b.totalRooms), 0);
  const totalBeds = blocks.reduce((sum, b) => sum + Number(b.totalBeds), 0);
  const occupiedBeds = blocks.reduce((sum, b) => sum + Number(b.occupiedBeds), 0);
  const availableBeds = Math.max(totalBeds - occupiedBeds, 0);
  const occupancyPercentage = totalBeds
    ? Math.min((occupiedBeds / totalBeds) * 100, 100)
    : 0;

  const filteredBlocks = useMemo(() => {
    const query = search.trim().toLowerCase();

    return blocks.filter(block => {
      const matchesSearch =
        block.blockName.toLowerCase().includes(query) ||
        block.blockCode.toLowerCase().includes(query) ||
        block.warden.toLowerCase().includes(query) ||
        block.location.toLowerCase().includes(query);

      return matchesSearch &&
        (typeFilter === "All" || block.hostelType === typeFilter) &&
        (statusFilter === "All" || block.status === statusFilter);
    });
  }, [blocks, search, typeFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredBlocks.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  useEffect(() => {
    if (currentPage !== safePage) setCurrentPage(safePage);
  }, [currentPage, safePage]);

  const paginatedBlocks = filteredBlocks.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const updateForm = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const openAddModal = () => {
    setForm({ ...emptyForm });
    setSelectedBlock(null);
    setFormError("");
    setModal("add");
  };

  const openEditModal = block => {
    setSelectedBlock(block);
    setForm({
      ...block,
      floors: String(block.floors),
      totalRooms: String(block.totalRooms),
      totalBeds: String(block.totalBeds),
      occupiedBeds: String(block.occupiedBeds)
    });
    setFormError("");
    setModal("edit");
  };

  const closeModal = () => {
    setModal("");
    setSelectedBlock(null);
    setFormError("");
  };

  const handleSave = e => {
    e.preventDefault();

    const floors = Number(form.floors);
    const rooms = Number(form.totalRooms);
    const beds = Number(form.totalBeds);
    const occupied = Number(form.occupiedBeds);

    if (
      !form.blockName.trim() ||
      !form.blockCode.trim() ||
      !form.floors ||
      !form.totalRooms ||
      !form.totalBeds ||
      !form.location.trim()
    ) {
      setFormError("Please fill in all required fields.");
      return;
    }

    if (
      !Number.isInteger(floors) ||
      !Number.isInteger(rooms) ||
      !Number.isInteger(beds) ||
      !Number.isInteger(occupied) ||
      floors < 1 || rooms < 1 || beds < 1 || occupied < 0
    ) {
      setFormError("Enter valid positive whole numbers for room and bed details.");
      return;
    }

    if (occupied > beds) {
      setFormError("Occupied beds cannot exceed total beds.");
      return;
    }

    const duplicateCode = blocks.some(
      b => b.blockCode.toLowerCase() === form.blockCode.trim().toLowerCase() &&
        b.id !== selectedBlock?.id
    );

    if (duplicateCode) {
      setFormError("This block code already exists.");
      return;
    }

    const blockData = {
      ...form,
      blockName: form.blockName.trim(),
      blockCode: form.blockCode.trim().toUpperCase(),
      warden: form.warden.trim() || "Not Assigned",
      location: form.location.trim(),
      floors,
      totalRooms: rooms,
      totalBeds: beds,
      occupiedBeds: occupied
    };

    if (modal === "edit" && selectedBlock) {
      setBlocks(prev => prev.map(b =>
        b.id === selectedBlock.id ? { ...blockData, id: b.id } : b
      ));
    } else {
      setBlocks(prev => [...prev, { ...blockData, id: Date.now() }]);
      setCurrentPage(1);
    }

    closeModal();
    setForm({ ...emptyForm });
  };

  const handleDelete = () => {
    if (!selectedBlock) return;
    setBlocks(prev => prev.filter(b => b.id !== selectedBlock.id));
    closeModal();
  };

  const exportCSV = () => {
    const headers = [
      "Block Name", "Block Code", "Hostel Type", "Floors",
      "Total Rooms", "Total Beds", "Occupied Beds", "Available Beds",
      "Warden", "Location", "Status"
    ];

    const rows = filteredBlocks.map(b => [
      b.blockName, b.blockCode, b.hostelType, b.floors,
      b.totalRooms, b.totalBeds, b.occupiedBeds,
      b.totalBeds - b.occupiedBeds, b.warden, b.location, b.status
    ]);

    const csv = [headers, ...rows]
      .map(row => row.map(value =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "hostel-blocks.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setSearch("");
    setTypeFilter("All");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const openViewModal = block => {
    setSelectedBlock(block);
    setModal("view");
  };

  const openDeleteModal = block => {
    setSelectedBlock(block);
    setModal("delete");
  };

  const ActionButtons = ({ block }) => (
    <div className="flex items-center gap-2">
      <motion.button
        whileHover={reduceMotion ? {} : { scale: 1.12 }}
        whileTap={reduceMotion ? {} : { scale: 0.9 }}
        onClick={() => openViewModal(block)}
        title="View Details"
        aria-label="View details"
        className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-700"
      >
        <Eye size={17} />
      </motion.button>

      <motion.button
        whileHover={reduceMotion ? {} : { scale: 1.12 }}
        whileTap={reduceMotion ? {} : { scale: 0.9 }}
        onClick={() => openEditModal(block)}
        title="Edit Block"
        aria-label="Edit block"
        className="rounded-lg p-2 text-slate-500 transition hover:bg-amber-50 hover:text-amber-700"
      >
        <Pencil size={17} />
      </motion.button>

      <motion.button
        whileHover={reduceMotion ? {} : { scale: 1.12 }}
        whileTap={reduceMotion ? {} : { scale: 0.9 }}
        onClick={() => openDeleteModal(block)}
        title="Delete Block"
        aria-label="Delete block"
        className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
      >
        <Trash2 size={17} />
      </motion.button>
    </div>
  );

  const BlockCard = ({ block }) => {
    const percentage = block.totalBeds
      ? (block.occupiedBeds / block.totalBeds) * 100
      : 0;

    return (
      <motion.div
        layout={!reduceMotion}
        variants={enter}
        initial="hidden"
        animate="visible"
        exit={{ opacity: 0, scale: 0.96 }}
        whileHover={reduceMotion ? {} : { y: -4 }}
        className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-blue-200 hover:shadow-lg sm:p-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-[#123C78] transition-transform group-hover:scale-110">
              <Building2 size={21} />
            </div>
            <div className="min-w-0">
              <h3 className="truncate font-bold text-slate-800">{block.blockName}</h3>
              <p className="mt-1 text-xs text-slate-500">{block.blockCode}</p>
            </div>
          </div>
          <StatusBadge status={block.status} />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
            block.hostelType === "Boys"
              ? "bg-blue-50 text-blue-700"
              : "bg-pink-50 text-pink-700"
          }`}>
            {block.hostelType} Hostel
          </span>
          <span className="flex items-center gap-1 text-xs text-slate-500">
            <MapPin size={13} /> {block.location}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <DetailItem label="Total Rooms" value={block.totalRooms} />
          <DetailItem label="Floors" value={block.floors} />
          <DetailItem label="Total Beds" value={block.totalBeds} />
          <DetailItem label="Available Beds" value={block.totalBeds - block.occupiedBeds} />
        </div>

        <div className="mt-4">
          <div className="mb-2 flex justify-between text-xs">
            <span className="font-medium text-slate-600">Bed Occupancy</span>
            <span className="font-bold text-[#123C78]">{Math.round(percentage)}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <motion.div
              initial={reduceMotion ? false : { width: 0 }}
              animate={{ width: `${Math.min(percentage, 100)}%` }}
              transition={{ duration: 0.7 }}
              className="h-full rounded-full bg-[#123C78]"
            />
          </div>
          <p className="mt-2 text-xs text-slate-500">
            {block.occupiedBeds} of {block.totalBeds} beds occupied
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="min-w-0">
            <p className="text-xs text-slate-400">Warden</p>
            <p className="truncate text-sm font-semibold text-slate-700">{block.warden}</p>
          </div>
          <ActionButtons block={block} />
        </div>
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="hostel-blocks-page min-h-full bg-[#F5F7FB] p-3 sm:p-5 lg:p-7 xl:p-8"
    >
      {/* PAGE HEADER */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 sm:text-sm">
            <Building2 size={16} />
            <span>Super Admin</span>
            <span>/</span>
            <span className="text-[#123C78]">Hostel Blocks</span>
          </div>
          <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-800 sm:text-2xl lg:text-3xl">
            Hostel Block Management
          </h1>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Manage hostel blocks, rooms, capacity and occupancy details.
          </p>
        </div>

        <motion.button
          whileHover={reduceMotion ? {} : { y: -2, scale: 1.02 }}
          whileTap={reduceMotion ? {} : { scale: 0.97 }}
          onClick={openAddModal}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#0d2f61] hover:shadow-lg sm:w-auto"
        >
          <Plus size={18} /> Add Hostel Block
        </motion.button>
      </div>

      {/* DEMO NOTICE */}
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-800 sm:text-sm">
        <Building2 size={18} className="mt-0.5 shrink-0" />
        <p>Demo data is displayed on this page. Changes are temporary and are not saved to a backend.</p>
      </div>

      {/* STATISTICS */}
      <motion.div
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        initial="hidden"
        animate="visible"
        className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard title="Total Blocks" value={totalBlocks} subtitle="Registered hostel blocks" icon={Building2} color="bg-blue-50 text-blue-700" />
        <StatCard title="Active Blocks" value={activeBlocks} subtitle="Currently operational" icon={CheckCircle2} color="bg-emerald-50 text-emerald-700" />
        <StatCard title="Total Rooms" value={totalRooms} subtitle="Rooms across all blocks" icon={DoorOpen} color="bg-violet-50 text-violet-700" />
        <StatCard title="Total Bed Capacity" value={totalBeds} subtitle={`${occupiedBeds} beds currently occupied`} icon={BedDouble} color="bg-amber-50 text-amber-700" />
      </motion.div>

      {/* OCCUPANCY OVERVIEW */}
      <motion.div
        variants={enter}
        initial="hidden"
        animate="visible"
        className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
      >
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-slate-800">Overall Hostel Occupancy</h2>
            <p className="mt-1 text-xs text-slate-500">
              Occupied beds compared with total available capacity
            </p>
          </div>
          <span className="text-2xl font-bold text-[#123C78]">
            {Math.round(occupancyPercentage)}%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <motion.div
            initial={reduceMotion ? false : { width: 0 }}
            animate={{ width: `${occupancyPercentage}%` }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="h-full rounded-full bg-gradient-to-r from-[#123C78] to-blue-500"
          />
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 text-xs text-slate-500 sm:grid-cols-3">
          <span>Occupied: {occupiedBeds} beds</span>
          <span>Available: {availableBeds} beds</span>
          <span>Total: {totalBeds} beds</span>
        </div>
      </motion.div>

      {/* SEARCH AND FILTERS */}
      <motion.div
        variants={enter}
        initial="hidden"
        animate="visible"
        className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={e => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search block name, code, warden or location..."
              className={`${inputClass} pl-10`}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex">
            <select
              value={typeFilter}
              onChange={e => {
                setTypeFilter(e.target.value);
                setCurrentPage(1);
              }}
              className={`${inputClass} lg:min-w-[155px]`}
            >
              <option value="All">All Hostel Types</option>
              <option value="Boys">Boys Hostel</option>
              <option value="Girls">Girls Hostel</option>
            </select>

            <select
              value={statusFilter}
              onChange={e => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className={`${inputClass} lg:min-w-[140px]`}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <motion.button
              whileTap={reduceMotion ? {} : { scale: 0.97 }}
              onClick={resetFilters}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
            >
              <Filter size={16} /> Reset
            </motion.button>

            <motion.button
              whileTap={reduceMotion ? {} : { scale: 0.97 }}
              onClick={exportCSV}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
            >
              <Download size={16} /> Export
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* DIRECTORY HEADER */}
      <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Hostel Blocks Directory</h2>
          <p className="mt-1 text-xs text-slate-500">View and manage all registered hostel blocks.</p>
        </div>
        <span className="text-sm font-medium text-slate-500">
          {filteredBlocks.length} records found
        </span>
      </div>

      {/* MOBILE / TABLET CARDS */}
      <motion.div layout className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:hidden">
        <AnimatePresence mode="popLayout">
          {paginatedBlocks.map(block => (
            <BlockCard key={block.id} block={block} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* DESKTOP TABLE */}
      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Block Details</th>
                <th className="px-5 py-4 font-semibold">Hostel Type</th>
                <th className="px-5 py-4 font-semibold">Rooms / Floors</th>
                <th className="px-5 py-4 font-semibold">Bed Occupancy</th>
                <th className="px-5 py-4 font-semibold">Warden</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-center font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              <AnimatePresence mode="popLayout">
                {paginatedBlocks.map((block, index) => {
                  const available = block.totalBeds - block.occupiedBeds;
                  const percentage = block.totalBeds
                    ? (block.occupiedBeds / block.totalBeds) * 100
                    : 0;

                  return (
                    <motion.tr
                      layout={!reduceMotion}
                      key={block.id}
                      initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 12 }}
                      transition={{ duration: 0.22, delay: index * 0.03 }}
                      className="transition-colors hover:bg-blue-50/40"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="rounded-xl bg-blue-50 p-3 text-[#123C78]">
                            <Building2 size={20} />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800">{block.blockName}</p>
                            <p className="mt-1 text-xs text-slate-500">{block.blockCode}</p>
                            <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                              <MapPin size={12} /> {block.location}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          block.hostelType === "Boys"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-pink-50 text-pink-700"
                        }`}>
                          {block.hostelType}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-700">{block.totalRooms} Rooms</p>
                        <p className="mt-1 text-xs text-slate-500">{block.floors} Floors</p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="w-40">
                          <div className="mb-2 flex justify-between text-xs">
                            <span className="font-semibold text-slate-700">
                              {block.occupiedBeds}/{block.totalBeds}
                            </span>
                            <span className="text-slate-500">{Math.round(percentage)}%</span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                            <motion.div
                              initial={reduceMotion ? false : { width: 0 }}
                              animate={{ width: `${Math.min(percentage, 100)}%` }}
                              transition={{ duration: 0.6 }}
                              className="h-full rounded-full bg-[#123C78]"
                            />
                          </div>
                          <p className="mt-1.5 text-xs text-slate-400">
                            {available} beds available
                          </p>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-slate-700">{block.warden}</p>
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={block.status} />
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-center">
                          <ActionButtons block={block} />
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* EMPTY STATE */}
      {paginatedBlocks.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm"
        >
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Building2 size={28} />
          </div>
          <h3 className="font-semibold text-slate-700">No hostel blocks found</h3>
          <p className="mt-1 text-sm text-slate-400">
            Try changing your search or filter options.
          </p>
          <button onClick={resetFilters} className="mt-4 text-sm font-semibold text-[#123C78] hover:underline">
            Clear filters
          </button>
        </motion.div>
      )}

      {/* PAGINATION */}
      <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm sm:flex-row sm:items-center sm:px-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 sm:text-sm">
          <span>Rows per page:</span>
          <select
            value={pageSize}
            onChange={e => {
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 outline-none focus:border-blue-500"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
          <span>
            Showing {filteredBlocks.length === 0 ? 0 : (safePage - 1) * pageSize + 1}
            {" - "}
            {Math.min(safePage * pageSize, filteredBlocks.length)} of {filteredBlocks.length}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <button
            disabled={safePage === 1}
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            aria-label="Previous page"
            className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={17} />
          </button>
          <span className="text-sm font-medium text-slate-600">
            Page {safePage} of {totalPages}
          </span>
          <button
            disabled={safePage >= totalPages}
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            aria-label="Next page"
            className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      {/* ADD / EDIT MODAL */}
      <AnimatePresence>
        {(modal === "add" || modal === "edit") && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/55 p-3 backdrop-blur-sm sm:p-5"
            onMouseDown={e => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <ModalHeader
                title={modal === "add" ? "Add Hostel Block" : "Edit Hostel Block"}
                description="Enter the hostel block and capacity information."
                onClose={closeModal}
                reduceMotion={reduceMotion}
              />

              <form onSubmit={handleSave} className="max-h-[78vh] overflow-y-auto p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">Block Name *</label>
                    <input
                      required
                      value={form.blockName}
                      onChange={e => updateForm("blockName", e.target.value)}
                      placeholder="Example: Block A"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">Block Code *</label>
                    <input
                      required
                      value={form.blockCode}
                      onChange={e => updateForm("blockCode", e.target.value)}
                      placeholder="Example: BA-01"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">Hostel Type *</label>
                    <select
                      value={form.hostelType}
                      onChange={e => updateForm("hostelType", e.target.value)}
                      className={inputClass}
                    >
                      <option value="Boys">Boys Hostel</option>
                      <option value="Girls">Girls Hostel</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">Number of Floors *</label>
                    <input
                      required type="number" min="1" step="1"
                      value={form.floors}
                      onChange={e => updateForm("floors", e.target.value)}
                      placeholder="Enter floors"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">Total Rooms *</label>
                    <input
                      required type="number" min="1" step="1"
                      value={form.totalRooms}
                      onChange={e => updateForm("totalRooms", e.target.value)}
                      placeholder="Enter total rooms"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">Total Beds *</label>
                    <input
                      required type="number" min="1" step="1"
                      value={form.totalBeds}
                      onChange={e => updateForm("totalBeds", e.target.value)}
                      placeholder="Enter total beds"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">Occupied Beds *</label>
                    <input
                      required type="number" min="0" step="1"
                      value={form.occupiedBeds}
                      onChange={e => updateForm("occupiedBeds", e.target.value)}
                      placeholder="Enter occupied beds"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">Warden Name</label>
                    <input
                      value={form.warden}
                      onChange={e => updateForm("warden", e.target.value)}
                      placeholder="Enter warden name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">Campus / Location *</label>
                    <input
                      required
                      value={form.location}
                      onChange={e => updateForm("location", e.target.value)}
                      placeholder="Enter location"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-700">Status</label>
                    <select
                      value={form.status}
                      onChange={e => updateForm("status", e.target.value)}
                      className={inputClass}
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                {formError && (
                  <p className="mt-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {formError}
                  </p>
                )}

                <div className="mt-6 flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <motion.button
                    whileHover={reduceMotion ? {} : { y: -2 }}
                    whileTap={reduceMotion ? {} : { scale: 0.97 }}
                    type="submit"
                    className="rounded-xl bg-[#123C78] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#0d2f61] hover:shadow-lg"
                  >
                    {modal === "add" ? "Add Block" : "Save Changes"}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* VIEW DETAILS MODAL */}
      <AnimatePresence>
        {modal === "view" && selectedBlock && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/55 p-3 backdrop-blur-sm sm:p-5"
            onMouseDown={e => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <ModalHeader
                title="Block Details"
                description="Complete hostel block information"
                onClose={closeModal}
                reduceMotion={reduceMotion}
              />

              <div className="p-5 sm:p-6">
                <div className="mb-5 flex items-center gap-3 rounded-2xl bg-blue-50 p-4">
                  <div className="rounded-xl bg-white p-3 text-[#123C78] shadow-sm">
                    <Building2 size={25} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-800">{selectedBlock.blockName}</h3>
                    <p className="text-sm text-slate-500">{selectedBlock.blockCode}</p>
                  </div>
                  <div className="ml-auto">
                    <StatusBadge status={selectedBlock.status} />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <DetailItem label="Hostel Type" value={selectedBlock.hostelType} />
                  <DetailItem label="Floors" value={selectedBlock.floors} />
                  <DetailItem label="Total Rooms" value={selectedBlock.totalRooms} />
                  <DetailItem label="Total Beds" value={selectedBlock.totalBeds} />
                  <DetailItem label="Occupied Beds" value={selectedBlock.occupiedBeds} />
                  <DetailItem label="Available Beds" value={selectedBlock.totalBeds - selectedBlock.occupiedBeds} />
                  <DetailItem label="Warden" value={selectedBlock.warden} />
                  <DetailItem label="Location" value={selectedBlock.location} />
                </div>

                <button
                  onClick={closeModal}
                  className="mt-6 w-full rounded-xl bg-[#123C78] py-3 text-sm font-semibold text-white transition hover:bg-[#0d2f61]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DELETE CONFIRMATION */}
      <AnimatePresence>
        {modal === "delete" && selectedBlock && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-sm"
            onMouseDown={e => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-7"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <Trash2 size={25} />
              </div>

              <h2 className="text-center text-lg font-bold text-slate-800">
                Delete Hostel Block?
              </h2>

              <p className="mt-2 text-center text-sm leading-6 text-slate-500">
                Are you sure you want to delete{" "}
                <strong className="text-slate-700">{selectedBlock.blockName}</strong>?
                This action cannot be undone in this demo.
              </p>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
                <button
                  onClick={closeModal}
                  className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>
                <motion.button
                  whileTap={reduceMotion ? {} : { scale: 0.97 }}
                  onClick={handleDelete}
                  className="flex-1 rounded-xl bg-red-600 py-3 text-sm font-semibold text-white transition hover:bg-red-700 hover:shadow-lg"
                >
                  Delete Block
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .hostel-blocks-page {
          width: 100%;
          min-width: 0;
        }

        @media (max-width: 640px) {
          .hostel-blocks-page {
            padding: 12px;
          }
        }

        @media (min-width: 641px) and (max-width: 1023px) {
          .hostel-blocks-page {
            padding: 20px;
          }
        }

        @media (min-width: 1024px) {
          .hostel-blocks-page {
            padding: 28px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hostel-blocks-page *,
          .hostel-blocks-page *::before,
          .hostel-blocks-page *::after {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </motion.div>
  );
}

export default HostelBlocks;