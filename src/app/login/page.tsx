import { redirect } from "next/navigation";

import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

async function signIn(formData: FormData) {
  "use server";

  if (!hasSupabaseEnv()) {
    redirect("/dashboard");
  }

  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const supabase = await createClient();

  await supabase?.auth.signInWithPassword({ email, password });
  redirect("/dashboard");
}

export default async function LoginPage() {
  if (hasSupabaseEnv()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = (await supabase?.auth.getUser()) ?? { data: { user: null } };

    if (user) {
      redirect("/dashboard");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Sign in to Digital Doorways</CardTitle>
          <CardDescription>
            Manage cybersecurity and compliance operations across your dental organization.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" action={signIn}>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required placeholder="you@dentalgroup.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required />
            </div>
            <Button type="submit" className="w-full">
              Sign in
            </Button>
            {!hasSupabaseEnv() ? (
              <p className="text-xs text-muted-foreground">
                Demo mode is active because Supabase environment variables are not configured.
              </p>
            ) : null}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
