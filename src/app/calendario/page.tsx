'use client';

import React, { useState, useEffect } from 'react';
import { usePosts } from '@/context/PostContext';
import { useRouter } from 'next/navigation';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { format, startOfWeek, addDays, isSameDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function CalendarPage() {
  const router = useRouter();
  const { posts, setSelectedPost } = usePosts();
  const [currentWeekStart, setCurrentWeekStart] = useState<Date>(
    new Date('2026-10-26T00:00:00Z')
  );
  const [todayStr, setTodayStr] = useState<string>('');

  useEffect(() => {
    const now = new Date();
    setTodayStr(format(now, 'yyyy-MM-dd'));
    setCurrentWeekStart(startOfWeek(now, { weekStartsOn: 1 }));
  }, []);

  const weekDays = Array.from({ length: 7 }).map((_, i) => addDays(currentWeekStart, i));

  const slots = [
    { key: 'morning', label: '09:00 - Manhã', icon: '🌅' },
    { key: 'afternoon', label: '14:00 - Tarde', icon: '☀️' },
    { key: 'evening', label: '19:00 - Noite', icon: '🌙' },
  ];

  const handlePostClick = (post: typeof posts[0]) => {
    setSelectedPost(post);
    router.push('/aprovacao');
  };

  return (
    <div className="space-y-6 p-6 lg:p-8">
      {/* Header do Calendário */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-white flex items-center gap-2">
            <CalendarDays className="h-6 w-6 text-red-600" />
            Calendário Editorial
          </h1>
          <p className="text-xs text-zinc-500">
            Programação dos 3 slots diários do perfil @centraldolulaoficial_ com status visual de cada post.
          </p>
        </div>

        {/* Navegação de Semana */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentWeekStart(addDays(currentWeekStart, -7))}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 px-2">
            Semana de {format(currentWeekStart, "d 'de' MMMM", { locale: ptBR })}
          </span>
          <button
            onClick={() => setCurrentWeekStart(addDays(currentWeekStart, 7))}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Grade Semanal */}
      <div className="overflow-x-auto rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 shadow-sm">
        <div className="min-w-[950px] grid grid-cols-7 gap-3">
          {weekDays.map((day, idx) => {
            const dateStr = format(day, 'yyyy-MM-dd');
            const isToday = todayStr ? dateStr === todayStr : false;
            const dayPosts = posts.filter((p) => p.scheduled_date === dateStr);

            return (
              <div
                key={idx}
                className={`flex flex-col gap-3 rounded-2xl p-3 border ${
                  isToday
                    ? 'border-red-500 bg-red-50/20 dark:bg-red-950/20'
                    : 'border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/30'
                }`}
              >
                {/* Header do Dia */}
                <div className="border-b border-zinc-200/60 dark:border-zinc-800/60 pb-2">
                  <span className="text-[11px] font-bold uppercase text-zinc-400 block">
                    {format(day, 'EEE', { locale: ptBR })}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-base font-black text-zinc-900 dark:text-white">
                      {format(day, 'd')}
                    </span>
                    {isToday && (
                      <span className="rounded bg-red-600 px-1.5 py-0.2 text-[9px] font-bold text-white uppercase">
                        Hoje
                      </span>
                    )}
                  </div>
                </div>

                {/* Slots do Dia */}
                <div className="space-y-2.5 flex-1">
                  {slots.map((slot) => {
                    const post = dayPosts.find((p) => p.slot === slot.key);

                    return (
                      <div
                        key={slot.key}
                        className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-2 text-xs flex flex-col justify-between min-h-[90px]"
                      >
                        <div className="flex items-center justify-between text-[10px] text-zinc-400 font-semibold mb-1">
                          <span>{slot.icon} {slot.label}</span>
                          {post && (
                            <span>
                              {post.status === 'approved' ? (
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                              ) : (
                                <AlertCircle className="h-3.5 w-3.5 text-amber-500" />
                              )}
                            </span>
                          )}
                        </div>

                        {post ? (
                          <div
                            onClick={() => handlePostClick(post)}
                            className="cursor-pointer group flex-1"
                          >
                            <p className="text-[11px] font-bold text-zinc-800 dark:text-zinc-200 group-hover:text-red-600 line-clamp-2 leading-tight">
                              {post.headline}
                            </p>
                            <span
                              className={`mt-2 inline-block rounded px-1.5 py-0.5 text-[9px] font-bold ${
                                post.status === 'approved'
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400'
                                  : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-400'
                              }`}
                            >
                              {post.status === 'approved' ? 'Aprovado' : 'Aguardando'}
                            </span>
                          </div>
                        ) : (
                          <div className="flex flex-1 items-center justify-center text-[10px] text-zinc-400 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg">
                            Slot livre
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
