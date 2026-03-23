import { useParams, Navigate, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import {
  Network, ShieldCheck, KeyRound, Bug, Globe, Server,
  FileCode, Lock, ChevronLeft, Play, FileText, CheckCircle2,
} from "lucide-react";

const courseData: Record<string, {
  icon: React.ElementType;
  title: string;
  desc: string;
  level: string;
  hours: number;
  lessons: { title: string; duration: string }[];
}> = {
  "network-security": {
    icon: Network,
    title: "Network Security",
    desc: "TCP/IP, firewalls, IDS/IPS, packet analysis, and network defense strategies.",
    level: "Beginner",
    hours: 12,
    lessons: [
      { title: "Introduction to Network Security", duration: "35 min" },
      { title: "The OSI Model & TCP/IP Stack", duration: "45 min" },
      { title: "Firewalls: Types & Configuration", duration: "50 min" },
      { title: "Intrusion Detection Systems (IDS)", duration: "40 min" },
      { title: "Intrusion Prevention Systems (IPS)", duration: "40 min" },
      { title: "Packet Analysis with Wireshark", duration: "55 min" },
      { title: "Network Scanning Techniques", duration: "35 min" },
      { title: "VPNs & Secure Tunnelling", duration: "30 min" },
      { title: "DNS Security & Attacks", duration: "40 min" },
      { title: "Wireless Network Security", duration: "45 min" },
    ],
  },
  "ethical-hacking": {
    icon: ShieldCheck,
    title: "Ethical Hacking",
    desc: "Reconnaissance, scanning, exploitation, post-exploitation, and reporting.",
    level: "Intermediate",
    hours: 20,
    lessons: [
      { title: "Introduction to Ethical Hacking", duration: "30 min" },
      { title: "Passive Reconnaissance", duration: "45 min" },
      { title: "Active Reconnaissance & Scanning", duration: "50 min" },
      { title: "Enumeration Techniques", duration: "55 min" },
      { title: "Vulnerability Assessment", duration: "40 min" },
      { title: "System Hacking & Exploitation", duration: "60 min" },
      { title: "Post-Exploitation Techniques", duration: "50 min" },
      { title: "Social Engineering Attacks", duration: "35 min" },
      { title: "Web Application Hacking", duration: "55 min" },
      { title: "Report Writing & Documentation", duration: "30 min" },
    ],
  },
  "cryptography": {
    icon: KeyRound,
    title: "Cryptography",
    desc: "Symmetric & asymmetric encryption, hashing, PKI, and protocol analysis.",
    level: "Intermediate",
    hours: 10,
    lessons: [
      { title: "History & Foundations of Cryptography", duration: "30 min" },
      { title: "Symmetric Encryption (AES, DES)", duration: "45 min" },
      { title: "Asymmetric Encryption (RSA, ECC)", duration: "50 min" },
      { title: "Hash Functions & Integrity", duration: "35 min" },
      { title: "Digital Signatures", duration: "40 min" },
      { title: "Public Key Infrastructure (PKI)", duration: "45 min" },
      { title: "TLS/SSL Protocol Deep Dive", duration: "50 min" },
      { title: "Cryptographic Attacks", duration: "40 min" },
    ],
  },
  "malware-analysis": {
    icon: Bug,
    title: "Malware Analysis",
    desc: "Static & dynamic analysis, reverse engineering, sandboxing, and threat hunting.",
    level: "Advanced",
    hours: 14,
    lessons: [
      { title: "Malware Classification & Taxonomy", duration: "35 min" },
      { title: "Setting Up an Analysis Lab", duration: "50 min" },
      { title: "Static Analysis Fundamentals", duration: "55 min" },
      { title: "Dynamic Analysis & Sandboxing", duration: "60 min" },
      { title: "Reverse Engineering with IDA/Ghidra", duration: "65 min" },
      { title: "Behavioural Analysis Techniques", duration: "45 min" },
      { title: "Threat Hunting & IOC Extraction", duration: "50 min" },
      { title: "Writing YARA Rules", duration: "40 min" },
    ],
  },
  "web-application-security": {
    icon: Globe,
    title: "Web Application Security",
    desc: "OWASP Top 10, XSS, SQL injection, CSRF, and secure coding practices.",
    level: "Intermediate",
    hours: 16,
    lessons: [
      { title: "OWASP Top 10 Overview", duration: "40 min" },
      { title: "SQL Injection Attacks & Prevention", duration: "55 min" },
      { title: "Cross-Site Scripting (XSS)", duration: "50 min" },
      { title: "Cross-Site Request Forgery (CSRF)", duration: "40 min" },
      { title: "Authentication & Session Flaws", duration: "45 min" },
      { title: "Server-Side Request Forgery (SSRF)", duration: "40 min" },
      { title: "Insecure Deserialization", duration: "35 min" },
      { title: "Security Headers & CSP", duration: "30 min" },
      { title: "Secure Coding Best Practices", duration: "45 min" },
      { title: "API Security Testing", duration: "50 min" },
    ],
  },
  "cloud-security": {
    icon: Server,
    title: "Cloud Security",
    desc: "AWS/Azure/GCP security, IAM, container security, and cloud-native threats.",
    level: "Advanced",
    hours: 11,
    lessons: [
      { title: "Cloud Computing Security Fundamentals", duration: "35 min" },
      { title: "AWS Security Essentials", duration: "50 min" },
      { title: "Azure Security Essentials", duration: "50 min" },
      { title: "IAM Policies & Least Privilege", duration: "40 min" },
      { title: "Container & Kubernetes Security", duration: "55 min" },
      { title: "Serverless Security Concerns", duration: "35 min" },
      { title: "Cloud-Native Threat Detection", duration: "45 min" },
    ],
  },
  "digital-forensics": {
    icon: FileCode,
    title: "Digital Forensics",
    desc: "Evidence collection, disk imaging, memory forensics, and chain of custody.",
    level: "Intermediate",
    hours: 9,
    lessons: [
      { title: "Forensics Methodology & Legal Considerations", duration: "35 min" },
      { title: "Evidence Acquisition & Chain of Custody", duration: "40 min" },
      { title: "Disk Imaging & File System Analysis", duration: "50 min" },
      { title: "Memory Forensics with Volatility", duration: "55 min" },
      { title: "Log Analysis & Timeline Reconstruction", duration: "45 min" },
      { title: "Network Forensics", duration: "40 min" },
    ],
  },
  "security-operations": {
    icon: Lock,
    title: "Security Operations",
    desc: "SIEM, log analysis, incident response, SOC workflows, and threat intelligence.",
    level: "Beginner",
    hours: 13,
    lessons: [
      { title: "SOC Fundamentals & Roles", duration: "30 min" },
      { title: "SIEM Concepts & Architecture", duration: "45 min" },
      { title: "Log Collection & Normalisation", duration: "40 min" },
      { title: "Alert Triage & Investigation", duration: "50 min" },
      { title: "Incident Response Framework", duration: "55 min" },
      { title: "Threat Intelligence Feeds", duration: "35 min" },
      { title: "Playbook Development", duration: "40 min" },
      { title: "Metrics & Reporting for SOC", duration: "30 min" },
    ],
  },
};

const levelColor: Record<string, string> = {
  Beginner: "text-primary",
  Intermediate: "text-accent",
  Advanced: "text-destructive",
};

export default function CourseDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { user, loading } = useAuth();

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;

  const course = slug ? courseData[slug] : undefined;
  if (!course) return <Navigate to="/courses" replace />;

  const Icon = course.icon;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-20">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ChevronLeft className="h-4 w-4" />
              All Courses
            </Link>
          </ScrollReveal>

          <ScrollReveal delay={60}>
            <div className="flex items-start gap-4 mb-8">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-1">
                  {course.title}
                </h1>
                <p className="text-muted-foreground text-sm">{course.desc}</p>
                <div className="flex items-center gap-3 mt-2 text-xs">
                  <span className={`font-mono ${levelColor[course.level]}`}>{course.level}</span>
                  <span className="text-muted-foreground">{course.lessons.length} lessons</span>
                  <span className="text-muted-foreground">{course.hours}h total</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="space-y-2">
            {course.lessons.map((lesson, i) => (
              <ScrollReveal key={lesson.title} delay={100 + i * 50}>
                <div className="group flex items-center gap-4 rounded-lg border border-border/60 bg-card p-4 transition-all hover:border-primary/30 hover:shadow-[0_0_16px_hsl(142_72%_46%/0.05)]">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-secondary text-xs font-mono text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{lesson.title}</p>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">{lesson.duration}</span>
                  <Play className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
