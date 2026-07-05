import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { LANGUAGES, INTERVIEW_QUESTIONS } from "@/data/dummy";
import { Sparkles, Lightbulb, Code2, Loader2 } from "lucide-react";
import { postInterview, type InterviewQuestion } from "@/services/api";
import { toast } from "sonner";

export const Route = createFileRoute("/app/interview")({
  head: () => ({ meta: [{ title: "Interview Prep — CodePilot AI" }] }),
  component: InterviewPage,
});

const COMPANIES = ["Google", "Meta", "Amazon", "Netflix", "Microsoft", "Apple"];
const DIFFICULTIES = ["Easy", "Medium", "Hard"];
const TOPICS = ["Arrays", "Strings", "Trees", "Graphs", "Dynamic Programming", "System Design"];

function InterviewPage() {
  const [lang, setLang] = useState("Python");
  const [company, setCompany] = useState("Google");
  const [difficulty, setDifficulty] = useState("Medium");
  const [topic, setTopic] = useState("Arrays");
  const [questions, setQuestions] = useState<InterviewQuestion[]>(
    INTERVIEW_QUESTIONS as unknown as InterviewQuestion[],
  );
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const res = await postInterview({ language: lang, company, difficulty, topic });
      setQuestions(res.questions);
      toast.success("Fresh questions generated");
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Generation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-w-0">
      <PageHeader
        title="Interview Preparation"
        subtitle="Curated coding, MCQ, HR and system design questions — tailored to you."
      />
      <div className="space-y-6 p-4 md:p-8">
        <Card className="border-border/60 bg-card p-5">
          <div className="grid gap-3 md:grid-cols-4">
            <Field label="Language" value={lang} setValue={setLang} options={[...LANGUAGES]} />
            <Field label="Company" value={company} setValue={setCompany} options={COMPANIES} />
            <Field label="Difficulty" value={difficulty} setValue={setDifficulty} options={DIFFICULTIES} />
            <Field label="Topic" value={topic} setValue={setTopic} options={TOPICS} />
          </div>
          <div className="mt-4 flex justify-end">
            <Button className="gradient-brand text-primary-foreground" onClick={generate} disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Generate questions
            </Button>
          </div>
        </Card>

        <Tabs defaultValue="coding" className="w-full">
          <TabsList className="bg-secondary/40">
            <TabsTrigger value="coding">Coding</TabsTrigger>
            <TabsTrigger value="mcq">MCQs</TabsTrigger>
            <TabsTrigger value="hr">HR</TabsTrigger>
            <TabsTrigger value="behavioral">Behavioral</TabsTrigger>
            <TabsTrigger value="system">System Design</TabsTrigger>
          </TabsList>

          <TabsContent value="coding" className="mt-4">
            <div className="grid gap-4 md:grid-cols-2">
              {questions.map((q) => (
                <Card key={q.id} className="border-border/60 bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/10">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{q.company}</Badge>
                    <Badge className={q.difficulty === "Hard" ? "bg-destructive" : q.difficulty === "Medium" ? "bg-warning" : "bg-success"}>
                      {q.difficulty}
                    </Badge>
                  </div>
                  <div className="mt-3 text-base font-semibold">{q.title}</div>
                  <div className="text-xs text-muted-foreground">{q.topic}</div>
                  <p className="mt-3 text-sm text-foreground/85">{q.prompt}</p>
                  <div className="mt-3 rounded-lg bg-secondary/40 p-2 font-mono text-[11px]">
                    {q.complexity}
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button size="sm" variant="outline"><Lightbulb className="mr-1.5 h-3.5 w-3.5" /> Hint</Button>
                    <Button size="sm" className="gradient-brand text-primary-foreground"><Code2 className="mr-1.5 h-3.5 w-3.5" /> Solve</Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="mcq" className="mt-4">
            <Card className="border-border/60 bg-card p-6">
              <div className="text-sm font-semibold">Q1. Which of these has O(1) average lookup?</div>
              <div className="mt-4 space-y-2">
                {["Array", "Linked List", "Hash Map", "Binary Tree"].map((opt, i) => (
                  <label key={opt} className="flex cursor-pointer items-center gap-3 rounded-lg border border-border/60 bg-secondary/30 p-3 text-sm hover:border-primary/50">
                    <input type="radio" name="q1" className="accent-primary" defaultChecked={i === 2} />
                    {opt}
                  </label>
                ))}
              </div>
              <div className="mt-4 flex justify-end">
                <Button className="gradient-brand text-primary-foreground">Next</Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="hr" className="mt-4">
            <div className="grid gap-3 md:grid-cols-2">
              {["Why do you want to join us?", "Where do you see yourself in 5 years?", "Tell me about a failure and what you learned.", "How do you handle conflict?"].map((q) => (
                <Card key={q} className="border-border/60 bg-card p-5">
                  <div className="text-sm">{q}</div>
                  <Button variant="link" size="sm" className="mt-2 p-0 text-primary">See sample answer →</Button>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="behavioral" className="mt-4">
            <div className="grid gap-3 md:grid-cols-2">
              {["Describe a time you led a team through change.", "Tell me about a project you're most proud of.", "How do you prioritize tasks?", "Give an example of a hard technical decision."].map((q) => (
                <Card key={q} className="border-border/60 bg-card p-5">
                  <div className="text-sm">{q}</div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="system" className="mt-4">
            <div className="grid gap-3 md:grid-cols-2">
              {["Design a URL shortener", "Design Twitter's timeline", "Design a distributed cache", "Design an API rate limiter"].map((q) => (
                <Card key={q} className="border-border/60 bg-card p-5">
                  <div className="text-sm font-semibold">{q}</div>
                  <div className="mt-2 text-xs text-muted-foreground">Includes: requirements, high-level design, deep dive, trade-offs.</div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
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