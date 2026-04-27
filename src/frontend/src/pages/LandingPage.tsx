import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  CheckCircle,
  FolderOpen,
  FolderTree,
  Shield,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

// ─── Feature data (exactly 4 as required) ─────────────────────────────────────

const features = [
  {
    icon: FolderTree,
    title: "Nested Folders",
    desc: "Create unlimited nested folder hierarchies — just like a real file system. Projects → Marketing → Campaigns → Assets.",
    color: "from-blue-500/20 to-blue-600/10",
    iconColor: "text-blue-600 dark:text-blue-400",
    iconBg: "bg-blue-50 dark:bg-blue-950/40",
  },
  {
    icon: Shield,
    title: "Secure Uploads",
    desc: "Your files are private by default. End-to-end ownership ensures only you can access your storage space.",
    color: "from-teal-500/20 to-teal-600/10",
    iconColor: "text-teal-600 dark:text-teal-400",
    iconBg: "bg-teal-50 dark:bg-teal-950/40",
  },
  {
    icon: BarChart3,
    title: "Smart Storage Tracking",
    desc: "Real-time recursive folder size calculation. Instantly know exactly how much space each folder tree consumes.",
    color: "from-violet-500/20 to-violet-600/10",
    iconColor: "text-violet-600 dark:text-violet-400",
    iconBg: "bg-violet-50 dark:bg-violet-950/40",
  },
  {
    icon: Zap,
    title: "Fast Dashboard",
    desc: "Instant file browsing with grid and list views, drag-and-drop uploads, and a responsive Google Drive-style UI.",
    color: "from-amber-500/20 to-amber-600/10",
    iconColor: "text-amber-600 dark:text-amber-400",
    iconBg: "bg-amber-50 dark:bg-amber-950/40",
  },
];

const bullets = [
  "Unlimited folder nesting",
  "Private by default",
  "Drag & drop uploads",
  "Recursive size tracking",
];

// ─── App UI Mockup (inline SVG illustration) ──────────────────────────────────

