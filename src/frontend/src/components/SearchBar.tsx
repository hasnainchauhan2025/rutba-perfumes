import { Input } from "@/components/ui/input";
import { useProducts } from "@/hooks/useQueries";
import type { Product } from "@/types";
import { Link } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface SearchBarProps {
  autoFocus?: boolean;
  onClose?: () => void;
}

export default function SearchBar({ autoFocus, onClose }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const { data: products = [] } = useProducts();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const results =
    query.length >= 2
      ? products
          .filter(
            (p: Product) =>
              p.name.toLowerCase().includes(query.toLowerCase()) ||
              p.fragranceFamily.toLowerCase().includes(query.toLowerCase()) ||
              p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase())),
          )
          .slice(0, 6)
      : [];

  const handleSelect = () => {
    setQuery("");
    setOpen(false);
    onClose?.();
  };

  return (
    <div className="relative w-full" data-ocid="search.container">
      <div className="relative flex items-center">
        <Search className="absolute left-3 w-4 h-4 text-muted-foreground pointer-events-none" />
        <Input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search fragrances, notes, collections..."
          className="pl-10 pr-10 bg-background border-border focus:border-primary"
          aria-label="Search"
          aria-expanded={open && results.length > 0}
          aria-autocomplete="list"
          data-ocid="search.search_input"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setOpen(false);
            }}
            className="absolute right-3 text-muted-foreground hover:text-foreground transition-smooth"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && results.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-elevated overflow-hidden z-50"
            data-ocid="search.popover"
          >
            {results.map((product: Product) => (
              <li key={product.id.toString()}>
                <Link
                  to={`/shop/${product.slug}`}
                  onClick={handleSelect}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-muted/30 transition-smooth"
                >
                  <div className="w-10 h-10 rounded-md bg-muted/30 flex-shrink-0 overflow-hidden">
                    {product.images[0] && (
                      <img
                        src={product.images[0].getDirectURL()}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {product.fragranceFamily}
                    </p>
                  </div>
                  <span className="ml-auto text-sm text-primary font-medium flex-shrink-0">
                    ₹{Number(product.variants[0]?.price ?? 0).toLocaleString()}
                  </span>
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
