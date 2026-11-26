'use client';

import React, { useState } from 'react';
import { usePosts } from '@/context/PostContext';
import { useRouter } from 'next/navigation';
import {
  History,
  Search,
  Filter,
  Copy,
  Check,
  CheckCircle2,
  Clock,
  XCircle,
  ExternalLink,
} from 'lucide-react';

export default function HistoryPage() {
  const router = useRouter();
  const { posts, setSelectedPost } = usePosts();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPosts = posts.filter((p) => {
    const matchesSearch =
      p.headline.toLowerCase().includes(search.toLowerCase()) ||
      p.caption.toLowerCase().includes(search.toLowerCase()) ||
      p.hashtags.some((t) => t.toLowerCase().includes(search.toLowerCase()));

    if (statusFilter === 'all') return matchesSearch;
    return matchesSearch && p.status === statusFilter;
  });

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2500);
    } catch (e) {
      console.warn('Erro ao copiar:', e);
    }
  };

  const handleOpenApproval = (post: typeof posts[0]) => {
    setSelectedPost(post);
    router.push('/aprovacao');
  };

  return (
    <div className="space-y-6 p-6 lg:p-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-white flex items-center gap-2">
          <History className="h-6 w-6 text-red-600" />
          Histórico & Arquivo de Conteúdos
        </h1>
        <p className="text-xs text-zinc-500">
          Registro completo de todos os posts gerados para @centraldolulaoficial_, com opções de busca, cópia imediata e auditoria.
        </p>
      </div>

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 shadow-sm">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Buscar por palavras-chave, temas ou hashtags..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-10 pr-4 py-2 text-xs text-zinc-900 dark:text-white focus:border-red-600 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          <Filter className="h-3.5 w-3.5 text-zinc-400" />
          {['all', 'suggested', 'approved', 'rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                statusFilter === status
                  ? 'bg-red-600 text-white'
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              {status === 'all' ? 'Todos' : status === 'suggested' ? 'Sugeridos' : status === 'approved' ? 'Aprovados' : 'Descartados'}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de Posts Históricos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredPosts.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 p-12 text-center text-zinc-400">
            Nenhum post encontrado com os critérios de busca.
          </div>
        ) : (
          filteredPosts.map((post) => (
            <div
              key={post.id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-sm hover:border-red-500/40 transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-red-100 dark:bg-red-950/70 px-2 py-0.5 text-[10px] font-bold text-red-700 dark:text-red-400">
                      {post.slot === 'morning' ? '🌅 Manhã' : post.slot === 'afternoon' ? '☀️ Tarde' : '🌙 Noite'}
                    </span>
                    <span className="text-xs text-zinc-400">
                      {post.scheduled_date} • {post.scheduled_time || '09:00'}
                    </span>
                  </div>

                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      post.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400'
                        : post.status === 'rejected'
                        ? 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-400'
                    }`}
                  >
                    {post.status === 'approved' && '✓ Aprovado'}
                    {post.status === 'suggested' && '⏳ Sugerido'}
                    {post.status === 'rejected' && '✕ Descartado'}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-zinc-900 dark:text-white leading-snug">
                  {post.headline}
                </h3>

                <p className="text-xs text-zinc-500 line-clamp-3 leading-relaxed">
                  {post.caption}
                </p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {post.hashtags.map((tag, i) => (
                    <span key={i} className="text-[10px] text-blue-600 dark:text-blue-400 font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Botões de Ação */}
              <div className="flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800/80 pt-3">
                <button
                  onClick={() => handleCopy(post.id, `${post.caption}\n\n${post.hashtags.join(' ')}`)}
                  className="flex items-center gap-1 text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-red-600"
                >
                  {copiedId === post.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" /> Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copiar Legenda
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleOpenApproval(post)}
                  className="flex items-center gap-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-800 dark:text-zinc-200 hover:bg-red-50 hover:text-red-600 transition"
                >
                  <span>Abrir no Editor</span>
                  <ExternalLink className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
