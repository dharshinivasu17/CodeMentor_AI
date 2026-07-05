import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, EyeOff, Github, Chrome } from "lucide-react";
import { AuthLayout } from "@/components/auth-layout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

export const Route = createFileRoute("/register")({ component: RegisterPage });

function RegisterPage() {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();
  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start reviewing code with AI in under a minute."
      footer={<>Already have an account? <Link to="/login" className="text-primary font-medium">Log in</Link></>}
    >
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Account created");
          navigate({ to: "/app/dashboard" });
        }}
      >
        <div className="grid grid-cols-2 gap-2">
          <Button type="button" variant="outline" className="border-border/60"><Chrome className="mr-2 h-4 w-4" /> Google</Button>
          <Button type="button" variant="outline" className="border-border/60"><Github className="mr-2 h-4 w-4" /> GitHub</Button>
        </div>
        <div className="flex items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-xs text-muted-foreground">or</span>
          <Separator className="flex-1" />
        </div>
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" required placeholder="Ada Lovelace" className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" required placeholder="you@dev.io" className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="pw">Password</Label>
          <div className="relative mt-1.5">
            <Input id="pw" type={show ? "text" : "password"} required placeholder="At least 8 characters" />
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">Must contain 8+ characters, one number & one symbol.</p>
        </div>
        <Button type="submit" className="w-full gradient-brand text-primary-foreground">Create account</Button>
      </form>
    </AuthLayout>
  );
}