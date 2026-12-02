
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Bell,
  CheckCheck,
  Check,
  Trash2,
  Search,
  Filter,
  Clock,
  AlertTriangle,
  Info,
  CheckCircle2,
  X,
  Inbox,
  ArrowUpRight,
  MailOpen,
  Mail,
  RefreshCw,
} from "lucide-react";

import {
  useCaretakerNotifications,
  markCaretakerNotificationAsRead,
  markCaretakerNotificationAsUnread,
  markAllCaretakerNotificationsAsRead,
  deleteCaretakerNotification,
  clearAllCaretakerNotifications,
  clearReadCaretakerNotifications,
} from "../../data/caretakerNotificationStore";

const filters = [
  { label: "All", value: "all" },
  { label: "Unread", value: "unread" },
  { label: "Outpass", value: "outpass" },
  { label: "OTP", value: "otp" },
  { label: "Gate", value: "gate" },
  { label: "General", value: "general" },
];

const typeStyles = {
  info: {
    icon: Info,
    color: "text-blue-600",
    bg: "bg-blue-50",
    label: "Information",
  },
  success: {
    icon: CheckCircle2,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    label: "Success",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-amber-600",
    bg: "bg-amber-50",
    label: "Warning",
  },
  error: {
    icon: AlertTriangle,
    color: "text-red-600",
    bg: "bg-red-50",
    label: "Important",
  },
};

