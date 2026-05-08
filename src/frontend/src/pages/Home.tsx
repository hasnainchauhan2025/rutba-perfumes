import LuxuryImage from "@/components/LuxuryImage";
import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useFeaturedProducts, useProducts } from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { motion } from "motion/react";

const FRAGRANCE_FAMILIES = [
  {
    name: "Oud",
    desc: "Deep, resinous oriental warmth",
    color: "oklch(0.35 0.10 45)",
  },
  {
    name: "Floral",
    desc: "Blooming rose, jasmine, peony",
    color: "oklch(0.55 0.12 340)",
  },
  {
    name: "Musk",
    desc: "Skin-close intimacy and warmth",
    color: "oklch(0.50 0.05 60)",
  },
  {
    name: "Citrus",
    desc: "Fresh burst of bergamot and lemon",
    color: "oklch(0.65 0.14 90)",
  },
  {
    name: "Amber",
    desc: "Golden, warm, hypnotic depth",
    color: "oklch(0.60 0.12 55)",
  },
  {
    name: "Woody",
    desc: "Sandalwood, cedar, vetiver",
    color: "oklch(0.45 0.08 40)",
  },
];

const TESTIMONIALS = [
  {
    name: "Layla Al-Rashidi",
    text: "RUTBA Oud Noir is unlike anything I've ever worn. The depth and longevity are extraordinary.",
    rating: 5,
  },
  {
    name: "James Worthington",
    text: "Truly world-class craftsmanship. Rose Attar is my signature scent — pure elegance.",
    rating: 5,
  },
  {
    name: "Fatima Hassan",
    text: "Every bottle is a piece of art. The packaging, the scent, everything is perfection.",
    rating: 5,
  },
];

