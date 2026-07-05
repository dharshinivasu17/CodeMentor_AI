import { Link } from "@tanstack/react-router";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2 group">
      <div className="grid h-9 w-9 place-items-center rounded-xl gradient-brand shadow-lg shadow-primary/30 transition-transform group-hover:scale-105">
        <span className="font-mono text-lg font-bold text-primary-foreground">{"</>"}</span>
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="text-sm font-bold tracking-tight">CodePilot AI</div>
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Coding Mentor</div>
        </div>
      )}
    </Link>
  );
}