import type { DiagnosticSession } from "../types/obd";

interface SessionHistoryProps {
  sessions: DiagnosticSession[];
}

export default function SessionHistory({ sessions }: SessionHistoryProps) {
  return (
    <section className="rounded-2xl border border-synthpurple-800 bg-synthpurple-900 p-5">
      <h2 className="mb-4 text-xl font-bold text-white">
        Session History
      </h2>

      <div className="space-y-3">
        {sessions.slice(0, 3).map((session) => (
          <article key={session.id} className="rounded-xl bg-synthpurple-950 p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-white">
                  {session.vehicle}
                </h3>
                <p className="mt-1 text-xs text-synthpurple-600">
                  {session.dtcCount} DTC{session.dtcCount !== 1 ? "s" : ""}
                </p>
              </div>
              <span className="text-xs text-synthpurple-600">
                {new Date(session.timestamp).toLocaleDateString()}
              </span>
            </div>

            <p className="mt-2 text-sm text-synthpurple-400">
              {session.notes}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
