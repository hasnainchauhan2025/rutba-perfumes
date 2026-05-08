import AdminLayout from "@/components/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminOrders, useUpdateOrderStatus } from "@/hooks/useQueries";
import { OrderStatus } from "@/types";
import type { Order } from "@/types";
import { Download, ShoppingCart } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const STATUS_COLORS: Record<string, string> = {
  [OrderStatus.Delivered]: "bg-green-500/15 text-green-500 border-green-500/25",
  [OrderStatus.Shipped]: "bg-blue-500/15 text-blue-400 border-blue-400/25",
  [OrderStatus.Processing]:
    "bg-yellow-500/15 text-yellow-500 border-yellow-500/25",
  [OrderStatus.Pending]: "bg-muted text-muted-foreground",
  [OrderStatus.Packed]: "bg-purple-500/15 text-purple-400 border-purple-400/25",
  [OrderStatus.Cancelled]:
    "bg-destructive/15 text-destructive border-destructive/25",
};

function exportCsv(orders: Order[]) {
  const rows = [
    ["Order ID", "Customer", "Date", "Items", "Total", "Status"].join(","),
    ...orders.map((o) =>
      [
        `#${o.id}`,
        o.shippingAddress.fullName,
        new Date(Number(o.createdAt)).toLocaleDateString(),
        o.items.length,
        Number(o.total),
        o.status,
      ].join(","),
    ),
  ].join("\n");
  const blob = new Blob([rows], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "rutba-orders.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminOrders() {
  const { data: orders = [], isLoading } = useAdminOrders();
  const updateStatus = useUpdateOrderStatus();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  return (
    <AdminLayout>
      <div
        className="p-8 min-h-screen bg-background"
        data-ocid="admin_orders.page"
      >
        <div className="flex items-center justify-between mb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-xs tracking-[0.4em] uppercase text-primary mb-2">
              Operations
            </p>
            <h1 className="font-display text-3xl text-foreground">
              All Orders
            </h1>
          </motion.div>
          {orders.length > 0 && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => exportCsv(orders)}
              className="border-border hover:border-primary gap-2 text-xs tracking-widest"
              data-ocid="admin_orders.export_button"
            >
              <Download className="w-3.5 h-3.5" /> Export CSV
            </Button>
          )}
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-16 rounded-xl bg-muted/20" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div
            className="text-center py-20"
            data-ocid="admin_orders.empty_state"
          >
            <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="font-display text-xl text-foreground mb-2">
              No orders yet
            </h2>
          </div>
        ) : (
          <div className="rounded-xl border border-border overflow-hidden">
            <table className="w-full">
              <thead className="bg-card">
                <tr>
                  {[
                    "Order",
                    "Customer",
                    "Date",
                    "Total",
                    "Status",
                    "Update",
                    "",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs tracking-widest uppercase text-muted-foreground first:pl-5"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map((order: Order, i: number) => (
                  <tr
                    key={order.id.toString()}
                    className="border-t border-border hover:bg-muted/10 transition-smooth"
                    data-ocid={`admin_orders.item.${i + 1}`}
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-foreground">
                        #{order.id.toString()}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {order.items.length} item(s)
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm text-foreground">
                        {order.shippingAddress.fullName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {order.shippingAddress.city},{" "}
                        {order.shippingAddress.country}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-xs text-muted-foreground">
                      {new Date(Number(order.createdAt)).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-medium text-primary">
                        ₹{Number(order.total).toLocaleString()}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <Badge
                        className={`text-xs ${STATUS_COLORS[order.status] ?? ""}`}
                      >
                        {order.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-4">
                      <Select
                        value={order.status}
                        onValueChange={(v) =>
                          updateStatus.mutate({
                            id: order.id,
                            status: v as OrderStatus,
                          })
                        }
                      >
                        <SelectTrigger
                          className="w-32 h-8 text-xs border-border"
                          data-ocid={`admin_orders.status_select.${i + 1}`}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.values(OrderStatus).map((s) => (
                            <SelectItem key={s} value={s}>
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="px-4 py-4">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedOrder(order)}
                        className="text-xs text-muted-foreground hover:text-primary h-7"
                        data-ocid={`admin_orders.view_button.${i + 1}`}
                      >
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order detail modal */}
      <Dialog
        open={!!selectedOrder}
        onOpenChange={(v) => !v && setSelectedOrder(null)}
      >
        <DialogContent
          className="bg-card border-border max-w-lg"
          data-ocid="admin_orders.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground">
              Order #{selectedOrder?.id.toString()}
            </DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4 py-2 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-muted/10">
                  <p className="text-xs text-muted-foreground mb-1">Status</p>
                  <Badge
                    className={`text-xs ${STATUS_COLORS[selectedOrder.status] ?? ""}`}
                  >
                    {selectedOrder.status}
                  </Badge>
                </div>
                <div className="p-3 rounded-lg bg-muted/10">
                  <p className="text-xs text-muted-foreground mb-1">Payment</p>
                  <p className="text-sm text-foreground">
                    {selectedOrder.paymentMethod}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-muted/10">
                  <p className="text-xs text-muted-foreground mb-1">Date</p>
                  <p className="text-sm text-foreground">
                    {new Date(Number(selectedOrder.createdAt)).toLocaleString()}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-muted/10">
                  <p className="text-xs text-muted-foreground mb-1">Total</p>
                  <p className="text-sm font-medium text-primary">
                    ₹{Number(selectedOrder.total).toLocaleString()}
                  </p>
                </div>
              </div>

              <Separator className="bg-border" />

              <div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2">
                  Items
                </p>
                <div className="space-y-2">
                  {selectedOrder.items.map((item) => (
                    <div
                      key={`${item.productId}-${item.sizeml}`}
                      className="flex items-center justify-between text-sm py-1"
                    >
                      <span className="text-foreground">
                        {item.productName}{" "}
                        <span className="text-xs text-muted-foreground">
                          ({Number(item.sizeml)}ml × {Number(item.quantity)})
                        </span>
                      </span>
                      <span className="text-primary">
                        ₹
                        {(
                          Number(item.unitPrice) * Number(item.quantity)
                        ).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator className="bg-border" />

              <div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2">
                  Shipping Address
                </p>
                <div className="text-sm text-foreground space-y-0.5">
                  <p className="font-medium">
                    {selectedOrder.shippingAddress.fullName}
                  </p>
                  <p className="text-muted-foreground">
                    {selectedOrder.shippingAddress.addressLine1}
                  </p>
                  {selectedOrder.shippingAddress.addressLine2 && (
                    <p className="text-muted-foreground">
                      {selectedOrder.shippingAddress.addressLine2}
                    </p>
                  )}
                  <p className="text-muted-foreground">
                    {selectedOrder.shippingAddress.city},{" "}
                    {selectedOrder.shippingAddress.state}{" "}
                    {selectedOrder.shippingAddress.postalCode}
                  </p>
                  <p className="text-muted-foreground">
                    {selectedOrder.shippingAddress.country}
                  </p>
                  <p className="text-muted-foreground">
                    📞 {selectedOrder.shippingAddress.phone}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-sm pt-1">
                <div className="text-muted-foreground">
                  Subtotal: ₹{Number(selectedOrder.subtotal).toLocaleString()}
                </div>
                <div className="text-muted-foreground">
                  Tax: ₹{Number(selectedOrder.tax).toLocaleString()}
                </div>
                <div className="text-muted-foreground">
                  Discount: ₹{Number(selectedOrder.discount).toLocaleString()}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
