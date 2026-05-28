import type { FreezeFrameData } from "../types/obd";

interface FreezeFramePanelProps {
  freezeFrameData: FreezeFrameData[];
}

export default function FreezeFramePanel({
  freezeFrameData,
}: FreezeFramePanelProps) {
  if (freezeFrameData.length === 0) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-synthpurple-800 bg-synthpurple-900 p-5">
      <h2 className="mb-4 text-xl font-bold text-white">
        Freeze Frame Data
      </h2>

      <div className="space-y-3">
        {freezeFrameData.map((frame) => (
          <article
            key={frame.dtcCode}
            className="rounded-xl bg-synthpurple-950 p-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-lg font-bold text-neon-pink">
                {frame.dtcCode}
              </h3>
              <span className="text-xs text-synthpurple-600">
                {new Date(frame.timestamp).toLocaleString()}
              </span>
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div>
                <p className="text-xs uppercase text-synthpurple-400">RPM</p>
                <p className="mt-1 text-lg font-semibold text-white">
                  {frame.rpm}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase text-synthpurple-400">Speed</p>
                <p className="mt-1 text-lg font-semibold text-white">
                  {frame.speed} MPH
                </p>
              </div>
              <div>
                <p className="text-xs uppercase text-synthpurple-400">
                  Coolant Temp
                </p>
                <p className="mt-1 text-lg font-semibold text-white">
                  {frame.coolantTemp}°F
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
