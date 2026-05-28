import type { ReadinessMonitor } from "../types/obd";

interface ReadinessMonitorsProps {
  monitors: ReadinessMonitor[];
}

export default function ReadinessMonitors({
  monitors,
}: ReadinessMonitorsProps) {
  const getStatusColor = (
    status: "ready" | "not_ready" | "not_supported"
  ) => {
    switch (status) {
      case "ready":
        return "bg-neon-cyan/10 text-neon-cyan";
      case "not_ready":
        return "bg-neon-magenta/10 text-neon-magenta";
      case "not_supported":
        return "bg-synthpurple-700/50 text-synthpurple-400";
    }
  };

  const getStatusLabel = (
    status: "ready" | "not_ready" | "not_supported"
  ) => {
    switch (status) {
      case "ready":
        return "Ready";
      case "not_ready":
        return "Not Ready";
      case "not_supported":
        return "Not Supported";
    }
  };

  return (
    <section className="rounded-2xl border border-synthpurple-800 bg-synthpurple-900 p-5">
      <h2 className="mb-4 text-xl font-bold text-white">
        Readiness Monitors
      </h2>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {monitors.map((monitor) => (
          <div
            key={monitor.name}
            className="rounded-xl bg-synthpurple-950 p-3"
          >
            <p className="text-xs font-semibold uppercase text-synthpurple-400">
              {monitor.name}
            </p>
            <p
              className={`mt-2 rounded-lg px-2 py-1 text-center text-xs font-bold ${getStatusColor(
                monitor.status
              )}`}
            >
              {getStatusLabel(monitor.status)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
