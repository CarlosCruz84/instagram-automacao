# Central do Lula - Automação Editorial para Instagram

Plataforma full-stack em **Next.js 16**, **TypeScript**, **Tailwind CSS** e **Supabase** desenvolvida sob medida para a gestão e produção automatizada de conteúdo político e social para o perfil **[@centraldolulaoficial_](https://www.instagram.com/centraldolulaoficial_)**.

---

## 🎯 Principais Recursos

- 📡 **Radar de Notícias em Tempo Real**: Coleta contínua de notícias via RSS oficial (Agência Brasil Política, Economia, Geral e Google News nichado).
- 🧠 **Cálculo de Relevância**: Algoritmo que ranqueia notícias com foco nas diretrizes e conquistas sociais do governo.
- 🕒 **Meta Diária de 3 Posts**:
  - **Slot Manhã (09:00)**: Decisões do governo e medidas prioritárias.
  - **Slot Tarde (14:00)**: Aprofundamento de programas sociais e conquistas econômicas.
  - **Slot Noite (19:00)**: Balanço do dia, combate a fake news e chamadas de engajamento.
- ✍️ **Mesa de Aprovação Interativa**:
  - **Simulador do Feed do Instagram**: Mockup fiel em proporção 4:5 com avatar oficial, badge verificado, curtidas simuladas e legenda expansível.
  - **Editor Inline**: Edição rápida de título de capa, legenda, hashtags e direção de arte antes de aprovar.
  - **Regeneração por IA**: Botão para gerar variações imediatas com novos ganchos e abordagens.
  - **Cópia Rápida em 1 Clique**: Botões para copiar legenda formatada ou prompt de imagem para o clipboard.
- 📅 **Calendário Editorial**: Visão semanal e mensal dos slots de publicação com marcação visual de status.
- 📂 **Histórico & Arquivo**: Catálogo completo com busca em tempo real e filtros por status (Sugerido, Aprovado, Descartado).
- ⚙️ **Configurações**: Gerenciamento de feeds RSS, parametrização da Persona da IA e credenciais do banco.

---

## 🚀 Como Executar o Projeto

### 1. Instalação das Dependências
```bash
npm install
```

### 2. Configuração do Supabase (Opcional - o sistema possui fallback local offline inteligente)
1. Crie um projeto no [Supabase](https://supabase.com).
2. Abra o **SQL Editor** do Supabase.
3. Copie e execute o conteúdo do arquivo [`supabase/schema.sql`](./supabase/schema.sql).
4. Crie um arquivo `.env.local` na raiz com:

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key

# Provedores de IA (Opcional):
OPENAI_API_KEY=sk-...
GEMINI_API_KEY=AIza...
```

### 3. Rodar o Servidor de Desenvolvimento
```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

---

## 🗄️ Estrutura do Banco de Dados (`supabase/schema.sql`)

- `news_sources`: Feeds RSS monitorados.
- `raw_news`: Notícias capturadas com hash de deduplicação e pontuação de relevância.
- `posts`: Posts produzidos, slots (manhã/tarde/noite), status (`draft`, `suggested`, `approved`, `rejected`, `published`), manchetes, legendas e prompts de imagem.
- `ai_prompts_config`: Template de prompt com persona e diretrizes de tom de voz.
- `activity_logs`: Rastreabilidade de ações humanas e da IA.
