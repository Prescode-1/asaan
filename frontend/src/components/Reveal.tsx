import { useRef } from "react";

interface RevealProps {
  children: React.ReactNode;
  type?: "slide" | "zoom" | "parallax" | "fade";
  delay?: number;
  className?: string;
}

export function Reveal({ children, type = "slide", delay = 0, className = "" }: RevealProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
