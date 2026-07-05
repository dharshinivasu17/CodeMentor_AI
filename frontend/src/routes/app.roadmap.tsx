import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { LANGUAGES, ROADMAP_WEEKS } from "@/data/dummy";
import { Sparkles, CalendarCheck, Loader2 } from "lucide-react";
import { postRoadmap } from "@/services/api";
import { toast } from "sonner";

export const Route = createFileRoute("/app/roadmap")({
  head: () => ({ meta: [{ title: "Learning Roadmap — CodePilot AI" }] }),
  component: RoadmapPage,
});

function RoadmapPage() {
  const [level, setLevel] = useState("Intermediate");
  const [lang, setLang] = useState("Python");
  const [company, setCompany] = useState("Google");
  const [hours, setHours] = useState([3]);
  const [weeks, setWeeks] = useState(ROADMAP_WEEKS);
  const [loading, setLoading] = useState(false);

  const regenerate = async () => {
    setLoading(true);
    try {
      const res = await postRoadmap({
        level,
        language: lang,
        company,
        hours_per_day: hours[0],
      });
      setWeeks(res.weeks);
      toast.success("Roadmap regenerated");
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Regeneration failed");
    } finally {
      setLoading(false);
    }
  };

  const total = weeks.flatMap((w) => w.tasks).length;
  const done = weeks.flatMap((w) => w.tasks).filter((t) => t.done).length;
  const pct = Math.round((done / total) * 100);

  return (
    <div className="min-w-0">
      <PageHeader title="Personalized Learning Roadmap" subtitle="Weekly plans tailored to your goals and pace." />
      <div className="space-y-6 p-4 md:p-8">
        <Card className="border-border/60 bg-card p-5">
          <div className="grid gap-4 md:grid-cols-4">
            <Field label="Skill Level" value={level} setValue={setLevel} options={["Beginner", "Intermediate", "Advanced"]} />
            <Field label="Language" value={lang} setValue={setLang} options={[...LANGUAGES]} />
            <Field label="Target Company" value={company} setValue={setCompany} options={["Google", "Meta", "Amazon", "Netflix", "Any"]} />
            <div>
              <div className="mb-1.5 text-xs font-medium text-muted-foreground">Hours per day: <span className="text-foreground font-semibold">{hours[0]}h</span></div>
              <Slider value={hours} onValueChange={setHours} min={1} max={8} step={1} />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="text-xs text-muted-foreground">Estimated completion: <span className="text-foreground font-semibold">6 weeks</span></div>
            <Button className="gradient-brand text-primary-foreground" onClick={regenerate} disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Regenerate roadmap
            </Button>
          </div>
        </Card>

        <Card className="border-border/60 bg-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Overall progress</div>
              <div className="text-xs text-muted-foreground">{done}/{total} tasks completed</div>
            </div>
            <div className="text-2xl font-bold text-primary">{pct}%</div>
          </div>
          <Progress value={pct} className="mt-3 h-2" />
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          {weeks.map((w, wi) => (
            <Card key={w.week} className="border-border/60 bg-card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge className="gradient-brand text-primary-foreground">{w.week}</Badge>
                    <div className="text-base font-semibold">{w.title}</div>
                  </div>
                </div>
                <CalendarCheck className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="mt-4 space-y-2">
                {w.tasks.map((t, ti) => (
                  <label key={t.title} className="flex items-center gap-3 rounded-lg border border-border/60 bg-secondary/30 p-3 text-sm cursor-pointer hover:border-primary/50">
                    <Checkbox
                      checked={t.done}
                      onCheckedChange={(v) => {
                        setWeeks((old) => {
                          const next = old.map((ww) => ({ ...ww, tasks: [...ww.tasks] }));
                          next[wi].tasks[ti] = { ...next[wi].tasks[ti], done: Boolean(v) };
                          return next;
                        });
                      }}
                    />
                    <span className={t.done ? "line-through text-muted-foreground" : ""}>{t.title}</span>
                  </label>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, setValue, options }: { label: string; value: string; setValue: (v: string) => void; options: string[] }) {
  return (
    <div>
      <div className="mb-1.5 text-xs font-medium text-muted-foreground">{label}</div>
      <Select value={value} onValueChange={setValue}>
        <SelectTrigger className="border-border/60"><SelectValue /></SelectTrigger>
        <SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
      </Select>
    </div>
  );
}