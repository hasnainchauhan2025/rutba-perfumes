import LuxuryImage from "@/components/LuxuryImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  useActivePopups,
  useRecordPopupClick,
  useRecordPopupImpression,
} from "@/hooks/useQueries";
import type { Popup } from "@/types";
import { Link } from "@tanstack/react-router";
import { Eye, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const SEEN_KEY = "rutba_seen_popups";

function getSeenPopups(): Set<string> {
  try {
    const raw = localStorage.getItem(SEEN_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function markSeen(id: string) {
  const seen = getSeenPopups();
  seen.add(id);
  localStorage.setItem(SEEN_KEY, JSON.stringify([...seen]));
}

export default function LuxuryPopup() {
  const { data: popups = [] } = useActivePopups();
  const recordImpression = useRecordPopupImpression();
  const recordClick = useRecordPopupClick();
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState<Popup | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!popups.length) return;

    const seen = getSeenPopups();
    const unseen = popups.filter((p) => !seen.has(p.id.toString()));
    if (!unseen.length) return;

    const popup = unseen[0];
    const delayMs = Number(popup.displayDelaySeconds) * 1000;
    const recordFn = recordImpression.mutate;

    timerRef.current = setTimeout(() => {
      setCurrent(popup);
      setVisible(true);
      recordFn(popup.id);
      markSeen(popup.id.toString());
    }, delayMs || 3000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [popups, recordImpression.mutate]);

  const handleClose = () => setVisible(false);

  const handleBuyNow = () => {
    if (current) recordClick.mutate(current.id);
    setVisible(false);
  };

  if (!current) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-4"
          data-ocid="popup.dialog"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            onClick={handleClose}
            aria-hidden
          />

          {/* Card */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: "spring", damping: 24, stiffness: 300 }}
            className="relative z-10 w-full max-w-sm rounded-2xl overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.22 0.02 67 / 0.95) 0%, oklch(0.16 0.01 330 / 0.98) 100%)",
              border: "1px solid oklch(0.70 0.12 67 / 0.35)",
              boxShadow:
                "0 0 60px oklch(0.70 0.12 67 / 0.15), 0 20px 40px oklch(0 0 0 / 0.5)",
            }}
          >
            {/* Close */}
            <button
              type="button"
              onClick={handleClose}
              className="absolute top-3 right-3 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-card/60 text-muted-foreground hover:text-foreground transition-smooth"
              aria-label="Close popup"
              data-ocid="popup.close_button"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Image */}
            {current.image && (
              <div className="h-48 overflow-hidden">
                <LuxuryImage
                  src={current.image.getDirectURL()}
                  alt={current.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Content */}
            <div className="p-6">
              <Badge className="mb-3 bg-primary/20 text-primary border-primary/30 text-xs tracking-widest uppercase">
                New Arrival
              </Badge>
              <h3 className="font-display text-xl text-foreground mb-2">
                {current.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-5 line-clamp-2">
                {current.description}
              </p>

              <div className="flex gap-3">
                {current.productId !== undefined && (
                  <Link
                    to="/shop"
                    onClick={handleBuyNow}
                    className="flex-1"
                    data-ocid="popup.confirm_button"
                  >
                    <Button
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
                      size="sm"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Buy Now
                    </Button>
                  </Link>
                )}
                <Link
                  to="/shop"
                  onClick={handleClose}
                  className="flex-1"
                  data-ocid="popup.cancel_button"
                >
                  <Button
                    variant="outline"
                    className="w-full border-border/60 hover:border-primary/40 gap-2"
                    size="sm"
                  >
                    <Eye className="w-4 h-4" />
                    View All
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
