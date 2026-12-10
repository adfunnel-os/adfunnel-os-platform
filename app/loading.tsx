export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080b14] text-white">
      <div className="text-center">
        <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-indigo-500" />

        <h2 className="text-xl font-bold tracking-wide">
          <span className="text-indigo-400">AD</span>FUNNEL OS
        </h2>

        <p className="mt-3 text-sm text-slate-400">
          Loading your workspace...
        </p>
      </div>
    </main>
  );
}
