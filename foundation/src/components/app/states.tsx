import { CircleAlert, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon?: LucideIcon;
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("frame-flat flex flex-col items-center justify-center px-6 py-12 text-center", className)}>
      {Icon ? (
        <span className="mb-4 grid size-11 place-items-center border-2 border-foreground bg-background text-foreground">
          <Icon className="size-5" />
        </span>
      ) : null}
      <p className="font-medium text-foreground">{title}</p>
      {description ? <p className="mt-1 max-w-sm text-sm text-pretty text-muted-foreground">{description}</p> : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
  className,
}: {
  message?: string;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <div
      role="alert"
      className={cn("frame-flat relative flex items-start gap-3 p-4 text-sm", className)}
    >
      <span aria-hidden className="absolute inset-y-0 left-0 w-1.5 bg-destructive" />
      <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
      <div className="min-w-0 flex-1">
        <p className="font-medium text-foreground">Something went wrong</p>
        <p className="mt-0.5 text-muted-foreground">{message || "The request failed. Try again in a moment."}</p>
      </div>
      {onRetry ? (
        <Button size="sm" variant="outline" onClick={onRetry}>
          Retry
        </Button>
      ) : null}
    </div>
  );
}
