import { ExternalBlob } from "@/backend";
import AdminLayout from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useAddProduct, useCreatePopup } from "@/hooks/useQueries";
import { PopupTarget } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { Plus, Save, UploadCloud, X } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";

interface VariantRow {
  id: string;
  sizeml: string;
  price: string;
  stock: string;
  sku: string;
}

export default function AdminProductNew() {
  const navigate = useNavigate();
  const addProduct = useAddProduct();
  const createPopup = useCreatePopup();
  const [form, setForm] = useState({
    name: "",
    slug: "",
    shortDescription: "",
    description: "",
    fragranceFamily: "",
    category: "",
    gender: "Unisex",
    seoTitle: "",
    seoDescription: "",
    featured: false,
    bestseller: false,
    limitedEdition: false,
    autoPopup: true,
    tags: "",
    topNotes: "",
    middleNotes: "",
    baseNotes: "",
  });
  const [variants, setVariants] = useState<VariantRow[]>([
    { id: "v-30", sizeml: "30", price: "", stock: "", sku: "" },
    { id: "v-50", sizeml: "50", price: "", stock: "", sku: "" },
    { id: "v-100", sizeml: "100", price: "", stock: "", sku: "" },
  ]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const autoSlug = (name: string) =>
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setForm((prev) => ({ ...prev, name, slug: autoSlug(name) }));
  };

  const addImages = (files: FileList | null) => {
    if (!files) return;
    const arr = Array.from(files);
    setImageFiles((prev) => [...prev, ...arr]);
    for (const f of arr) {
      const reader = new FileReader();
      reader.onload = (ev) =>
        setImagePreviews((prev) => [...prev, ev.target?.result as string]);
      reader.readAsDataURL(f);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const blobs = imageFiles.map(() =>
      ExternalBlob.fromBytes(new Uint8Array(0)),
    );
    const product = await addProduct.mutateAsync({
      name: form.name,
      slug: form.slug || autoSlug(form.name),
      shortDescription: form.shortDescription,
      description: form.description,
      fragranceFamily: form.fragranceFamily,
      category: form.category,
      gender: form.gender,
      seoTitle: form.seoTitle || form.name,
      seoDescription: form.seoDescription,
      featured: form.featured,
      bestseller: form.bestseller,
      limitedEdition: form.limitedEdition,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      fragranceNotes: {
        top: form.topNotes
          .split(",")
          .map((n) => n.trim())
          .filter(Boolean),
        middle: form.middleNotes
          .split(",")
          .map((n) => n.trim())
          .filter(Boolean),
        base: form.baseNotes
          .split(",")
          .map((n) => n.trim())
          .filter(Boolean),
      },
      variants: variants
        .filter((v) => v.price && v.stock)
        .map((v) => ({
          sizeml: BigInt(Number(v.sizeml)),
          price: BigInt(Math.round(Number(v.price))),
          stock: BigInt(Number(v.stock)),
          sku: v.sku || `${autoSlug(form.name)}-${v.sizeml}ml`,
        })),
      images: blobs,
      scheduledLaunchAt: undefined,
    });
    if (form.autoPopup) {
      await createPopup.mutateAsync({
        title: `New Arrival: ${form.name}`,
        description:
          form.shortDescription ||
          `Discover ${form.name} — a new fragrance from RUTBA.`,
        enabled: true,
        target: PopupTarget.AllUsers,
        frequencyHours: 24n,
        displayDelaySeconds: 3n,
        productId: product.id,
      });
    }
    navigate({ to: "/admin/products" });
  };

  const field = (key: keyof typeof form) => ({
    value: form[key] as string,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value })),
  });

  return (
    <AdminLayout>
      <div
        className="p-8 min-h-screen bg-background"
        data-ocid="admin_product_new.page"
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-primary mb-2">
            Inventory
          </p>
          <h1 className="font-display text-3xl text-foreground">
            Add New Fragrance
          </h1>
        </motion.div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 max-w-3xl"
          data-ocid="admin_product_new.form"
        >
          {/* Basic info */}
          <div className="p-6 rounded-xl border border-border bg-card space-y-4">
            <h2 className="font-display text-base text-foreground">
              Basic Information
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label
                  htmlFor="pname"
                  className="text-xs tracking-widest uppercase text-muted-foreground"
                >
                  Product Name *
                </Label>
                <Input
                  id="pname"
                  value={form.name}
                  onChange={handleNameChange}
                  required
                  className="mt-1.5 bg-background border-border"
                  data-ocid="admin_product_new.name_input"
                />
              </div>
              <div className="col-span-2">
                <Label
                  htmlFor="pslug"
                  className="text-xs tracking-widest uppercase text-muted-foreground"
                >
                  URL Slug
                </Label>
                <Input
                  id="pslug"
                  {...field("slug")}
                  className="mt-1.5 bg-background border-border font-mono text-sm"
                />
              </div>
              <div>
                <Label
                  htmlFor="pfamily"
                  className="text-xs tracking-widest uppercase text-muted-foreground"
                >
                  Fragrance Family
                </Label>
                <Input
                  id="pfamily"
                  {...field("fragranceFamily")}
                  placeholder="Oud, Floral, Musk…"
                  className="mt-1.5 bg-background border-border"
                />
              </div>
              <div>
                <Label
                  htmlFor="pgender"
                  className="text-xs tracking-widest uppercase text-muted-foreground"
                >
                  Gender
                </Label>
                <Input
                  id="pgender"
                  {...field("gender")}
                  placeholder="Unisex"
                  className="mt-1.5 bg-background border-border"
                />
              </div>
              <div>
                <Label
                  htmlFor="pcategory"
                  className="text-xs tracking-widest uppercase text-muted-foreground"
                >
                  Category
                </Label>
                <Input
                  id="pcategory"
                  {...field("category")}
                  className="mt-1.5 bg-background border-border"
                />
              </div>
              <div>
                <Label
                  htmlFor="ptags"
                  className="text-xs tracking-widest uppercase text-muted-foreground"
                >
                  Tags (comma separated)
                </Label>
                <Input
                  id="ptags"
                  {...field("tags")}
                  placeholder="oud, arabic, luxury"
                  className="mt-1.5 bg-background border-border"
                />
              </div>
              <div className="col-span-2">
                <Label
                  htmlFor="pshort"
                  className="text-xs tracking-widest uppercase text-muted-foreground"
                >
                  Short Description
                </Label>
                <Input
                  id="pshort"
                  {...field("shortDescription")}
                  className="mt-1.5 bg-background border-border"
                />
              </div>
              <div className="col-span-2">
                <Label
                  htmlFor="pdesc"
                  className="text-xs tracking-widest uppercase text-muted-foreground"
                >
                  Full Description
                </Label>
                <Textarea
                  id="pdesc"
                  {...field("description")}
                  rows={4}
                  className="mt-1.5 bg-background border-border"
                  data-ocid="admin_product_new.description_textarea"
                />
              </div>
            </div>
          </div>

          {/* Fragrance notes */}
          <div className="p-6 rounded-xl border border-border bg-card space-y-4">
            <h2 className="font-display text-base text-foreground">
              Fragrance Notes
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {(
                [
                  ["topNotes", "Top Notes"],
                  ["middleNotes", "Heart Notes"],
                  ["baseNotes", "Base Notes"],
                ] as const
              ).map(([k, label]) => (
                <div key={k}>
                  <Label
                    htmlFor={`note-${k}`}
                    className="text-xs tracking-widest uppercase text-muted-foreground"
                  >
                    {label}
                  </Label>
                  <Input
                    id={`note-${k}`}
                    {...field(k)}
                    placeholder="Rose, Bergamot…"
                    className="mt-1.5 bg-background border-border"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Variants */}
          <div className="p-6 rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-base text-foreground">
                Variants
              </h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setVariants((prev) => [
                    ...prev,
                    {
                      id: `v-${Date.now()}`,
                      sizeml: "",
                      price: "",
                      stock: "",
                      sku: "",
                    },
                  ])
                }
                className="border-border hover:border-primary gap-1 text-xs"
                data-ocid="admin_product_new.add_variant_button"
              >
                <Plus className="w-3 h-3" /> Add Size
              </Button>
            </div>
            <div className="space-y-3">
              {variants.map((v, i) => (
                <div
                  key={v.id}
                  className="grid grid-cols-4 gap-3 items-end"
                  data-ocid={`admin_product_new.variant.item.${i + 1}`}
                >
                  <div>
                    <Label
                      htmlFor={`v-size-${v.id}`}
                      className="text-xs text-muted-foreground"
                    >
                      Size (ml)
                    </Label>
                    <Input
                      id={`v-size-${v.id}`}
                      value={v.sizeml}
                      onChange={(e) => {
                        setVariants((prev) => {
                          const u = [...prev];
                          u[i] = { ...u[i], sizeml: e.target.value };
                          return u;
                        });
                      }}
                      className="mt-1 bg-background border-border"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor={`v-price-${v.id}`}
                      className="text-xs text-muted-foreground"
                    >
                      Price (₹)
                    </Label>
                    <Input
                      id={`v-price-${v.id}`}
                      value={v.price}
                      onChange={(e) => {
                        setVariants((prev) => {
                          const u = [...prev];
                          u[i] = { ...u[i], price: e.target.value };
                          return u;
                        });
                      }}
                      className="mt-1 bg-background border-border"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor={`v-stock-${v.id}`}
                      className="text-xs text-muted-foreground"
                    >
                      Stock
                    </Label>
                    <Input
                      id={`v-stock-${v.id}`}
                      value={v.stock}
                      onChange={(e) => {
                        setVariants((prev) => {
                          const u = [...prev];
                          u[i] = { ...u[i], stock: e.target.value };
                          return u;
                        });
                      }}
                      className="mt-1 bg-background border-border"
                    />
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() =>
                      setVariants((prev) => prev.filter((_, j) => j !== i))
                    }
                    disabled={variants.length === 1}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Image upload */}
          <div className="p-6 rounded-xl border border-border bg-card">
            <h2 className="font-display text-base text-foreground mb-4">
              Product Images
            </h2>
            <div
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 cursor-pointer ${
                isDragging
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                addImages(e.dataTransfer.files);
              }}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) =>
                e.key === "Enter" && fileInputRef.current?.click()
              }
              aria-label="Upload product images"
              data-ocid="admin_product_new.dropzone"
            >
              <UploadCloud className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-foreground mb-1">
                Drag &amp; drop images here
              </p>
              <p className="text-xs text-muted-foreground">
                or click to select files
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => addImages(e.target.files)}
                data-ocid="admin_product_new.upload_button"
              />
            </div>
            {imagePreviews.length > 0 && (
              <div className="grid grid-cols-4 gap-3 mt-4">
                {imagePreviews.map((src, i) => (
                  <div
                    key={src}
                    className="relative group rounded-lg overflow-hidden aspect-square"
                  >
                    <img
                      src={src}
                      alt={`Preview ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setImagePreviews((prev) =>
                          prev.filter((_, j) => j !== i),
                        );
                        setImageFiles((prev) => prev.filter((_, j) => j !== i));
                      }}
                      className="absolute top-1 right-1 w-5 h-5 rounded-full bg-destructive/90 text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Flags */}
          <div className="p-6 rounded-xl border border-border bg-card">
            <h2 className="font-display text-base text-foreground mb-4">
              Product Flags
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { key: "featured", label: "Featured on Homepage" },
                { key: "bestseller", label: "Mark as Bestseller" },
                { key: "limitedEdition", label: "Limited Edition" },
                { key: "autoPopup", label: "Auto-create popup on save" },
              ].map(({ key, label }) => (
                <label
                  key={key}
                  htmlFor={`flag-${key}`}
                  className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-muted/10 transition-colors"
                >
                  <Switch
                    id={`flag-${key}`}
                    checked={form[key as keyof typeof form] as boolean}
                    onCheckedChange={(v) =>
                      setForm((prev) => ({ ...prev, [key]: v }))
                    }
                    data-ocid={`admin_product_new.${key}_switch`}
                  />
                  <span className="text-sm text-foreground">{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pb-8">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate({ to: "/admin/products" })}
              className="border-border hover:border-primary"
              data-ocid="admin_product_new.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={addProduct.isPending}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest gap-2"
              data-ocid="admin_product_new.submit_button"
            >
              <Save className="w-4 h-4" />
              {addProduct.isPending ? "Saving…" : "Save Product"}
            </Button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
