export type PostStatus = 'draft' | 'suggested' | 'approved' | 'rejected' | 'scheduled' | 'published';
export type SlotTime = 'morning' | 'afternoon' | 'evening';
export type PostFormat = 'feed_single' | 'carousel' | 'reels_script' | 'quote_card';
export type NewsStatus = 'raw' | 'processed' | 'used' | 'discarded';

export interface NewsSource {
  id: string;
  name: string;
  url_rss: string;
  category: string;
  is_active: boolean;
  check_interval_minutes: number;
  last_fetched_at?: string;
  created_at: string;
}

export interface RawNews {
  id: string;
  source_id?: string;
  title: string;
  summary?: string;
  full_content?: string;
  source_url: string;
  url_hash: string;
  source_name?: string;
  published_at?: string;
  relevance_score: number;
  status: NewsStatus;
  metadata?: Record<string, unknown>;
  created_at: string;
}

export interface CarouselSlide {
  slide_num: number;
  title: string;
  body: string;
  visual_prompt?: string;
}

export interface Post {
  id: string;
  news_id?: string;
  status: PostStatus;
  format: PostFormat;
  slot: SlotTime;
  scheduled_date: string;
  scheduled_time?: string;

  headline: string;
  subheadline?: string;
  caption: string;
  hashtags: string[];
  cta_text?: string;

  image_prompt: string;
  image_alt_text?: string;
  image_url?: string;
  carousel_slides?: CarouselSlide[];

  review_notes?: string;
  approved_by?: string;
  approved_at?: string;
  published_at?: string;
  generation_metadata?: Record<string, unknown>;

  created_at: string;
  updated_at: string;

  // Joined news relation if present
  news?: RawNews;
}

export interface AiPromptConfig {
  id: string;
  name: string;
  tone_of_voice: string;
  persona_description: string;
  forbidden_words: string[];
  mandatory_tags: string[];
  caption_template?: string;
  image_prompt_template?: string;
  is_active: boolean;
  updated_at: string;
}

export interface ActivityLog {
  id: string;
  post_id?: string;
  action: 'created' | 'approved' | 'rejected' | 'edited' | 'regenerated';
  details?: Record<string, unknown>;
  user_id?: string;
  created_at: string;
}
