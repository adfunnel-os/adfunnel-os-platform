import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080b14] px-5 text-white">
      <div className="max-w-md text-center">
        <p className="text-7xl font-extrabold text-indigo-400">404</p>

        <h1 className="mt-5 text-2xl font-bold">
          Page Not Found
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          Sorry, the page you are looking for does not exist or may have been moved.
        </p>

        <Link
          href="/"
          className="mt-7 inline-flex rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600"
        >
          Back to Dashboard
        </Link>
      </div>
    </main>
  );
}
