import { a as useProducts, z as useDeleteProduct, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button, A as Search, I as Input, m as motion, b as LuxuryImage, c as Badge } from "./index-eT9rvv6Z.js";
import { A as AdminLayout } from "./AdminLayout-BAMPO3xn.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-D7GNRDHw.js";
import { S as Skeleton } from "./skeleton-UIsMRMpd.js";
import { P as Plus } from "./plus-Bo2w5E31.js";
import { P as Package } from "./package-BSfoNfJy.js";
import { S as SquarePen } from "./square-pen-Cra5GRIh.js";
import { T as Trash2 } from "./trash-2-BO1qwTKv.js";
import "./sparkles-h04XywIC.js";
import "./log-out-BePqQDR0.js";
import "./index-CG4Q1tSU.js";
import "./Combination-C_-ikuwp.js";
function AdminProducts() {
  const { data: products = [], isLoading } = useProducts();
  const deleteProduct = useDeleteProduct();
  const [search, setSearch] = reactExports.useState("");
  const [confirmId, setConfirmId] = reactExports.useState(null);
  const filtered = products.filter(
    (p) => p.name.toLowerCase().includes(search.toLowerCase())
  );
  const handleDelete = () => {
    if (confirmId !== null) {
      deleteProduct.mutate(confirmId);
      setConfirmId(null);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-8 min-h-screen bg-background",
        "data-ocid": "admin_products.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.4em] uppercase text-primary mb-2", children: "Inventory" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-foreground", children: "Products" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/products/new", "data-ocid": "admin_products.add_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "bg-primary text-primary-foreground hover:bg-primary/90 gap-2 tracking-widest", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
              " Add Product"
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-sm mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: search,
                onChange: (e) => setSearch(e.target.value),
                placeholder: "Search products…",
                className: "pl-9 bg-card border-border",
                "data-ocid": "admin_products.search_input"
              }
            )
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Skeleton,
            {
              className: "aspect-[3/4] rounded-xl bg-muted/20"
            },
            i
          )) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-20",
              "data-ocid": "admin_products.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-16 h-16 text-muted-foreground mx-auto mb-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl text-foreground mb-2", children: search ? "No matching products" : "No products yet" }),
                !search && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "Add your first fragrance to the catalogue" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/products/new", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "bg-primary text-primary-foreground tracking-widest gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                    " Add First Product"
                  ] }) })
                ] })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6", children: filtered.map((product, i) => {
            var _a, _b;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: i * 0.05 },
                className: "group relative",
                "data-ocid": `admin_products.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-xl overflow-hidden mb-3 border border-border group-hover:border-primary/30 transition-colors", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      LuxuryImage,
                      {
                        src: ((_a = product.images[0]) == null ? void 0 : _a.getDirectURL()) ?? "/assets/images/placeholder.svg",
                        alt: product.name,
                        aspectRatio: "portrait"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-3 left-3 flex flex-col gap-1", children: [
                      product.featured && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/90 text-primary-foreground text-[10px]", children: "Featured" }),
                      product.bestseller && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/80 text-primary-foreground text-[10px]", children: "Bestseller" }),
                      product.limitedEdition && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-secondary/90 text-secondary-foreground text-[10px]", children: "Limited" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-smooth flex gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          type: "button",
                          size: "sm",
                          variant: "outline",
                          className: "flex-1 border-border bg-card/90 backdrop-blur-sm gap-1 text-xs",
                          "data-ocid": `admin_products.edit_button.${i + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "w-3 h-3" }),
                            " Edit"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          size: "sm",
                          variant: "outline",
                          className: "border-destructive/40 text-destructive bg-card/90 backdrop-blur-sm gap-1 text-xs",
                          onClick: () => setConfirmId(product.id),
                          "data-ocid": `admin_products.delete_button.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3" })
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground tracking-widest uppercase", children: product.fragranceFamily }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm text-foreground truncate", children: product.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary text-sm", children: [
                      "₹",
                      Number(((_b = product.variants[0]) == null ? void 0 : _b.price) ?? 0).toLocaleString()
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      "Stock:",
                      " ",
                      product.variants.reduce((s, v) => s + Number(v.stock), 0)
                    ] })
                  ] })
                ]
              },
              product.id.toString()
            );
          }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: confirmId !== null,
        onOpenChange: (v) => !v && setConfirmId(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "bg-card border-border max-w-sm",
            "data-ocid": "admin_products.delete_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: "Delete Product?" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "This action cannot be undone. The product will be permanently removed from your catalogue." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "mt-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    onClick: () => setConfirmId(null),
                    className: "border-border",
                    "data-ocid": "admin_products.cancel_button",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "destructive",
                    onClick: handleDelete,
                    disabled: deleteProduct.isPending,
                    "data-ocid": "admin_products.confirm_button",
                    children: deleteProduct.isPending ? "Deleting..." : "Delete"
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
export {
  AdminProducts as default
};
