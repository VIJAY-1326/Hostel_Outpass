
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

import {
  LayoutDashboard,
  ClipboardList,
  ShieldCheck,
  Clock,
  ClipboardCheck,
  ClipboardX,
  History,
  GraduationCap,
  BedDouble,
  Users,
  ClockAlert,
  QrCode,
  ArrowLeftRight,
  UserRound,
  Settings,
  LogOut,
  ChevronRight,
  Building2,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  Bell,
} from "lucide-react";

function HostelAdminSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Demo unread notification count
  const unreadNotifications = 3;

  const menuGroups = [
    {
      title: "OVERVIEW",
      items: [
        {
          name: "Dashboard",
          path: "dashboard",
          icon: LayoutDashboard,
        },
      ],
    },
    {
      title: "OUTPASS MANAGEMENT",
      items: [
        {
          name: "Outpass Requests",
          path: "requests",
          icon: ClipboardList,
        },
        {
          name: "OTP Verification",
          path: "otp-verification",
          icon: ShieldCheck,
        },
        {
          name: "Pending Approvals",
          path: "pending-approvals",
          icon: Clock,
        },
        {
          name: "Approved Outpasses",
          path: "approved-outpasses",
          icon: ClipboardCheck,
        },
        {
          name: "Rejected Outpasses",
          path: "rejected-outpasses",
          icon: ClipboardX,
        },
        {
          name: "Outpass History",
          path: "history",
          icon: History,
        },
      ],
    },
    {
      title: "STUDENTS & STAFF",
      items: [
        {
          name: "Hostel Students",
          path: "students",
          icon: GraduationCap,
        },
        {
          name: "Rooms & Occupancy",
          path: "rooms-occupancy",
          icon: BedDouble,
        },
        {
          name: "Caretaker Management",
          path: "caretaker-management",
          icon: Users,
        },
      ],
    },
    {
      title: "GATE & REPORTS",
      items: [
        {
          name: "Gate & Reports",
          path: "gate-reports",
          icon: ClockAlert,
        },
        {
          name: "QR Code Records",
          path: "qr-records",
          icon: QrCode,
        },
        {
          name: "Gate Transactions",
          path: "gate-transactions",
          icon: ArrowLeftRight,
        },
      ],
    },
    {
      title: "ACCOUNT",
      items: [
        {
          name: "Notifications",
          path: "notifications",
          icon: Bell,
          badge: unreadNotifications,
        },
        {
          name: "My Profile",
          path: "profile",
          icon: UserRound,
        },
        {
          name: "Settings",
          path: "settings",
          icon: Settings,
        },
      ],
    },
  ];

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  return (
    <div className="relative flex h-[calc(100dvh-76px)] w-full overflow-hidden bg-[#F5F7FB]">

      {/* MOBILE OVERLAY */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={closeMobileMenu}
          className="fixed inset-0 top-[76px] z-40 bg-slate-950/40 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed bottom-0 left-0 top-[76px] z-50
          flex h-[calc(100dvh-76px)] shrink-0 flex-col
          border-r border-[#E8EDF4] bg-white
          shadow-xl shadow-slate-900/5
          transition-all duration-300 ease-in-out
          md:relative md:inset-auto md:z-30 md:h-full md:shadow-none
          ${
            mobileOpen
              ? "w-[270px] translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
          ${collapsed ? "md:w-[76px]" : "md:w-[260px]"}
        `}
      >

        {/* BRAND HEADER */}
        <div
          className={`
            flex h-[76px] shrink-0 items-center
            border-b border-[#F0F2F6]
            ${collapsed ? "md:justify-center" : "gap-3 px-5"}
            ${mobileOpen ? "justify-start gap-3 px-5" : ""}
          `}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#123C78] transition-all duration-300 hover:rotate-6 hover:scale-105">
            <Building2 size={22} strokeWidth={2} />
          </div>

          {(!collapsed || mobileOpen) && (
            <div className="min-w-0">
              <h2 className="text-[16px] font-bold tracking-tight text-[#123C78]">
                Hostel Admin
              </h2>
              <p className="mt-1 text-[9px] font-semibold tracking-[1.3px] text-[#94A3B8]">
                MANAGEMENT PORTAL
              </p>
            </div>
          )}

          {/* MOBILE CLOSE */}
          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close sidebar"
            className="ml-auto rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#123C78] md:hidden"
          >
            <X size={19} />
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-3">
          {menuGroups.map((group) => (
            <div key={group.title} className="mb-4">

              {/* GROUP TITLE */}
              {(!collapsed || mobileOpen) && (
                <p className="mb-2 mt-4 px-3 text-[9px] font-bold tracking-[1.5px] text-[#94A3B8]">
                  {group.title}
                </p>
              )}

              {collapsed && !mobileOpen && (
                <div className="mx-auto my-3 h-px w-7 bg-[#E8EDF4]" />
              )}

              {/* MENU ITEMS */}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={`/hostel-admin/${item.path}`}
                      end
                      onClick={closeMobileMenu}
                      title={
                        collapsed && !mobileOpen
                          ? item.name
                          : undefined
                      }
                      className={({ isActive }) => `
                        group relative flex min-h-[42px] w-full items-center
                        rounded-lg border transition-all duration-200
                        ${
                          collapsed && !mobileOpen
                            ? "justify-center px-2"
                            : "gap-3 px-3"
                        }
                        ${
                          isActive
                            ? "border-[#DCE9FF] bg-[#EAF2FF] text-[#123C78] shadow-sm shadow-blue-900/5"
                            : "border-transparent text-[#475569] hover:border-[#E8EDF4] hover:bg-[#F7F9FC] hover:text-[#123C78]"
                        }
                      `}
                    >
                      {({ isActive }) => (
                        <>
                          {/* ACTIVE INDICATOR */}
                          {isActive && (
                            <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#416FB5]" />
                          )}

                          {/* ICON */}
                          <span className="relative shrink-0">
                            <Icon
                              size={18}
                              strokeWidth={isActive ? 2.2 : 1.8}
                              className={`
                                transition-all duration-200
                                group-hover:scale-110
                                ${
                                  isActive
                                    ? "text-[#123C78]"
                                    : "text-[#7B8798] group-hover:text-[#123C78]"
                                }
                              `}
                            />

                            {/* COLLAPSED NOTIFICATION BADGE */}
                            {item.badge > 0 && collapsed && !mobileOpen && (
                              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[8px] font-bold text-white">
                                {item.badge}
                              </span>
                            )}
                          </span>

                          {/* LABEL */}
                          {(!collapsed || mobileOpen) && (
                            <span
                              className={`
                                min-w-0 flex-1 truncate text-[12px]
                                ${
                                  isActive
                                    ? "font-bold text-[#123C78]"
                                    : "font-medium text-[#475569]"
                                }
                              `}
                            >
                              {item.name}
                            </span>
                          )}

                          {/* NOTIFICATION COUNT */}
                          {item.badge > 0 && (!collapsed || mobileOpen) && (
                            <span className="flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-red-500 px-1.5 text-[9px] font-bold text-white shadow-sm">
                              {item.badge}
                            </span>
                          )}

                          {/* ACTIVE ARROW */}
                          {(!collapsed || mobileOpen) && isActive && (
                            <ChevronRight
                              size={15}
                              className="shrink-0 text-[#416FB5] transition-transform duration-200 group-hover:translate-x-1"
                            />
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* LOGOUT */}
        <div className="mt-auto shrink-0 border-t border-[#E8EDF4] bg-white p-3">
          <button
            type="button"
            title={collapsed && !mobileOpen ? "Logout" : undefined}
            className={`
              flex min-h-[48px] w-full items-center rounded-lg
              bg-[#FFF7F7] text-[#DC5555]
              transition-all duration-200
              hover:bg-[#FDEEEE] hover:shadow-sm
              ${
                collapsed && !mobileOpen
                  ? "justify-center px-2"
                  : "gap-3 px-3 py-2.5"
              }
            `}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FDE8E8] transition-transform duration-200 hover:scale-105">
              <LogOut size={17} />
            </div>

            {(!collapsed || mobileOpen) && (
              <>
                <div className="min-w-0 flex-1 text-left">
                  <p className="text-[12px] font-semibold">
                    Logout
                  </p>
                  <p className="mt-0.5 text-[9px] text-[#E58B8B]">
                    Sign out of your account
                  </p>
                </div>

                <ChevronRight size={15} />
              </>
            )}
          </button>

          {(!collapsed || mobileOpen) && (
            <p className="mt-3 text-center text-[9px] text-[#94A3B8]">
              Hostel Outpass Management System
            </p>
          )}
        </div>

        {/* DESKTOP COLLAPSE BUTTON */}
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          aria-label={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          className="
            absolute -right-3 top-7 z-50 hidden
            h-7 w-7 items-center justify-center
            rounded-full border border-[#E2E8F0]
            bg-white text-[#123C78] shadow-sm
            transition-all duration-200
            hover:scale-110 hover:bg-[#EEF4FF] hover:shadow-md
            md:flex
          "
        >
          {collapsed ? (
            <PanelLeftOpen size={15} />
          ) : (
            <PanelLeftClose size={15} />
          )}
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main
        className="
          flex h-full min-h-0 min-w-0 flex-1 flex-col
          overflow-x-hidden overflow-y-auto
          bg-[#F5F7FB]
        "
      >

        {/* MOBILE TOP BAR */}
        <div className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-3 border-b border-slate-200 bg-white/95 px-4 shadow-sm backdrop-blur-md md:hidden">

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-[#123C78] transition-all duration-200 hover:bg-[#EEF4FF] active:scale-95"
          >
            <Menu size={20} />
          </button>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[#123C78]">
              Hostel Admin
            </p>
            <p className="text-[10px] text-slate-400">
              Management Portal
            </p>
          </div>

          {/* MOBILE NOTIFICATION ICON */}
          <NavLink
            to="/hostel-admin/notifications"
            aria-label={`${unreadNotifications} unread notifications`}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-[#123C78] transition-colors hover:bg-[#EEF4FF]"
          >
            <Bell size={19} />
            {unreadNotifications > 0 && (
              <span className="absolute -right-1 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[8px] font-bold text-white">
                {unreadNotifications}
              </span>
            )}
          </NavLink>
        </div>

        {/* PAGE CONTENT */}
        <div className="min-w-0 flex-1 p-3 sm:p-5 md:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default HostelAdminSidebar;
