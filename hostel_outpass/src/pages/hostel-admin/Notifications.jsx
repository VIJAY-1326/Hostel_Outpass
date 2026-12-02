
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  BellRing,
  CheckCheck,
  Check,
  Search,
  Trash2,
  X,
  Clock,
  Info,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  CalendarDays,
  FileText,
  ShieldCheck,
  ChevronRight,
  Filter,
  Inbox,
  ExternalLink,
  MailOpen,
  Mail,
  ArrowRight,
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

const categories = [
  "All",
  "Outpass",
  "Student",
  "Gate",
  "System",
  "General",
];

function formatDate(dateValue) {
  if (!dateValue) return "Date unavailable";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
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

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
  });
}

function getNotificationStyle(type) {
  const styles = {
    success: {
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
      label: "Success",
    },
    warning: {
      icon: AlertTriangle,
      color: "bg-amber-50 text-amber-600",
      label: "Warning",
    },
    error: {
      icon: XCircle,
      color: "bg-red-50 text-red-600",
      label: "Important",
    },
    info: {
      icon: Info,
      color: "bg-blue-50 text-blue-600",
      label: "Information",
    },
  };

  return styles[type] || styles.info;
}

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            {value}
          </h3>
          <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
        </div>
        <div className={`rounded-xl p-3 transition group-hover:scale-110 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function ConfirmModal({ title, message, onCancel, onConfirm, danger = false }) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div
          className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${
            danger ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-600"
          }`}
        >
          {danger ? <Trash2 size={22} /> : <AlertTriangle size={22} />}
        </div>

        <h2 className="mt-4 text-center text-lg font-bold text-slate-900">
          {title}
        </h2>

        <p className="mt-2 text-center text-sm leading-relaxed text-slate-500">
          {message}
        </p>

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row">
          <button
            onClick={onCancel}
            className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition ${
              danger
                ? "bg-red-600 hover:bg-red-700"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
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
  const [activeFilter, setActiveFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);

  const unreadCount = notifications.filter((item) => !item.isRead).length;
  const readCount = notifications.filter((item) => item.isRead).length;

  const stats = {
    total: notifications.length,
    unread: unreadCount,
    read: readCount,
    important: notifications.filter(
      (item) => item.type === "warning" || item.type === "error"
    ).length,
  };

  const filteredNotifications = useMemo(() => {
    const term = search.trim().toLowerCase();

    return notifications.filter((item) => {
      const matchesSearch =
        !term ||
        item.title?.toLowerCase().includes(term) ||
        item.message?.toLowerCase().includes(term) ||
        item.category?.toLowerCase().includes(term);

      const matchesRead =
        activeFilter === "All" ||
        (activeFilter === "Unread" && !item.isRead) ||
        (activeFilter === "Read" && item.isRead);

      const matchesCategory =
        categoryFilter === "All" ||
        item.category?.toLowerCase() === categoryFilter.toLowerCase();

      return matchesSearch && matchesRead && matchesCategory;
    });
  }, [notifications, search, activeFilter, categoryFilter]);

  const openNotification = (notification) => {
    setSelected(notification);

    if (!notification.isRead) {
      markHostelAdminNotificationAsRead(notification.id);
    }
  };

  const handleNavigation = (notification) => {
    if (notification.link) {
      navigate(notification.link);
      setSelected(null);
    }
  };

  const handleDelete = (id) => {
    deleteHostelAdminNotification(id);
    setSelected(null);
    setConfirmAction(null);
  };

  const handleClearRead = () => {
    clearReadHostelAdminNotifications();
    setConfirmAction(null);
    setSelected(null);
  };

  const handleClearAll = () => {
    clearAllHostelAdminNotifications();
    setConfirmAction(null);
    setSelected(null);
  };

  const toggleReadStatus = (notification) => {
    if (notification.isRead) {
      markHostelAdminNotificationAsUnread(notification.id);
    } else {
      markHostelAdminNotificationAsRead(notification.id);
    }

    setSelected(null);
  };

  const clearFilters = () => {
    setSearch("");
    setActiveFilter("All");
    setCategoryFilter("All");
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
                Notifications
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Notifications
              </h1>

              {unreadCount > 0 && (
                <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
                  {unreadCount} Unread
                </span>
              )}
            </div>

            <p className="mt-1 text-sm text-slate-500">
              Stay updated with hostel activities, outpass requests and gate alerts.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              disabled={unreadCount === 0}
              onClick={markAllHostelAdminNotificationsAsRead}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <CheckCheck size={17} />
              Mark All Read
            </button>

            <button
              disabled={notifications.length === 0}
              onClick={() =>
                setConfirmAction({
                  type: "clearAll",
                  title: "Clear All Notifications?",
                  message:
                    "This will permanently clear all notifications from this demo notification store.",
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 size={17} />
              Clear All
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Notifications"
            value={stats.total}
            subtitle="All received notifications"
            icon={Bell}
            color="bg-blue-50 text-blue-600"
          />

          <StatCard
            title="Unread"
            value={stats.unread}
            subtitle="Need your attention"
            icon={BellRing}
            color="bg-orange-50 text-orange-600"
          />

          <StatCard
            title="Read"
            value={stats.read}
            subtitle="Already viewed"
            icon={MailOpen}
            color="bg-emerald-50 text-emerald-600"
          />

          <StatCard
            title="Important Alerts"
            value={stats.important}
            subtitle="Warnings and critical alerts"
            icon={AlertTriangle}
            color="bg-red-50 text-red-600"
          />
        </div>

        {/* Notification Controls */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-blue-600" />
              <h2 className="font-semibold text-slate-800">
                Notification Center
              </h2>
            </div>

            <button
              disabled={readCount === 0}
              onClick={() =>
                setConfirmAction({
                  type: "clearRead",
                  title: "Clear Read Notifications?",
                  message:
                    "All notifications marked as read will be removed.",
                })
              }
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 transition hover:text-red-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 size={14} />
              Clear Read Notifications
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search notifications..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === "All" ? "All Categories" : category}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {["All", "Unread", "Read"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                    activeFilter === filter
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {filter}
                  {filter === "Unread" && unreadCount > 0
                    ? ` (${unreadCount})`
                    : ""}
                </button>
              ))}
            </div>

            <button
              onClick={clearFilters}
              className="text-xs font-semibold text-blue-600 transition hover:text-blue-800"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Notification List */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-slate-900">
                Recent Notifications
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {filteredNotifications.length} notifications displayed
              </p>
            </div>

            <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              {activeFilter}
            </span>
          </div>

          {filteredNotifications.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {filteredNotifications.map((notification) => {
                const style = getNotificationStyle(notification.type);
                const Icon = style.icon;

                return (
                  <div
                    key={notification.id}
                    className={`group flex gap-3 p-4 transition hover:bg-slate-50 sm:gap-4 sm:px-5 ${
                      !notification.isRead ? "bg-blue-50/30" : "bg-white"
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.color}`}
                    >
                      <Icon size={21} />
                    </div>

                    <button
                      onClick={() => openNotification(notification)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          className={`text-sm ${
                            notification.isRead
                              ? "font-semibold text-slate-700"
                              : "font-bold text-slate-900"
                          }`}
                        >
                          {notification.title}
                        </h3>

                        {!notification.isRead && (
                          <span className="h-2 w-2 rounded-full bg-blue-600" />
                        )}

                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold capitalize text-slate-500">
                          {notification.category || "General"}
                        </span>
                      </div>

                      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-500">
                        {notification.message}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {timeAgo(notification.createdAt)}
                        </span>
                        <span>{style.label}</span>
                        <span>{formatDate(notification.createdAt)}</span>
                      </div>
                    </button>

                    <div className="flex shrink-0 flex-col items-center gap-1 sm:flex-row">
                      <button
                        onClick={() =>
                          notification.isRead
                            ? markHostelAdminNotificationAsUnread(
                                notification.id
                              )
                            : markHostelAdminNotificationAsRead(
                                notification.id
                              )
                        }
                        title={
                          notification.isRead
                            ? "Mark as unread"
                            : "Mark as read"
                        }
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                      >
                        {notification.isRead ? (
                          <Mail size={17} />
                        ) : (
                          <Check size={17} />
                        )}
                      </button>

                      <button
                        onClick={() =>
                          setConfirmAction({
                            type: "delete",
                            id: notification.id,
                            title: "Delete Notification?",
                            message:
                              "This notification will be permanently removed.",
                          })
                        }
                        title="Delete notification"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={17} />
                      </button>

                      {notification.link && (
                        <button
                          onClick={() => handleNavigation(notification)}
                          title="Open related page"
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                        >
                          <ExternalLink size={17} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Inbox size={30} />
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-800">
                {notifications.length === 0
                  ? "No notifications yet"
                  : "No matching notifications"}
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
                {notifications.length === 0
                  ? "New hostel activity, outpass updates and gate alerts will appear here when notifications are generated."
                  : "Try another search term or change your selected filters."}
              </p>

              {notifications.length > 0 && (
                <button
                  onClick={clearFilters}
                  className="mt-4 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Reset Filters
                </button>
              )}
            </div>
          )}
        </div>

        {/* Information */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
          <ShieldCheck
            className="mt-0.5 shrink-0 text-blue-600"
            size={19}
          />
          <div>
            <p className="text-sm font-semibold text-blue-900">
              Notification Center
            </p>
            <p className="mt-1 text-xs leading-relaxed text-blue-700">
              Notifications are managed through the hostel admin notification
              store and browser localStorage. Notifications will remain
              available in this browser until cleared. Cross-device sync and
              backend push notifications are not connected.
            </p>
          </div>
        </div>
      </div>

      {/* Notification Details Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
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
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${style.color}`}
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
                <span className="text-sm text-slate-500">Read Status</span>
                <span
                  className={`text-xs font-bold ${
                    selected.isRead ? "text-emerald-600" : "text-blue-600"
                  }`}
                >
                  {selected.isRead ? "Read" : "Unread"}
                </span>
              </div>

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:flex-wrap sm:justify-end">
                <button
                  onClick={() => {
                    toggleReadStatus(selected);
                  }}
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
                    onClick={() => handleNavigation(selected)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Open Related Page
                    <ArrowRight size={16} />
                  </button>
                )}

                <button
                  onClick={() => {
                    setConfirmAction({
                      type: "delete",
                      id: selected.id,
                      title: "Delete Notification?",
                      message:
                        "This notification will be permanently removed.",
                    });
                  }}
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

      {/* Confirmation Modal */}
      {confirmAction && (
        <ConfirmModal
          title={confirmAction.title}
          message={confirmAction.message}
          danger={true}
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
