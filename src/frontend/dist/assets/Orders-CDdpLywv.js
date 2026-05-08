import { d as createLucideIcon, q as useUserOrders, j as jsxRuntimeExports, m as motion, X, c as Badge, S as Separator, O as OrderStatus } from "./index-eT9rvv6Z.js";
import { S as Skeleton } from "./skeleton-UIsMRMpd.js";
import { P as Package } from "./package-BSfoNfJy.js";
import { C as Clock } from "./clock-BWNQ_XIV.js";
import { C as CircleCheckBig } from "./circle-check-big-Bh0p225e.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
      key: "hh9hay"
    }
  ],
  ["path", { d: "m3.3 7 8.7 5 8.7-5", key: "g66t2b" }],
  ["path", { d: "M12 22V12", key: "d0xqtd" }]
];
const Box = createLucideIcon("box", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
  ["path", { d: "M15 18H9", key: "1lyqi6" }],
  [
    "path",
    {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i"
    }
  ],
  ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
];
const Truck = createLucideIcon("truck", __iconNode);
const STATUS_ICON = {
  [OrderStatus.Delivered]: CircleCheckBig,
  [OrderStatus.Shipped]: Truck,
  [OrderStatus.Processing]: Clock,
  [OrderStatus.Pending]: Clock,
  [OrderStatus.Packed]: Box,
  [OrderStatus.Cancelled]: X
};
const STATUS_COLOR = {
  [OrderStatus.Delivered]: "bg-green-500/15 text-green-500 border-green-500/25",
  [OrderStatus.Shipped]: "bg-blue-500/15 text-blue-400 border-blue-400/25",
  [OrderStatus.Processing]: "bg-yellow-500/15 text-yellow-500 border-yellow-500/25",
  [OrderStatus.Pending]: "bg-muted text-muted-foreground",
  [OrderStatus.Packed]: "bg-purple-500/15 text-purple-400 border-purple-400/25",
  [OrderStatus.Cancelled]: "bg-destructive/15 text-destructive border-destructive/25"
};
function Orders() {
  const { data: orders = [], isLoading } = useUserOrders();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-20 min-h-screen bg-background", "data-ocid": "orders.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 max-w-3xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        className: "mb-8",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.4em] uppercase text-primary mb-2", children: "Purchase History" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-foreground", children: "My Orders" })
        ]
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 rounded-xl bg-muted/20" }, i)) }) : orders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-20", "data-ocid": "orders.empty_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-16 h-16 text-muted-foreground mx-auto mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl text-foreground mb-2", children: "No orders yet" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Your order history will appear here" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: orders.map((order, i) => {
      const StatusIcon = STATUS_ICON[order.status] ?? Package;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: i * 0.07 },
          className: "p-5 rounded-xl border border-border bg-card",
          "data-ocid": `orders.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground", children: [
                  "Order #",
                  order.id.toString()
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: new Date(
                  Number(order.createdAt) / 1e6
                ).toLocaleDateString() })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  className: `text-xs ${STATUS_COLOR[order.status] ?? ""}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(StatusIcon, { className: "w-3 h-3 mr-1" }),
                    order.status
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50 mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1 mb-3", children: order.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex justify-between text-sm",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                    item.productName,
                    " (",
                    Number(item.sizeml),
                    "ml) ×",
                    Number(item.quantity)
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
                    "₹",
                    (Number(item.unitPrice) * Number(item.quantity)).toLocaleString()
                  ] })
                ]
              },
              `${item.productId}-${item.sizeml}`
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: order.paymentMethod }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-primary", children: [
                "₹",
                Number(order.total).toLocaleString()
              ] })
            ] })
          ]
        },
        order.id.toString()
      );
    }) })
  ] }) });
}
export {
  Orders as default
};
