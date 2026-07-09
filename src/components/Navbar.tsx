"use client";

import { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";

const links = ["Collection", "Notes", "About", "Testimonials", "Gallery"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-950/80 backdrop-blur-md border-b border-stone-800/50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2 text-amber-400">
          <Sparkles className="h-5 w-5" />
          <span className="text-lg font-semibold tracking-widest uppercase">
            Aura
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-sm tracking-wider text-stone-400 transition-colors hover:text-amber-300 uppercase"
            >
              {l}
            </a>
          ))}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-stone-400 hover:text-amber-300"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-stone-800 bg-stone-950 px-6 py-4">
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-sm tracking-wider text-stone-400 transition-colors hover:text-amber-300 uppercase"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
