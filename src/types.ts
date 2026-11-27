/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Topic {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'healthcare' | 'finance' | 'insurance' | 'lifestyle';
  iconName: string;
  tag?: string;
  publishDate?: string;
  keyTakeaways: string[];
  articles: {
    title: string;
    excerpt: string;
    content: string;
    imageUrl?: string;
    disclaimer?: string[];
    cta?: {
      text: string;
      buttonText: string;
      brand: string;
    };
  }[];
}

export interface MagazineArticle {
  id: string;
  title: string;
  author: string;
  category: string;
  readTime: string;
  content: string[];
}

export interface MagazineIssue {
  id: string;
  title: string;
  publishDate: string;
  coverImage: string;
  editorNote: string;
  articles: MagazineArticle[];
}

export interface Brand {
  id: string;
  name: string;
  tagline: string;
  description: string;
  services: string[];
  ctaText: string;
  colorScheme: {
    bg: string;
    text: string;
    border: string;
    accent: string;
  };
}

export interface QuizQuestion {
  id: number;
  question: string;
  category: string;
  options: {
    text: string;
    value: string;
    recommendation: string;
    targetBrand: string;
  }[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  specialty: string;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
