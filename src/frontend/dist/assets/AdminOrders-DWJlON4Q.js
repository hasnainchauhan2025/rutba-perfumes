import { d as createLucideIcon, F as useAdminOrders, G as useUpdateOrderStatus, r as reactExports, j as jsxRuntimeExports, m as motion, B as Button, c as Badge, O as OrderStatus, S as Separator } from "./index-eT9rvv6Z.js";
import { A as AdminLayout, S as ShoppingCart } from "./AdminLayout-BAMPO3xn.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-D7GNRDHw.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Bb1tjxkt.js";
import { S as Skeleton } from "./skeleton-UIsMRMpd.js";
import "./package-BSfoNfJy.js";
import "./sparkles-h04XywIC.js";
import "./log-out-BePqQDR0.js";
import "./index-CG4Q1tSU.js";
import "./Combination-C_-ikuwp.js";
import "./index-C3Fs6ZZ4.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode);
const STATUS_COLORS = {
  [OrderStatus.Delivered]: "bg-green-500/15 text-green-500 border-green-500/25",
  [OrderStatus.Shipped]: "bg-blue-500/15 text-blue-400 border-blue-400/25",
  [OrderStatus.Processing]: "bg-yellow-500/15 text-yellow-500 border-yellow-500/25",
  [OrderStatus.Pending]: "bg-muted text-muted-foreground",
  [OrderStatus.Packed]: "bg-purple-500/15 text-purple-400 border-purple-400/25",
  [OrderStatus.Cancelled]: "bg-destructive/15 text-destructive border-destructive/25"
};
function exportCsv(orders) {
  const rows = [
    ["Order ID", "Customer", "Date", "Items", "Total", "Status"].join(","),
    ...orders.map(
      (o) => [
        `#${o.id}`,
        o.shippingAddress.fullName,
        new Date(Number(o.createdAt)).toLocaleDateString(),
        o.items.length,
        Number(o.total),
        o.status
      ].join(",")
    )
  ].join("\n");
  const blob = new Blob([rows], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "rutba-orders.csv";
  a.click();
  URL.revokeObjectURL(url);
}
function AdminOrders() {
  const { data: orders = [], isLoading } = useAdminOrders();
  const updateStatus = useUpdateOrderStatus();
  const [selectedOrder, setSelectedOrder] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-8 min-h-screen bg-background",
        "data-ocid": "admin_orders.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.4em] uppercase text-primary mb-2", children: "Operations" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-foreground", children: "All Orders" })
                ]
              }
            ),
            orders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: () => exportCsv(orders),
                className: "border-border hover:border-primary gap-2 text-xs tracking-widest",
                "data-ocid": "admin_orders.export_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5" }),
                  " Export CSV"
                ]
              }
            )
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-xl bg-muted/20" }, i)) }) : orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-20",
              "data-ocid": "admin_orders.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-16 h-16 text-muted-foreground mx-auto mb-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl text-foreground mb-2", children: "No orders yet" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: [
              "Order",
              "Customer",
              "Date",
              "Total",
              "Status",
              "Update",
              ""
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "px-4 py-3 text-left text-xs tracking-widest uppercase text-muted-foreground first:pl-5",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: orders.map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-t border-border hover:bg-muted/10 transition-smooth",
                "data-ocid": `admin_orders.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-5 py-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground", children: [
                      "#",
                      order.id.toString()
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      order.items.length,
                      " item(s)"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground", children: order.shippingAddress.fullName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      order.shippingAddress.city,
                      ",",
                      " ",
                      order.shippingAddress.country
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4 text-xs text-muted-foreground", children: new Date(Number(order.createdAt)).toLocaleDateString() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-primary", children: [
                    "₹",
                    Number(order.total).toLocaleString()
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      className: `text-xs ${STATUS_COLORS[order.status] ?? ""}`,
                      children: order.status
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: order.status,
                      onValueChange: (v) => updateStatus.mutate({
                        id: order.id,
                        status: v
                      }),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SelectTrigger,
                          {
                            className: "w-32 h-8 text-xs border-border",
                            "data-ocid": `admin_orders.status_select.${i + 1}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: Object.values(OrderStatus).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s)) })
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      size: "sm",
                      onClick: () => setSelectedOrder(order),
                      className: "text-xs text-muted-foreground hover:text-primary h-7",
                      "data-ocid": `admin_orders.view_button.${i + 1}`,
                      children: "View"
                    }
                  ) })
                ]
              },
              order.id.toString()
            )) })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!selectedOrder,
        onOpenChange: (v) => !v && setSelectedOrder(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "bg-card border-border max-w-lg",
            "data-ocid": "admin_orders.dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-foreground", children: [
                "Order #",
                selectedOrder == null ? void 0 : selectedOrder.id.toString()
              ] }) }),
              selectedOrder && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2 max-h-[70vh] overflow-y-auto", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-lg bg-muted/10", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Status" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        className: `text-xs ${STATUS_COLORS[selectedOrder.status] ?? ""}`,
                        children: selectedOrder.status
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-lg bg-muted/10", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Payment" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground", children: selectedOrder.paymentMethod })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-lg bg-muted/10", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Date" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground", children: new Date(Number(selectedOrder.createdAt)).toLocaleString() })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-lg bg-muted/10", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Total" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-primary", children: [
                      "₹",
                      Number(selectedOrder.total).toLocaleString()
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-widest uppercase text-muted-foreground mb-2", children: "Items" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: selectedOrder.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center justify-between text-sm py-1",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
                          item.productName,
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                            "(",
                            Number(item.sizeml),
                            "ml × ",
                            Number(item.quantity),
                            ")"
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
                          "₹",
                          (Number(item.unitPrice) * Number(item.quantity)).toLocaleString()
                        ] })
                      ]
                    },
                    `${item.productId}-${item.sizeml}`
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-widest uppercase text-muted-foreground mb-2", children: "Shipping Address" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-foreground space-y-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: selectedOrder.shippingAddress.fullName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: selectedOrder.shippingAddress.addressLine1 }),
                    selectedOrder.shippingAddress.addressLine2 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: selectedOrder.shippingAddress.addressLine2 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                      selectedOrder.shippingAddress.city,
                      ",",
                      " ",
                      selectedOrder.shippingAddress.state,
                      " ",
                      selectedOrder.shippingAddress.postalCode
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: selectedOrder.shippingAddress.country }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                      "📞 ",
                      selectedOrder.shippingAddress.phone
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 text-sm pt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
                    "Subtotal: ₹",
                    Number(selectedOrder.subtotal).toLocaleString()
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
                    "Tax: ₹",
                    Number(selectedOrder.tax).toLocaleString()
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-muted-foreground", children: [
                    "Discount: ₹",
                    Number(selectedOrder.discount).toLocaleString()
                  ] })
                ] })
              ] })
            ]
          }
        )
      }
    )
  ] });
}
export {
  AdminOrders as default
};
