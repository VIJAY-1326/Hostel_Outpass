
import { useState } from "react";
import {
  Bell,
  CheckCheck,
  Clock,
  ShieldCheck,
  AlertTriangle,
  ArrowRightLeft,
  Info,
  Trash2,
} from "lucide-react";

const initialNotifications = [
  {
    id: 1,
    title: "Student Check-Out",
    message: "A student has completed the hostel exit verification.",
    time: "Today, 10:30 AM",
    type: "exit",
    read: false,
  },
  {
    id: 2,
    title: "Student Check-In",
    message: "A student has returned to the hostel successfully.",
    time: "Today, 09:45 AM",
    type: "entry",
    read: false,
  },
  {
    id: 3,
    title: "Late Return Alert",
    message: "An approved outpass has exceeded its expected return time.",
    time: "Today, 09:15 AM",
    type: "warning",
    read: false,
  },
  {
    id: 4,
    title: "QR Verification Successful",
    message: "Outpass QR verification was completed successfully.",
    time: "Yesterday, 06:30 PM",
    type: "success",
    read: true,
  },
  {
    id: 5,
    title: "System Information",
    message: "Security gate operations are running normally.",
    time: "Yesterday, 08:00 AM",
    type: "info",
    read: true,
  },
];

const notificationStyles = {
  exit: {
    icon: ArrowRightLeft,
    color: "text-blue-600",
    bg: "bg-blue-50",
    label: "Exit",
  },
  entry: {
    icon: ShieldCheck,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    label: "Entry",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-amber-600",
    bg: "bg-amber-50",
    label: "Alert",
  },
  success: {
    icon: CheckCheck,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    label: "Success",
  },
  info: {
    icon: Info,
    color: "text-slate-600",
    bg: "bg-slate-100",
    label: "Info",
  },
};

export default function Notifications() {
  const [notifications, setNotifications] = useState(
    initialNotifications
  );

  const [filter, setFilter] = useState("all");

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const filteredNotifications = notifications.filter((item) => {
    if (filter === "unread") return !item.read;
    if (filter === "read") return item.read;
    return true;
  });

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({
        ...item,
        read: true,
      }))
    );
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, read: true }
          : item
      )
    );
  };

  const deleteNotification = (id) => {
    setNotifications((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="mx-auto max-w-6xl space-y-5">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-[#123C78]">
              Notifications
            </h1>

            {unreadCount > 0 && (
              <span className="rounded-full bg-blue-100 px-2.5 py-1 text-[10px] font-bold text-[#123C78]">
                {unreadCount} New
              </span>
            )}
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Monitor gate activities, student movements and important alerts.
          </p>
        </div>

        <button
          type="button"
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#123C78] transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <CheckCheck size={16} />
          Mark all as read
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Total Notifications
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-800">
                {notifications.length}
              </h2>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
              <Bell size={21} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Unread Notifications
              </p>
              <h2 className="mt-2 text-2xl font-bold text-blue-600">
                {unreadCount}
              </h2>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Bell size={21} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Read Notifications
              </p>
              <h2 className="mt-2 text-2xl font-bold text-emerald-600">
                {notifications.length - unreadCount}
              </h2>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCheck size={21} />
            </div>
          </div>
        </div>
      </div>

      {/* NOTIFICATION PANEL */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        {/* PANEL HEADER */}
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-sm font-bold text-slate-800">
              All Notifications
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Recent security panel updates
            </p>
          </div>

          {/* FILTERS */}
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            {["all", "unread", "read"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-md px-3 py-1.5 text-[11px] font-semibold capitalize transition ${
                  filter === item
                    ? "bg-white text-[#123C78] shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* NOTIFICATION LIST */}
        <div className="divide-y divide-slate-100">

          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => {
              const style =
                notificationStyles[notification.type];

              const Icon = style.icon;

              return (
                <div
                  key={notification.id}
                  className={`group flex items-start gap-3 px-4 py-4 transition hover:bg-slate-50 sm:px-5 ${
                    !notification.read ? "bg-blue-50/30" : ""
                  }`}
                >
                  {/* ICON */}
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.bg} ${style.color}`}
                  >
                    <Icon size={19} />
                  </div>

                  {/* CONTENT */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-slate-800">
                        {notification.title}
                      </h3>

                      {!notification.read && (
                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                      )}

                      <span
                        className={`rounded px-2 py-0.5 text-[9px] font-semibold ${style.bg} ${style.color}`}
                      >
                        {style.label}
                      </span>
                    </div>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {notification.message}
                    </p>

                    <div className="mt-2 flex items-center gap-1.5 text-[10px] text-slate-400">
                      <Clock size={12} />
                      {notification.time}
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex shrink-0 items-center gap-1">
                    {!notification.read && (
                      <button
                        type="button"
                        onClick={() => markAsRead(notification.id)}
                        title="Mark as read"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                      >
                        <CheckCheck size={16} />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        deleteNotification(notification.id)
                      }
                      title="Delete notification"
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <Bell size={25} />
              </div>

              <h3 className="mt-4 text-sm font-semibold text-slate-700">
                No notifications found
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                There are no notifications in this category.
              </p>
            </div>
          )}
        </div>

        {/* PANEL FOOTER */}
        <div className="border-t border-slate-100 bg-slate-50 px-5 py-3">
          <p className="text-center text-[10px] text-slate-400">
            Showing {filteredNotifications.length} of {notifications.length} notifications
          </p>
        </div>
      </div>
    </div>
  );
}
