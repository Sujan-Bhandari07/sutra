import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { ArrowRight, CalendarDays, Mail } from "lucide-react";
import { InstagramIcon } from "../components/ui/brand-icons";
import { Logo } from "../components/ui/Logo";

const integrations: { Icon: ComponentType<SVGProps<SVGSVGElement>>; title: string; description: string }[] = [
  { Icon: Mail, title: "Gmail", description: "Draft, find, and reply to email" },
  { Icon: CalendarDays, title: "Google Calendar", description: "Find time and coordinate meetings" },
  { Icon: InstagramIcon, title: "Instagram", description: "Create and review social posts" },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Logo />
        <Link href="/login" className="inline-flex h-9 items-center gap-2 rounded-lg border border-border px-3.5 text-sm transition-colors hover:bg-elevated">Sign in <ArrowRight className="size-4" /></Link>
      </nav>
      <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:pb-36 lg:pt-28">
        <div>
          <p className="mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-secondary"><span className="h-px w-8 bg-primary" /> Your work, in one conversation</p>
          <h1 className="max-w-3xl font-editorial text-5xl leading-[0.98] tracking-tight sm:text-6xl lg:text-[78px]">Make space for <span className="italic text-primary">meaningful work.</span></h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-secondary sm:text-lg">Sutra brings your inbox, calendar, and social publishing into a focused AI workspace. Describe the task, review the plan, and stay in control.</p>
          <div className="mt-9 flex flex-wrap items-center gap-3"><Link href="/login" className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-on-primary transition-colors hover:bg-primary-hover">Get started <ArrowRight className="size-4" /></Link><Link href="/chat" className="inline-flex h-11 items-center rounded-lg border border-border px-5 text-sm transition-colors hover:bg-elevated">Explore workspace</Link></div>
          <p className="mt-5 text-xs text-muted">You approve every external action before it runs.</p>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-[0_24px_80px_rgba(20,20,16,0.12)] sm:p-7">
          <div className="mb-6 flex items-center justify-between"><div><p className="text-sm font-medium">Your productivity agents</p><p className="mt-1 text-xs text-muted">One workspace. Connected tools.</p></div><span className="text-xs text-success">Ready</span></div>
          <div className="divide-y divide-border">
            {integrations.map(({ Icon, title, description }) => <div key={title} className="flex items-center gap-4 py-4"><div className="grid size-10 place-items-center rounded-lg bg-elevated text-primary"><Icon className="size-5" /></div><div><p className="text-sm font-medium">{title}</p><p className="mt-1 text-xs text-secondary">{description}</p></div><ArrowRight className="ml-auto size-4 text-muted" /></div>)}
          </div>
          <div className="mt-5 rounded-xl bg-soft-accent p-4"><p className="text-xs text-secondary">Sutra assistant</p><p className="mt-2 text-sm leading-6">“I found two open times next week. Want me to draft an invite for Tuesday at 10?”</p><div className="mt-3 inline-flex rounded-md border border-primary/30 px-3 py-1.5 text-xs text-primary">Review action</div></div>
        </div>
      </section>
      <footer className="relative border-t border-border/70 px-6 py-6 text-center text-xs text-muted-foreground">Thoughtful automation, with you in control.</footer>
    </main>
  );
}
