
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  GraduationCap,
  ShieldCheck,
  UserRound,
  Building2,
  ClipboardList,
  QrCode,
  ArrowLeftRight,
  ClockAlert,
  ScrollText,
  FileText,
  Settings,
  LogOut,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

function SuperAdminSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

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
        { name: "All Users", path: "users", icon: Users },
        { name: "Students", path: "students", icon: GraduationCap },
        { name: "Hostel Admins", path: "hostel-admins", icon: ShieldCheck },
        { name: "Caretakers", path: "caretakers", icon: UserRound },
        { name: "Security Staff", path: "security-staff", icon: Users },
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
      title: "OUTPASS MANAGEMENT",
      items: [
        {
          name: "All Outpasses",
          path: "outpasses",
          icon: ClipboardList,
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
      ],
    },
    {
      title: "GATE & MONITORING",
      items: [
        {
          name: "Gate Transactions",
          path: "gate-transactions",
          icon: ArrowLeftRight,
        },
        {
          name: "Late Returns",
          path: "late-returns",
          icon: ClockAlert,
        },
        {
          name: "Audit Logs",
          path: "audit-logs",
          icon: ScrollText,
        },
      ],
    },
    {
      title: "REPORTS & ACCOUNT",
      items: [
        {
          name: "Reports & Analytics",
          path: "reports",
          icon: FileText,
        },
        {
          name: "Settings",
          path: "settings",
          icon: Settings,
        },
      ],
    },
  ];

  return (
    <div className="flex h-[calc(100vh-76px)] w-full overflow-hidden bg-[#F5F7FB]">

      {/* SIDEBAR */}
      <aside
        className={`
          relative z-30 flex h-full shrink-0 flex-col
          border-r border-[#E8EDF4] bg-white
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
        <nav className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-3">

          {menuGroups.map((group) => (
            <div key={group.title} className="mb-4">

              {!collapsed && (
                <p className="mb-2 mt-4 px-3 text-[9px] font-bold tracking-[1.5px] text-[#94A3B8]">
                  {group.title}
                </p>
              )}

              {collapsed && (
                <div className="mx-auto my-3 h-px w-7 bg-[#E8EDF4]" />
              )}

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
                            ? "border border-[#DCE9FF] bg-[#EAF2FF] text-[#123C78]"
                            : "border border-transparent text-[#475569] hover:bg-[#F7F9FC] hover:text-[#123C78]"
                        }
                      `}
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#416FB5]" />
                          )}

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

                          {!collapsed && isActive && (
                            <ChevronRight
                              size={15}
                              className="shrink-0 text-[#416FB5]"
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

        {/* LOGOUT - FIXED BOTTOM */}
        <div className="mt-auto shrink-0 border-t border-[#E8EDF4] bg-white p-3">

          <button
            type="button"
            onClick={() => navigate("/")}
            title={collapsed ? "Logout" : undefined}
            className={`
              flex min-h-[48px] w-full items-center rounded-lg
              bg-[#FFF7F7] text-[#DC5555]
              transition-colors duration-200 hover:bg-[#FDEEEE]
              ${
                collapsed
                  ? "justify-center px-2"
                  : "gap-3 px-3 py-2.5"
              }
            `}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FDE8E8]">
              <LogOut size={17} />
            </div>

            {!collapsed && (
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

          {!collapsed && (
            <p className="mt-3 text-center text-[9px] text-[#94A3B8]">
              Hostel Outpass Management System
            </p>
          )}

        </div>

        {/* COLLAPSE BUTTON */}
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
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
