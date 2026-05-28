interface VehicleSummaryProps {
  year: number;
  make: string;
  model: string;
  engine: string;
  mileage: number;
  vin: string;
  connectionStatus: "disconnected" | "connecting" | "connected";
  isScanning?: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
  onStartScan?: () => void;
}

export default function VehicleSummary({
  year,
  make,
  model,
  engine,
  mileage,
  vin,
  connectionStatus,
  isScanning = false,
  onConnect,
  onDisconnect,
  onStartScan,
}: VehicleSummaryProps) {
  return (
    <section className="rounded-2xl border border-synthpurple-800 bg-synthpurple-900 p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-neon-cyan drop-shadow-[0_0_8px_#00D9FF]">
            Active Vehicle
          </p>

          <h2 className="mt-2 text-2xl font-bold text-white">
            {year} {make} {model}
          </h2>

          <p className="mt-1 text-sm text-synthpurple-400">
            {engine} · VIN {vin}
          </p>
        </div>

        <span className="rounded-full bg-neon-pink/15 px-3 py-1 text-xs font-semibold text-neon-pink shadow-glow-pink">
          {connectionStatus}
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-synthpurple-950 p-4">
          <p className="text-sm text-synthpurple-400">Mileage</p>
          <p className="mt-1 text-xl font-semibold text-white">
            {mileage.toLocaleString()} mi
          </p>
        </div>

        <div className="rounded-xl bg-synthpurple-950 p-4">
          <p className="text-sm text-synthpurple-400">Scanner Mode</p>
          <p className="mt-1 text-xl font-semibold text-white">
            Mock OBD2
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        {connectionStatus === "disconnected" ? (
          <button
            onClick={onConnect}
            className="neon-button px-8 py-3 text-base font-extrabold text-neon-pink uppercase tracking-[0.2em] transition-all duration-200"
          >
            Connect Mock Scanner
          </button>
        ) : connectionStatus === "connected" && !isScanning ? (
          <>
            <button
              onClick={onStartScan}
              className="neon-button px-8 py-3 text-base font-extrabold text-neon-pink uppercase tracking-[0.2em] transition-all duration-200"
            >
              Start Scan
            </button>
            <button
              onClick={onDisconnect}
              className="neon-button px-8 py-3 text-base font-extrabold text-neon-cyan uppercase tracking-[0.2em] transition-all duration-200"
            >
              Disconnect
            </button>
          </>
        ) : (
          <button
            onClick={onDisconnect}
            disabled={isScanning}
            className={`neon-button px-8 py-3 text-base font-extrabold uppercase tracking-[0.2em] transition-all duration-200 ${
              isScanning
                ? "text-synthpurple-500 opacity-50 cursor-not-allowed"
                : "text-neon-cyan"
            }`}
          >
            {isScanning ? "Scanning..." : "Disconnect"}
          </button>
        )}
      </div>
    </section>
  );
}
