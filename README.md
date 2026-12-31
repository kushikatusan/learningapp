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

応用問題をリスニング5問（Part 1〜4）、リーディング5問（Part 5〜7）ずつ出題します。最初の1問は Part 1 の応用写真です。手元の動作、物の位置、作業中と作業後の違いを聞き分けます。間接的な返答、発言の意図、倒置・仮定法、文挿入、複数文書の照合なども練習できます。終了後は分野別の正解数と、間違えたパートに応じた練習のヒントを表示します。難易度は学習用の目安で、本番の得点の予測や保証はできません。

## 教材と動作環境

- 全1,036問のオリジナル練習問題を収録しています。リスニング267問（Part 1〜4 順に45、72、87、63問）、リーディング497問（Part 5〜7 順に335、63、99問）、英単語272問です。会話や文書に複数の設問がある場合は設問ごとに数えています。
- リスニングでは解答後に英文スクリプトを表示します。音声は端末やブラウザの英語音声合成を使用します。再生できない場合は端末の英語音声とブラウザの設定を確認してください。
- 解答、保存した問題、設定はブラウザの localStorage に保存します。アカウント同期はありません。ブラウザのデータ削除、プライベートモードの終了、ファイルの移動などで記録を利用できなくなる場合があります。

## ファイル

- `index.html`、`style.css`、`app.js` が画面と学習機能を構成します。
- `questions.js` が初版の教材です。`language.js`、`listening.js`、`reading.js` の追加教材を `expand.js` で登録します。既存の学習記録に対応する問題IDを維持するため、各データ配列の順番を変えずに末尾に追加してください。
- `icons.js`、`assets/mark.svg`、`assets/lesson.svg` はアイコンとイラストです。
- Part 1 の基本9問は `questions.js`、応用36問と写真の表示処理は `photos.js` にあります。写真シート5枚は組み込みの画像生成ツールで作成しました。各シートは左上から行ごとに9問に対応します。
- `tests/check.ps1` は Windows 版 Chrome 用の動作確認スクリプトです。PowerShell スクリプトを使用できる環境で実行すると、一時フォルダ内の専用プロファイルで画面の撮影と `tests/check.js` のテストを行います。

<details>
<summary>Part 1 の画像生成プロンプト</summary>

**[assets/photos.png](assets/photos.png)**

Produce one landscape contact sheet for a listening worksheet, 3:2 overall aspect ratio. EXACTLY THREE equal columns by THREE equal rows of wide, natural black-and-white documentary photographs. Equal-sized rectangles fill the sheet edge to edge, no margins, no gaps, no borders, no labels or text. Center the action in each panel, easy to read, candid and realistic. Top row left: a woman standing at an office whiteboard writing on it with a marker. Top middle: several bicycles parked in a row at an outdoor bike rack, nobody there. Top right: a male chef in a commercial kitchen cutting carrots on a chopping board. Middle left: a vacant conference room with chairs around a long rectangular table. Center: warehouse worker carrying a cardboard box in his arms. Middle right: a passenger plane parked at an airport terminal building seen through large lounge windows. Bottom left: a woman watering potted plants with a watering can at a garden center. Bottom middle: a row of unoccupied benches alongside a lake. Bottom right: a business traveler in a suit pulling a wheeled suitcase along an indoor corridor. No captions, logos, numbers or watermark.

**応用4シートの共通プロンプト**

各シートの生成時に以下の共通文とシート別の指定を連結しました。

Produce one landscape educational contact sheet, aspect ratio 3:2, exactly 3 columns and 3 rows of nine different BLACK AND WHITE photographs. Each cell is an equal 3:2 horizontal photo. Straight cuts at exact thirds. Absolutely no borders, gutters, text, logos, labels, numbers, or captions. Realistic crisp documentary photographs for an advanced English listening quiz. Show the specified people and object relationships clearly, center the action in each frame and avoid cropped hands. Sharp backgrounds. All people are adults.

**[assets/photos-2.png](assets/photos-2.png)**

