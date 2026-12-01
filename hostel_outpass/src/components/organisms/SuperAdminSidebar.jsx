
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

import {
  LayoutDashboard,
  Users as UsersIcon,
  GraduationCap,
  UserRound,
  Shield,
  Building2,
  ClipboardList,
  ArrowLeftRight,
  BarChart3,
  Settings,
  LogOut,
  ShieldCheck,
  QrCode,
  ClockAlert,
  FileText,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

function SuperAdminSidebar() {
  const [collapsed, setCollapsed] = useState(false);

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
      title: "USER MANAGEMENT",
      items: [
        {
          name: "Users",
          path: "users",
          icon: UsersIcon,
        },
        {
          name: "Students",
          path: "students",
          icon: GraduationCap,
        },
        {
          name: "Hostel Admins",
          path: "hostel-admins",
          icon: ShieldCheck,
        },
        {
          name: "Caretakers",
          path: "caretakers",
          icon: UserRound,
        },
        {
          name: "Security Staff",
          path: "security-staff",
          icon: Shield,
        },
      ],
    },

    {
      title: "HOSTEL MANAGEMENT",
      items: [
        {
          name: "Hostel Blocks",
          path: "hostel-blocks",
          icon: Building2,
        },
      ],
    },

    {
      title: "OUTPASS & GATE",
      items: [
        {
          name: "Outpasses",
          path: "outpasses",
          icon: ClipboardList,
        },
        {
          name: "Gate Transactions",
          path: "gate-transactions",
          icon: ArrowLeftRight,
        },
        {
          name: "OTP Verification Logs",
          path: "otp-verification-logs",
          icon: ShieldCheck,
        },
        {
          name: "QR Code Records",
          path: "qr-code-records",
          icon: QrCode,
        },
        {
          name: "Late Returns",
          path: "late-returns",
          icon: ClockAlert,
        },
      ],
    },

    {
      title: "REPORTS & AUDIT",
      items: [
        {
          name: "Audit Logs",
          path: "audit-logs",
          icon: FileText,
        },
        {
          name: "Reports",
          path: "reports",
          icon: BarChart3,
        },
      ],
    },

    {
      title: "ACCOUNT",
      items: [
        {
          name: "Account Settings",
          path: "settings",
          icon: Settings,
        },
      ],
    },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#F5F7FB]">

      {/* SIDEBAR */}
      <aside
        className={`
          relative z-30 flex h-full shrink-0 flex-col
          bg-white border-r border-[#E8EDF4]
          transition-all duration-300 ease-in-out
          ${collapsed ? "w-[76px]" : "w-[260px]"}
        `}
      >

        {/* BRAND HEADER */}
        <div
          className={`
            flex h-[76px] shrink-0 items-center
            border-b border-[#F0F2F6]
            ${collapsed ? "justify-center" : "gap-3 px-5"}
          `}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#123C78]">
            <Building2 size={22} strokeWidth={2} />
          </div>

          {!collapsed && (
            <div>
              <h2 className="text-[16px] font-bold tracking-tight text-[#123C78]">
                Super Admin
              </h2>

              <p className="mt-1 text-[9px] font-semibold tracking-[1.3px] text-[#94A3B8]">
                MANAGEMENT PORTAL
              </p>
            </div>
          )}
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-3 py-3">

          {menuGroups.map((group) => (
            <div key={group.title} className="mb-4">

              {/* SECTION TITLE */}
              {!collapsed && (
                <p className="mb-2 mt-4 px-3 text-[9px] font-bold tracking-[1.5px] text-[#94A3B8]">
                  {group.title}
                </p>
              )}

              {collapsed && (
                <div className="mx-auto my-3 h-px w-7 bg-[#E8EDF4]" />
              )}

              {/* MENU ITEMS */}
              <div className="space-y-1">

                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={`/super-admin/${item.path}`}
                      end
                      title={collapsed ? item.name : undefined}
                      className={({ isActive }) => `
                        group relative flex w-full items-center
                        rounded-lg transition-all duration-200
                        ${
                          collapsed
                            ? "h-10 justify-center px-2"
                            : "min-h-[42px] gap-3 px-3"
                        }
                        ${
                          isActive
                            ? "bg-[#EAF2FF] text-[#123C78] border border-[#DCE9FF]"
                            : "border border-transparent text-[#475569] hover:bg-[#F7F9FC] hover:text-[#123C78]"
                        }
                      `}
                    >
                      {({ isActive }) => (
                        <>
                          {/* ACTIVE INDICATOR */}
                          {isActive && (
                            <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#416FB5]" />
                          )}

                          {/* ICON */}
                          <Icon
                            size={18}
                            strokeWidth={isActive ? 2.2 : 1.8}
                            className={`
                              shrink-0 transition-colors duration-200
                              ${
                                isActive
                                  ? "text-[#123C78]"
                                  : "text-[#7B8798] group-hover:text-[#123C78]"
                              }
                            `}
                          />

                          {/* LABEL */}
                          {!collapsed && (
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

                          {/* ARROW */}
                          {!collapsed && isActive && (
                            <ChevronRight
                              size={15}
                              className="text-[#416FB5]"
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

        {/* LOGOUT SECTION */}
        <div className="shrink-0 border-t border-[#E8EDF4] p-3">

          <button
            type="button"
            title={collapsed ? "Logout" : undefined}
            className={`
              flex w-full items-center rounded-lg
              bg-[#FFF7F7] text-[#DC5555]
              transition-colors duration-200 hover:bg-[#FDEEEE]
              ${
                collapsed
                  ? "h-10 justify-center"
                  : "gap-3 px-3 py-2.5"
              }
            `}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FDE8E8]">
              <LogOut size={17} />
            </div>

            {!collapsed && (
              <>
                <div className="flex-1 text-left">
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

          {!collapsed && (
            <p className="mt-3 text-center text-[9px] text-[#94A3B8]">
              Hostel Outpass Management System
            </p>
          )}

        </div>

        {/* COLLAPSE BUTTON */}
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          className="
            absolute -right-3 top-7 z-50
            flex h-7 w-7 items-center justify-center
            rounded-full border border-[#E2E8F0]
            bg-white text-[#123C78]
            shadow-sm transition-colors
            hover:bg-[#EEF4FF]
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
          min-w-0 min-h-0 flex-1 h-full
          overflow-x-hidden overflow-y-auto
          bg-[#F5F7FB]
          p-5 md:p-7 lg:p-8
        "
      >
        <Outlet />
      </main>

    </div>
  );
}

export default SuperAdminSidebar;
