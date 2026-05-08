import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/useCart";
import { useCreateOrder } from "@/hooks/useQueries";
import { useNavigate } from "@tanstack/react-router";
import { CheckCircle, CreditCard, Package } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export default function Checkout() {
  const { cart, subtotal } = useCart();
  const createOrder = useCreateOrder();
  const navigate = useNavigate();
  const [step, setStep] = useState<"address" | "payment" | "success">(
    "address",
  );
  const [addr, setAddr] = useState({
    fullName: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  });

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addr.fullName || !addr.phone || !addr.addressLine1 || !addr.city) {
      toast.error("Please fill in all required fields");
      return;
    }
    setStep("payment");
  };

  const handlePlaceOrder = async () => {
    if (!cart?.items.length) return;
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
            unitPrice: item.unitPrice,
          })),
        },
      });
      setStep("success");
    } catch {
      toast.error("Failed to place order");
    }
  };

  if (step === "success") {
    return (
      <div
        className="pt-20 min-h-screen bg-background flex items-center justify-center"
        data-ocid="checkout.success_state"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-sm"
        >
          <div className="w-20 h-20 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-primary" />
          </div>
          <h2 className="font-display text-3xl text-foreground mb-3">
            Order Placed!
          </h2>
          <p className="text-muted-foreground mb-8">
            Your RUTBA fragrances are on their way. You will receive an update
            shortly.
          </p>
          <Button
            onClick={() => navigate({ to: "/account/orders" })}
            className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest"
            data-ocid="checkout.view_orders_button"
          >
            View My Orders
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-background" data-ocid="checkout.page">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-primary mb-2">
            Secure Checkout
          </p>
          <h1 className="font-display text-3xl text-foreground">
            Complete Your Order
          </h1>
        </motion.div>

        {/* Steps */}
        <div className="flex items-center gap-4 mb-10">
          {["address", "payment"].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-smooth ${
                  step === s
                    ? "bg-primary text-primary-foreground"
                    : step === "payment" && s === "address"
                      ? "bg-primary/30 text-primary"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {i + 1}
              </div>
              <span className="text-sm capitalize text-muted-foreground">
                {s}
              </span>
              {i < 1 && <div className="w-8 h-px bg-border" />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step === "address" && (
              <form
                onSubmit={handleAddressSubmit}
                className="space-y-5"
                data-ocid="checkout.address_form"
              >
                <div className="p-6 rounded-xl border border-border bg-card">
                  <h2 className="font-display text-lg text-foreground mb-5">
                    Shipping Address
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <Label
                        htmlFor="fullName"
                        className="text-xs tracking-widest uppercase text-muted-foreground"
                      >
                        Full Name *
                      </Label>
                      <Input
                        id="fullName"
                        value={addr.fullName}
                        onChange={(e) =>
                          setAddr({ ...addr, fullName: e.target.value })
                        }
                        className="mt-1.5 bg-background border-border"
                        data-ocid="checkout.full_name_input"
                      />
                    </div>
                    <div className="col-span-2">
                      <Label
                        htmlFor="phone"
                        className="text-xs tracking-widest uppercase text-muted-foreground"
                      >
                        Phone *
                      </Label>
                      <Input
                        id="phone"
                        value={addr.phone}
                        onChange={(e) =>
                          setAddr({ ...addr, phone: e.target.value })
                        }
                        className="mt-1.5 bg-background border-border"
                        data-ocid="checkout.phone_input"
                      />
                    </div>
                    <div className="col-span-2">
                      <Label
                        htmlFor="address"
                        className="text-xs tracking-widest uppercase text-muted-foreground"
                      >
                        Address Line 1 *
                      </Label>
                      <Input
                        id="address"
                        value={addr.addressLine1}
                        onChange={(e) =>
                          setAddr({ ...addr, addressLine1: e.target.value })
                        }
                        className="mt-1.5 bg-background border-border"
                        data-ocid="checkout.address_input"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="city"
                        className="text-xs tracking-widest uppercase text-muted-foreground"
                      >
                        City *
                      </Label>
                      <Input
                        id="city"
                        value={addr.city}
                        onChange={(e) =>
                          setAddr({ ...addr, city: e.target.value })
                        }
                        className="mt-1.5 bg-background border-border"
                        data-ocid="checkout.city_input"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="state"
                        className="text-xs tracking-widest uppercase text-muted-foreground"
                      >
                        State
                      </Label>
                      <Input
                        id="state"
                        value={addr.state}
                        onChange={(e) =>
                          setAddr({ ...addr, state: e.target.value })
                        }
                        className="mt-1.5 bg-background border-border"
                        data-ocid="checkout.state_input"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="pin"
                        className="text-xs tracking-widest uppercase text-muted-foreground"
                      >
                        Postal Code
                      </Label>
                      <Input
                        id="pin"
                        value={addr.postalCode}
                        onChange={(e) =>
                          setAddr({ ...addr, postalCode: e.target.value })
                        }
                        className="mt-1.5 bg-background border-border"
                        data-ocid="checkout.postal_code_input"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="country"
                        className="text-xs tracking-widest uppercase text-muted-foreground"
                      >
                        Country
                      </Label>
                      <Input
                        id="country"
                        value={addr.country}
                        readOnly
                        className="mt-1.5 bg-muted/20 border-border"
                      />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    className="mt-6 w-full bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest"
                    data-ocid="checkout.address_submit_button"
                  >
                    Continue to Payment
                  </Button>
                </div>
              </form>
            )}

            {step === "payment" && (
              <div
                className="p-6 rounded-xl border border-border bg-card"
                data-ocid="checkout.payment_section"
              >
                <h2 className="font-display text-lg text-foreground mb-5">
                  Payment Method
                </h2>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 p-4 rounded-lg border-2 border-primary bg-primary/5">
                    <Package className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Cash on Delivery
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Pay when your order arrives
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep("address")}
                    className="border-border hover:border-primary"
                    data-ocid="checkout.back_button"
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    onClick={handlePlaceOrder}
                    disabled={createOrder.isPending}
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest"
                    data-ocid="checkout.place_order_button"
                  >
                    <CreditCard className="w-4 h-4 mr-2" />
                    {createOrder.isPending ? "Placing Order..." : "Place Order"}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div
            className="p-5 rounded-xl border border-border bg-card h-fit sticky top-24"
            data-ocid="checkout.order_summary"
          >
            <h3 className="font-display text-base text-foreground mb-4">
              Order Summary
            </h3>
            <div className="space-y-3 mb-4">
              {(cart?.items ?? []).map((item) => (
                <div
                  key={`${item.productId}-${item.sizeml}`}
                  className="flex justify-between text-sm"
                >
                  <span className="text-muted-foreground truncate mr-2">
                    {item.productName} ({Number(item.sizeml)}ml) ×
                    {Number(item.quantity)}
                  </span>
                  <span className="text-foreground flex-shrink-0">
                    ₹
                    {(
                      Number(item.unitPrice) * Number(item.quantity)
                    ).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
            <Separator className="bg-border/50 mb-4" />
            <div className="flex justify-between font-medium">
              <span>Total</span>
              <span className="text-primary">₹{subtotal.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
