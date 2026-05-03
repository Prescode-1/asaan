import logoImg from "@/assets/logo-final.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <img 
      src={logoImg} 
      alt="asaan" 
      className={`h-12 md:h-20 w-auto object-contain select-none ${className}`} 
    />
  );
}
