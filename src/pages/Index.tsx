import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  BookOpen,
  FlaskConical,
  BrainCircuit,
  ShieldAlert,
  Wrench,
  Users,
  Terminal,
  ChevronRight,
  Lock,
  Eye,
} from "lucide-react";

const features = [
  { icon: BookOpen, title: "Structured Courses", desc: "Network security, cryptography, ethical hacking — theory with depth.", to: "/courses" },
  { icon: FlaskConical, title: "Hands-on Labs", desc: "Practice exploits, analyze vulnerabilities in sandboxed environments.", to: "/labs" },
  { icon: BrainCircuit, title: "Quizzes & Tests", desc: "MCQs, timed assessments, instant scoring to measure your skills.", to: "/quizzes" },
  { icon: ShieldAlert, title: "Simulations", desc: "Detect phishing, analyze attacks, respond to incidents in real-time.", to: "/simulations" },
  { icon: Wrench, title: "Tools & Resources", desc: "Curated toolkits, cheat sheets, and downloadable materials.", to: "/tools" },
  { icon: Users, title: "Community", desc: "Discuss, collaborate, and solve challenges with fellow learners.", to: "/community" },
];

const stats = [
  { value: "24+", label: "Learning Modules" },
  { value: "150+", label: "Lab Challenges" },
  { value: "12k", label: "Active Learners" },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        {/* Grid bg */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: "linear-gradient(hsl(142 72% 46% / 0.5) 1px, transparent 1px), linear-gradient(90deg, hsl(142 72% 46% / 0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px"
        }} />

        <div className="container relative">
          <div className="max-w-3xl">
            <div
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-mono text-primary mb-6 opacity-0 animate-fade-up"
            >
              <Lock className="h-3 w-3" />
              <span>defense-oriented learning platform</span>
            </div>

            <h1
              className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.08] mb-6 opacity-0 animate-fade-up"
              style={{ animationDelay: "100ms" }}
            >
              Learn to{" "}
              <span className="text-primary">defend</span>
              <br />
              by understanding
              <br />
              how systems{" "}
              <span className="text-accent">break</span>
            </h1>

            <p
              className="text-lg text-muted-foreground max-w-xl mb-8 opacity-0 animate-fade-up"
              style={{ animationDelay: "200ms" }}
            >
              CyberForge combines structured theory, hands-on labs, and real-world
              simulations to build practical cybersecurity skills from zero to professional.
            </p>

            <div
              className="flex flex-wrap gap-3 opacity-0 animate-fade-up"
              style={{ animationDelay: "300ms" }}
            >
              <Link to="/courses">
                <Button size="lg" className="active:scale-[0.97] transition-transform shadow-[0_0_16px_hsl(142_72%_46%/0.2)]">
                  Start Learning
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
              <Link to="/labs">
                <Button variant="outline" size="lg" className="active:scale-[0.97] transition-transform">
                  <Terminal className="h-4 w-4 mr-1.5" />
                  Try a Lab
                </Button>
              </Link>
            </div>
          </div>

          {/* Terminal preview */}
          <div
            className="mt-16 max-w-2xl rounded-lg border border-border/80 bg-card overflow-hidden shadow-2xl shadow-primary/5 opacity-0 animate-fade-up"
            style={{ animationDelay: "450ms" }}
          >
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border/60 bg-secondary/50">
              <div className="flex gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                <div className="h-2.5 w-2.5 rounded-full bg-accent/60" />
                <div className="h-2.5 w-2.5 rounded-full bg-primary/60" />
              </div>
              <span className="text-xs font-mono text-muted-foreground ml-2">cyberforge@lab:~$</span>
            </div>
            <div className="p-4 font-mono text-sm leading-relaxed text-foreground/80">
              <p><span className="text-primary">$</span> nmap -sV 192.168.1.0/24</p>
              <p className="text-muted-foreground mt-1">Starting Nmap 7.94 scan...</p>
              <p className="text-muted-foreground">Discovered 3 hosts with open ports</p>
              <p className="mt-2"><span className="text-primary">$</span> analyze --vuln-scan target_host</p>
              <p className="text-accent mt-1">⚠ CVE-2024-3094 detected — severity: critical</p>
              <p className="text-primary mt-1">✓ Remediation guide loaded. Begin patching...</p>
              <p className="mt-2">
                <span className="text-primary">$</span>{" "}
                <span className="inline-block w-2 h-4 bg-primary/80 animate-terminal-blink" />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-border/40">
        <div className="container">
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-12 md:gap-20">
              {stats.map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold text-primary font-mono">{s.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 md:py-28">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-xs font-mono text-primary uppercase tracking-widest mb-3">What you get</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Everything to go from curious to capable</h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 80}>
                <Link
                  to={f.to}
                  className="group block rounded-lg border border-border/60 bg-card p-6 transition-all hover:border-primary/40 hover:shadow-[0_0_24px_hsl(142_72%_46%/0.08)] active:scale-[0.98]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 border border-primary/20 mb-4 transition-shadow group-hover:shadow-[0_0_12px_hsl(142_72%_46%/0.2)]">
                    <f.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-base font-semibold mb-1.5">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Awareness CTA */}
      <section className="py-20 md:py-28 bg-card/50 border-y border-border/40">
        <div className="container">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <Eye className="h-5 w-5 text-accent" />
                  <span className="text-xs font-mono text-accent uppercase tracking-widest">Stay aware</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
                  Cybersecurity isn't just for pros
                </h2>
                <p className="text-muted-foreground mb-6 max-w-md">
                  Our awareness section teaches everyday users to spot scams, browse safely,
                  and protect personal data — no technical background needed.
                </p>
                <Link to="/awareness">
                  <Button variant="outline" className="active:scale-[0.97] transition-transform">
                    Explore Awareness
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>
              </div>
              <div className="flex-shrink-0 w-full md:w-72 rounded-lg border border-border/60 bg-background p-5">
                <div className="space-y-3">
                  {["Phishing red flags", "Secure password habits", "Public Wi-Fi risks", "Social engineering"].map((t) => (
                    <div key={t} className="flex items-center gap-3 text-sm">
                      <div className="h-2 w-2 rounded-full bg-accent/70" />
                      <span className="text-foreground/80">{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="container">
          <ScrollReveal>
            <div className="text-center max-w-xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Ready to start your journey?
              </h2>
              <p className="text-muted-foreground mb-8">
                Create a free account and access beginner modules, labs, and community forums immediately.
              </p>
              <Link to="/login">
                <Button size="lg" className="active:scale-[0.97] transition-transform shadow-[0_0_16px_hsl(142_72%_46%/0.2)]">
                  Create Free Account
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
