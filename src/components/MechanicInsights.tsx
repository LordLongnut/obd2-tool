import { useState } from "react";
import type { TroubleCode } from "../types/obd";

interface MechanicInsightsProps {
  dtcCodes: TroubleCode[];
  rpm?: number;
  coolantTemp?: number;
}

export default function MechanicInsights({
  dtcCodes,
  rpm = 0,
  coolantTemp = 0,
}: MechanicInsightsProps) {
  const [question, setQuestion] = useState("");
  const [aiResponse, setAiResponse] = useState(
    "Ask me about current codes, live data, or diagnostic direction."
  );

  const handleAskAi = () => {
    if (!question.trim()) return;

    const codes = dtcCodes.map((dtc) => dtc.code).join(", ") || "no codes";

    setAiResponse(
      `Mock AI response: Current scan shows ${codes}. Engine RPM is ${rpm}, coolant temp is ${coolantTemp}°F. A real AI layer could generate a test plan, likely causes, wiring checks, and repair verification steps.`
    );

    setQuestion("");
  };

  return (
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
  );
}
