import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type OrderId = bigint;
export type Timestamp = bigint;
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface QuizAnswer {
    answer: string;
    questionId: string;
}
export interface OrderItem {
    productId: ProductId;
    productName: string;
    quantity: bigint;
    sizeml: bigint;
    unitPrice: bigint;
}
export interface OrderInput {
    couponCode?: string;
    paymentMethod: string;
    shippingAddress: ShippingAddress;
    items: Array<OrderItem>;
}
export interface AdminAnalytics {
    cancelledOrders: bigint;
    totalOrders: bigint;
    lowStockAlerts: Array<LowStockAlert>;
    pendingOrders: bigint;
    processingOrders: bigint;
    topProducts: Array<TopProduct>;
    totalRevenue: bigint;
    deliveredOrders: bigint;
}
export interface QuizAnswerInput {
    answer: string;
    questionId: string;
}
export interface TopProduct {
    productId: ProductId;
    productName: string;
    totalSold: bigint;
    totalRevenue: bigint;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface CouponValidation {
    discountValue?: bigint;
    valid: boolean;
    discountType?: DiscountType;
    errorMessage?: string;
}
export type PopupId = bigint;
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export type ReviewId = bigint;
export interface FragranceNotes {
    top: Array<string>;
    base: Array<string>;
    middle: Array<string>;
}
export interface Review {
    id: ReviewId;
    userName: string;
    userId: UserId;
    createdAt: Timestamp;
    productId: ProductId;
    comment: string;
    rating: bigint;
}
export type CouponId = bigint;
export interface Popup {
    id: PopupId;
    clicks: bigint;
    title: string;
    expiresAt?: Timestamp;
    startsAt?: Timestamp;
    createdAt: Timestamp;
    frequencyHours: bigint;
    impressions: bigint;
    description: string;
    productId?: ProductId;
    enabled: boolean;
    updatedAt: Timestamp;
    target: PopupTarget;
    displayDelaySeconds: bigint;
    image?: ExternalBlob;
}
export interface ProductInput {
    featured: boolean;
    seoTitle: string;
    fragranceNotes: FragranceNotes;
    scheduledLaunchAt?: Timestamp;
    limitedEdition: boolean;
    name: string;
    slug: string;
    tags: Array<string>;
    description: string;
    variants: Array<ProductVariant>;
    fragranceFamily: string;
    shortDescription: string;
    gender: string;
    category: string;
    seoDescription: string;
    bestseller: boolean;
    images: Array<ExternalBlob>;
}
export interface Cart {
    userId: UserId;
    updatedAt: Timestamp;
    items: Array<CartItem>;
}
export interface ShippingAddress {
    country: string;
    city: string;
    postalCode: string;
    fullName: string;
    state: string;
    addressLine1: string;
    addressLine2: string;
    phone: string;
}
export interface Coupon {
    id: CouponId;
    active: boolean;
    discountValue: bigint;
    expiresAt?: Timestamp;
    code: string;
    createdAt: Timestamp;
    discountType: DiscountType;
    usedCount: bigint;
    minOrderAmount: bigint;
    maxUses?: bigint;
}
export interface QuizResult {
    id: QuizId;
    recommendedProductIds: Array<ProductId>;
    userId: UserId;
    answers: Array<QuizAnswer>;
    createdAt: Timestamp;
}
export interface PopupInput {
    title: string;
    expiresAt?: Timestamp;
    startsAt?: Timestamp;
    frequencyHours: bigint;
    description: string;
    productId?: ProductId;
    enabled: boolean;
    target: PopupTarget;
    displayDelaySeconds: bigint;
    image?: ExternalBlob;
}
export interface ProductVariant {
    sku: string;
    stock: bigint;
    sizeml: bigint;
    price: bigint;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface Order {
    id: OrderId;
    tax: bigint;
    status: OrderStatus;
    couponCode?: string;
    total: bigint;
    paymentMethod: string;
    userId: UserId;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    discount: bigint;
    shippingAddress: ShippingAddress;
    items: Array<OrderItem>;
    stripeSessionId?: string;
    subtotal: bigint;
}
export type UserId = Principal;
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface CartItemInput {
    productId: ProductId;
    productName: string;
    quantity: bigint;
    sizeml: bigint;
    unitPrice: bigint;
}
export interface LowStockAlert {
    productId: ProductId;
    productName: string;
    sizeml: bigint;
    currentStock: bigint;
}
export interface CouponInput {
    active: boolean;
    discountValue: bigint;
    expiresAt?: Timestamp;
    code: string;
    discountType: DiscountType;
    minOrderAmount: bigint;
    maxUses?: bigint;
}
export type ProductId = bigint;
export interface CartItem {
    productId: ProductId;
    productName: string;
    quantity: bigint;
    sizeml: bigint;
    unitPrice: bigint;
}
export interface ReviewInput {
    productId: ProductId;
    comment: string;
    rating: bigint;
}
export interface Product {
    id: ProductId;
    featured: boolean;
    seoTitle: string;
    fragranceNotes: FragranceNotes;
    scheduledLaunchAt?: Timestamp;
    limitedEdition: boolean;
    name: string;
    createdAt: Timestamp;
    slug: string;
    tags: Array<string>;
    description: string;
    variants: Array<ProductVariant>;
    fragranceFamily: string;
    shortDescription: string;
    gender: string;
    category: string;
    seoDescription: string;
    bestseller: boolean;
    images: Array<ExternalBlob>;
}
export type QuizId = bigint;
export enum DiscountType {
    Fixed = "Fixed",
    Percentage = "Percentage"
}
export enum OrderStatus {
    Packed = "Packed",
    Delivered = "Delivered",
    Cancelled = "Cancelled",
    Processing = "Processing",
    Shipped = "Shipped",
    Pending = "Pending"
}
export enum PopupTarget {
    NewVisitors = "NewVisitors",
    AllUsers = "AllUsers",
    ReturningUsers = "ReturningUsers",
    DesktopOnly = "DesktopOnly",
    MobileOnly = "MobileOnly"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addProduct(input: ProductInput): Promise<Product>;
    addReview(input: ReviewInput, userName: string): Promise<Review>;
    addToCart(item: CartItemInput): Promise<Cart>;
    addToWishlist(productId: ProductId): Promise<void>;
    adminCreateCoupon(input: CouponInput): Promise<Coupon>;
    adminCreatePopup(input: PopupInput): Promise<Popup>;
    adminDeleteCoupon(code: string): Promise<void>;
    adminDeletePopup(id: PopupId): Promise<boolean>;
    adminDeleteReview(id: ReviewId): Promise<boolean>;
    adminListCoupons(): Promise<Array<Coupon>>;
    adminListOrders(): Promise<Array<Order>>;
    adminListPopups(): Promise<Array<Popup>>;
    adminUpdateOrderStatus(id: OrderId, status: OrderStatus): Promise<Order | null>;
    adminUpdatePopup(id: PopupId, input: PopupInput): Promise<Popup | null>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    callAiRecommendation(requestBody: string): Promise<string>;
    clearCart(): Promise<void>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    createOrder(input: OrderInput, discount: bigint): Promise<Order>;
    deleteProduct(id: ProductId): Promise<boolean>;
    getActivePopups(): Promise<Array<Popup>>;
    getAdminAnalytics(): Promise<AdminAnalytics>;
    getCallerUserRole(): Promise<UserRole>;
    getCart(): Promise<Cart>;
    getMyQuizResult(): Promise<QuizResult | null>;
    getOrder(id: OrderId): Promise<Order | null>;
    getProduct(id: ProductId): Promise<Product | null>;
    getProductReviews(productId: ProductId): Promise<Array<Review>>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getUserOrders(): Promise<Array<Order>>;
    getWishlist(): Promise<Array<ProductId>>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    listFeaturedProducts(): Promise<Array<Product>>;
    listProducts(): Promise<Array<Product>>;
    recordPopupClick(id: PopupId): Promise<void>;
    recordPopupImpression(id: PopupId): Promise<void>;
    removeFromCart(productId: ProductId, sizeml: bigint): Promise<Cart>;
    removeFromWishlist(productId: ProductId): Promise<void>;
    seedSampleData(): Promise<string>;
    setOrderStripeSession(id: OrderId, sessionId: string): Promise<Order | null>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    submitQuizAnswers(answers: Array<QuizAnswerInput>, recommendedProductIds: Array<ProductId>): Promise<QuizResult>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateCartItem(productId: ProductId, sizeml: bigint, quantity: bigint): Promise<Cart>;
    updateProduct(id: ProductId, input: ProductInput): Promise<Product | null>;
    validateCoupon(code: string, orderAmount: bigint): Promise<CouponValidation>;
}
