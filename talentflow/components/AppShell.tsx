
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

const titles: Record<string, string> = {
  "/": "Dashboard Overview",
  "/candidates": "Candidate Management",
  "/pipeline": "Recruitment Pipeline",
  "/jobs": "Job Openings",
  "/interviews": "Interview Management",
  "/analytics": "Recruitment Analytics",
};

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#f7f8fc]">
      <Sidebar open={open} onClose={() => setOpen(false)} />

      <div className="min-h-screen lg:pl-64">
        <Header
          title={titles[pathname] || "TalentFlow"}
          onMenuClick={() => setOpen(true)}
        />

        <main className="mx-auto max-w-[1600px] p-4 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
