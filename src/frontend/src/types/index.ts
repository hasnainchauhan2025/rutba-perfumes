import type {
  CartItem,
  Order,
  Popup,
  Product,
  ProductVariant,
  Review,
} from "@/backend";

export type { Product, ProductVariant, CartItem, Order, Review, Popup };
export type {
  OrderItem,
  ShippingAddress,
  FragranceNotes,
  QuizAnswer,
  AdminAnalytics,
  TopProduct,
  LowStockAlert,
  Coupon,
  CouponValidation,
} from "@/backend";
export { OrderStatus, PopupTarget, DiscountType, UserRole } from "@/backend";
export type {
  ProductId,
  ReviewId,
  PopupId,
  CouponId,
  OrderId,
  UserId,
  Timestamp,
} from "@/backend";

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

export interface WishlistState {
  productIds: bigint[];
}

export interface AuthState {
  isAuthenticated: boolean;
  isAdmin: boolean;
  principal: string | null;
}

export interface ProductFilter {
  gender?: string;
  fragranceFamily?: string;
  minPrice?: number;
  maxPrice?: number;
  featured?: boolean;
  bestseller?: boolean;
  limitedEdition?: boolean;
  category?: string;
  sortBy?: "price_asc" | "price_desc" | "newest" | "bestseller";
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}
