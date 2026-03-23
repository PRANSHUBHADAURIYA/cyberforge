import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { BrainCircuit, CheckCircle2, XCircle, ChevronRight, RotateCcw, Timer } from "lucide-react";
import { cn } from "@/lib/utils";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  topic: string;
}

const sampleQuestions: Question[] = [
  { id: 1, question: "What does CIA stand for in cybersecurity?", options: ["Central Intelligence Agency", "Confidentiality, Integrity, Availability", "Cyber Intelligence Assessment", "Critical Infrastructure Analysis"], correct: 1, topic: "Fundamentals" },
  { id: 2, question: "Which port does HTTPS use by default?", options: ["80", "8080", "443", "22"], correct: 2, topic: "Networking" },
  { id: 3, question: "What type of attack involves flooding a server with traffic?", options: ["Phishing", "Man-in-the-Middle", "DDoS", "SQL Injection"], correct: 2, topic: "Attacks" },
  { id: 4, question: "Which protocol is used for secure file transfer?", options: ["FTP", "SFTP", "HTTP", "SMTP"], correct: 1, topic: "Networking" },
  { id: 5, question: "What is the primary purpose of a firewall?", options: ["Encrypt data", "Filter network traffic", "Store passwords", "Scan for viruses"], correct: 1, topic: "Network Defense" },
  { id: 6, question: "Which hashing algorithm is considered insecure today?", options: ["SHA-256", "bcrypt", "MD5", "Argon2"], correct: 2, topic: "Cryptography" },
  { id: 7, question: "What does XSS stand for?", options: ["Cross-Site Scripting", "Extended Security System", "XML Secure Socket", "Cross-Server Scripting"], correct: 0, topic: "Web Security" },
  { id: 8, question: "Which tool is commonly used for network scanning?", options: ["Photoshop", "Nmap", "Excel", "Slack"], correct: 1, topic: "Tools" },
];

export default function Quizzes() {
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = sampleQuestions[currentQ];

  const handleSelect = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === q.correct) setScore((s) => s + 1);
  };

  const next = () => {
    if (currentQ + 1 >= sampleQuestions.length) {
      setFinished(true);
    } else {
      setCurrentQ((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const reset = () => {
    setStarted(false);
    setCurrentQ(0);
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
          {!started ? (
            <ScrollReveal>
              <div className="text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 mx-auto mb-6">
                  <BrainCircuit className="h-7 w-7 text-primary" />
                </div>
                <h1 className="text-3xl font-bold mb-3">Knowledge Assessment</h1>
                <p className="text-muted-foreground mb-2">
                  {sampleQuestions.length} questions across multiple cybersecurity topics.
                </p>
                <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground mb-8">
                  <span className="flex items-center gap-1"><Timer className="h-3 w-3" /> ~5 minutes</span>
                  <span>Instant feedback</span>
                </div>
                <Button onClick={() => setStarted(true)} className="active:scale-[0.97] transition-transform">
                  Start Quiz <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </ScrollReveal>
          ) : finished ? (
            <ScrollReveal>
              <div className="text-center">
                <div className="text-5xl font-bold font-mono text-primary mb-2">
                  {Math.round((score / sampleQuestions.length) * 100)}%
                </div>
                <p className="text-lg font-semibold mb-1">
                  {score} / {sampleQuestions.length} correct
                </p>
                <p className="text-muted-foreground mb-8">
                  {score >= 6 ? "Excellent work, agent." : score >= 4 ? "Good effort. Review and retry." : "Keep studying. You'll get there."}
                </p>
                <Button onClick={reset} variant="outline" className="active:scale-[0.97] transition-transform">
                  <RotateCcw className="h-4 w-4 mr-1.5" /> Try Again
                </Button>
              </div>
            </ScrollReveal>
          ) : (
            <div>
              {/* Progress */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-mono text-muted-foreground">
                  {currentQ + 1} / {sampleQuestions.length}
                </span>
                <span className="text-xs px-2 py-0.5 rounded bg-secondary text-muted-foreground">{q.topic}</span>
              </div>
              <div className="h-1 rounded-full bg-secondary mb-8 overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${((currentQ + 1) / sampleQuestions.length) * 100}%` }}
                />
              </div>

              <h2 className="text-xl font-semibold mb-6">{q.question}</h2>

              <div className="space-y-3 mb-8">
                {q.options.map((opt, idx) => {
                  const isCorrect = idx === q.correct;
                  const isSelected = idx === selected;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelect(idx)}
                      disabled={answered}
                      className={cn(
                        "w-full text-left px-4 py-3 rounded-lg border text-sm transition-all",
                        !answered && "border-border/60 bg-card hover:border-primary/40 hover:bg-primary/5 active:scale-[0.98] cursor-pointer",
                        answered && isCorrect && "border-primary bg-primary/10 text-primary",
                        answered && isSelected && !isCorrect && "border-destructive bg-destructive/10 text-destructive",
                        answered && !isSelected && !isCorrect && "border-border/30 bg-card/50 text-muted-foreground opacity-60"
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
                <div className="flex justify-end">
                  <Button onClick={next} className="active:scale-[0.97] transition-transform">
                    {currentQ + 1 >= sampleQuestions.length ? "See Results" : "Next"}
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
