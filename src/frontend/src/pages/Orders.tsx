import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useUserOrders } from "@/hooks/useQueries";
import { OrderStatus } from "@/types";
import { Box, CheckCircle, Clock, Package, Truck, X } from "lucide-react";
import { motion } from "motion/react";

const STATUS_ICON: Record<string, typeof Package> = {
  [OrderStatus.Delivered]: CheckCircle,
  [OrderStatus.Shipped]: Truck,
  [OrderStatus.Processing]: Clock,
  [OrderStatus.Pending]: Clock,
  [OrderStatus.Packed]: Box,
  [OrderStatus.Cancelled]: X,
};

const STATUS_COLOR: Record<string, string> = {
  [OrderStatus.Delivered]: "bg-green-500/15 text-green-500 border-green-500/25",
  [OrderStatus.Shipped]: "bg-blue-500/15 text-blue-400 border-blue-400/25",
  [OrderStatus.Processing]:
    "bg-yellow-500/15 text-yellow-500 border-yellow-500/25",
  [OrderStatus.Pending]: "bg-muted text-muted-foreground",
  [OrderStatus.Packed]: "bg-purple-500/15 text-purple-400 border-purple-400/25",
  [OrderStatus.Cancelled]:
    "bg-destructive/15 text-destructive border-destructive/25",
};

export default function Orders() {
  const { data: orders = [], isLoading } = useUserOrders();

  return (
    <div className="pt-20 min-h-screen bg-background" data-ocid="orders.page">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-primary mb-2">
            Purchase History
          </p>
          <h1 className="font-display text-3xl text-foreground">My Orders</h1>
        </motion.div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-32 rounded-xl bg-muted/20" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20" data-ocid="orders.empty_state">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="font-display text-xl text-foreground mb-2">
              No orders yet
            </h2>
            <p className="text-muted-foreground">
              Your order history will appear here
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => {
              const StatusIcon = STATUS_ICON[order.status] ?? Package;
              return (
                <motion.div
                  key={order.id.toString()}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="p-5 rounded-xl border border-border bg-card"
                  data-ocid={`orders.item.${i + 1}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Order #{order.id.toString()}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {new Date(
                          Number(order.createdAt) / 1_000_000,
                        ).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge
                      className={`text-xs ${STATUS_COLOR[order.status] ?? ""}`}
                    >
                      <StatusIcon className="w-3 h-3 mr-1" />
                      {order.status}
                    </Badge>
                  </div>
                  <Separator className="bg-border/50 mb-3" />
                  <div className="space-y-1 mb-3">
                    {order.items.map((item) => (
                      <div
                        key={`${item.productId}-${item.sizeml}`}
                        className="flex justify-between text-sm"
                      >
                        <span className="text-muted-foreground">
                          {item.productName} ({Number(item.sizeml)}ml) ×
                          {Number(item.quantity)}
                        </span>
                        <span className="text-foreground">
                          ₹
                          {(
                            Number(item.unitPrice) * Number(item.quantity)
                          ).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-muted-foreground">
                      {order.paymentMethod}
                    </span>
                    <span className="font-medium text-primary">
                      ₹{Number(order.total).toLocaleString()}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
