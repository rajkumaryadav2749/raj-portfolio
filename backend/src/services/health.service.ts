import { env } from '../config/env';
import { HealthStatus } from '../models/api.model';

export const getHealthStatus = (): HealthStatus => {
  return {
    status: 'ok',
    service: 'raj-portfolio-backend',
    environment: env.nodeEnv,
    uptimeSeconds: Math.round(process.uptime()),
    version: process.env.npm_package_version ?? '1.0.0',
    timestamp: new Date().toISOString(),
  };
};
