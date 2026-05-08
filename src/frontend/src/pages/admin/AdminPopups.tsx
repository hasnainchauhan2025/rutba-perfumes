import AdminLayout from "@/components/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  useAdminPopups,
  useCreatePopup,
  useDeletePopup,
  useUpdatePopup,
} from "@/hooks/useQueries";
import { PopupTarget } from "@/types";
import type { Popup } from "@/types";
import { Edit, Eye, MousePointerClick, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface PopupFormState {
  title: string;
  description: string;
  enabled: boolean;
  target: PopupTarget;
  frequencyHours: string;
  displayDelaySeconds: string;
}

const EMPTY_FORM: PopupFormState = {
  title: "",
  description: "",
  enabled: true,
  target: PopupTarget.AllUsers,
  frequencyHours: "24",
  displayDelaySeconds: "3",
};

export default function AdminPopups() {
  const { data: popups = [], isLoading } = useAdminPopups();
  const createPopup = useCreatePopup();
  const updatePopup = useUpdatePopup();
  const deletePopup = useDeletePopup();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Popup | null>(null);
  const [form, setForm] = useState<PopupFormState>(EMPTY_FORM);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setDialogOpen(true);
  };

  const openEdit = (popup: Popup) => {
    setEditing(popup);
    setForm({
      title: popup.title,
      description: popup.description,
      enabled: popup.enabled,
      target: popup.target,
      frequencyHours: popup.frequencyHours.toString(),
      displayDelaySeconds: popup.displayDelaySeconds.toString(),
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
      displayDelaySeconds: BigInt(Number(form.displayDelaySeconds)),
    };
    if (editing) {
      await updatePopup.mutateAsync({ id: editing.id, input });
    } else {
      await createPopup.mutateAsync(input);
    }
    setDialogOpen(false);
  };

  return (
    <AdminLayout>
      <div
        className="p-8 min-h-screen bg-background"
        data-ocid="admin_popups.page"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-primary mb-2">
              Marketing
            </p>
            <h1 className="font-display text-3xl text-foreground">
              Popup Campaigns
            </h1>
          </div>
          <Button
            type="button"
            onClick={openCreate}
            className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 tracking-widest"
            data-ocid="admin_popups.add_button"
          >
            <Plus className="w-4 h-4" /> Create Popup
          </Button>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-24 rounded-xl bg-muted/20" />
            ))}
          </div>
        ) : popups.length === 0 ? (
          <div
            className="text-center py-20"
            data-ocid="admin_popups.empty_state"
          >
            <Eye className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="font-display text-xl text-foreground mb-2">
              No popup campaigns
            </h2>
            <p className="text-muted-foreground mb-6">
              Create your first marketing popup
            </p>
            <Button
              type="button"
              onClick={openCreate}
              className="bg-primary text-primary-foreground tracking-widest gap-2"
            >
              <Plus className="w-4 h-4" /> Create First Popup
            </Button>
          </div>
        ) : (
          <div className="rounded-xl border border-border overflow-hidden">
            <table className="w-full">
              <thead className="bg-card">
                <tr>
                  {[
                    "Title",
                    "Target",
                    "Impressions",
                    "Clicks",
                    "CVR",
                    "Status",
                    "",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs tracking-widest uppercase text-muted-foreground first:pl-5"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {popups.map((popup: Popup, i: number) => {
                  const cvr =
                    Number(popup.impressions) > 0
                      ? (
                          (Number(popup.clicks) / Number(popup.impressions)) *
                          100
                        ).toFixed(1)
                      : "0.0";
                  return (
                    <motion.tr
                      key={popup.id.toString()}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="border-t border-border hover:bg-muted/10 transition-colors"
                      data-ocid={`admin_popups.item.${i + 1}`}
                    >
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-foreground">
                          {popup.title}
                        </p>
                        <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                          {popup.description}
                        </p>
                      </td>
                      <td className="px-4 py-4 text-xs text-muted-foreground">
                        {popup.target}
                      </td>
                      <td className="px-4 py-4">
                        <span className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Eye className="w-3.5 h-3.5" />
                          {Number(popup.impressions).toLocaleString()}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="flex items-center gap-1 text-sm text-muted-foreground">
                          <MousePointerClick className="w-3.5 h-3.5" />
                          {Number(popup.clicks).toLocaleString()}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <span
                          className={
                            Number(cvr) >= 5
                              ? "text-green-500"
                              : "text-muted-foreground"
                          }
                        >
                          {cvr}%
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <Badge
                          className={
                            popup.enabled
                              ? "bg-green-500/15 text-green-500 border-green-500/25 text-xs"
                              : "bg-muted text-muted-foreground text-xs"
                          }
                        >
                          {popup.enabled ? "Active" : "Disabled"}
                        </Badge>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => openEdit(popup)}
                            className="w-8 h-8 text-muted-foreground hover:text-primary"
                            data-ocid={`admin_popups.edit_button.${i + 1}`}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => deletePopup.mutate(popup.id)}
                            className="w-8 h-8 text-muted-foreground hover:text-destructive"
                            data-ocid={`admin_popups.delete_button.${i + 1}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          className="bg-card border-border max-w-md"
          data-ocid="admin_popups.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground">
              {editing ? "Edit Popup" : "Create Popup"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label
                htmlFor="popup-title"
                className="text-xs tracking-widest uppercase text-muted-foreground"
              >
                Title *
              </Label>
              <Input
                id="popup-title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="mt-1.5 bg-background border-border"
                data-ocid="admin_popups.title_input"
              />
            </div>
            <div>
              <Label
                htmlFor="popup-desc"
                className="text-xs tracking-widest uppercase text-muted-foreground"
              >
                Description
              </Label>
              <Textarea
                id="popup-desc"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                rows={3}
                className="mt-1.5 bg-background border-border"
                data-ocid="admin_popups.description_textarea"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label
                  htmlFor="popup-delay"
                  className="text-xs tracking-widest uppercase text-muted-foreground"
                >
                  Display Delay (s)
                </Label>
                <Input
                  id="popup-delay"
                  type="number"
                  value={form.displayDelaySeconds}
                  onChange={(e) =>
                    setForm({ ...form, displayDelaySeconds: e.target.value })
                  }
                  className="mt-1.5 bg-background border-border"
                />
              </div>
              <div>
                <Label
                  htmlFor="popup-freq"
                  className="text-xs tracking-widest uppercase text-muted-foreground"
                >
                  Frequency (hrs)
                </Label>
                <Input
                  id="popup-freq"
                  type="number"
                  value={form.frequencyHours}
                  onChange={(e) =>
                    setForm({ ...form, frequencyHours: e.target.value })
                  }
                  className="mt-1.5 bg-background border-border"
                />
              </div>
            </div>
            <div>
              <Label
                htmlFor="popup-target"
                className="text-xs tracking-widest uppercase text-muted-foreground"
              >
                Target Audience
              </Label>
              <Select
                value={form.target}
                onValueChange={(v) =>
                  setForm({ ...form, target: v as PopupTarget })
                }
              >
                <SelectTrigger
                  id="popup-target"
                  className="mt-1.5 bg-background border-border"
                  data-ocid="admin_popups.target_select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(PopupTarget).map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-3">
              <Switch
                id="popup-enabled"
                checked={form.enabled}
                onCheckedChange={(v) => setForm({ ...form, enabled: v })}
                data-ocid="admin_popups.enabled_switch"
              />
              <label
                htmlFor="popup-enabled"
                className="text-sm text-foreground cursor-pointer"
              >
                Enable popup
              </label>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setDialogOpen(false)}
              className="border-border"
              data-ocid="admin_popups.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSave}
              disabled={
                createPopup.isPending || updatePopup.isPending || !form.title
              }
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-ocid="admin_popups.confirm_button"
            >
              {editing ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
