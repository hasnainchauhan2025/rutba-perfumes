import { a as useProducts, i as useCart, j as jsxRuntimeExports, m as motion, H as Heart, L as Link, B as Button, b as LuxuryImage, k as ShoppingBag } from "./index-eT9rvv6Z.js";
import { u as useWishlist } from "./useWishlist-D1oW4Hqy.js";
import { P as Package } from "./package-BSfoNfJy.js";
function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { data: products = [] } = useProducts();
  const { addToCart } = useCart();
  const wishlistProducts = products.filter(
    (p) => wishlist.includes(p.id)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-20 min-h-screen bg-background", "data-ocid": "wishlist.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        className: "mb-8",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.4em] uppercase text-primary mb-2", children: "Saved Items" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-foreground", children: "My Wishlist" })
        ]
      }
    ),
    wishlistProducts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-20", "data-ocid": "wishlist.empty_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-16 h-16 text-muted-foreground mx-auto mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-foreground mb-3", children: "Your wishlist is empty" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Save your favourite fragrances here" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", "data-ocid": "wishlist.shop_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4" }),
        " Browse Collection"
      ] }) })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: wishlistProducts.map((product, i) => {
      var _a, _b;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: i * 0.08 },
          className: "group",
          "data-ocid": `wishlist.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "relative rounded-xl overflow-hidden mb-3",
                style: { border: "1px solid oklch(0.70 0.12 67 / 0.12)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/shop/${product.slug}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    LuxuryImage,
                    {
                      src: ((_a = product.images[0]) == null ? void 0 : _a.getDirectURL()) ?? "/assets/images/placeholder.svg",
                      alt: product.name,
                      aspectRatio: "portrait"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => removeFromWishlist.mutate(product.id),
                      className: "absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-card/70 text-primary hover:bg-card transition-smooth",
                      "aria-label": "Remove from wishlist",
                      "data-ocid": `wishlist.remove_button.${i + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-4 h-4 fill-primary" })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground tracking-widest uppercase mb-1", children: product.fragranceFamily }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm text-foreground mb-1 group-hover:text-primary transition-smooth truncate", children: product.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary text-sm mb-3", children: [
              "₹",
              Number(((_b = product.variants[0]) == null ? void 0 : _b.price) ?? 0).toLocaleString()
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => product.variants[0] && addToCart.mutate({
                  productId: product.id,
                  productName: product.name,
                  quantity: 1n,
                  sizeml: product.variants[0].sizeml,
                  unitPrice: product.variants[0].price
                }),
                className: "w-full flex items-center justify-center gap-2 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:border-primary hover:text-primary transition-smooth",
                "data-ocid": `wishlist.add_to_cart_button.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-3.5 h-3.5" }),
                  " Add to Cart"
                ]
              }
            )
          ]
        },
        product.id.toString()
      );
    }) })
  ] }) });
}
export {
  Wishlist as default
};
