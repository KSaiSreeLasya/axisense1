/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId = 'home' | 'solutions' | 'innovation' | 'use-cases' | 'about' | 'api' | 'contact';

export interface VehicleTelemetry {
  id: string;
  name: string;
  model: string;
  soc: number; // State of Charge (%)
  soh: number; // State of Health (%)
  temperature: number; // Lithium Cell Temp (°C)
  voltage: number; // Cell Voltage (V)
  current: number; // Instantaneous Current (A)
  speed: number; // Vehicle Speed (km/h)
  location: [number, number]; // Lat, Long
  status: 'active' | 'charging' | 'idle' | 'warning';
  activeAlerts: string[];
}

export interface BMSCellData {
  cellId: number;
  voltage: number;
  temperature: number;
  resistance: number;
}

export interface GridAsset {
  id: string;
  name: string;
  loadKW: number;
  capacityKW: number;
  v2gContributionKW: number;
  status: 'optimal' | 'high-demand' | 'overloaded' | 'discharging';
}

export interface APIShowcaseEndpoint {
  method: 'GET' | 'POST' | 'WS';
  path: string;
  description: string;
  requestHeaders?: Record<string, string>;
  requestBody?: string;
  responseBody: string;
}
