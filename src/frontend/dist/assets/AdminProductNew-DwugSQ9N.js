import { d as createLucideIcon, n as useNavigate, C as useAddProduct, D as useCreatePopup, r as reactExports, j as jsxRuntimeExports, m as motion, I as Input, B as Button, X, E as ExternalBlob, P as PopupTarget } from "./index-eT9rvv6Z.js";
import { A as AdminLayout } from "./AdminLayout-BAMPO3xn.js";
import { L as Label } from "./label-DQMuVDNV.js";
import { S as Switch } from "./switch-CCrns05t.js";
import { T as Textarea } from "./textarea-DWQAnY45.js";
import { P as Plus } from "./plus-Bo2w5E31.js";
import "./package-BSfoNfJy.js";
import "./sparkles-h04XywIC.js";
import "./log-out-BePqQDR0.js";
import "./index-CG4Q1tSU.js";
import "./index-C3Fs6ZZ4.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
];
const CloudUpload = createLucideIcon("cloud-upload", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode);
function AdminProductNew() {
  const navigate = useNavigate();
  const addProduct = useAddProduct();
  const createPopup = useCreatePopup();
  const [form, setForm] = reactExports.useState({
    name: "",
    slug: "",
    shortDescription: "",
    description: "",
    fragranceFamily: "",
    category: "",
    gender: "Unisex",
    seoTitle: "",
    seoDescription: "",
    featured: false,
    bestseller: false,
    limitedEdition: false,
    autoPopup: true,
    tags: "",
    topNotes: "",
    middleNotes: "",
    baseNotes: ""
  });
  const [variants, setVariants] = reactExports.useState([
    { id: "v-30", sizeml: "30", price: "", stock: "", sku: "" },
    { id: "v-50", sizeml: "50", price: "", stock: "", sku: "" },
    { id: "v-100", sizeml: "100", price: "", stock: "", sku: "" }
  ]);
  const [imagePreviews, setImagePreviews] = reactExports.useState([]);
  const [imageFiles, setImageFiles] = reactExports.useState([]);
  const [isDragging, setIsDragging] = reactExports.useState(false);
  const fileInputRef = reactExports.useRef(null);
  const autoSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const handleNameChange = (e) => {
    const name = e.target.value;
    setForm((prev) => ({ ...prev, name, slug: autoSlug(name) }));
  };
  const addImages = (files) => {
    if (!files) return;
    const arr = Array.from(files);
    setImageFiles((prev) => [...prev, ...arr]);
    for (const f of arr) {
      const reader = new FileReader();
      reader.onload = (ev) => setImagePreviews((prev) => {
        var _a;
        return [...prev, (_a = ev.target) == null ? void 0 : _a.result];
      });
      reader.readAsDataURL(f);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const blobs = imageFiles.map(
      () => ExternalBlob.fromBytes(new Uint8Array(0))
    );
    const product = await addProduct.mutateAsync({
      name: form.name,
      slug: form.slug || autoSlug(form.name),
      shortDescription: form.shortDescription,
      description: form.description,
      fragranceFamily: form.fragranceFamily,
      category: form.category,
      gender: form.gender,
      seoTitle: form.seoTitle || form.name,
      seoDescription: form.seoDescription,
      featured: form.featured,
      bestseller: form.bestseller,
      limitedEdition: form.limitedEdition,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      fragranceNotes: {
        top: form.topNotes.split(",").map((n) => n.trim()).filter(Boolean),
        middle: form.middleNotes.split(",").map((n) => n.trim()).filter(Boolean),
        base: form.baseNotes.split(",").map((n) => n.trim()).filter(Boolean)
      },
      variants: variants.filter((v) => v.price && v.stock).map((v) => ({
        sizeml: BigInt(Number(v.sizeml)),
        price: BigInt(Math.round(Number(v.price))),
        stock: BigInt(Number(v.stock)),
        sku: v.sku || `${autoSlug(form.name)}-${v.sizeml}ml`
      })),
      images: blobs,
      scheduledLaunchAt: void 0
    });
    if (form.autoPopup) {
      await createPopup.mutateAsync({
        title: `New Arrival: ${form.name}`,
        description: form.shortDescription || `Discover ${form.name} — a new fragrance from RUTBA.`,
        enabled: true,
        target: PopupTarget.AllUsers,
        frequencyHours: 24n,
        displayDelaySeconds: 3n,
        productId: product.id
      });
    }
    navigate({ to: "/admin/products" });
  };
  const field = (key) => ({
    value: form[key],
    onChange: (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-8 min-h-screen bg-background",
      "data-ocid": "admin_product_new.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            className: "mb-8",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.4em] uppercase text-primary mb-2", children: "Inventory" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-foreground", children: "Add New Fragrance" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: handleSubmit,
            className: "space-y-6 max-w-3xl",
            "data-ocid": "admin_product_new.form",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 rounded-xl border border-border bg-card space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base text-foreground", children: "Basic Information" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "pname",
                        className: "text-xs tracking-widest uppercase text-muted-foreground",
                        children: "Product Name *"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "pname",
                        value: form.name,
                        onChange: handleNameChange,
                        required: true,
                        className: "mt-1.5 bg-background border-border",
                        "data-ocid": "admin_product_new.name_input"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "pslug",
                        className: "text-xs tracking-widest uppercase text-muted-foreground",
                        children: "URL Slug"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "pslug",
                        ...field("slug"),
                        className: "mt-1.5 bg-background border-border font-mono text-sm"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "pfamily",
                        className: "text-xs tracking-widest uppercase text-muted-foreground",
                        children: "Fragrance Family"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "pfamily",
                        ...field("fragranceFamily"),
                        placeholder: "Oud, Floral, Musk…",
                        className: "mt-1.5 bg-background border-border"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "pgender",
                        className: "text-xs tracking-widest uppercase text-muted-foreground",
                        children: "Gender"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "pgender",
                        ...field("gender"),
                        placeholder: "Unisex",
                        className: "mt-1.5 bg-background border-border"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "pcategory",
                        className: "text-xs tracking-widest uppercase text-muted-foreground",
                        children: "Category"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "pcategory",
                        ...field("category"),
                        className: "mt-1.5 bg-background border-border"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "ptags",
                        className: "text-xs tracking-widest uppercase text-muted-foreground",
                        children: "Tags (comma separated)"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "ptags",
                        ...field("tags"),
                        placeholder: "oud, arabic, luxury",
                        className: "mt-1.5 bg-background border-border"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "pshort",
                        className: "text-xs tracking-widest uppercase text-muted-foreground",
                        children: "Short Description"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "pshort",
                        ...field("shortDescription"),
                        className: "mt-1.5 bg-background border-border"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "pdesc",
                        className: "text-xs tracking-widest uppercase text-muted-foreground",
                        children: "Full Description"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Textarea,
                      {
                        id: "pdesc",
                        ...field("description"),
                        rows: 4,
                        className: "mt-1.5 bg-background border-border",
                        "data-ocid": "admin_product_new.description_textarea"
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 rounded-xl border border-border bg-card space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base text-foreground", children: "Fragrance Notes" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: [
                  ["topNotes", "Top Notes"],
                  ["middleNotes", "Heart Notes"],
                  ["baseNotes", "Base Notes"]
                ].map(([k, label]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: `note-${k}`,
                      className: "text-xs tracking-widest uppercase text-muted-foreground",
                      children: label
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: `note-${k}`,
                      ...field(k),
                      placeholder: "Rose, Bergamot…",
                      className: "mt-1.5 bg-background border-border"
                    }
                  )
                ] }, k)) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 rounded-xl border border-border bg-card", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base text-foreground", children: "Variants" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      variant: "outline",
                      size: "sm",
                      onClick: () => setVariants((prev) => [
                        ...prev,
                        {
                          id: `v-${Date.now()}`,
                          sizeml: "",
                          price: "",
                          stock: "",
                          sku: ""
                        }
                      ]),
                      className: "border-border hover:border-primary gap-1 text-xs",
                      "data-ocid": "admin_product_new.add_variant_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" }),
                        " Add Size"
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: variants.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "grid grid-cols-4 gap-3 items-end",
                    "data-ocid": `admin_product_new.variant.item.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Label,
                          {
                            htmlFor: `v-size-${v.id}`,
                            className: "text-xs text-muted-foreground",
                            children: "Size (ml)"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            id: `v-size-${v.id}`,
                            value: v.sizeml,
                            onChange: (e) => {
                              setVariants((prev) => {
                                const u = [...prev];
                                u[i] = { ...u[i], sizeml: e.target.value };
                                return u;
                              });
                            },
                            className: "mt-1 bg-background border-border"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Label,
                          {
                            htmlFor: `v-price-${v.id}`,
                            className: "text-xs text-muted-foreground",
                            children: "Price (₹)"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            id: `v-price-${v.id}`,
                            value: v.price,
                            onChange: (e) => {
                              setVariants((prev) => {
                                const u = [...prev];
                                u[i] = { ...u[i], price: e.target.value };
                                return u;
                              });
                            },
                            className: "mt-1 bg-background border-border"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Label,
                          {
                            htmlFor: `v-stock-${v.id}`,
                            className: "text-xs text-muted-foreground",
                            children: "Stock"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            id: `v-stock-${v.id}`,
                            value: v.stock,
                            onChange: (e) => {
                              setVariants((prev) => {
                                const u = [...prev];
                                u[i] = { ...u[i], stock: e.target.value };
                                return u;
                              });
                            },
                            className: "mt-1 bg-background border-border"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          variant: "ghost",
                          size: "icon",
                          onClick: () => setVariants((prev) => prev.filter((_, j) => j !== i)),
                          disabled: variants.length === 1,
                          className: "text-muted-foreground hover:text-destructive",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                        }
                      )
                    ]
                  },
                  v.id
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 rounded-xl border border-border bg-card", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base text-foreground mb-4", children: "Product Images" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: `border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 cursor-pointer ${isDragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`,
                    onDragOver: (e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    },
                    onDragLeave: () => setIsDragging(false),
                    onDrop: (e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      addImages(e.dataTransfer.files);
                    },
                    onClick: () => {
                      var _a;
                      return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                    },
                    onKeyDown: (e) => {
                      var _a;
                      return e.key === "Enter" && ((_a = fileInputRef.current) == null ? void 0 : _a.click());
                    },
                    "aria-label": "Upload product images",
                    "data-ocid": "admin_product_new.dropzone",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CloudUpload, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground mb-1", children: "Drag & drop images here" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "or click to select files" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          ref: fileInputRef,
                          type: "file",
                          accept: "image/*",
                          multiple: true,
                          className: "hidden",
                          onChange: (e) => addImages(e.target.files),
                          "data-ocid": "admin_product_new.upload_button"
                        }
                      )
                    ]
                  }
                ),
                imagePreviews.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-3 mt-4", children: imagePreviews.map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "relative group rounded-lg overflow-hidden aspect-square",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src,
                          alt: `Preview ${i + 1}`,
                          className: "w-full h-full object-cover"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            setImagePreviews(
                              (prev) => prev.filter((_, j) => j !== i)
                            );
                            setImageFiles((prev) => prev.filter((_, j) => j !== i));
                          },
                          className: "absolute top-1 right-1 w-5 h-5 rounded-full bg-destructive/90 text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                        }
                      )
                    ]
                  },
                  src
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 rounded-xl border border-border bg-card", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base text-foreground mb-4", children: "Product Flags" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: [
                  { key: "featured", label: "Featured on Homepage" },
                  { key: "bestseller", label: "Mark as Bestseller" },
                  { key: "limitedEdition", label: "Limited Edition" },
                  { key: "autoPopup", label: "Auto-create popup on save" }
                ].map(({ key, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "label",
                  {
                    htmlFor: `flag-${key}`,
                    className: "flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-muted/10 transition-colors",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Switch,
                        {
                          id: `flag-${key}`,
                          checked: form[key],
                          onCheckedChange: (v) => setForm((prev) => ({ ...prev, [key]: v })),
                          "data-ocid": `admin_product_new.${key}_switch`
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: label })
                    ]
                  },
                  key
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 pb-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    onClick: () => navigate({ to: "/admin/products" }),
                    className: "border-border hover:border-primary",
                    "data-ocid": "admin_product_new.cancel_button",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "submit",
                    disabled: addProduct.isPending,
                    className: "flex-1 bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest gap-2",
                    "data-ocid": "admin_product_new.submit_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4" }),
                      addProduct.isPending ? "Saving…" : "Save Product"
                    ]
                  }
                )
              ] })
            ]
          }
        )
      ]
    }
  ) });
}
export {
  AdminProductNew as default
};
