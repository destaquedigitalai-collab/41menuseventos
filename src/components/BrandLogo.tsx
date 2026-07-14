interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  lightModeForce?: boolean;
  variant?: "horizontal" | "original";
}

export default function BrandLogo({ 
  className = "", 
  size = "md", 
  lightModeForce = false,
  variant = "horizontal"
}: BrandLogoProps) {
  
  const originalSizing = {
    sm: "h-9 sm:h-10 w-auto",
    md: "h-14 sm:h-16 w-auto",
    lg: "w-full max-w-[320px] h-auto",
    xl: "w-full max-w-[420px] h-auto",
  }[size];

  return (
    <img
      src="/41menus-1.png"
      alt="41 Menu's Pizzas e Esfihas"
      className={`${originalSizing} rounded-xl select-none object-contain ${className}`}
      referrerPolicy="no-referrer"
    />
  );
}
