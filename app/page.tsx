"use client";

import { useState } from "react";

type ToolData = {
  action?: string;
  tempItems?: number;
  beforeCount?: number;
  afterCount?: number;
  removedEstimate?: number;
  freeGB?: number;
  totalGB?: number;
  processCount?: number;
  healthScore?: number;
  success?: boolean;
  message?: string;
};

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [currentAction, setCurrentAction] = useState("");
  const [data, setData] = useState<ToolData | null>(null);
  const [error, setError] = useState("");

  const runAction = async (action: string) => {
    setLoading(true);
    setCurrentAction(action);
    setError("");

    try {
      const res = await fetch("/api/tuneup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ action }),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.error || "Something went wrong.");
      }

      setData(result.data || null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error.");
    } finally {
      setLoading(false);
    }
  };

  const actionLabel = (action: string) => {
    switch (action) {
      case "analyze":
        return "Analyze";
      case "clean-temp":
        return "Clean Temp";
      case "flush-dns":
        return "Flush DNS";
      case "full-tuneup":
        return "Full Tune-Up";
      default:
        return "Run";
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-12">
        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-red-500">
            Vystix Protocol IT
          </p>

          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            Precision IT.
            <span className="block text-red-500">Instant Performance.</span>
          </h1>

          <p className="mt-6 max-w-3xl text-lg text-zinc-300 sm:text-xl">
            Run targeted maintenance actions from one clean dashboard and see
            your system health in real time.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "analyze",
            "clean-temp",
            "flush-dns",
            "full-tuneup",
          ].map((action) => (
            <button
              key={action}
              onClick={() => runAction(action)}
              disabled={loading}
              className="rounded-2xl border border-zinc-800 bg-zinc-950 px-5 py-4 text-left transition hover:border-red-500 hover:bg-zinc-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <div className="text-lg font-semibold">{actionLabel(action)}</div>
              <div className="mt-2 text-sm text-zinc-400">
                {action === "analyze" && "Scan temp files, disk, and processes"}
                {action === "clean-temp" && "Remove junk from temp storage"}
                {action === "flush-dns" && "Reset DNS cache"}
                {action === "full-tuneup" && "Run the complete maintenance pass"}
              </div>
            </button>
          ))}
        </div>

        {loading && (
          <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
            <p className="text-lg font-semibold text-red-400">
              Running {actionLabel(currentAction)}...
            </p>
          </div>
        )}

        {error && (
          <div className="mt-8 rounded-3xl border border-red-900 bg-zinc-950 p-6">
            <p className="text-lg font-semibold text-red-400">Error</p>
            <p className="mt-2 text-zinc-300">{error}</p>
          </div>
        )}

        {data && (
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                Health Score
              </p>
              <p className="mt-3 text-5xl font-bold text-red-500">
                {data.healthScore ?? "--"}
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                Temp Items
              </p>
              <p className="mt-3 text-3xl font-bold">
                {data.tempItems ?? data.afterCount ?? "--"}
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                Running Processes
              </p>
              <p className="mt-3 text-3xl font-bold">
                {data.processCount ?? "--"}
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 lg:col-span-2">
              <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                Storage
              </p>
              <p className="mt-3 text-xl text-zinc-200">
                Free Space:{" "}
                <span className="font-bold text-white">
                  {data.freeGB ?? "--"} GB
                </span>
                {" / "}
                <span className="font-bold text-white">
                  {data.totalGB ?? "--"} GB
                </span>
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                Removed Items
              </p>
              <p className="mt-3 text-3xl font-bold">
                {data.removedEstimate ?? "--"}
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 lg:col-span-3">
              <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                Status
              </p>
              <p className="mt-3 text-lg text-zinc-200">
                {data.message ?? "Action completed"}
              </p>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}