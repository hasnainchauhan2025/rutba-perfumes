import { g as useParams, a as useProducts, h as useProductReviews, i as useCart, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button, m as motion, b as LuxuryImage, c as Badge, k as ShoppingBag, H as Heart, S as Separator } from "./index-eT9rvv6Z.js";
import { S as Skeleton } from "./skeleton-UIsMRMpd.js";
import { u as useWishlist } from "./useWishlist-D1oW4Hqy.js";
import { P as Package } from "./package-BSfoNfJy.js";
import { C as ChevronLeft } from "./chevron-left-m9BpUyG6.js";
import { S as Star } from "./star-DDpnR3zo.js";
function ProductDetail() {
  var _a;
  const { slug } = useParams({ from: "/shop/$slug" });
  const { data: products = [], isLoading } = useProducts();
  const product = products.find((p) => p.slug === slug) ?? null;
  const { data: reviews = [] } = useProductReviews((product == null ? void 0 : product.id) ?? null);
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const [selectedVariantIdx, setSelectedVariantIdx] = reactExports.useState(0);
  const [selectedImageIdx, setSelectedImageIdx] = reactExports.useState(0);
  const inWishlist = product ? isInWishlist(product.id) : false;
  const selectedVariant = product == null ? void 0 : product.variants[selectedVariantIdx];
  const handleAddToCart = () => {
    if (!product || !selectedVariant) return;
    addToCart.mutate({
      productId: product.id,
      productName: product.name,
      quantity: 1n,
      sizeml: selectedVariant.sizeml,
      unitPrice: selectedVariant.price
    });
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-20 min-h-screen bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-12 grid md:grid-cols-2 gap-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[3/4] rounded-2xl bg-muted/20" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-3/4 bg-muted/20" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-1/3 bg-muted/20" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 bg-muted/20" })
      ] })
    ] }) });
  }
  if (!product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "pt-20 min-h-screen bg-background flex items-center justify-center",
        "data-ocid": "product_detail.not_found",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-16 h-16 text-muted-foreground mx-auto mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-foreground mb-3", children: "Product Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              className: "border-border hover:border-primary",
              children: "Back to Shop"
            }
          ) })
        ] })
      }
    );
  }
  const avgRating = reviews.length ? reviews.reduce((s, r) => s + Number(r.rating), 0) / reviews.length : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "pt-20 min-h-screen bg-background",
      "data-ocid": "product_detail.page",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/shop",
            className: "flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-smooth mb-8",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
              " Back to Shop"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-12 lg:gap-16", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "product_detail.gallery", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.98 },
                animate: { opacity: 1, scale: 1 },
                className: "rounded-2xl overflow-hidden",
                style: { border: "1px solid oklch(0.70 0.12 67 / 0.18)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  LuxuryImage,
                  {
                    src: ((_a = product.images[selectedImageIdx]) == null ? void 0 : _a.getDirectURL()) ?? "/assets/images/placeholder.svg",
                    alt: product.name,
                    aspectRatio: "portrait"
                  }
                )
              }
            ),
            product.images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 overflow-x-auto", children: product.images.map((img, imgIdx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setSelectedImageIdx(imgIdx),
                className: `flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-smooth ${selectedImageIdx === imgIdx ? "border-primary" : "border-border"}`,
                "data-ocid": `product_detail.gallery_thumb.${imgIdx + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  LuxuryImage,
                  {
                    src: img.getDirectURL(),
                    alt: `${product.name} ${imgIdx + 1}`,
                    aspectRatio: "square"
                  }
                )
              },
              img.getDirectURL()
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/15 text-primary border-primary/25 text-xs tracking-widest", children: product.fragranceFamily }),
                product.bestseller && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/90 text-primary-foreground text-xs", children: "Bestseller" }),
                product.limitedEdition && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-secondary/80 text-secondary-foreground text-xs", children: "Limited Edition" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl md:text-4xl text-foreground mb-2", children: product.name }),
              reviews.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    className: `w-4 h-4 ${s <= Math.round(avgRating) ? "fill-primary text-primary" : "text-muted"}`
                  },
                  s
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
                  "(",
                  reviews.length,
                  " reviews)"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: product.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-baseline gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-3xl text-primary", children: [
              "₹",
              Number((selectedVariant == null ? void 0 : selectedVariant.price) ?? 0).toLocaleString()
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-widest uppercase text-muted-foreground mb-3", children: "Select Size" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex gap-3",
                  "data-ocid": "product_detail.size_selector",
                  children: product.variants.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setSelectedVariantIdx(i),
                      className: `px-4 py-2 rounded-lg text-sm border-2 transition-smooth ${selectedVariantIdx === i ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/40"}`,
                      "data-ocid": `product_detail.size_option.${i + 1}`,
                      children: [
                        Number(v.sizeml),
                        "ml"
                      ]
                    },
                    `variant-${Number(v.sizeml)}`
                  ))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: Number((selectedVariant == null ? void 0 : selectedVariant.stock) ?? 0) > 5 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-500", children: "In Stock" }) : Number((selectedVariant == null ? void 0 : selectedVariant.stock) ?? 0) > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-yellow-500", children: [
              "Only ",
              Number(selectedVariant == null ? void 0 : selectedVariant.stock),
              " left"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "Out of Stock" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", "data-ocid": "product_detail.actions", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: handleAddToCart,
                  disabled: Number((selectedVariant == null ? void 0 : selectedVariant.stock) ?? 0) === 0 || addToCart.isPending,
                  className: "flex-1 bg-primary text-primary-foreground hover:bg-primary/90 gap-2 tracking-widest",
                  "data-ocid": "product_detail.add_to_cart_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4" }),
                    addToCart.isPending ? "Adding..." : "Add to Cart"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "icon",
                  onClick: () => inWishlist ? removeFromWishlist.mutate(product.id) : addToWishlist.mutate(product.id),
                  className: "border-border hover:border-primary",
                  "aria-label": inWishlist ? "Remove from wishlist" : "Add to wishlist",
                  "data-ocid": "product_detail.wishlist_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Heart,
                    {
                      className: `w-5 h-5 ${inWishlist ? "fill-primary text-primary" : ""}`
                    }
                  )
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "product_detail.notes_section", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-widest uppercase text-muted-foreground mb-4", children: "Fragrance Notes" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: [
                { label: "Top", notes: product.fragranceNotes.top },
                { label: "Heart", notes: product.fragranceNotes.middle },
                { label: "Base", notes: product.fragranceNotes.base }
              ].map(({ label, notes }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "p-3 rounded-lg bg-muted/20 border border-border/40",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary tracking-widest mb-2", children: label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1", children: notes.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "text-xs text-muted-foreground", children: n }, n)) })
                  ]
                },
                label
              )) })
            ] })
          ] })
        ] }),
        reviews.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "mt-16 pt-12 border-t border-border",
            "data-ocid": "product_detail.reviews_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl text-foreground mb-8", children: "Customer Reviews" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-5", children: reviews.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "p-5 rounded-xl border border-border bg-card",
                  "data-ocid": `product_detail.review.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5 mb-3", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Star,
                      {
                        className: `w-3.5 h-3.5 ${s <= Number(r.rating) ? "fill-primary text-primary" : "text-muted"}`
                      },
                      s
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground italic mb-3", children: [
                      "“",
                      r.comment,
                      "”"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground", children: r.userName })
                  ]
                },
                r.id.toString()
              )) })
            ]
          }
        )
      ] })
    }
  );
}
export {
  ProductDetail as default
};
