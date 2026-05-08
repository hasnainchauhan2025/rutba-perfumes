import { d as createLucideIcon, J as useAdminPopups, D as useCreatePopup, K as useUpdatePopup, M as useDeletePopup, r as reactExports, P as PopupTarget, j as jsxRuntimeExports, B as Button, N as Eye, m as motion, c as Badge, I as Input } from "./index-eT9rvv6Z.js";
import { A as AdminLayout } from "./AdminLayout-BAMPO3xn.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-D7GNRDHw.js";
import { L as Label } from "./label-DQMuVDNV.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Bb1tjxkt.js";
import { S as Skeleton } from "./skeleton-UIsMRMpd.js";
import { S as Switch } from "./switch-CCrns05t.js";
import { T as Textarea } from "./textarea-DWQAnY45.js";
import { P as Plus } from "./plus-Bo2w5E31.js";
import { S as SquarePen } from "./square-pen-Cra5GRIh.js";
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
const __iconNode = [
  ["path", { d: "M14 4.1 12 6", key: "ita8i4" }],
  ["path", { d: "m5.1 8-2.9-.8", key: "1go3kf" }],
  ["path", { d: "m6 12-1.9 2", key: "mnht97" }],
  ["path", { d: "M7.2 2.2 8 5.1", key: "1cfko1" }],
  [
    "path",
    {
      d: "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",
      key: "s0h3yz"
    }
  ]
];
const MousePointerClick = createLucideIcon("mouse-pointer-click", __iconNode);
const EMPTY_FORM = {
  title: "",
  description: "",
  enabled: true,
  target: PopupTarget.AllUsers,
  frequencyHours: "24",
  displayDelaySeconds: "3"
};
function AdminPopups() {
  const { data: popups = [], isLoading } = useAdminPopups();
  const createPopup = useCreatePopup();
  const updatePopup = useUpdatePopup();
  const deletePopup = useDeletePopup();
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setDialogOpen(true);
  };
  const openEdit = (popup) => {
    setEditing(popup);
    setForm({
      title: popup.title,
      description: popup.description,
      enabled: popup.enabled,
      target: popup.target,
      frequencyHours: popup.frequencyHours.toString(),
      displayDelaySeconds: popup.displayDelaySeconds.toString()
    });
    setDialogOpen(true);
  };
  const handleSave = async () => {
    const input = {
      title: form.title,
      description: form.description,
      enabled: form.enabled,
      target: form.target,
      frequencyHours: BigInt(Number(form.frequencyHours)),
      displayDelaySeconds: BigInt(Number(form.displayDelaySeconds))
    };
    if (editing) {
      await updatePopup.mutateAsync({ id: editing.id, input });
    } else {
      await createPopup.mutateAsync(input);
    }
    setDialogOpen(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-8 min-h-screen bg-background",
        "data-ocid": "admin_popups.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.4em] uppercase text-primary mb-2", children: "Marketing" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-foreground", children: "Popup Campaigns" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                onClick: openCreate,
                className: "bg-primary text-primary-foreground hover:bg-primary/90 gap-2 tracking-widest",
                "data-ocid": "admin_popups.add_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                  " Create Popup"
                ]
              }
            )
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl bg-muted/20" }, i)) }) : popups.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-20",
              "data-ocid": "admin_popups.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-16 h-16 text-muted-foreground mx-auto mb-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl text-foreground mb-2", children: "No popup campaigns" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "Create your first marketing popup" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    onClick: openCreate,
                    className: "bg-primary text-primary-foreground tracking-widest gap-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                      " Create First Popup"
                    ]
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: [
              "Title",
              "Target",
              "Impressions",
              "Clicks",
              "CVR",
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: popups.map((popup, i) => {
              const cvr = Number(popup.impressions) > 0 ? (Number(popup.clicks) / Number(popup.impressions) * 100).toFixed(1) : "0.0";
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.tr,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { delay: i * 0.04 },
                  className: "border-t border-border hover:bg-muted/10 transition-colors",
                  "data-ocid": `admin_popups.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-5 py-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: popup.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate max-w-[200px]", children: popup.description })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4 text-xs text-muted-foreground", children: popup.target }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-sm text-muted-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" }),
                      Number(popup.impressions).toLocaleString()
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-sm text-muted-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MousePointerClick, { className: "w-3.5 h-3.5" }),
                      Number(popup.clicks).toLocaleString()
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4 text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: Number(cvr) >= 5 ? "text-green-500" : "text-muted-foreground",
                        children: [
                          cvr,
                          "%"
                        ]
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        className: popup.enabled ? "bg-green-500/15 text-green-500 border-green-500/25 text-xs" : "bg-muted text-muted-foreground text-xs",
                        children: popup.enabled ? "Active" : "Disabled"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          variant: "ghost",
                          size: "icon",
                          onClick: () => openEdit(popup),
                          className: "w-8 h-8 text-muted-foreground hover:text-primary",
                          "data-ocid": `admin_popups.edit_button.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "w-4 h-4" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          variant: "ghost",
                          size: "icon",
                          onClick: () => deletePopup.mutate(popup.id),
                          className: "w-8 h-8 text-muted-foreground hover:text-destructive",
                          "data-ocid": `admin_popups.delete_button.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                        }
                      )
                    ] }) })
                  ]
                },
                popup.id.toString()
              );
            }) })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: dialogOpen, onOpenChange: setDialogOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "bg-card border-border max-w-md",
        "data-ocid": "admin_popups.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: editing ? "Edit Popup" : "Create Popup" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "popup-title",
                  className: "text-xs tracking-widest uppercase text-muted-foreground",
                  children: "Title *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "popup-title",
                  value: form.title,
                  onChange: (e) => setForm({ ...form, title: e.target.value }),
                  className: "mt-1.5 bg-background border-border",
                  "data-ocid": "admin_popups.title_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "popup-desc",
                  className: "text-xs tracking-widest uppercase text-muted-foreground",
                  children: "Description"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "popup-desc",
                  value: form.description,
                  onChange: (e) => setForm({ ...form, description: e.target.value }),
                  rows: 3,
                  className: "mt-1.5 bg-background border-border",
                  "data-ocid": "admin_popups.description_textarea"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "popup-delay",
                    className: "text-xs tracking-widest uppercase text-muted-foreground",
                    children: "Display Delay (s)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "popup-delay",
                    type: "number",
                    value: form.displayDelaySeconds,
                    onChange: (e) => setForm({ ...form, displayDelaySeconds: e.target.value }),
                    className: "mt-1.5 bg-background border-border"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "popup-freq",
                    className: "text-xs tracking-widest uppercase text-muted-foreground",
                    children: "Frequency (hrs)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "popup-freq",
                    type: "number",
                    value: form.frequencyHours,
                    onChange: (e) => setForm({ ...form, frequencyHours: e.target.value }),
                    className: "mt-1.5 bg-background border-border"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "popup-target",
                  className: "text-xs tracking-widest uppercase text-muted-foreground",
                  children: "Target Audience"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: form.target,
                  onValueChange: (v) => setForm({ ...form, target: v }),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        id: "popup-target",
                        className: "mt-1.5 bg-background border-border",
                        "data-ocid": "admin_popups.target_select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: Object.values(PopupTarget).map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: t, children: t }, t)) })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Switch,
                {
                  id: "popup-enabled",
                  checked: form.enabled,
                  onCheckedChange: (v) => setForm({ ...form, enabled: v }),
                  "data-ocid": "admin_popups.enabled_switch"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "popup-enabled",
                  className: "text-sm text-foreground cursor-pointer",
                  children: "Enable popup"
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
                onClick: () => setDialogOpen(false),
                className: "border-border",
                "data-ocid": "admin_popups.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                onClick: handleSave,
                disabled: createPopup.isPending || updatePopup.isPending || !form.title,
                className: "bg-primary text-primary-foreground hover:bg-primary/90",
                "data-ocid": "admin_popups.confirm_button",
                children: editing ? "Update" : "Create"
              }
            )
          ] })
        ]
      }
    ) })
  ] });
}
export {
  AdminPopups as default
};
