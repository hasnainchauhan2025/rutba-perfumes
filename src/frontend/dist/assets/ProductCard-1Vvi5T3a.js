import { i as useCart, j as jsxRuntimeExports, m as motion, L as Link, b as LuxuryImage, c as Badge, H as Heart, f as cn, k as ShoppingBag, N as Eye } from "./index-eT9rvv6Z.js";
import { u as useWishlist } from "./useWishlist-D1oW4Hqy.js";
function ProductCard({
  product,
  index = 0,
  className
}) {
  var _a, _b;
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);
  const lowestPrice = product.variants.reduce(
    (min, v) => Number(v.price) < min ? Number(v.price) : min,
    Number(((_a = product.variants[0]) == null ? void 0 : _a.price) ?? 0)
  );
  const defaultVariant = product.variants[0];
  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!defaultVariant) return;
    addToCart.mutate({
      productId: product.id,
      productName: product.name,
      quantity: 1n,
      sizeml: defaultVariant.sizeml,
      unitPrice: defaultVariant.price
    });
  };
  const handleWishlist = (e) => {
    e.preventDefault();
    if (inWishlist) {
      removeFromWishlist.mutate(product.id);
    } else {
      addToWishlist.mutate(product.id);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-50px" },
      transition: {
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.4, 0, 0.2, 1]
      },
      className: cn("group relative", className),
      "data-ocid": `product_card.item.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/shop/${product.slug}`, className: "block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative overflow-hidden rounded-xl mb-4",
            style: {
              background: "linear-gradient(160deg, oklch(0.20 0.02 67 / 0.5), oklch(0.15 0.01 330 / 0.8))",
              border: "1px solid oklch(0.70 0.12 67 / 0.12)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                LuxuryImage,
                {
                  src: ((_b = product.images[0]) == null ? void 0 : _b.getDirectURL()) ?? "/assets/images/placeholder.svg",
                  alt: product.name,
                  aspectRatio: "portrait"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 left-3 flex flex-col gap-1.5", children: [
                product.bestseller && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/90 text-primary-foreground text-[10px] tracking-widest uppercase", children: "Bestseller" }),
                product.limitedEdition && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-secondary/90 text-secondary-foreground text-[10px] tracking-widest uppercase", children: "Limited" }),
                product.featured && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "border-primary/50 text-primary text-[10px] tracking-widest uppercase bg-background/60",
                    children: "Featured"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: handleWishlist,
                  className: "absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full bg-card/70 backdrop-blur-sm transition-smooth hover:bg-card",
                  "aria-label": inWishlist ? "Remove from wishlist" : "Add to wishlist",
                  "data-ocid": `product_card.wishlist_toggle.${index + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Heart,
                    {
                      className: cn(
                        "w-4 h-4 transition-smooth",
                        inWishlist ? "fill-primary text-primary" : "text-muted-foreground"
                      )
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-smooth flex items-end justify-center pb-4 gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: handleAddToCart,
                    className: "flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs tracking-widest uppercase font-medium hover:bg-primary/90 transition-smooth",
                    "data-ocid": `product_card.add_to_cart_button.${index + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-3.5 h-3.5" }),
                      "Add to Cart"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 px-3 py-2 rounded-full bg-card/80 text-xs text-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" }),
                  "View"
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 px-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground tracking-widest uppercase", children: product.fragranceFamily }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base text-foreground group-hover:text-primary transition-smooth truncate", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-medium", children: [
              "₹",
              lowestPrice.toLocaleString()
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: product.gender })
          ] })
        ] })
      ] })
    }
  );
}
export {
  ProductCard as P
};