export default function Home() {
  const { data: featured = [], isLoading: featuredLoading } =
    useFeaturedProducts();
  const { data: products = [], isLoading: productsLoading } = useProducts();

  const bestSellers = products.filter((p) => p.bestseller).slice(0, 4);
  const _newArrivals = products
    .sort((a, b) => Number(b.createdAt) - Number(a.createdAt))
    .slice(0, 4);

  return (
    <div className="overflow-x-hidden">
      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center justify-center"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.08 0 0) 0%, oklch(0.12 0 0) 100%)",
        }}
        data-ocid="home.hero_section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-perfume-bottle.dim_1920x1080.jpg')",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 60%, oklch(0.70 0.12 67 / 0.08) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xs tracking-[0.4em] uppercase text-primary mb-6"
          >
            The Art of Fine Fragrance
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-display text-5xl md:text-7xl text-foreground leading-[1.05] mb-6"
          >
            Discover the <span className="text-primary">Essence</span> of RUTBA
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto leading-relaxed"
          >
            Where royal Arabic tradition meets the refinement of European
            perfumery. Each fragrance tells a story of heritage, luxury, and
            timeless elegance.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/shop" data-ocid="home.hero_shop_button">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 tracking-widest gap-2"
              >
                Explore Collection <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/quiz" data-ocid="home.hero_quiz_button">
              <Button
                size="lg"
                variant="outline"
                className="border-border/60 hover:border-primary/60 px-8 tracking-widest gap-2"
              >
                <Sparkles className="w-4 h-4" /> Find Your Scent
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-muted-foreground to-transparent" />
        </motion.div>
      </section>

      {/* FRAGRANCE FAMILIES */}
      <section className="py-20 px-4 bg-card" data-ocid="home.families_section">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-xs tracking-[0.4em] uppercase text-primary mb-3">
              Olfactory Families
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground">
              Explore by Note
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {FRAGRANCE_FAMILIES.map((family, i) => (
              <motion.div
                key={family.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -4 }}
              >
                <Link
                  to={`/shop?family=${family.name.toLowerCase()}`}
                  data-ocid={`home.family_card.item.${i + 1}`}
                  className="block p-5 rounded-xl text-center border border-border/40 hover:border-primary/30 transition-smooth bg-background/50"
                >
                  <div
                    className="w-10 h-10 rounded-full mx-auto mb-3 opacity-80"
                    style={{ background: family.color }}
                  />
                  <p className="font-display text-sm text-foreground mb-1">
                    {family.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    {family.desc}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section
        className="py-20 px-4 bg-background"
        data-ocid="home.featured_section"
      >
        <div className="container mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-3">
                Curated Selection
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-foreground">
                Featured Fragrances
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-sm text-muted-foreground hover:text-primary transition-smooth flex items-center gap-1"
              data-ocid="home.view_all_button"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {featuredLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-[3/4] rounded-xl bg-muted/20" />
                  <Skeleton className="h-4 w-2/3 bg-muted/20" />
                  <Skeleton className="h-3 w-1/2 bg-muted/20" />
                </div>
              ))}
            </div>
          ) : featured.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {featured.slice(0, 4).map((product, i) => (
                <ProductCard
                  key={product.id.toString()}
                  product={product}
                  index={i}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                {
                  id: "1",
                  name: "Oud Noir Royale",
                  family: "Oud",
                  price: "8,500",
                  img: "/assets/generated/product-oud-noir.dim_600x800.jpg",
                  badge: "Bestseller",
                },
                {
                  id: "2",
                  name: "Rose Attar Gold",
                  family: "Floral",
                  price: "6,200",
                  img: "/assets/generated/product-rose-attar.dim_600x800.jpg",
                  badge: "Featured",
                },
                {
                  id: "3",
                  name: "White Musk Elixir",
                  family: "Musk",
                  price: "4,800",
                  img: "/assets/generated/product-white-musk.dim_600x800.jpg",
                  badge: "New",
                },
                {
                  id: "4",
                  name: "Amber Saffron EDP",
                  family: "Amber",
                  price: "9,200",
                  img: "/assets/generated/product-oud-noir.dim_600x800.jpg",
                  badge: "Limited",
                },
              ].map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                  data-ocid={`home.featured_product.item.${i + 1}`}
                >
                  <Link to="/shop">
                    <div
                      className="relative overflow-hidden rounded-xl mb-4"
                      style={{ border: "1px solid oklch(0.70 0.12 67 / 0.12)" }}
                    >
                      <LuxuryImage
                        src={p.img}
                        alt={p.name}
                        aspectRatio="portrait"
                      />
                      <Badge className="absolute top-3 left-3 bg-primary/90 text-primary-foreground text-[10px] tracking-widest">
                        {p.badge}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground tracking-widest uppercase">
                      {p.family}
                    </p>
                    <h3 className="font-display text-base text-foreground group-hover:text-primary transition-smooth">
                      {p.name}
                    </h3>
                    <p className="text-primary font-medium">₹{p.price}</p>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* BRAND STORY */}
      <section
        className="py-24 px-4"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.15 0.02 67) 0%, oklch(0.12 0 0) 100%)",
        }}
        data-ocid="home.story_section"
      >
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">
                Our Heritage
              </p>
              <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6 leading-tight">
                Crafted with centuries of wisdom
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                RUTBA was born from a deep reverence for the art of perfumery.
                Drawing from the ancient oud markets of the Arab world and the
                sophisticated ateliers of European fragrance houses, we create
                scents that transcend time.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Every bottle contains the soul of a story — of desert roses at
                dawn, of ceremonial oud incense, of rare ingredients sourced
                from the four corners of the earth.
              </p>
              <Link to="/about" data-ocid="home.story_read_more_button">
                <Button
                  variant="outline"
                  className="border-primary/40 text-primary hover:bg-primary/10 tracking-widest gap-2"
                >
                  Read Our Story <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: "1px solid oklch(0.70 0.12 67 / 0.2)" }}
              >
                <LuxuryImage
                  src="/assets/generated/hero-perfume-bottle.dim_1920x1080.jpg"
                  alt="RUTBA craftsmanship"
                  aspectRatio="landscape"
                />
              </div>
              <div
                className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.70 0.12 67 / 0.15), transparent)",
                  filter: "blur(20px)",
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section
        className="py-20 px-4 bg-muted/10"
        data-ocid="home.bestsellers_section"
      >
        <div className="container mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-3">
                Top Picks
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-foreground">
                Best Sellers
              </h2>
            </div>
            <Link
              to="/shop?filter=bestseller"
              className="text-sm text-muted-foreground hover:text-primary transition-smooth flex items-center gap-1"
            >
              Shop All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton
                  key={i}
                  className="aspect-[3/4] rounded-xl bg-muted/20"
                />
              ))}
            </div>
          ) : bestSellers.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {bestSellers.map((product, i) => (
                <ProductCard
                  key={product.id.toString()}
                  product={product}
                  index={i}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                {
                  id: "1",
                  name: "Oud Noir Royale",
                  family: "Oud",
                  price: "8,500",
                  img: "/assets/generated/product-oud-noir.dim_600x800.jpg",
                },
                {
                  id: "2",
                  name: "Rose Attar Gold",
                  family: "Floral",
                  price: "6,200",
                  img: "/assets/generated/product-rose-attar.dim_600x800.jpg",
                },
                {
                  id: "3",
                  name: "White Musk Elixir",
                  family: "Musk",
                  price: "4,800",
                  img: "/assets/generated/product-white-musk.dim_600x800.jpg",
                },
                {
                  id: "4",
                  name: "Saffron Amber EDP",
                  family: "Amber",
                  price: "9,200",
                  img: "/assets/generated/product-oud-noir.dim_600x800.jpg",
                },
              ].map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                  data-ocid={`home.bestseller_product.item.${i + 1}`}
                >
                  <Link to="/shop">
                    <div
                      className="relative overflow-hidden rounded-xl mb-4"
                      style={{ border: "1px solid oklch(0.70 0.12 67 / 0.12)" }}
                    >
                      <LuxuryImage
                        src={p.img}
                        alt={p.name}
                        aspectRatio="portrait"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground tracking-widest uppercase">
                      {p.family}
                    </p>
                    <h3 className="font-display text-base text-foreground group-hover:text-primary transition-smooth">
                      {p.name}
                    </h3>
                    <p className="text-primary font-medium">₹{p.price}</p>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        className="py-20 px-4 bg-card"
        data-ocid="home.testimonials_section"
      >
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-xs tracking-[0.4em] uppercase text-primary mb-3">
              Voices of Luxury
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground">
              What Our Patrons Say
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-xl border border-border/40 bg-background/50"
                data-ocid={`home.testimonial.item.${i + 1}`}
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }, (_, j) => (
                    <Star
                      key={`star-${t.name}-${j}`}
                      className="w-4 h-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <p className="text-sm font-medium text-foreground">{t.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section
        className="py-24 px-4 text-center relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.20 0.04 67) 0%, oklch(0.14 0.02 32) 100%)",
        }}
        data-ocid="home.cta_section"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 50%, oklch(0.70 0.12 67 / 0.12) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl text-foreground mb-5"
          >
            Find Your Signature Scent
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground mb-8"
          >
            Take our AI-powered fragrance quiz and discover the perfume that was
            made for you.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link to="/quiz" data-ocid="home.cta_quiz_button">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-10 tracking-widest gap-2"
              >
                <Sparkles className="w-4 h-4" /> Start the Quiz
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
