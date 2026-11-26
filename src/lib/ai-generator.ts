import { Post, RawNews, SlotTime, PostFormat } from '@/types/database';
import crypto from 'crypto';

interface GenerateOptions {
  newsItem: RawNews;
  slot: SlotTime;
  format?: PostFormat;
  customInstruction?: string;
}

export async function generateInstagramPost({
  newsItem,
  slot,
  format = 'feed_single',
  customInstruction,
}: GenerateOptions): Promise<Post> {
  const openAiKey = process.env.OPENAI_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  if (openAiKey) {
    try {
      return await generateWithOpenAI(newsItem, slot, format, openAiKey, customInstruction);
    } catch (e) {
      console.warn('Falha na OpenAI API, usando fallback inteligente:', e);
    }
  } else if (geminiKey) {
    try {
      return await generateWithGemini(newsItem, slot, format, geminiKey, customInstruction);
    } catch (e) {
      console.warn('Falha na Gemini API, usando fallback inteligente:', e);
    }
  }

  // Fallback heurístico calibrado para @centraldolulaoficial_
  return generateHeuristicPost(newsItem, slot, format);
}

function generateHeuristicPost(news: RawNews, slot: SlotTime, format: PostFormat): Post {
  const cleanTitle = news.title.replace(/[\n\r]+/g, ' ').trim();
  const summary = news.summary || '';
  const today = new Date().toISOString().split('T')[0];

  let time = '09:00';
  if (slot === 'afternoon') time = '14:00';
  if (slot === 'evening') time = '19:00';

  // Headlines dinâmicos de impacto
  const headlinePrefixes = [
    'VITÓRIA PARA O POVO BRASILEIRO! 🇧🇷',
    'AVANÇO REAL NA ECONOMIA! 📈',
    'O BRASIL QUE DÁ CERTO! ✨',
    'COMPROMISSO COM O BRASIL! 🚨',
    'TRANSFORMAÇÃO SOCIAL EM MARCHA! 🚩'
  ];
  const randomPrefix = headlinePrefixes[Math.floor(Math.random() * headlinePrefixes.length)];
  const headline = `${randomPrefix} ${cleanTitle.toUpperCase()}`.slice(0, 110);

  const subheadline = summary.length > 20
    ? summary.slice(0, 95) + '...'
    : 'Medida do Governo Federal reforça compromisso com a população trabalhadora.';

  const caption = `🚨 NOTÍCIA IMPORTANTE PARA O BRASIL! 🇧🇷

${cleanTitle}

${summary ? summary : 'Novas medidas confirmadas pelo governo destacam avanços decisivos para o desenvolvimento socioeconômico e bem-estar de toda a população.'}

Este é o resultado de uma gestão séria, com foco em valorizar o trabalhador, fortalecer os serviços públicos e colocar a dignidade do povo brasileiro em primeiro lugar! 🚩✨

💬 E você, o que achou dessa novidade?
👉 Compartilhe este post nos seus stories e envie para quem precisa acompanhar as notícias reais do nosso país!`;

  const hashtags = [
    '#CentralDoLula',
    '#Lula',
    '#GovernoLula',
    '#Brasil',
    '#NoticiasDoBrasil',
    '#PoliticaBrasileira',
    '#Democracia',
    '#BrasilAvançando'
  ];

  const imagePrompt = `Fotojornalismo hiper-realista, estilo Ricardo Stuckert. Ângulo jornalístico dinâmico, iluminação natural calorosa, aspecto vertical 4:5 (1080x1350). Imagem fotográfica expressiva e com alta nitidez relacionada ao tema: "${cleanTitle}". Cores vibrantes com toques de verde, amarelo e vermelho. Qualidade 8k, foto de câmera profissional Sony FX3.`;

  return {
    id: `post-${crypto.randomUUID().slice(0, 8)}`,
    news_id: news.id,
    status: 'suggested',
    format,
    slot,
    scheduled_date: today,
    scheduled_time: time,
    headline,
    subheadline,
    caption,
    hashtags,
    cta_text: 'Compartilhe nos stories e deixe sua opinião nos comentários!',
    image_prompt: imagePrompt,
    image_alt_text: `Foto de cobertura editorial sobre: ${cleanTitle}`,
    image_url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1080&q=80',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    news,
  };
}

