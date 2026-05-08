import LuxuryImage from "@/components/LuxuryImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";
import { Link } from "@tanstack/react-router";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";

interface ProductCardProps {
  product: Product;
  index?: number;
  className?: string;
}

export default function ProductCard({
  product,
  index = 0,
  className,
}: ProductCardProps) {
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);
  const lowestPrice = product.variants.reduce(
    (min, v) => (Number(v.price) < min ? Number(v.price) : min),
    Number(product.variants[0]?.price ?? 0),
  );
  const defaultVariant = product.variants[0];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!defaultVariant) return;
    addToCart.mutate({
      productId: product.id,
      productName: product.name,
      quantity: 1n,
      sizeml: defaultVariant.sizeml,
      unitPrice: defaultVariant.price,
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inWishlist) {
      removeFromWishlist.mutate(product.id);
    } else {
      addToWishlist.mutate(product.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.4, 0, 0.2, 1],
      }}
      className={cn("group relative", className)}
      data-ocid={`product_card.item.${index + 1}`}
    >
      <Link to={`/shop/${product.slug}`} className="block">
        {/* Image area */}
        <div
          className="relative overflow-hidden rounded-xl mb-4"
          style={{
            background:
              "linear-gradient(160deg, oklch(0.20 0.02 67 / 0.5), oklch(0.15 0.01 330 / 0.8))",
            border: "1px solid oklch(0.70 0.12 67 / 0.12)",
          }}
        >
          <LuxuryImage
            src={
              product.images[0]?.getDirectURL() ??
              "/assets/images/placeholder.svg"
            }
            alt={product.name}
            aspectRatio="portrait"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.bestseller && (
              <Badge className="bg-primary/90 text-primary-foreground text-[10px] tracking-widest uppercase">
                Bestseller
              </Badge>
            )}
            {product.limitedEdition && (
              <Badge className="bg-secondary/90 text-secondary-foreground text-[10px] tracking-widest uppercase">
                Limited
              </Badge>
            )}
            {product.featured && (
              <Badge
                variant="outline"
                className="border-primary/50 text-primary text-[10px] tracking-widest uppercase bg-background/60"
              >
                Featured
              </Badge>
            )}
          </div>

          {/* Wishlist */}
          <button
            type="button"
            onClick={handleWishlist}
            className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full bg-card/70 backdrop-blur-sm transition-smooth hover:bg-card"
            aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            data-ocid={`product_card.wishlist_toggle.${index + 1}`}
          >
            <Heart
              className={cn(
                "w-4 h-4 transition-smooth",
                inWishlist
                  ? "fill-primary text-primary"
                  : "text-muted-foreground",
              )}
            />
          </button>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-smooth flex items-end justify-center pb-4 gap-2">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs tracking-widest uppercase font-medium hover:bg-primary/90 transition-smooth"
              data-ocid={`product_card.add_to_cart_button.${index + 1}`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Add to Cart
            </button>
            <div className="flex items-center gap-1 px-3 py-2 rounded-full bg-card/80 text-xs text-foreground">
              <Eye className="w-3.5 h-3.5" />
              View
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-1 px-1">
          <p className="text-xs text-muted-foreground tracking-widest uppercase">
            {product.fragranceFamily}
          </p>
          <h3 className="font-display text-base text-foreground group-hover:text-primary transition-smooth truncate">
            {product.name}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-primary font-medium">
              ₹{lowestPrice.toLocaleString()}
            </span>
            <span className="text-xs text-muted-foreground">
              {product.gender}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
