import { d as createLucideIcon, i as useCart, l as useCreateOrder, n as useNavigate, r as reactExports, j as jsxRuntimeExports, m as motion, B as Button, I as Input, S as Separator, o as ue } from "./index-eT9rvv6Z.js";
import { L as Label } from "./label-DQMuVDNV.js";
import { C as CircleCheckBig } from "./circle-check-big-Bh0p225e.js";
import { P as Package } from "./package-BSfoNfJy.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode);
function Checkout() {
  const { cart, subtotal } = useCart();
  const createOrder = useCreateOrder();
  const navigate = useNavigate();
  const [step, setStep] = reactExports.useState(
    "address"
  );
  const [addr, setAddr] = reactExports.useState({
    fullName: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India"
  });
  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!addr.fullName || !addr.phone || !addr.addressLine1 || !addr.city) {
      ue.error("Please fill in all required fields");
      return;
    }
    setStep("payment");
  };
  const handlePlaceOrder = async () => {
    if (!(cart == null ? void 0 : cart.items.length)) return;
    try {
      await createOrder.mutateAsync({
        input: {
          paymentMethod: "COD",
          shippingAddress: addr,
          items: cart.items.map((item) => ({
            productId: item.productId,
            productName: item.productName,
            quantity: item.quantity,
            sizeml: item.sizeml,
            unitPrice: item.unitPrice
          }))
        }
      });
      setStep("success");
    } catch {
      ue.error("Failed to place order");
    }
  };
  if (step === "success") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "pt-20 min-h-screen bg-background flex items-center justify-center",
        "data-ocid": "checkout.success_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.95 },
            animate: { opacity: 1, scale: 1 },
            className: "text-center max-w-sm",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-10 h-10 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl text-foreground mb-3", children: "Order Placed!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Your RUTBA fragrances are on their way. You will receive an update shortly." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  onClick: () => navigate({ to: "/account/orders" }),
                  className: "bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest",
                  "data-ocid": "checkout.view_orders_button",
                  children: "View My Orders"
                }
              )
            ]
          }
        )
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-20 min-h-screen bg-background", "data-ocid": "checkout.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8 max-w-4xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        className: "mb-8",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.4em] uppercase text-primary mb-2", children: "Secure Checkout" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-foreground", children: "Complete Your Order" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-4 mb-10", children: ["address", "payment"].map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-smooth ${step === s ? "bg-primary text-primary-foreground" : step === "payment" && s === "address" ? "bg-primary/30 text-primary" : "bg-muted text-muted-foreground"}`,
          children: i + 1
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm capitalize text-muted-foreground", children: s }),
      i < 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-px bg-border" })
    ] }, s)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2", children: [
        step === "address" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "form",
          {
            onSubmit: handleAddressSubmit,
            className: "space-y-5",
            "data-ocid": "checkout.address_form",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 rounded-xl border border-border bg-card", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg text-foreground mb-5", children: "Shipping Address" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "fullName",
                      className: "text-xs tracking-widest uppercase text-muted-foreground",
                      children: "Full Name *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "fullName",
                      value: addr.fullName,
                      onChange: (e) => setAddr({ ...addr, fullName: e.target.value }),
                      className: "mt-1.5 bg-background border-border",
                      "data-ocid": "checkout.full_name_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "phone",
                      className: "text-xs tracking-widest uppercase text-muted-foreground",
                      children: "Phone *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "phone",
                      value: addr.phone,
                      onChange: (e) => setAddr({ ...addr, phone: e.target.value }),
                      className: "mt-1.5 bg-background border-border",
                      "data-ocid": "checkout.phone_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "address",
                      className: "text-xs tracking-widest uppercase text-muted-foreground",
                      children: "Address Line 1 *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "address",
                      value: addr.addressLine1,
                      onChange: (e) => setAddr({ ...addr, addressLine1: e.target.value }),
                      className: "mt-1.5 bg-background border-border",
                      "data-ocid": "checkout.address_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "city",
                      className: "text-xs tracking-widest uppercase text-muted-foreground",
                      children: "City *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "city",
                      value: addr.city,
                      onChange: (e) => setAddr({ ...addr, city: e.target.value }),
                      className: "mt-1.5 bg-background border-border",
                      "data-ocid": "checkout.city_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "state",
                      className: "text-xs tracking-widest uppercase text-muted-foreground",
                      children: "State"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "state",
                      value: addr.state,
                      onChange: (e) => setAddr({ ...addr, state: e.target.value }),
                      className: "mt-1.5 bg-background border-border",
                      "data-ocid": "checkout.state_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "pin",
                      className: "text-xs tracking-widest uppercase text-muted-foreground",
                      children: "Postal Code"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "pin",
                      value: addr.postalCode,
                      onChange: (e) => setAddr({ ...addr, postalCode: e.target.value }),
                      className: "mt-1.5 bg-background border-border",
                      "data-ocid": "checkout.postal_code_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "country",
                      className: "text-xs tracking-widest uppercase text-muted-foreground",
                      children: "Country"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "country",
                      value: addr.country,
                      readOnly: true,
                      className: "mt-1.5 bg-muted/20 border-border"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  className: "mt-6 w-full bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest",
                  "data-ocid": "checkout.address_submit_button",
                  children: "Continue to Payment"
                }
              )
            ] })
          }
        ),
        step === "payment" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "p-6 rounded-xl border border-border bg-card",
            "data-ocid": "checkout.payment_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg text-foreground mb-5", children: "Payment Method" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-4 rounded-lg border-2 border-primary bg-primary/5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-5 h-5 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Cash on Delivery" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Pay when your order arrives" })
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    onClick: () => setStep("address"),
                    className: "border-border hover:border-primary",
                    "data-ocid": "checkout.back_button",
                    children: "Back"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    onClick: handlePlaceOrder,
                    disabled: createOrder.isPending,
                    className: "flex-1 bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest",
                    "data-ocid": "checkout.place_order_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4 mr-2" }),
                      createOrder.isPending ? "Placing Order..." : "Place Order"
                    ]
                  }
                )
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "p-5 rounded-xl border border-border bg-card h-fit sticky top-24",
          "data-ocid": "checkout.order_summary",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base text-foreground mb-4", children: "Order Summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 mb-4", children: ((cart == null ? void 0 : cart.items) ?? []).map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex justify-between text-sm",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground truncate mr-2", children: [
                    item.productName,
                    " (",
                    Number(item.sizeml),
                    "ml) ×",
                    Number(item.quantity)
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground flex-shrink-0", children: [
                    "₹",
                    (Number(item.unitPrice) * Number(item.quantity)).toLocaleString()
                  ] })
                ]
              },
              `${item.productId}-${item.sizeml}`
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "bg-border/50 mb-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-medium", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
                "₹",
                subtotal.toLocaleString()
              ] })
            ] })
          ]
        }
      )
    ] })
  ] }) });
}
export {
  Checkout as default
};
