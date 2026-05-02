export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-wordmark text-2xl md:text-[1.65rem] leading-none select-none ${className}`}>
      asaan
    </span>
  );
}
