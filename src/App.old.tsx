import { useEffect, useState } from "react";

type ConnectionStatus = "disconnected" | "connecting" | "connected";

type ObdPid = {
  id: string;
  label: string;
  value: number;
  unit: string;
  min: number;
  max: number;
};

type DtcCode = {
  code: string;
  description: string;
  severity: "low" | "medium" | "high";
  status: "active" | "pending" | "stored";
};

const initialLiveData: ObdPid[] = [
  { id: "rpm", label: "Engine RPM", value: 735, unit: "RPM", min: 0, max: 7000 },
  { id: "coolant", label: "Coolant Temp", value: 196, unit: "°F", min: 100, max: 260 },
  { id: "fuelTrim", label: "Short Term Fuel Trim", value: 4.7, unit: "%", min: -25, max: 25 },
  { id: "voltage", label: "Battery Voltage", value: 14.1, unit: "V", min: 10, max: 16 },
  { id: "speed", label: "Vehicle Speed", value: 0, unit: "MPH", min: 0, max: 160 },
  { id: "maf", label: "MAF Sensor", value: 3.8, unit: "g/s", min: 0, max: 200 },
];

const initialDtcCodes: DtcCode[] = [
  {
    code: "P0171",
    description: "System Too Lean Bank 1",
    severity: "medium",
    status: "active",
  },
  {
    code: "P0302",
    description: "Cylinder 2 Misfire Detected",
    severity: "high",
    status: "pending",
  },
  {
    code: "P0456",
    description: "EVAP System Small Leak Detected",
    severity: "low",
    status: "stored",
  },
];

