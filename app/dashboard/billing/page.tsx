// app/dashboard/billing/page.tsx (Server Component)
import type { Metadata } from "next";
import Billing from "./_components/Billing";

export const metadata: Metadata = { title: "Billing" };

export default function BillingPage() {
  return <Billing />;
}
