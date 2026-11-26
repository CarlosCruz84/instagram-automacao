'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  CheckSquare,
  Radio,
  CalendarDays,
  History,
  Settings,
  Flame,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';
import { usePosts } from '@/context/PostContext';

export function Sidebar() {
  const pathname = usePathname();
  const { fetchFreshNews, isLoadingNews, posts } = usePosts();

  const pendingCount = posts.filter((p) => p.status === 'suggested').length;

  const navItems = [
    {
      label: 'Painel Geral',
      href: '/painel',
      icon: LayoutDashboard,
    },
    {
      label: 'Mesa de Aprovação',
      href: '/aprovacao',
      icon: CheckSquare,
      badge: pendingCount > 0 ? pendingCount : null,
    },
    {
      label: 'Radar de Notícias',
      href: '/radar',
      icon: Radio,
    },
    {
      label: 'Calendário Editorial',
      href: '/calendario',
      icon: CalendarDays,
    },
    {
      label: 'Histórico & Arquivo',
      href: '/historico',
      icon: History,
    },
    {
      label: 'Configurações',
      href: '/configuracoes',
      icon: Settings,
    },
  ];

  return (
    <aside className="w-64 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex flex-col justify-between p-4 shrink-0 h-screen sticky top-0 overflow-y-auto">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 text-white font-black text-lg shadow-lg shadow-red-600/30">
            <Flame className="h-5 w-5 fill-white text-white" />
          </div>
          <div>
            <h1 className="text-sm font-black tracking-tight text-zinc-950 dark:text-white leading-tight">
              CENTRAL DO LULA
            </h1>
            <p className="text-[11px] font-semibold text-red-600 dark:text-red-400">
              Automação Instagram
            </p>
          </div>
        </div>

        {/* Perfil Instagram Link Card */}
        <a
          href="https://www.instagram.com/centraldolulaoficial_"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between rounded-xl bg-gradient-to-r from-red-50 to-amber-50 dark:from-red-950/30 dark:to-zinc-900 border border-red-200/60 dark:border-red-900/40 p-3 hover:scale-[1.01] transition-transform"
        >
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
              @centraldolulaoficial_
            </span>
          </div>
          <ExternalLink className="h-3.5 w-3.5 text-zinc-500" />
        </a>

        {/* Menu Navigation */}
        <nav className="space-y-1">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
            Módulos Editoriais
          </div>
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href === '/painel' && pathname === '/');
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-red-600 text-white font-bold shadow-md shadow-red-600/20'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-zinc-500'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      isActive
                        ? 'bg-white text-red-600'
                        : 'bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer / Status do Sistema */}
      <div className="space-y-3 pt-6 border-t border-zinc-200 dark:border-zinc-800">
        <button
          onClick={() => fetchFreshNews()}
          disabled={isLoadingNews}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 py-2 px-3 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isLoadingNews ? 'animate-spin' : ''}`} />
          {isLoadingNews ? 'Buscando Notícias...' : 'Sincronizar Feeds RSS'}
        </button>

        <div className="rounded-xl bg-zinc-50 dark:bg-zinc-900/60 p-3 text-xs text-zinc-500 border border-zinc-100 dark:border-zinc-800/80">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">Status IA</span>
            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Operacional
            </span>
          </div>
          <div className="mt-1 text-[10px] text-zinc-400">
            3 slots diários programados
          </div>
        </div>
      </div>
    </aside>
  );
}
