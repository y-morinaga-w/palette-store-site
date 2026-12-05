# ぱれっとすとあ 公式サイト

『ぱれっとすとあ』(絵の具をまぜて色をつくる、いろあそびパズル)の公式サイト <https://palettestore.crois-studio.com/> の中身です。
ビルドの要らない、置くだけで動くサイト(HTML・CSS・JS)です。

お問い合わせ: <support@crois-studio.com>

## 中身

| 場所 | 何か |
|---|---|
| `public/ja/index.html`・`public/en/index.html` | トップ(日本語・英語) |
| `public/<言語>/privacy/index.html` | プライバシーポリシー(9 言語: ja・en・zh-Hans・zh-Hant・ko・es・fr・de・pt-BR) |
| `public/join.html`・`public/join/index.html`・`public/join/invite.js` | フレンドたいせん の招待の案内(`/join?code=…`)。2 つの HTML は、同じ中身 |
| `public/404.html` | 見つからない住所のときに出るページ |
| `public/.well-known/` | アプリとのひも付けのファイル(iPhone・Android) |
| `public/assets/` | 見た目(`site.css`)・トップの動き(`site.js`)・書体(`fonts/`)・絵(`img/`、`og.jpg`、`og-en.jpg`) |
| `public/favicon.*`・`public/apple-touch-icon.png` | タブやホーム画面に出る しるし |
| `public/_redirects` | 転送の決まり(`/` → `/ja/`、前の住所 → 今の住所)。ページとしては公開されない |
| `public/_headers` | 応答に付けるヘッダーの決まり。ページとしては公開されない |
| `wrangler.jsonc` | Cloudflare Workers(静的アセット)の設定 |
| `LICENSES.md` | 使っている書体のライセンス |

## 直し方

- トップの ことば: `public/ja/index.html` と `public/en/index.html` を、同じ所どうしで直す。小さなパレット(最初の画面の遊び)の ことば は `public/assets/site.js` の上の方(日本語と英語が並んでいる)。ゲームの中の ことば と同じ言い方にしてある。
- 見た目は `public/assets/site.css`(全部のページで、この 1 つを読む。上に もくじ がある)。
- 招待の案内: `public/join/index.html` を直したら、**同じ中身を `public/join.html` にも入れる**(`/join` と `/join/` の両方で、転送なしで開けるようにするため、2 つ置いてある)。
- プライバシーポリシー: 9 言語のファイルを、それぞれ直す。言語の切り替えの並びは、9 つとも同じ順。
- 書体は、ページに出てくる字だけを入れてある。新しい字を足すと、その字だけ端末の書体で出る(気になるときは、書体を作り直す)。
- 手元で見る: `public/ja/index.html` をブラウザーで開く。ページの間のリンク(言語の切り替え・ポリシーへのリンク)は、公開したときの住所で動く作りなので、手元では、見たいページのファイル(`public/en/index.html`・`public/ja/privacy/index.html` など)を直接開く。招待の案内と `404.html` は、手元でファイルを直接開くと動かない・見た目が崩れる。
- ぱれっとすとあ を公開したら: トップ(日本語・英語)の、ぶら下がった「近日公開」の札(`p.sign` の 1 行)を消し、ページの説明(`meta description`・`og:description`)と「おしらせ」の「配信」の行を直す。`og.jpg`・`og-en.jpg` も作り直す。招待の案内は、`public/join/invite.js` の先頭の `storeUrls` にストアの住所を入れる。

## 公開のされ方

- `main` に入ると、Cloudflare が `public/` の中身をそのまま公開する。
- 公開する住所は、独自ドメイン(`palettestore.crois-studio.com`)だけ。`workers.dev` の住所と、プレビュー用の住所は使わない(`wrangler.jsonc` で切ってある)。
- `/` を開くと、日本語のトップ(`/ja/`)へ送る(`public/_redirects`)。見る人のブラウザーの言語では振り分けない。英語のトップ(`/en/`)へは、ページの右上の言語の切り替えから。
- 末尾の `/` の有無や `index.html` の付いた住所は、Cloudflare が正しい住所へ送る。見つからない住所には `public/404.html` が返る(`wrangler.jsonc` の `not_found_handling`)。

## 決まり

- 外への通信をしない(書体・絵・スクリプトは、すべてこの中に置く)。
- アクセス解析・広告・Cookie・外部の埋め込みを入れない。
- `workers.dev` の住所と、プレビュー用の住所は使わない(`wrangler.jsonc` の `workers_dev`・`preview_urls` を `false` のままにする)。
- Cloudflare が計測のスクリプトをページに差し込まないように、`public/_headers` で、ページ(HTML)の応答の `Cache-Control` に `no-transform` を付けてある。CSS と JS の 3 つのファイル(`/assets/site.css`・`/assets/site.js`・`/join/invite.js`)だけは除く(`no-transform` を付けると、圧縮もされなくなるため)。CSS・JS のファイルを足したら、`_headers` にも同じ決まりを 1 つ足す。
- `public/.well-known/` の 2 つのファイルと `public/join/invite.js` は、アプリが使っている。住所も中身も、アプリの側と合わせて変える。
