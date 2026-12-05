// app/dashboard/settings/page.tsx
import type { Metadata } from "next";
import Setting from "./Setting";

export const metadata: Metadata = { title: "Settings" };

export default function Page() {
  return <Setting />;
}