Workplace actions. Top row from left: 1. A female florist trimming long stems of a bouquet with pruning shears on her counter, vases behind. 2. A male mechanic kneeling next to a bicycle mounted on a stand, adjusting the rear derailleur with a tool. 3. A carpenter in safety glasses holding a tape measure extended along a wooden plank on a workbench. Middle row: 4. A woman in a library reaching up to a high shelf, an occupied book cart next to her. 5. Two architects in a studio standing and bending over a blueprint, one pointing down and the other watching. 6. A baker wearing oven mitts sliding a tray of small rolls into a commercial oven. Bottom row: 7. A male cleaner using a squeegee on a large glass storefront window, bucket on the sidewalk. 8. A female potter shaping a clay vessel on a pottery wheel with both hands. 9. A hotel employee with short hair bending over an unoccupied bed to tuck a sheet under the mattress, stacked pillows.

**[assets/photos-3.png](assets/photos-3.png)**

No people at all. Detailed places and spatial relations. Top row from left: 1. Outdoor sidewalk cafe before opening, chairs upside down on tables under striped awning, shop windows. 2. Marina: small sailboats moored side by side along a dock, sails furled, a life ring hanging on a post. 3. An open stepladder standing beside a wall in a partly painted room, paint cans on a drop cloth below it. Middle row: 4. In a railway station, two escalators flanking a central staircase with railings, no passengers. 5. Aerial angled view of a wide curving paved garden path winding between meticulously trimmed hedges, no people. 6. Office desk with an open laptop beside a stack of books, reading glasses lying across an open notebook in the foreground, desk lamp. Bottom row: 7. An industrial loading bay with covered pallets lined up against a wall, a parked forklift with forks lowered. 8. A clothing boutique with jackets on hangers on a rail above folded stacks of clothes, shoe display nearby. 9. An arched stone bridge spanning a narrow river, trees on both banks and reflected arches in water.

**[assets/photos-4.png](assets/photos-4.png)**

Transportation, civic life, and outdoor trades. Top row left to right: 1. Workman in a hard hat kneeling to lay paving bricks in a partly paved walkway, stack of bricks at his side. 2. An adult woman at a railway ticket vending machine touching the screen with one finger, wheeled luggage upright beside her. 3. Two delivery workers in uniform, one standing inside a truck passing a carton to a colleague outside on the street. Middle row: 4. A man standing on a low stepladder using a paint roller on a tall outdoor wall. 5. A woman rowing a small boat on a calm lake with both oars visibly extended over the water, a wooded shoreline in background. 6. A male photographer looking through the viewfinder of a camera mounted on a tripod on a rocky shore. Bottom row: 7. A female market vendor leaning over rows of produce and putting apples on a weighing scale. 8. A gardener in a cap pushing a wheelbarrow loaded with plants along a greenhouse aisle. 9. View from behind two hikers with backpacks, one is pointing toward distant mountains while the other looks that way, both standing near a wooden fence.

**[assets/photos-5.png](assets/photos-5.png)**

Different indoor scenes, detailed interactions and objects. Top row left to right: 1. Male tailor measuring sleeve length of a standing female client's blazer using flexible tape in his shop. 2. A woman wearing a headset seated in front of two computer monitors at a workstation, one hand holding a pen above papers. 3. A restaurant waiter pouring water from a pitcher into a seated diner's glass. Middle row: 4. A mechanic in work clothes under a car raised high on a lift, reaching overhead with a wrench. 5. An art museum visitor seen from behind with her hands clasped behind her back looking at framed paintings hanging on a wall. 6. At a cafe a barista pressing down on coffee grounds in a portafilter with a tamper next to an espresso machine. Bottom row: 7. Inside a laundry room a woman crouching beside an open front loading washing machine holding a towel, laundry basket beside her. 8. A technician at an electronics workbench peering through a large circular magnifying lens on an adjustable arm at a circuit board, small tools scattered on bench. 9. A man in a suit standing behind a lectern with a microphone facing an audience of seated adults at a conference, rows of backs visible in foreground.

</details>
