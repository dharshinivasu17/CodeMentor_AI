import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { CodeEditor } from "@/components/code-editor";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Sparkles, Wand2, Bug, Zap, Gauge, FlaskConical, FileText, MessageSquare, Copy, Download, X } from "lucide-react";
import { LANGUAGES, SAMPLE_CODE, MOCK_AI_REVIEW } from "@/data/dummy";
import { toast } from "sonner";
import { postReview, postExplain } from "@/services/api";

export const Route = createFileRoute("/app/mentor")({
  head: () => ({ meta: [{ title: "AI Mentor — CodePilot AI" }] }),
  component: MentorPage,
});

const ACTIONS = [
  { key: "review", label: "Review Code", icon: Sparkles },
  { key: "explain", label: "Explain Code", icon: MessageSquare },
  { key: "debug", label: "Debug Code", icon: Bug },
  { key: "optimize", label: "Optimize Code", icon: Zap },
  { key: "complexity", label: "Analyze Complexity", icon: Gauge },
  { key: "tests", label: "Generate Tests", icon: FlaskConical },
  { key: "docs", label: "Generate Docs", icon: FileText },
  { key: "comments", label: "Add Comments", icon: Wand2 },
];

function MentorPage() {
  const [language, setLanguage] = useState<string>("Python");
  const [code, setCode] = useState<string>(SAMPLE_CODE.Python);
  const [output, setOutput] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [timeC, setTimeC] = useState<string>("O(n)");
  const [spaceC, setSpaceC] = useState<string>("O(n)");

  const run = async (actionKey: string, label: string) => {
    if (!code.trim()) {
      toast.error("Write some code first");
      return;
    }
    setLoading(true);
    setOutput("");
    try {
      if (actionKey === "explain") {
        const res = await postExplain({ code, language });
        setOutput(res.explanation);
      } else {
        const res = await postReview({ code, language, action: actionKey });
        setOutput(res.output);
        if (res.time_complexity) setTimeC(res.time_complexity);
        if (res.space_complexity) setSpaceC(res.space_complexity);
      }
      toast.success(`AI ${label} complete`);
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "AI request failed");
      setOutput(MOCK_AI_REVIEW);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-w-0">
      <PageHeader
        title="AI Coding Mentor"
        subtitle="Paste code, pick an action, and let the AI mentor guide you."
        actions={
          <Select
            value={language}
            onValueChange={(v) => {
              setLanguage(v);
              setCode(SAMPLE_CODE[v] ?? "");
            }}
          >
            <SelectTrigger className="w-40 border-border/60">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LANGUAGES.map((l) => (
                <SelectItem key={l} value={l}>{l}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        }
      />

      <div className="grid gap-4 p-4 md:p-8 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-3">
          <CodeEditor value={code} onChange={setCode} language={language} height="55vh" />
          <div className="flex flex-wrap gap-2">
            {ACTIONS.map((a) => (
              <Button key={a.key} variant="outline" size="sm" className="border-border/60" disabled={loading} onClick={() => run(a.key, a.label)}>
                <a.icon className="mr-1.5 h-3.5 w-3.5" />
                {a.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Output */}
        <Card className="border-border/60 bg-card p-4 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <div className="text-sm font-semibold">AI Output</div>
            </div>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="h-7 w-7" disabled={!output} onClick={() => { navigator.clipboard.writeText(output); toast.success("Copied"); }}>
                <Copy className="h-3.5 w-3.5" />
              </Button>
              <Button variant="ghost" size="icon" className="h-7 w-7" disabled={!output} onClick={() => toast.success("Report downloaded")}>
                <Download className="h-3.5 w-3.5" />
              </Button>
              <Button variant="ghost" size="icon" className="h-7 w-7" disabled={!output} onClick={() => setOutput("")}>
                <X className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="rounded-lg bg-secondary/40 p-2 text-center">
              <div className="text-[10px] text-muted-foreground">Time</div>
              <div className="font-mono text-sm font-bold text-primary">{timeC}</div>
            </div>
            <div className="rounded-lg bg-secondary/40 p-2 text-center">
              <div className="text-[10px] text-muted-foreground">Space</div>
              <div className="font-mono text-sm font-bold text-accent">{spaceC}</div>
            </div>
          </div>
          <div className="h-[52vh] overflow-y-auto scrollbar-thin rounded-lg bg-[#0b1120] p-4">
            {loading ? (
              <div className="space-y-3">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <div className="flex items-center gap-2 pt-2 text-xs text-primary">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> AI thinking…
                </div>
              </div>
            ) : output ? (
              <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-100">{output}</pre>
            ) : (
              <div className="grid h-full place-items-center text-center">
                <div>
                  <Sparkles className="mx-auto h-8 w-8 text-primary opacity-50" />
                  <div className="mt-3 text-sm text-muted-foreground">Pick an action to see AI insights here.</div>
                  <div className="mt-1 text-xs text-muted-foreground/70">Suggestions · Complexity · Optimized code · Warnings</div>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}