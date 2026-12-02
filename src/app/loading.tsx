import Image from "next/image";
import { AppShell } from "@/components/layout/AppShell";
import { LOADING_PRINT } from "@/data/prints";

/**
 * Route-level loading state: a thin strip of a kolkata tram on its way, instead of a spinner.
 * It fades in only after 300ms, so a fast navigation never flashes it.
 */
const Loading = () => (
  <AppShell>
    <div className="flex min-h-[70vh] items-center justify-center px-6 pt-36 pb-20">
      <figure
        role="status"
        className="flex w-full max-w-2xl flex-col gap-3 animate-in fade-in fill-mode-both delay-300 duration-500 motion-reduce:animate-none"
      >
        <div className="relative aspect-[1920/620] overflow-hidden border border-foreground/10">
          <Image
            src={LOADING_PRINT.src}
            alt={LOADING_PRINT.alt}
            fill
            priority
            sizes="(min-width: 768px) 672px, 100vw"
            className="object-cover object-[center_80%]"
          />
        </div>
        <figcaption className="text-center font-mono text-[11px] text-foreground/60">
          loading · {LOADING_PRINT.caption}
        </figcaption>
      </figure>
    </div>
  </AppShell>
);

export default Loading;
