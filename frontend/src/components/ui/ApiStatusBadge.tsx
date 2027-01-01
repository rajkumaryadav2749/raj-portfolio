'use client';

import { useApiHealth } from '@/hooks/useApiHealth';
import { cn, formatUptime } from '@/lib/utils';

export function ApiStatusBadge() {
  const { state, health } = useApiHealth();

  const label =
    state === 'online'
      ? `API Online${health ? ` · up ${formatUptime(health.uptimeSeconds)}` : ''}`
      : state === 'checking'
        ? 'Checking API...'
        : 'API Offline';

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs transition-colors',
        state === 'online' && 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
        state === 'checking' && 'border-zinc-700 bg-zinc-900/80 text-zinc-400',
        state === 'offline' && 'border-amber-500/30 bg-amber-500/10 text-amber-300'
      )}
      title={health ? `${health.service} (${health.environment})` : 'Backend /api/health status'}
    >
      <span
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          state === 'online' && 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]',
          state === 'checking' && 'animate-pulse bg-zinc-400',
          state === 'offline' && 'bg-amber-400'
        )}
      />
      <span>{label}</span>
    </div>
  );
}
