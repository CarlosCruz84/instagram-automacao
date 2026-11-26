import Parser from 'rss-parser';
import crypto from 'crypto';
import { RawNews, NewsSource } from '@/types/database';
import { initialNews, initialSources } from '@/lib/mock-data';
import { createServerSupabaseClient } from '@/lib/supabase/server';

const parser = new Parser({
  timeout: 10000,
  headers: {
    'User-Agent': 'CentralDoLulaNewsBot/1.0',
    'Accept': 'application/rss+xml, application/xml, text/xml',
  },
});

function calculateRelevance(title: string, summary: string): number {
  let score = 50;
  const content = `${title} ${summary}`.toLowerCase();

  const priorityKeywords = [
    'lula', 'governo federal', 'bolsa família', 'pé-de-meia',
    'farmácia popular', 'minha casa minha vida', 'desemprego',
    'salário mínimo', 'inflação', 'pac', 'ibge', 'conquista',
    'educação', 'saúde', 'reforma tributária', 'bndes'
  ];

  for (const keyword of priorityKeywords) {
    if (content.includes(keyword)) {
      score += 7;
    }
  }

  // Cap between 60 and 99
  return Math.min(99, Math.max(60, score));
}

export async function fetchLiveNews(): Promise<RawNews[]> {
  const supabase = await createServerSupabaseClient();
  const sources: NewsSource[] = initialSources;

  const collected: RawNews[] = [];

  for (const source of sources) {
    try {
      const feed = await parser.parseURL(source.url_rss);

      for (const item of (feed.items || []).slice(0, 10)) {
        if (!item.title || !item.link) continue;

        const hash = crypto.createHash('sha256').update(item.link).digest('hex');
        const summary = (item.contentSnippet || item.content || item.summary || '').slice(0, 350);
        const score = calculateRelevance(item.title, summary);

        const newsItem: RawNews = {
          id: `news-${hash.slice(0, 12)}`,
          source_id: source.id,
          source_name: source.name,
          title: item.title.trim(),
          summary: summary.trim(),
          source_url: item.link,
          url_hash: hash,
          published_at: item.pubDate ? new Date(item.pubDate).toISOString() : new Date().toISOString(),
          relevance_score: score,
          status: 'raw',
          created_at: new Date().toISOString(),
        };

        collected.push(newsItem);
      }
    } catch (err) {
      console.warn(`Erro ao consultar feed RSS ${source.name} (${source.url_rss}):`, err);
    }
  }

  if (collected.length === 0) {
    return initialNews;
  }

  // Ordena por maior pontuação de relevância e data mais recente
  collected.sort((a, b) => b.relevance_score - a.relevance_score);

  // Se Supabase estiver conectado, sincroniza no banco
  if (supabase) {
    try {
      for (const item of collected.slice(0, 20)) {
        await supabase
          .from('raw_news')
          .upsert({
            title: item.title,
            summary: item.summary,
            source_url: item.source_url,
            url_hash: item.url_hash,
            source_name: item.source_name,
            published_at: item.published_at,
            relevance_score: item.relevance_score,
            status: item.status,
          }, { onConflict: 'url_hash' });
      }
    } catch (dbErr) {
      console.warn('Erro ao salvar notícias no Supabase:', dbErr);
    }
  }

  return collected;
}
