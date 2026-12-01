
const STORAGE_KEY = "super_admin_notifications";

export const initialSuperAdminNotifications = [
  {
    id: 1,
    title: "New Hostel Admin Added",
    message: "A new Hostel Admin account has been created successfully.",
    category: "Users",
    time: "5 minutes ago",
    read: false,
    priority: "normal",
  },
  {
    id: 2,
    title: "Late Return Alert",
    message: "Three students have exceeded their approved return time.",
    category: "Alert",
    time: "20 minutes ago",
    read: false,
    priority: "high",
  },
  {
    id: 3,
    title: "New Outpass Requests",
    message: "New outpass requests have been submitted by students.",
    category: "Outpass",
    time: "1 hour ago",
    read: false,
    priority: "normal",
  },
  {
    id: 4,
    title: "OTP Verification Completed",
    message: "Parent OTP verification has been completed successfully.",
    category: "Security",
    time: "2 hours ago",
    read: true,
    priority: "normal",
  },
  {
    id: 5,
    title: "Hostel Block Updated",
    message: "Hostel block information was updated successfully.",
    category: "Hostel",
    time: "Yesterday",
    read: true,
    priority: "normal",
  },
  {
    id: 6,
    title: "Gate Transaction Recorded",
    message: "A new student checkout transaction has been recorded.",
    category: "Gate",
    time: "Yesterday",
    read: true,
    priority: "normal",
  },
];

export function getSuperAdminNotifications() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(initialSuperAdminNotifications)
      );

      return initialSuperAdminNotifications;
    }

    const parsed = JSON.parse(stored);

    return Array.isArray(parsed)
      ? parsed
      : initialSuperAdminNotifications;
  } catch {
    return initialSuperAdminNotifications;
  }
}

export function saveSuperAdminNotifications(notifications) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(notifications)
  );

  window.dispatchEvent(
    new Event("super-admin-notifications-updated")
  );
}
