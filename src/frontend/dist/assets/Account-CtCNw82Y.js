import { p as useAuth, q as useUserOrders, j as jsxRuntimeExports, m as motion, U as User, B as Button, L as Link, H as Heart, O as OrderStatus } from "./index-eT9rvv6Z.js";
import { L as LogOut } from "./log-out-BePqQDR0.js";
import { P as Package } from "./package-BSfoNfJy.js";
const STATUS_COLORS = {
  [OrderStatus.Delivered]: "text-green-500",
  [OrderStatus.Shipped]: "text-blue-400",
  [OrderStatus.Processing]: "text-yellow-500",
  [OrderStatus.Pending]: "text-muted-foreground",
  [OrderStatus.Cancelled]: "text-destructive",
  [OrderStatus.Packed]: "text-purple-400"
};
function Account() {
  const { identity, logout } = useAuth();
  const { data: orders = [] } = useUserOrders();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-20 min-h-screen bg-background", "data-ocid": "account.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 max-w-3xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        className: "mb-8",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.4em] uppercase text-primary mb-2", children: "My Profile" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-foreground", children: "My Account" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 rounded-xl border border-border bg-card mb-6 flex items-center gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-8 h-8 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg text-foreground", children: "Welcome back" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-mono truncate", children: [
          identity == null ? void 0 : identity.getPrincipal().toString().slice(0, 30),
          "..."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "ghost",
          size: "sm",
          onClick: logout,
          className: "ml-auto text-muted-foreground hover:text-destructive gap-2",
          "data-ocid": "account.logout_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4" }),
            " Sign Out"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account/orders", "data-ocid": "account.orders_link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-smooth flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-6 h-6 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: "My Orders" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            orders.length,
            " orders"
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account/wishlist", "data-ocid": "account.wishlist_link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-smooth flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-6 h-6 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: "Wishlist" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Saved fragrances" })
        ] })
      ] }) })
    ] }),
    orders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "account.recent_orders", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg text-foreground", children: "Recent Orders" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/account/orders",
            className: "text-sm text-primary hover:text-primary/80 transition-smooth",
            children: "View all"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: orders.slice(0, 3).map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "p-4 rounded-xl border border-border bg-card",
          "data-ocid": `account.order.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground", children: [
                "Order #",
                order.id.toString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-xs font-medium ${STATUS_COLORS[order.status] ?? "text-muted-foreground"}`,
                  children: order.status
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
              order.items.length,
              " item(s) · ₹",
              Number(order.total).toLocaleString()
            ] })
          ]
        },
        order.id.toString()
      )) })
    ] })
  ] }) });
}
export {
  Account as default
};
