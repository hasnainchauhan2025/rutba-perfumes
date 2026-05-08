import LuxuryImage from "@/components/LuxuryImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/hooks/useCart";
import { useProductReviews, useProducts } from "@/hooks/useQueries";
import { useWishlist } from "@/hooks/useWishlist";
import type { Product } from "@/types";
import { useParams } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, Heart, Package, ShoppingBag, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export default function ProductDetail() {
  const { slug } = useParams({ from: "/shop/$slug" });
  const { data: products = [], isLoading } = useProducts();
  const product = products.find((p: Product) => p.slug === slug) ?? null;
  const { data: reviews = [] } = useProductReviews(product?.id ?? null);
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const inWishlist = product ? isInWishlist(product.id) : false;

  const selectedVariant = product?.variants[selectedVariantIdx];

  const handleAddToCart = () => {
    if (!product || !selectedVariant) return;
    addToCart.mutate({
      productId: product.id,
      productName: product.name,
      quantity: 1n,
      sizeml: selectedVariant.sizeml,
      unitPrice: selectedVariant.price,
    });
  };

  if (isLoading) {
    return (
      <div className="pt-20 min-h-screen bg-background">
        <div className="container mx-auto px-4 py-12 grid md:grid-cols-2 gap-12">
          <Skeleton className="aspect-[3/4] rounded-2xl bg-muted/20" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4 bg-muted/20" />
            <Skeleton className="h-6 w-1/3 bg-muted/20" />
            <Skeleton className="h-24 bg-muted/20" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div
        className="pt-20 min-h-screen bg-background flex items-center justify-center"
        data-ocid="product_detail.not_found"
      >
        <div className="text-center">
          <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="font-display text-2xl text-foreground mb-3">
            Product Not Found
          </h2>
          <Link to="/shop">
            <Button
              variant="outline"
              className="border-border hover:border-primary"
            >
              Back to Shop
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const avgRating = reviews.length
    ? reviews.reduce((s, r) => s + Number(r.rating), 0) / reviews.length
    : 0;

  return (
    <div
      className="pt-20 min-h-screen bg-background"
      data-ocid="product_detail.page"
    >
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <Link
          to="/shop"
          className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-smooth mb-8"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Shop
        </Link>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Gallery */}
          <div className="space-y-4" data-ocid="product_detail.gallery">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl overflow-hidden"
              style={{ border: "1px solid oklch(0.70 0.12 67 / 0.18)" }}
            >
              <LuxuryImage
                src={
                  product.images[selectedImageIdx]?.getDirectURL() ??
                  "/assets/images/placeholder.svg"
                }
                alt={product.name}
                aspectRatio="portrait"
              />
            </motion.div>
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto">
                {product.images.map((img, imgIdx) => (
                  <button
                    key={img.getDirectURL()}
                    type="button"
                    onClick={() => setSelectedImageIdx(imgIdx)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-smooth ${
                      selectedImageIdx === imgIdx
                        ? "border-primary"
                        : "border-border"
                    }`}
                    data-ocid={`product_detail.gallery_thumb.${imgIdx + 1}`}
                  >
                    <LuxuryImage
                      src={img.getDirectURL()}
                      alt={`${product.name} ${imgIdx + 1}`}
                      aspectRatio="square"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-primary/15 text-primary border-primary/25 text-xs tracking-widest">
                  {product.fragranceFamily}
                </Badge>
                {product.bestseller && (
                  <Badge className="bg-primary/90 text-primary-foreground text-xs">
                    Bestseller
                  </Badge>
                )}
                {product.limitedEdition && (
                  <Badge className="bg-secondary/80 text-secondary-foreground text-xs">
                    Limited Edition
                  </Badge>
                )}
              </div>
              <h1 className="font-display text-3xl md:text-4xl text-foreground mb-2">
                {product.name}
              </h1>
              {reviews.length > 0 && (
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${s <= Math.round(avgRating) ? "fill-primary text-primary" : "text-muted"}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({reviews.length} reviews)
                  </span>
                </div>
              )}
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="font-display text-3xl text-primary">
                ₹{Number(selectedVariant?.price ?? 0).toLocaleString()}
              </span>
            </div>

            {/* Size selector */}
            <div>
              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">
                Select Size
              </p>
              <div
                className="flex gap-3"
                data-ocid="product_detail.size_selector"
              >
                {product.variants.map((v, i) => (
                  <button
                    key={`variant-${Number(v.sizeml)}`}
                    type="button"
                    onClick={() => setSelectedVariantIdx(i)}
                    className={`px-4 py-2 rounded-lg text-sm border-2 transition-smooth ${
                      selectedVariantIdx === i
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:border-primary/40"
                    }`}
                    data-ocid={`product_detail.size_option.${i + 1}`}
                  >
                    {Number(v.sizeml)}ml
                  </button>
                ))}
              </div>
            </div>

            {/* Stock */}
            <p className="text-sm">
              {Number(selectedVariant?.stock ?? 0) > 5 ? (
                <span className="text-green-500">In Stock</span>
              ) : Number(selectedVariant?.stock ?? 0) > 0 ? (
                <span className="text-yellow-500">
                  Only {Number(selectedVariant?.stock)} left
                </span>
              ) : (
                <span className="text-destructive">Out of Stock</span>
              )}
            </p>

            {/* Actions */}
            <div className="flex gap-3" data-ocid="product_detail.actions">
              <Button
                onClick={handleAddToCart}
                disabled={
                  Number(selectedVariant?.stock ?? 0) === 0 ||
                  addToCart.isPending
                }
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 gap-2 tracking-widest"
                data-ocid="product_detail.add_to_cart_button"
              >
                <ShoppingBag className="w-4 h-4" />
                {addToCart.isPending ? "Adding..." : "Add to Cart"}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() =>
                  inWishlist
                    ? removeFromWishlist.mutate(product.id)
                    : addToWishlist.mutate(product.id)
                }
                className="border-border hover:border-primary"
                aria-label={
                  inWishlist ? "Remove from wishlist" : "Add to wishlist"
                }
                data-ocid="product_detail.wishlist_button"
              >
                <Heart
                  className={`w-5 h-5 ${inWishlist ? "fill-primary text-primary" : ""}`}
                />
              </Button>
            </div>

            <Separator className="bg-border/50" />

            {/* Fragrance notes */}
            <div data-ocid="product_detail.notes_section">
              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">
                Fragrance Notes
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Top", notes: product.fragranceNotes.top },
                  { label: "Heart", notes: product.fragranceNotes.middle },
                  { label: "Base", notes: product.fragranceNotes.base },
                ].map(({ label, notes }) => (
                  <div
                    key={label}
                    className="p-3 rounded-lg bg-muted/20 border border-border/40"
                  >
                    <p className="text-xs text-primary tracking-widest mb-2">
                      {label}
                    </p>
                    <ul className="space-y-1">
                      {notes.map((n) => (
                        <li key={n} className="text-xs text-muted-foreground">
                          {n}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        {reviews.length > 0 && (
          <section
            className="mt-16 pt-12 border-t border-border"
            data-ocid="product_detail.reviews_section"
          >
            <h2 className="font-display text-2xl text-foreground mb-8">
              Customer Reviews
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {reviews.map((r, i) => (
                <div
                  key={r.id.toString()}
                  className="p-5 rounded-xl border border-border bg-card"
                  data-ocid={`product_detail.review.item.${i + 1}`}
                >
                  <div className="flex gap-0.5 mb-3">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${s <= Number(r.rating) ? "fill-primary text-primary" : "text-muted"}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground italic mb-3">
                    &ldquo;{r.comment}&rdquo;
                  </p>
                  <p className="text-xs font-medium text-foreground">
                    {r.userName}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
