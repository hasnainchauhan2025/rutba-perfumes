import { createActor } from "@/backend";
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
import { Switch } from "@/components/ui/switch";
import { useAdminCoupons, useCreateCoupon } from "@/hooks/useQueries";
import { DiscountType } from "@/types";
import type { Coupon } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CalendarDays, Percent, Plus, Tag, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

function useDeleteCoupon() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (code: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminDeleteCoupon(code);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["coupons"] });
      toast.success("Coupon deleted");
    },
    onError: () => toast.error("Failed to delete coupon"),
  });
}

interface CouponFormState {
  code: string;
  discountType: DiscountType;
  discountValue: string;
  minOrderAmount: string;
  maxUses: string;
  expiresAt: string;
  active: boolean;
}

const EMPTY: CouponFormState = {
  code: "",
  discountType: DiscountType.Percentage,
  discountValue: "",
  minOrderAmount: "0",
  maxUses: "",
  expiresAt: "",
  active: true,
};

function formatTs(ts?: bigint) {
  if (!ts) return "—";
  return new Date(Number(ts)).toLocaleDateString();
}

export default function AdminCoupons() {
  const { data: coupons = [], isLoading } = useAdminCoupons();
  const createCoupon = useCreateCoupon();
  const deleteCoupon = useDeleteCoupon();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<CouponFormState>(EMPTY);

  const handleSave = async () => {
    if (!form.code.trim() || !form.discountValue) return;
    const expiresAtMs = form.expiresAt
      ? BigInt(new Date(form.expiresAt).getTime())
      : undefined;
    await createCoupon.mutateAsync({
      code: form.code.trim().toUpperCase(),
      discountType: form.discountType,
      discountValue: BigInt(Math.round(Number(form.discountValue))),
      minOrderAmount: BigInt(Math.round(Number(form.minOrderAmount) || 0)),
      maxUses: form.maxUses ? BigInt(Number(form.maxUses)) : undefined,
      expiresAt: expiresAtMs,
      active: form.active,
    });
    setOpen(false);
    setForm(EMPTY);
  };

  return (
    <AdminLayout>
      <div
        className="p-8 min-h-screen bg-background"
        data-ocid="admin_coupons.page"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-primary mb-2">
              Marketing
            </p>
            <h1 className="font-display text-3xl text-foreground">Coupons</h1>
          </div>
          <Button
            type="button"
            onClick={() => {
              setForm(EMPTY);
              setOpen(true);
            }}
            className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 tracking-widest"
            data-ocid="admin_coupons.add_button"
          >
            <Plus className="w-4 h-4" /> Create Coupon
          </Button>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-16 rounded-xl bg-muted/15 animate-pulse"
              />
            ))}
          </div>
        ) : coupons.length === 0 ? (
          <div
            className="text-center py-20"
            data-ocid="admin_coupons.empty_state"
          >
            <Tag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="font-display text-xl text-foreground mb-2">
              No coupons yet
            </h2>
            <p className="text-muted-foreground mb-6">
              Create discount codes for your customers
            </p>
            <Button
              type="button"
              onClick={() => setOpen(true)}
              className="bg-primary text-primary-foreground tracking-widest gap-2"
            >
              <Plus className="w-4 h-4" /> Create First Coupon
            </Button>
          </div>
        ) : (
          <div className="rounded-xl border border-border overflow-hidden">
            <table className="w-full">
              <thead className="bg-card">
                <tr>
                  {[
                    "Code",
                    "Type",
                    "Value",
                    "Min Order",
                    "Uses",
                    "Expires",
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
                {coupons.map((coupon: Coupon, i: number) => (
                  <motion.tr
                    key={coupon.code}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                    className="border-t border-border hover:bg-muted/10 transition-colors"
                    data-ocid={`admin_coupons.item.${i + 1}`}
                  >
                    <td className="px-5 py-3">
                      <span className="font-mono text-sm font-semibold text-primary tracking-widest">
                        {coupon.code}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        {coupon.discountType === DiscountType.Percentage ? (
                          <Percent className="w-3 h-3" />
                        ) : (
                          "₹"
                        )}
                        {coupon.discountType}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-foreground">
                      {coupon.discountType === DiscountType.Percentage
                        ? `${Number(coupon.discountValue)}%`
                        : `₹${Number(coupon.discountValue).toLocaleString()}`}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      ₹{Number(coupon.minOrderAmount).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {Number(coupon.usedCount)}
                      {coupon.maxUses ? ` / ${Number(coupon.maxUses)}` : ""}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <CalendarDays className="w-3 h-3" />
                        {formatTs(coupon.expiresAt)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        className={
                          coupon.active
                            ? "bg-green-500/15 text-green-500 border-green-500/25 text-xs"
                            : "bg-muted text-muted-foreground text-xs"
                        }
                      >
                        {coupon.active ? "Active" : "Inactive"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteCoupon.mutate(coupon.code)}
                        className="text-muted-foreground hover:text-destructive w-8 h-8"
                        data-ocid={`admin_coupons.delete_button.${i + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="bg-card border-border max-w-md"
          data-ocid="admin_coupons.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground">
              Create Coupon
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label
                htmlFor="coupon-code"
                className="text-xs tracking-widest uppercase text-muted-foreground"
              >
                Coupon Code *
              </Label>
              <Input
                id="coupon-code"
                value={form.code}
                onChange={(e) =>
                  setForm({ ...form, code: e.target.value.toUpperCase() })
                }
                placeholder="SUMMER20"
                className="mt-1.5 bg-background border-border font-mono tracking-widest"
                data-ocid="admin_coupons.code_input"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label
                  htmlFor="coupon-type"
                  className="text-xs tracking-widest uppercase text-muted-foreground"
                >
                  Discount Type
                </Label>
                <Select
                  value={form.discountType}
                  onValueChange={(v) =>
                    setForm({ ...form, discountType: v as DiscountType })
                  }
                >
                  <SelectTrigger
                    id="coupon-type"
                    className="mt-1.5 bg-background border-border"
                    data-ocid="admin_coupons.type_select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={DiscountType.Percentage}>
                      Percentage (%)
                    </SelectItem>
                    <SelectItem value={DiscountType.Fixed}>Flat (₹)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label
                  htmlFor="coupon-value"
                  className="text-xs tracking-widest uppercase text-muted-foreground"
                >
                  Discount Value *
                </Label>
                <Input
                  id="coupon-value"
                  type="number"
                  value={form.discountValue}
                  onChange={(e) =>
                    setForm({ ...form, discountValue: e.target.value })
                  }
                  placeholder={
                    form.discountType === DiscountType.Percentage ? "20" : "500"
                  }
                  className="mt-1.5 bg-background border-border"
                  data-ocid="admin_coupons.value_input"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label
                  htmlFor="coupon-min"
                  className="text-xs tracking-widest uppercase text-muted-foreground"
                >
                  Min Order (₹)
                </Label>
                <Input
                  id="coupon-min"
                  type="number"
                  value={form.minOrderAmount}
                  onChange={(e) =>
                    setForm({ ...form, minOrderAmount: e.target.value })
                  }
                  className="mt-1.5 bg-background border-border"
                />
              </div>
              <div>
                <Label
                  htmlFor="coupon-maxuses"
                  className="text-xs tracking-widest uppercase text-muted-foreground"
                >
                  Max Uses
                </Label>
                <Input
                  id="coupon-maxuses"
                  type="number"
                  value={form.maxUses}
                  onChange={(e) =>
                    setForm({ ...form, maxUses: e.target.value })
                  }
                  placeholder="Unlimited"
                  className="mt-1.5 bg-background border-border"
                />
              </div>
            </div>
            <div>
              <Label
                htmlFor="coupon-expires"
                className="text-xs tracking-widest uppercase text-muted-foreground"
              >
                Expiry Date
              </Label>
              <Input
                id="coupon-expires"
                type="date"
                value={form.expiresAt}
                onChange={(e) =>
                  setForm({ ...form, expiresAt: e.target.value })
                }
                className="mt-1.5 bg-background border-border"
                data-ocid="admin_coupons.expiry_input"
              />
            </div>
            <div className="flex items-center gap-3">
              <Switch
                id="coupon-active"
                checked={form.active}
                onCheckedChange={(v) => setForm({ ...form, active: v })}
                data-ocid="admin_coupons.active_switch"
              />
              <label
                htmlFor="coupon-active"
                className="text-sm text-foreground cursor-pointer"
              >
                Active immediately
              </label>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="border-border"
              data-ocid="admin_coupons.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSave}
              disabled={
                createCoupon.isPending || !form.code || !form.discountValue
              }
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-ocid="admin_coupons.confirm_button"
            >
              {createCoupon.isPending ? "Creating..." : "Create Coupon"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
