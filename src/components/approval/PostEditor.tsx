'use client';

import React, { useState } from 'react';
import { Post } from '@/types/database';
import { usePosts } from '@/context/PostContext';
import {
  CheckCircle2,
  Sparkles,
  Copy,
  XCircle,
  Image as ImageIcon,
  Check,
  Calendar,
  Clock,
  ExternalLink,
} from 'lucide-react';

interface PostEditorProps {
  post: Post | null;
}

export function PostEditor({ post }: PostEditorProps) {
  const { approvePost, rejectPost, updatePost, regeneratePostAI, isGeneratingAI } = usePosts();
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  if (!post) {
    return (
      <div className="flex h-full items-center justify-center p-8 text-center text-zinc-400">
        <p>Selecione um post na lista para editar ou aprovar.</p>
      </div>
    );
  }

  const handleCopyCaption = async () => {
    const textToCopy = `${post.caption}\n\n${post.hashtags.join(' ')}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 2500);
    } catch (e) {
      console.warn('Erro ao copiar texto:', e);
    }
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(post.image_prompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2500);
    } catch (e) {
      console.warn('Erro ao copiar prompt:', e);
    }
  };

  const handleHashtagChange = (index: number, value: string) => {
    const newTags = [...post.hashtags];
    newTags[index] = value;
    updatePost(post.id, { hashtags: newTags });
  };

  const handleAddHashtag = () => {
    updatePost(post.id, { hashtags: [...post.hashtags, '#NovaTag'] });
  };

  const handleRemoveHashtag = (index: number) => {
    const newTags = post.hashtags.filter((_, i) => i !== index);
    updatePost(post.id, { hashtags: newTags });
  };

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm">
      {/* Top Header com Status e Slots */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 dark:bg-red-950/60 px-3 py-1 text-xs font-bold text-red-700 dark:text-red-400">
            {post.slot === 'morning' ? '🌅 Slot Manhã (09h)' : post.slot === 'afternoon' ? '☀️ Slot Tarde (14h)' : '🌙 Slot Noite (19h)'}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              post.status === 'approved'
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400'
                : post.status === 'rejected'
                ? 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400'
                : 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-400'
            }`}
          >
            {post.status === 'approved' && '✓ Aprovado para Publicação'}
            {post.status === 'suggested' && '⏳ Aguardando Aprovação'}
            {post.status === 'rejected' && '✕ Descartado'}
            {post.status === 'published' && '🚀 Publicado'}
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            <span>{post.scheduled_date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>{post.scheduled_time || '09:00'}</span>
          </div>
        </div>
      </div>

      {/* Notícia de Origem */}
      {post.news && (
        <div className="rounded-xl bg-zinc-50 dark:bg-zinc-900/50 p-3.5 border border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center justify-between text-xs text-zinc-500 mb-1">
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">
              Fonte Original: {post.news.source_name || 'Agência Oficial'}
            </span>
            {post.news.source_url && (
              <a
                href={post.news.source_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-red-600 dark:text-red-400 hover:underline"
              >
                Ver notícia original <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-1">
            {post.news.title}
          </p>
        </div>
      )}

      {/* Editor do Título / Headline de Capa */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
          Manchete de Capa (Texto da Imagem)
        </label>
        <input
          type="text"
          value={post.headline}
          onChange={(e) => updatePost(post.id, { headline: e.target.value })}
          className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2.5 text-sm font-bold text-zinc-900 dark:text-white focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
        />
      </div>

      {/* Editor do Subtítulo */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
          Subtítulo de Apoio
        </label>
        <input
          type="text"
          value={post.subheadline || ''}
          onChange={(e) => updatePost(post.id, { subheadline: e.target.value })}
          className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent px-3.5 py-2.5 text-xs text-zinc-800 dark:text-zinc-200 focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
        />
      </div>

      {/* Editor da Legenda do Instagram */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
            Legenda Completa (Instagram Caption)
          </label>
          <span className="text-[11px] text-zinc-400">
            {post.caption.length} caracteres
          </span>
        </div>
        <textarea
          rows={7}
          value={post.caption}
          onChange={(e) => updatePost(post.id, { caption: e.target.value })}
          className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent p-3.5 text-sm leading-relaxed text-zinc-900 dark:text-white focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
        />
      </div>

      {/* Editor de Hashtags */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
            Hashtags Estratégicas ({post.hashtags.length})
          </label>
          <button
            onClick={handleAddHashtag}
            className="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline"
          >
            + Adicionar Tag
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {post.hashtags.map((tag, idx) => (
            <div
              key={idx}
              className="flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2 py-1 text-xs"
            >
              <input
                type="text"
                value={tag}
                onChange={(e) => handleHashtagChange(idx, e.target.value)}
                className="w-28 bg-transparent text-xs font-semibold text-blue-600 dark:text-blue-400 focus:outline-none"
              />
              <button
                onClick={() => handleRemoveHashtag(idx)}
                className="text-zinc-400 hover:text-red-600"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Prompt para Geração de Imagem */}
      <div className="space-y-2 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 p-4 border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-purple-600 dark:text-purple-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
              Direção Visual / Prompt de Imagem (IA / Midjourney / Canva)
            </span>
          </div>
          <button
            onClick={handleCopyPrompt}
            className="flex items-center gap-1 rounded bg-zinc-200 dark:bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-300 dark:hover:bg-zinc-700"
          >
            {copiedPrompt ? (
              <>
                <Check className="h-3 w-3 text-emerald-600" /> Copiado!
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" /> Copiar Prompt
              </>
            )}
          </button>
        </div>
        <textarea
          rows={3}
          value={post.image_prompt}
          onChange={(e) => updatePost(post.id, { image_prompt: e.target.value })}
          className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-black p-2.5 text-xs text-zinc-700 dark:text-zinc-300 focus:border-purple-600 focus:outline-none"
        />
      </div>

      {/* Botões de Ação Principal */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 dark:border-zinc-800 pt-5">
        <div className="flex items-center gap-2">
          {/* Botão de Aprovação */}
          <button
            onClick={() => approvePost(post.id)}
            disabled={post.status === 'approved'}
            className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-md hover:bg-emerald-700 disabled:opacity-50 transition"
          >
            <CheckCircle2 className="h-4 w-4" />
            {post.status === 'approved' ? 'Post Aprovado ✓' : 'Aprovar Post'}
          </button>

          {/* Botão de Regerar com IA */}
          <button
            onClick={() => regeneratePostAI(post.id)}
            disabled={isGeneratingAI}
            className="flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-bold text-white shadow-md hover:bg-purple-700 disabled:opacity-50 transition"
          >
            <Sparkles className={`h-4 w-4 ${isGeneratingAI ? 'animate-spin' : ''}`} />
            {isGeneratingAI ? 'Regerando...' : 'Regerar Variação com IA'}
          </button>

          {/* Botão de Descartar / Rejeitar */}
          <button
            onClick={() => rejectPost(post.id)}
            disabled={post.status === 'rejected'}
            className="flex items-center gap-1 rounded-xl border border-zinc-300 dark:border-zinc-700 px-3 py-2.5 text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 transition"
          >
            <XCircle className="h-4 w-4" />
            {post.status === 'rejected' ? 'Descartado' : 'Rejeitar'}
          </button>
        </div>

        {/* Botão de Copiar Legenda e Tags */}
        <button
          onClick={handleCopyCaption}
          className="flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white shadow-md hover:bg-red-700 transition"
        >
          {copiedCaption ? (
            <>
              <Check className="h-4 w-4" /> Legenda Copiada!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" /> Copiar Legenda & Tags
            </>
          )}
        </button>
      </div>
    </div>
  );
}
