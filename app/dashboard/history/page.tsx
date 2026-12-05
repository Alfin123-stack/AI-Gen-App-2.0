// app/dashboard/history/page.tsx
import type { Metadata } from "next";
import History from "./_components/History";

export const metadata: Metadata = { title: "History" };

export default function Page() {
  return <History />;
}
