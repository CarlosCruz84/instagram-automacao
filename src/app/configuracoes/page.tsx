'use client';

import React, { useState } from 'react';
import { initialSources } from '@/lib/mock-data';
import {
  Settings,
  Database,
  Key,
  Radio,
  Sliders,
  Check,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

export default function SettingsPage() {
  const [sources, setSources] = useState(initialSources);
  const [newSourceName, setNewSourceName] = useState('');
  const [newSourceUrl, setNewSourceUrl] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [aiSettings, setAiSettings] = useState({
    tone: 'Informativo, popular, combativo e esperançoso',
    persona: 'Assistente editorial de comunicação política oficial do perfil @centraldolulaoficial_. Destaca programas sociais, conquistas econômicas, valorização do trabalhador e combate a fake news.',
    hashtags: '#CentralDoLula, #Lula, #GovernoLula, #Brasil, #PoliticaBrasileira, #NoticiasDoBrasil',
  });

  const handleAddSource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSourceName || !newSourceUrl) return;

    const newSource = {
      id: 'source-' + Date.now(),
      name: newSourceName,
      url_rss: newSourceUrl,
      category: 'personalizado',
      is_active: true,
      check_interval_minutes: 60,
      created_at: new Date().toISOString(),
    };

    setSources([...sources, newSource]);
    setNewSourceName('');
    setNewSourceUrl('');
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleToggleSource = (id: string) => {
    setSources(
      sources.map((s) => (s.id === id ? { ...s, is_active: !s.is_active } : s))
    );
  };

  return (
    <div className="space-y-8 p-6 lg:p-8 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-white flex items-center gap-2">
          <Settings className="h-6 w-6 text-red-600" />
          Configurações da Plataforma
        </h1>
        <p className="text-xs text-zinc-500">
          Gerencie as fontes de dados de notícias, personalize as diretrizes da IA e consulte as conexões do banco de dados Supabase.
        </p>
      </div>

      {/* Seção 1: Fontes de Notícias RSS */}
      <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <Radio className="h-5 w-5 text-red-600" />
            <h2 className="text-sm font-black text-zinc-900 dark:text-white">
              Fontes de Notícias RSS Monitoradas
            </h2>
          </div>
          <span className="text-xs text-zinc-400">
            {sources.filter((s) => s.is_active).length} ativas
          </span>
        </div>

        <div className="space-y-3">
          {sources.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-zinc-900/50 p-3.5"
            >
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-zinc-900 dark:text-white">
                  {s.name}
                </span>
                <p className="text-[11px] text-zinc-400 truncate max-w-md">
                  {s.url_rss}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleToggleSource(s.id)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    s.is_active
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400'
                      : 'bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                  }`}
                >
                  {s.is_active ? 'Ativo' : 'Pausado'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Formulário para Adicionar Fonte */}
        <form onSubmit={handleAddSource} className="pt-2 flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            placeholder="Nome da Fonte (ex: Agência Brasil - Saúde)"
            value={newSourceName}
            onChange={(e) => setNewSourceName(e.target.value)}
            className="flex-1 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-xs text-zinc-900 dark:text-white focus:border-red-600 focus:outline-none"
          />
          <input
            type="url"
            placeholder="URL do feed RSS (ex: https://.../feed.xml)"
            value={newSourceUrl}
            onChange={(e) => setNewSourceUrl(e.target.value)}
            className="flex-1 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-xs text-zinc-900 dark:text-white focus:border-red-600 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700 transition"
          >
            Adicionar Fonte
          </button>
        </form>
      </div>

      {/* Seção 2: Personalização do Tom da IA (@centraldolulaoficial_) */}
      <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <Sliders className="h-5 w-5 text-purple-600" />
            <h2 className="text-sm font-black text-zinc-900 dark:text-white">
              Diretrizes Editoriais da IA (Persona do Perfil)
            </h2>
          </div>
          <span className="text-xs text-purple-600 font-semibold">
            Calibrado para @centraldolulaoficial_
          </span>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
              Tom de Voz Predominante
            </label>
            <input
              type="text"
              value={aiSettings.tone}
              onChange={(e) => setAiSettings({ ...aiSettings, tone: e.target.value })}
              className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2 text-xs text-zinc-900 dark:text-white focus:border-purple-600 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
              Descrição da Persona & Princípios
            </label>
            <textarea
              rows={3}
              value={aiSettings.persona}
              onChange={(e) => setAiSettings({ ...aiSettings, persona: e.target.value })}
              className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2 text-xs text-zinc-900 dark:text-white focus:border-purple-600 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
              Hashtags Obrigatórias Padrão
            </label>
            <input
              type="text"
              value={aiSettings.hashtags}
              onChange={(e) => setAiSettings({ ...aiSettings, hashtags: e.target.value })}
              className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2 text-xs text-zinc-900 dark:text-white focus:border-purple-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Seção 3: Conexão com o Supabase & Chaves de API */}
      <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
          <Database className="h-5 w-5 text-emerald-600" />
          <h2 className="text-sm font-black text-zinc-900 dark:text-white">
            Conexão Supabase & Chaves de API
          </h2>
        </div>

        <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 p-4 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400 space-y-2">
          <div className="flex items-center gap-2 text-emerald-600 font-bold">
            <ShieldCheck className="h-4 w-4" />
            <span>Script SQL Pronto para Execução</span>
          </div>
          <p>
            O script completo de criação das tabelas, índices e triggers está disponível no projeto em:
            <code className="mx-1 px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 font-mono text-zinc-800 dark:text-zinc-200">
              supabase/schema.sql
            </code>
          </p>
          <p>
            Para conectar o seu banco em produção, crie um arquivo <code className="font-mono text-zinc-800 dark:text-zinc-200">.env.local</code> na raiz do projeto com as chaves:
          </p>
          <pre className="rounded-lg bg-zinc-900 p-3 text-[11px] text-zinc-200 font-mono overflow-x-auto">
{`NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key-aqui

# Opcional (para IA personalizada via API direta):
OPENAI_API_KEY=sk-...
GEMINI_API_KEY=AIza...`}
          </pre>
        </div>
      </div>
    </div>
  );
}
