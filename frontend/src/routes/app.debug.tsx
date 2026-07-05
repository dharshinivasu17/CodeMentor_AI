import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle, Bug, CheckCircle2, ShieldCheck, Copy } from "lucide-react";
import { toast } from "sonner";
import { postDebug, type DebugResponse } from "@/services/api";

export const Route = createFileRoute("/app/debug")({
  head: () => ({ meta: [{ title: "Debug Assistant — CodePilot AI" }] }),
  component: DebugPage,
});

const PLACEHOLDER = `Traceback (most recent call last):
  File "app.py", line 12, in <module>
    user = get_user(user_id=None)
  File "app.py", line 5, in get_user
    return db.query(User).filter(User.id == user_id).one()
sqlalchemy.exc.NoResultFound: No row was found for one()`;

function DebugPage() {
  const [text, setText] = useState("");
  const [analyzed, setAnalyzed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DebugResponse | null>(null);

  const analyze = async () => {
    if (!text.trim()) return toast.error("Paste an error to analyze");
    setLoading(true);
    setAnalyzed(false);
    try {
      const res = await postDebug({ error: text });
      setResult(res);
      setAnalyzed(true);
      toast.success("AI diagnosis ready");
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-w-0">
      <PageHeader
        title="AI Debug Assistant"
        subtitle="Paste any error, stack trace, or compiler output. Get root cause + a fix."
        actions={
          <Button className="gradient-brand text-primary-foreground" onClick={analyze}>
            <Bug className="mr-2 h-4 w-4" /> Analyze error
          </Button>
        }
      />
      <div className="grid gap-4 p-4 md:p-8 lg:grid-cols-2">
        <Card className="border-border/60 bg-card p-4">
          <div className="mb-2 flex items-center justify-between">
            <div className="text-sm font-semibold">Error input</div>
            <Button variant="ghost" size="sm" onClick={() => setText(PLACEHOLDER)}>Load sample</Button>
          </div>
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your compiler error, runtime exception, or stack trace…"
            className="min-h-[55vh] font-mono text-xs"
          />
        </Card>

        <Card className="border-border/60 bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-sm font-semibold">Diagnosis</div>
            {analyzed && <Badge className="gap-1 bg-warning text-primary-foreground"><AlertTriangle className="h-3 w-3" /> Medium severity</Badge>}
          </div>
          <div className="h-[55vh] overflow-y-auto scrollbar-thin space-y-3">
            {loading ? (
              <>
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-32 w-full" />
              </>
            ) : analyzed ? (
              <>
                <Row icon={AlertTriangle} title="Possible cause" tone="warning" body={result?.cause ?? ""} />
                <Row icon={Bug} title="Root cause analysis" tone="destructive" body={result?.root_cause ?? ""} />
                <Row icon={CheckCircle2} title="Suggested fix" tone="success" body={result?.fix ?? ""} />
                {result?.fixed_code && (
                  <div className="rounded-lg bg-[#0b1120] p-3 font-mono text-xs text-slate-100">
                    <pre>{result.fixed_code}</pre>
                  </div>
                )}
                <Row icon={ShieldCheck} title="Prevention tips" tone="brand-2" body={result?.prevention ?? ""} />
                <div className="pt-2">
                  <div className="text-xs font-semibold mb-1">Similar errors</div>
                  <ul className="text-xs text-muted-foreground list-disc pl-5 space-y-1">
                    {(result?.similar ?? []).map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
                <div className="flex justify-end">
                  <Button variant="outline" size="sm" onClick={() => { navigator.clipboard.writeText(result?.root_cause ?? ""); toast.success("Copied to clipboard"); }}>
                    <Copy className="mr-1.5 h-3 w-3" /> Copy diagnosis
                  </Button>
                </div>
              </>
            ) : (
              <div className="grid h-full place-items-center text-center text-sm text-muted-foreground">
                <div>
                  <Bug className="mx-auto h-8 w-8 text-primary opacity-50" />
                  <div className="mt-3">Paste an error and click <b>Analyze</b> to get instant AI diagnosis.</div>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Row({ icon: Icon, title, body, tone, mono }: { icon: any; title: string; body: string; tone: string; mono?: boolean }) {
  const toneClass: Record<string, string> = {
    warning: "text-warning",
    brand: "text-primary",
    "brand-2": "text-accent",
    success: "text-success",
    destructive: "text-destructive",
  };
  return (
    <div className="rounded-xl border border-border/60 bg-secondary/30 p-3">
      <div className={`mb-1 flex items-center gap-2 text-xs font-semibold ${toneClass[tone] ?? ""}`}>
        <Icon className="h-3.5 w-3.5" /> {title}
      </div>
      <div className={mono ? "font-mono text-xs text-slate-200" : "text-sm text-foreground/90"}>{body}</div>
    </div>
  );
}