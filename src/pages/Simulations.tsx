import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { ShieldAlert, Mail, AlertTriangle, CheckCircle2, XCircle, ChevronRight, RotateCcw, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

interface Scenario {
  id: number;
  type: "phishing" | "incident";
  title: string;
  content: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const scenarios: Scenario[] = [
  {
    id: 1, type: "phishing", title: "Suspicious Email",
    content: "From: security@amaz0n-verify.com\nSubject: Your account has been compromised!\n\nDear Customer,\n\nWe detected unusual activity on your account. Click below to verify your identity immediately or your account will be suspended within 24 hours.\n\n[Verify Now →]",
    question: "Is this email legitimate?",
    options: ["Yes, Amazon security is alerting me", "No, this is a phishing attempt"],
    correct: 1,
    explanation: "The sender domain 'amaz0n-verify.com' uses a zero instead of 'o' — a classic spoofing technique. Legitimate companies won't threaten immediate suspension via email.",
  },
  {
    id: 2, type: "incident", title: "Server Alert Analysis",
    content: "ALERT: Unusual outbound traffic detected\nSource: 10.0.4.17 (web-server-03)\nDestination: 185.234.xx.xx (unknown external IP)\nProtocol: TCP/443\nData volume: 2.3 GB over 15 minutes\nTime: 03:42 AM",
    question: "What's the most likely scenario?",
    options: ["Routine backup to cloud storage", "Data exfiltration by compromised server", "Normal user traffic spike", "Scheduled software update"],
    correct: 1,
    explanation: "2.3 GB outbound at 3:42 AM to an unknown IP is a strong indicator of data exfiltration. The timing, volume, and unknown destination are red flags.",
  },
  {
    id: 3, type: "phishing", title: "IT Department Request",
    content: "From: it-helpdesk@yourcompany.co\nSubject: Mandatory Password Reset\n\nHi,\n\nDue to a recent security audit, all employees must reset their passwords using the link below within 2 hours.\n\nUsername: [pre-filled]\nCurrent password: [enter here]\nNew password: [enter here]\n\n[Reset Password →]",
    question: "What should you do?",
    options: ["Enter your credentials — IT is asking", "Ignore and report to actual IT department", "Reply asking for more details", "Forward to colleagues"],
    correct: 1,
    explanation: "Legitimate IT departments never ask for current passwords via email. The urgency and pre-filled fields are social engineering tactics. Always verify through official internal channels.",
  },
  {
    id: 4, type: "incident", title: "Failed Login Storm",
    content: "SIEM ALERT: Brute force detected\nTarget: admin@portal.internal\nFailed attempts: 847 in 3 minutes\nSource IPs: 14 distinct addresses (distributed)\nGeo: Russia, Brazil, Vietnam, Nigeria\nStatus: Account not yet locked",
    question: "What's the immediate priority?",
    options: ["Monitor for a few more minutes", "Lock the account and enforce MFA", "Block the source country IPs", "Restart the authentication server"],
    correct: 1,
    explanation: "With 847 attempts from distributed IPs, this is an active credential stuffing attack. Immediate account lockout and MFA enforcement prevent compromise while you investigate.",
  },
];

export default function Simulations() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const s = scenarios[currentIdx];

  const handleSelect = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === s.correct) setScore((sc) => sc + 1);
  };

  const next = () => {
    if (currentIdx + 1 >= scenarios.length) {
      setFinished(true);
    } else {
      setCurrentIdx((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const reset = () => {
    setCurrentIdx(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-20">
        <div className="container max-w-2xl">
          {finished ? (
            <ScrollReveal>
              <div className="text-center">
                <div className="text-5xl font-bold font-mono text-primary mb-2">
                  {Math.round((score / scenarios.length) * 100)}%
                </div>
                <p className="text-lg font-semibold mb-1">{score} / {scenarios.length} correct</p>
                <p className="text-muted-foreground mb-8">
                  {score === scenarios.length ? "Perfect threat detection." : "Review the scenarios you missed."}
                </p>
                <Button onClick={reset} variant="outline" className="active:scale-[0.97] transition-transform">
                  <RotateCcw className="h-4 w-4 mr-1.5" /> Restart
                </Button>
              </div>
            </ScrollReveal>
          ) : (
            <>
              <ScrollReveal>
                <div className="mb-8">
                  <p className="text-xs font-mono text-primary uppercase tracking-widest mb-3">Simulations</p>
                  <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Real-world threat scenarios</h1>
                    <span className="text-xs font-mono text-muted-foreground">{currentIdx + 1}/{scenarios.length}</span>
                  </div>
                </div>
              </ScrollReveal>

              {/* Progress */}
              <div className="h-1 rounded-full bg-secondary mb-8 overflow-hidden">
                <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${((currentIdx + 1) / scenarios.length) * 100}%` }} />
              </div>

              {/* Scenario card */}
              <div className="rounded-lg border border-border/60 bg-card mb-6 overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border/60 bg-secondary/30">
                  {s.type === "phishing" ? <Mail className="h-4 w-4 text-accent" /> : <AlertTriangle className="h-4 w-4 text-destructive" />}
                  <span className="text-xs font-mono text-muted-foreground">{s.type === "phishing" ? "Email Analysis" : "Incident Response"}</span>
                  <span className="ml-auto text-xs font-semibold">{s.title}</span>
                </div>
                <pre className="p-4 text-sm font-mono text-foreground/80 whitespace-pre-wrap leading-relaxed">{s.content}</pre>
              </div>

              <h3 className="text-base font-semibold mb-4">{s.question}</h3>

              <div className="space-y-3 mb-4">
                {s.options.map((opt, idx) => {
                  const isCorrect = idx === s.correct;
                  const isSelected = idx === selected;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelect(idx)}
                      disabled={answered}
                      className={cn(
                        "w-full text-left px-4 py-3 rounded-lg border text-sm transition-all",
                        !answered && "border-border/60 bg-card hover:border-primary/40 active:scale-[0.98] cursor-pointer",
                        answered && isCorrect && "border-primary bg-primary/10 text-primary",
                        answered && isSelected && !isCorrect && "border-destructive bg-destructive/10 text-destructive",
                        answered && !isSelected && !isCorrect && "border-border/30 opacity-50"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span>{opt}</span>
                        {answered && isCorrect && <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />}
                        {answered && isSelected && !isCorrect && <XCircle className="h-4 w-4 text-destructive shrink-0" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {answered && (
                <ScrollReveal>
                  <div className="rounded-lg border border-border/40 bg-secondary/30 p-4 mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Eye className="h-4 w-4 text-primary" />
                      <span className="text-xs font-semibold text-primary">Analysis</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.explanation}</p>
                  </div>
                  <div className="flex justify-end">
                    <Button onClick={next} className="active:scale-[0.97] transition-transform">
                      {currentIdx + 1 >= scenarios.length ? "See Results" : "Next Scenario"}
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </ScrollReveal>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
