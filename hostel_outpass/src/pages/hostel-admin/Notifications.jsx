
import { useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Bell,
  CheckCheck,
  Check,
  Trash2,
  Search,
  Filter,
  Clock,
  CalendarDays,
  FileCheck,
  XCircle,
  AlertTriangle,
  Info,
  Megaphone,
  ChevronRight,
  Inbox,
  RotateCcw,
  BellRing,
  Mail,
  MailOpen,
  ArrowRight,
  ExternalLink,
  X,
} from "lucide-react";

import {
  useHostelAdminNotifications,
  markHostelAdminNotificationAsRead,
  markHostelAdminNotificationAsUnread,
  markAllHostelAdminNotificationsAsRead,
  deleteHostelAdminNotification,
  clearAllHostelAdminNotifications,
  clearReadHostelAdminNotifications,
} from "../../data/hostelAdminNotificationStore";

const filters = [
  { label: "All", value: "all" },
  { label: "Unread", value: "unread" },
  { label: "Read", value: "read" },
];

const categories = [
  "All Categories",
  "Outpass",
  "Student",
  "Gate",
  "System",
  "General",
];

function getNotificationStyle(type) {
  const styles = {
    success: {
      icon: FileCheck,
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
      badge: "bg-green-50 text-green-700 border-green-100",
      label: "Success",
    },
    info: {
      icon: Info,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      badge: "bg-blue-50 text-blue-700 border-blue-100",
      label: "Information",
    },
    warning: {
      icon: AlertTriangle,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
      badge: "bg-amber-50 text-amber-700 border-amber-100",
      label: "Warning",
    },
    error: {
      icon: XCircle,
      iconBg: "bg-red-50",
      iconColor: "text-red-600",
      badge: "bg-red-50 text-red-700 border-red-100",
      label: "Action Required",
    },
    announcement: {
      icon: Megaphone,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
      badge: "bg-purple-50 text-purple-700 border-purple-100",
      label: "Announcement",
    },
  };

  return styles[type] || styles.info;
}

