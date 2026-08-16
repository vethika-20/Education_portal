import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-on-background">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-outline-variant/30 bg-surface/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 md:px-10">
          <div className="text-2xl font-bold text-primary">EduMind AI</div>
          <div className="hidden items-center gap-8 md:flex text-on-surface-variant">
            <a href="#platform" className="hover:text-primary">Platform</a>
            <a href="#insights" className="hover:text-primary">Insights</a>
            <a href="#pricing" className="hover:text-primary">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="px-4 py-2 text-on-surface-variant hover:text-primary">Sign In</Link>
            <Link href="/login" className="rounded-lg bg-primary px-5 py-2 text-on-primary hover:opacity-90">Get Started</Link>
          </div>
        </div>
      </nav>

      <section className="mx-auto grid min-h-screen max-w-[1440px] grid-cols-1 items-center gap-12 px-4 pb-16 pt-32 md:px-10 lg:grid-cols-2 lg:pt-44">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-outline-variant/40 bg-surface-container px-3 py-1 text-sm text-on-surface-variant">
            <Sparkles className="h-4 w-4 text-tertiary-fixed-dim" />
            Next-Gen Intelligence
          </div>
          <h1 className="mt-6 text-5xl font-bold leading-tight text-on-surface md:text-6xl">
            Smarter Education.
            <br />
            <span className="text-primary">Better Outcomes.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-on-surface-variant">
            Transform academic data into action with AI-powered risk detection, personalized study plans, and real-time performance analytics.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href="/login" className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-6 py-3 text-on-primary">
              Start Free Trial <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/student/dashboard" className="rounded-lg border border-outline-variant bg-surface px-6 py-3 text-on-surface hover:bg-surface-container-low">
              View Platform Demo
            </Link>
          </div>
        </div>

        <div className="card ai-glow p-6">
          <h3 className="text-xl font-semibold text-on-surface">AI Academic Intelligence</h3>
          <p className="mt-2 text-sm text-on-surface-variant">Live insight snapshot</p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-outline-variant/30 bg-surface p-4">
              <p className="text-xs text-on-surface-variant">Academic Health</p>
              <p className="mt-2 text-3xl font-bold text-on-surface">82 / 100</p>
            </div>
            <div className="rounded-xl border border-outline-variant/30 bg-surface p-4">
              <p className="text-xs text-on-surface-variant">Risk Level</p>
              <p className="mt-2 text-3xl font-bold text-secondary">MODERATE</p>
            </div>
          </div>
          <div className="mt-4 rounded-xl border border-outline-variant/30 bg-surface p-4">
            <p className="text-sm text-on-surface-variant">AI Recommendation</p>
            <p className="mt-2 text-sm text-on-surface">Prioritize Mathematics Unit 3 and complete 5 practice problems before your upcoming exam.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
