import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/useAuth";
import { useUserOrders } from "@/hooks/useQueries";
import { OrderStatus } from "@/types";
import { Link } from "@tanstack/react-router";
import { Heart, LogOut, Package, User } from "lucide-react";
import { motion } from "motion/react";

const STATUS_COLORS: Record<string, string> = {
  [OrderStatus.Delivered]: "text-green-500",
  [OrderStatus.Shipped]: "text-blue-400",
  [OrderStatus.Processing]: "text-yellow-500",
  [OrderStatus.Pending]: "text-muted-foreground",
  [OrderStatus.Cancelled]: "text-destructive",
  [OrderStatus.Packed]: "text-purple-400",
};

export default function Account() {
  const { identity, logout } = useAuth();
  const { data: orders = [] } = useUserOrders();

  return (
    <div className="pt-20 min-h-screen bg-background" data-ocid="account.page">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-primary mb-2">
            My Profile
          </p>
          <h1 className="font-display text-3xl text-foreground">My Account</h1>
        </motion.div>

        {/* Profile card */}
        <div className="p-6 rounded-xl border border-border bg-card mb-6 flex items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center">
            <User className="w-8 h-8 text-primary" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-lg text-foreground">Welcome back</p>
            <p className="text-xs text-muted-foreground font-mono truncate">
              {identity?.getPrincipal().toString().slice(0, 30)}...
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={logout}
            className="ml-auto text-muted-foreground hover:text-destructive gap-2"
            data-ocid="account.logout_button"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </Button>
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Link to="/account/orders" data-ocid="account.orders_link">
            <div className="p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-smooth flex items-center gap-4">
              <Package className="w-6 h-6 text-primary" />
              <div>
                <p className="font-medium text-foreground">My Orders</p>
                <p className="text-xs text-muted-foreground">
                  {orders.length} orders
                </p>
              </div>
            </div>
          </Link>
          <Link to="/account/wishlist" data-ocid="account.wishlist_link">
            <div className="p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-smooth flex items-center gap-4">
              <Heart className="w-6 h-6 text-primary" />
              <div>
                <p className="font-medium text-foreground">Wishlist</p>
                <p className="text-xs text-muted-foreground">
                  Saved fragrances
                </p>
              </div>
            </div>
          </Link>
        </div>

        {/* Recent orders */}
        {orders.length > 0 && (
          <div data-ocid="account.recent_orders">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg text-foreground">
                Recent Orders
              </h2>
              <Link
                to="/account/orders"
                className="text-sm text-primary hover:text-primary/80 transition-smooth"
              >
                View all
              </Link>
            </div>
            <div className="space-y-3">
              {orders.slice(0, 3).map((order, i) => (
                <div
                  key={order.id.toString()}
                  className="p-4 rounded-xl border border-border bg-card"
                  data-ocid={`account.order.item.${i + 1}`}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">
                      Order #{order.id.toString()}
                    </p>
                    <span
                      className={`text-xs font-medium ${STATUS_COLORS[order.status] ?? "text-muted-foreground"}`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {order.items.length} item(s) · ₹
                    {Number(order.total).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
