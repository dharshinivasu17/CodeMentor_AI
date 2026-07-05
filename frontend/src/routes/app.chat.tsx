import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CHAT_HISTORY, SUGGESTED_PROMPTS } from "@/data/dummy";
import { Plus, Send, Sparkles, Trash2, RefreshCw, Copy, User } from "lucide-react";
import { toast } from "sonner";
import { postChat } from "@/services/api";

export const Route = createFileRoute("/app/chat")({
  head: () => ({ meta: [{ title: "AI Chat — CodePilot AI" }] }),
  component: ChatPage,
});

type Msg = { role: "user" | "ai"; content: string };

function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = async (text: string) => {
    if (!text.trim()) return;
    const history = messages;
    setMessages((m) => [...m, { role: "user", content: text }]);
    setInput("");
    setTyping(true);
    try {
      const res = await postChat({ message: text, history });
      setMessages((m) => [...m, { role: "ai", content: res.reply }]);
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Chat failed");
    } finally {
      setTyping(false);
    }
  };

  return (
    <div className="flex min-w-0 flex-col" style={{ height: "calc(100vh - 4rem)" }}>
      <PageHeader title="AI Chat Mentor" subtitle="Ask anything about code, DSA, or system design." />
      <div className="grid flex-1 min-h-0 grid-cols-1 md:grid-cols-[280px_minmax(0,1fr)]">
        {/* Conversation list */}
        <aside className="hidden border-r border-border/60 bg-sidebar/50 md:flex md:flex-col">
          <div className="p-3">
            <Button size="sm" className="w-full gradient-brand text-primary-foreground" onClick={() => setMessages([])}>
              <Plus className="mr-1.5 h-3.5 w-3.5" /> New chat
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto scrollbar-thin px-2 pb-4">
            {CHAT_HISTORY.map((c) => (
              <div key={c.id} className="group flex items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-secondary/60">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm">{c.title}</div>
                  <div className="text-[10px] text-muted-foreground">{c.updated}</div>
                </div>
                <button
                  onClick={() => toast.success("Chat deleted")}
                  className="opacity-0 transition-opacity group-hover:opacity-100 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </aside>

        {/* Chat main */}
        <div className="flex min-h-0 flex-col">
          <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin p-4 md:p-8">
            {messages.length === 0 ? (
              <div className="mx-auto max-w-2xl text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl gradient-brand shadow-xl shadow-primary/30">
                  <Sparkles className="h-6 w-6 text-primary-foreground" />
                </div>
                <h2 className="mt-4 text-2xl font-bold">How can I help you today?</h2>
                <p className="mt-1 text-sm text-muted-foreground">Try one of these suggested prompts:</p>
                <div className="mt-6 grid gap-2 md:grid-cols-2">
                  {SUGGESTED_PROMPTS.map((p) => (
                    <button
                      key={p}
                      onClick={() => send(p)}
                      className="rounded-xl border border-border/60 bg-card p-4 text-left text-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mx-auto flex max-w-3xl flex-col gap-6">
                {messages.map((m, i) => (
                  <div key={i} className="flex gap-3">
                    <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${m.role === "user" ? "bg-secondary" : "gradient-brand"}`}>
                      {m.role === "user" ? <User className="h-4 w-4" /> : <Sparkles className="h-4 w-4 text-primary-foreground" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-muted-foreground">{m.role === "user" ? "You" : "CodePilot AI"}</div>
                      <div className="mt-1 text-sm leading-relaxed whitespace-pre-wrap">{renderMarkdown(m.content)}</div>
                      {m.role === "ai" && (
                        <div className="mt-2 flex gap-1">
                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => { navigator.clipboard.writeText(m.content); toast.success("Copied"); }}>
                            <Copy className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => toast.success("Regenerating…")}>
                            <RefreshCw className="h-3 w-3" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {typing && (
                  <div className="flex gap-3">
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg gradient-brand">
                      <Sparkles className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <div className="flex items-center gap-1 pt-2">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: "0ms" }} />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: "150ms" }} />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="border-t border-border/60 bg-background/60 p-4 backdrop-blur">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="mx-auto flex max-w-3xl items-center gap-2"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask your AI mentor anything…"
                className="h-12 rounded-2xl border-border/60 bg-card/60 px-5"
              />
              <Button type="submit" size="icon" className="h-12 w-12 rounded-2xl gradient-brand text-primary-foreground">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function renderMarkdown(text: string) {
  // Minimal markdown-ish rendering: code fences → highlighted block, **bold**.
  const parts = text.split(/```(\w+)?\n([\s\S]*?)```/);
  const nodes: React.ReactNode[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    const prose = parts[i];
    if (prose)
      nodes.push(
        <span key={`p${i}`} dangerouslySetInnerHTML={{ __html: prose.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") }} />
      );
    if (parts[i + 2] !== undefined) {
      nodes.push(
        <pre key={`c${i}`} className="my-3 overflow-x-auto rounded-lg bg-[#0b1120] p-4 font-mono text-xs text-slate-100">
          {parts[i + 2]}
        </pre>
      );
    }
  }
  return nodes;
}