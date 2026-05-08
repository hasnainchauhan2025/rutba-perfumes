import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/useCart";
import { Link, useLocation } from "@tanstack/react-router";
import { Heart, Home, ShoppingBag, User } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Shop", href: "/shop", icon: ShoppingBag },
  { label: "Wishlist", href: "/account/wishlist", icon: Heart },
  { label: "Account", href: "/account", icon: User },
];

export default function MobileNav() {
  const { itemCount } = useCart();
  const location = useLocation();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-card/95 backdrop-blur-md border-t border-border"
      aria-label="Mobile navigation"
    >
      <div className="flex items-center justify-around h-16 px-2">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive = location.pathname === href;
          return (
            <Link
              key={href}
              to={href}
              className="flex flex-col items-center gap-1 py-2 px-4 min-w-0"
              data-ocid={`mobile_nav.${label.toLowerCase()}_link`}
            >
              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-smooth ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`}
                />
                {label === "Shop" && itemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 w-4 h-4 p-0 flex items-center justify-center text-[10px] bg-primary text-primary-foreground">
                    {itemCount}
                  </Badge>
                )}
              </div>
              <span
                className={`text-[10px] tracking-wider uppercase ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
