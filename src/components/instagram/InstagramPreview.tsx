'use client';

import React, { useState } from 'react';
import { Post } from '@/types/database';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, CheckCircle2 } from 'lucide-react';

interface InstagramPreviewProps {
  post: Post | null;
}

export function InstagramPreview({ post }: InstagramPreviewProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  if (!post) {
    return (
      <div className="flex h-96 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-zinc-200 dark:border-zinc-800 p-8 text-center text-zinc-400">
        <p className="text-sm font-medium">Nenhum post selecionado para pré-visualização</p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[400px] overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black shadow-2xl transition-all">
      {/* Top Header do Post */}
      <div className="flex items-center justify-between px-3.5 py-3 border-b border-zinc-100 dark:border-zinc-900">
        <div className="flex items-center gap-2.5">
          {/* Avatar com gradiente de Stories */}
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-[2px]">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-red-700 text-xs font-black text-white">
              CL
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="text-xs font-bold text-zinc-900 dark:text-white hover:underline cursor-pointer">
                centraldolulaoficial_
              </span>
              <CheckCircle2 className="h-3.5 w-3.5 fill-blue-500 text-white" />
            </div>
            <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
              {post.slot === 'morning' ? 'Edição da Manhã' : post.slot === 'afternoon' ? 'Edição da Tarde' : 'Edição da Noite'} • Brasília, Brasil
            </span>
          </div>
        </div>
        <button className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white p-1">
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>

      {/* Imagem / Card Visual (Aspect Ratio 4:5 estilo feed Instagram) */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-950 flex flex-col justify-end">
        {post.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.image_url}
            alt={post.headline}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-red-950 via-zinc-900 to-black" />
        )}

        {/* Overlay editorial característico de perfis de notícias políticas */}
        <div className="relative z-10 bg-gradient-to-t from-black via-black/80 to-transparent p-4 pt-12 text-white">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded bg-red-600 px-2 py-0.5 text-[10px] font-black tracking-wider uppercase text-white shadow">
            <span>🚨 DESTAQUE DO DIA</span>
          </div>
          <h2 className="text-base font-black leading-tight tracking-tight text-white drop-shadow-md">
            {post.headline}
          </h2>
          {post.subheadline && (
            <p className="mt-1.5 text-xs text-yellow-300 font-medium line-clamp-2">
              {post.subheadline}
            </p>
          )}
          <div className="mt-3 flex items-center justify-between text-[10px] text-zinc-400 border-t border-white/10 pt-2">
            <span className="font-semibold text-zinc-300">@centraldolulaoficial_</span>
            <span>Arrasta para o lado ➡️</span>
          </div>
        </div>
      </div>

      {/* Ações (Curtir, Comentar, Compartilhar, Salvar) */}
      <div className="px-3.5 pt-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className="transition-transform active:scale-125"
            >
              <Heart
                className={`h-6 w-6 transition-colors ${
                  isLiked
                    ? 'fill-red-600 text-red-600'
                    : 'text-zinc-800 dark:text-zinc-200 hover:text-zinc-500'
                }`}
              />
            </button>
            <button className="text-zinc-800 dark:text-zinc-200 hover:text-zinc-500">
              <MessageCircle className="h-6 w-6" />
            </button>
            <button className="text-zinc-800 dark:text-zinc-200 hover:text-zinc-500">
              <Send className="h-6 w-6" />
            </button>
          </div>
          <button
            onClick={() => setIsSaved(!isSaved)}
            className="text-zinc-800 dark:text-zinc-200 hover:text-zinc-500"
          >
            <Bookmark
              className={`h-6 w-6 ${isSaved ? 'fill-current' : ''}`}
            />
          </button>
        </div>

        {/* Contador de curtidas simulado */}
        <div className="mt-2 text-xs font-bold text-zinc-900 dark:text-zinc-100">
          {isLiked ? '1.439 curtidas' : '1.438 curtidas'}
        </div>

        {/* Legenda formatada */}
        <div className="mt-1 text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
          <span className="mr-1.5 font-bold text-zinc-950 dark:text-white">
            centraldolulaoficial_
          </span>
          <div className="inline">
            {isExpanded ? (
              <div className="mt-1 whitespace-pre-line">
                {post.caption}
                <div className="mt-2 flex flex-wrap gap-1 font-semibold text-blue-600 dark:text-blue-400">
                  {post.hashtags.map((tag, i) => (
                    <span key={i} className="hover:underline cursor-pointer">
                      {tag}{' '}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <span>
                {post.caption.slice(0, 95)}...{' '}
                <button
                  onClick={() => setIsExpanded(true)}
                  className="font-medium text-zinc-500 hover:text-zinc-700 dark:text-zinc-400"
                >
                  mais
                </button>
              </span>
            )}
          </div>
        </div>

        {/* Comentários simulados */}
        <div className="mt-2 text-[11px] text-zinc-500 dark:text-zinc-400 cursor-pointer hover:underline">
          Ver todos os 192 comentários
        </div>

        {/* Timestamp */}
        <div className="mt-1 pb-3 text-[10px] uppercase text-zinc-400 dark:text-zinc-500">
          Programado para {post.scheduled_time || '09:00'} • {post.scheduled_date}
        </div>
      </div>
    </div>
  );
}
