"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { NAV_LINKS } from "@/constants/navigation";

const PROGRAM_LINKS = [
  { label: "Reduce Stress", href: "/journeys?intent=mind-meditation" },
  { label: "Lose Weight", href: "/journeys?intent=weight-loss" },
  { label: "Heal & Recover", href: "/journeys?intent=healing-recovery" },
  { label: "Build Strength", href: "/journeys?intent=strength-flexibility" },
];

export function Footer() {
  const [isSubscribed, setIsSubscribed] = useState(false);

  return (
    <footer className="bg-bg-dark text-white border-t border-white/10">
      <Container size="lg" className="py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1.8fr] gap-12 lg:gap-16">
          <div>
            <Link href="/" className="font-display text-3xl tracking-[0.25em] uppercase inline-block mb-6">
              YogaSattva
            </Link>
            <p className="font-body text-sm text-white/55 leading-relaxed max-w-sm mb-8">
              A luxury yoga sanctuary for mindful movement, nervous system restoration, and guided personal practice.
            </p>

            <div className="flex flex-col gap-2 font-body text-sm text-white/55">
              <a href="mailto:hello@yogasattva.com" className="hover:text-accent-gold transition-colors">
                hello@yogasattva.com
              </a>
              <a href="tel:+12125550148" className="hover:text-accent-gold transition-colors">
                +1 212 555 0148
              </a>
              <span>14 Willow Street, New York</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <FooterGroup title="Explore" links={NAV_LINKS} />
            <FooterGroup title="Programs" links={PROGRAM_LINKS} />
            <FooterGroup
              title="Contact"
              links={[
                { label: "Book a Session", href: "/book" },
                { label: "Membership", href: "/membership" },
                { label: "Retreat Inquiry", href: "/book?type=retreat" },
                { label: "Private Guide", href: "/book?type=private" },
              ]}
            />

            <div>
              <h2 className="font-body text-[10px] uppercase tracking-[0.25em] font-semibold text-white/40 mb-5">
                Newsletter
              </h2>
              {isSubscribed ? (
                <div className="flex items-start gap-3 text-white/70">
                  <CheckCircle2 className="w-5 h-5 text-accent-gold shrink-0 mt-0.5" />
                  <p className="font-body text-sm leading-relaxed">
                    You are on the list. We will send only thoughtful practice notes.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    setIsSubscribed(true);
                  }}
                  className="flex flex-col gap-3"
                >
                  <label htmlFor="footer-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-email"
                    name="email"
                    type="email"
                    required
                    placeholder="Email address"
                    className="h-11 rounded-sm border border-white/15 bg-white/5 px-4 font-body text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                  <Button type="submit" variant="outline" className="border-white/20 text-white hover:bg-white hover:text-bg-dark">
                    Join
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 font-body text-[10px] uppercase tracking-[0.18em] text-white/35">
          <p>© 2026 YogaSattva. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="hover:text-accent-gold transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-accent-gold transition-colors">
              Terms
            </Link>
            <a href="https://www.instagram.com/" className="hover:text-accent-gold transition-colors">
              Instagram
            </a>
            <a href="https://www.youtube.com/" className="hover:text-accent-gold transition-colors">
              YouTube
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterGroup({
  title,
  links,
}: {
  title: string;
  links: Array<{ label?: string; name?: string; href: string }>;
}) {
  return (
    <nav aria-label={title}>
      <h2 className="font-body text-[10px] uppercase tracking-[0.25em] font-semibold text-white/40 mb-5">
        {title}
      </h2>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={`${title}-${link.href}-${link.label ?? link.name}`}>
            <Link
              href={link.href}
              className="font-body text-sm text-white/60 hover:text-accent-gold transition-colors"
            >
              {link.label ?? link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
