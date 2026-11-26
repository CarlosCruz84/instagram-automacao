'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Post, RawNews, SlotTime } from '@/types/database';
import { initialPosts, initialNews } from '@/lib/mock-data';

interface PostContextType {
  posts: Post[];
  news: RawNews[];
  selectedPost: Post | null;
  setSelectedPost: (post: Post | null) => void;
  approvePost: (id: string) => void;
  rejectPost: (id: string) => void;
  updatePost: (id: string, updates: Partial<Post>) => void;
  regeneratePostAI: (id: string) => Promise<void>;
  generatePostFromNews: (newsItem: RawNews, slot: SlotTime) => Promise<Post>;
  fetchFreshNews: () => Promise<void>;
  isLoadingNews: boolean;
  isGeneratingAI: boolean;
}

const PostContext = createContext<PostContextType | undefined>(undefined);

const STORAGE_POSTS_KEY = 'central_lula_posts_v1';
const STORAGE_NEWS_KEY = 'central_lula_news_v1';

export function PostProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [news, setNews] = useState<RawNews[]>(initialNews);
  const [selectedPost, setSelectedPost] = useState<Post | null>(initialPosts[0] || null);
  const [isLoadingNews, setIsLoadingNews] = useState(false);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);

  // Carrega do localStorage no cliente
  useEffect(() => {
    try {
      const savedPosts = localStorage.getItem(STORAGE_POSTS_KEY);
      if (savedPosts) {
        const parsed = JSON.parse(savedPosts);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setPosts(parsed);
          setSelectedPost(parsed[0]);
        }
      }

      const savedNews = localStorage.getItem(STORAGE_NEWS_KEY);
      if (savedNews) {
        const parsedNews = JSON.parse(savedNews);
        if (Array.isArray(parsedNews) && parsedNews.length > 0) {
          setNews(parsedNews);
        }
      }
    } catch (e) {
      console.warn('Erro ao restaurar dados do localStorage:', e);
    }
  }, []);

  // Salva no localStorage quando posts mudam
  const persistPosts = (newPosts: Post[]) => {
    setPosts(newPosts);
    try {
      localStorage.setItem(STORAGE_POSTS_KEY, JSON.stringify(newPosts));
    } catch (e) {
      console.warn('Erro ao salvar posts:', e);
    }
  };

  const persistNews = (newNews: RawNews[]) => {
    setNews(newNews);
    try {
      localStorage.setItem(STORAGE_NEWS_KEY, JSON.stringify(newNews));
    } catch (e) {
      console.warn('Erro ao salvar notícias:', e);
    }
  };

  const approvePost = (id: string) => {
    const updated = posts.map((p) => {
      if (p.id === id) {
        const upd: Post = {
          ...p,
          status: 'approved',
          approved_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        if (selectedPost?.id === id) setSelectedPost(upd);
        return upd;
      }
      return p;
    });
    persistPosts(updated);
  };

  const rejectPost = (id: string) => {
    const updated = posts.map((p) => {
      if (p.id === id) {
        const upd: Post = {
          ...p,
          status: 'rejected',
          updated_at: new Date().toISOString(),
        };
        if (selectedPost?.id === id) setSelectedPost(upd);
        return upd;
      }
      return p;
    });
    persistPosts(updated);
  };

  const updatePost = (id: string, updates: Partial<Post>) => {
    const updated = posts.map((p) => {
      if (p.id === id) {
        const upd: Post = {
          ...p,
          ...updates,
          updated_at: new Date().toISOString(),
        };
        if (selectedPost?.id === id) setSelectedPost(upd);
        return upd;
      }
      return p;
    });
    persistPosts(updated);
  };

  const regeneratePostAI = async (id: string) => {
    const target = posts.find((p) => p.id === id);
    if (!target) return;

    setIsGeneratingAI(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          newsItem: target.news || {
            id: 'ref-' + id,
            title: target.headline,
            summary: target.caption,
            source_url: '',
            url_hash: 'hash-' + id,
            relevance_score: 90,
            status: 'used',
            created_at: new Date().toISOString(),
          },
          slot: target.slot,
          format: target.format,
        }),
      });

      if (!res.ok) throw new Error('Falha na resposta da API');
      const data = await res.json();
      const updatedPost: Post = {
        ...data.post,
        id: target.id, // preserva ID original
        status: target.status,
      };

      const updated = posts.map((p) => (p.id === id ? updatedPost : p));
      persistPosts(updated);
      setSelectedPost(updatedPost);
    } catch (err) {
      console.warn('Fallback local ao regerar post:', err);
      // Variação local rápida caso API offline
      const variations = [
        '🔥 URGENTE: O BRASIL QUE AVANÇA! ',
        '🚩 CONQUISTA DO POVO: ',
        '📢 ATENÇÃO TRABALHADOR: '
      ];
      const randomPrefix = variations[Math.floor(Math.random() * variations.length)];
      const updatedPost: Post = {
        ...target,
        headline: `${randomPrefix} ${target.headline.replace(/^[^\w]+/, '')}`.slice(0, 100),
        updated_at: new Date().toISOString(),
      };
      const updated = posts.map((p) => (p.id === id ? updatedPost : p));
      persistPosts(updated);
      setSelectedPost(updatedPost);
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const generatePostFromNews = async (newsItem: RawNews, slot: SlotTime): Promise<Post> => {
    setIsGeneratingAI(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          newsItem,
          slot,
        }),
      });

      if (!res.ok) throw new Error('Erro ao gerar post via API');
      const data = await res.json();
      const newPost: Post = data.post;

      const updated = [newPost, ...posts];
      persistPosts(updated);
      setSelectedPost(newPost);
      return newPost;
    } catch (err) {
      console.warn('Erro ao gerar via API, criando com fallback local:', err);
      const today = new Date().toISOString().split('T')[0];
      const fallbackPost: Post = {
        id: 'post-' + Math.random().toString(36).substring(2, 9),
        news_id: newsItem.id,
        status: 'suggested',
        format: 'feed_single',
        slot,
        scheduled_date: today,
        scheduled_time: slot === 'morning' ? '09:00' : slot === 'afternoon' ? '14:00' : '19:00',
        headline: `🇧🇷 ${newsItem.title.toUpperCase().slice(0, 90)}`,
        caption: `🚨 NOTÍCIA IMPORTANTE DO DIA! 🇧🇷\n\n${newsItem.title}\n\n${newsItem.summary || ''}\n\nMais uma vitória do trabalho sério e do compromisso com o Brasil!\n\n💬 O que você achou? Deixe sua opinião e compartilhe nos stories!`,
        hashtags: ['#CentralDoLula', '#Lula', '#GovernoLula', '#Brasil', '#PoliticaBrasileira'],
        image_prompt: `Fotojornalismo hiper-realista, estilo Ricardo Stuckert. Enquadramento editorial 4:5 vertical: "${newsItem.title}". Alta definição, iluminação natural calorosa.`,
        image_url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1080&q=80',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        news: newsItem,
      };
      const updated = [fallbackPost, ...posts];
      persistPosts(updated);
      setSelectedPost(fallbackPost);
      return fallbackPost;
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const fetchFreshNews = async () => {
    setIsLoadingNews(true);
    try {
      const res = await fetch('/api/news/fetch');
      if (res.ok) {
        const data = await res.json();
        if (data.news && Array.isArray(data.news)) {
          persistNews(data.news);
        }
      }
    } catch (e) {
      console.warn('Erro ao atualizar notícias:', e);
    } finally {
      setIsLoadingNews(false);
    }
  };

  return (
    <PostContext.Provider
      value={{
        posts,
        news,
        selectedPost,
        setSelectedPost,
        approvePost,
        rejectPost,
        updatePost,
        regeneratePostAI,
        generatePostFromNews,
        fetchFreshNews,
        isLoadingNews,
        isGeneratingAI,
      }}
    >
      {children}
    </PostContext.Provider>
  );
}

export function usePosts() {
  const context = useContext(PostContext);
  if (!context) {
    throw new Error('usePosts must be used within a PostProvider');
  }
  return context;
}
