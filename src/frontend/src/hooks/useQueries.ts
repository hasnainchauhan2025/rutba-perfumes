import { createActor } from "@/backend";
import type {
  CouponInput,
  OrderId,
  OrderInput,
  OrderStatus,
  PopupId,
  PopupInput,
  ProductId,
  ProductInput,
  QuizAnswerInput,
  ReviewInput,
  ShoppingItem,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFeaturedProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFeaturedProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProduct(id: ProductId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["product", id?.toString()],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getProduct(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useProductReviews(productId: ProductId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["reviews", productId?.toString()],
    queryFn: async () => {
      if (!actor || !productId) return [];
      return actor.getProductReviews(productId);
    },
    enabled: !!actor && !isFetching && !!productId,
  });
}

export function useActivePopups() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["popups", "active"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActivePopups();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
  });
}

export function useAdminPopups() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["popups", "admin"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminListPopups();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminOrders() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["orders", "admin"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminListOrders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUserOrders() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["orders", "user"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUserOrders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useOrder(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["order", id?.toString()],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getOrder(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useAdminAnalytics() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["adminAnalytics"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAdminAnalytics();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 2,
  });
}

export function useMyQuizResult() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["quizResult"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyQuizResult();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminCoupons() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["coupons", "admin"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminListCoupons();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddProduct() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: ProductInput) => {
      if (!actor) throw new Error("Not connected");
      return actor.addProduct(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product added successfully");
    },
    onError: () => toast.error("Failed to add product"),
  });
}

export function useUpdateProduct() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: { id: ProductId; input: ProductInput }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateProduct(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product updated");
    },
    onError: () => toast.error("Failed to update product"),
  });
}

export function useDeleteProduct() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: ProductId) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteProduct(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product deleted");
    },
    onError: () => toast.error("Failed to delete product"),
  });
}

export function useAddReview() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      input,
      userName,
    }: { input: ReviewInput; userName: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addReview(input, userName);
    },
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({
        queryKey: ["reviews", vars.input.productId.toString()],
      });
      toast.success("Review submitted");
    },
    onError: () => toast.error("Failed to submit review"),
  });
}

export function useCreateOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      input,
      discount = 0n,
    }: { input: OrderInput; discount?: bigint }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createOrder(input, discount);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: () => toast.error("Failed to create order"),
  });
}

export function useUpdateOrderStatus() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: { id: OrderId; status: OrderStatus }) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminUpdateOrderStatus(id, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      toast.success("Order status updated");
    },
    onError: () => toast.error("Failed to update order"),
  });
}

export function useCreatePopup() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: PopupInput) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminCreatePopup(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["popups"] });
      toast.success("Popup created");
    },
    onError: () => toast.error("Failed to create popup"),
  });
}

export function useUpdatePopup() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: PopupId; input: PopupInput }) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminUpdatePopup(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["popups"] });
      toast.success("Popup updated");
    },
    onError: () => toast.error("Failed to update popup"),
  });
}

export function useDeletePopup() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: PopupId) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminDeletePopup(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["popups"] });
      toast.success("Popup deleted");
    },
    onError: () => toast.error("Failed to delete popup"),
  });
}

export function useSubmitQuiz() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      answers,
      recommendedProductIds,
    }: { answers: QuizAnswerInput[]; recommendedProductIds: bigint[] }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitQuizAnswers(answers, recommendedProductIds);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quizResult"] });
    },
    onError: () => toast.error("Failed to submit quiz"),
  });
}

export function useValidateCoupon() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async ({
      code,
      orderAmount,
    }: { code: string; orderAmount: bigint }) => {
      if (!actor) throw new Error("Not connected");
      return actor.validateCoupon(code, orderAmount);
    },
  });
}

export function useCreateCoupon() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CouponInput) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminCreateCoupon(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["coupons"] });
      toast.success("Coupon created");
    },
    onError: () => toast.error("Failed to create coupon"),
  });
}

export function useCreateCheckoutSession() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async ({
      items,
      successUrl,
      cancelUrl,
    }: { items: ShoppingItem[]; successUrl: string; cancelUrl: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createCheckoutSession(items, successUrl, cancelUrl);
    },
    onError: () => toast.error("Failed to create checkout session"),
  });
}

export function useRecordPopupImpression() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) return;
      return actor.recordPopupImpression(id);
    },
  });
}

export function useRecordPopupClick() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) return;
      return actor.recordPopupClick(id);
    },
  });
}
