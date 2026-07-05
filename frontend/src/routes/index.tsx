import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Code2,
  Sparkles,
  Bug,
  GraduationCap,
  Map as MapIcon,
  Trophy,
  MessagesSquare,
  Github,
  Twitter,
  Check,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Logo } from "@/components/logo";

export const Route = createFileRoute("/")({
  component: Landing,
});

const FEATURES = [
  { icon: Code2, title: "AI Code Review", desc: "Get instant reviews with complexity analysis, best practices, and refactor suggestions." },
  { icon: Bug, title: "Debug Assistant", desc: "Paste stack traces or errors and get root cause + corrected code in seconds." },
  { icon: MessagesSquare, title: "AI Chat Mentor", desc: "A ChatGPT-style tutor that explains concepts with syntax highlighting." },
  { icon: GraduationCap, title: "Interview Prep", desc: "FAANG-grade coding, MCQ, HR, and system design questions on demand." },
  { icon: MapIcon, title: "Personalized Roadmap", desc: "Weekly plans tuned to your level, language, and target company." },
  { icon: Trophy, title: "Progress Tracking", desc: "Streaks, badges, and beautiful charts to visualize your growth." },
];

const STEPS = [
  { n: "01", title: "Drop your code", desc: "Paste snippets, files, or errors into the workspace." },
  { n: "02", title: "AI does the heavy lifting", desc: "Review, debug, explain, optimize, and generate tests instantly." },
  { n: "03", title: "Track & level up", desc: "Follow your roadmap, hit streaks, and unlock achievements." },
];

const TESTIMONIALS = [
  { name: "Priya S.", role: "SDE @ Amazon", quote: "CodePilot cut my interview prep time in half. The complexity analysis is spot-on." },
  { name: "Diego L.", role: "CS Student", quote: "Feels like pair-programming with a senior engineer 24/7. My grades jumped instantly." },
  { name: "Mei C.", role: "Full-stack Dev", quote: "The debug assistant literally found a race condition I'd been chasing for days." },
];

