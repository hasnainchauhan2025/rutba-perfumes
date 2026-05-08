import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const FOOTER_LINKS = {
  Shop: [
    { label: "All Fragrances", href: "/shop" },
    { label: "New Arrivals", href: "/shop?sort=newest" },
    { label: "Best Sellers", href: "/shop?filter=bestseller" },
    { label: "Limited Edition", href: "/shop?filter=limited" },
  ],
  "Customer Care": [
    { label: "Find Your Scent", href: "/quiz" },
    { label: "My Account", href: "/account" },
    { label: "Order Tracking", href: "/account/orders" },
    { label: "Wishlist", href: "/account/wishlist" },
  ],
  Company: [
    { label: "Our Story", href: "/about" },
    { label: "Craftsmanship", href: "/about#craft" },
    { label: "Sustainability", href: "/about#sustainability" },
    { label: "Contact", href: "/about#contact" },
  ],
};

const SOCIAL_LINKS = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Subscribed!", {
      description: "You'll receive exclusive fragrance updates.",
    });
    setEmail("");
  };

  return (
    <footer className="bg-card border-t border-border mt-auto">
      {/* Newsletter */}
      <div className="border-b border-border/50">
        <div className="container mx-auto px-4 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg tracking-widest uppercase text-primary mb-1">
              Join the Inner Circle
            </p>
            <p className="text-sm text-muted-foreground">
              Exclusive offers, new launches, and fragrance stories
            </p>
          </div>
          <form
            onSubmit={handleSubscribe}
            className="flex gap-2 w-full md:w-auto"
            data-ocid="footer.newsletter_form"
          >
            <Input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-background border-border focus:border-primary min-w-64"
              aria-label="Newsletter email"
              data-ocid="footer.newsletter_input"
            />
            <Button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest"
              data-ocid="footer.newsletter_submit_button"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </div>

      {/* Links */}
      <div className="container mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <Link to="/">
            <span className="font-display text-3xl tracking-[0.3em] text-primary font-bold">
              RUTBA
            </span>
          </Link>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-48">
            Luxury fragrances inspired by the royal heritage of the Arab world
            and the sophistication of European perfumery.
          </p>
          <div className="flex items-center gap-3 mt-5">
            {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary transition-smooth"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {Object.entries(FOOTER_LINKS).map(([section, links]) => (
          <div key={section}>
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">
              {section}
            </p>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-foreground/70 hover:text-primary transition-smooth"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Separator className="bg-border/50" />

      <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>© {new Date().getFullYear()} RUTBA. All rights reserved.</span>
        <span>
          Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </span>
      </div>
    </footer>
  );
}