function formatDate(dateValue) {
  if (!dateValue) return "Date unavailable";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(dateValue) {
  if (!dateValue) return "--";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "--";

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function timeAgo(dateValue) {
  if (!dateValue) return "Recently";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "Recently";

  const diff = Math.max(0, Date.now() - date.getTime());
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  if (hours < 24) return `${hours} hr ago`;
  if (days < 7) return `${days} days ago`;

  return formatDate(dateValue);
}

function SummaryCard({ title, value, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            {value}
          </h3>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
        >
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function ConfirmModal({
  title,
  message,
  onCancel,
  onConfirm,
}) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
          <Trash2 size={22} />
        </div>

        <h2 className="mt-4 text-center text-lg font-bold text-slate-900">
          {title}
        </h2>

        <p className="mt-2 text-center text-sm leading-relaxed text-slate-500">
          {message}
        </p>

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Notifications() {
  const navigate = useNavigate();
  const notifications = useHostelAdminNotifications();

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] =
    useState("All Categories");
  const [selected, setSelected] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);

  const totalCount = notifications.length;

  const unreadCount = notifications.filter(
    (item) => !item.isRead
  ).length;

  const readCount = notifications.filter(
    (item) => item.isRead
  ).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        item.title?.toLowerCase().includes(query) ||
        item.message?.toLowerCase().includes(query) ||
        item.category?.toLowerCase().includes(query);

      const matchesReadStatus =
        activeFilter === "all" ||
        (activeFilter === "unread" && !item.isRead) ||
        (activeFilter === "read" && item.isRead);

      const matchesCategory =
        categoryFilter === "All Categories" ||
        item.category?.toLowerCase() ===
          categoryFilter.toLowerCase();

      return (
        matchesSearch &&
        matchesReadStatus &&
        matchesCategory
      );
    });
  }, [
    notifications,
    search,
    activeFilter,
    categoryFilter,
  ]);

  const markAsRead = (id) => {
    markHostelAdminNotificationAsRead(id);
  };

  const markAsUnread = (id) => {
    markHostelAdminNotificationAsUnread(id);
  };

  const markAllAsRead = () => {
    markAllHostelAdminNotificationsAsRead();
  };

  const openNotification = (notification) => {
    if (!notification.isRead) {
      markAsRead(notification.id);
    }

    setSelected({
      ...notification,
      isRead: true,
    });
  };

  const handleNavigation = (notification) => {
    if (!notification.link) return;

    markAsRead(notification.id);
    setSelected(null);
    navigate(notification.link);
  };

  const handleDelete = (id) => {
    deleteHostelAdminNotification(id);

    if (selected?.id === id) {
      setSelected(null);
    }

    setConfirmAction(null);
  };

  const handleClearRead = () => {
    clearReadHostelAdminNotifications();
    setSelected(null);
    setConfirmAction(null);
  };

  const handleClearAll = () => {
    clearAllHostelAdminNotifications();
    setSelected(null);
    setConfirmAction(null);
  };

  const toggleReadStatus = (notification) => {
    if (notification.isRead) {
      markAsUnread(notification.id);
      setSelected({ ...notification, isRead: false });
    } else {
      markAsRead(notification.id);
      setSelected({ ...notification, isRead: true });
    }
  };

  const handleToggleFromList = (notification) => {
    if (notification.isRead) {
      markAsUnread(notification.id);
    } else {
      markAsRead(notification.id);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setActiveFilter("all");
    setCategoryFilter("All Categories");
  };

  return (
    <div className="min-h-screen space-y-6 bg-[#F5F7FB] p-5">

      {/* HEADER */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
            <Link
              to="/hostel-admin/dashboard"
              className="hover:text-[#123C78]"
            >
              Hostel Admin Portal
            </Link>

            <ChevronRight size={13} />

            <span className="font-medium text-[#123C78]">
              Notifications
            </span>
          </div>

          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Notifications
            </h1>

            {unreadCount > 0 && (
              <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
                {unreadCount} New
              </span>
            )}
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Stay updated about hostel activities, outpass requests and gate alerts.
          </p>
        </div>

        <button
          type="button"
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckCheck size={17} />
          Mark All as Read
        </button>
      </section>

      {/* SUMMARY */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          title="Total Notifications"
          value={totalCount}
          icon={Bell}
          color="bg-blue-50 text-blue-700"
        />

        <SummaryCard
          title="Unread Notifications"
          value={unreadCount}
          icon={BellRing}
          color="bg-orange-50 text-orange-600"
        />

        <SummaryCard
          title="Read Notifications"
          value={readCount}
          icon={CheckCheck}
          color="bg-green-50 text-green-700"
        />
      </section>

      {/* FILTERS AND NOTIFICATION LIST */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* FILTER HEADER */}
        <div className="space-y-4 border-b border-slate-100 p-4 sm:p-5">

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                All Notifications
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                {filteredNotifications.length} notifications found
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  setConfirmAction({
                    type: "clearRead",
                    title: "Clear Read Notifications?",
                    message:
                      "All notifications marked as read will be removed.",
                  })
                }
                disabled={readCount === 0}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 size={14} />
                Clear Read
              </button>

              <button
                type="button"
                onClick={() =>
                  setConfirmAction({
                    type: "clearAll",
                    title: "Clear All Notifications?",
                    message:
                      "This will permanently remove all notifications.",
                  })
                }
                disabled={totalCount === 0}
                className="inline-flex items-center gap-2 rounded-lg border border-red-100 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 size={14} />
                Clear All
              </button>

              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <RotateCcw size={14} />
                Reset Filters
              </button>
            </div>
          </div>

          {/* FILTER TABS */}
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((filter) => {
              const active = activeFilter === filter.value;

              const count =
                filter.value === "all"
                  ? totalCount
                  : filter.value === "unread"
                    ? unreadCount
                    : readCount;

              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#123C78] text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {filter.label}

                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-white text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* SEARCH AND CATEGORY */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search notifications..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#123C78] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-600 outline-none focus:border-[#123C78]"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* NOTIFICATION LIST */}
        <div className="divide-y divide-slate-100">

          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((item) => {
              const style = getNotificationStyle(item.type);
              const Icon = style.icon;

              return (
                <div
                  key={item.id}
                  className={`group flex gap-3 p-4 transition hover:bg-slate-50 sm:gap-4 sm:p-5 ${
                    !item.isRead ? "bg-blue-50/40" : "bg-white"
                  }`}
                >
                  {/* ICON */}
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.iconBg} ${style.iconColor}`}
                  >
                    <Icon size={21} />
                  </div>

                  {/* CONTENT */}
                  <div className="min-w-0 flex-1">

                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={`text-sm text-slate-800 ${
                          !item.isRead
                            ? "font-bold"
                            : "font-semibold"
                        }`}
                      >
                        {item.title}
                      </h3>

                      {!item.isRead && (
                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                      )}

                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${style.badge}`}
                      >
                        {style.label}
                      </span>
                    </div>

                    <p className="mt-2 text-xs leading-6 text-slate-500 sm:text-sm">
                      {item.message}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays size={13} />
                        {formatDate(item.createdAt)}
                      </span>

                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={13} />
                        {formatTime(item.createdAt)}
                      </span>

                      <span className="rounded-md bg-slate-100 px-2 py-1">
                        {item.category || "General"}
                      </span>
                    </div>

                    {/* ACTIONS */}
                    <div className="mt-4 flex flex-wrap items-center gap-2">

                      {item.link && (
                        <button
                          type="button"
                          onClick={() => handleNavigation(item)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-[#123C78] transition hover:bg-blue-100"
                        >
                          View Details
                          <ChevronRight size={14} />
                        </button>
                      )}

                      {item.isRead ? (
                        <button
                          type="button"
                          onClick={() => markAsUnread(item.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-100"
                        >
                          <Bell size={13} />
                          Mark Unread
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => markAsRead(item.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-100"
                        >
                          <Check size={13} />
                          Mark Read
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          setConfirmAction({
                            type: "delete",
                            id: item.id,
                            title: "Delete Notification?",
                            message:
                              "This notification will be permanently removed.",
                          })
                        }
                        aria-label={`Delete ${item.title}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-3 py-2 text-xs font-semibold text-red-500 transition hover:border-red-100 hover:bg-red-50"
                      >
                        <Trash2 size={13} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Inbox size={30} />
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-800">
                {notifications.length === 0
                  ? "No notifications yet"
                  : "No Notifications Found"}
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-400">
                {notifications.length === 0
                  ? "New hostel activities, outpass updates and gate alerts will appear here."
                  : "There are no notifications matching your current search or filter."}
              </p>

              {notifications.length > 0 && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 rounded-xl bg-[#123C78] px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-900"
                >
                  Clear Filters
                </button>
              )}
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400 sm:flex-row">
          <span>
            Showing {filteredNotifications.length} of {totalCount} notifications
          </span>

          <span>Hostel Admin Notification Center</span>
        </div>
      </section>

      {/* NOTIFICATION DETAILS MODAL */}
      {selected && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setSelected(null);
            }
          }}
        >
          <div className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">

            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div className="flex items-center gap-2">
                <BellRing size={19} className="text-blue-600" />

                <h2 className="font-bold text-slate-900">
                  Notification Details
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                {(() => {
                  const style = getNotificationStyle(selected.type);
                  const Icon = style.icon;

                  return (
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${style.iconBg} ${style.iconColor}`}
                    >
                      <Icon size={23} />
                    </div>
                  );
                })()}

                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-bold text-slate-900">
                    {selected.title}
                  </h3>

                  <p className="mt-1 text-xs capitalize text-slate-400">
                    {selected.category || "General"} ·{" "}
                    {formatDate(selected.createdAt)}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                  {selected.message}
                </p>
              </div>

              {selected.metadata &&
                Object.keys(selected.metadata).length > 0 && (
                  <div>
                    <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Additional Information
                    </h4>

                    <div className="space-y-2 rounded-xl border border-slate-100 p-3">
                      {Object.entries(selected.metadata).map(
                        ([key, value]) => (
                          <div
                            key={key}
                            className="flex flex-wrap justify-between gap-2 text-sm"
                          >
                            <span className="capitalize text-slate-400">
                              {key.replace(/([A-Z])/g, " $1")}
                            </span>

                            <span className="break-all font-semibold text-slate-700">
                              {String(value)}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}

              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                <span className="text-sm text-slate-500">
                  Read Status
                </span>

                <span
                  className={`text-xs font-bold ${
                    selected.isRead
                      ? "text-emerald-600"
                      : "text-blue-600"
                  }`}
                >
                  {selected.isRead ? "Read" : "Unread"}
                </span>
              </div>

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:flex-wrap sm:justify-end">

                <button
                  type="button"
                  onClick={() => toggleReadStatus(selected)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  {selected.isRead ? (
                    <>
                      <Mail size={16} />
                      Mark Unread
                    </>
                  ) : (
                    <>
                      <Check size={16} />
                      Mark Read
                    </>
                  )}
                </button>

                {selected.link && (
                  <button
                    type="button"
                    onClick={() => handleNavigation(selected)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900"
                  >
                    Open Related Page
                    <ArrowRight size={16} />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    setConfirmAction({
                      type: "delete",
                      id: selected.id,
                      title: "Delete Notification?",
                      message:
                        "This notification will be permanently removed.",
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRMATION MODAL */}
      {confirmAction && (
        <ConfirmModal
          title={confirmAction.title}
          message={confirmAction.message}
          onCancel={() => setConfirmAction(null)}
          onConfirm={() => {
            if (confirmAction.type === "delete") {
              handleDelete(confirmAction.id);
            } else if (confirmAction.type === "clearRead") {
              handleClearRead();
            } else if (confirmAction.type === "clearAll") {
              handleClearAll();
            }
          }}
        />
      )}
    </div>
  );
}
