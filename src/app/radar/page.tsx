'use client';

import React, { useState } from 'react';
import { usePosts } from '@/context/PostContext';
import { RawNews, SlotTime } from '@/types/database';
import { useRouter } from 'next/navigation';
import {
  Radio,
  RefreshCw,
  Search,
  ExternalLink,
  Sparkles,
  TrendingUp,
  Filter,
  CheckCircle,
} from 'lucide-react';

export default function NewsRadarPage() {
  const router = useRouter();
  const { news, fetchFreshNews, isLoadingNews, generatePostFromNews, isGeneratingAI } = usePosts();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [generatingForId, setGeneratingForId] = useState<string | null>(null);

  const filteredNews = news.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.summary && item.summary.toLowerCase().includes(searchQuery.toLowerCase()));

    if (selectedCategory === 'all') return matchesSearch;
    if (selectedCategory === 'brasil') return matchesSearch && item.source_name?.includes('Brasil');
    if (selectedCategory === 'gov') return matchesSearch && item.source_name?.includes('Gov');
    return matchesSearch;
  });

  const handleGenerate = async (item: RawNews, slot: SlotTime) => {
    setGeneratingForId(item.id + slot);
    try {
      await generatePostFromNews(item, slot);
      router.push('/aprovacao');
    } catch (e) {
      console.warn('Erro ao gerar:', e);
    } finally {
      setGeneratingForId(null);
    }
  };

  return (
    <div className="space-y-6 p-6 lg:p-8">
      {/* Header do Radar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-white flex items-center gap-2">
            <Radio className="h-6 w-6 text-red-600 animate-pulse" />
            Radar de Notícias & Tendências
          </h1>
          <p className="text-xs text-zinc-500">
            Monitoramento de fontes confiáveis em tempo real (Agência Brasil, Agência Gov e Google News) com cálculo de relevância política.
          </p>
        </div>

        <button
          onClick={() => fetchFreshNews()}
          disabled={isLoadingNews}
          className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-red-600/20 hover:bg-red-700 disabled:opacity-50 transition"
        >
          <RefreshCw className={`h-4 w-4 ${isLoadingNews ? 'animate-spin' : ''}`} />
          {isLoadingNews ? 'Consultando Feeds...' : 'Atualizar Feeds Agora'}
        </button>
      </div>

      {/* Barra de Filtros e Busca */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 shadow-sm">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Buscar por palavras-chave (ex: emprego, piso, saúde)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-10 pr-4 py-2 text-xs text-zinc-900 dark:text-white focus:border-red-600 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          <Filter className="h-3.5 w-3.5 text-zinc-400" />
          <button
            onClick={() => setSelectedCategory('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              selectedCategory === 'all'
                ? 'bg-red-600 text-white'
                : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400'
            }`}
          >
            Todas ({news.length})
          </button>
          <button
            onClick={() => setSelectedCategory('brasil')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              selectedCategory === 'brasil'
                ? 'bg-red-600 text-white'
                : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400'
            }`}
          >
            Agência Brasil
          </button>
          <button
            onClick={() => setSelectedCategory('gov')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              selectedCategory === 'gov'
                ? 'bg-red-600 text-white'
                : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400'
            }`}
          >
            Agência Gov
          </button>
        </div>
      </div>

      {/* Lista de Notícias */}
      <div className="space-y-4">
        {filteredNews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 p-12 text-center text-zinc-400">
            Nenhuma notícia encontrada com os filtros atuais.
          </div>
        ) : (
          filteredNews.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-sm hover:border-red-500/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-5"
            >
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-red-100 dark:bg-red-950/70 px-2.5 py-0.5 text-[11px] font-bold text-red-700 dark:text-red-400 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" /> Relevância {item.relevance_score}%
                  </span>
                  <span className="text-xs font-semibold text-zinc-500">
                    {item.source_name || 'Fonte Oficial'}
                  </span>
                  {item.published_at && (
                    <span className="text-[11px] text-zinc-400">
                      • {new Date(item.published_at).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-zinc-900 dark:text-white leading-snug">
                  {item.title}
                </h3>

                {item.summary && (
                  <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2">
                    {item.summary}
                  </p>
                )}

                {item.source_url && (
                  <a
                    href={item.source_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline pt-1"
                  >
                    Ler matéria original completa <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>

              {/* Ações de Geração com IA para cada slot */}
              <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0 border-t md:border-t-0 md:border-l border-zinc-100 dark:border-zinc-800 pt-3 md:pt-0 md:pl-5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 text-center md:text-left">
                  Transformar em Post com IA:
                </span>

                <div className="flex flex-wrap md:flex-col gap-2">
                  <button
                    onClick={() => handleGenerate(item, 'morning')}
                    disabled={isGeneratingAI}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-800 dark:text-zinc-200 hover:bg-red-50 hover:text-red-600 hover:border-red-300 dark:hover:bg-red-950/30 transition"
                  >
                    <Sparkles className="h-3 w-3 text-red-500" />
                    <span>🌅 Slot Manhã (09h)</span>
                  </button>

                  <button
                    onClick={() => handleGenerate(item, 'afternoon')}
                    disabled={isGeneratingAI}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-800 dark:text-zinc-200 hover:bg-red-50 hover:text-red-600 hover:border-red-300 dark:hover:bg-red-950/30 transition"
                  >
                    <Sparkles className="h-3 w-3 text-red-500" />
                    <span>☀️ Slot Tarde (14h)</span>
                  </button>

                  <button
                    onClick={() => handleGenerate(item, 'evening')}
                    disabled={isGeneratingAI}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-800 dark:text-zinc-200 hover:bg-red-50 hover:text-red-600 hover:border-red-300 dark:hover:bg-red-950/30 transition"
                  >
                    <Sparkles className="h-3 w-3 text-red-500" />
                    <span>🌙 Slot Noite (19h)</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
