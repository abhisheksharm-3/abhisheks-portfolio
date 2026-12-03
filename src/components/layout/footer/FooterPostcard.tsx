"use client";

/** The letter's postcard: the footer's closing, written over a halftone print that rises out of the page. */
import Image from "next/image";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { PrintType } from "@/data/prints";
import { FOOTER_PRINTS } from "@/data/prints";

/** The same page always gets the same print, so it reads as that page's own and never flickers. */
const printFor = (pathname: string) => {
  const sum = [...pathname].reduce((total, char) => total + char.charCodeAt(0), 0);
  return FOOTER_PRINTS[sum % FOOTER_PRINTS.length];
};

/**
 * `dark` scopes the dark theme's tokens to the card, so the signature and every line on it stay light
 * over the print in either theme. Only the print fades into the page; the writing never does. The
 * backing keeps the page's own theme and fades in over the 220px above the card, so the
 * constellation is gone before the print begins and no edge shows where either starts.
 */
export const Postcard = ({
  print,
  children,
}: {
  print: PrintType;
  children: (print: PrintType) => ReactNode;
}) => (
  <div className="relative isolate">
    <div
      aria-hidden="true"
      className="fade-in-from-page absolute inset-x-0 -top-[220px] bottom-0 -z-20 bg-background"
    />
    <div aria-hidden="true" className="fade-in-from-page absolute inset-0 -z-10">
      <Image src={print.src} alt="" fill sizes="100vw" className="object-cover object-bottom" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 via-50% to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 via-12% to-transparent to-30%" />
    </div>
    <div className="dark mx-auto max-w-[2000px] px-6 pt-64 pb-7 text-foreground sm:px-8 lg:px-24 2xl:px-40">
      <p className="mb-6 font-mono text-[11px] text-foreground/60">{print.caption}, in halftone</p>
      {children(print)}
    </div>
  </div>
);

/** The postcard with this page's own print, handed to the writing so it can name the print's place. */
export const PagePostcard = ({ children }: { children: (print: PrintType) => ReactNode }) => (
  <Postcard print={printFor(usePathname())}>{children}</Postcard>
);
