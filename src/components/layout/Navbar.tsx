"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, whatsappUrl } from "@/lib/data";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-2"
          : "bg-gradient-to-b from-black/40 to-transparent py-3"
      )}
    >
      <nav
        className="max-w-md mx-auto px-4 flex items-center justify-between"
        aria-label="Main navigation"
      >
        <a href="#home">
          <Logo size="sm" />
        </a>

        <div className="flex items-center gap-2">
          <motion.a
            href={whatsappUrl("Hi! I'd like to order.")}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.95 }}
            className="px-3 py-1.5 rounded-full bg-green text-white text-xs font-bold shadow-md"
          >
            Order
          </motion.a>
          <button
            className="w-9 h-9 flex items-center justify-center rounded-full bg-white/20 backdrop-blur"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? (
              <X className={cn("w-5 h-5", scrolled ? "text-foreground" : "text-white")} />
            ) : (
              <Menu className={cn("w-5 h-5", scrolled ? "text-foreground" : "text-white")} />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-4 mt-2 bg-white rounded-2xl shadow-xl overflow-hidden border border-green/10"
          >
            <ul className="p-3 flex flex-col gap-0.5">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 px-4 rounded-xl text-sm font-semibold active:bg-green/10"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
