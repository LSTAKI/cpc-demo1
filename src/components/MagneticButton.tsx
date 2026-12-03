import { useRef, useState, useEffect, type ReactNode, type AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  className?: string;
  href?: string;
  variant?: "primary" | "secondary";
}

export function MagneticButton({
  children,
  className,
  href,
  variant = "secondary",
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Disable on touch devices or prefers-reduced-motion
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { left, top, width, height } = element.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;

      // Subtle 4px max pull
      setPosition({ x: distanceX * 0.12, y: distanceY * 0.12 });
    };

    const handleMouseLeave = () => {
      setPosition({ x: 0, y: 0 });
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const baseStyles =
    "group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.24em] transition-all duration-300 ease-out";
  const variantStyles =
    variant === "primary"
      ? "bg-primary px-7 py-3.5 text-primary-foreground hover:bg-foreground hover:text-background font-bold shadow-[0_0_24px_rgba(43,149,255,0.25)]"
      : "border border-border px-7 py-3.5 text-foreground hover:border-cpc-cyan hover:text-cpc-cyan";

  return (
    <a
      ref={ref}
      href={href}
      className={cn(baseStyles, variantStyles, className)}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
      {...props}
    >
      {children}
    </a>
  );
}
