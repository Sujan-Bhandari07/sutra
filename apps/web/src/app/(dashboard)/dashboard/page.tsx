"use client";

import Link from "next/link";
import { ArrowRight, Bot, MessageSquare, Plug } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { AgentAvatar } from "@/components/agents/AgentAvatar";
import { useAppStore } from "@/store/app-store";

export default function DashboardPage() {
  const user = useAppStore((state) => state.user);
  const agents = useAppStore((state) => state.agents);
  const conversations = useAppStore((state) => state.conversations);
  const integrations = useAppStore((state) => state.integrations);
  const connected = integrations.filter((integration) => integration.connected);
  const recent = conversations.slice(0, 4);

  return (
    <PageShell title="Overview" subtitle={user ? `Good to see you, ${user.name.split(" ")[0]}.` : "Your workspace"} width="max-w-6xl">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <section className="min-w-0">
          <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">Start something</p>
              <h2 className="mt-2 font-editorial text-3xl tracking-tight">What would you like to work on?</h2>
            </div>
            <Link href="/chat" className="inline-flex h-9 shrink-0 items-center gap-2 rounded-md bg-primary px-3.5 text-sm font-medium text-on-primary hover:bg-primary-hover">
              Open chat <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-7">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-medium">Recent conversations</h3>
              {recent.length > 0 && <Link href="/chat" className="text-xs text-secondary hover:text-foreground">View chat</Link>}
            </div>
            {recent.length ? (
              <div className="divide-y divide-border">
                {recent.map((conversation) => (
                  <Link key={conversation.id} href="/chat" onClick={() => useAppStore.getState().selectConversation(conversation.id)} className="group flex items-center gap-3 py-3.5">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-elevated text-secondary"><MessageSquare className="size-4" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{conversation.title}</span>
                      <span className="mt-0.5 block text-xs text-muted">{new Date(conversation.updatedAt).toLocaleString()}</span>
                    </span>
                    <ArrowRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-8 text-sm text-secondary">No conversations yet. Start a new chat when you're ready.</div>
            )}
          </div>

          <div className="mt-9">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-medium">Your agents</h3>
              <Link href="/agents" className="text-xs text-secondary hover:text-foreground">Manage agents</Link>
            </div>
            {agents.length ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {agents.slice(0, 4).map((agent) => (
                  <article key={agent.id} className="flex items-center gap-3 border-l-2 border-primary/40 py-3 pl-4">
                    <AgentAvatar name={agent.name} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{agent.name}</p>
                      <p className="mt-0.5 truncate text-xs text-muted">{agent.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <Link href="/agents/create" className="flex items-center gap-3 border-l-2 border-primary/40 py-3 pl-4 text-sm text-secondary hover:text-foreground">
                <Bot className="size-4 text-primary" /> Create your first agent
              </Link>
            )}
          </div>
        </section>

        <aside className="lg:border-l lg:border-border lg:pl-7">
          <h3 className="text-sm font-medium">Connections</h3>
          <div className="mt-3 divide-y divide-border">
            {integrations.length ? integrations.map((integration) => (
              <div key={integration.tool} className="flex items-center justify-between py-3">
                <span className="text-sm capitalize">{integration.tool === "googlecalendar" ? "Google Calendar" : integration.tool}</span>
                <span className={integration.connected ? "text-xs text-success" : "text-xs text-muted"}>{integration.connected ? "Connected" : "Not connected"}</span>
              </div>
            )) : (
              <p className="py-3 text-sm text-muted">Integration status is loading.</p>
            )}
          </div>
          <Link href="/integrations" className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-primary"><Plug className="size-3.5" /> Manage integrations</Link>
          <div className="mt-8 border-t border-border pt-5">
            <p className="text-xs text-muted">{agents.length} agent{agents.length === 1 ? "" : "s"} · {connected.length} connected account{connected.length === 1 ? "" : "s"}</p>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
