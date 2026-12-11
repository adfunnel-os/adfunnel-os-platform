"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleLogout() {
    if (!supabase) {
      setMessage("Supabase configuration is missing.");
      return;
    }

    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signOut();

    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    router.replace("/login");
    router.refresh();
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleLogout}
        disabled={loading}
        className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/20 disabled:opacity-50"
      >
        {loading ? "Signing out..." : "Logout"}
      </button>

      {message && (
        <p role="alert" className="mt-2 text-xs text-red-400">
          {message}
        </p>
      )}
    </div>
  );
}
