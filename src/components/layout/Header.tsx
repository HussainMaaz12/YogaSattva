"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/constants/navigation";
import { cn } from "@/lib/utils";

const MOBILE_MENU_ID = "mobile-navigation";

export function Header() {
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isLightHero =
    pathname === "/book" ||
    pathname === "/journal" ||
    pathname.startsWith("/journal/") ||
    pathname === "/philosophy" ||
    pathname === "/privacy" ||
    pathname === "/teachers" ||
    pathname === "/terms";

  // Smoothly transform background and text color based on scroll depth without React state thrashing
  const headerBg = useTransform(
    scrollY,
    [0, 150],
    ["rgba(250, 248, 245, 0)", "rgba(250, 248, 245, 1)"] // Transparent to bg-bg-primary
  );
  
  const headerBorder = useTransform(
    scrollY,
    [0, 50],
    ["rgba(228, 222, 213, 0)", "rgba(228, 222, 213, 0.5)"] // Transparent to border-border
  );

  const headerColor = useTransform(
    scrollY,
    [0, 50],
    [isLightHero ? "#1F1F1D" : "#FFFFFF", "#1F1F1D"] // White to text-text-primary
  );

  const buttonBorder = useTransform(scrollY, [0, 50], [isLightHero ? "rgba(31, 31, 29, 0.3)" : "rgba(255, 255, 255, 0.3)", "rgba(200, 169, 126, 0)"]);
  const buttonColor = useTransform(scrollY, [0, 50], [isLightHero ? "#1F1F1D" : "#FFFFFF", "#1F1F1D"]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 backdrop-blur-md shadow-subtle",
          isMobileMenuOpen ? "z-[110]" : "z-50"
        )}
        style={{ 
          backgroundColor: headerBg,
          borderBottomWidth: "1px",
          borderBottomStyle: "solid",
          borderBottomColor: headerBorder,
          color: headerColor
        }}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <Container size="full" className="px-6 md:px-10 lg:px-12 h-20 md:h-24 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="relative z-10 flex items-center group">
            <span className="font-display text-2xl md:text-3xl tracking-[0.25em] uppercase transition-opacity group-hover:opacity-80">
              YogaSattva
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10 relative z-10">
            {NAV_LINKS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "text-[10px] tracking-[0.2em] uppercase font-semibold hover:text-accent-gold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm px-1 py-0.5",
                    isActive && "text-accent-gold"
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-6 relative z-10">
            <motion.div
              style={{
                borderColor: buttonBorder,
                color: buttonColor,
              }}
              whileHover={{
                backgroundColor: "rgba(250, 248, 245, 0.1)", // Very subtle white wash on hover
              }}
              className="hidden md:inline-flex rounded-sm text-[10px] tracking-[0.2em] uppercase font-semibold transition-colors duration-500 border cursor-pointer"
            >
              <Link href="/membership" className="px-8 py-4 w-full h-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent">
                Member Portal
              </Link>
            </motion.div>
            
            <button 
              className="lg:hidden p-2 -mr-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm"
              onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
              aria-label={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
              aria-controls={MOBILE_MENU_ID}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </Container>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-[100] bg-bg-primary text-text-primary flex flex-col pt-32 px-6 pb-12 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${MOBILE_MENU_ID}-title`}
            id={MOBILE_MENU_ID}
          >
            <span id={`${MOBILE_MENU_ID}-title`} className="sr-only">
              Main navigation
            </span>
            <nav className="flex flex-col gap-8 mb-12" aria-label="Main navigation">
              {NAV_LINKS.map((link, i) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(`${link.href}/`));

                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "text-4xl font-display inline-block w-full focus:outline-none focus-visible:text-accent",
                        isActive && "text-accent-sage-dark"
                      )}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
            <div className="mt-auto">
              <Button asChild className="w-full rounded-full py-6 text-base bg-accent text-bg-dark font-medium">
                <Link href="/membership" onClick={() => setIsMobileMenuOpen(false)}>
                  Member Portal
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