const FAQ = [
  { q: "Is CodePilot AI free to try?", a: "Yes — every account starts on a free tier with generous review credits. No card required." },
  { q: "Which languages are supported?", a: "Python, JavaScript, TypeScript, Java, C++, Go, Rust, and SQL out of the box, with more on the way." },
  { q: "Can I use it for interview prep?", a: "Absolutely. Pick a company, difficulty, and topic to generate coding, MCQ, HR, and system design questions." },
  { q: "Does my code leave my browser?", a: "Only when you explicitly send it to the AI. We never train on your snippets." },
];

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/40 bg-background/60 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 md:px-6">
        <Logo />
        <nav className="ml-6 hidden gap-6 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#how" className="hover:text-foreground transition-colors">How it works</a>
          <a href="#testimonials" className="hover:text-foreground transition-colors">Testimonials</a>
          <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Button asChild variant="ghost" size="sm"><Link to="/login">Login</Link></Button>
          <Button asChild size="sm" className="gradient-brand text-primary-foreground shadow-lg shadow-primary/30">
            <Link to="/register">Get Started <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-70"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 0%, color-mix(in oklab, var(--color-brand) 30%, transparent), transparent), radial-gradient(50% 40% at 80% 20%, color-mix(in oklab, var(--color-brand-2) 25%, transparent), transparent)",
          }}
        />
        <div className="mx-auto max-w-7xl px-4 pt-20 pb-24 md:px-6 md:pt-28 md:pb-32">
          <div className="flex flex-col items-center text-center">
            <Badge variant="secondary" className="mb-6 gap-1.5 border-border/60 bg-secondary/50">
              <Sparkles className="h-3 w-3 text-primary" /> Now with real-time complexity analysis
            </Badge>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl">
              Your personal <span className="text-gradient-brand">AI coding mentor</span>, always on.
            </h1>
            <p className="mt-6 max-w-2xl text-base text-muted-foreground md:text-lg">
              CodePilot AI reviews your code, hunts bugs, explains concepts, and builds a personalized
              roadmap so you ship better software and crush technical interviews.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="gradient-brand text-primary-foreground shadow-xl shadow-primary/30">
                <Link to="/register">Get Started Free <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-border/60">
                <Link to="/login">Login</Link>
              </Button>
            </div>
            <div className="mt-4 flex items-center gap-1 text-xs text-muted-foreground">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-warning text-warning" />
              ))}
              <span className="ml-2">Loved by 25,000+ developers</span>
            </div>

            {/* Hero illustration */}
            <div className="mt-14 w-full max-w-5xl">
              <div className="glass rounded-3xl p-3 shadow-2xl shadow-primary/10">
                <div className="rounded-2xl border border-border/60 bg-[#0b1120] overflow-hidden">
                  <div className="flex items-center gap-2 border-b border-border/60 px-4 py-2">
                    <div className="flex gap-1.5">
                      <span className="h-3 w-3 rounded-full bg-red-500/80" />
                      <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                      <span className="h-3 w-3 rounded-full bg-green-500/80" />
                    </div>
                    <div className="ml-3 font-mono text-xs text-muted-foreground">codepilot ~ mentor</div>
                  </div>
                  <div className="grid gap-0 md:grid-cols-2">
                    <pre className="p-6 font-mono text-xs leading-relaxed text-slate-200 md:text-sm">
{`def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        diff = target - n
        if diff in seen:
            return [seen[diff], i]
        seen[n] = i
    return []`}
                    </pre>
                    <div className="border-t border-border/60 bg-[#0f172a] p-6 md:border-l md:border-t-0">
                      <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                        <Sparkles className="h-3.5 w-3.5" /> AI Review
                      </div>
                      <div className="mt-3 text-sm text-slate-200">
                        <div className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-success" /> Optimal O(n) solution
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <Check className="h-4 w-4 text-success" /> Clean naming & flow
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <Sparkles className="h-4 w-4 text-warning" /> Add type hints for safety
                        </div>
                        <div className="mt-4 rounded-lg bg-black/40 p-3 font-mono text-[11px] text-slate-300">
                          Time: <span className="text-primary">O(n)</span> · Space: <span className="text-accent">O(n)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="max-w-2xl">
          <Badge variant="secondary" className="mb-3">Features</Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Everything you need to level up</h2>
          <p className="mt-3 text-muted-foreground">A complete developer toolkit powered by AI, wrapped in a beautiful workspace.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <Card key={f.title} className="group relative overflow-hidden border-border/60 bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10">
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl gradient-brand shadow-lg shadow-primary/30">
                <f.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="text-base font-semibold">{f.title}</div>
              <div className="mt-2 text-sm text-muted-foreground">{f.desc}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-y border-border/40 bg-card/30 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="max-w-2xl">
            <Badge variant="secondary" className="mb-3">How it works</Badge>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Three steps to a better developer</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="rounded-2xl border border-border/60 bg-card p-6">
                <div className="text-gradient-brand text-4xl font-black">{s.n}</div>
                <div className="mt-3 text-lg font-semibold">{s.title}</div>
                <div className="mt-2 text-sm text-muted-foreground">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <div className="max-w-2xl">
          <Badge variant="secondary" className="mb-3">Loved by developers</Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Real feedback from real coders</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <Card key={t.name} className="border-border/60 bg-card p-6">
              <div className="flex gap-1 text-warning">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full gradient-brand text-sm font-semibold text-primary-foreground">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-border/40 bg-card/30 py-20">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <div className="text-center">
            <Badge variant="secondary" className="mb-3">FAQ</Badge>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Frequently asked questions</h2>
          </div>
          <Accordion type="single" collapsible className="mt-10">
            {FAQ.map((f, i) => (
              <AccordionItem key={i} value={`f${i}`} className="border-border/60">
                <AccordionTrigger className="text-left text-base font-medium">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-12 rounded-3xl border border-border/60 gradient-brand p-10 text-center text-primary-foreground shadow-2xl shadow-primary/30">
            <h3 className="text-2xl font-bold md:text-3xl">Ready to code smarter?</h3>
            <p className="mt-2 opacity-90">Start reviewing your first snippet in under 30 seconds.</p>
            <Button asChild size="lg" variant="secondary" className="mt-6">
              <Link to="/register">Get Started Free <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-6">
          <div className="flex items-center gap-3">
            <Logo />
          </div>
          <div className="text-xs text-muted-foreground">© 2025 CodePilot AI. All rights reserved.</div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <a href="#" aria-label="Github" className="hover:text-foreground"><Github className="h-4 w-4" /></a>
            <a href="#" aria-label="Twitter" className="hover:text-foreground"><Twitter className="h-4 w-4" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
