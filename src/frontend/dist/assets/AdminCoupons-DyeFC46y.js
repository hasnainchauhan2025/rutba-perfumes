import { d as createLucideIcon, Q as useAdminCoupons, T as useCreateCoupon, r as reactExports, V as DiscountType, j as jsxRuntimeExports, B as Button, m as motion, c as Badge, I as Input, W as useActor, y as useQueryClient, Y as useMutation, o as ue, Z as createActor } from "./index-eT9rvv6Z.js";
import { A as AdminLayout, T as Tag } from "./AdminLayout-BAMPO3xn.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-D7GNRDHw.js";
import { L as Label } from "./label-DQMuVDNV.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Bb1tjxkt.js";
import { S as Switch } from "./switch-CCrns05t.js";
import { P as Plus } from "./plus-Bo2w5E31.js";
import { T as Trash2 } from "./trash-2-BO1qwTKv.js";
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
const __iconNode$1 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
  ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
  ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
];
const Percent = createLucideIcon("percent", __iconNode);
function useDeleteCoupon() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (code) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminDeleteCoupon(code);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["coupons"] });
      ue.success("Coupon deleted");
    },
    onError: () => ue.error("Failed to delete coupon")
  });
}
const EMPTY = {
  code: "",
  discountType: DiscountType.Percentage,
  discountValue: "",
  minOrderAmount: "0",
  maxUses: "",
  expiresAt: "",
  active: true
};
function formatTs(ts) {
  if (!ts) return "—";
  return new Date(Number(ts)).toLocaleDateString();
}
function AdminCoupons() {
  const { data: coupons = [], isLoading } = useAdminCoupons();
  const createCoupon = useCreateCoupon();
  const deleteCoupon = useDeleteCoupon();
  const [open, setOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState(EMPTY);
  const handleSave = async () => {
    if (!form.code.trim() || !form.discountValue) return;
    const expiresAtMs = form.expiresAt ? BigInt(new Date(form.expiresAt).getTime()) : void 0;
    await createCoupon.mutateAsync({
      code: form.code.trim().toUpperCase(),
      discountType: form.discountType,
      discountValue: BigInt(Math.round(Number(form.discountValue))),
      minOrderAmount: BigInt(Math.round(Number(form.minOrderAmount) || 0)),
      maxUses: form.maxUses ? BigInt(Number(form.maxUses)) : void 0,
      expiresAt: expiresAtMs,
      active: form.active
    });
    setOpen(false);
    setForm(EMPTY);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-8 min-h-screen bg-background",
        "data-ocid": "admin_coupons.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.4em] uppercase text-primary mb-2", children: "Marketing" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-foreground", children: "Coupons" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                onClick: () => {
                  setForm(EMPTY);
                  setOpen(true);
                },
                className: "bg-primary text-primary-foreground hover:bg-primary/90 gap-2 tracking-widest",
                "data-ocid": "admin_coupons.add_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                  " Create Coupon"
                ]
              }
            )
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-16 rounded-xl bg-muted/15 animate-pulse"
            },
            i
          )) }) : coupons.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-20",
              "data-ocid": "admin_coupons.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-16 h-16 text-muted-foreground mx-auto mb-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl text-foreground mb-2", children: "No coupons yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "Create discount codes for your customers" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    onClick: () => setOpen(true),
                    className: "bg-primary text-primary-foreground tracking-widest gap-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                      " Create First Coupon"
                    ]
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: [
              "Code",
              "Type",
              "Value",
              "Min Order",
              "Uses",
              "Expires",
              "Status",
              ""
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "px-4 py-3 text-left text-xs tracking-widest uppercase text-muted-foreground first:pl-5",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: coupons.map((coupon, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.tr,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: i * 0.04 },
                className: "border-t border-border hover:bg-muted/10 transition-colors",
                "data-ocid": `admin_coupons.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-semibold text-primary tracking-widest", children: coupon.code }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                    coupon.discountType === DiscountType.Percentage ? /* @__PURE__ */ jsxRuntimeExports.jsx(Percent, { className: "w-3 h-3" }) : "₹",
                    coupon.discountType
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm text-foreground", children: coupon.discountType === DiscountType.Percentage ? `${Number(coupon.discountValue)}%` : `₹${Number(coupon.discountValue).toLocaleString()}` }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-sm text-muted-foreground", children: [
                    "₹",
                    Number(coupon.minOrderAmount).toLocaleString()
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-sm text-muted-foreground", children: [
                    Number(coupon.usedCount),
                    coupon.maxUses ? ` / ${Number(coupon.maxUses)}` : ""
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-3 h-3" }),
                    formatTs(coupon.expiresAt)
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      className: coupon.active ? "bg-green-500/15 text-green-500 border-green-500/25 text-xs" : "bg-muted text-muted-foreground text-xs",
                      children: coupon.active ? "Active" : "Inactive"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      size: "icon",
                      onClick: () => deleteCoupon.mutate(coupon.code),
                      className: "text-muted-foreground hover:text-destructive w-8 h-8",
                      "data-ocid": `admin_coupons.delete_button.${i + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                    }
                  ) })
                ]
              },
              coupon.code
            )) })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: setOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "bg-card border-border max-w-md",
        "data-ocid": "admin_coupons.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: "Create Coupon" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "coupon-code",
                  className: "text-xs tracking-widest uppercase text-muted-foreground",
                  children: "Coupon Code *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "coupon-code",
                  value: form.code,
                  onChange: (e) => setForm({ ...form, code: e.target.value.toUpperCase() }),
                  placeholder: "SUMMER20",
                  className: "mt-1.5 bg-background border-border font-mono tracking-widest",
                  "data-ocid": "admin_coupons.code_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "coupon-type",
                    className: "text-xs tracking-widest uppercase text-muted-foreground",
                    children: "Discount Type"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Select,
                  {
                    value: form.discountType,
                    onValueChange: (v) => setForm({ ...form, discountType: v }),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SelectTrigger,
                        {
                          id: "coupon-type",
                          className: "mt-1.5 bg-background border-border",
                          "data-ocid": "admin_coupons.type_select",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: DiscountType.Percentage, children: "Percentage (%)" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: DiscountType.Fixed, children: "Flat (₹)" })
                      ] })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "coupon-value",
                    className: "text-xs tracking-widest uppercase text-muted-foreground",
                    children: "Discount Value *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "coupon-value",
                    type: "number",
                    value: form.discountValue,
                    onChange: (e) => setForm({ ...form, discountValue: e.target.value }),
                    placeholder: form.discountType === DiscountType.Percentage ? "20" : "500",
                    className: "mt-1.5 bg-background border-border",
                    "data-ocid": "admin_coupons.value_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "coupon-min",
                    className: "text-xs tracking-widest uppercase text-muted-foreground",
                    children: "Min Order (₹)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "coupon-min",
                    type: "number",
                    value: form.minOrderAmount,
                    onChange: (e) => setForm({ ...form, minOrderAmount: e.target.value }),
                    className: "mt-1.5 bg-background border-border"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "coupon-maxuses",
                    className: "text-xs tracking-widest uppercase text-muted-foreground",
                    children: "Max Uses"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "coupon-maxuses",
                    type: "number",
                    value: form.maxUses,
                    onChange: (e) => setForm({ ...form, maxUses: e.target.value }),
                    placeholder: "Unlimited",
                    className: "mt-1.5 bg-background border-border"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "coupon-expires",
                  className: "text-xs tracking-widest uppercase text-muted-foreground",
                  children: "Expiry Date"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "coupon-expires",
                  type: "date",
                  value: form.expiresAt,
                  onChange: (e) => setForm({ ...form, expiresAt: e.target.value }),
                  className: "mt-1.5 bg-background border-border",
                  "data-ocid": "admin_coupons.expiry_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Switch,
                {
                  id: "coupon-active",
                  checked: form.active,
                  onCheckedChange: (v) => setForm({ ...form, active: v }),
                  "data-ocid": "admin_coupons.active_switch"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "coupon-active",
                  className: "text-sm text-foreground cursor-pointer",
                  children: "Active immediately"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => setOpen(false),
                className: "border-border",
                "data-ocid": "admin_coupons.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                onClick: handleSave,
                disabled: createCoupon.isPending || !form.code || !form.discountValue,
                className: "bg-primary text-primary-foreground hover:bg-primary/90",
                "data-ocid": "admin_coupons.confirm_button",
                children: createCoupon.isPending ? "Creating..." : "Create Coupon"
              }
            )
          ] })
        ]
      }
    ) })
  ] });
}
export {
  AdminCoupons as default
};
