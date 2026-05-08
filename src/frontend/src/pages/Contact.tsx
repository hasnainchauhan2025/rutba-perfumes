import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@tanstack/react-router";
import {
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Twitter,
} from "lucide-react";
import { motion } from "motion/react";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";

const STORE_LOCATIONS = [
  {
    city: "Dubai",
    address: "Mall of the Emirates, Sheikh Zayed Road, Dubai, UAE",
    phone: "+971 4 324 8700",
    hours: "10:00 AM – 10:00 PM",
  },
  {
    city: "Mumbai",
    address: "Palladium Mall, Lower Parel, Mumbai 400013",
    phone: "+91 22 6655 8900",
    hours: "11:00 AM – 9:00 PM",
  },
  {
    city: "London",
    address: "Bond Street, Mayfair, London W1K 4AW",
    phone: "+44 20 7629 5500",
    hours: "10:00 AM – 7:00 PM",
  },
];

const SUBJECTS = [
  "Product Enquiry",
  "Order Support",
  "Wholesale & Partnerships",
  "Press & Media",
  "Private Consultations",
  "Other",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }
    setSubmitting(true);
    // Simulate async submission
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
    toast.success("Message sent", {
      description: "We'll respond within 24 hours.",
    });
  };

  return (
    <div className="pt-16 overflow-x-hidden" data-ocid="contact.page">
      {/* Hero */}
      <section
        className="relative h-64 md:h-80 flex items-center justify-center"
        style={{
          backgroundImage:
            "url('/assets/generated/contact-hero.dim_1920x600.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.08 0 0 / 0.7) 0%, oklch(0.12 0 0 / 0.85) 100%)",
          }}
        />
        <div className="relative z-10 text-center px-4">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xs tracking-[0.4em] uppercase text-primary mb-3"
          >
            Get in Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-display text-4xl md:text-6xl text-foreground"
          >
            Contact Us
          </motion.h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-3">
                Send a Message
              </p>
              <h2 className="font-display text-2xl md:text-3xl text-foreground mb-8">
                We'd love to hear from you
              </h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 rounded-xl border border-primary/30 bg-primary/5 text-center"
                  data-ocid="contact.success_state"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto mb-5">
                    <Send className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display text-xl text-foreground mb-2">
                    Message Received
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Thank you for reaching out. Our team will respond within 24
                    hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        subject: "",
                        message: "",
                      });
                    }}
                    className="mt-5 text-sm text-primary hover:text-primary/80 transition-smooth"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  data-ocid="contact.form"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label
                        htmlFor="contact-name"
                        className="text-xs tracking-widest uppercase text-muted-foreground"
                      >
                        Full Name *
                      </Label>
                      <Input
                        id="contact-name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="mt-1.5 bg-card border-border focus:border-primary"
                        placeholder="Your name"
                        data-ocid="contact.name_input"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="contact-email"
                        className="text-xs tracking-widest uppercase text-muted-foreground"
                      >
                        Email *
                      </Label>
                      <Input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="mt-1.5 bg-card border-border focus:border-primary"
                        placeholder="your@email.com"
                        data-ocid="contact.email_input"
                      />
                    </div>
                  </div>

                  <div>
                    <Label
                      htmlFor="contact-subject"
                      className="text-xs tracking-widest uppercase text-muted-foreground"
                    >
                      Subject
                    </Label>
                    <select
                      id="contact-subject"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="mt-1.5 w-full h-9 rounded-md border border-border bg-card px-3 text-sm text-foreground focus:outline-none focus:border-primary transition-smooth"
                      data-ocid="contact.subject_select"
                    >
                      <option value="">Select a subject</option>
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <Label
                      htmlFor="contact-message"
                      className="text-xs tracking-widest uppercase text-muted-foreground"
                    >
                      Message *
                    </Label>
                    <Textarea
                      id="contact-message"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="mt-1.5 bg-card border-border focus:border-primary min-h-32 resize-none"
                      placeholder="Tell us how we can help..."
                      data-ocid="contact.message_textarea"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest gap-2"
                    data-ocid="contact.submit_button"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-8"
            >
              <div>
                <p className="text-xs tracking-[0.4em] uppercase text-primary mb-3">
                  Reach Us
                </p>
                <h2 className="font-display text-2xl md:text-3xl text-foreground mb-6">
                  Our Details
                </h2>
                <div className="space-y-4">
                  {[
                    {
                      icon: Mail,
                      label: "Email",
                      value: "atelier@rutba.com",
                      href: "mailto:atelier@rutba.com",
                    },
                    {
                      icon: Phone,
                      label: "Phone",
                      value: "+971 4 324 8700",
                      href: "tel:+97143248700",
                    },
                    {
                      icon: Clock,
                      label: "Hours",
                      value: "Mon–Sat: 10:00 AM – 10:00 PM",
                      href: null,
                    },
                  ].map(({ icon: Icon, label, value, href }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground tracking-widest uppercase mb-0.5">
                          {label}
                        </p>
                        {href ? (
                          <a
                            href={href}
                            className="text-foreground hover:text-primary transition-smooth text-sm"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="text-foreground text-sm">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href="https://wa.me/97143248700"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/40 transition-smooth group"
                data-ocid="contact.whatsapp_button"
              >
                <div className="w-10 h-10 rounded-full bg-green-500/15 border border-green-500/25 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground group-hover:text-primary transition-smooth">
                    Chat on WhatsApp
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Typically replies within an hour
                  </p>
                </div>
              </a>

              {/* Social */}
              <div>
                <p className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4">
                  Follow Us
                </p>
                <div className="flex gap-3" data-ocid="contact.social_links">
                  {[
                    {
                      icon: Instagram,
                      label: "Instagram",
                      href: "https://instagram.com/rutba",
                    },
                    {
                      icon: Twitter,
                      label: "Twitter",
                      href: "https://twitter.com/rutba",
                    },
                  ].map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-smooth"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Store Locations */}
      <section
        className="py-20 px-4 bg-card"
        data-ocid="contact.locations_section"
      >
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-xs tracking-[0.4em] uppercase text-primary mb-3">
              Boutiques
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground">
              Our Locations
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {STORE_LOCATIONS.map((loc, i) => (
              <motion.div
                key={loc.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-xl border border-border bg-background hover:border-primary/30 transition-smooth"
                data-ocid={`contact.location.item.${i + 1}`}
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display text-xl text-foreground mb-2">
                  {loc.city}
                </h3>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                  {loc.address}
                </p>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">
                    <span className="text-foreground">{loc.phone}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    <Clock className="w-3 h-3 inline mr-1" />
                    {loc.hours}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 rounded-2xl overflow-hidden"
            style={{ border: "1px solid oklch(0.70 0.12 67 / 0.2)" }}
            data-ocid="contact.map_section"
          >
            <div
              className="h-64 flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.15 0.02 67 / 0.6) 0%, oklch(0.12 0.01 330 / 0.8) 100%)",
              }}
            >
              <div className="text-center">
                <MapPin className="w-10 h-10 text-primary/60 mx-auto mb-3" />
                <p className="text-muted-foreground text-sm">
                  Interactive map available at our boutiques
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Dubai · Mumbai · London
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section
        className="py-20 px-4 text-center"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.18 0.03 67) 0%, oklch(0.12 0 0) 100%)",
        }}
        data-ocid="contact.newsletter_section"
      >
        <div className="container mx-auto max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs tracking-[0.4em] uppercase text-primary mb-3">
              Stay Connected
            </p>
            <h2 className="font-display text-2xl md:text-3xl text-foreground mb-4">
              Join the RUTBA Circle
            </h2>
            <p className="text-muted-foreground text-sm mb-8">
              Be the first to know about new launches, exclusive events, and
              private offers.
            </p>
            <div className="flex gap-3" data-ocid="contact.newsletter_form">
              <Input
                type="email"
                placeholder="Your email address"
                className="bg-card/50 border-border focus:border-primary"
                data-ocid="contact.newsletter_input"
              />
              <Button
                type="button"
                className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest flex-shrink-0"
                data-ocid="contact.newsletter_submit_button"
                onClick={() =>
                  toast.success("Subscribed!", {
                    description: "Welcome to the RUTBA Circle.",
                  })
                }
              >
                Subscribe
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
