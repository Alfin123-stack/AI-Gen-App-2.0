// app/dashboard/history/[id]/page.tsx
import type { Metadata } from "next";
import HistoryDetail from "./_components/HistoryDetail";

export const metadata: Metadata = { title: "Result" };

export default async function QueryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <HistoryDetail id={id} />;
}
