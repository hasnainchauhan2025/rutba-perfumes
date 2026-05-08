import { d as createLucideIcon, p as useAuth, a2 as useRouterState, r as reactExports, j as jsxRuntimeExports, f as cn, L as Link } from "./index-eT9rvv6Z.js";
import { P as Package } from "./package-BSfoNfJy.js";
import { S as Sparkles } from "./sparkles-h04XywIC.js";
import { L as LogOut } from "./log-out-BePqQDR0.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
  ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
  ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
  ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
];
const LayoutDashboard = createLucideIcon("layout-dashboard", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "8", cy: "21", r: "1", key: "jimo8o" }],
  ["circle", { cx: "19", cy: "21", r: "1", key: "13723u" }],
  [
    "path",
    {
      d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
      key: "9zh506"
    }
  ]
];
const ShoppingCart = createLucideIcon("shopping-cart", __iconNode$1);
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
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { label: "Popups", href: "/admin/popups", icon: Sparkles },
  { label: "Coupons", href: "/admin/coupons", icon: Tag }
];
function AdminLayout({ children }) {
  const { logout, identity } = useAuth();
  const { location } = useRouterState();
  const [collapsed, setCollapsed] = reactExports.useState(false);
  const principalStr = (identity == null ? void 0 : identity.getPrincipal().toText()) ?? "";
  const shortId = principalStr ? `${principalStr.slice(0, 5)}…${principalStr.slice(-3)}` : "Admin";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex min-h-screen bg-background",
      "data-ocid": "admin_layout.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "aside",
          {
            className: cn(
              "fixed left-0 top-0 h-full z-40 flex flex-col border-r border-border transition-all duration-300",
              "bg-[oklch(0.10_0_0)]",
              collapsed ? "w-16" : "w-60"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: cn(
                    "flex items-center h-16 border-b border-border px-4 gap-3 shrink-0",
                    collapsed && "justify-center px-0"
                  ),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-primary text-xs font-bold", children: "R" }) }),
                    !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm text-foreground tracking-widest", children: "RUTBA" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-primary tracking-[0.3em] uppercase", children: "Admin" })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex-1 py-4 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1 px-2", children: NAV_ITEMS.map((item) => {
                const isActive = item.href === "/admin" ? location.pathname === "/admin" : location.pathname.startsWith(item.href);
                return /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: item.href,
                    "data-ocid": `admin_layout.nav_${item.label.toLowerCase()}_link`,
                    className: cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200",
                      collapsed && "justify-center px-0 py-3",
                      isActive ? "bg-primary/15 text-primary border border-primary/25" : "text-muted-foreground hover:text-foreground hover:bg-muted/20"
                    ),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        item.icon,
                        {
                          className: cn(
                            "shrink-0",
                            collapsed ? "w-5 h-5" : "w-4 h-4",
                            isActive && "text-primary"
                          )
                        }
                      ),
                      !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tracking-wide", children: item.label }),
                      !collapsed && isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3 ml-auto text-primary/60" })
                    ]
                  }
                ) }, item.href);
              }) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border p-3 space-y-1 shrink-0", children: [
                !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-2 py-1.5 mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground tracking-widest uppercase", children: "Signed in as" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-foreground truncate", children: shortId })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => logout(),
                    "data-ocid": "admin_layout.logout_button",
                    className: cn(
                      "w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-200",
                      collapsed && "justify-center px-0"
                    ),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        LogOut,
                        {
                          className: cn("shrink-0", collapsed ? "w-5 h-5" : "w-4 h-4")
                        }
                      ),
                      !collapsed && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tracking-wide", children: "Logout" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setCollapsed(!collapsed),
                  "data-ocid": "admin_layout.collapse_toggle",
                  className: "absolute -right-3 top-20 w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary transition-colors z-50",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ChevronRight,
                    {
                      className: cn(
                        "w-3 h-3 transition-transform",
                        collapsed && "rotate-180"
                      )
                    }
                  )
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "main",
          {
            className: cn(
              "flex-1 min-h-screen transition-all duration-300",
              collapsed ? "ml-16" : "ml-60"
            ),
            children
          }
        )
      ]
    }
  );
}
export {
  AdminLayout as A,
  ShoppingCart as S,
  Tag as T
};
