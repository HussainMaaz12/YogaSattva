"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/container";

const CATEGORIES = ["All", "Wellness", "Meditation", "Nutrition", "Community"];

export function JournalCategories() {
  const [active, setActive] = useState("All");

  return (
    <div className="sticky top-20 z-40 bg-[#FDFBF7]/90 backdrop-blur-md border-y border-border/30 py-4 hidden md:block">
      <Container size="lg">
        <ul className="flex items-center justify-center gap-10">
          {CATEGORIES.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => setActive(cat)}
                className={`font-body text-[10px] uppercase tracking-[0.25em] font-semibold transition-colors duration-300 ${
                  active === cat
                    ? "text-accent-sage-dark"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
