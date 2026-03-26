import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  Armchair,
  Building2,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Pencil,
  Phone,
  Settings,
  Sofa,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Toaster, toast } from "sonner";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import {
  useAddDefaultProjects,
  useGetAllInquiries,
  useIsAdmin,
  usePortfolioProjects,
  useSubmitInquiry,
  useUpdateProjectTitle,
} from "./hooks/useQueries";

const NAV_LINKS = [
  { label: "DESIGN", href: "#design" },
  { label: "PORTFOLIO", href: "#portfolio" },
  { label: "SERVICES", href: "#services" },
  { label: "STUDIO", href: "#philosophy" },
  { label: "CONTACT", href: "#contact" },
];

const FALLBACK_PROJECTS = [
  {
    id: BigInt(1),
    imagePath:
      "/assets/uploads/whatsapp_image_2026-03-26_at_11.31.20_am_2-019d28c0-9ee9-76ed-a250-ff9937544293-1.jpeg",
    title: "Contemporary Living Room",
  },
  {
    id: BigInt(2),
    imagePath:
      "/assets/uploads/whatsapp_image_2026-03-26_at_11.34.20_am-019d28c0-9fe1-778c-aad8-d2d82c169d2c-2.jpeg",
    title: "Modern Kitchen Design",
  },
  {
    id: BigInt(3),
    imagePath:
      "/assets/uploads/whatsapp_image_2026-03-26_at_11.34.22_am-019d28c0-a27e-779c-a0ea-e38a0254a253-3.jpeg",
    title: "Elegant Bedroom Suite",
  },
  {
    id: BigInt(4),
    imagePath:
      "/assets/uploads/whatsapp_image_2026-03-26_at_11.34.20_am_1-019d28c0-a2e4-779f-8300-d190d271e943-4.jpeg",
    title: "Luxury Kitchen Interior",
  },
  {
    id: BigInt(5),
    imagePath:
      "/assets/uploads/whatsapp_image_2026-03-26_at_11.34.22_am_1-019d28c0-a36d-75c6-ac40-a0093281cdaf-5.jpeg",
    title: "Serene Master Bedroom",
  },
  {
    id: BigInt(6),
    imagePath:
      "/assets/uploads/whatsapp_image_2026-03-26_at_11.31.19_am-019d28c0-a355-74ee-b634-e228dda35cf8-6.jpeg",
    title: "Open Plan Living Space",
  },
  {
    id: BigInt(7),
    imagePath:
      "/assets/uploads/whatsapp_image_2026-03-26_at_11.34.21_am_1-019d28c0-a3df-7419-ae2b-43cfbb503d30-7.jpeg",
    title: "Custom Wardrobe & Storage",
  },
  {
    id: BigInt(8),
    imagePath:
      "/assets/uploads/whatsapp_image_2026-03-26_at_11.34.20_am_2-019d28c0-a3e3-7692-8f3d-8f2cece4060d-8.jpeg",
    title: "Modular Kitchen Setup",
  },
  {
    id: BigInt(9),
    imagePath:
      "/assets/uploads/whatsapp_image_2026-03-26_at_11.31.20_am_1-019d28c0-a43e-71d8-9730-1744e6dae61c-9.jpeg",
    title: "Cosy Sitting Area",
  },
  {
    id: BigInt(10),
    imagePath:
      "/assets/uploads/whatsapp_image_2026-03-26_at_11.31.20_am_3-019d28c0-a429-71c8-9bf8-d5a6a462744a-10.jpeg",
    title: "Pooja Room & Mandir",
  },
  {
    id: BigInt(11),
    imagePath:
      "/assets/uploads/whatsapp_image_2026-03-26_at_11.34.21_am-019d28c0-a483-77da-b55f-0a911fff9b36-11.jpeg",
    title: "Dining Area & Crockery Unit",
  },
  {
    id: BigInt(12),
    imagePath:
      "/assets/uploads/whatsapp_image_2026-03-26_at_11.31.21_am-019d28c0-a51f-7735-984f-b2232ea687c3-12.jpeg",
    title: "Stylish Home Office",
  },
  {
    id: BigInt(13),
    imagePath:
      "/assets/uploads/whatsapp_image_2026-03-26_at_11.34.22_am_2-019d28c0-a509-7479-9bbb-159b84604ead-13.jpeg",
    title: "Children's Bedroom",
  },
  {
    id: BigInt(14),
    imagePath:
      "/assets/uploads/whatsapp_image_2026-03-26_at_11.31.20_am-019d28c0-a546-72dc-94b0-bbaa99189d91-14.jpeg",
    title: "Minimalist Lounge",
  },
];

