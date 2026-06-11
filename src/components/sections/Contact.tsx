"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, Send, MapPin } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";

export function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi! I'm ${form.name} (${form.phone}). ${form.message}`;
    window.open(whatsappUrl(msg), "_blank");
    setSent(true);
    setForm({ name: "", phone: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };

  const links = [
    {
      icon: Phone,
      label: "Phone",
      value: siteConfig.phone,
      href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
      color: "text-green",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat now",
      href: whatsappUrl("Hi! I have a question."),
      color: "text-green",
    },
    {
      icon: Mail,
      label: "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      color: "text-orange",
    },
    {
      icon: MapPin,
      label: "Address",
      value: siteConfig.address,
      href: `https://maps.google.com/?q=${encodeURIComponent(siteConfig.address)}`,
      color: "text-red",
    },
  ];

  return (
    <section id="contact" className="section-pad bg-gradient-to-b from-yellow/10 via-orange/5 to-green/10">
      <div className="max-w-md mx-auto px-4">
        <FadeIn className="text-center mb-6">
          <span className="inline-block px-3 py-1 rounded-full bg-red/10 text-red text-xs font-bold mb-3">
            Contact
          </span>
          <h2 className="text-2xl font-bold mb-2">Get in Touch</h2>
          <p className="text-sm text-muted-foreground">
            Reach us on WhatsApp or fill the form below.
          </p>
        </FadeIn>

        <div className="flex flex-col gap-2.5 mb-5">
          {links.map(({ icon: Icon, label, value, href, color }) => (
            <FadeIn key={label}>
              <motion.a
                href={href}
                target={label === "Address" ? "_blank" : undefined}
                rel="noopener noreferrer"
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-white shadow-sm border border-green/10"
              >
                <Icon className={`w-5 h-5 shrink-0 ${color}`} />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="text-sm font-semibold truncate">{value}</p>
                </div>
              </motion.a>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-4 shadow-md border border-green/10"
          >
            <h3 className="text-base font-bold mb-4">Send a Message</h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-green/15 bg-muted text-sm focus:outline-none focus:ring-2 focus:ring-green/30"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-green/15 bg-muted text-sm focus:outline-none focus:ring-2 focus:ring-green/30"
              />
              <textarea
                placeholder="Your Message"
                required
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-green/15 bg-muted text-sm focus:outline-none focus:ring-2 focus:ring-green/30 resize-none"
              />
            </div>
            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              className="mt-4 flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-gradient-to-r from-green to-green-700 text-white font-bold text-sm shadow-lg shadow-green/30"
            >
              <Send className="w-4 h-4" />
              {sent ? "Opening WhatsApp..." : "Send via WhatsApp"}
            </motion.button>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
