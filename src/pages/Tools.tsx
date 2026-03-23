import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import {
  Wrench, ExternalLink, Download, Terminal, Search,
  Shield, Bug, Network, Key, FileText
} from "lucide-react";

const tools = [
  { icon: Search, name: "Nmap", desc: "Network discovery and security auditing scanner.", url: "https://nmap.org", category: "Scanning" },
  { icon: Bug, name: "Burp Suite", desc: "Web vulnerability scanner and proxy for testing web apps.", url: "https://portswigger.net/burp", category: "Web" },
  { icon: Terminal, name: "Metasploit", desc: "Penetration testing framework for exploit development.", url: "https://www.metasploit.com", category: "Exploitation" },
  { icon: Network, name: "Wireshark", desc: "Network protocol analyzer for packet-level inspection.", url: "https://www.wireshark.org", category: "Network" },
  { icon: Key, name: "John the Ripper", desc: "Password cracker supporting hundreds of hash types.", url: "https://www.openwall.com/john/", category: "Passwords" },
  { icon: Shield, name: "OWASP ZAP", desc: "Open-source web app security scanner by OWASP.", url: "https://www.zaproxy.org", category: "Web" },
];

const resources = [
  { icon: FileText, title: "OWASP Top 10 Cheat Sheet", desc: "Quick reference for the most critical web security risks." },
  { icon: FileText, title: "Linux Commands for Pentesters", desc: "Essential CLI commands for penetration testing workflows." },
  { icon: FileText, title: "Network Protocols Reference", desc: "TCP/IP stack, common ports, and protocol behaviors." },
  { icon: FileText, title: "Incident Response Playbook", desc: "Step-by-step guide for handling security incidents." },
];

export default function Tools() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-20">
        <div className="container">
          <ScrollReveal>
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-mono text-primary uppercase tracking-widest mb-3">Tools & Resources</p>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">Your cybersecurity toolkit</h1>
              <p className="text-muted-foreground">
                Industry-standard tools and curated reference materials to support your learning.
              </p>
            </div>
          </ScrollReveal>

          {/* Tools */}
          <ScrollReveal delay={60}>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Wrench className="h-4 w-4 text-primary" /> Essential Tools
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
            {tools.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 60}>
                <div className="rounded-lg border border-border/60 bg-card p-5 group hover:border-primary/40 transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 border border-primary/20">
                      <t.icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold">{t.name}</h3>
                      <span className="text-[10px] font-mono text-muted-foreground uppercase">{t.category}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{t.desc}</p>
                  <a href={t.url} target="_blank" rel="noopener noreferrer">
                    <Button variant="ghost" size="sm" className="h-7 text-xs text-primary px-2">
                      Visit <ExternalLink className="h-3 w-3 ml-1" />
                    </Button>
                  </a>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Resources */}
          <ScrollReveal>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Download className="h-4 w-4 text-accent" /> Reference Materials
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {resources.map((r, i) => (
              <ScrollReveal key={r.title} delay={i * 60}>
                <div className="flex items-center gap-4 rounded-lg border border-border/60 bg-card p-4 hover:border-primary/30 transition-all">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent/10 border border-accent/20">
                    <r.icon className="h-4 w-4 text-accent" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold">{r.title}</h3>
                    <p className="text-xs text-muted-foreground">{r.desc}</p>
                  </div>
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
