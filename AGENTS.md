## 本文フォントの更新

- 本文は Zen Maru Gothic Regular（400）。英語の見出しは Barlow Condensed、ロゴや猫の演出はしろくまを維持する。
- 表示文言は src 配下に UTF-8 の文字で直接書く。外部データやエスケープ表記で追加する文字は src/font-extra.txt にも追記する。
- npm run dev は保存を監視し、npm run build は開始前に日本語の WOFF2 を再生成する。文言の編集後は npm run fonts で確認し、変更された src/app/zen-maru-gothic-400.woff2 もコミット対象に含める。
- 未収録の日本語が報告されたら原稿とフォントの収録範囲を確認する。しろくまを使う文字の追加は documents/shirokuma-font-subset.md に従う。
