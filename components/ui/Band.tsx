import { cn } from "@/lib/utils";
import { Kawung } from "./Ornaments";

/**
 * Band lebar membulat dengan inset 8px dan garis tepi tipis. Keempat sudutnya
 * berhias kawung kecil. `lift` = permukaan sedikit lebih terang. Tidak memakai
 * overflow-hidden supaya elemen sticky di dalamnya tetap bekerja.
 */
export default function Band({
  children,
  tone = "base",
  className,
}: {
  children: React.ReactNode;
  tone?: "base" | "lift";
  className?: string;
}) {
  const corner = "absolute text-faint/70";
  return (
    <div
      className={cn(
        "relative mx-2 mb-2 rounded-lg border border-mineral/[0.08]",
        tone === "lift" ? "bg-band-lift" : "bg-band",
        className
      )}>
      <Kawung size={13} className={cn(corner, "left-4 top-4")} />
      <Kawung size={13} className={cn(corner, "right-4 top-4")} />
      <Kawung size={13} className={cn(corner, "bottom-4 left-4")} />
      <Kawung size={13} className={cn(corner, "bottom-4 right-4")} />
      {children}
    </div>
  );
}

export function Hairline() {
  return <div className="h-px w-full bg-mineral/[0.08]" />;
}
