/**
 * Mock OBD2 Data for 2017 Ford F-150 3.5L EcoBoost
 */

import type { VehicleSnapshot, DiagnosticSession } from "../types/obd";

export const mockVehicleData: VehicleSnapshot = {
  vin: "1FTFW1ET5DFC04247",
  year: 2017,
  make: "Ford",
  model: "F-150",
  engine: "3.5L EcoBoost V6",
  mileage: 142350,
  connectionStatus: "disconnected",
  lastScanned: "2026-05-24T14:32:00Z",

  liveData: [
    {
      id: "rpm",
      label: "Engine RPM",
      value: 735,
      unit: "RPM",
      min: 0,
      max: 7000,
    },
    {
      id: "coolant",
      label: "Coolant Temp",
      value: 196,
      unit: "°F",
      min: 100,
      max: 260,
    },
    {
      id: "fuelTrim",
      label: "Short Term Fuel Trim",
      value: 4.7,
      unit: "%",
      min: -25,
      max: 25,
    },
    {
      id: "voltage",
      label: "Battery Voltage",
      value: 14.1,
      unit: "V",
      min: 10,
      max: 16,
    },
    {
      id: "speed",
      label: "Vehicle Speed",
      value: 0,
      unit: "MPH",
      min: 0,
      max: 160,
    },
    {
      id: "maf",
      label: "MAF Sensor",
      value: 3.8,
      unit: "g/s",
      min: 0,
      max: 200,
    },
    {
      id: "o2_voltage",
      label: "O2 Sensor Voltage",
      value: 0.45,
      unit: "V",
      min: 0,
      max: 1.0,
    },
    {
      id: "throttle",
      label: "Throttle Position",
      value: 8.2,
      unit: "%",
      min: 0,
      max: 100,
    },
  ],

  dtcCodes: [
    {
      code: "P0171",
      description: "System Too Lean (Bank 1)",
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
  ],

  readinessMonitors: [
    { name: "Misfire", status: "not_ready" },
    { name: "Fuel System", status: "not_ready" },
    { name: "Component", status: "ready" },
    { name: "Catalyst", status: "ready" },
    { name: "Heated Catalyst", status: "ready" },
    { name: "Evaporative System", status: "not_ready" },
    { name: "Secondary Air System", status: "not_supported" },
    { name: "O2 Sensor", status: "ready" },
  ],

  freezeFrameData: [
    {
      dtcCode: "P0171",
      rpm: 1250,
      speed: 35,
      coolantTemp: 185,
      timestamp: "2026-05-24T14:15:00Z",
    },
    {
      dtcCode: "P0302",
      rpm: 2100,
      speed: 45,
      coolantTemp: 192,
      timestamp: "2026-05-24T13:45:00Z",
    },
  ],
};

export const mockDiagnosticSessions: DiagnosticSession[] = [
  {
    id: "sess-001",
    vehicle: "2017 Ford F-150 3.5L EcoBoost",
    timestamp: "2026-05-24T14:32:00Z",
    dtcCount: 3,
    notes: "Lean condition and intermittent misfire detected. Check fuel injectors and O2 sensors.",
  },
  {
    id: "sess-002",
    vehicle: "2013 BMW X5 3.5L",
    timestamp: "2026-05-18T10:15:00Z",
    dtcCount: 1,
    notes: "Cooling fan command test and voltage checks logged. Thermostat may need replacement.",
  },
  {
    id: "sess-003",
    vehicle: "2019 Honda CR-V 1.5L Turbo",
    timestamp: "2026-05-10T16:42:00Z",
    dtcCount: 0,
    notes: "Clean scan. All systems nominal. Scheduled maintenance only.",
  },
];
