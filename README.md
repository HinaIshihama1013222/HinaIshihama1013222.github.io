# 石濱 日菜（ひなせ）のポートフォリオ

https://hinaishihama1013222.github.io/

筑波技術大学大学院で、難聴者の会話参加を支援する研究をしている石濱 日菜のポートフォリオサイトです。
このリポジトリ自体も、公開しているコード作品のひとつとして置いています。

## 設計の意図

- **読み手は2種類**：人事の方（非エンジニア）と、面接に出る現場のエンジニア。トップで30秒、全体を5分でつかめる構成にしています
- **3つの柱**：研究、聴覚障がいと一緒に働くための工夫、チームでの開発経験
- **更新しやすさ**：研究や活動は Markdown を1ファイル足すだけで反映されます

## アクセシビリティ

アクセシビリティを研究している者のサイトとして、WCAG 2.2 AA 相当を目標にしています。

- コントラスト比 4.5:1 以上（ライト／ダーク両方）
- キーボード操作、見えるフォーカス、本文へスキップ
- 正しい見出し階層、`aria-current`、図の代替テキスト
- `prefers-reduced-motion` と `prefers-color-scheme` に対応
- Lighthouse の Accessibility スコア 100 を目標

## 使用技術

- [Astro](https://astro.build/)（静的サイト生成、Content Collections）
- GitHub Actions → GitHub Pages で自動デプロイ
- フレームワークなしの CSS（カスタムプロパティでテーマ管理）

## 構成

```
src/
  content/research/*.md     研究（1テーマ1ファイル）
  content/activities/*.md   活動（1件1ファイル）
  data/publications.json    学会発表・受賞・助成
  data/profile.ts           名前・所属・スキル・連絡先
  pages/                    トップ / About / Research / Activities / このサイトについて
  components/, layouts/, styles/
```

## 手元で動かす

Node.js 22.23 以上（Node 24 LTS 推奨）が必要です。

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ に出力
```
