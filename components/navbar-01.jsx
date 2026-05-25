"use client";

import { Button } from "@/components/ui/button";
import { useMediaQuery } from "@/hooks/use-media-query";
import { AnimatePresence, motion } from "motion/react";
import React, { useState } from "react";
import { KeyboardArrowDown } from "relume-icons";

const mainLinks = [
  { label: "Home", href: "/" },
  { label: "Why Choose Me", href: "/choose-us" },
  { label: "Reviews", href: "/page-3" },
  { label: "Contact", href: "/page-2" },
];

const serviceLinks = [
  { label: "Repairs", href: "/repair" },
  { label: "Painting", href: "/painting" },
  { label: "Flooring", href: "/flooring" },
  { label: "Safety & Mobility", href: "/safety-and-mobility" },
  { label: "Doors & Windows", href: "/doors-and-windows" },
  { label: "Carpentry", href: "/carpentry" },
];

const useRelume = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 991px)");

  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const toggleMobileDropdownMenu = () => setIsDropdownOpen((prev) => !prev);
  const openDesktopDropdownMenu = () => !isMobile && setIsDropdownOpen(true);
  const closeDesktopDropdownMenu = () => !isMobile && setIsDropdownOpen(false);

  return {
    toggleMobileMenu,
    toggleMobileDropdownMenu,
    openDesktopDropdownMenu,
    closeDesktopDropdownMenu,
    animateMobileMenu: isMobileMenuOpen ? "open" : "close",
    animateMobileMenuButtonSpan: isMobileMenuOpen ? ["open", "rotatePhase"] : "closed",
    animateDropdownMenu: isDropdownOpen ? "open" : "close",
    animateDropdownMenuIcon: isDropdownOpen ? "rotated" : "initial",
  };
};

export function Navbar1() {
  const useActive = useRelume();

  return (
    <section className="z-[999] flex w-full items-center bg-scheme-background lg:min-h-18 lg:px-[5%] scheme-4 alternate logo-alt">
      <div className="size-full lg:flex lg:items-center lg:justify-between">
        <div className="flex min-h-16 items-center justify-between px-[5%] md:min-h-18 lg:min-h-full lg:px-0">
          <a href="/" className="flex items-center gap-3" aria-label="Coastal Handyman Services home">
            <img
              src="/logo/logo-dark.svg"
              alt="Coastal Handyman Services"
              className="h-10 w-auto"
            />
          </a>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            className="-mr-2 flex size-12 flex-col items-center justify-center lg:hidden"
            onClick={useActive.toggleMobileMenu}
          >
            <motion.span
              className="my-[3px] h-0.5 w-6 bg-scheme-text"
              animate={useActive.animateMobileMenuButtonSpan}
              variants={{
                open: { translateY: 8, transition: { delay: 0.1 } },
                rotatePhase: { rotate: -45, transition: { delay: 0.2 } },
                closed: { translateY: 0, rotate: 0, transition: { duration: 0.2 } },
              }}
            />
            <motion.span
              className="my-[3px] h-0.5 w-6 bg-scheme-text"
              animate={useActive.animateMobileMenu}
              variants={{
                open: { width: 0, transition: { duration: 0.1 } },
                closed: { width: "1.5rem", transition: { delay: 0.3, duration: 0.2 } },
              }}
            />
            <motion.span
              className="my-[3px] h-0.5 w-6 bg-scheme-text"
              animate={useActive.animateMobileMenuButtonSpan}
              variants={{
                open: { translateY: -8, transition: { delay: 0.1 } },
                rotatePhase: { rotate: 45, transition: { delay: 0.2 } },
                closed: { translateY: 0, rotate: 0, transition: { duration: 0.2 } },
              }}
            />
          </button>
        </div>

        <motion.nav
          variants={{
            open: { height: "var(--height-open, auto)" },
            close: { height: "var(--height-closed, 0)" },
          }}
          initial="close"
          animate={useActive.animateMobileMenu}
          transition={{ duration: 0.4 }}
          className="overflow-hidden px-[5%] lg:flex lg:items-center lg:overflow-visible lg:px-0 lg:[--height-closed:auto] lg:[--height-open:auto]"
        >
          {mainLinks.slice(0, 2).map((link) => (
            <a key={link.href} href={link.href} className="block py-3 text-base first:pt-7 lg:px-4 lg:py-2 first:lg:pt-2">
              {link.label}
            </a>
          ))}

          <div
            className="relative"
            onMouseEnter={useActive.openDesktopDropdownMenu}
            onMouseLeave={useActive.closeDesktopDropdownMenu}
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-2 py-3 text-left text-base lg:flex-none lg:justify-start lg:px-4 lg:py-2"
              onClick={useActive.toggleMobileDropdownMenu}
            >
              Services
              <motion.span
                variants={{ rotated: { rotate: 180 }, initial: { rotate: 0 } }}
                animate={useActive.animateDropdownMenuIcon}
                transition={{ duration: 0.3 }}
              >
                <KeyboardArrowDown className="text-scheme-text" />
              </motion.span>
            </button>
            <AnimatePresence>
              <motion.div
                variants={{
                  open: { visibility: "visible", opacity: 1, display: "block", y: 0 },
                  close: { visibility: "hidden", opacity: 0, display: "none", y: "var(--y-close, 0%)" },
                }}
                animate={useActive.animateDropdownMenu}
                initial="close"
                exit="close"
                transition={{ duration: 0.2 }}
                className="bg-scheme-background lg:absolute lg:left-0 lg:top-full lg:z-50 lg:min-w-56 lg:border lg:border-scheme-border lg:p-2 lg:shadow-md lg:[--y-close:10%]"
              >
                {serviceLinks.map((link) => (
                  <a key={link.href} href={link.href} className="block py-3 pl-[5%] text-base lg:px-4 lg:py-2">
                    {link.label}
                  </a>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {mainLinks.slice(2).map((link) => (
            <a key={link.href} href={link.href} className="block py-3 text-base lg:px-4 lg:py-2">
              {link.label}
            </a>
          ))}

          <div className="mt-6 flex flex-col items-center gap-4 pb-6 lg:mt-0 lg:ml-4 lg:flex-row lg:pb-0">
            <Button title="Request a Quote" variant="secondary" size="sm" className="w-full" asChild>
              <a href="/page-2">Request a Quote</a>
            </Button>
            <Button title="Call Now" size="sm" className="w-full" asChild>
              <a href="tel:+15555550123">Call Now</a>
            </Button>
          </div>
        </motion.nav>
      </div>
    </section>
  );
}
