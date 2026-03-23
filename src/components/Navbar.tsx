import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Shield, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { to: "/courses", label: "Courses" },
  { to: "/labs", label: "Labs" },
  { to: "/quizzes", label: "Quizzes" },
  { to: "/simulations", label: "Simulations" },
  { to: "/tools", label: "Tools" },
  { to: "/awareness", label: "Awareness" },
  { to: "/community", label: "Community" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 border border-primary/30 transition-shadow group-hover:shadow-[0_0_12px_hsl(142_72%_46%/0.25)]">
            <Shield className="h-5 w-5 text-primary" />
          </div>
          <span className="text-lg font-bold tracking-tight">
            Cyber<span className="text-primary">Forge</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                location.pathname === link.to
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Link to="/dashboard">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              <Terminal className="h-4 w-4 mr-1.5" />
              Dashboard
            </Button>
          </Link>
          <Link to="/login">
            <Button size="sm" className="active:scale-[0.97] transition-transform">
              Sign In
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background/95 backdrop-blur-xl animate-fade-in">
          <div className="container py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={cn(
                  "px-4 py-2.5 text-sm font-medium rounded-md transition-colors",
                  location.pathname === link.to
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                )}
              >
                {link.label}
              </Link>
            ))}
            <hr className="my-2 border-border/60" />
            <Link to="/dashboard" onClick={() => setOpen(false)} className="px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground">
              Dashboard
            </Link>
            <Link to="/login" onClick={() => setOpen(false)}>
              <Button size="sm" className="w-full mt-1">Sign In</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
