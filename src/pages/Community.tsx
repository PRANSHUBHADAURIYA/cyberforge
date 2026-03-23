import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Users, MessageSquare, ThumbsUp, Clock, Search,
  TrendingUp, ChevronRight
} from "lucide-react";

const threads = [
  { title: "Best resources for learning reverse engineering?", author: "mal_analyst", replies: 23, likes: 47, time: "3h ago", tag: "Resources" },
  { title: "How to approach HTB machine 'Devvortex'?", author: "h4cker_n00b", replies: 15, likes: 31, time: "5h ago", tag: "CTF" },
  { title: "Career switch to cybersecurity — where to start?", author: "career_switch", replies: 42, likes: 89, time: "8h ago", tag: "Career" },
  { title: "Walkthrough: Setting up a home lab with Proxmox", author: "lab_rat", replies: 18, likes: 56, time: "1d ago", tag: "Labs" },
  { title: "XSS filter bypass techniques in modern frameworks", author: "web_sec_pro", replies: 11, likes: 28, time: "1d ago", tag: "Web Security" },
  { title: "Is CISSP worth it in 2026?", author: "cert_hunter", replies: 37, likes: 64, time: "2d ago", tag: "Certifications" },
  { title: "Analyzing a recent supply chain attack — timeline", author: "threat_intel", replies: 29, likes: 73, time: "2d ago", tag: "Threat Intel" },
  { title: "Beginner-friendly CTF platforms ranked", author: "ctf_addict", replies: 21, likes: 52, time: "3d ago", tag: "CTF" },
];

const tagColor: Record<string, string> = {
  Resources: "bg-primary/10 text-primary",
  CTF: "bg-accent/10 text-accent",
  Career: "bg-secondary text-secondary-foreground",
  Labs: "bg-primary/10 text-primary",
  "Web Security": "bg-destructive/10 text-destructive",
  Certifications: "bg-accent/10 text-accent",
  "Threat Intel": "bg-destructive/10 text-destructive",
};

export default function Community() {
  const [search, setSearch] = useState("");
  const filtered = search
    ? threads.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()) || t.tag.toLowerCase().includes(search.toLowerCase()))
    : threads;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-20">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <div className="mb-8">
              <p className="text-xs font-mono text-primary uppercase tracking-widest mb-3">Community</p>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">Discussion Forum</h1>
              <p className="text-muted-foreground">
                Ask questions, share knowledge, and connect with fellow learners.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={60}>
            <div className="flex gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search discussions..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 bg-secondary border-border"
                />
              </div>
              <Button className="active:scale-[0.97] transition-transform shrink-0">
                New Thread
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3" />
              <span>Trending discussions</span>
            </div>
          </ScrollReveal>

          <div className="space-y-2">
            {filtered.map((t, i) => (
              <ScrollReveal key={t.title} delay={i * 50}>
                <div className="rounded-lg border border-border/60 bg-card p-4 hover:border-primary/30 transition-all cursor-pointer group">
                  <div className="flex items-start gap-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold font-mono text-muted-foreground uppercase">
                      {t.author.slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-semibold group-hover:text-primary transition-colors truncate">{t.title}</h3>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>@{t.author}</span>
                        <span className="flex items-center gap-1"><MessageSquare className="h-3 w-3" />{t.replies}</span>
                        <span className="flex items-center gap-1"><ThumbsUp className="h-3 w-3" />{t.likes}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{t.time}</span>
                      </div>
                    </div>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded shrink-0 ${tagColor[t.tag] || "bg-secondary text-muted-foreground"}`}>
                      {t.tag}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-muted-foreground text-sm">
              No threads found matching "{search}"
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