function formatDate(date) {
  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Unknown date";

  return parsed.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function timeAgo(date) {
  const difference = Math.max(0, Date.now() - new Date(date).getTime());
  const minutes = Math.floor(difference / 60000);

  if (!Number.isFinite(minutes)) return "Recently";
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days > 1 ? "s" : ""} ago`;

  return formatDate(date);
}

function StatCard({ title, value, icon: Icon, color, bg }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500 sm:text-sm">
            {title}
          </p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            {value}
          </h3>
        </div>

        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${bg} ${color} transition-transform group-hover:scale-110`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function Notifications() {
  const navigate = useNavigate();
  const notifications = useCaretakerNotifications();

  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [showClearModal, setShowClearModal] = useState(false);
  const [clearMode, setClearMode] = useState("all");

  const unreadCount = notifications.filter(
    (item) => !item.isRead
  ).length;

  const readCount = notifications.length - unreadCount;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const matchesSearch =
        item.title?.toLowerCase().includes(search.toLowerCase()) ||
        item.message?.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "unread" && !item.isRead) ||
        item.category === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [notifications, search, activeFilter]);

  const openNotification = (item) => {
    markCaretakerNotificationAsRead(item.id);
    setSelectedNotification(item);
  };

  const handleNavigate = (item) => {
    if (item.link) {
      navigate(item.link);
      setSelectedNotification(null);
    }
  };

  const handleDelete = (id) => {
    deleteCaretakerNotification(id);

    if (selectedNotification?.id === id) {
      setSelectedNotification(null);
    }
  };

  const handleClear = () => {
    if (clearMode === "read") {
      clearReadCaretakerNotifications();
    } else {
      clearAllCaretakerNotifications();
    }

    setSelectedNotification(null);
    setShowClearModal(false);
  };

  return (
    <div className="min-h-screen space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#123C78]">
              <Bell size={21} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#123C78] sm:text-2xl">
                Notifications
              </h1>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Stay updated with hostel activities and important alerts.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={markAllCaretakerNotificationsAsRead}
            disabled={unreadCount === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE6F4] bg-white px-4 py-2.5 text-xs font-semibold text-[#123C78] transition hover:bg-[#EEF4FF] disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
          >
            <CheckCheck size={16} />
            Mark all read
          </button>

          <button
            type="button"
            onClick={() => {
              setClearMode("read");
              setShowClearModal(true);
            }}
            disabled={readCount === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
          >
            <Trash2 size={16} />
            Clear read
          </button>
        </div>
      </div>

      {/* DEMO NOTICE */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
        <Info size={18} className="mt-0.5 shrink-0 text-blue-600" />
        <div>
          <p className="text-sm font-semibold text-blue-900">
            Notification Center
          </p>
          <p className="mt-1 text-xs leading-5 text-blue-800">
            Current notifications are demonstration data saved in this
            browser. Real-time alerts will be connected during backend
            integration.
          </p>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatCard
          title="Total Notifications"
          value={notifications.length}
          icon={Bell}
          color="text-blue-600"
          bg="bg-blue-50"
        />

        <StatCard
          title="Unread Notifications"
          value={unreadCount}
          icon={Mail}
          color="text-amber-600"
          bg="bg-amber-50"
        />

        <StatCard
          title="Read Notifications"
          value={readCount}
          icon={MailOpen}
          color="text-emerald-600"
          bg="bg-emerald-50"
        />
      </div>

      {/* NOTIFICATION CONTENT */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* FILTER HEADER */}
        <div className="border-b border-slate-100 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div>
              <h2 className="font-bold text-slate-800">
                Recent Notifications
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {filteredNotifications.length} notification(s) found
              </p>
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search notifications..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#416FB5] focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* FILTER TABS */}
          <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
            {filters.map((filter) => {
              const active = activeFilter === filter.value;

              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  className={`shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "bg-[#123C78] text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-[#EAF2FF] hover:text-[#123C78]"
                  }`}
                >
                  {filter.label}
                  {filter.value === "unread" && unreadCount > 0 && (
                    <span className={`ml-2 rounded-full px-1.5 py-0.5 text-[10px] ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-amber-100 text-amber-700"
                    }`}>
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* NOTIFICATION LIST */}
        <div className="divide-y divide-slate-100">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((item) => {
              const style = typeStyles[item.type] || typeStyles.info;
              const Icon = style.icon;

              return (
                <div
                  key={item.id}
                  className={`group flex gap-3 p-4 transition-colors hover:bg-slate-50 sm:gap-4 sm:p-5 ${
                    !item.isRead ? "bg-blue-50/30" : "bg-white"
                  }`}
                >
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.bg} ${style.color}`}>
                    <Icon size={20} />
                  </div>

                  <button
                    type="button"
                    onClick={() => openNotification(item)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className={`text-sm ${
                        item.isRead
                          ? "font-semibold text-slate-700"
                          : "font-bold text-slate-900"
                      }`}>
                        {item.title}
                      </h3>

                      {!item.isRead && (
                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                      )}

                      <span className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${style.bg} ${style.color}`}>
                        {style.label}
                      </span>
                    </div>

                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500 sm:text-sm">
                      {item.message}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[10px] text-slate-400 sm:text-xs">
                      <span className="inline-flex items-center gap-1">
                        <Clock size={12} />
                        {timeAgo(item.createdAt)}
                      </span>
                      <span>{formatDate(item.createdAt)}</span>
                    </div>
                  </button>

                  <div className="flex shrink-0 items-start gap-1">
                    <button
                      type="button"
                      title={item.isRead ? "Mark as unread" : "Mark as read"}
                      onClick={() =>
                        item.isRead
                          ? markCaretakerNotificationAsUnread(item.id)
                          : markCaretakerNotificationAsRead(item.id)
                      }
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-[#123C78]"
                    >
                      {item.isRead ? (
                        <Mail size={16} />
                      ) : (
                        <Check size={17} />
                      )}
                    </button>

                    <button
                      type="button"
                      title="Delete notification"
                      onClick={() => handleDelete(item.id)}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                {search ? <Search size={28} /> : <Inbox size={30} />}
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-700">
                {search ? "No matching notifications" : "No notifications found"}
              </h3>

              <p className="mt-1 max-w-sm text-xs leading-5 text-slate-400">
                {search
                  ? "Try changing your search keyword or filter."
                  : "Notifications will appear here when new hostel activities occur."}
              </p>

              {(search || activeFilter !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveFilter("all");
                  }}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#123C78] hover:underline"
                >
                  <RefreshCw size={14} />
                  Reset filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* NOTIFICATION DETAILS MODAL */}
      {selectedNotification && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">

            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <h2 className="font-bold text-[#123C78]">
                Notification Details
              </h2>

              <button
                type="button"
                onClick={() => setSelectedNotification(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-5">
              {(() => {
                const style =
                  typeStyles[selectedNotification.type] || typeStyles.info;
                const Icon = style.icon;

                return (
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${style.bg} ${style.color}`}>
                    <Icon size={23} />
                  </div>
                );
              })()}

              <h3 className="mt-4 text-lg font-bold text-slate-800">
                {selectedNotification.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {selectedNotification.message}
              </p>

              <div className="mt-5 space-y-3 rounded-xl bg-slate-50 p-4 text-xs">
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Notification ID</span>
                  <span className="font-semibold text-slate-700">
                    {selectedNotification.id}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Category</span>
                  <span className="font-semibold capitalize text-slate-700">
                    {selectedNotification.category}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Date & Time</span>
                  <span className="text-right font-semibold text-slate-700">
                    {formatDate(selectedNotification.createdAt)}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Status</span>
                  <span className="font-semibold text-emerald-600">
                    {selectedNotification.isRead ? "Read" : "Unread"}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                {selectedNotification.link && (
                  <button
                    type="button"
                    onClick={() => handleNavigate(selectedNotification)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#123C78] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0D2F61]"
                  >
                    Open Related Page
                    <ArrowUpRight size={16} />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    handleDelete(selectedNotification.id);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-100 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CLEAR CONFIRMATION MODAL */}
      {showClearModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-slate-800">
              {clearMode === "read"
                ? "Clear read notifications?"
                : "Clear all notifications?"}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {clearMode === "read"
                ? "All read notifications will be permanently removed from this browser."
                : "All notifications, including unread notifications, will be removed from this browser."}
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShowClearModal(false)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleClear}
                className="flex-1 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Notifications;
