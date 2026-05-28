import { useEffect, useState } from "react";
import Header from "./components/Header";
import VehicleSummary from "./components/VehicleSummary";
import LiveDataGrid from "./components/LiveDataGrid";
import DtcList from "./components/DtcList";
import ReadinessMonitors from "./components/ReadinessMonitors";
import FreezeFramePanel from "./components/FreezeFramePanel";
import MechanicInsights from "./components/MechanicInsights";
import SessionHistory from "./components/SessionHistory";
import ScanProgress from "./components/ScanProgress";
import { mockVehicleData, mockDiagnosticSessions } from "./data/mockVehicleData";
import type { VehicleSnapshot, LivePid, TroubleCode, ConnectionStatus, ScanStepType } from "./types/obd";

function App() {
  const [vehicleData] = useState<VehicleSnapshot>(mockVehicleData);
  const [liveData, setLiveData] = useState<LivePid[]>(vehicleData.liveData);
  const [dtcCodes, setDtcCodes] = useState<TroubleCode[]>(vehicleData.dtcCodes);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>(
    vehicleData.connectionStatus
  );

  // Scan state
  const [scanStep, setScanStep] = useState<ScanStepType>("idle");
  const [scanProgress, setScanProgress] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [scanMessage, setScanMessage] = useState("Ready to scan");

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
    setScanStep("idle");
    setIsScanning(false);
  }

  function startScan() {
    if (connectionStatus !== "connected") return;

    setIsScanning(true);
    setScanStep("reading_vin");
    setScanProgress(0);
    setScanMessage("Reading VIN...");

    const scanSequence: Array<{
      step: ScanStepType;
      message: string;
      delay: number;
      progressEnd: number;
    }> = [
      { step: "reading_vin", message: "Reading VIN...", delay: 1500, progressEnd: 14 },
      { step: "checking_dtcs", message: "Checking DTCs...", delay: 2000, progressEnd: 28 },
      { step: "loading_live_data", message: "Loading Live Data...", delay: 2500, progressEnd: 42 },
      { step: "checking_readiness", message: "Checking Readiness Monitors...", delay: 2000, progressEnd: 58 },
      { step: "loading_freeze_frame", message: "Loading Freeze Frame...", delay: 1500, progressEnd: 72 },
      { step: "generating_insights", message: "Generating Mechanic Insights...", delay: 2000, progressEnd: 88 },
      { step: "complete", message: "Scan Complete!", delay: 1000, progressEnd: 100 },
    ];

    let delay = 0;
    scanSequence.forEach((item, idx) => {
      window.setTimeout(() => {
        setScanStep(item.step);
        setScanMessage(item.message);

        // Animate progress bar smoothly
        const startProgress = idx === 0 ? 0 : scanSequence[idx - 1].progressEnd;
        const steps = 10;
        const increment = (item.progressEnd - startProgress) / steps;

        for (let i = 0; i <= steps; i++) {
          window.setTimeout(() => {
            setScanProgress(startProgress + increment * i);
          }, (item.delay / steps) * i);
        }

        // Last step, mark scan complete
        if (item.step === "complete") {
          window.setTimeout(() => {
            setIsScanning(false);
          }, 500);
        }
      }, delay);

      delay += item.delay;
    });
  }

  return (
    <div className="min-h-screen bg-synthpurple-950 text-slate-100">
      <div className="flex min-h-screen">
        {/* Sidebar Navigation */}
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

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-8">
          <Header />

          <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
            {/* Left Column: Vehicle Summary and Live Data */}
            <div className="space-y-6">
              <VehicleSummary
                year={vehicleData.year}
                make={vehicleData.make}
                model={vehicleData.model}
                engine={vehicleData.engine}
                mileage={vehicleData.mileage}
                vin={vehicleData.vin}
                connectionStatus={connectionStatus}
                isScanning={isScanning}
                onConnect={connectMockScanner}
                onDisconnect={disconnectScanner}
                onStartScan={startScan}
              />

              {isScanning && (
                <ScanProgress
                  currentStep={scanStep}
                  progress={scanProgress}
                  isScanning={isScanning}
                  message={scanMessage}
                />
              )}

              <LiveDataGrid liveData={liveData} />

              <ReadinessMonitors monitors={vehicleData.readinessMonitors} />
            </div>

            {/* Right Column: DTCs, Insights, and Session History */}
            <div className="space-y-6">
              <DtcList codes={dtcCodes} onClear={() => setDtcCodes([])} />

              <FreezeFramePanel freezeFrameData={vehicleData.freezeFrameData} />

              <MechanicInsights
                dtcCodes={dtcCodes}
                rpm={liveData.find((p) => p.id === "rpm")?.value}
                coolantTemp={liveData.find((p) => p.id === "coolant")?.value}
              />

              <SessionHistory sessions={mockDiagnosticSessions} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
