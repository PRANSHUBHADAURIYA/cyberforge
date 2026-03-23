import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import {
  FlaskConical, Lock, Globe, Server, Terminal, Database,
  Wifi, FileSearch, ChevronRight, Signal, Clock, Flame
} from "lucide-react";

const difficulties = ["All", "Easy", "Medium", "Hard"] as const;

const labs = [
  { icon: Globe, title: "SQL Injection Playground", desc: "Exploit vulnerable login forms and extract database contents.", difficulty: "Easy", points: 50, time: "30 min", category: "Web" },
  { icon: Lock, title: "Password Hash Cracker", desc: "Use wordlists and rainbow tables to crack hashed passwords.", difficulty: "Easy", points: 75, time: "45 min", category: "Crypto" },
  { icon: Terminal, title: "Linux Privilege Escalation", desc: "Escalate from basic user to root using misconfigurations.", difficulty: "Medium", points: 150, time: "1h", category: "Systems" },
  { icon: Wifi, title: "Network Traffic Analysis", desc: "Analyze pcap files to identify malicious activity and data exfiltration.", difficulty: "Medium", points: 125, time: "1h", category: "Network" },
  { icon: Server, title: "Docker Escape Challenge", desc: "Break out of a misconfigured Docker container to access the host.", difficulty: "Hard", points: 300, time: "2h", category: "Systems" },
  { icon: FileSearch, title: "Malware Reverse Engineering", desc: "Disassemble a binary to understand its payload and C2 communication.", difficulty: "Hard", points: 350, time: "2.5h", category: "Forensics" },
  { icon: Database, title: "NoSQL Injection Lab", desc: "Bypass authentication using MongoDB injection techniques.", difficulty: "Medium", points: 125, time: "45 min", category: "Web" },
  { icon: Signal, title: "Wireless Deauth Attack", desc: "Simulate deauthentication attacks and understand WPA handshakes.", difficulty: "Hard", points: 275, time: "1.5h", category: "Network" },
];

const diffColor: Record<string, string> = {
  Easy: "text-primary",
  Medium: "text-accent",
  Hard: "text-destructive",
};

export default function Labs() {
  const [filter, setFilter] = useState<string>("All");
  const filtered = filter === "All" ? labs : labs.filter((l) => l.difficulty === filter);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-20">
        <div className="container">
          <ScrollReveal>
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-mono text-primary uppercase tracking-widest mb-3">Labs</p>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
                Hands-on practice environments
              </h1>
              <p className="text-muted-foreground">
                Sandboxed challenges inspired by real-world vulnerabilities. Earn points as you solve.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={60}>
            <div className="flex gap-2 mb-8">
              {difficulties.map((d) => (
                <Button
                  key={d}
                  variant={filter === d ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(d)}
                  className="active:scale-[0.97] transition-transform"
                >
                  {d}
                </Button>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((lab, i) => (
              <ScrollReveal key={lab.title} delay={i * 60}>
                <div className="group rounded-lg border border-border/60 bg-card p-5 transition-all hover:border-primary/40 hover:shadow-[0_0_24px_hsl(142_72%_46%/0.06)]">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 border border-primary/20">
                      <lab.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-sm font-semibold">{lab.title}</h3>
                        <span className={`text-xs font-mono ${diffColor[lab.difficulty]}`}>{lab.difficulty}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{lab.desc}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><Flame className="h-3 w-3" />{lab.points} pts</span>
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{lab.time}</span>
                          <span className="px-1.5 py-0.5 rounded bg-secondary text-xs">{lab.category}</span>
                        </div>
                        <Button size="sm" variant="ghost" className="h-7 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                          Launch <ChevronRight className="h-3 w-3 ml-0.5" />
                        </Button>
                      </div>
                    </div>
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
