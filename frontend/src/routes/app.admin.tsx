import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { ADMIN_USERS, MONTHLY_PROGRESS } from "@/data/dummy";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Users, TrendingUp, Sparkles, Activity, Search } from "lucide-react";

export const Route = createFileRoute("/app/admin")({
  head: () => ({ meta: [{ title: "Admin — CodePilot AI" }] }),
  component: AdminPage,
});

const STATS = [
  { label: "Total users", value: "12,481", icon: Users, delta: "+312 this week" },
  { label: "Reviews (24h)", value: "1,842", icon: Sparkles, delta: "+8%" },
  { label: "Active sessions", value: "892", icon: Activity, delta: "live" },
  { label: "MRR", value: "$48.2k", icon: TrendingUp, delta: "+12%" },
];

function AdminPage() {
  return (
    <div className="min-w-0">
      <PageHeader title="Admin dashboard" subtitle="Users, reviews, and platform analytics." />
      <div className="space-y-4 p-4 md:p-8">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s) => (
            <Card key={s.label} className="border-border/60 bg-card p-4">
              <div className="flex items-center justify-between">
                <div className="text-xs text-muted-foreground">{s.label}</div>
                <s.icon className="h-4 w-4 text-primary" />
              </div>
              <div className="mt-2 text-2xl font-bold">{s.value}</div>
              <div className="mt-1 text-xs text-success">{s.delta}</div>
            </Card>
          ))}
        </div>

        <Card className="border-border/60 bg-card p-5">
          <div className="mb-2 text-sm font-semibold">Usage over time</div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={MONTHLY_PROGRESS}>
              <defs>
                <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
              <YAxis stroke="#94A3B8" fontSize={12} />
              <Tooltip contentStyle={{ background: "#1E293B", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
              <Area type="monotone" dataKey="reviews" stroke="#8B5CF6" fill="url(#ag)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="border-border/60 bg-card">
          <div className="flex items-center justify-between p-4">
            <div className="text-sm font-semibold">Users</div>
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search users…" className="pl-9 border-border/60" />
            </div>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Reviews</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ADMIN_USERS.map((u) => (
                <TableRow key={u.id}>
                  <TableCell className="font-medium">{u.name}</TableCell>
                  <TableCell className="text-muted-foreground">{u.email}</TableCell>
                  <TableCell>
                    <Badge className={u.plan === "Pro" ? "gradient-brand text-primary-foreground" : u.plan === "Team" ? "bg-accent" : "bg-secondary"}>
                      {u.plan}
                    </Badge>
                  </TableCell>
                  <TableCell>{u.reviews}</TableCell>
                  <TableCell className="text-muted-foreground">{u.joined}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">View</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  );
}