'use client';

import React from 'react';
import Link from 'next/link';
import { usePosts } from '@/context/PostContext';
import {
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowRight,
  TrendingUp,
  FileText,
  AlertCircle,
  Radio,
  ExternalLink,
} from 'lucide-react';

export default function DashboardPage() {
  const { posts, news, approvePost, setSelectedPost, regeneratePostAI, isGeneratingAI } = usePosts();

  const morningPost = posts.find((p) => p.slot === 'morning');
  const afternoonPost = posts.find((p) => p.slot === 'afternoon');
  const eveningPost = posts.find((p) => p.slot === 'evening');

  const pendingCount = posts.filter((p) => p.status === 'suggested').length;
  const approvedCount = posts.filter((p) => p.status === 'approved').length;

  const slots = [
    { title: 'Slot 1: Manhã (09:00)', post: morningPost, icon: '🌅' },
    { title: 'Slot 2: Tarde (14:00)', post: afternoonPost, icon: '☀️' },
    { title: 'Slot 3: Noite (19:00)', post: eveningPost, icon: '🌙' },
  ];

  return (
    <div className="space-y-8 p-6 lg:p-8">
      {/* Top Banner de Boas-vindas */}
      <div className="rounded-3xl bg-gradient-to-r from-red-600 via-red-700 to-red-800 p-6 lg:p-8 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Central do Lula Oficial (@centraldolulaoficial_)
            </div>
            <h1 className="text-2xl lg:text-3xl font-black tracking-tight">
              Produção Editorial & Automação Inteligente
            </h1>
            <p className="text-sm text-red-100 leading-relaxed">
              Sistema de curadoria diária, geração de posts para o feed, criação de legendas com alto engajamento e prompts visuais fotojornalísticos prontos para publicação.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/aprovacao"
              className="flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-red-600 shadow-md hover:bg-red-50 transition"
            >
              <span>Ir para Mesa de Aprovação</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Cards de Métricas Rápidas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-sm">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="text-xs font-semibold">Meta de Posts Hoje</span>
            <FileText className="h-4 w-4 text-blue-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-black text-zinc-900 dark:text-white">3</span>
            <span className="text-xs text-zinc-500">posts planejados</span>
          </div>
          <div className="mt-2 text-xs text-emerald-600 font-medium">
            Slots: 09h • 14h • 19h
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-sm">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="text-xs font-semibold">Aguardando Aprovação</span>
            <AlertCircle className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-black text-amber-600">{pendingCount}</span>
            <span className="text-xs text-zinc-500">precisam de revisão</span>
          </div>
          <div className="mt-2 text-xs text-amber-600 font-medium">
            Exigem aprovação manual
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-sm">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="text-xs font-semibold">Posts Aprovados</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-black text-emerald-600">{approvedCount}</span>
            <span className="text-xs text-zinc-500">prontos para o ar</span>
          </div>
          <div className="mt-2 text-xs text-emerald-600 font-medium">
            Legendas e tags preparadas
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-sm">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="text-xs font-semibold">Radar de Notícias</span>
            <Radio className="h-4 w-4 text-red-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-black text-zinc-900 dark:text-white">{news.length}</span>
            <span className="text-xs text-zinc-500">notícias monitoradas</span>
          </div>
          <div className="mt-2 text-xs text-zinc-500 font-medium">
            Agência Brasil, Gov & Google
          </div>
        </div>
      </div>

      {/* Seção Principal: O Trio de Posts do Dia */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-black text-zinc-900 dark:text-white">
              Grade Editorial de Hoje (3 Posts)
            </h2>
            <p className="text-xs text-zinc-500">
              Revise, edite ou aprove o trio de conteúdos gerados para o perfil.
            </p>
          </div>
          <Link
            href="/aprovacao"
            className="text-xs font-bold text-red-600 dark:text-red-400 hover:underline flex items-center gap-1"
          >
            Abrir Mesa de Aprovação Completa <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {slots.map(({ title, post, icon }, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-sm hover:border-red-500/50 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                    <span>{icon}</span> {title}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      post?.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-400'
                    }`}
                  >
                    {post?.status === 'approved' ? '✓ Aprovado' : '⏳ Sugerido'}
                  </span>
                </div>

                {post ? (
                  <>
                    <h3 className="text-sm font-bold leading-snug text-zinc-900 dark:text-white line-clamp-3">
                      {post.headline}
                    </h3>
                    <p className="text-xs text-zinc-500 line-clamp-3">
                      {post.caption}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {post.hashtags.slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-1.5 py-0.5 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                      {post.hashtags.length > 3 && (
                        <span className="text-[10px] text-zinc-400">
                          +{post.hashtags.length - 3}
                        </span>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="py-8 text-center text-xs text-zinc-400">
                    Nenhum post gerado para este slot
                  </div>
                )}
              </div>

              {post && (
                <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-2">
                  <Link
                    href="/aprovacao"
                    onClick={() => setSelectedPost(post)}
                    className="flex-1 text-center rounded-xl bg-zinc-100 dark:bg-zinc-900 py-2 text-xs font-bold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition"
                  >
                    Editar / Prévia
                  </Link>

                  {post.status !== 'approved' && (
                    <button
                      onClick={() => approvePost(post.id)}
                      className="rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition"
                    >
                      Aprovar
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Notícias Recentes do Radar */}
      <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-black text-zinc-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-red-600" />
              Notícias Monitoradas em Alta
            </h2>
            <p className="text-xs text-zinc-500">
              Notícias mais relevantes capturadas pelas fontes oficiais para gerar novos posts.
            </p>
          </div>
          <Link
            href="/radar"
            className="text-xs font-bold text-red-600 hover:underline flex items-center gap-1"
          >
            Ver todas no Radar <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {news.slice(0, 4).map((item) => (
            <div key={item.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1 max-w-3xl">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-red-100 dark:bg-red-950 px-2 py-0.5 text-[10px] font-bold text-red-700 dark:text-red-400">
                    Relevância: {item.relevance_score}%
                  </span>
                  <span className="text-xs text-zinc-400 font-medium">
                    {item.source_name || 'Fonte Oficial'}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-white hover:text-red-600 transition">
                  {item.title}
                </h4>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {item.source_url && (
                  <a
                    href={item.source_url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <Link
                  href="/radar"
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:border-red-500 transition"
                >
                  Gerar Post
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
