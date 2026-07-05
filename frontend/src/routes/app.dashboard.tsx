import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/page-header";
import {
  ArrowUpRight,
  Flame,
  Target,
  CheckCircle2,
  Sparkles,
  Code2,
  Bug,
  MessagesSquare,
  GraduationCap,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  RECENT_ACTIVITIES,
  RECENT_FILES,
  LEARNING_GOALS,
  WEEKLY_ACTIVITY,
  LANGUAGE_USAGE,
} from "@/data/dummy";

export const Route = createFileRoute("/app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — CodePilot AI" }] }),
  component: Dashboard,
});

const PIE_COLORS = ["#3B82F6", "#8B5CF6", "#22C55E", "#F59E0B", "#EF4444"];

const STATS = [
  { label: "Coding Score", value: "8,420", delta: "+12%", icon: Target, color: "text-primary" },
  { label: "Weekly Progress", value: "82%", delta: "+8%", icon: ArrowUpRight, color: "text-success" },
  { label: "Learning Streak", value: "31 days", delta: "🔥", icon: Flame, color: "text-warning" },
  { label: "Total Reviews", value: "148", delta: "+23", icon: CheckCircle2, color: "text-accent" },
  { label: "AI Accuracy", value: "94.2%", delta: "+1.4%", icon: Sparkles, color: "text-primary" },
];

const QUICK_ACTIONS = [
  { to: "/app/mentor", label: "Review Code", icon: Code2 },
  { to: "/app/debug", label: "Debug Error", icon: Bug },
  { to: "/app/chat", label: "Ask Mentor", icon: MessagesSquare },
  { to: "/app/interview", label: "Practice Interview", icon: GraduationCap },
];

function Dashboard() {
  return (
    <div className="min-w-0">
      <PageHeader
        title="Welcome back, Alex 👋"
        subtitle="Here's your coding activity at a glance."
        actions={
          <Button asChild className="gradient-brand text-primary-foreground">
            <Link to="/app/mentor">Open Mentor</Link>
          </Button>
        }
      />

      <div className="space-y-6 p-4 md:p-8">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {STATS.map((s) => (
            <Card key={s.label} className="border-border/60 bg-card p-4 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/10">
              <div className="flex items-center justify-between">
                <div className="text-xs text-muted-foreground">{s.label}</div>
                <s.icon className={`h-4 w-4 ${s.color}`} />
              </div>
              <div className="mt-2 text-2xl font-bold">{s.value}</div>
              <div className="mt-1 text-xs text-success">{s.delta}</div>
            </Card>
          ))}
        </div>

        {/* Quick actions */}
        <div>
          <div className="mb-3 text-sm font-semibold text-muted-foreground">Quick actions</div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {QUICK_ACTIONS.map((a) => (
              <Link key={a.to} to={a.to}>
                <Card className="group cursor-pointer border-border/60 bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-xl gradient-brand shadow-lg shadow-primary/30">
                      <a.icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{a.label}</div>
                      <div className="text-xs text-muted-foreground">Open →</div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Charts */}
        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="border-border/60 bg-card p-5 lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">Weekly activity</div>
                <div className="text-xs text-muted-foreground">Hours coded & problems solved</div>
              </div>
              <Badge variant="secondary">This week</Badge>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={WEEKLY_ACTIVITY}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} />
                <YAxis stroke="#94A3B8" fontSize={12} />
                <Tooltip
                  contentStyle={{ background: "#1E293B", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }}
                  labelStyle={{ color: "#F8FAFC" }}
                />
                <Area type="monotone" dataKey="hours" stroke="#3B82F6" fill="url(#g1)" strokeWidth={2} />
                <Area type="monotone" dataKey="problems" stroke="#8B5CF6" fill="url(#g2)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card className="border-border/60 bg-card p-5">
            <div className="mb-4">
              <div className="text-sm font-semibold">Language usage</div>
              <div className="text-xs text-muted-foreground">Across all reviews</div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={LANGUAGE_USAGE} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
                  {LANGUAGE_USAGE.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "#1E293B", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-2 grid grid-cols-2 gap-1 text-xs">
              {LANGUAGE_USAGE.map((l, i) => (
                <div key={l.name} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: PIE_COLORS[i] }} />
                  <span className="text-muted-foreground">{l.name}</span>
                  <span className="ml-auto font-medium">{l.value}%</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Activities + goals */}
        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="border-border/60 bg-card p-5 lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <div className="text-sm font-semibold">Recent activities</div>
              <Link to="/app/history" className="text-xs text-primary hover:underline">View all</Link>
            </div>
            <div className="divide-y divide-border/60">
              {RECENT_ACTIVITIES.map((a) => (
                <div key={a.id} className="flex items-center gap-3 py-3">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-secondary/60">
                    <Sparkles className="h-4 w-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{a.title}</div>
                    <div className="text-xs text-muted-foreground">{a.time}</div>
                  </div>
                  <Badge variant="secondary" className="shrink-0">Score {a.score}</Badge>
                </div>
              ))}
            </div>
          </Card>

          <div className="space-y-4">
            <Card className="border-border/60 bg-card p-5">
              <div className="mb-4 text-sm font-semibold">Upcoming learning goals</div>
              <div className="space-y-4">
                {LEARNING_GOALS.map((g) => (
                  <div key={g.title}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-medium">{g.title}</span>
                      <span className="text-muted-foreground">{g.progress}%</span>
                    </div>
                    <Progress value={g.progress} className="h-1.5" />
                  </div>
                ))}
              </div>
            </Card>

            <Card className="border-border/60 bg-card p-5">
              <div className="mb-4 text-sm font-semibold">Recently reviewed</div>
              <div className="space-y-2">
                {RECENT_FILES.map((f) => (
                  <div key={f.name} className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-secondary/40">
                    <Code2 className="h-4 w-4 text-primary" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-mono">{f.name}</div>
                      <div className="text-[10px] text-muted-foreground">{f.lang} · {f.updated}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}