import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertTriangle } from "lucide-react";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/app/settings")({
  head: () => ({ meta: [{ title: "Settings — CodePilot AI" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const [dark, setDark] = useState(true);
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);
  return (
    <div className="min-w-0">
      <PageHeader title="Settings" subtitle="Preferences, account, and privacy." />
      <div className="grid gap-4 p-4 md:p-8 lg:grid-cols-2">
        <Card className="border-border/60 bg-card p-6">
          <div className="mb-4 text-sm font-semibold">Appearance</div>
          <Row label="Dark mode" desc="Use the Neo Developer dark theme.">
            <Switch checked={dark} onCheckedChange={setDark} />
          </Row>
          <Row label="Language" desc="Interface language.">
            <Select defaultValue="en">
              <SelectTrigger className="w-40 border-border/60"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="hi">हिन्दी</SelectItem>
                <SelectItem value="ja">日本語</SelectItem>
              </SelectContent>
            </Select>
          </Row>
        </Card>

        <Card className="border-border/60 bg-card p-6">
          <div className="mb-4 text-sm font-semibold">Notifications</div>
          <Row label="Weekly report" desc="Get a summary of your progress every Monday."><Switch defaultChecked /></Row>
          <Row label="Product updates" desc="News about new features."><Switch defaultChecked /></Row>
          <Row label="Community digest" desc="Top questions and answers."><Switch /></Row>
        </Card>

        <Card className="border-border/60 bg-card p-6">
          <div className="mb-4 text-sm font-semibold">API Key</div>
          <Label>Personal API key</Label>
          <div className="mt-1.5 flex gap-2">
            <Input value="sk-cp-•••••••••••••••••" readOnly className="font-mono" />
            <Button variant="outline">Rotate</Button>
          </div>
          <div className="mt-2 text-xs text-muted-foreground">Use this key to integrate CodePilot with your CI/CD.</div>
        </Card>

        <Card className="border-border/60 bg-card p-6">
          <div className="mb-4 text-sm font-semibold">Privacy</div>
          <Row label="Share anonymized code" desc="Helps improve the AI (never shared publicly)."><Switch /></Row>
          <Row label="Show me in leaderboard" desc="Publicly display your rank."><Switch defaultChecked /></Row>
        </Card>

        <Card className="border-destructive/40 bg-destructive/5 p-6 lg:col-span-2">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-destructive">
            <AlertTriangle className="h-4 w-4" /> Danger zone
          </div>
          <p className="text-sm text-muted-foreground">Deleting your account is permanent and cannot be undone.</p>
          <Button variant="destructive" className="mt-4">Delete account</Button>
        </Card>
      </div>
    </div>
  );
}

function Row({ label, desc, children }: { label: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-border/50 py-3 last:border-b-0">
      <div className="min-w-0 pr-4">
        <div className="text-sm font-medium">{label}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}