'use client';

import React from 'react';
import { usePosts } from '@/context/PostContext';
import { InstagramPreview } from '@/components/instagram/InstagramPreview';
import { PostEditor } from '@/components/approval/PostEditor';
import { CheckCircle2, Clock, Sparkles } from 'lucide-react';

export default function ApprovalDeskPage() {
  const { posts, selectedPost, setSelectedPost } = usePosts();

  return (
    <div className="space-y-6 p-6 lg:p-8">
      {/* Header da Página */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-white flex items-center gap-2">
            Mesa de Aprovação Editorial
          </h1>
          <p className="text-xs text-zinc-500">
            Validação humana obrigatória antes da publicação: confira o preview no feed do Instagram, refine títulos e aprove.
          </p>
        </div>

        {/* Seletor Rápido de Posts */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {posts.map((p) => {
            const isSelected = selectedPost?.id === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedPost(p)}
                className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all shrink-0 ${
                  isSelected
                    ? 'bg-red-600 text-white shadow-md shadow-red-600/25'
                    : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:border-red-400'
                }`}
              >
                <span>
                  {p.slot === 'morning' ? '🌅 Manhã' : p.slot === 'afternoon' ? '☀️ Tarde' : '🌙 Noite'}
                </span>
                {p.status === 'approved' ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Clock className="h-3.5 w-3.5 text-amber-400" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid Principal: Editor (Esq) + Preview Instagram Mobile (Dir) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Coluna do Editor (7 colunas em telas grandes) */}
        <div className="xl:col-span-7 space-y-6">
          <PostEditor post={selectedPost} />
        </div>

        {/* Coluna do Preview Instagram (5 colunas em telas grandes) */}
        <div className="xl:col-span-5 sticky top-24">
          <div className="mb-3 flex items-center justify-between px-2">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              Simulador do Feed do Instagram
            </span>
            <span className="text-[11px] text-zinc-400">
              Mockup 4:5 @centraldolulaoficial_
            </span>
          </div>
          <InstagramPreview post={selectedPost} />
        </div>
      </div>
    </div>
  );
}
