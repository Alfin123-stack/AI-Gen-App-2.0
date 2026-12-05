import type { Metadata } from "next";
import DashboardShell from "./_components/DashboardShell";

// Area privat: tidak diindeks mesin pencari. Halaman anak hanya menetapkan title.
export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s | Dashboard | AIGen" },
  robots: { index: false, follow: false, nocache: true },
};

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <DashboardShell>{children}</DashboardShell>;
}
