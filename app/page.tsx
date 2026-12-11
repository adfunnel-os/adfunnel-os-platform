import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import LogoutButton from "@/app/components/logout-button";

const stats = [
  { label: "Total Visitors", value: "0", change: "All-time traffic" },
  { label: "Total Clicks", value: "0", change: "Tracked clicks" },
  { label: "Conversions", value: "0", change: "Confirmed leads" },
  { label: "Total Revenue", value: "$0.00", change: "Generated revenue" },
];

const quickActions = [
  { title: "Create Landing Page", description: "Build and manage CPA landing pages.", icon: "＋" },
  { title: "Connect Ad Account", description: "Prepare your Meta Ads integration.", icon: "◎" },
  { title: "Tracking Setup", description: "Configure clicks and conversion tracking.", icon: "⌁" },
  { title: "Connect CPA Network", description: "Prepare postback integrations.", icon: "⇄" },
];

export default async function HomePage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-[#080b14] text-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-slate-800 bg-[#0d1321] p-6 md:block">
          <div className="mb-10">
            <h1 className="text-2xl font-bold tracking-wide">
              <span className="text-indigo-400">AD</span>FUNNEL OS
            </h1>
            <p className="mt-2 text-xs text-slate-500">CPA Marketing Platform</p>
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Workspace
          </p>

          <nav className="space-y-2">
            <a href="#" className="block rounded-xl bg-indigo-500/15 px-4 py-3 text-sm font-semibold text-indigo-300">
              ◫ Dashboard
            </a>

            {[
              "Landing Pages",
              "Campaigns",
              "Tracking",
              "Conversions",
              "CPA Networks",
              "Meta Accounts",
              "Analytics",
              "Settings",
            ].map((item) => (
              <a
                key={item}
                href="#"
                className="block rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="mt-12 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-sm font-semibold">Free Plan</p>
            <p className="mt-1 text-xs text-slate-500">
              Your workspace is being prepared.
            </p>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 bg-[#0d1321] px-5 py-5 md:px-8">
            <div>
              <p className="text-sm text-slate-400">Workspace / Overview</p>
              <h2 className="mt-1 text-2xl font-bold">Dashboard</h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-400">
                ● System Setup
              </span>

              <LogoutButton />
            </div>
          </header>

          <div className="p-5 md:p-8">
            <div className="mb-8">
              <h3 className="text-xl font-semibold">Welcome to ADFUNNEL OS</h3>
              <p className="mt-2 text-sm text-slate-400">
                Manage your landing pages, advertising campaigns, tracking and CPA revenue from one workspace.
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Signed in as: {user.email}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-800 bg-[#111827] p-5"
                >
                  <p className="text-sm text-slate-400">{stat.label}</p>
                  <p className="mt-4 text-3xl font-bold">{stat.value}</p>
                  <p className="mt-2 text-xs text-slate-500">{stat.change}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <div className="mb-5">
                <h3 className="text-lg font-semibold">Quick Actions</h3>
                <p className="mt-1 text-sm text-slate-400">
                  Your main tools will be built here.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {quickActions.map((action) => (
                  <div
                    key={action.title}
                    className="rounded-2xl border border-slate-800 bg-[#111827] p-5 transition hover:border-indigo-500/50"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/15 text-2xl text-indigo-300">
                      {action.icon}
                    </div>
                    <h4 className="font-semibold">{action.title}</h4>
                    <p className="mt-2 text-sm text-slate-400">
                      {action.description}
                    </p>
                    <p className="mt-5 text-xs font-semibold text-indigo-300">
                      COMING SOON →
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <h3 className="font-semibold">Platform Development</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                The initial workspace is ready. Database connections, user authentication,
                landing page publishing, advertising integrations and live tracking will be
                added in the next development stages.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