function App() {
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>("disconnected");

  const [liveData, setLiveData] = useState<ObdPid[]>(initialLiveData);
  const [dtcCodes, setDtcCodes] = useState<DtcCode[]>(initialDtcCodes);
  const [question, setQuestion] = useState("");
  const [aiResponse, setAiResponse] = useState(
    "Ask me about current codes, live data, or diagnostic direction."
  );

  useEffect(() => {
    if (connectionStatus !== "connected") return;

    const interval = window.setInterval(() => {
      setLiveData((currentData) =>
        currentData.map((pid) => {
          const movement = Math.random() * 10 - 5;
          const newValue = Math.min(
            pid.max,
            Math.max(pid.min, pid.value + movement)
          );

          return {
            ...pid,
            value: Number(newValue.toFixed(1)),
          };
        })
      );
    }, 1200);

    return () => window.clearInterval(interval);
  }, [connectionStatus]);

  function connectMockScanner() {
    setConnectionStatus("connecting");

    window.setTimeout(() => {
      setConnectionStatus("connected");
    }, 800);
  }

  function disconnectScanner() {
    setConnectionStatus("disconnected");
  }

  function handleAskAi() {
    if (!question.trim()) return;

    const codes = dtcCodes.map((dtc) => dtc.code).join(", ") || "no codes";
    const rpm = liveData.find((pid) => pid.id === "rpm")?.value;
    const coolant = liveData.find((pid) => pid.id === "coolant")?.value;

    setAiResponse(
      `Mock AI response: Current scan shows ${codes}. Engine RPM is ${rpm}, coolant temp is ${coolant}°F. A real AI layer could generate a test plan, likely causes, wiring checks, and repair verification steps.`
    );

    setQuestion("");
  }

  return (
    <div className="min-h-screen bg-synthpurple-950 text-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 border-r border-synthpurple-800 bg-synthpurple-950 p-4 lg:block">
          <h1 className="text-2xl font-bold text-white">
            OBD<span className="text-neon-pink drop-shadow-[0_0_10px_#FF10F0]">Forge</span>
          </h1>

          <p className="mt-1 text-sm text-synthpurple-400">
            Diagnostic dashboard
          </p>

          <nav className="mt-8 space-y-2">
            {["Dashboard", "Vehicle", "DTC Codes", "AI Assistant", "Sessions"].map(
              (item) => (
                <button
                  key={item}
                  className="block w-full rounded-xl px-3 py-2 text-left text-sm text-slate-300 hover:bg-synthpurple-800 hover:text-white"
                >
                  {item}
                </button>
              )
            )}
          </nav>
        </aside>

        <main className="flex-1 p-4 lg:p-8">
          <header className="mb-8">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-neon-cyan drop-shadow-[0_0_8px_#00D9FF]">
              Automotive Diagnostic Platform
            </p>

            <h1 className="mt-2 text-3xl font-bold text-white md:text-5xl">
              OBD2 Live Scan Dashboard
            </h1>

            <p className="mt-3 max-w-3xl text-synthpurple-400">
              Mock OBD2 scan data today. Real adapter connection layer later.
            </p>
          </header>

          <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
            <div className="space-y-6">
              <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-neon-cyan drop-shadow-[0_0_8px_#00D9FF]">
                      Active Vehicle
                    </p>

                    <h2 className="mt-2 text-2xl font-bold text-white">
                      2017 Subaru Legacy
                    </h2>

                    <p className="mt-1 text-sm text-synthpurple-400">
                      2.5L H4 · VIN 4S3BNAA61H3000001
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
                      142,350 mi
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
                  <button
                    onClick={connectMockScanner}
                    className="neon-button px-8 py-3 text-base font-extrabold text-neon-pink uppercase tracking-[0.2em] transition-all duration-200"
                  >
                    Connect Mock Scanner
                  </button>

                  <button
                    onClick={disconnectScanner}
                    className="neon-button px-8 py-3 text-base font-extrabold text-neon-cyan uppercase tracking-[0.2em] transition-all duration-200"
                  >
                    Disconnect
                  </button>
                </div>
              </section>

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
                        <h3 className="font-semibold text-white">
                          {pid.label}
                        </h3>

                        <p className="mt-3 text-3xl font-bold text-white">
                          {pid.value}
                          <span className="ml-1 text-sm text-slate-400">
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
            </div>

            <div className="space-y-6">
              <section className="rounded-2xl border border-synthpurple-800 bg-synthpurple-900 p-5">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-white">DTC Codes</h2>
                    <p className="text-sm text-synthpurple-400">
                      Active, pending, and stored faults
                    </p>
                  </div>

                  <button
                    onClick={() => setDtcCodes([])}
                    className="neon-button px-8 py-3 text-base font-extrabold text-neon-magenta uppercase tracking-[0.2em] transition-all duration-200"
                  >
                    Clear
                  </button>
                </div>

                <div className="space-y-3">
                  {dtcCodes.length === 0 ? (
                    <p className="rounded-xl bg-neon-cyan/10 p-4 text-sm text-neon-cyan shadow-glow-cyan">
                      No DTCs stored.
                    </p>
                  ) : (
                    dtcCodes.map((dtc) => (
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

                        <p className="mt-2 text-sm text-slate-300">
                          {dtc.description}
                        </p>

                        <p className="mt-2 text-xs uppercase text-synthpurple-600">
                          Status: {dtc.status}
                        </p>
                      </article>
                    ))
                  )}
                </div>
              </section>

              <section className="rounded-2xl border border-synthpurple-800 bg-synthpurple-900 p-5">
                <h2 className="text-xl font-bold text-white">
                  AI Diagnostic Assistant
                </h2>

                <p className="mt-2 rounded-xl bg-synthpurple-950 p-4 text-sm leading-6 text-slate-300">
                  {aiResponse}
                </p>

                <div className="mt-4 flex gap-2">
                  <input
                    value={question}
                    onChange={(event) => setQuestion(event.target.value)}
                    placeholder="Example: What should I test first for P0171?"
                    className="min-w-0 flex-1 rounded-xl border border-synthpurple-700 bg-synthpurple-950 px-3 py-2 text-sm text-white outline-none placeholder:text-synthpurple-500 focus:border-neon-cyan focus:shadow-glow-cyan"
                  />

                  <button
                    onClick={handleAskAi}
                    className="neon-button px-8 py-3 text-base font-extrabold text-neon-pink uppercase tracking-[0.2em] transition-all duration-200"
                  >
                    Ask
                  </button>
                </div>
              </section>

              <section className="rounded-2xl border border-synthpurple-800 bg-synthpurple-900 p-5">
                <h2 className="mb-4 text-xl font-bold text-white">
                  Session History
                </h2>

                <div className="space-y-3">
                  <article className="rounded-xl bg-synthpurple-950 p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-white">
                        2017 Subaru Legacy 2.5L
                      </h3>
                      <span className="text-xs text-synthpurple-600">
                        2026-05-24
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-synthpurple-400">
                      Lean condition and intermittent misfire detected.
                    </p>
                  </article>

                  <article className="rounded-xl bg-synthpurple-950 p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-white">
                        2013 BMW X5 3.5L
                      </h3>
                      <span className="text-xs text-synthpurple-600">
                        2026-05-18
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-synthpurple-400">
                      Cooling fan command test and voltage checks logged.
                    </p>
                  </article>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
