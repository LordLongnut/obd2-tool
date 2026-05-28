import type { ScanStepType } from "../types/obd";

interface ScanProgressProps {
  currentStep: ScanStepType;
  progress: number;
  isScanning: boolean;
  message: string;
}

const SCAN_STEPS: Array<{ id: ScanStepType; label: string }> = [
  { id: "reading_vin", label: "Reading VIN" },
  { id: "checking_dtcs", label: "Checking DTCs" },
  { id: "loading_live_data", label: "Loading Live Data" },
  { id: "checking_readiness", label: "Checking Readiness" },
  { id: "loading_freeze_frame", label: "Loading Freeze Frame" },
  { id: "generating_insights", label: "Generating Insights" },
  { id: "complete", label: "Scan Complete" },
];

export default function ScanProgress({
  currentStep,
  progress,
  isScanning,
  message,
}: ScanProgressProps) {
  return (
    <section className="rounded-2xl border border-synthpurple-800 bg-synthpurple-900 p-5">
      <h2 className="mb-4 text-xl font-bold text-white">Diagnostic Scan</h2>

      {/* Overall Progress Bar */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm text-synthpurple-400">{message}</p>
          <span className="text-xs font-semibold text-neon-cyan">{progress}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-synthpurple-800">
          <div
            className="h-full rounded-full bg-neon-cyan shadow-glow-cyan transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Step List */}
      <div className="space-y-2">
        {SCAN_STEPS.map((step, idx) => {
          const stepIndex = SCAN_STEPS.findIndex((s) => s.id === currentStep);
          const isCompleted = idx < stepIndex;
          const isCurrent = step.id === currentStep;

          return (
            <div
              key={step.id}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
                isCurrent
                  ? "bg-neon-pink/20 text-neon-pink shadow-glow-pink"
                  : isCompleted
                    ? "bg-neon-cyan/10 text-neon-cyan"
                    : "bg-synthpurple-800/30 text-synthpurple-500"
              }`}
            >
              <div className="flex items-center gap-2">
                {isCurrent ? (
                  <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-neon-pink" />
                ) : isCompleted ? (
                  <span className="inline-block h-2 w-2 rounded-full bg-neon-cyan" />
                ) : (
                  <span className="inline-block h-2 w-2 rounded-full bg-synthpurple-600" />
                )}
                {step.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Scanning Status */}
      {isScanning && (
        <div className="mt-4 rounded-lg bg-neon-magenta/10 p-3 text-sm text-neon-magenta">
          <p className="font-semibold">Scanning in progress...</p>
          <p className="mt-1 text-xs opacity-75">
            Please keep vehicle connected and engine running
          </p>
        </div>
      )}

      {currentStep === "complete" && (
        <div className="mt-4 rounded-lg bg-neon-cyan/10 p-3 text-sm text-neon-cyan shadow-glow-cyan">
          <p className="font-semibold">Scan Complete</p>
          <p className="mt-1 text-xs opacity-75">All diagnostic data loaded successfully</p>
        </div>
      )}
    </section>
  );
}
