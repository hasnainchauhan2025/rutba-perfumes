import AdminLayout from "@/components/AdminLayout";
import LuxuryImage from "@/components/LuxuryImage";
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
import { Skeleton } from "@/components/ui/skeleton";
import { useDeleteProduct, useProducts } from "@/hooks/useQueries";
import type { Product } from "@/types";
import { Link } from "@tanstack/react-router";
import { Edit, Package, Plus, Search, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export default function AdminProducts() {
  const { data: products = [], isLoading } = useProducts();
  const deleteProduct = useDeleteProduct();
  const [search, setSearch] = useState("");
  const [confirmId, setConfirmId] = useState<bigint | null>(null);

  const filtered = products.filter((p: Product) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDelete = () => {
    if (confirmId !== null) {
      deleteProduct.mutate(confirmId);
      setConfirmId(null);
    }
  };

  return (
    <AdminLayout>
      <div
        className="p-8 min-h-screen bg-background"
        data-ocid="admin_products.page"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-primary mb-2">
              Inventory
            </p>
            <h1 className="font-display text-3xl text-foreground">Products</h1>
          </div>
          <Link to="/admin/products/new" data-ocid="admin_products.add_button">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 tracking-widest">
              <Plus className="w-4 h-4" /> Add Product
            </Button>
          </Link>
        </div>

        <div className="relative max-w-sm mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products…"
            className="pl-9 bg-card border-border"
            data-ocid="admin_products.search_input"
          />
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton
                key={i}
                className="aspect-[3/4] rounded-xl bg-muted/20"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="text-center py-20"
            data-ocid="admin_products.empty_state"
          >
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="font-display text-xl text-foreground mb-2">
              {search ? "No matching products" : "No products yet"}
            </h2>
            {!search && (
              <>
                <p className="text-muted-foreground mb-6">
                  Add your first fragrance to the catalogue
                </p>
                <Link to="/admin/products/new">
                  <Button className="bg-primary text-primary-foreground tracking-widest gap-2">
                    <Plus className="w-4 h-4" /> Add First Product
                  </Button>
                </Link>
              </>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((product: Product, i: number) => (
              <motion.div
                key={product.id.toString()}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group relative"
                data-ocid={`admin_products.item.${i + 1}`}
              >
                <div className="relative rounded-xl overflow-hidden mb-3 border border-border group-hover:border-primary/30 transition-colors">
                  <LuxuryImage
                    src={
                      product.images[0]?.getDirectURL() ??
                      "/assets/images/placeholder.svg"
                    }
                    alt={product.name}
                    aspectRatio="portrait"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    {product.featured && (
                      <Badge className="bg-primary/90 text-primary-foreground text-[10px]">
                        Featured
                      </Badge>
                    )}
                    {product.bestseller && (
                      <Badge className="bg-primary/80 text-primary-foreground text-[10px]">
                        Bestseller
                      </Badge>
                    )}
                    {product.limitedEdition && (
                      <Badge className="bg-secondary/90 text-secondary-foreground text-[10px]">
                        Limited
                      </Badge>
                    )}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-smooth flex gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="flex-1 border-border bg-card/90 backdrop-blur-sm gap-1 text-xs"
                      data-ocid={`admin_products.edit_button.${i + 1}`}
                    >
                      <Edit className="w-3 h-3" /> Edit
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="border-destructive/40 text-destructive bg-card/90 backdrop-blur-sm gap-1 text-xs"
                      onClick={() => setConfirmId(product.id)}
                      data-ocid={`admin_products.delete_button.${i + 1}`}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground tracking-widest uppercase">
                  {product.fragranceFamily}
                </p>
                <h3 className="font-display text-sm text-foreground truncate">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <p className="text-primary text-sm">
                    ₹{Number(product.variants[0]?.price ?? 0).toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Stock:{" "}
                    {product.variants.reduce((s, v) => s + Number(v.stock), 0)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <Dialog
        open={confirmId !== null}
        onOpenChange={(v) => !v && setConfirmId(null)}
      >
        <DialogContent
          className="bg-card border-border max-w-sm"
          data-ocid="admin_products.delete_dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground">
              Delete Product?
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            This action cannot be undone. The product will be permanently
            removed from your catalogue.
          </p>
          <DialogFooter className="mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setConfirmId(null)}
              className="border-border"
              data-ocid="admin_products.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteProduct.isPending}
              data-ocid="admin_products.confirm_button"
            >
              {deleteProduct.isPending ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
