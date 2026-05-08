import LuxuryImage from "@/components/LuxuryImage";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { useProducts } from "@/hooks/useQueries";
import { useWishlist } from "@/hooks/useWishlist";
import type { Product } from "@/types";
import { Link } from "@tanstack/react-router";
import { Heart, Package, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { data: products = [] } = useProducts();
  const { addToCart } = useCart();

  const wishlistProducts = products.filter((p: Product) =>
    wishlist.includes(p.id),
  );

  return (
    <div className="pt-20 min-h-screen bg-background" data-ocid="wishlist.page">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-primary mb-2">
            Saved Items
          </p>
          <h1 className="font-display text-3xl text-foreground">My Wishlist</h1>
        </motion.div>

        {wishlistProducts.length === 0 ? (
          <div className="text-center py-20" data-ocid="wishlist.empty_state">
            <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="font-display text-2xl text-foreground mb-3">
              Your wishlist is empty
            </h2>
            <p className="text-muted-foreground mb-8">
              Save your favourite fragrances here
            </p>
            <Link to="/shop" data-ocid="wishlist.shop_button">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest gap-2">
                <Package className="w-4 h-4" /> Browse Collection
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {wishlistProducts.map((product: Product, i: number) => (
              <motion.div
                key={product.id.toString()}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="group"
                data-ocid={`wishlist.item.${i + 1}`}
              >
                <div
                  className="relative rounded-xl overflow-hidden mb-3"
                  style={{ border: "1px solid oklch(0.70 0.12 67 / 0.12)" }}
                >
                  <Link to={`/shop/${product.slug}`}>
                    <LuxuryImage
                      src={
                        product.images[0]?.getDirectURL() ??
                        "/assets/images/placeholder.svg"
                      }
                      alt={product.name}
                      aspectRatio="portrait"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist.mutate(product.id)}
                    className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-card/70 text-primary hover:bg-card transition-smooth"
                    aria-label="Remove from wishlist"
                    data-ocid={`wishlist.remove_button.${i + 1}`}
                  >
                    <Heart className="w-4 h-4 fill-primary" />
                  </button>
                </div>
                <p className="text-xs text-muted-foreground tracking-widest uppercase mb-1">
                  {product.fragranceFamily}
                </p>
                <h3 className="font-display text-sm text-foreground mb-1 group-hover:text-primary transition-smooth truncate">
                  {product.name}
                </h3>
                <p className="text-primary text-sm mb-3">
                  ₹{Number(product.variants[0]?.price ?? 0).toLocaleString()}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    product.variants[0] &&
                    addToCart.mutate({
                      productId: product.id,
                      productName: product.name,
                      quantity: 1n,
                      sizeml: product.variants[0].sizeml,
                      unitPrice: product.variants[0].price,
                    })
                  }
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:border-primary hover:text-primary transition-smooth"
                  data-ocid={`wishlist.add_to_cart_button.${i + 1}`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
