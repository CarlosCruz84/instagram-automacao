import { Post, RawNews, NewsSource } from '@/types/database';

export const initialSources: NewsSource[] = [
  {
    id: 'source-1',
    name: 'Agência Brasil - Política',
    url_rss: 'https://agenciabrasil.ebc.com.br/rss/politica/feed.xml',
    category: 'politica',
    is_active: true,
    check_interval_minutes: 60,
    last_fetched_at: '2026-10-30T12:00:00.000Z',
    created_at: '2026-10-30T00:00:00.000Z',
  },
  {
    id: 'source-2',
    name: 'Agência Brasil - Geral',
    url_rss: 'https://agenciabrasil.ebc.com.br/rss/geral/feed.xml',
    category: 'governo',
    is_active: true,
    check_interval_minutes: 60,
    last_fetched_at: '2026-10-30T12:00:00.000Z',
    created_at: '2026-10-30T00:00:00.000Z',
  },
  {
    id: 'source-3',
    name: 'Google News - Governo Lula',
    url_rss: 'https://news.google.com/rss/search?q=Governo+Lula+when:24h&hl=pt-BR&gl=BR&ceid=BR:pt-419',
    category: 'nicho',
    is_active: true,
    check_interval_minutes: 30,
    last_fetched_at: '2026-10-30T12:00:00.000Z',
    created_at: '2026-10-30T00:00:00.000Z',
  },
];

export const initialNews: RawNews[] = [
  {
    id: 'news-1',
    title: 'Governo Lula amplia Pé-de-Meia para alcançar 4 milhões de estudantes em todo o Brasil',
    summary: 'Ministério da Educação confirmou a inclusão de todos os estudantes do ensino médio público cujas famílias estão no CadÚnico. Pagamentos continuam com incentivo à permanência escolar.',
    source_url: 'https://agenciagov.ebc.com.br/noticias/pe-de-meia-ampliacao',
    url_hash: 'hash-pe-de-meia-ampliacao',
    source_name: 'Agência Gov',
    published_at: '2026-10-30T10:00:00.000Z',
    relevance_score: 98,
    status: 'used',
    created_at: '2026-10-30T10:00:00.000Z',
  },
  {
    id: 'news-2',
    title: 'Desemprego no Brasil cai para menor nível em uma década e renda média do trabalhador sobe',
    summary: 'Dados divulgados pelo IBGE mostram expansão contínua da massa de rendimento e geração recorde de empregos formais com carteira assinada em diversos setores.',
    source_url: 'https://agenciabrasil.ebc.com.br/economia/desemprego-menor-nivel',
    url_hash: 'hash-desemprego-menor-nivel',
    source_name: 'Agência Brasil',
    published_at: '2026-10-30T08:00:00.000Z',
    relevance_score: 95,
    status: 'used',
    created_at: '2026-10-30T08:00:00.000Z',
  },
  {
    id: 'news-3',
    title: 'Farmácia Popular distribui medicamentos 100% gratuitos para saúde da mulher e doenças crônicas',
    summary: 'Programa já atendeu milhões de famílias com remédios gratuitos para hipertensão, diabetes, asma, osteoporose e contraceptivos em milhares de farmácias credenciadas.',
    source_url: 'https://agenciagov.ebc.com.br/noticias/farmacia-popular-medicamentos',
    url_hash: 'hash-farmacia-popular-medicamentos',
    source_name: 'Agência Gov',
    published_at: '2026-10-30T06:00:00.000Z',
    relevance_score: 92,
    status: 'used',
    created_at: '2026-10-30T06:00:00.000Z',
  },
  {
    id: 'news-4',
    title: 'BNDES bate recorde de financiamentos sustentáveis e apoio a pequenas empresas no país',
    summary: 'Linhas de crédito para energia limpa, infraestrutura e inovação bateram marca histórica no último trimestre, impulsionando a reindustrialização verde.',
    source_url: 'https://agenciabrasil.ebc.com.br/economia/bndes-recorde-sustentavel',
    url_hash: 'hash-bndes-recorde-sustentavel',
    source_name: 'Agência Brasil',
    published_at: '2026-10-30T04:00:00.000Z',
    relevance_score: 87,
    status: 'processed',
    created_at: '2026-10-30T04:00:00.000Z',
  },
  {
    id: 'news-5',
    title: 'Lula defende pacto global contra a fome e transição energética justa em cúpula internacional',
    summary: 'Presidente reforçou que a comunidade internacional precisa colocar o combate à pobreza e as metas climáticas no centro do financiamento multilateral.',
    source_url: 'https://agenciagov.ebc.com.br/noticias/lula-pacto-global-fome',
    url_hash: 'hash-lula-pacto-global-fome',
    source_name: 'Agência Gov',
    published_at: '2026-10-29T20:00:00.000Z',
    relevance_score: 89,
    status: 'processed',
    created_at: '2026-10-29T20:00:00.000Z',
  },
];

const todayStr = '2026-10-30';

