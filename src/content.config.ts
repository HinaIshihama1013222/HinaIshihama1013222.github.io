import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/** 年月は "2024-06" の形で書く */
const yearMonth = z.string().regex(/^\d{4}-\d{2}$/, '年月は "YYYY-MM" の形で書いてください');

/**
 * 研究テーマ。src/content/research/*.md を1ファイル足すと Research ページに増える。
 */
const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    period: z.string(),
    /** 並び順（小さいほど上） */
    order: z.number().default(100),
    status: z.enum(['進行中', '完了']).default('進行中'),
    /** true の間は npm run dev でだけ表示し、公開サイトには出さない */
    draft: z.boolean().default(false),
    /** トップページ用の1〜2文の要約 */
    summary: z.string(),
    /** 自分が担当したこと */
    role: z.array(z.string()).default([]),
    tech: z.array(z.string()).default([]),
    /** この研究に対応する発表（publications.json の id） */
    publications: z.array(z.string()).default([]),
  }),
});

/**
 * 活動（ハッカソン、チーム開発、展示、インターンなど）。
 * src/content/activities/*.md を1ファイル足すと Activities の年表に増える。
 */
const activities = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/activities' }),
  schema: z.object({
    date: yearMonth,
    /** 期間があるとき（長期インターンなど）の終わり */
    end: yearMonth.optional(),
    event: z.string(),
    title: z.string(),
    kind: z.enum(['ハッカソン', 'チーム開発', 'コンテスト', '展示', '主催', '発表', 'インターン', '個人開発', '資格']),
    role: z.string().optional(),
    tech: z.array(z.string()).default([]),
    /** トップページの「主な活動」に出すか（新しい順に3件まで） */
    highlight: z.boolean().default(false),
  }),
});

/** 学会発表・受賞・助成。src/data/publications.json に1件足す。 */
const publications = defineCollection({
  loader: file('./src/data/publications.json'),
  schema: z.object({
    date: yearMonth,
    kind: z.enum(['国際会議', '国際ワークショップ', '国内発表', '卒業研究', '助成']),
    venue: z.string(),
    title: z.string(),
    authors: z.string().optional(),
    bib: z.string().optional(),
    note: z.string().optional(),
    /** 発表した日（例：2026年9月17日） */
    presentedOn: z.string().optional(),
    /** 発表した場所 */
    place: z.string().optional(),
    /** 発表の形式（口頭発表、対話発表など） */
    format: z.string().optional(),
    /** 内容の短い説明（自分の言葉で1〜2文） */
    summary: z.string().optional(),
    award: z.string().optional(),
    url: z.url().optional(),
    /** 発表資料（Speaker Deck や Canva の公開リンクなど。共著者の了承を得たものだけ） */
    slides: z.url().optional(),
    /** 関連ページ（大学のお知らせなど） */
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
  }),
});

export const collections = { research, activities, publications };
