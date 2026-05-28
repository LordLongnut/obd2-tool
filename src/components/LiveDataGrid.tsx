import type { LivePid } from "../types/obd";

interface LiveDataGridProps {
  liveData: LivePid[];
}

export default function LiveDataGrid({ liveData }: LiveDataGridProps) {
  return (
    <section>
      <h2 className="mb-4 text-xl font-bold text-white">Live Data</h2>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {liveData.map((pid) => {
          const percentage =
            ((pid.value - pid.min) / (pid.max - pid.min)) * 100;

          return (
            <article
              key={pid.id}
              className="rounded-2xl border border-synthpurple-800 bg-synthpurple-900 p-4"
            >
              <h3 className="font-semibold text-white">{pid.label}</h3>

              <p className="mt-3 text-3xl font-bold text-white">
                {pid.value}
                <span className="ml-1 text-sm text-synthpurple-400">
                  {pid.unit}
                </span>
              </p>

              <div className="mt-4 h-3 overflow-hidden rounded-full bg-synthpurple-800">
                <div
                  className="h-full rounded-full bg-neon-cyan shadow-glow-cyan"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