const SERVICES = [
  {
    icon: Sofa,
    title: "Residential Design",
    description:
      "Bespoke interiors tailored to how you live — from intimate rooms to entire homes designed with intention.",
  },
  {
    icon: Building2,
    title: "Commercial Spaces",
    description:
      "Workplaces, hospitality venues, and retail environments that reflect your brand and elevate every visit.",
  },
  {
    icon: Armchair,
    title: "Custom Furniture",
    description:
      "Handcrafted pieces designed exclusively for your space, built to last a lifetime and tell your story.",
  },
  {
    icon: MessageSquare,
    title: "Design Consultation",
    description:
      "Expert guidance on layout, palette, and styling — helping you realise your vision with clarity and confidence.",
  },
];

const FOOTER_LINKS = ["About", "Careers", "Press", "FAQs"];

function formatTimestamp(ts: bigint): string {
  const ms = Number(ts / BigInt(1_000_000));
  return new Date(ms).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [editingProject, setEditingProject] = useState<{
    id: bigint;
    title: string;
  } | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [inquiriesOpen, setInquiriesOpen] = useState(false);

  const submitInquiry = useSubmitInquiry();
  const { login, clear, identity, isLoggingIn } = useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();
  const { data: portfolioData, isLoading: portfolioLoading } =
    usePortfolioProjects();
  const addDefaultProjects = useAddDefaultProjects();
  const updateTitle = useUpdateProjectTitle();
  const { data: inquiries } = useGetAllInquiries();

  const isAdminMode = !!(isAdmin && identity);

  useEffect(() => {
    if (!portfolioLoading && portfolioData && portfolioData.length === 0) {
      addDefaultProjects.mutate();
    }
  }, [portfolioData, portfolioLoading, addDefaultProjects]);

  const projects =
    portfolioData && portfolioData.length > 0
      ? portfolioData
      : FALLBACK_PROJECTS;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    try {
      await submitInquiry.mutateAsync(form);
      toast.success("Your inquiry has been sent. We'll be in touch soon.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const handleEditOpen = (project: { id: bigint; title: string }) => {
    setEditingProject(project);
    setEditTitle(project.title);
  };

  const handleEditSave = async () => {
    if (!editingProject || !editTitle.trim()) return;
    try {
      await updateTitle.mutateAsync({
        projectId: editingProject.id,
        newTitle: editTitle.trim(),
      });
      toast.success("Project title updated.");
      setEditingProject(null);
    } catch {
      toast.error("Failed to update title.");
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <Toaster position="top-right" />

      {/* HEADER */}
      <header className="fixed top-0 inset-x-0 z-50 bg-charcoal">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
          <a
            href="#hero"
            className="font-serif text-charcoal-fg text-xl font-bold tracking-[0.25em] uppercase"
            data-ocid="nav.link"
          >
            SPACEBAR
          </a>
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-charcoal-fg/70 hover:text-charcoal-fg text-[11px] font-light tracking-[0.2em] uppercase transition-colors"
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="hidden md:block">
            <a href="#contact">
              <Button
                data-ocid="nav.primary_button"
                className="bg-espresso text-charcoal-fg hover:bg-espresso/80 text-[11px] tracking-[0.2em] uppercase font-light px-6 h-9 rounded-none"
              >
                INQUIRE
              </Button>
            </a>
          </div>
          <button
            type="button"
            className="md:hidden text-charcoal-fg"
            onClick={() => setMobileOpen((v) => !v)}
            data-ocid="nav.toggle"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden bg-charcoal border-t border-white/10 overflow-hidden"
            >
              <div className="flex flex-col px-6 py-4 gap-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-charcoal-fg/70 hover:text-charcoal-fg text-[11px] font-light tracking-[0.2em] uppercase transition-colors"
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </a>
                ))}
                <Button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-espresso text-charcoal-fg hover:bg-espresso/80 text-[11px] tracking-[0.2em] uppercase font-light w-full h-9 rounded-none"
                >
                  INQUIRE
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ADMIN BAR */}
      <AnimatePresence>
        {isAdminMode && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 inset-x-0 z-40 bg-espresso/95 backdrop-blur-sm border-b border-white/10"
            data-ocid="admin.panel"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-12 h-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Settings size={13} className="text-charcoal-fg/70" />
                <span className="text-charcoal-fg/80 text-[10px] tracking-[0.2em] uppercase font-light">
                  Admin Mode
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  onClick={() => setInquiriesOpen(true)}
                  data-ocid="admin.open_modal_button"
                  className="bg-white/10 hover:bg-white/20 text-charcoal-fg text-[10px] tracking-[0.15em] uppercase font-light h-6 px-3 rounded-none"
                >
                  View Inquiries
                </Button>
                <Button
                  type="button"
                  onClick={clear}
                  data-ocid="admin.secondary_button"
                  className="bg-transparent hover:bg-white/10 text-charcoal-fg/70 hover:text-charcoal-fg text-[10px] tracking-[0.15em] uppercase font-light h-6 px-3 rounded-none border border-white/20"
                >
                  Logout
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center"
        style={{ paddingTop: isAdminMode ? "6.5rem" : undefined }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-interior.dim_1600x900.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-black/45" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative z-10 text-center px-6 max-w-3xl"
        >
          <h1 className="font-serif text-charcoal-fg text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-[0.12em] leading-tight mb-6">
            Elevated Interiors.
            <br />
            Crafted Spaces.
          </h1>
          <p className="text-charcoal-fg/80 text-sm md:text-base font-light tracking-[0.15em] uppercase mb-10">
            We design curated homes and inspiring environments.
          </p>
          <a href="#portfolio">
            <Button
              data-ocid="hero.primary_button"
              className="bg-beige-cta text-foreground hover:bg-beige-cta/80 text-[11px] tracking-[0.25em] uppercase font-medium px-10 h-12 rounded-none"
            >
              EXPLORE PROJECTS
            </Button>
          </a>
        </motion.div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio">
        <div className="bg-charcoal py-10 px-6 text-center">
          <p className="text-charcoal-fg/50 text-[10px] tracking-[0.3em] uppercase mb-2">
            Our Work
          </p>
          <h2 className="font-serif text-charcoal-fg text-3xl md:text-4xl font-bold uppercase tracking-[0.15em]">
            Featured Projects
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.div
              key={String(project.id)}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="relative aspect-[4/3] overflow-hidden group"
              data-ocid={`portfolio.item.${i + 1}`}
            >
              <img
                src={project.imagePath}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-6 font-serif text-charcoal-fg italic text-lg font-medium">
                {project.title}
              </p>
              {isAdminMode && (
                <button
                  type="button"
                  onClick={() =>
                    handleEditOpen({ id: project.id, title: project.title })
                  }
                  data-ocid={`portfolio.edit_button.${i + 1}`}
                  className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-black/60 hover:bg-espresso text-white rounded-none opacity-0 group-hover:opacity-100 transition-all duration-200"
                  title="Edit project title"
                >
                  <Pencil size={13} />
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-background py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-muted-foreground text-[10px] tracking-[0.3em] uppercase mb-2">
              What We Offer
            </p>
            <h2 className="font-serif text-foreground text-3xl md:text-4xl font-bold uppercase tracking-[0.12em]">
              Our Services
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {SERVICES.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center gap-4"
                data-ocid={`services.item.${i + 1}`}
              >
                <div className="w-12 h-12 flex items-center justify-center border border-border">
                  <svc.icon
                    size={22}
                    className="text-espresso"
                    strokeWidth={1.25}
                  />
                </div>
                <h3 className="font-serif text-foreground text-lg font-semibold tracking-[0.06em] uppercase">
                  {svc.title}
                </h3>
                <p className="text-muted-foreground text-sm font-light leading-relaxed">
                  {svc.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section id="philosophy" className="bg-charcoal">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-center px-8 md:px-16 py-20"
          >
            <p className="text-charcoal-fg/50 text-[10px] tracking-[0.3em] uppercase mb-4">
              Our Ethos
            </p>
            <h2 className="font-serif text-charcoal-fg text-3xl md:text-4xl font-bold uppercase tracking-[0.1em] leading-snug mb-8">
              The Spacebar Philosophy
            </h2>
            <p className="text-charcoal-fg/75 text-sm font-light leading-7 mb-5">
              We believe that great design is never accidental. Every element —
              the arc of a chair leg, the way morning light falls across a floor
              — is considered with care. Our process begins with listening,
              because no two clients, no two spaces, and no two lives are alike.
            </p>
            <p className="text-charcoal-fg/75 text-sm font-light leading-7">
              We translate your values, tastes, and aspirations into
              environments that feel inevitable — as though they could never
              have been any other way. This is the Spacebar standard: where
              beauty and function are never in competition, only in dialogue.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative min-h-[420px] lg:min-h-0"
          >
            <img
              src="/assets/generated/philosophy-interior.dim_800x600.jpg"
              alt="Philosophy interior"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-card py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-muted-foreground text-[10px] tracking-[0.3em] uppercase mb-4">
              Get In Touch
            </p>
            <h2 className="font-serif text-foreground text-3xl md:text-4xl font-bold uppercase tracking-[0.1em] leading-snug mb-6">
              Let's Collaborate
            </h2>
            <p className="text-muted-foreground text-sm font-light leading-7 max-w-sm mb-8">
              Ready to transform your space? We'd love to hear about your
              project. Reach out and let's begin the conversation.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:spacebar0988@gmail.com"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail size={14} /> spacebar0988@gmail.com
              </a>
              <a
                href="tel:+919035390698"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone size={14} /> 9035390698
              </a>
              <a
                href="tel:+919901237280"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone size={14} /> 9901237280
              </a>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={14} /> Bangalore, India
              </span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-background border border-border p-8"
            data-ocid="contact.panel"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2"
                  >
                    Name
                  </label>
                  <Input
                    id="contact-name"
                    data-ocid="contact.input"
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="Jane Smith"
                    className="rounded-none border-border bg-background text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2"
                  >
                    Email
                  </label>
                  <Input
                    id="contact-email"
                    data-ocid="contact.input"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    placeholder="jane@example.com"
                    className="rounded-none border-border bg-background text-sm"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2"
                >
                  Message
                </label>
                <Textarea
                  id="contact-message"
                  data-ocid="contact.textarea"
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  placeholder="Tell us about your project..."
                  rows={5}
                  className="rounded-none border-border bg-background text-sm resize-none"
                />
              </div>
              {submitInquiry.isSuccess && (
                <p
                  data-ocid="contact.success_state"
                  className="text-green-700 text-xs tracking-wide"
                >
                  ✓ Your message was sent successfully.
                </p>
              )}
              {submitInquiry.isError && (
                <p
                  data-ocid="contact.error_state"
                  className="text-destructive text-xs tracking-wide"
                >
                  Something went wrong. Please try again.
                </p>
              )}
              <Button
                type="submit"
                data-ocid="contact.submit_button"
                disabled={submitInquiry.isPending}
                className="bg-espresso text-charcoal-fg hover:bg-espresso/80 text-[11px] tracking-[0.25em] uppercase font-light h-11 rounded-none"
              >
                {submitInquiry.isPending ? "Sending..." : "SEND INQUIRY"}
              </Button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            <div>
              <p className="font-serif text-foreground text-xl font-bold tracking-[0.25em] uppercase mb-3">
                SPACEBAR
              </p>
              <p className="text-muted-foreground text-xs font-light leading-6 max-w-xs">
                Curated interiors for discerning clients. Every space, an
                expression of the people within.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2">
                Company
              </p>
              {FOOTER_LINKS.map((link) => (
                <button
                  key={link}
                  type="button"
                  className="text-xs text-foreground/60 hover:text-foreground transition-colors text-left"
                  data-ocid="nav.link"
                >
                  {link}
                </button>
              ))}
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-3">
                Contact
              </p>
              <div className="flex flex-col gap-2 mb-5">
                <a
                  href="mailto:spacebar0988@gmail.com"
                  className="flex items-center gap-2 text-xs text-foreground/60 hover:text-foreground transition-colors"
                >
                  <Mail size={13} /> spacebar0988@gmail.com
                </a>
                <a
                  href="tel:+919035390698"
                  className="flex items-center gap-2 text-xs text-foreground/60 hover:text-foreground transition-colors"
                >
                  <Phone size={13} /> 9035390698
                </a>
                <a
                  href="tel:+919901237280"
                  className="flex items-center gap-2 text-xs text-foreground/60 hover:text-foreground transition-colors"
                >
                  <Phone size={13} /> 9901237280
                </a>
                <span className="flex items-center gap-2 text-xs text-foreground/60">
                  <MapPin size={13} /> Bangalore, India
                </span>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/50 hover:text-foreground transition-colors"
                  data-ocid="nav.link"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/50 hover:text-foreground transition-colors"
                  data-ocid="nav.link"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/50 hover:text-foreground transition-colors"
                  data-ocid="nav.link"
                >
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} SPACEBAR. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <p className="text-xs text-muted-foreground">
                Built with love using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-foreground transition-colors"
                >
                  caffeine.ai
                </a>
              </p>
              {!identity ? (
                <button
                  type="button"
                  onClick={login}
                  disabled={isLoggingIn}
                  data-ocid="admin.primary_button"
                  className="text-[10px] text-muted-foreground/40 hover:text-muted-foreground transition-colors"
                >
                  {isLoggingIn ? "..." : "Admin"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={clear}
                  data-ocid="admin.secondary_button"
                  className="text-[10px] text-muted-foreground/40 hover:text-muted-foreground transition-colors"
                >
                  Sign out
                </button>
              )}
            </div>
          </div>
        </div>
      </footer>

      {/* EDIT TITLE DIALOG */}
      <Dialog
        open={!!editingProject}
        onOpenChange={(open) => {
          if (!open) setEditingProject(null);
        }}
      >
        <DialogContent
          className="rounded-none max-w-sm"
          data-ocid="admin.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-serif text-foreground tracking-[0.08em] uppercase text-base">
              Edit Project Title
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 pt-2">
            <Input
              data-ocid="admin.input"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleEditSave();
              }}
              className="rounded-none border-border text-sm"
              placeholder="Project title"
            />
            <div className="flex gap-2 justify-end">
              <Button
                type="button"
                onClick={() => setEditingProject(null)}
                data-ocid="admin.cancel_button"
                className="rounded-none h-9 px-4 text-[11px] tracking-[0.15em] uppercase font-light bg-transparent border border-border text-foreground hover:bg-muted"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleEditSave}
                disabled={updateTitle.isPending}
                data-ocid="admin.save_button"
                className="rounded-none h-9 px-5 text-[11px] tracking-[0.15em] uppercase font-light bg-espresso text-charcoal-fg hover:bg-espresso/80"
              >
                {updateTitle.isPending ? "Saving..." : "Save"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* INQUIRIES SHEET */}
      <Sheet open={inquiriesOpen} onOpenChange={setInquiriesOpen}>
        <SheetContent
          className="w-full sm:max-w-2xl p-0 rounded-none"
          side="right"
          data-ocid="admin.sheet"
        >
          <SheetHeader className="px-8 py-6 border-b border-border">
            <SheetTitle className="font-serif text-foreground tracking-[0.1em] uppercase text-base">
              Submitted Inquiries
            </SheetTitle>
          </SheetHeader>
          <div className="overflow-auto h-[calc(100vh-5rem)]">
            {!inquiries || inquiries.length === 0 ? (
              <div
                className="flex items-center justify-center h-40"
                data-ocid="admin.empty_state"
              >
                <p className="text-muted-foreground text-sm">
                  No inquiries yet.
                </p>
              </div>
            ) : (
              <Table data-ocid="admin.table">
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-[10px] tracking-[0.15em] uppercase">
                      Name
                    </TableHead>
                    <TableHead className="text-[10px] tracking-[0.15em] uppercase">
                      Email
                    </TableHead>
                    <TableHead className="text-[10px] tracking-[0.15em] uppercase">
                      Message
                    </TableHead>
                    <TableHead className="text-[10px] tracking-[0.15em] uppercase">
                      Date
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inquiries.map((inq, i) => (
                    <TableRow
                      key={inq.email + String(i)}
                      data-ocid={`admin.row.${i + 1}`}
                    >
                      <TableCell className="text-sm font-medium align-top">
                        {inq.name}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground align-top">
                        {inq.email}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground align-top max-w-[200px]">
                        <p className="line-clamp-3">{inq.message}</p>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground align-top whitespace-nowrap">
                        {formatTimestamp(inq.timestamp)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
