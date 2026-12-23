import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/supabase-check")({
  component: SupabaseCheck,
});

type CheckState =
  | { status: "loading" }
  | { status: "success"; title: string }
  | { status: "empty" }
  | { status: "error"; message: string };

function SupabaseCheck() {
  const [state, setState] = useState<CheckState>({ status: "loading" });

  useEffect(() => {
    let active = true;

    async function checkConnection() {
      try {
        const client = supabase as unknown as SupabaseClient;
        const { data, error } = await client
          .from("todos")
          .select("title")
          .limit(1)
          .maybeSingle();

        if (error) throw error;
        if (!active) return;

        if (data?.title) {
          setState({ status: "success", title: data.title });
        } else {
          setState({ status: "empty" });
        }
      } catch (error) {
        if (!active) return;
        setState({
          status: "error",
          message: error instanceof Error ? error.message : "Unknown connection error",
        });
      }
    }

    void checkConnection();
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-3xl items-center px-6 py-16">
      <section className="w-full rounded-2xl border border-border bg-card p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
          LINQO · Supabase
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold">Connection check</h1>
        <p className="mt-2 text-muted-foreground">
          This page checks whether the storefront can read the public test record.
        </p>
        {state.status === "loading" && (
          <p className="mt-8 text-sm text-muted-foreground">Checking Supabase…</p>
        )}
        {state.status === "success" && (
          <div className="mt-8 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
            <p className="font-semibold text-emerald-700">Connection successful</p>
            <p className="mt-2 text-sm text-foreground">
              Record read from public.todos: {state.title}
            </p>
          </div>
        )}
        {state.status === "empty" && (
          <p className="mt-8 text-sm text-amber-700">
            Supabase responded, but the todos table has no readable rows.
          </p>
        )}
        {state.status === "error" && (
          <div className="mt-8 rounded-xl border border-destructive/30 bg-destructive/5 p-4">
            <p className="font-semibold text-destructive">Connection failed</p>
            <p className="mt-2 break-words text-sm text-muted-foreground">{state.message}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Check that the Supabase environment variables are set in the app deployment.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
