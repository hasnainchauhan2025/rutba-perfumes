import { u as useFeaturedProducts, a as useProducts, j as jsxRuntimeExports, m as motion, L as Link, B as Button, b as LuxuryImage, c as Badge } from "./index-eT9rvv6Z.js";
import { P as ProductCard } from "./ProductCard-1Vvi5T3a.js";
import { S as Skeleton } from "./skeleton-UIsMRMpd.js";
import { A as ArrowRight } from "./arrow-right-CyikXfQM.js";
import { S as Sparkles } from "./sparkles-h04XywIC.js";
import { S as Star } from "./star-DDpnR3zo.js";
import "./useWishlist-D1oW4Hqy.js";
const FRAGRANCE_FAMILIES = [
  {
    name: "Oud",
    desc: "Deep, resinous oriental warmth",
    color: "oklch(0.35 0.10 45)"
  },
  {
    name: "Floral",
    desc: "Blooming rose, jasmine, peony",
    color: "oklch(0.55 0.12 340)"
  },
  {
    name: "Musk",
    desc: "Skin-close intimacy and warmth",
    color: "oklch(0.50 0.05 60)"
  },
  {
    name: "Citrus",
    desc: "Fresh burst of bergamot and lemon",
    color: "oklch(0.65 0.14 90)"
  },
  {
    name: "Amber",
    desc: "Golden, warm, hypnotic depth",
    color: "oklch(0.60 0.12 55)"
  },
  {
    name: "Woody",
    desc: "Sandalwood, cedar, vetiver",
    color: "oklch(0.45 0.08 40)"
  }
];
const TESTIMONIALS = [
  {
    name: "Layla Al-Rashidi",
    text: "RUTBA Oud Noir is unlike anything I've ever worn. The depth and longevity are extraordinary.",
    rating: 5
  },
  {
    name: "James Worthington",
    text: "Truly world-class craftsmanship. Rose Attar is my signature scent — pure elegance.",
    rating: 5
  },
  {
    name: "Fatima Hassan",
    text: "Every bottle is a piece of art. The packaging, the scent, everything is perfection.",
    rating: 5
  }
];
function Home() {
  const { data: featured = [], isLoading: featuredLoading } = useFeaturedProducts();
  const { data: products = [], isLoading: productsLoading } = useProducts();
  const bestSellers = products.filter((p) => p.bestseller).slice(0, 4);
  products.sort((a, b) => Number(b.createdAt) - Number(a.createdAt)).slice(0, 4);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-x-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-screen flex items-center justify-center",
        style: {
          background: "linear-gradient(180deg, oklch(0.08 0 0) 0%, oklch(0.12 0 0) 100%)"
        },
        "data-ocid": "home.hero_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 bg-cover bg-center opacity-30",
              style: {
                backgroundImage: "url('/assets/generated/hero-perfume-bottle.dim_1920x1080.jpg')"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0",
              style: {
                background: "radial-gradient(ellipse 80% 60% at 50% 60%, oklch(0.70 0.12 67 / 0.08) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center px-4 max-w-3xl mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.2 },
                className: "text-xs tracking-[0.4em] uppercase text-primary mb-6",
                children: "The Art of Fine Fragrance"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.h1,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.4, duration: 0.8 },
                className: "font-display text-5xl md:text-7xl text-foreground leading-[1.05] mb-6",
                children: [
                  "Discover the ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Essence" }),
                  " of RUTBA"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.6 },
                className: "text-muted-foreground text-lg mb-10 max-w-xl mx-auto leading-relaxed",
                children: "Where royal Arabic tradition meets the refinement of European perfumery. Each fragrance tells a story of heritage, luxury, and timeless elegance."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.8 },
                className: "flex flex-col sm:flex-row items-center justify-center gap-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", "data-ocid": "home.hero_shop_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "lg",
                      className: "bg-primary text-primary-foreground hover:bg-primary/90 px-8 tracking-widest gap-2",
                      children: [
                        "Explore Collection ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/quiz", "data-ocid": "home.hero_quiz_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "lg",
                      variant: "outline",
                      className: "border-border/60 hover:border-primary/60 px-8 tracking-widest gap-2",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4" }),
                        " Find Your Scent"
                      ]
                    }
                  ) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              animate: { y: [0, 8, 0] },
              transition: { repeat: Number.POSITIVE_INFINITY, duration: 2 },
              className: "absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] tracking-[0.3em] uppercase text-muted-foreground", children: "Scroll" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8 bg-gradient-to-b from-muted-foreground to-transparent" })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-card", "data-ocid": "home.families_section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.4em] uppercase text-primary mb-3", children: "Olfactory Families" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl text-foreground", children: "Explore by Note" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4", children: FRAGRANCE_FAMILIES.map((family, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.95 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: true },
          transition: { delay: i * 0.07 },
          whileHover: { y: -4 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: `/shop?family=${family.name.toLowerCase()}`,
              "data-ocid": `home.family_card.item.${i + 1}`,
              className: "block p-5 rounded-xl text-center border border-border/40 hover:border-primary/30 transition-smooth bg-background/50",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-10 h-10 rounded-full mx-auto mb-3 opacity-80",
                    style: { background: family.color }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm text-foreground mb-1", children: family.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground leading-relaxed", children: family.desc })
              ]
            }
          )
        },
        family.name
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-4 bg-background",
        "data-ocid": "home.featured_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.4em] uppercase text-primary mb-3", children: "Curated Selection" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl text-foreground", children: "Featured Fragrances" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/shop",
                className: "text-sm text-muted-foreground hover:text-primary transition-smooth flex items-center gap-1",
                "data-ocid": "home.view_all_button",
                children: [
                  "View All ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                ]
              }
            )
          ] }),
          featuredLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[3/4] rounded-xl bg-muted/20" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-2/3 bg-muted/20" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2 bg-muted/20" })
          ] }, i)) }) : featured.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: featured.slice(0, 4).map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ProductCard,
            {
              product,
              index: i
            },
            product.id.toString()
          )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: [
            {
              id: "1",
              name: "Oud Noir Royale",
              family: "Oud",
              price: "8,500",
              img: "/assets/generated/product-oud-noir.dim_600x800.jpg",
              badge: "Bestseller"
            },
            {
              id: "2",
              name: "Rose Attar Gold",
              family: "Floral",
              price: "6,200",
              img: "/assets/generated/product-rose-attar.dim_600x800.jpg",
              badge: "Featured"
            },
            {
              id: "3",
              name: "White Musk Elixir",
              family: "Musk",
              price: "4,800",
              img: "/assets/generated/product-white-musk.dim_600x800.jpg",
              badge: "New"
            },
            {
              id: "4",
              name: "Amber Saffron EDP",
              family: "Amber",
              price: "9,200",
              img: "/assets/generated/product-oud-noir.dim_600x800.jpg",
              badge: "Limited"
            }
          ].map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.1 },
              className: "group",
              "data-ocid": `home.featured_product.item.${i + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/shop", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "relative overflow-hidden rounded-xl mb-4",
                    style: { border: "1px solid oklch(0.70 0.12 67 / 0.12)" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        LuxuryImage,
                        {
                          src: p.img,
                          alt: p.name,
                          aspectRatio: "portrait"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "absolute top-3 left-3 bg-primary/90 text-primary-foreground text-[10px] tracking-widest", children: p.badge })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground tracking-widest uppercase", children: p.family }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base text-foreground group-hover:text-primary transition-smooth", children: p.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary font-medium", children: [
                  "₹",
                  p.price
                ] })
              ] })
            },
            p.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-24 px-4",
        style: {
          background: "linear-gradient(135deg, oklch(0.15 0.02 67) 0%, oklch(0.12 0 0) 100%)"
        },
        "data-ocid": "home.story_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-12 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -30 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.7 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.4em] uppercase text-primary mb-4", children: "Our Heritage" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-5xl text-foreground mb-6 leading-tight", children: "Crafted with centuries of wisdom" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-6", children: "RUTBA was born from a deep reverence for the art of perfumery. Drawing from the ancient oud markets of the Arab world and the sophisticated ateliers of European fragrance houses, we create scents that transcend time." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-8", children: "Every bottle contains the soul of a story — of desert roses at dawn, of ceremonial oud incense, of rare ingredients sourced from the four corners of the earth." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", "data-ocid": "home.story_read_more_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    className: "border-primary/40 text-primary hover:bg-primary/10 tracking-widest gap-2",
                    children: [
                      "Read Our Story ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                    ]
                  }
                ) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: 30 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.7, delay: 0.2 },
              className: "relative",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "rounded-2xl overflow-hidden",
                    style: { border: "1px solid oklch(0.70 0.12 67 / 0.2)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      LuxuryImage,
                      {
                        src: "/assets/generated/hero-perfume-bottle.dim_1920x1080.jpg",
                        alt: "RUTBA craftsmanship",
                        aspectRatio: "landscape"
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute -bottom-4 -right-4 w-32 h-32 rounded-full",
                    style: {
                      background: "radial-gradient(circle, oklch(0.70 0.12 67 / 0.15), transparent)",
                      filter: "blur(20px)"
                    }
                  }
                )
              ]
            }
          )
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-4 bg-muted/10",
        "data-ocid": "home.bestsellers_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.4em] uppercase text-primary mb-3", children: "Top Picks" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl text-foreground", children: "Best Sellers" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/shop?filter=bestseller",
                className: "text-sm text-muted-foreground hover:text-primary transition-smooth flex items-center gap-1",
                children: [
                  "Shop All ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                ]
              }
            )
          ] }),
          productsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Skeleton,
            {
              className: "aspect-[3/4] rounded-xl bg-muted/20"
            },
            i
          )) }) : bestSellers.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: bestSellers.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ProductCard,
            {
              product,
              index: i
            },
            product.id.toString()
          )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: [
            {
              id: "1",
              name: "Oud Noir Royale",
              family: "Oud",
              price: "8,500",
              img: "/assets/generated/product-oud-noir.dim_600x800.jpg"
            },
            {
              id: "2",
              name: "Rose Attar Gold",
              family: "Floral",
              price: "6,200",
              img: "/assets/generated/product-rose-attar.dim_600x800.jpg"
            },
            {
              id: "3",
              name: "White Musk Elixir",
              family: "Musk",
              price: "4,800",
              img: "/assets/generated/product-white-musk.dim_600x800.jpg"
            },
            {
              id: "4",
              name: "Saffron Amber EDP",
              family: "Amber",
              price: "9,200",
              img: "/assets/generated/product-oud-noir.dim_600x800.jpg"
            }
          ].map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.1 },
              className: "group",
              "data-ocid": `home.bestseller_product.item.${i + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/shop", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "relative overflow-hidden rounded-xl mb-4",
                    style: { border: "1px solid oklch(0.70 0.12 67 / 0.12)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      LuxuryImage,
                      {
                        src: p.img,
                        alt: p.name,
                        aspectRatio: "portrait"
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground tracking-widest uppercase", children: p.family }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base text-foreground group-hover:text-primary transition-smooth", children: p.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary font-medium", children: [
                  "₹",
                  p.price
                ] })
              ] })
            },
            p.id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-4 bg-card",
        "data-ocid": "home.testimonials_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.4em] uppercase text-primary mb-3", children: "Voices of Luxury" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl text-foreground", children: "What Our Patrons Say" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: TESTIMONIALS.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.1 },
              className: "p-6 rounded-xl border border-border/40 bg-background/50",
              "data-ocid": `home.testimonial.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5 mb-4", children: Array.from({ length: t.rating }, (_, j) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    className: "w-4 h-4 fill-primary text-primary"
                  },
                  `star-${t.name}-${j}`
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground leading-relaxed mb-4 italic", children: [
                  "“",
                  t.text,
                  "”"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: t.name })
              ]
            },
            t.name
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "py-24 px-4 text-center relative overflow-hidden",
        style: {
          background: "linear-gradient(135deg, oklch(0.20 0.04 67) 0%, oklch(0.14 0.02 32) 100%)"
        },
        "data-ocid": "home.cta_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0",
              style: {
                background: "radial-gradient(ellipse 60% 40% at 50% 50%, oklch(0.70 0.12 67 / 0.12) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-xl mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.h2,
              {
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                className: "font-display text-3xl md:text-5xl text-foreground mb-5",
                children: "Find Your Signature Scent"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, y: 10 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { delay: 0.2 },
                className: "text-muted-foreground mb-8",
                children: "Take our AI-powered fragrance quiz and discover the perfume that was made for you."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 10 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { delay: 0.3 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/quiz", "data-ocid": "home.cta_quiz_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "lg",
                    className: "bg-primary text-primary-foreground hover:bg-primary/90 px-10 tracking-widest gap-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4" }),
                      " Start the Quiz"
                    ]
                  }
                ) })
              }
            )
          ] })
        ]
      }
    )
  ] });
}
export {
  Home as default
};
