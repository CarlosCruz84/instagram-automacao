'use client';

import React, { useState, useEffect } from 'react';
import { usePosts } from '@/context/PostContext';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Sparkles, CheckCircle2, Clock } from 'lucide-react';
import Link from 'next/link';

export function Navbar() {
  const { posts } = usePosts();
  const [todayDate, setTodayDate] = useState('Edição Diária');

  useEffect(() => {
    setTodayDate(format(new Date(), "EEEE, d 'de' MMMM 'de' yyyy", { locale: ptBR }));
  }, []);

  const morningPost = posts.find((p) => p.slot === 'morning');
  const afternoonPost = posts.find((p) => p.slot === 'afternoon');
  const eveningPost = posts.find((p) => p.slot === 'evening');

  return (
    <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-between border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 px-6 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <div>
          <span className="text-xs font-semibold capitalize text-zinc-500 dark:text-zinc-400">
            {todayDate}
          </span>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-black text-zinc-900 dark:text-white">
              Painel Editorial Diário
            </h2>
          </div>
        </div>
      </div>

      {/* Trio de Slots do Dia */}
      <div className="hidden lg:flex items-center gap-3">
        <Link
          href="/aprovacao"
          className="flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs hover:border-red-500 transition"
        >
          <span className="font-bold text-zinc-600 dark:text-zinc-300">09h Manhã:</span>
          {morningPost?.status === 'approved' ? (
            <span className="flex items-center gap-1 font-semibold text-emerald-600">
              <CheckCircle2 className="h-3.5 w-3.5" /> Aprovado
            </span>
          ) : (
            <span className="flex items-center gap-1 font-semibold text-amber-600">
              <Clock className="h-3.5 w-3.5" /> Pendente
            </span>
          )}
        </Link>

        <Link
          href="/aprovacao"
          className="flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs hover:border-red-500 transition"
        >
          <span className="font-bold text-zinc-600 dark:text-zinc-300">14h Tarde:</span>
          {afternoonPost?.status === 'approved' ? (
            <span className="flex items-center gap-1 font-semibold text-emerald-600">
              <CheckCircle2 className="h-3.5 w-3.5" /> Aprovado
            </span>
          ) : (
            <span className="flex items-center gap-1 font-semibold text-amber-600">
              <Clock className="h-3.5 w-3.5" /> Pendente
            </span>
          )}
        </Link>

        <Link
          href="/aprovacao"
          className="flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs hover:border-red-500 transition"
        >
          <span className="font-bold text-zinc-600 dark:text-zinc-300">19h Noite:</span>
          {eveningPost?.status === 'approved' ? (
            <span className="flex items-center gap-1 font-semibold text-emerald-600">
              <CheckCircle2 className="h-3.5 w-3.5" /> Aprovado
            </span>
          ) : (
            <span className="flex items-center gap-1 font-semibold text-amber-600">
              <Clock className="h-3.5 w-3.5" /> Pendente
            </span>
          )}
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/radar"
          className="flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-red-600/20 hover:bg-red-700 transition"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Ver Notícias Quentes</span>
        </Link>
      </div>
    </header>
  );
}
