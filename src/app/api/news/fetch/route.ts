import { NextResponse } from 'next/server';
import { fetchLiveNews } from '@/lib/news-fetcher';

export async function GET() {
  try {
    const news = await fetchLiveNews();
    return NextResponse.json({ success: true, count: news.length, news });
  } catch (error) {
    console.error('API Error /api/news/fetch:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao buscar notícias' },
      { status: 500 }
    );
  }
}
