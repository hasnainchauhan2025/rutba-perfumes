import AdminLayout from "@/components/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminAnalytics } from "@/hooks/useQueries";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  BarChart3,
  Package,
  RefreshCw,
  ShoppingCart,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function genDailyRevenue() {
  const now = Date.now();
  return Array.from({ length: 30 }, (_, i) => {
    const d = new Date(now - (29 - i) * 86400000);
    return {
      date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      revenue: Math.floor(Math.random() * 45000 + 5000),
    };
  });
}

const MOCK_DAILY = genDailyRevenue();

export default function AdminDashboard() {
  const { data: analytics, isLoading, refetch } = useAdminAnalytics();
  const queryClient = useQueryClient();

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ["adminAnalytics"] });
    refetch();
  };

  const totalRevenue = Number(analytics?.totalRevenue ?? 0);
  const totalOrders = Number(analytics?.totalOrders ?? 0);
  const avgOrder = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;

  const stats = [
    {
      label: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString()}`,
      icon: TrendingUp,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Total Orders",
      value: Number(analytics?.totalOrders ?? 0).toString(),
      icon: ShoppingCart,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Avg Order Value",
      value: `₹${avgOrder.toLocaleString()}`,
      icon: BarChart3,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      label: "Pending Orders",
      value: Number(analytics?.pendingOrders ?? 0).toString(),
      icon: Users,
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
    },
  ];

  const topProductsData = (analytics?.topProducts ?? []).map((p) => ({
    name:
      p.productName.length > 14
        ? `${p.productName.slice(0, 14)}…`
        : p.productName,
    units: Number(p.totalSold),
  }));

  return (
    <AdminLayout>
      <div
        className="p-8 min-h-screen bg-background"
        data-ocid="admin_dashboard.page"
      >
        <div className="flex items-center justify-between mb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-xs tracking-[0.4em] uppercase text-primary mb-2">
              Control Panel
            </p>
            <h1 className="font-display text-3xl text-foreground">
              Admin Dashboard
            </h1>
          </motion.div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            className="border-border hover:border-primary gap-2 text-xs tracking-widest"
            data-ocid="admin_dashboard.refresh_button"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {isLoading
            ? [1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-28 rounded-xl bg-muted/20" />
              ))
            : stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  data-ocid={`admin_dashboard.stat.item.${i + 1}`}
                >
                  <Card className="p-5 bg-card border-border">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs tracking-widest uppercase text-muted-foreground">
                        {stat.label}
                      </p>
                      <div
                        className={`w-8 h-8 rounded-lg ${stat.bg} flex items-center justify-center`}
                      >
                        <stat.icon className={`w-4 h-4 ${stat.color}`} />
                      </div>
                    </div>
                    <p
                      className={`font-display text-2xl font-bold ${stat.color}`}
                    >
                      {stat.value}
                    </p>
                  </Card>
                </motion.div>
              ))}
        </div>

        {/* Charts row */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Revenue line chart */}
          <div className="md:col-span-2 p-5 rounded-xl border border-border bg-card">
            <h2 className="font-display text-sm text-foreground mb-4 tracking-wide">
              Revenue — Last 30 Days
            </h2>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={MOCK_DAILY}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="oklch(0.28 0.01 330)"
                />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "oklch(0.62 0.01 330)", fontSize: 10 }}
                  tickLine={false}
                  interval={6}
                />
                <YAxis
                  tick={{ fill: "oklch(0.62 0.01 330)", fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  contentStyle={{
                    background: "oklch(0.18 0.01 330)",
                    border: "1px solid oklch(0.28 0.01 330)",
                    borderRadius: "8px",
                    color: "oklch(0.95 0.01 330)",
                    fontSize: 12,
                  }}
                  formatter={(v: number) => [
                    `₹${v.toLocaleString()}`,
                    "Revenue",
                  ]}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="oklch(0.70 0.12 67)"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: "oklch(0.70 0.12 67)" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Top products bar chart */}
          <div className="p-5 rounded-xl border border-border bg-card">
            <h2 className="font-display text-sm text-foreground mb-4 tracking-wide">
              Top Products
            </h2>
            {topProductsData.length === 0 ? (
              <div className="flex items-center justify-center h-[200px] text-muted-foreground text-sm">
                No data yet
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart
                  data={topProductsData}
                  layout="vertical"
                  margin={{ left: 0 }}
                >
                  <XAxis
                    type="number"
                    tick={{ fill: "oklch(0.62 0.01 330)", fontSize: 10 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    tick={{ fill: "oklch(0.62 0.01 330)", fontSize: 10 }}
                    tickLine={false}
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "oklch(0.18 0.01 330)",
                      border: "1px solid oklch(0.28 0.01 330)",
                      borderRadius: "8px",
                      color: "oklch(0.95 0.01 330)",
                      fontSize: 12,
                    }}
                    formatter={(v: number) => [v, "Units"]}
                  />
                  <Bar
                    dataKey="units"
                    fill="oklch(0.70 0.12 67)"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Quick nav + low stock */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="p-5 rounded-xl border border-border bg-card">
            <h2 className="font-display text-sm text-foreground mb-4 tracking-wide">
              Quick Navigation
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Products", href: "/admin/products", icon: Package },
                { label: "Orders", href: "/admin/orders", icon: ShoppingCart },
                { label: "Popups", href: "/admin/popups", icon: BarChart3 },
                { label: "Coupons", href: "/admin/coupons", icon: TrendingUp },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  data-ocid={`admin_dashboard.nav_${link.label.toLowerCase()}_link`}
                >
                  <div className="p-4 rounded-lg border border-border hover:border-primary/40 hover:bg-primary/5 transition-all duration-200">
                    <link.icon className="w-5 h-5 text-primary mb-2" />
                    <p className="text-sm font-medium text-foreground">
                      {link.label}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div
            className="p-5 rounded-xl border border-yellow-500/25 bg-yellow-500/5"
            data-ocid="admin_dashboard.low_stock_panel"
          >
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-4 h-4 text-yellow-500" />
              <h2 className="font-display text-sm text-foreground tracking-wide">
                Low Stock Alerts
              </h2>
              {analytics?.lowStockAlerts && (
                <Badge className="bg-yellow-500/20 text-yellow-500 border-yellow-500/30 text-xs">
                  {analytics.lowStockAlerts.length}
                </Badge>
              )}
            </div>
            {isLoading ? (
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-8 bg-muted/20" />
                ))}
              </div>
            ) : !analytics?.lowStockAlerts?.length ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                All stock levels healthy ✓
              </p>
            ) : (
              <div className="space-y-2">
                {analytics.lowStockAlerts.map((alert, alertIdx) => (
                  <div
                    key={`${alert.productId}-${alert.sizeml}`}
                    className="flex items-center justify-between text-sm py-2 border-b border-yellow-500/10 last:border-0"
                    data-ocid={`admin_dashboard.stock_alert.item.${alertIdx + 1}`}
                  >
                    <span className="text-foreground">
                      {alert.productName}{" "}
                      <span className="text-xs text-muted-foreground">
                        ({Number(alert.sizeml)}ml)
                      </span>
                    </span>
                    <Badge className="bg-yellow-500/20 text-yellow-500 border-yellow-500/30 text-xs">
                      {Number(alert.currentStock)} left
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Top products table */}
        {analytics?.topProducts && analytics.topProducts.length > 0 && (
          <div
            className="rounded-xl border border-border overflow-hidden"
            data-ocid="admin_dashboard.top_products"
          >
            <div className="px-5 py-4 bg-card border-b border-border">
              <h2 className="font-display text-sm text-foreground tracking-wide">
                Top Selling Products
              </h2>
            </div>
            <table className="w-full">
              <thead className="bg-card/50">
                <tr>
                  {["Product", "Units Sold", "Revenue"].map((h) => (
                    <th
                      key={h}
                      className="px-5 py-3 text-left text-xs tracking-widest uppercase text-muted-foreground last:text-right"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {analytics.topProducts.slice(0, 5).map((p, i) => (
                  <tr
                    key={p.productId.toString()}
                    className="border-t border-border hover:bg-muted/10 transition-colors"
                    data-ocid={`admin_dashboard.top_product.item.${i + 1}`}
                  >
                    <td className="px-5 py-3 text-sm text-foreground">
                      {p.productName}
                    </td>
                    <td className="px-5 py-3 text-sm text-muted-foreground">
                      {Number(p.totalSold)}
                    </td>
                    <td className="px-5 py-3 text-sm text-right text-primary font-medium">
                      ₹{Number(p.totalRevenue).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
