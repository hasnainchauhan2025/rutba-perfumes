import { i as useCart, j as jsxRuntimeExports, m as motion, k as ShoppingBag, L as Link, B as Button, S as Separator } from "./index-eT9rvv6Z.js";
import { S as Skeleton } from "./skeleton-UIsMRMpd.js";
import { P as Package } from "./package-BSfoNfJy.js";
import { T as Trash2 } from "./trash-2-BO1qwTKv.js";
import { A as ArrowRight } from "./arrow-right-CyikXfQM.js";
function Cart() {
  const { cart, isLoading, subtotal, removeFromCart, updateCartItem } = useCart();
  const items = (cart == null ? void 0 : cart.items) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-20 min-h-screen bg-background", "data-ocid": "cart.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        className: "mb-8",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.4em] uppercase text-primary mb-2", children: "Your Selection" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-foreground", children: "Shopping Cart" })
        ]
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl bg-muted/20" }, i)) }) : items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-20", "data-ocid": "cart.empty_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-16 h-16 text-muted-foreground mx-auto mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-foreground mb-3", children: "Your cart is empty" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Discover our luxury fragrance collection" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", "data-ocid": "cart.shop_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4" }),
        " Browse Collection"
      ] }) })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2 space-y-4", children: items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -20 },
          animate: { opacity: 1, x: 0 },
          transition: { delay: i * 0.07 },
          className: "flex gap-4 p-4 rounded-xl border border-border bg-card",
          "data-ocid": `cart.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-8 h-8 text-muted-foreground" }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base text-foreground truncate", children: item.productName }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                Number(item.sizeml),
                "ml"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary font-medium mt-1", children: [
                "₹",
                Number(item.unitPrice).toLocaleString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border border-border rounded-lg", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => Number(item.quantity) > 1 && updateCartItem.mutate({
                      productId: item.productId,
                      sizeml: item.sizeml,
                      quantity: BigInt(Number(item.quantity) - 1)
                    }),
                    className: "px-3 py-1 text-muted-foreground hover:text-foreground transition-smooth",
                    "aria-label": "Decrease quantity",
                    "data-ocid": `cart.decrease_qty_button.${i + 1}`,
                    children: "−"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 text-center text-sm", children: Number(item.quantity) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => updateCartItem.mutate({
                      productId: item.productId,
                      sizeml: item.sizeml,
                      quantity: BigInt(Number(item.quantity) + 1)
                    }),
                    className: "px-3 py-1 text-muted-foreground hover:text-foreground transition-smooth",
                    "aria-label": "Increase quantity",
                    "data-ocid": `cart.increase_qty_button.${i + 1}`,
                    children: "+"
                  }
                )
              ] }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => removeFromCart.mutate({
                  productId: item.productId,
                  sizeml: item.sizeml
                }),
                className: "self-start p-2 text-muted-foreground hover:text-destructive transition-smooth",
                "aria-label": "Remove item",
                "data-ocid": `cart.delete_button.${i + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
              }
            )
          ]
        },
        `${item.productId}-${item.sizeml}`
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "p-6 rounded-xl border border-border bg-card sticky top-24",
          "data-ocid": "cart.order_summary",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg text-foreground mb-5", children: "Order Summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
                  "₹",
                  subtotal.toLocaleString()
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Shipping" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Free" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50 mb-5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-medium mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-display text-xl", children: [
                "₹",
                subtotal.toLocaleString()
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/checkout", "data-ocid": "cart.checkout_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest gap-2", children: [
              "Proceed to Checkout ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                className: "w-full mt-3 text-muted-foreground hover:text-primary",
                children: "Continue Shopping"
              }
            ) })
          ]
        }
      ) })
    ] })
  ] }) });
}
export {
  Cart as default
};
