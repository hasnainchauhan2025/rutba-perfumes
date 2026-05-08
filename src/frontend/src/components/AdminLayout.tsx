import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Package,
  ShoppingCart,
  Sparkles,
  Tag,
} from "lucide-react";
import { type ReactNode, useState } from "react";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { label: "Popups", href: "/admin/popups", icon: Sparkles },
  { label: "Coupons", href: "/admin/coupons", icon: Tag },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { logout, identity } = useAuth();
  const { location } = useRouterState();
  const [collapsed, setCollapsed] = useState(false);

  const principalStr = identity?.getPrincipal().toText() ?? "";
  const shortId = principalStr
    ? `${principalStr.slice(0, 5)}…${principalStr.slice(-3)}`
    : "Admin";

  return (
    <div
      className="flex min-h-screen bg-background"
      data-ocid="admin_layout.page"
    >
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full z-40 flex flex-col border-r border-border transition-all duration-300",
          "bg-[oklch(0.10_0_0)]",
          collapsed ? "w-16" : "w-60",
        )}
      >
        {/* Brand */}
        <div
          className={cn(
            "flex items-center h-16 border-b border-border px-4 gap-3 shrink-0",
            collapsed && "justify-center px-0",
          )}
        >
          <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0">
            <span className="font-display text-primary text-xs font-bold">
              R
            </span>
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="font-display text-sm text-foreground tracking-widest">
                RUTBA
              </p>
              <p className="text-[10px] text-primary tracking-[0.3em] uppercase">
                Admin
              </p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 overflow-y-auto">
          <ul className="space-y-1 px-2">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/admin"
                  ? location.pathname === "/admin"
                  : location.pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    data-ocid={`admin_layout.nav_${item.label.toLowerCase()}_link`}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200",
                      collapsed && "justify-center px-0 py-3",
                      isActive
                        ? "bg-primary/15 text-primary border border-primary/25"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/20",
                    )}
                  >
                    <item.icon
                      className={cn(
                        "shrink-0",
                        collapsed ? "w-5 h-5" : "w-4 h-4",
                        isActive && "text-primary",
                      )}
                    />
                    {!collapsed && (
                      <span className="tracking-wide">{item.label}</span>
                    )}
                    {!collapsed && isActive && (
                      <ChevronRight className="w-3 h-3 ml-auto text-primary/60" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom: user + logout */}
        <div className="border-t border-border p-3 space-y-1 shrink-0">
          {!collapsed && (
            <div className="px-2 py-1.5 mb-1">
              <p className="text-[10px] text-muted-foreground tracking-widest uppercase">
                Signed in as
              </p>
              <p className="text-xs font-mono text-foreground truncate">
                {shortId}
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={() => logout()}
            data-ocid="admin_layout.logout_button"
            className={cn(
              "w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-200",
              collapsed && "justify-center px-0",
            )}
          >
            <LogOut
              className={cn("shrink-0", collapsed ? "w-5 h-5" : "w-4 h-4")}
            />
            {!collapsed && <span className="tracking-wide">Logout</span>}
          </button>
        </div>

        {/* Collapse toggle */}
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          data-ocid="admin_layout.collapse_toggle"
          className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary transition-colors z-50"
        >
          <ChevronRight
            className={cn(
              "w-3 h-3 transition-transform",
              collapsed && "rotate-180",
            )}
          />
        </button>
      </aside>

      {/* Main content */}
      <main
        className={cn(
          "flex-1 min-h-screen transition-all duration-300",
          collapsed ? "ml-16" : "ml-60",
        )}
      >
        {children}
      </main>
    </div>
  );
}
