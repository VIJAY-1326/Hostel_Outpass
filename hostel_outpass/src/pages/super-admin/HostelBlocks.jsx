
import React, { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Building2,
  BedDouble,
  Users,
  CheckCircle2,
  XCircle,
  Pencil,
  Trash2,
  Eye,
  Download,
  ChevronLeft,
  ChevronRight,
  X,
  DoorOpen,
  MapPin,
  Filter,
} from "lucide-react";

const initialBlocks = [
  {
    id: 1,
    blockName: "Block A",
    blockCode: "BA-01",
    hostelType: "Boys",
    floors: 4,
    totalRooms: 40,
    totalBeds: 160,
    occupiedBeds: 142,
    warden: "Ramesh Kumar",
    location: "North Campus",
    status: "Active",
  },
  {
    id: 2,
    blockName: "Block B",
    blockCode: "BB-02",
    hostelType: "Boys",
    floors: 3,
    totalRooms: 30,
    totalBeds: 120,
    occupiedBeds: 105,
    warden: "Suresh Reddy",
    location: "North Campus",
    status: "Active",
  },
  {
    id: 3,
    blockName: "Block C",
    blockCode: "BC-03",
    hostelType: "Girls",
    floors: 4,
    totalRooms: 36,
    totalBeds: 144,
    occupiedBeds: 130,
    warden: "Lakshmi Devi",
    location: "South Campus",
    status: "Active",
  },
  {
    id: 4,
    blockName: "Block D",
    blockCode: "BD-04",
    hostelType: "Girls",
    floors: 2,
    totalRooms: 20,
    totalBeds: 80,
    occupiedBeds: 0,
    warden: "Not Assigned",
    location: "South Campus",
    status: "Inactive",
  },
  {
    id: 5,
    blockName: "Block E",
    blockCode: "BE-05",
    hostelType: "Boys",
    floors: 3,
    totalRooms: 32,
    totalBeds: 128,
    occupiedBeds: 110,
    warden: "Prasad Rao",
    location: "East Campus",
    status: "Active",
  },
];

