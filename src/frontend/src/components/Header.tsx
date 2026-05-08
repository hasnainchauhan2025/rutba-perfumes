import SearchBar from "@/components/SearchBar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { Link } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/shop?category=collection" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Find Your Scent", href: "/quiz" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { itemCount } = useCart();
  const { isAuthenticated, isAdmin } = useAuth();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled
          ? "bg-card/95 backdrop-blur-md border-b border-border shadow-luxury"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0" data-ocid="header.logo_link">
          <span className="font-display text-2xl md:text-3xl tracking-[0.25em] text-primary font-bold">
            RUTBA
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-smooth relative group"
              data-ocid={`header.nav_${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover:w-full transition-smooth" />
            </Link>
          ))}
          {isAdmin && (
            <Link
              to="/admin"
              className="text-sm tracking-widest uppercase text-primary hover:text-primary/80 transition-smooth"
              data-ocid="header.nav_admin_link"
            >
              Admin
            </Link>
          )}
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSearchOpen(true)}
            className="text-muted-foreground hover:text-primary"
            aria-label="Open search"
            data-ocid="header.search_button"
          >
            <Search className="w-5 h-5" />
          </Button>

          <Link to="/account/wishlist" data-ocid="header.wishlist_link">
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-primary"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
            </Button>
          </Link>

          <Link
            to={isAuthenticated ? "/account" : "/account"}
            data-ocid="header.account_link"
          >
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-primary"
              aria-label="Account"
            >
              <User className="w-5 h-5" />
            </Button>
          </Link>

          <Link to="/cart" data-ocid="header.cart_link">
            <Button
              variant="ghost"
              size="icon"
              className="relative text-muted-foreground hover:text-primary"
              aria-label={`Cart, ${itemCount} items`}
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-xs bg-primary text-primary-foreground">
                  {itemCount}
                </Badge>
              )}
            </Button>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-muted-foreground hover:text-primary"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            data-ocid="header.mobile_menu_button"
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 bg-card/98 backdrop-blur-md border-b border-border p-4 shadow-elevated"
          >
            <div className="container mx-auto flex items-center gap-3">
              <div className="flex-1">
                <SearchBar autoFocus onClose={() => setSearchOpen(false)} />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                data-ocid="header.search_close_button"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/95 backdrop-blur-md z-50 flex flex-col"
            data-ocid="header.mobile_menu"
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="font-display text-2xl tracking-[0.25em] text-primary font-bold">
                RUTBA
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                data-ocid="header.mobile_menu_close_button"
              >
                <X className="w-6 h-6" />
              </Button>
            </div>
            <nav className="flex-1 flex flex-col gap-1 p-6">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    to={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-4 text-xl font-display tracking-widest uppercase text-foreground border-b border-border/50 hover:text-primary transition-smooth"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="block py-4 text-xl font-display tracking-widest uppercase text-primary border-b border-border/50"
                >
                  Admin Panel
                </Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
