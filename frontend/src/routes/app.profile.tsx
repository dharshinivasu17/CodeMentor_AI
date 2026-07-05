import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, MapPin, Github, Sparkles } from "lucide-react";
import { BADGES } from "@/data/dummy";

export const Route = createFileRoute("/app/profile")({
  head: () => ({ meta: [{ title: "Profile — CodePilot AI" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <div className="min-w-0">
      <PageHeader title="Profile" subtitle="Manage your public developer profile." />
      <div className="grid gap-4 p-4 md:p-8 lg:grid-cols-3">
        <Card className="border-border/60 bg-card p-6 lg:col-span-1">
          <div className="flex flex-col items-center text-center">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="gradient-brand text-primary-foreground text-2xl font-bold">AK</AvatarFallback>
            </Avatar>
            <div className="mt-4 text-lg font-bold">Alex Kim</div>
            <div className="text-sm text-muted-foreground">Full-stack Engineer</div>
            <div className="mt-4 flex flex-wrap justify-center gap-1">
              {["Python", "TypeScript", "Rust", "SQL"].map((l) => <Badge key={l} variant="secondary">{l}</Badge>)}
            </div>
            <div className="mt-6 w-full space-y-2 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground"><Mail className="h-4 w-4" /> alex@codepilot.ai</div>
              <div className="flex items-center gap-2 text-muted-foreground"><MapPin className="h-4 w-4" /> Seoul, South Korea</div>
              <div className="flex items-center gap-2 text-muted-foreground"><Github className="h-4 w-4" /> github.com/alexkim</div>
            </div>
            <div className="mt-6 grid w-full grid-cols-3 gap-2 text-center">
              <Stat label="Reviews" value="148" />
              <Stat label="Streak" value="31" />
              <Stat label="Score" value="8.4k" />
            </div>
          </div>
        </Card>

        <div className="space-y-4 lg:col-span-2">
          <Card className="border-border/60 bg-card p-6">
            <div className="mb-4 text-sm font-semibold">Edit profile</div>
            <div className="grid gap-4 md:grid-cols-2">
              <div><Label>Name</Label><Input defaultValue="Alex Kim" className="mt-1.5" /></div>
              <div><Label>Email</Label><Input defaultValue="alex@codepilot.ai" className="mt-1.5" /></div>
              <div><Label>Skill Level</Label><Input defaultValue="Advanced" className="mt-1.5" /></div>
              <div><Label>Preferred Language</Label><Input defaultValue="Python" className="mt-1.5" /></div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline">Cancel</Button>
              <Button className="gradient-brand text-primary-foreground">Save changes</Button>
            </div>
          </Card>

          <Card className="border-border/60 bg-card p-6">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold"><Sparkles className="h-4 w-4 text-warning" /> Achievements</div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {BADGES.map((b) => (
                <div key={b.name} className="rounded-xl border border-border/60 bg-secondary/30 p-3 text-center">
                  <div className="mx-auto grid h-10 w-10 place-items-center rounded-xl gradient-brand">
                    <Sparkles className="h-5 w-5 text-primary-foreground" />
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

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border/60 bg-secondary/30 p-2">
      <div className="text-lg font-bold">{value}</div>
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}