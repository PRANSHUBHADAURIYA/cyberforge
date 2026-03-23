import { Link, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import {
  Network, ShieldCheck, KeyRound, Bug, Globe, Server,
  FileCode, Lock, ChevronRight, Clock, BarChart3
} from "lucide-react";

const courses = [
  {
    icon: Network,
    title: "Network Security",
    slug: "network-security",
    desc: "TCP/IP, firewalls, IDS/IPS, packet analysis, and network defense strategies.",
    lessons: 18,
    hours: 12,
    level: "Beginner",
  },
  {
    icon: ShieldCheck,
    title: "Ethical Hacking",
    slug: "ethical-hacking",
    desc: "Reconnaissance, scanning, exploitation, post-exploitation, and reporting.",
    lessons: 24,
    hours: 20,
    level: "Intermediate",
  },
  {
    icon: KeyRound,
    title: "Cryptography",
    slug: "cryptography",
    desc: "Symmetric & asymmetric encryption, hashing, PKI, and protocol analysis.",
    lessons: 14,
    hours: 10,
    level: "Intermediate",
  },
  {
    icon: Bug,
    title: "Malware Analysis",
    slug: "malware-analysis",
    desc: "Static & dynamic analysis, reverse engineering, sandboxing, and threat hunting.",
    lessons: 16,
    hours: 14,
    level: "Advanced",
  },
  {
    icon: Globe,
    title: "Web Application Security",
    slug: "web-application-security",
    desc: "OWASP Top 10, XSS, SQL injection, CSRF, and secure coding practices.",
    lessons: 20,
    hours: 16,
    level: "Intermediate",
  },
  {
    icon: Server,
    title: "Cloud Security",
    slug: "cloud-security",
    desc: "AWS/Azure/GCP security, IAM, container security, and cloud-native threats.",
    lessons: 15,
    hours: 11,
    level: "Advanced",
  },
  {
    icon: FileCode,
    title: "Digital Forensics",
    slug: "digital-forensics",
    desc: "Evidence collection, disk imaging, memory forensics, and chain of custody.",
    lessons: 12,
    hours: 9,
    level: "Intermediate",
  },
  {
    icon: Lock,
    title: "Security Operations",
    slug: "security-operations",
    desc: "SIEM, log analysis, incident response, SOC workflows, and threat intelligence.",
    lessons: 16,
    hours: 13,
    level: "Beginner",
  },
];

const levelColor: Record<string, string> = {
  Beginner: "text-primary",
  Intermediate: "text-accent",
  Advanced: "text-destructive",
};

export default function Courses() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCourseClick = (slug: string) => {
    if (user) {
      navigate(`/courses/${slug}`);
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-20">
        <div className="container">
          <ScrollReveal>
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-mono text-primary uppercase tracking-widest mb-3">Courses</p>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
                Structured learning paths
              </h1>
              <p className="text-muted-foreground">
                Theory-first modules with notes, diagrams, and video walkthroughs.
                Each course builds foundational knowledge before hands-on practice.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {courses.map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 70}>
                <button onClick={() => handleCourseClick(c.slug)} className="w-full text-left group rounded-lg border border-border/60 bg-card p-6 transition-all hover:border-primary/40 hover:shadow-[0_0_24px_hsl(142_72%_46%/0.06)] cursor-pointer active:scale-[0.98]">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10 border border-primary/20">
                      <c.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-base font-semibold">{c.title}</h3>
                        <span className={`text-xs font-mono ${levelColor[c.level]}`}>{c.level}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{c.desc}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <BarChart3 className="h-3 w-3" />
                          {c.lessons} lessons
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {c.hours}h
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={200}>
            <div className="mt-12 text-center">
              <p className="text-sm text-muted-foreground mb-4">More courses are being developed continuously</p>
              <Link to="/labs">
                <Button variant="outline" className="active:scale-[0.97] transition-transform">
                  Try the Labs
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </main>
      <Footer />
    </div>
  );
}
