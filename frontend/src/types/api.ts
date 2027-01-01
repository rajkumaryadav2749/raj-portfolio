export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  timestamp: string;
}

export interface HealthStatus {
  status: 'ok';
  service: string;
  environment: string;
  uptimeSeconds: number;
  version: string;
  timestamp: string;
}

export type HealthConnectionState = 'checking' | 'online' | 'offline';
