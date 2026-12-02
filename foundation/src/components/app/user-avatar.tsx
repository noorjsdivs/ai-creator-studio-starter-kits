import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export function initials(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "?"
  );
}

export function UserAvatar({
  name,
  image,
  className,
  square = false,
}: {
  name: string;
  image: string | null;
  className?: string;
  /** Fill a square header mark instead of a circle. */
  square?: boolean;
}) {
  return (
    <Avatar className={cn(square ? "size-full rounded-none after:rounded-none after:border-0" : "size-8", className)}>
      {image ? <AvatarImage src={image} alt="" className={square ? "rounded-none" : undefined} /> : null}
      <AvatarFallback className={cn(square ? "rounded-none bg-poster-yellow text-sm font-semibold text-ink" : "text-xs")}>
        {initials(name)}
      </AvatarFallback>
    </Avatar>
  );
}
