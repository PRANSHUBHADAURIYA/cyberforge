import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  BookOpen, FlaskConical, Trophy, Target, Flame,
  ChevronRight, LogOut, Loader2
} from "lucide-react";

const progressData = [
  { label: "Network Security", progress: 0, color: "bg-primary" },
  { label: "Ethical Hacking", progress: 0, color: "bg-primary" },
  { label: "Cryptography", progress: 0, color: "bg-primary" },
  { label: "Web App Security", progress: 0, color: "bg-primary" },
];

const recentActivity: { text: string; time: string }[] = [];

export default function Dashboard() {
  const { user, loading, signOut } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-20">
        <div className="container">
          <ScrollReveal>
            <div className="flex items-center justify-between mb-10">
              <div>
                <p className="text-xs font-mono text-primary uppercase tracking-widest mb-1">Dashboard</p>
                <h1 className="text-2xl md:text-3xl font-bold">
                  Welcome, <span className="text-primary">{user.email?.split("@")[0]}</span>
                </h1>
              </div>
              <Button variant="ghost" size="sm" onClick={signOut} className="text-muted-foreground hover:text-foreground">
                <LogOut className="h-4 w-4 mr-1.5" />
                Sign Out
              </Button>
            </div>
          </ScrollReveal>

          {/* Stats */}
          <ScrollReveal delay={80}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {[
                { icon: BookOpen, label: "Courses", value: "0 / 8" },
                { icon: FlaskConical, label: "Labs Done", value: "0" },
                { icon: Trophy, label: "Quiz Avg", value: "—" },
                { icon: Flame, label: "Day Streak", value: "0" },
              ].map((s) => (
                <div key={s.label} className="rounded-lg border border-border/60 bg-card p-4">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <s.icon className="h-4 w-4" />
                    <span className="text-xs">{s.label}</span>
                  </div>
                  <div className="text-xl font-bold font-mono">{s.value}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Progress */}
            <ScrollReveal delay={160} className="lg:col-span-3">
              <div className="rounded-lg border border-border/60 bg-card p-6">
                <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <Target className="h-4 w-4 text-primary" />
                  Course Progress
                </h2>
                <div className="space-y-4">
                  {progressData.map((p) => (
                    <div key={p.label}>
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <span className="text-foreground/80">{p.label}</span>
                        <span className="font-mono text-xs text-muted-foreground">{p.progress}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-secondary overflow-hidden">
                        <div
                          className={`h-full rounded-full ${p.color} transition-all duration-700`}
                          style={{ width: `${p.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <Link to="/courses" className="block mt-5">
                  <Button variant="outline" size="sm" className="active:scale-[0.97] transition-transform">
                    Continue Learning
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </ScrollReveal>

            {/* Activity */}
            <ScrollReveal delay={240} className="lg:col-span-2">
              <div className="rounded-lg border border-border/60 bg-card p-6">
                <h2 className="text-sm font-semibold mb-4">Recent Activity</h2>
                <div className="space-y-3">
                  {recentActivity.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No activity yet. Start a course to begin!</p>
                  ) : (
                    recentActivity.map((a, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="h-2 w-2 rounded-full bg-primary/60 mt-1.5 shrink-0" />
                        <div>
                          <p className="text-sm text-foreground/80">{a.text}</p>
                          <p className="text-xs text-muted-foreground">{a.time}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
