# TOEIC Mate

[**https://kushikatusan.github.io/learningapp/**](https://kushikatusan.github.io/learningapp/)

ブラウザで使える日本語の英語学習アプリです。フォルダ内の `index.html` を Chrome や Edge で開くと始められます。ビルドやログインは不要です。ファイルを移す場合は、画像やスクリプトも含めてフォルダごと移してください。

## 学習の流れ

1. ホームの「レッスンを始める」で Part 1〜7 から日替わりの10問に挑戦します。パート別練習では未回答の問題を優先して最大10問ずつ出題します。
2. 選択肢を押すと正解と日本語解説が表示されます。「前の問題」で解答済みの問題を見直せます。「中断する」でホームに戻ると、同じメニューから再開できます。今日のレッスンは日付が変わると更新されます。
3. 間違えた問題は「復習」に集まります。正解すると一覧から外れます。残しておきたい問題や単語は、しおりボタンで「保存した問題」に追加できます。
4. 「単語帳」で英単語、意味、例文を検索できます。「学習記録」には直近7日間の解答数と累計の正答率が表示されます。

結果画面で番号を選ぶと、選んだ答え、正答、解説を確認できます。「学習記録」からも直前に完了した1セットを開けます。見直しでは成績は変わりません。解き直した場合は新しい解答として記録します。

ホームの各カードには解答済みの問題の種類数を表示します。歯車ボタンで目標と読み上げ速度を変更できます。

## 800点チャレンジ

応用問題をリスニング5問（Part 2〜4）、リーディング5問（Part 5〜7）ずつ出題します。間接的な返答、発言の意図、倒置・仮定法、文挿入、複数文書の照合などを練習できます。終了後は分野別の正解数と、間違えたパートに応じた練習のヒントを表示します。難易度は学習用の目安で、本番の得点の予測や保証はできません。

## 教材と動作環境

- 全1,000問のオリジナル練習問題を収録しています。リスニング231問（Part 1〜4 順に9、72、87、63問）、リーディング497問（Part 5〜7 順に335、63、99問）、英単語272問です。会話や文書に複数の設問がある場合は設問ごとに数えています。
- リスニングでは解答後に英文スクリプトを表示します。音声は端末やブラウザの英語音声合成を使用します。再生できない場合は端末の英語音声とブラウザの設定を確認してください。
- 解答、保存した問題、設定はブラウザの localStorage に保存します。アカウント同期はありません。ブラウザのデータ削除、プライベートモードの終了、ファイルの移動などで記録を利用できなくなる場合があります。

## ファイル

- `index.html`、`style.css`、`app.js` が画面と学習機能を構成します。
- `questions.js` が初版の教材です。`language.js`、`listening.js`、`reading.js` の追加教材を `expand.js` で登録します。既存の学習記録に対応する問題IDを維持するため、各データ配列の順番を変えずに末尾に追加してください。
- `icons.js`、`assets/mark.svg`、`assets/lesson.svg` はアイコンとイラストです。
- Part 1 の写真シート [assets/photos.png](assets/photos.png) は組み込みの画像生成ツールで作成しました。使用したプロンプトを下に記載します。
- `tests/check.ps1` は Windows 版 Chrome 用の動作確認スクリプトです。PowerShell スクリプトを使用できる環境で実行すると、一時フォルダ内の専用プロファイルで画面の撮影と `tests/check.js` のテストを行います。

<details>
<summary>Part 1 の画像生成プロンプト</summary>

Produce one landscape contact sheet for a listening worksheet, 3:2 overall aspect ratio. EXACTLY THREE equal columns by THREE equal rows of wide, natural black-and-white documentary photographs. Equal-sized rectangles fill the sheet edge to edge, no margins, no gaps, no borders, no labels or text. Center the action in each panel, easy to read, candid and realistic. Top row left: a woman standing at an office whiteboard writing on it with a marker. Top middle: several bicycles parked in a row at an outdoor bike rack, nobody there. Top right: a male chef in a commercial kitchen cutting carrots on a chopping board. Middle left: a vacant conference room with chairs around a long rectangular table. Center: warehouse worker carrying a cardboard box in his arms. Middle right: a passenger plane parked at an airport terminal building seen through large lounge windows. Bottom left: a woman watering potted plants with a watering can at a garden center. Bottom middle: a row of unoccupied benches alongside a lake. Bottom right: a business traveler in a suit pulling a wheeled suitcase along an indoor corridor. No captions, logos, numbers or watermark.

</details>
