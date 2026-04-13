import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center p-6">
      <main className="w-full max-w-4xl rounded-2xl border bg-card p-8 md:p-12">
        <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground">
          <ShieldCheck className="size-3.5" />
          Cybersecurity + Compliance for Dental Organizations
        </div>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">
          Digital Doorways
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          The official operational dashboard that helps dental groups and DSOs manage risk
          at every digital doorway, with practical workflows, accountability, and instant
          document generation.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Open dashboard
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-lg border px-4 py-2 text-sm font-medium"
          >
            Sign in
          </Link>
        </div>
      </main>
    </div>
  );
}
