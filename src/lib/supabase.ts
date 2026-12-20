import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Profile {
  id: string;
  name: string;
  tagline_en: string;
  tagline_ml: string;
  intro_en: string;
  intro_ml: string;
  about_en: string;
  about_ml: string;
  journey_en: string;
  journey_ml: string;
  portrait_url: string;
  hero_url: string;
  email: string;
  phone: string;
  location_en: string;
  location_ml: string;
  github_url: string;
  linkedin_url: string;
  twitter_url: string;
  instagram_url: string;
  facebook_url: string;
  youtube_url: string;
}

export interface Book {
  id: string;
  title_en: string;
  title_ml: string;
  subtitle_en: string;
  subtitle_ml: string;
  description_en: string;
  description_ml: string;
  cover_url: string;
  publisher: string;
  year_label: string;
  buy_url: string;
  sort_order: number;
}

export interface Writing {
  id: string;
  kind: string;
  title_en: string;
  title_ml: string;
  excerpt_en: string;
  excerpt_ml: string;
  body_en: string;
  body_ml: string;
  image_url: string;
  published_note: string;
  featured: boolean;
  sort_order: number;
}

export interface Award {
  id: string;
  title_en: string;
  title_ml: string;
  org: string;
  year_label: string;
  description_en: string;
  description_ml: string;
  photo_url: string;
  secondary_photo_url: string;
  sort_order: number;
}

export interface GalleryItem {
  id: string;
  image_url: string;
  caption_en: string;
  caption_ml: string;
  category_en: string;
  category_ml: string;
  sort_order: number;
}

export interface ActingItem {
  id: string;
  title_en: string;
  title_ml: string;
  description_en: string;
  description_ml: string;
  image_url: string;
  video_url: string;
  category_en: string;
  category_ml: string;
  sort_order: number;
}
