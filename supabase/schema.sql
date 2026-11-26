-- =====================================================================
-- SCHEMA DE BANCO DE DADOS: CENTRAL DO LULA - AUTOMAÇÃO INSTAGRAM
-- Compatível com Supabase / PostgreSQL 15+
-- =====================================================================

-- Habilita extensão UUID
create extension if not exists "uuid-ossp";

-- 1. ENUMS
do $$ begin
  create type post_status as enum ('draft', 'suggested', 'approved', 'rejected', 'scheduled', 'published');
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type slot_time as enum ('morning', 'afternoon', 'evening');
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type post_format as enum ('feed_single', 'carousel', 'reels_script', 'quote_card');
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type news_status as enum ('raw', 'processed', 'used', 'discarded');
exception
  when duplicate_object then null;
end $$;

-- 2. TABELA DE FONTES DE NOTÍCIAS (RSS / Portais)
create table if not exists public.news_sources (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  url_rss text not null unique,
  category text default 'politica',
  is_active boolean default true,
  check_interval_minutes int default 60,
  last_fetched_at timestamptz,
  created_at timestamptz default now()
);

-- 3. TABELA DE NOTÍCIAS COLETADAS
create table if not exists public.raw_news (
  id uuid primary key default uuid_generate_v4(),
  source_id uuid references public.news_sources(id) on delete set null,
  title text not null,
  summary text,
  full_content text,
  source_url text not null unique,
  url_hash text not null unique,
  source_name text,
  published_at timestamptz,
  relevance_score int default 0, -- Score de 0 a 100 avaliado pela IA
  status news_status default 'raw',
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

-- 4. TABELA DE CONFIGURAÇÃO DE PROMPTS DA IA
create table if not exists public.ai_prompts_config (
  id uuid primary key default uuid_generate_v4(),
  name text not null unique,
  tone_of_voice text not null,
  persona_description text not null,
  forbidden_words text[] default '{}',
  mandatory_tags text[] default '{}',
  caption_template text,
  image_prompt_template text,
  is_active boolean default true,
  updated_at timestamptz default now()
);

-- 5. TABELA DE POSTS (CONTEÚDO EDITORIAL)
create table if not exists public.posts (
  id uuid primary key default uuid_generate_v4(),
  news_id uuid references public.raw_news(id) on delete set null,
  status post_status default 'suggested',
  format post_format default 'feed_single',
  slot slot_time not null,
  scheduled_date date not null,
  scheduled_time time,

  -- Elementos Textuais do Post
  headline text not null,              -- Título de capa (curto, chamativo)
  subheadline text,                   -- Apoio visual para a imagem
  caption text not null,               -- Legenda formatada com emojis e quebras
  hashtags text[] default '{}',        -- Tags estratégicas
  cta_text text,                       -- Chamada para ação

  -- Geração Visual
  image_prompt text not null,          -- Prompt detalhado para Midjourney/DALL-E
  image_alt_text text,                -- Acessibilidade / Descrição da cena
  image_url text,                      -- URL da imagem final produzida ou preview
  carousel_slides jsonb,              -- Caso carrossel: array de {slide_num, title, body, visual_prompt}

  -- Gestão e Auditoria
  review_notes text,                   -- Anotações do editor
  approved_by uuid references auth.users(id) on delete set null,
  approved_at timestamptz,
  published_at timestamptz,
  generation_metadata jsonb default '{}'::jsonb,

  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 6. TABELA DE LOGS DE ATIVIDADE
create table if not exists public.activity_logs (
  id uuid primary key default uuid_generate_v4(),
  post_id uuid references public.posts(id) on delete cascade,
  action text not null, -- 'created', 'approved', 'rejected', 'edited', 'regenerated'
  details jsonb default '{}'::jsonb,
  user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz default now()
);

-- ÍNDICES PARA ALTA PERFORMANCE
create index if not exists idx_raw_news_url_hash on public.raw_news(url_hash);
create index if not exists idx_raw_news_status on public.raw_news(status);
create index if not exists idx_raw_news_published_at on public.raw_news(published_at desc);
create index if not exists idx_posts_scheduled_date on public.posts(scheduled_date);
create index if not exists idx_posts_status on public.posts(status);
create index if not exists idx_posts_slot on public.posts(slot);

-- TRIGGER DE ATUALIZAÇÃO AUTOMÁTICA DE updated_at
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language 'plpgsql';

drop trigger if exists trigger_posts_updated_at on public.posts;
create trigger trigger_posts_updated_at
before update on public.posts
for each row execute function update_updated_at_column();

-- POLÍTICAS DE ROW LEVEL SECURITY (RLS)
alter table public.news_sources enable row level security;
alter table public.raw_news enable row level security;
alter table public.ai_prompts_config enable row level security;
alter table public.posts enable row level security;
alter table public.activity_logs enable row level security;

-- Permissões para usuários autenticados e anon com controle
create policy "Leitura pública de posts"
  on public.posts for select using (true);

create policy "Controle total autenticado para posts"
  on public.posts for all using (true);

create policy "Controle total para news_sources"
  on public.news_sources for all using (true);

create policy "Controle total para raw_news"
  on public.raw_news for all using (true);

create policy "Controle total para ai_prompts_config"
  on public.ai_prompts_config for all using (true);

create policy "Controle total para activity_logs"
  on public.activity_logs for all using (true);

-- 7. SEED DATA (CARGA INICIAL DE FONTES E PROMPT PADRÃO)
insert into public.news_sources (name, url_rss, category) values
  ('Agência Brasil - Política', 'https://agenciabrasil.ebc.com.br/rss/politica/feed.xml', 'politica'),
  ('Agência Brasil - Economia', 'https://agenciabrasil.ebc.com.br/rss/economia/feed.xml', 'economia'),
  ('Agência Gov (Governo Federal)', 'https://agenciagov.ebc.com.br/noticias/rss', 'governo'),
  ('Google News - Governo Lula', 'https://news.google.com/rss/search?q=Governo+Lula+when:24h&hl=pt-BR&gl=BR&ceid=BR:pt-419', 'nicho')
on conflict (url_rss) do nothing;

insert into public.ai_prompts_config (
  name,
  tone_of_voice,
  persona_description,
  mandatory_tags,
  caption_template,
  image_prompt_template
) values (
  'Central do Lula Oficial',
  'Informativo, popular, combativo e engajador',
  'Assistente de comunicação política do perfil @centraldolulaoficial_. Produz conteúdos que valorizam programas sociais, crescimento econômico, combate à desinformação e proximidade com o povo brasileiro.',
  array['#CentralDoLula', '#Lula', '#GovernoLula', '#Brasil', '#PoliticaBrasileira', '#NoticiasDoBrasil'],
  '🚨 [MANCHETE DE IMPACTO]\n\n[GANCHO ENVOLVENTE]\n\n[2-3 PARÁGRAFOS EXPLICANDO A MEDIDA/NOTÍCIA E O BENEFÍCIO REAL PARA O BRASIL]\n\n👉 [CHAMADA PARA AÇÃO: Comente e compartilhe nos stories]\n\n[HASHTAGS]',
  'Fotojornalismo hiper-realista, estilo Ricardo Stuckert, plano médio cinematográfico, iluminação natural calorosa, aspecto 4:5 vertical, cores vivas com destaque para o verde e amarelo ou vermelho popular, alta definição 8k.'
) on conflict (name) do nothing;
