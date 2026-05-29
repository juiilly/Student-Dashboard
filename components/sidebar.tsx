"use client";

import { motion } from "framer-motion";
import { BarChart3, BookOpenCheck, ChevronLeft, Home, Settings, Trophy } from "lucide-react";
import { useState } from "react";

const items = [
  { label: "Home", icon: Home },
  { label: "Courses", icon: BookOpenCheck },
  { label: "Progress", icon: BarChart3 },
  { label: "Awards", icon: Trophy },
  { label: "Settings", icon: Settings },
];

export function Sidebar() {
  const [active, setActive] = useState("Home");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      <aside
        aria-label="Primary"
        className={`fixed left-4 top-5 z-40 hidden h-[calc(100vh-2.5rem)] overflow-hidden rounded-lg border border-white/10 bg-black/35 p-3 shadow-glow backdrop-blur-xl md:flex md:flex-col md:justify-between ${
          collapsed ? "w-16" : "w-16 lg:w-72"
        } lg:left-5`}
      >
        <nav aria-label="Primary navigation">
          <header className="flex h-12 items-center justify-between gap-2 px-1">
            <div className="flex min-w-0 items-center gap-3">
              <div className="grid size-10 shrink-0 place-items-center rounded-lg border border-ion/25 bg-ion/10 text-sm font-semibold text-ion">
                SD
              </div>
              <motion.span
                animate={{ opacity: collapsed ? 0 : 1, x: collapsed ? -8 : 0 }}
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="hidden truncate text-sm font-semibold text-white lg:block"
              >
                Student Dashboard
              </motion.span>
            </div>
            <button
              type="button"
              aria-label="Toggle sidebar"
              onClick={() => setCollapsed((value) => !value)}
              className={`focus-ring hidden size-8 shrink-0 place-items-center rounded-md border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] lg:grid ${
                collapsed ? "rotate-180" : ""
              } transition-transform duration-300`}
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
          </header>

          <ul className="mt-7 space-y-2">
            {items.map(({ label, icon: Icon }) => {
              const isActive = active === label;
              return (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => setActive(label)}
                    className="focus-ring relative flex h-11 w-full items-center gap-3 rounded-md px-3 text-left text-sm text-slate-300"
                    aria-current={isActive ? "page" : undefined}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="sidebar-highlight"
                        className="absolute inset-0 rounded-md border border-ion/20 bg-ion/10"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                    <Icon className="relative z-10 size-5 shrink-0" aria-hidden="true" />
                    <motion.span
                      animate={{ opacity: collapsed ? 0 : 1, x: collapsed ? -8 : 0 }}
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="relative z-10 hidden truncate lg:block"
                    >
                      {label}
                    </motion.span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <motion.section
          animate={{ opacity: collapsed ? 0 : 1, y: collapsed ? 8 : 0 }}
          transition={{ type: "spring", stiffness: 360, damping: 30 }}
          className="hidden rounded-lg border border-white/10 bg-white/[0.04] p-3 lg:block"
          aria-hidden={collapsed}
        >
          <p className="text-xs text-slate-500">This week</p>
          <p className="mt-1 text-lg font-semibold text-white">8.4h learned</p>
        </motion.section>
      </aside>

      <nav
        aria-label="Mobile primary"
        className="fixed inset-x-3 bottom-3 z-40 rounded-lg border border-white/10 bg-black/55 p-2 shadow-glow backdrop-blur-xl md:hidden"
      >
        <ul className="grid grid-cols-5 gap-1">
          {items.map(({ label, icon: Icon }) => {
            const isActive = active === label;
            return (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => setActive(label)}
                  aria-label={label}
                  aria-current={isActive ? "page" : undefined}
                  className="focus-ring relative grid h-12 w-full place-items-center rounded-md text-slate-300"
                >
                  {isActive ? (
                    <motion.span
                      layoutId="mobile-sidebar-highlight"
                      className="absolute inset-0 rounded-md border border-ion/20 bg-ion/10"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                  <Icon className="relative z-10 size-5" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