const emptyForm = {
  blockName: "",
  blockCode: "",
  hostelType: "Boys",
  floors: "",
  totalRooms: "",
  totalBeds: "",
  occupiedBeds: "0",
  warden: "",
  location: "",
  status: "Active",
};

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function HostelBlocks() {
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
  const activeBlocks = blocks.filter((b) => b.status === "Active").length;
  const totalRooms = blocks.reduce((sum, b) => sum + Number(b.totalRooms), 0);
  const totalBeds = blocks.reduce((sum, b) => sum + Number(b.totalBeds), 0);
  const occupiedBeds = blocks.reduce(
    (sum, b) => sum + Number(b.occupiedBeds),
    0
  );

  const filteredBlocks = useMemo(() => {
    return blocks.filter((block) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        block.blockName.toLowerCase().includes(searchText) ||
        block.blockCode.toLowerCase().includes(searchText) ||
        block.warden.toLowerCase().includes(searchText) ||
        block.location.toLowerCase().includes(searchText);

      const matchesType =
        typeFilter === "All" || block.hostelType === typeFilter;

      const matchesStatus =
        statusFilter === "All" || block.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [blocks, search, typeFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredBlocks.length / pageSize));

  const paginatedBlocks = filteredBlocks.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const updateForm = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const openAddModal = () => {
    setForm(emptyForm);
    setSelectedBlock(null);
    setFormError("");
    setModal("add");
  };

  const openEditModal = (block) => {
    setSelectedBlock(block);
    setForm({
      ...block,
      floors: String(block.floors),
      totalRooms: String(block.totalRooms),
      totalBeds: String(block.totalBeds),
      occupiedBeds: String(block.occupiedBeds),
    });
    setFormError("");
    setModal("edit");
  };

  const handleSave = (e) => {
    e.preventDefault();

    const totalRoomsValue = Number(form.totalRooms);
    const totalBedsValue = Number(form.totalBeds);
    const occupiedBedsValue = Number(form.occupiedBeds);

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
      !Number.isInteger(Number(form.floors)) ||
      !Number.isInteger(totalRoomsValue) ||
      !Number.isInteger(totalBedsValue) ||
      !Number.isInteger(occupiedBedsValue) ||
      Number(form.floors) < 1 ||
      totalRoomsValue < 1 ||
      totalBedsValue < 1 ||
      occupiedBedsValue < 0
    ) {
      setFormError("Enter valid positive whole numbers for room and bed details.");
      return;
    }

    if (occupiedBedsValue > totalBedsValue) {
      setFormError("Occupied beds cannot exceed total beds.");
      return;
    }

    const duplicateCode = blocks.some(
      (b) =>
        b.blockCode.toLowerCase() === form.blockCode.trim().toLowerCase() &&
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
      floors: Number(form.floors),
      totalRooms: totalRoomsValue,
      totalBeds: totalBedsValue,
      occupiedBeds: occupiedBedsValue,
    };

    if (modal === "edit" && selectedBlock) {
      setBlocks((prev) =>
        prev.map((b) =>
          b.id === selectedBlock.id ? { ...blockData, id: b.id } : b
        )
      );
    } else {
      setBlocks((prev) => [
        ...prev,
        { ...blockData, id: Date.now() },
      ]);
    }

    setModal("");
    setForm(emptyForm);
    setSelectedBlock(null);
    setFormError("");
  };

  const handleDelete = () => {
    if (!selectedBlock) return;

    setBlocks((prev) =>
      prev.filter((b) => b.id !== selectedBlock.id)
    );

    setSelectedBlock(null);
    setModal("");
  };

  const exportCSV = () => {
    const headers = [
      "Block Name",
      "Block Code",
      "Hostel Type",
      "Floors",
      "Total Rooms",
      "Total Beds",
      "Occupied Beds",
      "Available Beds",
      "Warden",
      "Location",
      "Status",
    ];

    const rows = filteredBlocks.map((b) => [
      b.blockName,
      b.blockCode,
      b.hostelType,
      b.floors,
      b.totalRooms,
      b.totalBeds,
      b.occupiedBeds,
      b.totalBeds - b.occupiedBeds,
      b.warden,
      b.location,
      b.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "hostel-blocks.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setSearch("");
    setTypeFilter("All");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const StatCard = ({ title, value, subtitle, icon: Icon }) => (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            {value}
          </h3>
          <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
        </div>
        <div className="rounded-xl bg-blue-50 p-3 text-[#123C78]">
          <Icon size={21} />
        </div>
      </div>
    </div>
  );

  const closeModal = () => {
    setModal("");
    setSelectedBlock(null);
    setFormError("");
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Building2 size={16} />
            <span>Super Admin</span>
            <span>/</span>
            <span>Hostel Blocks</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-slate-800">
            Hostel Block Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage hostel blocks, rooms, capacity and occupancy details.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#123C78] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0d2f61]"
        >
          <Plus size={18} />
          Add Hostel Block
        </button>
      </div>

      {/* Demo Notice */}
      <div className="mb-6 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        Demo data is displayed on this page. Changes are temporary and are not
        saved to a backend.
      </div>

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Blocks"
          value={totalBlocks}
          subtitle="Registered hostel blocks"
          icon={Building2}
        />
        <StatCard
          title="Active Blocks"
          value={activeBlocks}
          subtitle="Currently operational"
          icon={CheckCircle2}
        />
        <StatCard
          title="Total Rooms"
          value={totalRooms}
          subtitle="Rooms across all blocks"
          icon={DoorOpen}
        />
        <StatCard
          title="Total Bed Capacity"
          value={totalBeds}
          subtitle={`${occupiedBeds} beds currently occupied`}
          icon={BedDouble}
        />
      </div>

      {/* Occupancy Overview */}
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              Overall Hostel Occupancy
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Occupied beds compared with total available capacity
            </p>
          </div>

          <span className="text-lg font-bold text-[#123C78]">
            {totalBeds
              ? `${Math.round((occupiedBeds / totalBeds) * 100)}%`
              : "0%"}
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-[#123C78] transition-all"
            style={{
              width: `${
                totalBeds
                  ? Math.min((occupiedBeds / totalBeds) * 100, 100)
                  : 0
              }%`,
            }}
          />
        </div>

        <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-slate-500">
          <span>Occupied: {occupiedBeds} beds</span>
          <span>Available: {Math.max(totalBeds - occupiedBeds, 0)} beds</span>
          <span>Total: {totalBeds} beds</span>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-5 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search block name, code, warden or location..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <select
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setCurrentPage(1);
              }}
              className={inputClass}
            >
              <option value="All">All Hostel Types</option>
              <option value="Boys">Boys Hostel</option>
              <option value="Girls">Girls Hostel</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className={inputClass}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <button
              onClick={resetFilters}
              className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              <Filter size={16} />
              Reset
            </button>

            <button
              onClick={exportCSV}
              className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              <Download size={16} />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Blocks Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              Hostel Blocks Directory
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              View and manage all registered hostel blocks.
            </p>
          </div>
          <span className="text-sm text-slate-500">
            {filteredBlocks.length} records found
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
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
              {paginatedBlocks.map((block) => {
                const availableBeds =
                  block.totalBeds - block.occupiedBeds;

                const occupancy = block.totalBeds
                  ? (block.occupiedBeds / block.totalBeds) * 100
                  : 0;

                return (
                  <tr
                    key={block.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-blue-50 p-2.5 text-[#123C78]">
                          <Building2 size={20} />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">
                            {block.blockName}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {block.blockCode}
                          </p>
                          <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                            <MapPin size={12} />
                            {block.location}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          block.hostelType === "Boys"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-pink-50 text-pink-700"
                        }`}
                      >
                        {block.hostelType}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-700">
                        {block.totalRooms} Rooms
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {block.floors} Floors
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <div className="w-40">
                        <div className="mb-1 flex justify-between text-xs">
                          <span className="font-medium text-slate-700">
                            {block.occupiedBeds}/{block.totalBeds}
                          </span>
                          <span className="text-slate-500">
                            {Math.round(occupancy)}%
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-[#123C78]"
                            style={{ width: `${Math.min(occupancy, 100)}%` }}
                          />
                        </div>
                        <p className="mt-1 text-xs text-slate-400">
                          {availableBeds} beds available
                        </p>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-700">
                        {block.warden}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                          block.status === "Active"
                            ? "bg-green-50 text-green-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {block.status === "Active" ? (
                          <CheckCircle2 size={13} />
                        ) : (
                          <XCircle size={13} />
                        )}
                        {block.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedBlock(block);
                            setModal("view");
                          }}
                          title="View Details"
                          className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-700"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() => openEditModal(block)}
                          title="Edit Block"
                          className="rounded-lg p-2 text-slate-500 hover:bg-amber-50 hover:text-amber-700"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => {
                            setSelectedBlock(block);
                            setModal("delete");
                          }}
                          title="Delete Block"
                          className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {paginatedBlocks.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-12 text-center">
                    <Building2
                      size={32}
                      className="mx-auto mb-3 text-slate-300"
                    />
                    <p className="font-medium text-slate-600">
                      No hostel blocks found
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Try changing your search or filter options.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>Rows per page:</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="rounded-md border border-slate-200 px-2 py-1 outline-none"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
            <span>
              Showing{" "}
              {filteredBlocks.length === 0
                ? 0
                : (currentPage - 1) * pageSize + 1}
              {" - "}
              {Math.min(currentPage * pageSize, filteredBlocks.length)} of{" "}
              {filteredBlocks.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="px-2 text-sm text-slate-600">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {(modal === "add" || modal === "edit") && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  {modal === "add" ? "Add Hostel Block" : "Edit Hostel Block"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Enter the hostel block and capacity information.
                </p>
              </div>
              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Block Name *
                  </label>
                  <input
                    value={form.blockName}
                    onChange={(e) => updateForm("blockName", e.target.value)}
                    placeholder="Example: Block A"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Block Code *
                  </label>
                  <input
                    value={form.blockCode}
                    onChange={(e) => updateForm("blockCode", e.target.value)}
                    placeholder="Example: BA-01"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Hostel Type *
                  </label>
                  <select
                    value={form.hostelType}
                    onChange={(e) => updateForm("hostelType", e.target.value)}
                    className={inputClass}
                  >
                    <option value="Boys">Boys Hostel</option>
                    <option value="Girls">Girls Hostel</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Number of Floors *
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={form.floors}
                    onChange={(e) => updateForm("floors", e.target.value)}
                    placeholder="Enter floors"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Total Rooms *
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={form.totalRooms}
                    onChange={(e) => updateForm("totalRooms", e.target.value)}
                    placeholder="Enter total rooms"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Total Beds *
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={form.totalBeds}
                    onChange={(e) => updateForm("totalBeds", e.target.value)}
                    placeholder="Enter total beds"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Occupied Beds *
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.occupiedBeds}
                    onChange={(e) =>
                      updateForm("occupiedBeds", e.target.value)
                    }
                    placeholder="Enter occupied beds"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Warden Name
                  </label>
                  <input
                    value={form.warden}
                    onChange={(e) => updateForm("warden", e.target.value)}
                    placeholder="Enter warden name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Campus / Location *
                  </label>
                  <input
                    value={form.location}
                    onChange={(e) => updateForm("location", e.target.value)}
                    placeholder="Enter location"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => updateForm("status", e.target.value)}
                    className={inputClass}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {formError && (
                <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {formError}
                </p>
              )}

              <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#123C78] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0d2f61]"
                >
                  {modal === "add" ? "Add Block" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {modal === "view" && selectedBlock && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Block Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Complete hostel block information
                </p>
              </div>
              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-5 flex items-center gap-3 rounded-xl bg-blue-50 p-4">
                <div className="rounded-lg bg-white p-3 text-[#123C78]">
                  <Building2 size={25} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">
                    {selectedBlock.blockName}
                  </h3>
                  <p className="text-sm text-slate-500">
                    {selectedBlock.blockCode}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  ["Hostel Type", selectedBlock.hostelType],
                  ["Status", selectedBlock.status],
                  ["Floors", selectedBlock.floors],
                  ["Total Rooms", selectedBlock.totalRooms],
                  ["Total Beds", selectedBlock.totalBeds],
                  ["Occupied Beds", selectedBlock.occupiedBeds],
                  [
                    "Available Beds",
                    selectedBlock.totalBeds - selectedBlock.occupiedBeds,
                  ],
                  ["Warden", selectedBlock.warden],
                  ["Location", selectedBlock.location],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-lg border border-slate-100 p-3"
                  >
                    <p className="text-xs text-slate-400">{label}</p>
                    <p className="mt-1 break-words text-sm font-semibold text-slate-700">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <button
                onClick={closeModal}
                className="mt-6 w-full rounded-lg bg-[#123C78] py-2.5 text-sm font-semibold text-white hover:bg-[#0d2f61]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {modal === "delete" && selectedBlock && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={23} />
            </div>

            <h2 className="text-center text-lg font-bold text-slate-800">
              Delete Hostel Block?
            </h2>

            <p className="mt-2 text-center text-sm text-slate-500">
              Are you sure you want to delete{" "}
              <strong>{selectedBlock.blockName}</strong>? This action cannot be
              undone in this demo.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={closeModal}
                className="flex-1 rounded-lg border border-slate-200 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="flex-1 rounded-lg bg-red-600 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete Block
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
