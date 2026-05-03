import logoImg from "@/assets/asaan-logo-raw.jpg";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <img 
      src={logoImg} 
      alt="asaan" 
      className={`h-8 md:h-9 w-auto object-contain mix-blend-multiply select-none ${className}`} 
    />
  );
}
