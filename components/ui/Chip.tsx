import { cn } from "@/lib/utils";

type Tone = "neutral" | "blue" | "orange" | "green" | "violet";

const tones: Record<Tone, string> = {
  neutral: "bg-mineral/10 text-mineral/70",
  blue: "bg-sig-blue/12 text-sig-blue",
  orange: "bg-sig-orange/12 text-sig-orange",
  green: "bg-sig-green/12 text-sig-green",
  violet: "bg-sig-violet/12 text-sig-violet",
};

/** Label kategori mini: mono 10px, tinggi 16px, pill. Hanya untuk penanda yang bermakna. */
export default function Chip({
  tone = "neutral",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "type-caption inline-flex h-4 items-center rounded-full px-[7.5px] normal-case",
        tones[tone],
        className
      )}>
      {children}
    </span>
  );
}
