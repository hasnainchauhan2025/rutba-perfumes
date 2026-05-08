import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useProducts } from "@/hooks/useQueries";
import type { Product } from "@/types";
import { Filter, SlidersHorizontal, X } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

const GENDER_OPTIONS = ["Unisex", "Men", "Women"];
const FAMILY_OPTIONS = [
  "Oud",
  "Floral",
  "Musk",
  "Citrus",
  "Amber",
  "Woody",
  "Oriental",
];

export default function Shop() {
  const { data: products = [], isLoading } = useProducts();
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedGenders, setSelectedGenders] = useState<string[]>([]);
  const [selectedFamilies, setSelectedFamilies] = useState<string[]>([]);
  const [showBestSeller, setShowBestSeller] = useState(false);
  const [showLimited, setShowLimited] = useState(false);
  const [sortBy, setSortBy] = useState("newest");

  const toggleFilter = <T extends string>(
    arr: T[],
    val: T,
    set: (v: T[]) => void,
  ) => {
    set(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  const filtered = useMemo(() => {
    let result = [...products] as Product[];
    if (selectedGenders.length)
      result = result.filter((p) => selectedGenders.includes(p.gender));
    if (selectedFamilies.length)
      result = result.filter((p) =>
        selectedFamilies.includes(p.fragranceFamily),
      );
    if (showBestSeller) result = result.filter((p) => p.bestseller);
    if (showLimited) result = result.filter((p) => p.limitedEdition);
    if (sortBy === "price_asc")
      result.sort(
        (a, b) =>
          Number(a.variants[0]?.price ?? 0) - Number(b.variants[0]?.price ?? 0),
      );
    else if (sortBy === "price_desc")
      result.sort(
        (a, b) =>
          Number(b.variants[0]?.price ?? 0) - Number(a.variants[0]?.price ?? 0),
      );
    else if (sortBy === "newest")
      result.sort((a, b) => Number(b.createdAt) - Number(a.createdAt));
    return result;
  }, [
    products,
    selectedGenders,
    selectedFamilies,
    showBestSeller,
    showLimited,
    sortBy,
  ]);

  const activeFilters =
    selectedGenders.length +
    selectedFamilies.length +
    (showBestSeller ? 1 : 0) +
    (showLimited ? 1 : 0);

  const FilterPanel = () => (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">
          Gender
        </p>
        <div className="space-y-2">
          {GENDER_OPTIONS.map((g) => (
            <label
              key={g}
              className="flex items-center gap-2 cursor-pointer"
              htmlFor={`gender-${g}`}
            >
              <Checkbox
                id={`gender-${g}`}
                checked={selectedGenders.includes(g)}
                onCheckedChange={() =>
                  toggleFilter(selectedGenders, g, setSelectedGenders)
                }
                data-ocid={`shop.gender_filter_${g.toLowerCase()}`}
              />
              <span className="text-sm text-foreground">{g}</span>
            </label>
          ))}
        </div>
      </div>
      <Separator className="bg-border/50" />
      <div>
        <p className="text-xs tracking-widest uppercase text-muted-foreground mb-3">
          Fragrance Family
        </p>
        <div className="space-y-2">
          {FAMILY_OPTIONS.map((f) => (
            <label
              key={f}
              className="flex items-center gap-2 cursor-pointer"
              htmlFor={`family-${f}`}
            >
              <Checkbox
                id={`family-${f}`}
                checked={selectedFamilies.includes(f)}
                onCheckedChange={() =>
                  toggleFilter(selectedFamilies, f, setSelectedFamilies)
                }
                data-ocid={`shop.family_filter_${f.toLowerCase()}`}
              />
              <span className="text-sm text-foreground">{f}</span>
            </label>
          ))}
        </div>
      </div>
      <Separator className="bg-border/50" />
      <div className="space-y-2">
        <label
          className="flex items-center gap-2 cursor-pointer"
          htmlFor="filter-bestseller"
        >
          <Checkbox
            id="filter-bestseller"
            checked={showBestSeller}
            onCheckedChange={(v) => setShowBestSeller(!!v)}
            data-ocid="shop.bestseller_filter"
          />
          <span className="text-sm text-foreground">Best Sellers</span>
        </label>
        <label
          className="flex items-center gap-2 cursor-pointer"
          htmlFor="filter-limited"
        >
          <Checkbox
            id="filter-limited"
            checked={showLimited}
            onCheckedChange={(v) => setShowLimited(!!v)}
            data-ocid="shop.limited_filter"
          />
          <span className="text-sm text-foreground">Limited Edition</span>
        </label>
      </div>
      {activeFilters > 0 && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            setSelectedGenders([]);
            setSelectedFamilies([]);
            setShowBestSeller(false);
            setShowLimited(false);
          }}
          className="text-muted-foreground hover:text-primary"
          data-ocid="shop.clear_filters_button"
        >
          Clear all filters
        </Button>
      )}
    </div>
  );

  return (
    <div
      className="pt-20 pb-10 min-h-screen bg-background"
      data-ocid="shop.page"
    >
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-xs tracking-[0.4em] uppercase text-primary mb-2">
              Our Collection
            </p>
            <h1 className="font-display text-4xl text-foreground">
              All Fragrances
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setFilterOpen(!filterOpen)}
              className="gap-2 border-border hover:border-primary"
              data-ocid="shop.filter_toggle_button"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeFilters > 0 && (
                <Badge className="bg-primary text-primary-foreground text-xs w-5 h-5 flex items-center justify-center p-0">
                  {activeFilters}
                </Badge>
              )}
            </Button>
            <span className="text-sm text-muted-foreground">
              {filtered.length} products
            </span>
          </div>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger
              className="w-44 border-border"
              data-ocid="shop.sort_select"
            >
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="price_asc">Price: Low to High</SelectItem>
              <SelectItem value="price_desc">Price: High to Low</SelectItem>
              <SelectItem value="bestseller">Best Sellers</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-8">
          {/* Desktop filter sidebar */}
          {filterOpen && (
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden md:block w-56 flex-shrink-0"
              data-ocid="shop.filter_panel"
            >
              <div className="p-5 rounded-xl border border-border bg-card sticky top-24">
                <div className="flex items-center justify-between mb-5">
                  <p className="text-sm font-medium text-foreground tracking-wider">
                    Filters
                  </p>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setFilterOpen(false)}
                    aria-label="Close filters"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <FilterPanel />
              </div>
            </motion.aside>
          )}

          {/* Product grid */}
          <div className="flex-1 min-w-0">
            {isLoading ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {["sk1", "sk2", "sk3", "sk4", "sk5", "sk6", "sk7", "sk8"].map(
                  (skId) => (
                    <div key={skId} className="space-y-3">
                      <Skeleton className="aspect-[3/4] rounded-xl bg-muted/20" />
                      <Skeleton className="h-4 w-2/3 bg-muted/20" />
                      <Skeleton className="h-3 w-1/2 bg-muted/20" />
                    </div>
                  ),
                )}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20" data-ocid="shop.empty_state">
                <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-display text-xl text-foreground mb-2">
                  No products found
                </h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters
                </p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setSelectedGenders([]);
                    setSelectedFamilies([]);
                    setShowBestSeller(false);
                    setShowLimited(false);
                  }}
                  className="border-border hover:border-primary"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filtered.map((product, i) => (
                  <ProductCard
                    key={product.id.toString()}
                    product={product}
                    index={i}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
