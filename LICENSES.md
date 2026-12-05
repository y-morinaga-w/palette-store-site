# 使っている物とライセンス

## 書体(どれも SIL Open Font License 1.1)

このサイトに出てくる字だけに絞った物(サブセット)を、`public/assets/fonts/` に置いています。ライセンスの全文も同じ場所にあります。

| 書体 | 置いてある物 | 著作権の表示 | ライセンス文 |
|---|---|---|---|
| 源泉丸ゴシック(GenSen Rounded JP 2.100。Regular・Bold・Heavy) | `maru-400.woff2`・`maru-700.woff2`・`maru-900.woff2`・`head-900.woff2`・`text-latin.woff2`・`text-ja.woff2`・`name-ja.woff2` | Copyright 2014-2019 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source' | `OFL-gensenrounded.txt` |
| Resource Han Rounded 0.990(CN・TW・KR の Regular) | `text-zh-hans.woff2`・`text-zh-hant.woff2`・`text-ko.woff2`・`name-zh-hans.woff2`・`name-zh-hant.woff2`・`name-ko.woff2` | Copyright 2018—2019 Cyano Hao. Copyright 2014, 2015, 2018 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source' | `OFL-resourcehanrounded.txt` |
| Unbounded(太さが変わる可変フォント) | `unbounded-var.woff2` | Copyright 2022 The Unbounded Project Authors (https://github.com/googlefonts/unbounded) | `OFL-unbounded.txt` |

- 源泉丸ゴシックと Resource Han Rounded は、ゲーム『ぱれっとすとあ』が使っている書体と同じ物です(日本語と欧文 = 源泉丸ゴシック、簡体字・繁体字・韓国語 = Resource Han Rounded)。
- 元のファイルの配布元: 源泉丸ゴシック <https://github.com/ButTaiwan/gensen-font>、Resource Han Rounded <https://github.com/CyanoHao/Resource-Han-Rounded>、Unbounded <https://github.com/googlefonts/unbounded>。
- 絞った物の、CSS の上での名前(`PS Maru`・`PS Text` など)には、予約されたフォント名(Reserved Font Name)の `Source` を使っていません。

## ライブラリ

- 使っていません。`public/assets/site.js`・`public/assets/site.css`・`public/join/invite.js` は、このサイトのために書いた物です。

## 絵

- アプリのアイコン・画面の写し・背景の絵(紙と、絵の具のしみ)は、Crois Studio の自分の作品『ぱれっとすとあ』の物です。
- 絵の具・チューブ・シャッター・札・黄色い「×」の札は、画像ではなく CSS と SVG で描いています。
