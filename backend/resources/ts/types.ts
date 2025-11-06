// src/types.ts
export interface SNSLink {
  id: number;
  url: string;
  platform?: string; // optional にする
}

export interface Profile {
  id: number;
  nickname: string;
  user_id: string;
  icon_url?: string;
  banner_url?: string;
  bio?: string;
  sns_links: SNSLink[];
  followers_count: number;
  followings_count: number;
}

export interface User {
  id: number;
  name: string;
  nickname?: string;
  icon_url?: string;
}

export interface Comment {
  id: number;
  user: User;
  content: string;
  image_url?: string;
  created_at: string;
}

export interface Tour {
  id: number;
  title: string;
  description: string;
  image_url?: string;
  points: number;
  spots_count: number;
  created_at: string;
  user: User;           // 作成者情報
  comments?: Comment[]; // コメント一覧（任意）
}