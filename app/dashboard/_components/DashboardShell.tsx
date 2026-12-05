"use client";

import SideNav from "@/components/nav/SideNav";
import { Menu } from "lucide-react";
import React, { useState } from "react";

export default function DashboardShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-[calc(100dvh-4rem)] bg-background text-foreground">
      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 h-[calc(100dvh-4rem)] w-[min(16rem,85vw)] md:w-64 p-4 border-r border-border 
                    bg-sidebar/95 backdrop-blur-md
                    transform transition-transform duration-300 ease-in-out z-40
                    ${open ? "translate-x-0" : "-translate-x-full"} 
                    md:translate-x-0 md:static md:top-auto md:block`}>
        <SideNav />
      </aside>

      {/* Overlay untuk mobile */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-canvas/60 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Main Content */}
      <main id="dashboard-main" className="flex-1 p-4 sm:p-6 md:ml-0 h-full overflow-y-auto">
        {/* Header untuk mobile */}
        <div className="md:hidden flex items-center justify-between mb-6">
          <button
            onClick={() => setOpen(!open)}
            className="flex size-11 items-center justify-center rounded-lg border border-border bg-card hover:bg-accent hover:text-accent-foreground transition-colors"
            title="Open sidebar menu"
            aria-label="Open sidebar menu">
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {children}
      </main>
    </div>
  );
}
