import logoImg from "@/assets/logo-final.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <img 
      src={logoImg} 
      alt="asaan" 
      className={`h-[60px] md:h-[80px] w-auto object-contain select-none ${className}`} 
    />
  );
}
