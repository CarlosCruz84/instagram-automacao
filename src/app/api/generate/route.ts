import { NextRequest, NextResponse } from 'next/server';
import { generateInstagramPost } from '@/lib/ai-generator';
import { RawNews, SlotTime, PostFormat } from '@/types/database';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { newsItem, slot, format, customInstruction } = body as {
      newsItem: RawNews;
      slot?: SlotTime;
      format?: PostFormat;
      customInstruction?: string;
    };

    if (!newsItem) {
      return NextResponse.json(
        { error: 'Notícia base é obrigatória' },
        { status: 400 }
      );
    }

    const post = await generateInstagramPost({
      newsItem,
      slot: slot || 'morning',
      format: format || 'feed_single',
      customInstruction,
    });

    return NextResponse.json({ success: true, post });
  } catch (error) {
    console.error('API Error /api/generate:', error);
    return NextResponse.json(
      { error: 'Falha ao gerar post com IA' },
      { status: 500 }
    );
  }
}