export const initialPosts: Post[] = [
  {
    id: 'post-morning',
    news_id: 'news-1',
    status: 'suggested',
    format: 'feed_single',
    slot: 'morning',
    scheduled_date: todayStr,
    scheduled_time: '09:00',
    headline: 'É O BRASIL QUE ESTUDA! 🇧🇷✨ PÉ-DE-MEIA ALCANÇA 4 MILHÕES DE JOVENS',
    subheadline: 'Incentivo mensal e poupança garantem futuro para estudantes de escolas públicas',
    caption: `🚨 EDUCAÇÃO É PRIORIDADE! O Governo Lula expandiu o Pé-de-Meia para 4 milhões de estudantes em todo o país! 📚🇧🇷

Garantir que a juventude permaneça na escola com dignidade é mudar a história do Brasil. O programa oferece um auxílio mensal para quem frequenta as aulas e um bônus por ano concluído e participação no Enem.

Enquanto uns cortavam verbas da educação, agora os nossos estudantes recebem apoio real para construir um futuro digno.

💬 Conta pra gente: você ou alguém da sua família já está recebendo o Pé-de-Meia?
👉 Salve este post e compartilhe nos stories para avisar todo mundo!`,
    hashtags: ['#CentralDoLula', '#Lula', '#PéDeMeia', '#EducaçãoPública', '#GovernoLula', '#BrasilDoFuturo', '#Juventude'],
    cta_text: 'Compartilhe nos stories e deixe sua opinião nos comentários!',
    image_prompt: 'Fotojornalismo autêntico, jovem estudante brasileiro com mochila sorrindo em frente a uma escola pública moderna e iluminada pelo sol da manhã. Cartaz ao fundo com as cores do Brasil. Estilo fotográfico com alta resolução, iluminação natural calorosa, proporção 4:5 vertical, cores vivas.',
    image_url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1080&q=80',
    created_at: '2026-10-30T09:00:00.000Z',
    updated_at: '2026-10-30T09:00:00.000Z',
    news: initialNews[0],
  },
  {
    id: 'post-afternoon',
    news_id: 'news-2',
    status: 'suggested',
    format: 'carousel',
    slot: 'afternoon',
    scheduled_date: todayStr,
    scheduled_time: '14:00',
    headline: 'ECONOMIA EM ALTA! 📈 MENOR DESEMPREGO EM 10 ANOS E SALÁRIO SUBINDO',
    subheadline: 'O Brasil voltou a gerar empregos formais com dignidade e poder de compra',
    caption: `📈 TRABALHO, RENDA E DIGNIDADE DE VOLTA! 🇧🇷

Os dados oficiais do IBGE não mentem: o Brasil atingiu a menor taxa de desemprego dos últimos 10 anos! Mais de 100 milhões de brasileiros estão ocupados e a massa de rendimento bate recordes.

O que isso significa na prática?
✅ Mais comida na mesa
✅ Salário mínimo valorizado acima da inflação
✅ Empresas contratando com carteira assinada
✅ Confiança de volta ao comércio e à indústria

O compromisso de colocar o povo no orçamento e o rico no imposto de renda está transformando a realidade do nosso povo! 🚩

💬 Você sentiu essa melhora na sua cidade? Deixe seu comentário!`,
    hashtags: ['#CentralDoLula', '#EconomiaBrasileira', '#EmpregoEmAlta', '#GovernoFederal', '#LulaPresidente', '#NotíciasDoBrasil'],
    cta_text: 'Comente sua experiência e envie este post no grupo da família!',
    image_prompt: 'Infográfico editorial moderno sobre fundo vermelho e azul escuro com tipografia marcante em amarelo e branco: MENOR DESEMPREGO EM 10 ANOS. Foto recortada de trabalhadores brasileiros felizes com uniforme de construção civil e tecnologia. Estilo fotojornalístico profissional 4:5.',
    image_url: 'https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=1080&q=80',
    created_at: '2026-10-30T14:00:00.000Z',
    updated_at: '2026-10-30T14:00:00.000Z',
    news: initialNews[1],
  },
  {
    id: 'post-evening',
    news_id: 'news-3',
    status: 'approved',
    format: 'feed_single',
    slot: 'evening',
    scheduled_date: todayStr,
    scheduled_time: '19:00',
    headline: 'CUIDAR DO POVO É LEI! 💊 REMÉDIOS 100% GRATUITOS NA FARMÁCIA POPULAR',
    subheadline: 'Mais de 40 medicamentos essenciais sem pagar nada para quem mais precisa',
    caption: `💊 SAÚDE NÃO É MERCADORIA, É DIREITO DO POVO! ❤️

A Farmácia Popular voltou ainda mais forte! Hoje, milhões de brasileiros e brasileiras retiram medicamentos essenciais para hipertensão, diabetes, asma, osteoporose e contraceptivos totalmente de graça nas farmácias credenciadas.

Nenhum aposentado ou mãe de família deve escolher entre comprar comida ou remédio. É para isso que governamos: para quem mais precisa!

📍 Como pegar: basta levar a receita médica válida e documento com foto a qualquer farmácia com o selo Aqui Tem Farmácia Popular.

📢 Marque aqui alguém que precisa saber desse direito!`,
    hashtags: ['#CentralDoLula', '#FarmáciaPopular', '#SUS', '#SaúdePública', '#Lula', '#GovernoDoBrasil', '#CuidandoDoPovo'],
    cta_text: 'Marque nos comentários um amigo ou parente que precisa saber disso!',
    image_prompt: 'Close-up de mãos de uma senhora idosa e uma farmacêutica entregando caixa de remédio com um sorriso acolhedor no balcão da farmácia. Foco suave no fundo, clima caloroso de respeito e cuidado. Proporção 4:5 vertical, cores ricas.',
    image_url: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1080&q=80',
    created_at: '2026-10-30T19:00:00.000Z',
    updated_at: '2026-10-30T19:00:00.000Z',
    news: initialNews[2],
  },
];
