import LuxuryImage from "@/components/LuxuryImage";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const TIMELINE = [
  {
    year: "2008",
    event: "Founded in Dubai with a single oud blend",
    side: "left",
  },
  {
    year: "2012",
    event: "Launched first European collection in Paris",
    side: "right",
  },
  {
    year: "2016",
    event: "Received the International Perfumery Excellence Award",
    side: "left",
  },
  { year: "2020", event: "Expanded to 30 countries worldwide", side: "right" },
  {
    year: "2024",
    event: "Launched our digital luxury experience",
    side: "left",
  },
];

export default function About() {
  return (
    <div className="pt-16 overflow-x-hidden" data-ocid="about.page">
      {/* Hero */}
      <section
        className="relative min-h-[60vh] flex items-center justify-center"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.10 0 0) 0%, oklch(0.14 0.02 67) 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <LuxuryImage
            src="/assets/generated/hero-perfume-bottle.dim_1920x1080.jpg"
            alt="RUTBA"
            className="w-full h-full"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xs tracking-[0.4em] uppercase text-primary mb-4"
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-display text-5xl md:text-7xl text-foreground"
          >
            The House of RUTBA
          </motion.h1>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-2xl md:text-3xl text-foreground leading-relaxed italic"
          >
            &ldquo;A fragrance is not merely a scent — it is a memory waiting to
            be made, a story waiting to be told.&rdquo;
          </motion.blockquote>
          <p className="mt-6 text-muted-foreground">— Founder, RUTBA</p>
        </div>
      </section>

      {/* Story split */}
      <section className="py-20 px-4 bg-card">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">
              Founder's Vision
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
              Born from two worlds
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              RUTBA was founded with a singular vision: to bridge the majestic
              world of Arabic perfumery with the refined artistry of European
              fragrance creation. Our founder, a connoisseur of oud and incense
              from childhood, spent years studying under master perfumers in
              Grasse, France.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The result is a house that speaks two languages of scent fluently
              — the deep, resinous spirituality of the East, and the crisp,
              elegant florals of the West. Every RUTBA fragrance is a
              conversation between these two great traditions.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2 rounded-2xl overflow-hidden"
            style={{ border: "1px solid oklch(0.70 0.12 67 / 0.2)" }}
          >
            <LuxuryImage
              src="/assets/generated/product-oud-noir.dim_600x800.jpg"
              alt="Founder's vision"
              aspectRatio="portrait"
            />
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section id="craft" className="py-20 px-4 bg-background">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-xs tracking-[0.4em] uppercase text-primary mb-3">
              Our Journey
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground">
              Milestones
            </h2>
          </motion.div>
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border/50 -translate-x-1/2" />
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: item.side === "left" ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`flex items-center gap-6 mb-10 ${
                  item.side === "right" ? "flex-row-reverse" : ""
                }`}
                data-ocid={`about.timeline.item.${i + 1}`}
              >
                <div
                  className={`flex-1 p-5 rounded-xl border border-border bg-card ${
                    item.side === "right" ? "text-right" : ""
                  }`}
                >
                  <p className="text-xs tracking-widest text-primary mb-1">
                    {item.year}
                  </p>
                  <p className="text-sm text-foreground">{item.event}</p>
                </div>
                <div className="w-4 h-4 rounded-full bg-primary border-2 border-background flex-shrink-0 z-10" />
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-20 px-4 bg-card text-center">
        <div className="container mx-auto max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs tracking-[0.4em] uppercase text-primary mb-3">
              Begin Your Journey
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
              Experience RUTBA
            </h2>
            <p className="text-muted-foreground mb-8">
              Explore our collection and find the fragrance that speaks your
              soul.
            </p>
            <Link to="/shop" data-ocid="about.shop_button">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest gap-2 px-10"
              >
                Shop Now <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
