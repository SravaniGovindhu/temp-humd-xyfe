
export interface SensorDataPoint {
  time: string;
  timestamp: number;
  temp: number;
  humidity: number;
}

export interface Device {
  id: string;
  name: string;
  type: 'hub' | 'sensor' | 'gateway' | 'thermostat' | 'light';
  status: 'online' | 'offline';
  battery?: number;
  icon: string;
  value?: string | number;
  room: string;
}

export interface Insight {
  title: string;
  description: string;
  type: 'info' | 'warning' | 'success';
}

export type ViewType = 'dashboard' | 'login' | 'pricing' | 'devices';
