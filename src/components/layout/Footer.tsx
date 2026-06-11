import { siteConfig, navLinks } from "@/lib/data";
import { Logo } from "@/components/ui/Logo";
import { Phone, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-md mx-auto px-4 py-10">
        <Logo className="mb-4 [&_span]:text-background [&_span:last-child]:text-yellow" />
        <p className="text-xs text-background/70 italic mb-5">{siteConfig.tagline}</p>

        <div className="grid grid-cols-2 gap-4 mb-6 text-xs">
          <div>
            <p className="font-bold text-yellow mb-2">Links</p>
            <ul className="space-y-1.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-yellow transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold text-yellow mb-2">Contact</p>
            <ul className="space-y-2 text-background/70">
              <li className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-green shrink-0" />
                {siteConfig.phone}
              </li>
              <li className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-orange shrink-0 mt-0.5" />
                Padmarao Nagar
              </li>
              <li className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-red shrink-0" />
                6 AM – 11 AM
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-background/10 flex flex-col gap-2 text-xs text-background/50 text-center">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}</p>
          <a
            href={`https://instagram.com/${siteConfig.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-yellow"
          >
            @{siteConfig.instagram}
          </a>
        </div>
      </div>
    </footer>
  );
}
