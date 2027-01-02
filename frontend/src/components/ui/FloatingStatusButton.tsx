'use client';

import { Mail } from 'lucide-react';
import Link from 'next/link';
import { useApiHealth } from '@/hooks/useApiHealth';
import { cn } from '@/lib/utils';

export function FloatingStatusButton() {
  const { state } = useApiHealth();

  return (
    <Link
      href="/hire"
      aria-label="Contact Raj Kumar Yadav"
      title={
        state === 'online'
          ? 'Backend API online — Hire Me / Contact'
          : 'Hire Me / Contact'
      }
      className="no-print fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#6370f1]/70 bg-white/90 text-zinc-900 shadow-[0_10px_28px_rgba(99,112,241,0.22)] backdrop-blur-md transition-transform hover:scale-105 sm:bottom-5 sm:right-5 sm:h-12 sm:w-12"
    >
      <Mail className="h-5 w-5 text-[#5b68f1]" />
      <span
        className={cn(
          'absolute bottom-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-white',
          state === 'online' && 'bg-emerald-500',
          state === 'checking' && 'animate-pulse bg-zinc-400',
          state === 'offline' && 'bg-amber-400'
        )}
      />
    </Link>
  );
}
