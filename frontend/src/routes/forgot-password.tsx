import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth-layout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/forgot-password")({ component: ForgotPasswordPage });

function ForgotPasswordPage() {
  return (
    <AuthLayout
      title="Reset your password"
      subtitle="We'll send you a magic link to reset your password."
      footer={<>Remembered? <Link to="/login" className="text-primary font-medium">Log in</Link></>}
    >
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Reset link sent — check your inbox.");
        }}
      >
        <div>
          <Label htmlFor="email">Email address</Label>
          <Input id="email" type="email" required placeholder="you@dev.io" className="mt-1.5" />
        </div>
        <Button type="submit" className="w-full gradient-brand text-primary-foreground">Send reset link</Button>
      </form>
    </AuthLayout>
  );
}