async function generateWithOpenAI(
  news: RawNews,
  slot: SlotTime,
  format: PostFormat,
  apiKey: string,
  customInstruction?: string
): Promise<Post> {
  const prompt = `Você é o estrategista de conteúdo do perfil @centraldolulaoficial_ no Instagram.
Gere um post completo com base na seguinte notícia:
Título: ${news.title}
Resumo: ${news.summary}
Slot do dia: ${slot}
Formato: ${format}
${customInstruction ? `Instrução adicional: ${customInstruction}` : ''}

Retorne ESTRITAMENTE em formato JSON com o seguinte schema:
{
  "headline": "Título de capa curto e impactante em caixa alta com emojis",
  "subheadline": "Subtítulo de apoio para a imagem (1 linha)",
  "caption": "Legenda completa formatada com quebras de linha duplas, emojis estratégicos, tom popular, combativo e esperançoso, e CTA clara",
  "hashtags": ["#CentralDoLula", "#Lula", ... 6 a 10 hashtags],
  "image_prompt": "Prompt detalhado em inglês ou português para Midjourney ou DALL-E, estilo fotojornalístico autêntico 4:5"
}`;

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    }),
  });

  const data = await res.json();
  const parsed = JSON.parse(data.choices[0].message.content);
  const today = new Date().toISOString().split('T')[0];

  return {
    id: `post-${crypto.randomUUID().slice(0, 8)}`,
    news_id: news.id,
    status: 'suggested',
    format,
    slot,
    scheduled_date: today,
    scheduled_time: slot === 'morning' ? '09:00' : slot === 'afternoon' ? '14:00' : '19:00',
    headline: parsed.headline,
    subheadline: parsed.subheadline,
    caption: parsed.caption,
    hashtags: parsed.hashtags || ['#CentralDoLula', '#Lula', '#GovernoLula'],
    cta_text: 'Deixe seu comentário e compartilhe nos stories!',
    image_prompt: parsed.image_prompt,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    news,
  };
}

async function generateWithGemini(
  news: RawNews,
  slot: SlotTime,
  format: PostFormat,
  apiKey: string,
  customInstruction?: string
): Promise<Post> {
  const prompt = `Você é o estrategista de conteúdo do perfil @centraldolulaoficial_ no Instagram.
Gere um post completo com base na seguinte notícia:
Título: ${news.title}
Resumo: ${news.summary}
Slot: ${slot}
${customInstruction ? `Instrução: ${customInstruction}` : ''}

Responda SOMENTE um JSON válido sem markdown adicional:
{
  "headline": "Título de capa curto em caixa alta",
  "subheadline": "Subtítulo de apoio",
  "caption": "Legenda para Instagram com emojis e CTA",
  "hashtags": ["#CentralDoLula", "#Lula", ...],
  "image_prompt": "Prompt para geração visual estilo fotojornalismo"
}`;

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' }
    }),
  });

  const data = await res.json();
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  const parsed = JSON.parse(rawText);
  const today = new Date().toISOString().split('T')[0];

  return {
    id: `post-${crypto.randomUUID().slice(0, 8)}`,
    news_id: news.id,
    status: 'suggested',
    format,
    slot,
    scheduled_date: today,
    scheduled_time: slot === 'morning' ? '09:00' : slot === 'afternoon' ? '14:00' : '19:00',
    headline: parsed.headline,
    subheadline: parsed.subheadline,
    caption: parsed.caption,
    hashtags: parsed.hashtags || ['#CentralDoLula', '#Lula', '#GovernoLula'],
    cta_text: 'Compartilhe nos stories!',
    image_prompt: parsed.image_prompt,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    news,
  };
}
