import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from "recharts";
import { WEEKLY_ACTIVITY, MONTHLY_PROGRESS, BADGES, HEATMAP } from "@/data/dummy";
import { Flame, Trophy } from "lucide-react";

export const Route = createFileRoute("/app/progress")({
  head: () => ({ meta: [{ title: "Progress — CodePilot AI" }] }),
  component: ProgressPage,
});

const MASTERY = [
  { topic: "Arrays", score: 92 },
  { topic: "Trees", score: 78 },
  { topic: "Graphs", score: 65 },
  { topic: "DP", score: 54 },
  { topic: "SQL", score: 82 },
  { topic: "System Design", score: 48 },
];

function ProgressPage() {
  return (
    <div className="min-w-0">
      <PageHeader
        title="Your progress"
        subtitle="Streaks, mastery, and beautiful charts of your journey."
        actions={
          <Badge className="gap-1 bg-warning text-primary-foreground text-sm">
            <Flame className="h-3.5 w-3.5" /> 31 day streak
          </Badge>
        }
      />
      <div className="space-y-4 p-4 md:p-8">
        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="border-border/60 bg-card p-5 lg:col-span-2">
            <div className="mb-2 text-sm font-semibold">Monthly progress</div>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={MONTHLY_PROGRESS}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
                <YAxis stroke="#94A3B8" fontSize={12} />
                <Tooltip contentStyle={{ background: "#1E293B", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
                <Line type="monotone" dataKey="reviews" stroke="#3B82F6" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="accuracy" stroke="#8B5CF6" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
          <Card className="border-border/60 bg-card p-5">
            <div className="mb-2 text-sm font-semibold">Concept mastery</div>
            <ResponsiveContainer width="100%" height={260}>
              <RadarChart data={MASTERY}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="topic" tick={{ fill: "#94A3B8", fontSize: 11 }} />
                <Radar dataKey="score" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <Card className="border-border/60 bg-card p-5">
          <div className="mb-2 text-sm font-semibold">Weekly activity</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={WEEKLY_ACTIVITY}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} />
              <YAxis stroke="#94A3B8" fontSize={12} />
              <Tooltip contentStyle={{ background: "#1E293B", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
              <Bar dataKey="problems" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
              <Bar dataKey="hours" fill="#3B82F6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="border-border/60 bg-card p-5 lg:col-span-2">
            <div className="mb-3 text-sm font-semibold">Learning heatmap</div>
            <div className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1">
              {HEATMAP.map((v, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-sm"
                  style={{
                    background: [
                      "rgba(148,163,184,0.15)",
                      "rgba(59,130,246,0.25)",
                      "rgba(59,130,246,0.45)",
                      "rgba(59,130,246,0.7)",
                      "rgba(59,130,246,0.95)",
                    ][v],
                  }}
                />
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
              Less
              {[0, 1, 2, 3, 4].map((v) => (
                <span
                  key={v}
                  className="h-3 w-3 rounded-sm"
                  style={{
                    background: [
                      "rgba(148,163,184,0.15)",
                      "rgba(59,130,246,0.25)",
                      "rgba(59,130,246,0.45)",
                      "rgba(59,130,246,0.7)",
                      "rgba(59,130,246,0.95)",
                    ][v],
                  }}
                />
              ))}
              More
            </div>
          </Card>

          <Card className="border-border/60 bg-card p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Trophy className="h-4 w-4 text-warning" /> Achievements</div>
            <div className="grid grid-cols-2 gap-3">
              {BADGES.map((b) => (
                <div key={b.name} className="rounded-xl border border-border/60 bg-secondary/30 p-3 text-center">
                  <div className="mx-auto grid h-10 w-10 place-items-center rounded-xl gradient-brand shadow-lg shadow-primary/30">
                    <Trophy className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div className="mt-2 text-xs font-semibold">{b.name}</div>
                  <div className="text-[10px] text-muted-foreground">{b.desc}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}