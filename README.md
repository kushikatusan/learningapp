# TOEIC Mate

ブラウザで使える日本語の英語学習アプリです。フォルダ内の `index.html` を Chrome や Edge で開くと始められます。ビルドやログインは不要です。ファイルを移す場合は、画像やスクリプトも含めてフォルダごと移してください。

## 学習の流れ

1. ホームの「レッスンを始める」で Part 1〜7 から日替わりの10問に挑戦します。パートを選んで集中的に練習することもできます。
2. 選択肢を押すと正解と日本語解説が表示されます。「中断する」でホームに戻ると、同じメニューから再開できます。今日のレッスンは日付が変わると更新されます。
3. 間違えた問題は「復習」に集まります。正解すると一覧から外れます。残しておきたい問題や単語は、しおりボタンで「保存した問題」に追加できます。
4. 「単語帳」で英単語、意味、例文を検索できます。「学習記録」には直近7日間の解答数と累計の正答率が表示されます。

ホームの各カードには解答済みの問題の種類数を表示します。今日の目標と学習記録は、復習を含む解答回数を数えます。歯車ボタンで目標と読み上げ速度を変更できます。

## 教材と動作環境

- オリジナルの練習問題104問を収録しています。リスニング39問、リーディング33問、英単語32問です。公式教材や本番のスコアを算出する模試ではありません。
- 音声は端末やブラウザの英語音声合成を使用します。利用できる声やネットワークの要否は環境によって異なります。音声が使えないときは、問題の「英文スクリプト」を開いてください。
- 解答、保存した問題、設定はブラウザの localStorage に保存します。アカウント同期はありません。ブラウザのデータ削除、プライベートモードの終了、ファイルの移動などで記録を利用できなくなる場合があります。

## ファイル

- `index.html`、`style.css`、`app.js` が画面と学習機能を構成します。
- `questions.js` に問題と単語を収録しています。問題IDはパート番号と配列内の位置に基づくため、既存の記録を維持する際は末尾に追加してください。
- `icons.js`、`assets/mark.svg`、`assets/lesson.svg` はアイコンとイラストです。
- Part 1 の写真シート [assets/photos.png](assets/photos.png) は組み込みの画像生成ツールで作成しました。使用したプロンプトを下に記載します。
- `tests/check.ps1` は Windows 版 Chrome 用の動作確認スクリプトです。PowerShell スクリプトを使用できる環境で実行すると、一時フォルダ内の専用プロファイルで画面の撮影と `tests/check.js` のテストを行います。

<details>
<summary>Part 1 の画像生成プロンプト</summary>

Produce one landscape contact sheet for a listening worksheet, 3:2 overall aspect ratio. EXACTLY THREE equal columns by THREE equal rows of wide, natural black-and-white documentary photographs. Equal-sized rectangles fill the sheet edge to edge, no margins, no gaps, no borders, no labels or text. Center the action in each panel, easy to read, candid and realistic. Top row left: a woman standing at an office whiteboard writing on it with a marker. Top middle: several bicycles parked in a row at an outdoor bike rack, nobody there. Top right: a male chef in a commercial kitchen cutting carrots on a chopping board. Middle left: a vacant conference room with chairs around a long rectangular table. Center: warehouse worker carrying a cardboard box in his arms. Middle right: a passenger plane parked at an airport terminal building seen through large lounge windows. Bottom left: a woman watering potted plants with a watering can at a garden center. Bottom middle: a row of unoccupied benches alongside a lake. Bottom right: a business traveler in a suit pulling a wheeled suitcase along an indoor corridor. No captions, logos, numbers or watermark.

</details>
