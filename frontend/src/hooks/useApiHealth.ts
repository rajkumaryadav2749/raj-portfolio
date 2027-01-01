'use client';

import { useEffect, useState } from 'react';
import { fetchApiHealth } from '@/services/health.service';
import { HealthConnectionState, HealthStatus } from '@/types/api';

interface UseApiHealthResult {
  state: HealthConnectionState;
  health: HealthStatus | null;
}

export function useApiHealth(): UseApiHealthResult {
  const [state, setState] = useState<HealthConnectionState>('checking');
  const [health, setHealth] = useState<HealthStatus | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetchApiHealth(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setHealth(data);
          setState('online');
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setHealth(null);
          setState('offline');
        }
      });

    return () => {
      controller.abort();
    };
  }, []);

  return { state, health };
}
