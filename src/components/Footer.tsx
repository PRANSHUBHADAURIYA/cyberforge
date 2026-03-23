import { Link } from "react-router-dom";
import { Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-card/50">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Shield className="h-5 w-5 text-primary" />
              <span className="text-lg font-bold">Cyber<span className="text-primary">Forge</span></span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Master cybersecurity through hands-on labs, structured courses, and real-world simulations.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3 text-foreground">Learn</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/courses" className="hover:text-primary transition-colors">Courses</Link></li>
              <li><Link to="/labs" className="hover:text-primary transition-colors">Labs</Link></li>
              <li><Link to="/quizzes" className="hover:text-primary transition-colors">Quizzes</Link></li>
              <li><Link to="/simulations" className="hover:text-primary transition-colors">Simulations</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3 text-foreground">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/tools" className="hover:text-primary transition-colors">Tools & Resources</Link></li>
              <li><Link to="/awareness" className="hover:text-primary transition-colors">Awareness</Link></li>
              <li><Link to="/community" className="hover:text-primary transition-colors">Community</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border/40 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} CyberForge. Built for defenders.
        </div>
      </div>
    </footer>
  );
}
