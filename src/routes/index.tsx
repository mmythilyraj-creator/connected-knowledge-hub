import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeOff, KeyRound, Loader2, Lock, Mail, Network } from "lucide-react";
import { Logo } from "@/components/bankx/Logo";
import networkPanelAsset from "@/assets/login-network-panel.png.asset.json";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sign in · BANKX Connected Intelligence" },
      { name: "description", content: "Sign in to BANKX Connected Intelligence." },
      { property: "og:title", content: "Sign in · BANKX Connected Intelligence" },
      { property: "og:description", content: "Connected banking knowledge for BANKX teams." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Login,
});

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("stevens.j@bankx.com");
  const [password, setPassword] = useState("");

  const submit = (): void => {
    if (email.trim().length === 0 || password.length === 0) {
      toast.error("Enter your work email and password");
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      void navigate({ to: "/dashboard" });
    }, 700);
  };

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1.15fr_1fr]">
      <section className="relative hidden overflow-hidden border-r border-border bg-sidebar lg:block">
        <img
          src={networkPanelAsset.url}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-sidebar via-sidebar/88 to-sidebar/40" />
        <div className="absolute inset-0 bg-linear-to-t from-sidebar/95 via-sidebar/25 to-sidebar/55" />
        <div className="relative flex h-full flex-col justify-between p-12 text-sidebar-foreground">
          <Logo inverse />
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <Network className="size-3.5" /> Banking intelligence
            </span>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.12] xl:text-5xl 2xl:text-6xl">
              <span className="block whitespace-nowrap">
                One bank. <span className="text-signal">Connected</span>
              </span>
              <span className="text-signal">knowledge.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-sidebar-foreground/80">
              Domains, applications and evidence in one view.
            </p>
          </div>
          <p className="text-xs text-sidebar-foreground/65">© BANKX · Internal use only</p>
        </div>
      </section>

      <section className="relative flex items-center justify-center bg-aurora px-6 py-12">
        <div className="w-full max-w-md rounded-lg border border-border bg-card p-6 shadow-emboss sm:p-8">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          <h2 className="font-display text-3xl font-semibold">Welcome back</h2>
          <p className="mt-2 text-sm text-muted-foreground">Sign in to BANKX.</p>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              submit();
            }}
            className="mt-8 space-y-5"
          >
            <div className="space-y-2">
              <Label htmlFor="email">Username or work email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                  }}
                  className="h-12 rounded-xl pl-10"
                  autoComplete="username"
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  onClick={() => {
                    toast.info("A reset link will be sent to your work email.");
                  }}
                  className="h-auto p-0 text-xs"
                >
                  Forgot password?
                </Button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                  }}
                  className="h-12 rounded-xl px-10"
                  autoComplete="current-password"
                  placeholder="••••••••"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setShowPassword((shown) => !shown);
                  }}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1 top-1/2 size-8 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </Button>
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <Checkbox defaultChecked /> Remember me on this device
            </label>
            <Button
              type="submit"
              disabled={loading}
              className="h-12 w-full rounded-full bg-signal text-base font-semibold shadow-glow"
            >
              {loading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <>
                  Sign in <ArrowRight className="size-4" />
                </>
              )}
            </Button>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <div className="h-px flex-1 bg-border" />
              or
              <div className="h-px flex-1 bg-border" />
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                void navigate({ to: "/dashboard" });
              }}
              className="h-12 w-full rounded-full"
            >
              <KeyRound className="size-4" /> Continue with Enterprise SSO
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
