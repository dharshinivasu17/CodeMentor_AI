import { useMemo } from "react";
import { Copy, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export function CodeEditor({
  value,
  onChange,
  language,
  height = "60vh",
  readOnly = false,
}: {
  value: string;
  onChange?: (v: string) => void;
  language: string;
  height?: string;
  readOnly?: boolean;
}) {
  const lines = useMemo(() => value.split("\n"), [value]);

  return (
    <div className="rounded-2xl border border-border/60 bg-[#0b1120] overflow-hidden shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between border-b border-border/60 bg-[#0f172a] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-500/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <span className="h-3 w-3 rounded-full bg-green-500/80" />
          </div>
          <Badge variant="secondary" className="ml-2 font-mono text-[10px]">
            {language}
          </Badge>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => {
              navigator.clipboard.writeText(value);
              toast.success("Code copied");
            }}
          >
            <Copy className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7">
            <Maximize2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
      <div className="relative flex overflow-hidden" style={{ height }}>
        <div
          aria-hidden
          className="select-none border-r border-border/40 bg-[#0b1120] px-3 py-4 text-right font-mono text-xs leading-6 text-muted-foreground/60 overflow-hidden"
        >
          {lines.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <textarea
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          readOnly={readOnly}
          spellCheck={false}
          className="flex-1 resize-none bg-transparent px-4 py-4 font-mono text-sm leading-6 text-slate-100 outline-none scrollbar-thin"
          style={{ fontFamily: "var(--font-mono)" }}
        />
      </div>
    </div>
  );
}