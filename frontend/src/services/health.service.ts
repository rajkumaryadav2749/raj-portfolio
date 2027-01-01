import { apiGet } from '@/services/api';
import { HealthStatus } from '@/types/api';

export async function fetchApiHealth(signal?: AbortSignal): Promise<HealthStatus> {
  const response = await apiGet<HealthStatus>('/health', signal);
  if (!response.success || !response.data) {
    throw new Error(response.message ?? 'Unexpected health check response');
  }
  return response.data;
}
