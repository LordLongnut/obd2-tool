import type { TroubleCode } from "../types/obd";

interface DtcListProps {
  codes: TroubleCode[];
  onClear: () => void;
}

export default function DtcList({ codes, onClear }: DtcListProps) {
  return (
    <section className="rounded-2xl border border-synthpurple-800 bg-synthpurple-900 p-5">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">DTC Codes</h2>
          <p className="text-sm text-synthpurple-400">
            Active, pending, and stored faults
          </p>
        </div>

        <button
          onClick={onClear}
          className="neon-button px-8 py-3 text-base font-extrabold text-neon-magenta uppercase tracking-[0.2em] transition-all duration-200"
        >
          Clear
        </button>
      </div>

      <div className="space-y-3">
        {codes.length === 0 ? (
          <p className="rounded-xl bg-neon-cyan/10 p-4 text-sm text-neon-cyan shadow-glow-cyan">
            No DTCs stored.
          </p>
        ) : (
          codes.map((dtc) => (
            <article
              key={dtc.code}
              className="rounded-xl bg-synthpurple-950 p-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-lg font-bold text-white">
                  {dtc.code}
                </h3>

                <span className="rounded-full bg-neon-magenta/15 px-2 py-1 text-xs text-neon-magenta shadow-glow-magenta">
                  {dtc.severity}
                </span>
              </div>

              <p className="mt-2 text-sm text-slate-300">{dtc.description}</p>

              <p className="mt-2 text-xs uppercase text-synthpurple-600">
                Status: {dtc.status}
              </p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
