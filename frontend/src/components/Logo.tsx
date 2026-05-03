import logoImg from "@/assets/asaan-logo-raw.jpg";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <img 
      src={logoImg} 
      alt="asaan" 
      className={`h-12 md:h-20 w-auto object-contain mix-blend-multiply select-none ${className}`} 
    />
  );
}
