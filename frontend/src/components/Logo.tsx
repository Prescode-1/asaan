import logoImg from "@/assets/logo-final.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <img 
      src={logoImg} 
      alt="asaan" 
      className={`h-[120px] md:h-[160px] w-auto object-contain select-none ${className}`} 
    />
  );
}
