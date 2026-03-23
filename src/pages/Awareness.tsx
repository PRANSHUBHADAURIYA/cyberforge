import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  Eye, ShieldCheck, Wifi, Mail, Smartphone, KeyRound,
  CreditCard, Users, ChevronRight
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const topics = [
  { icon: Mail, title: "Recognizing Phishing", tips: ["Check sender domain carefully", "Hover links before clicking", "Never enter credentials via email links", "Report suspicious emails to IT"] },
  { icon: KeyRound, title: "Strong Passwords", tips: ["Use 12+ characters with mixed types", "Never reuse passwords across sites", "Use a password manager", "Enable two-factor authentication"] },
  { icon: Wifi, title: "Public Wi-Fi Safety", tips: ["Avoid banking on public networks", "Use a VPN on untrusted networks", "Disable auto-connect to open Wi-Fi", "Verify network names with staff"] },
  { icon: Smartphone, title: "Mobile Security", tips: ["Keep OS and apps updated", "Only install from official stores", "Review app permissions regularly", "Enable remote wipe capability"] },
  { icon: CreditCard, title: "Online Shopping", tips: ["Look for HTTPS and padlock icon", "Use virtual cards when possible", "Don't save card details on sites", "Monitor statements for unusual charges"] },
  { icon: Users, title: "Social Engineering", tips: ["Verify identity before sharing info", "Be cautious of urgency tactics", "Don't share personal details publicly", "When in doubt, verify through official channels"] },
];

export default function Awareness() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-20">
        <div className="container">
          <ScrollReveal>
            <div className="max-w-2xl mb-12">
              <div className="flex items-center gap-2 mb-3">
                <Eye className="h-5 w-5 text-accent" />
                <p className="text-xs font-mono text-accent uppercase tracking-widest">Awareness</p>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">Stay safe online</h1>
              <p className="text-muted-foreground">
                Practical security tips for everyone — no technical background required.
                Protect yourself, your data, and your family.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {topics.map((t, i) => (
              <ScrollReveal key={t.title} delay={i * 70}>
                <div className="rounded-lg border border-border/60 bg-card p-6 h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-accent/10 border border-accent/20">
                      <t.icon className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="text-base font-semibold">{t.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {t.tips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <ShieldCheck className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={200}>
            <div className="mt-14 text-center">
              <p className="text-muted-foreground text-sm mb-4">Want to go deeper? Try our interactive simulations.</p>
              <Link to="/simulations">
                <Button variant="outline" className="active:scale-[0.97] transition-transform">
                  Try Simulations <ChevronRight className="h-4 w-4 ml-1" />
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
