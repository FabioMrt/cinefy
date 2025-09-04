import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
  variant?: "default" | "rounded" | "circle";
}

export default function Skeleton({ className, variant = "default" }: SkeletonProps) {
  const variants = {
    default: "rounded",
    rounded: "rounded-lg",
    circle: "rounded-full",
  };

  return (
    <div
      className={cn(
        "animate-pulse bg-white/10",
        variants[variant],
        className
      )}
    />
  );
}
