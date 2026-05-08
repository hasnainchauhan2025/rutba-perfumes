import AuthGuard from "@/components/AuthGuard";
import Layout from "@/components/Layout";
import { Toaster } from "@/components/ui/sonner";
import { InternetIdentityProvider } from "@caffeineai/core-infrastructure";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const Home = lazy(() => import("@/pages/Home"));
const Shop = lazy(() => import("@/pages/Shop"));
const ProductDetail = lazy(() => import("@/pages/ProductDetail"));
const About = lazy(() => import("@/pages/About"));
const Cart = lazy(() => import("@/pages/Cart"));
const Checkout = lazy(() => import("@/pages/Checkout"));
const Account = lazy(() => import("@/pages/Account"));
const Wishlist = lazy(() => import("@/pages/Wishlist"));
const Orders = lazy(() => import("@/pages/Orders"));
const AdminDashboard = lazy(() => import("@/pages/admin/AdminDashboard"));
const AdminProducts = lazy(() => import("@/pages/admin/AdminProducts"));
const AdminProductNew = lazy(() => import("@/pages/admin/AdminProductNew"));
const AdminOrders = lazy(() => import("@/pages/admin/AdminOrders"));
const AdminPopups = lazy(() => import("@/pages/admin/AdminPopups"));
const AdminCoupons = lazy(() => import("@/pages/admin/AdminCoupons"));
const Contact = lazy(() => import("@/pages/Contact"));
const Quiz = lazy(() => import("@/pages/Quiz"));

const PageFallback = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const rootRoute = createRootRoute({
  component: function Root() {
    return (
      <Layout>
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </Layout>
    );
  },
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});
const shopRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shop",
  component: Shop,
});
const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shop/$slug",
  component: ProductDetail,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: About,
});
const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cart",
  component: Cart,
});
const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/checkout",
  component: () => (
    <AuthGuard>
      <Checkout />
    </AuthGuard>
  ),
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: Contact,
});
const quizRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/quiz",
  component: Quiz,
});
const accountRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/account",
  component: () => (
    <AuthGuard>
      <Account />
    </AuthGuard>
  ),
});
const wishlistRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/account/wishlist",
  component: () => (
    <AuthGuard>
      <Wishlist />
    </AuthGuard>
  ),
});
const ordersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/account/orders",
  component: () => (
    <AuthGuard>
      <Orders />
    </AuthGuard>
  ),
});
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => (
    <AuthGuard adminOnly>
      <AdminDashboard />
    </AuthGuard>
  ),
});
const adminProductsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/products",
  component: () => (
    <AuthGuard adminOnly>
      <AdminProducts />
    </AuthGuard>
  ),
});
const adminProductNewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/products/new",
  component: () => (
    <AuthGuard adminOnly>
      <AdminProductNew />
    </AuthGuard>
  ),
});
const adminOrdersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/orders",
  component: () => (
    <AuthGuard adminOnly>
      <AdminOrders />
    </AuthGuard>
  ),
});
const adminPopupsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/popups",
  component: () => (
    <AuthGuard adminOnly>
      <AdminPopups />
    </AuthGuard>
  ),
});

const adminCouponsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/coupons",
  component: () => (
    <AuthGuard adminOnly>
      <AdminCoupons />
    </AuthGuard>
  ),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  shopRoute,
  productRoute,
  aboutRoute,
  contactRoute,
  cartRoute,
  checkoutRoute,
  quizRoute,
  accountRoute,
  wishlistRoute,
  ordersRoute,
  adminRoute,
  adminProductsRoute,
  adminProductNewRoute,
  adminOrdersRoute,
  adminPopupsRoute,
  adminCouponsRoute,
]);

const router = createRouter({ routeTree });

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 1000 * 30 },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Toaster position="bottom-right" richColors theme="dark" />
    </QueryClientProvider>
  );
}
