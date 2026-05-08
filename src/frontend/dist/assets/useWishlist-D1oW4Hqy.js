import { W as useActor, y as useQueryClient, a8 as useQuery, Y as useMutation, o as ue, Z as createActor } from "./index-eT9rvv6Z.js";
function useWishlist() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const { data: wishlist = [], isLoading } = useQuery({
    queryKey: ["wishlist"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getWishlist();
    },
    enabled: !!actor && !isFetching
  });
  const addToWishlist = useMutation({
    mutationFn: async (productId) => {
      if (!actor) throw new Error("Not connected");
      return actor.addToWishlist(productId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
      ue.success("Added to wishlist");
    }
  });
  const removeFromWishlist = useMutation({
    mutationFn: async (productId) => {
      if (!actor) throw new Error("Not connected");
      return actor.removeFromWishlist(productId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
      ue.success("Removed from wishlist");
    }
  });
  const isInWishlist = (productId) => wishlist.includes(productId);
  return {
    wishlist,
    isLoading,
    addToWishlist,
    removeFromWishlist,
    isInWishlist
  };
}
export {
  useWishlist as u
};
