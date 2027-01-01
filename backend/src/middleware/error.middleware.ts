import { NextFunction, Request, Response } from 'express';
import { env } from '../config/env';
import { ApiResponse } from '../models/api.model';
import { ApiError } from '../utils/ApiError';

export const errorHandler = (
  err: Error | ApiError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const statusCode = err instanceof ApiError ? err.statusCode : 500;
  const message =
    err instanceof ApiError
      ? err.message
      : env.nodeEnv === 'production'
        ? 'Internal server error'
        : err.message || 'Internal server error';

  const payload: ApiResponse = {
    success: false,
    message,
    timestamp: new Date().toISOString(),
  };

  if (env.nodeEnv !== 'production' && statusCode >= 500 && err.stack) {
    console.error(err.stack);
  }

  res.status(statusCode).json(payload);
};
