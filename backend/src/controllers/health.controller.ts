import { Request, Response } from 'express';
import { ApiResponse, HealthStatus } from '../models/api.model';
import { getHealthStatus } from '../services/health.service';
import { asyncHandler } from '../utils/asyncHandler';

export const checkHealth = asyncHandler(async (_req: Request, res: Response) => {
  const health = getHealthStatus();

  const payload: ApiResponse<HealthStatus> = {
    success: true,
    message: 'API is healthy and running',
    data: health,
    timestamp: health.timestamp,
  };

  res.status(200).json(payload);
});
