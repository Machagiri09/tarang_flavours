import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: { img: 40, text: "text-sm" },
  md: { img: 48, text: "text-base" },
  lg: { img: 60, text: "text-lg" },
};

export function Logo({ className, showText = true, size = "md" }: LogoProps) {
  const s = sizes[size];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Image
        src="/logo.png"
        alt="TARANG Flavours logo"
        width={s.img}
        height={s.img}
        className="object-contain rounded-lg"
        priority
      />
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={cn("font-bold tracking-widest text-foreground", s.text)}>
            TARANG
          </span>
          <span className="text-xs font-medium text-maroon italic -mt-0.5">
            Flavours
          </span>
        </div>
      )}
    </div>
  );
}
