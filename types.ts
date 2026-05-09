export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface ImageFile {
  url: string;
  imgix_url: string;
}

export interface Character extends CosmicObject {
  type: 'characters';
  metadata: {
    name?: string;
    description?: string;
    role?: string;
    character_image?: ImageFile;
  };
}

export interface Comic extends CosmicObject {
  type: 'comics';
  metadata: {
    title?: string;
    tagline?: string;
    description?: string;
    cover_image?: ImageFile;
    visual_style?: string;
    characters?: Character[];
  };
}

export interface Chapter extends CosmicObject {
  type: 'chapters';
  metadata: {
    chapter_title?: string;
    chapter_number?: number;
    summary?: string;
    cover_image?: ImageFile;
    comic?: Comic;
  };
}

export interface Panel extends CosmicObject {
  type: 'panels';
  metadata: {
    panel_title?: string;
    panel_order?: number;
    panel_image?: ImageFile;
    dialogue?: string;
    scene_description?: string;
    chapter?: Chapter;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}