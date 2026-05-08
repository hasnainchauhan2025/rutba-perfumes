import { createActor } from "@/backend";
import type { CartItemInput } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useCart() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();

  const { data: cart, isLoading } = useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCart();
    },
    enabled: !!actor && !isFetching,
  });

  const addToCart = useMutation({
    mutationFn: async (item: CartItemInput) => {
      if (!actor) throw new Error("Not connected");
      return actor.addToCart(item);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Added to cart", {
        description: "Item successfully added to your cart",
      });
    },
    onError: () => {
      toast.error("Failed to add item", { description: "Please try again" });
    },
  });

  const removeFromCart = useMutation({
    mutationFn: async ({
      productId,
      sizeml,
    }: { productId: bigint; sizeml: bigint }) => {
      if (!actor) throw new Error("Not connected");
      return actor.removeFromCart(productId, sizeml);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Removed from cart");
    },
  });

  const updateCartItem = useMutation({
    mutationFn: async ({
      productId,
      sizeml,
      quantity,
    }: { productId: bigint; sizeml: bigint; quantity: bigint }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateCartItem(productId, sizeml, quantity);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const clearCart = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.clearCart();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  const itemCount =
    cart?.items.reduce((sum, item) => sum + Number(item.quantity), 0) ?? 0;
  const subtotal =
    cart?.items.reduce(
      (sum, item) => sum + Number(item.unitPrice) * Number(item.quantity),
      0,
    ) ?? 0;

  return {
    cart,
    isLoading,
    itemCount,
    subtotal,
    addToCart,
    removeFromCart,
    updateCartItem,
    clearCart,
  };
}
