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
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] transition-colors',
        state === 'online' && 'border-emerald-600/25 bg-emerald-500/10 text-emerald-700',
        state === 'checking' && 'border-zinc-900/10 bg-white/70 text-zinc-500',
        state === 'offline' && 'border-amber-600/25 bg-amber-500/10 text-amber-800'
      )}
      title={health ? `${health.service} (${health.environment})` : 'Backend /api/health status'}
    >
      <span
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          state === 'online' && 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.75)]',
          state === 'checking' && 'animate-pulse bg-zinc-400',
          state === 'offline' && 'bg-amber-500'
        )}
      />
      <span>{label}</span>
    </div>
  );
}
