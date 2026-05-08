import LuxuryImage from "@/components/LuxuryImage";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/hooks/useCart";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Package, ShoppingBag, Trash2 } from "lucide-react";
import { motion } from "motion/react";

export default function Cart() {
  const { cart, isLoading, subtotal, removeFromCart, updateCartItem } =
    useCart();
  const items = cart?.items ?? [];

  return (
    <div className="pt-20 min-h-screen bg-background" data-ocid="cart.page">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-primary mb-2">
            Your Selection
          </p>
          <h1 className="font-display text-3xl text-foreground">
            Shopping Cart
          </h1>
        </motion.div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-24 rounded-xl bg-muted/20" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-20" data-ocid="cart.empty_state">
            <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="font-display text-2xl text-foreground mb-3">
              Your cart is empty
            </h2>
            <p className="text-muted-foreground mb-8">
              Discover our luxury fragrance collection
            </p>
            <Link to="/shop" data-ocid="cart.shop_button">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest gap-2">
                <Package className="w-4 h-4" /> Browse Collection
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Items list */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, i) => (
                <motion.div
                  key={`${item.productId}-${item.sizeml}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="flex gap-4 p-4 rounded-xl border border-border bg-card"
                  data-ocid={`cart.item.${i + 1}`}
                >
                  <div className="w-20 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-muted/20">
                    <div className="w-full h-full flex items-center justify-center">
                      <Package className="w-8 h-8 text-muted-foreground" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-base text-foreground truncate">
                      {item.productName}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {Number(item.sizeml)}ml
                    </p>
                    <p className="text-primary font-medium mt-1">
                      ₹{Number(item.unitPrice).toLocaleString()}
                    </p>
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center gap-2 border border-border rounded-lg">
                        <button
                          type="button"
                          onClick={() =>
                            Number(item.quantity) > 1 &&
                            updateCartItem.mutate({
                              productId: item.productId,
                              sizeml: item.sizeml,
                              quantity: BigInt(Number(item.quantity) - 1),
                            })
                          }
                          className="px-3 py-1 text-muted-foreground hover:text-foreground transition-smooth"
                          aria-label="Decrease quantity"
                          data-ocid={`cart.decrease_qty_button.${i + 1}`}
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm">
                          {Number(item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartItem.mutate({
                              productId: item.productId,
                              sizeml: item.sizeml,
                              quantity: BigInt(Number(item.quantity) + 1),
                            })
                          }
                          className="px-3 py-1 text-muted-foreground hover:text-foreground transition-smooth"
                          aria-label="Increase quantity"
                          data-ocid={`cart.increase_qty_button.${i + 1}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      removeFromCart.mutate({
                        productId: item.productId,
                        sizeml: item.sizeml,
                      })
                    }
                    className="self-start p-2 text-muted-foreground hover:text-destructive transition-smooth"
                    aria-label="Remove item"
                    data-ocid={`cart.delete_button.${i + 1}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div
                className="p-6 rounded-xl border border-border bg-card sticky top-24"
                data-ocid="cart.order_summary"
              >
                <h2 className="font-display text-lg text-foreground mb-5">
                  Order Summary
                </h2>
                <div className="space-y-3 mb-5">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-foreground">
                      ₹{subtotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-foreground">Free</span>
                  </div>
                </div>
                <Separator className="bg-border/50 mb-5" />
                <div className="flex justify-between font-medium mb-6">
                  <span>Total</span>
                  <span className="text-primary font-display text-xl">
                    ₹{subtotal.toLocaleString()}
                  </span>
                </div>
                <Link to="/checkout" data-ocid="cart.checkout_button">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest gap-2">
                    Proceed to Checkout <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/shop">
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full mt-3 text-muted-foreground hover:text-primary"
                  >
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
