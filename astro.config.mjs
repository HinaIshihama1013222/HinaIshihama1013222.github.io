// @ts-check
import { defineConfig } from 'astro/config';

// リポジトリを <ユーザー名>.github.io にする前提なので base は不要。
// もし portfolio のまま公開するなら base: '/portfolio' を足す。
export default defineConfig({
  site: 'https://hinaishihama1013222.github.io',
  trailingSlash: 'ignore',
  // CSSは小さいのでHTMLに埋め込み、表示を止める追加の読み込みをなくす（Lighthouse の Render-blocking 対策）
  build: {
    inlineStylesheets: 'always',
  },
});
