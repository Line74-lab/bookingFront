import { cn } from "@/lib/utils";

interface LoadingProps {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "card" | "overlay";
  text?: string;
  className?: string;
}

export function Loading({
  size = "md",
  variant = "default",
  text = "Loading...",
  className,
}: LoadingProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  const textSizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  if (variant === "overlay") {
    return (
      <div
        className={cn(
          "fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center",
          className
        )}
      >
        <div className="flex flex-col items-center gap-4">
          <div
            className={cn(
              "animate-spin rounded-full border-2 border-muted border-t-primary",
              sizeClasses[size]
            )}
          />
          <p
            className={cn(
              "text-muted-foreground font-medium",
              textSizeClasses[size]
            )}
          >
            {text}
          </p>
        </div>
      </div>
    );
  }

  if (variant === "card") {
    return (
      <div
        className={cn(
          "flex items-center justify-center p-8 bg-card rounded-lg border",
          className
        )}
      >
        <div className="flex flex-col items-center gap-3">
          <div
            className={cn(
              "animate-spin rounded-full border-2 border-muted border-t-primary",
              sizeClasses[size]
            )}
          />
          <p
            className={cn(
              "text-muted-foreground font-medium",
              textSizeClasses[size]
            )}
          >
            {text}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className={cn(
          "animate-spin rounded-full border-2 border-muted border-t-primary",
          sizeClasses[size]
        )}
      />
      <span
        className={cn(
          "text-muted-foreground font-medium",
          textSizeClasses[size]
        )}
      >
        {text}
      </span>
    </div>
  );
}

// Skeleton loading components for specific use cases
export function VenueCardSkeleton() {
  return (
    <div className="bg-card rounded-lg border overflow-hidden animate-pulse">
      <div className="h-48 bg-muted" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-muted rounded w-3/4" />
        <div className="h-3 bg-muted rounded w-1/2" />
        <div className="flex justify-between items-center">
          <div className="h-3 bg-muted rounded w-1/4" />
          <div className="h-8 bg-muted rounded w-20" />
        </div>
      </div>
    </div>
  );
}

export function ServiceCardSkeleton() {
  return (
    <div className="bg-card rounded-lg border p-4 animate-pulse">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 bg-muted rounded-lg" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-muted rounded w-3/4" />
          <div className="h-3 bg-muted rounded w-full" />
          <div className="flex justify-between items-center">
            <div className="h-3 bg-muted rounded w-1/4" />
            <div className="h-6 bg-muted rounded w-16" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 p-4 bg-card rounded-lg border animate-pulse"
        >
          <div className="w-12 h-12 bg-muted rounded-full" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-muted rounded w-1/4" />
            <div className="h-3 bg-muted rounded w-1/2" />
          </div>
          <div className="h-8 bg-muted rounded w-20" />
        </div>
      ))}
    </div>
  );
}
