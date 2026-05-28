/**
 * OBD2 Diagnostic Types
 * TypeScript definitions for diagnostic data structures
 */

export type DtcSeverity = "low" | "medium" | "high";
export type DtcStatus = "active" | "pending" | "stored";
export type ConnectionStatus = "disconnected" | "connecting" | "connected";

/**
 * Scan Steps - Phases of a diagnostic scan
 */
export type ScanStepType = 
  | "idle"
  | "reading_vin"
  | "checking_dtcs"
  | "loading_live_data"
  | "checking_readiness"
  | "loading_freeze_frame"
  | "generating_insights"
  | "complete";

/**
 * Scan Progress - Current state of a diagnostic scan
 */
export interface ScanProgress {
  currentStep: ScanStepType;
  progress: number; // 0-100
  isScanning: boolean;
  message: string;
}

/**
 * Trouble Code (DTC) - Diagnostic Trouble Code
 */
export interface TroubleCode {
  code: string;
  description: string;
  severity: DtcSeverity;
  status: DtcStatus;
}

/**
 * Live Parameter ID - Real-time engine data
 */
export interface LivePid {
  id: string;
  label: string;
  value: number;
  unit: string;
  min: number;
  max: number;
}

/**
 * Readiness Monitor - OBD2 emissions test readiness
 */
export interface ReadinessMonitor {
  name: string;
  status: "ready" | "not_ready" | "not_supported";
}

/**
 * Freeze Frame Data - Snapshot of engine state when DTC triggered
 */
export interface FreezeFrameData {
  dtcCode: string;
  rpm: number;
  speed: number;
  coolantTemp: number;
  timestamp: string;
}

/**
 * Mechanic Insight - AI-generated diagnostic notes
 */
export interface MechanicInsight {
  id: string;
  title: string;
  description: string;
  severity: DtcSeverity;
  actionItems: string[];
}

/**
 * Vehicle Snapshot - Complete diagnostic scan data
 */
export interface VehicleSnapshot {
  vin: string;
  year: number;
  make: string;
  model: string;
  engine: string;
  mileage: number;
  connectionStatus: ConnectionStatus;
  dtcCodes: TroubleCode[];
  liveData: LivePid[];
  readinessMonitors: ReadinessMonitor[];
  freezeFrameData: FreezeFrameData[];
  lastScanned: string;
}

/**
 * Diagnostic Session - historical scan record
 */
export interface DiagnosticSession {
  id: string;
  vehicle: string;
  timestamp: string;
  dtcCount: number;
  notes: string;
}
