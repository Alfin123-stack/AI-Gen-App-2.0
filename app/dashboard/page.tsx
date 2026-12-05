// app/dashboard/page.tsx
import type { Metadata } from "next";
import Dashboard from "./_components/Dashboard";

export const metadata: Metadata = { title: "Templates" };

export default function Page() {
  return <Dashboard />;
}
