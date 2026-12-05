/** Ornamen batik kecil yang dipakai berulang (sudut band, pemisah, bullet). */

/** Kawung: empat elips yang saling bersilangan. */
export function Kawung({
  size = 14,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
      className={className}>
      <ellipse cx="12" cy="6.2" rx="3.2" ry="5.2" />
      <ellipse cx="12" cy="17.8" rx="3.2" ry="5.2" />
      <ellipse cx="6.2" cy="12" rx="5.2" ry="3.2" />
      <ellipse cx="17.8" cy="12" rx="5.2" ry="3.2" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Pemisah isen-isen: deretan titik malam dengan satu kawung di tengah. */
export function IsenDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-2 text-faint ${className ?? ""}`}>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-current opacity-50" />
      <Kawung size={12} />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-current opacity-50" />
    </div>
  );
}
