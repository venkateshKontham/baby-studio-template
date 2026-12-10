"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { ThemeSelector } from "@/components/theme/theme-selector";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { footerNav, mainNav } from "@/config/site";
import { cn } from "@/lib/utils";

import { Logo } from "./logo";

const photographyLinks = footerNav[0]?.links ?? [];

/** Slide-over navigation for small screens (Radix Dialog: focus trap, Escape, scroll lock). */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open menu"
          data-testid="mobile-menu-button"
        >
          <Menu className="size-6" />
        </Button>
      </DialogTrigger>
      <DialogContent
        className="inset-y-0 right-0 flex w-[min(24rem,100vw)] flex-col overflow-y-auto bg-background p-6 shadow-2xl data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:animate-in data-[state=open]:slide-in-from-right"
        data-testid="mobile-menu"
      >
        <div className="flex items-center justify-between">
          <Logo onNavigate={close} />
          <DialogClose asChild>
            <Button variant="ghost" size="icon" aria-label="Close menu">
              <X className="size-6" />
            </Button>
          </DialogClose>
        </div>
        <DialogTitle className="sr-only">Site menu</DialogTitle>
        <DialogDescription className="sr-only">
          Navigate to a page or change the website theme.
        </DialogDescription>

        <nav aria-label="Mobile" className="mt-8">
          <ul className="flex flex-col">
            {[{ label: "Home", href: "/" }, ...mainNav, { label: "FAQ", href: "/faq" }].map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block border-b border-border py-3.5 font-display text-2xl transition-colors hover:text-primary",
                      active && "text-primary",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="eyebrow mt-8">Photography</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
            {photographyLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto flex flex-col gap-4 pt-8">
          <ThemeSelector className="w-full justify-start" />
          <Button asChild size="lg" onClick={close}>
            <Link href="/booking">Book a Photoshoot</Link>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