function AppMockup() {
  return (
    <div className="relative w-full max-w-lg mx-auto lg:mx-0 lg:ml-auto">
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-2xl bg-white/10 blur-xl scale-95 pointer-events-none" />
      {/* Browser chrome wrapper */}
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-2xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.35)] border border-white/20"
      >
        {/* Browser bar */}
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-3 border-b border-white/10">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
            <div className="w-3 h-3 rounded-full bg-green-400/70" />
          </div>
          <div className="flex-1 ml-2 h-5 bg-white/10 rounded-full" />
        </div>
        {/* App screenshot */}
        <img
          src="/assets/generated/drivenest-hero-mockup-transparent.dim_800x520.png"
          alt="DriveNest app interface showing folder management dashboard"
          className="w-full block"
          loading="eager"
        />
      </motion.div>

      {/* Floating stat pill — folders */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        className="absolute -left-6 top-1/3 bg-white dark:bg-card rounded-xl shadow-elevated px-4 py-3 flex items-center gap-3 border border-border"
      >
        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
          <FolderOpen className="w-4 h-4 text-primary" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Total Folders</p>
          <p className="text-sm font-semibold text-foreground">48 folders</p>
        </div>
      </motion.div>

      {/* Floating stat pill — storage */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.75, duration: 0.4 }}
        className="absolute -right-6 bottom-1/4 bg-white dark:bg-card rounded-xl shadow-elevated px-4 py-3 flex items-center gap-3 border border-border"
      >
        <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
          <BarChart3 className="w-4 h-4 text-accent" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Used Storage</p>
          <p className="text-sm font-semibold text-foreground">
            82 GB / 100 GB
          </p>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function LandingPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useInternetIdentity();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* ── Nav ─────────────────────────────────────────────────────────────── */}
      <header
        data-ocid="landing.header"
        className="sticky top-0 z-30 border-b border-white/10 bg-[oklch(0.35_0.20_255)]/95 backdrop-blur-md shadow-sm"
      >
        <div className="container flex items-center justify-between h-16 max-w-6xl mx-auto px-4 sm:px-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <FolderOpen className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-white tracking-tight">
              DriveNest
            </span>
          </div>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-white/70">
            <a
              href="#features"
              className="hover:text-white transition-colors duration-200"
            >
              Features
            </a>
            <a
              href="#cta"
              className="hover:text-white transition-colors duration-200"
            >
              Get Started
            </a>
          </nav>

          {/* CTA buttons */}
          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <Button
                data-ocid="landing.go_to_dashboard_button"
                onClick={() => navigate({ to: "/dashboard" })}
                className="bg-white text-primary hover:bg-white/90 font-semibold shadow-sm"
              >
                Go to Dashboard <ArrowRight className="ml-1 w-4 h-4" />
              </Button>
            ) : (
              <>
                <Button
                  data-ocid="landing.login_button"
                  variant="ghost"
                  onClick={() => navigate({ to: "/login" })}
                  className="text-white/90 hover:text-white hover:bg-white/10"
                >
                  Login
                </Button>
                <Button
                  data-ocid="landing.get_started_button"
                  onClick={() => navigate({ to: "/login" })}
                  className="bg-white text-primary hover:bg-white/90 font-semibold shadow-sm"
                >
                  Get Started
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ── Hero ────────────────────────────────────────────────────────────── */}
      <section
        data-ocid="landing.hero_section"
        className="relative overflow-hidden bg-gradient-to-br from-[oklch(0.32_0.22_255)] via-[oklch(0.42_0.20_255)] to-[oklch(0.55_0.18_200)] py-20 lg:py-28"
      >
        {/* Background decorations */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute top-1/2 -left-32 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-16 right-1/3 w-64 h-64 rounded-full bg-white/5 blur-2xl" />
          {/* Grid texture */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="container relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-16">
            {/* Left — copy */}
            <motion.div
              className="flex-1 text-center lg:text-left"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <Badge className="mb-5 inline-flex bg-white/15 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm">
                ✦ Smart File Management
              </Badge>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.4rem] text-white tracking-tight leading-[1.12] mb-6">
                Your Personal Cloud{" "}
                <span className="text-teal-300">Storage</span> Workspace
              </h1>

              <p className="text-lg text-white/75 mb-10 leading-relaxed max-w-md mx-auto lg:mx-0">
                Organize files with unlimited nested folders, upload images
                securely, and track storage in a beautiful Drive-inspired
                interface.
              </p>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-10">
                <Button
                  data-ocid="hero.get_started_button"
                  size="lg"
                  onClick={() => navigate({ to: "/login" })}
                  className="bg-white text-primary hover:bg-white/90 font-semibold shadow-elevated gap-2 text-base"
                >
                  Get Started Free <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  data-ocid="hero.login_button"
                  size="lg"
                  variant="outline"
                  onClick={() => navigate({ to: "/login" })}
                  className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 backdrop-blur-sm text-base"
                >
                  Login to Drive
                </Button>
              </div>

              {/* Bullet trust signals */}
              <ul className="flex flex-wrap gap-x-5 gap-y-2 justify-center lg:justify-start">
                {bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-1.5 text-sm text-white/65"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Right — app mockup */}
            <div className="flex-1 w-full lg:max-w-[520px]">
              <AppMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ────────────────────────────────────────────────────────── */}
      <section
        id="features"
        data-ocid="landing.features_section"
        className="bg-muted/30 py-24 border-t border-border"
      >
        <div className="container max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              Core Features
            </Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground tracking-tight mb-3">
              Everything you need
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto text-base">
              A complete cloud storage solution built for modern productivity
              and professional file management.
            </p>
          </motion.div>

          {/* 2x2 grid on desktop, 1 col on mobile */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                data-ocid={`feature.card.${i + 1}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="bg-card border border-border rounded-2xl p-7 shadow-soft hover:shadow-elevated transition-smooth group relative overflow-hidden"
              >
                {/* Subtle gradient top-right accent */}
                <div
                  className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full bg-gradient-to-bl ${f.color} pointer-events-none opacity-60`}
                />
                <div
                  className={`w-11 h-11 rounded-xl ${f.iconBg} flex items-center justify-center mb-5 transition-smooth group-hover:scale-110`}
                >
                  <f.icon className={`w-5 h-5 ${f.iconColor}`} />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA banner ──────────────────────────────────────────────────────── */}
      <section
        id="cta"
        data-ocid="landing.cta_section"
        className="bg-gradient-to-r from-[oklch(0.35_0.22_255)] to-[oklch(0.52_0.18_200)] py-20 border-t border-border overflow-hidden relative"
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 right-0 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
        </div>
        <div className="container max-w-2xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4 tracking-tight">
              Ready to get organized?
            </h2>
            <p className="text-white/70 mb-8 text-base">
              Sign in with Internet Identity — no password required. Your data
              stays yours, always.
            </p>
            <Button
              data-ocid="cta.get_started_button"
              size="lg"
              onClick={() => navigate({ to: "/login" })}
              className="bg-white text-primary hover:bg-white/90 font-semibold gap-2 shadow-elevated text-base"
            >
              Start for Free <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────────────── */}
      <footer
        data-ocid="landing.footer"
        className="bg-card border-t border-border py-6"
      >
        <div className="container max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded gradient-primary flex items-center justify-center">
              <FolderOpen className="w-3 h-3 text-white" />
            </div>
            <span className="font-display font-semibold text-sm text-foreground">
              DriveNest
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} DriveNest. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
