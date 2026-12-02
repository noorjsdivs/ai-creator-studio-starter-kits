import { ShoppingBag } from "lucide-react";
import { PURCHASE_URL } from "@/lib/kit";

/**
 * The floating "get the full app" button, bottom-right. A square icon at rest; on hover or keyboard
 * focus it opens into the label and the price, in the studio's style (hard border, signal pink).
 */
export function PurchaseFab({ price = "$29" }: { price?: string }) {
  return (
    <a
      href={PURCHASE_URL}
      target="_blank"
      rel="noreferrer"
      aria-label={`Buy the full AI Creator Studio source code for ${price} (opens in a new tab)`}
      className="group fixed right-4 bottom-4 z-[60] flex items-center border-2 border-foreground bg-background text-foreground shadow-[4px_4px_0_var(--signal)] transition-[transform,box-shadow] duration-200 outline-none hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--signal)] focus-visible:-translate-x-0.5 focus-visible:-translate-y-0.5 focus-visible:shadow-[6px_6px_0_var(--signal)] sm:right-6 sm:bottom-6"
    >
      <span className="grid max-w-0 grid-cols-[auto_auto] items-center gap-3 overflow-hidden opacity-0 transition-[max-width,opacity,padding] duration-300 ease-out group-hover:max-w-[22rem] group-hover:pl-4 group-hover:opacity-100 group-focus-visible:max-w-[22rem] group-focus-visible:pl-4 group-focus-visible:opacity-100">
        <span className="flex flex-col leading-tight whitespace-nowrap">
          <span className="font-display text-lg font-bold tracking-tight uppercase">Get the full app</span>
          <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">AI agents · video · billing</span>
        </span>
        <span className="border-2 border-foreground bg-[var(--signal)] px-2.5 py-1 font-mono text-sm font-bold whitespace-nowrap text-white">{price}</span>
      </span>
      <span className="m-1.5 grid size-11 shrink-0 place-items-center bg-[var(--signal)] text-white">
        <ShoppingBag className="size-5" aria-hidden />
      </span>
    </a>
  );
}
