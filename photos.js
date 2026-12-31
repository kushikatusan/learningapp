// 初版の 1-0 〜 1-8 は questions.js で登録済み。以下は写真シートごとに左上から行順。
const advancedPhotos = [
  // assets/photos-2.png
  ["花屋の作業台", "C", [
    "The woman is winding string around a bouquet.",
    "The woman is transferring flowers from one vase to another.",
    "The woman is trimming the stems of some flowers.",
    "The woman is sweeping clippings off the counter."
  ], "女性は花束の茎に剪定ばさみを当てています。trim the stems は「茎を切りそろえる」。糸巻きや切りくずは台にありますが、手に持っているのははさみです。"],
  ["自転車の整備スペース", "A", [
    "A man is working on a bicycle that has been raised off the ground.",
    "A man is attaching a pump to the valve of a tire.",
    "A man is rolling a bicycle up a ramp into the shop.",
    "A man is hanging a tool back on the wall above him."
  ], "男性は床から持ち上げて固定された自転車を整備しています。has been raised はすでに持ち上がっている状態です。工具を当てているのはタイヤのバルブではなく変速機付近です。"],
  ["木工所の作業台", "D", [
    "The man is aligning two boards along the edge of a bench.",
    "The man is feeding a wooden board through a power saw.",
    "The man is wrapping tape around one end of a plank.",
    "The man has extended a measuring tape along a piece of lumber."
  ], "男性は木材に沿って巻き尺を伸ばしています。along は「〜に沿って」、around は「〜の周りに」。奥の電動のこぎりは使っていません。"],
  ["書架とカート", "B", [
    "A woman is wheeling a cart away from the shelves with both hands.",
    "A woman is reaching for a book while holding on to a cart.",
    "A woman is crouching to examine the bottom row of books.",
    "A woman is stacking books flat on the top of a cart."
  ], "女性は片手をカートに置いたまま、もう一方を本に伸ばしています。while holding on to は「つかまったまま」。カート上の本は平積みではなく立ててあります。"],
  ["設計事務所の二人", "B", [
    "One of the people is pinning a floor plan to a display board.",
    "One of the people is indicating a detail on a drawing spread out on a table.",
    "Both people are holding opposite ends of a rolled-up drawing.",
    "Both people are looking up at a model on a shelf."
  ], "男性がテーブルに広げた図面の一点を指しています。indicate は「指し示す」、spread out は「広げられた」。模型や丸まった紙の端だけに注目しないのがポイントです。"],
  ["パン工房のオーブン", "D", [
    "The woman is transferring rolls from a tray to a cooling rack.",
    "The woman is pulling an oven mitt onto one of her hands.",
    "The woman is closing the oven door with both hands.",
    "The woman is holding a baking tray partly inside an oven."
  ], "女性は天板をオーブンに一部差し込んだ状態で支えています。partly inside に注目。ミトンはすでに両手に着けています。出し入れの方向は写真から断定できません。"],
  ["店舗の窓と歩道", "A", [
    "A worker is drawing a squeegee across a pane of glass.",
    "A worker is wringing out a cloth over a bucket.",
    "A worker is pouring water from a bucket onto the pavement.",
    "A worker is reaching down to pick up a cleaning implement."
  ], "作業員がガラス面に水切り用の道具を当てています。draw a squeegee across は「水切りワイパーを滑らせる」。バケツは足元に置いたままです。"],
  ["陶芸の作業場", "C", [
    "A woman is dipping a finished bowl into a container of glaze.",
    "A woman is arranging some pottery on a shelf behind her.",
    "A woman is shaping a vessel with one hand inside it.",
    "A woman is brushing a pattern onto the outside of a vase."
  ], "女性は器の内側に片手を入れ、もう片方で外側を支えて成形しています。vessel はここでは「器」。筆や完成品は周りにありますが、手にしているのは成形中の器です。"],
  ["客室のベッド", "D", [
    "The pillows are being slipped into their cases.",
    "The bed linen is being folded into a pile on a chair.",
    "The mattress has been propped upright against the headboard.",
    "A member of staff is bending over the edge of a bed to adjust the linen."
  ], "従業員がベッドの縁に身をかがめてシーツを整えています。linen は寝具類。枕は重なった状態で、カバーをかけている最中ではありません。"],
  // assets/photos-3.png
  ["歩道沿いのカフェ", "A", [
    "Chairs have been turned upside down on tables beneath an awning.",
    "Tables have been stacked on top of one another beside a storefront.",
    "An awning is being rolled up above a row of empty tables.",
    "Chairs have been pushed under tables that line the pavement."
  ], "日よけの下で椅子が逆さにテーブルに載せられています。upside down は「上下逆さに」。日よけは広がっており、巻き取る人はいません。"],
  ["港の桟橋", "C", [
    "The boats have been hauled out of the water onto the dock.",
    "A life ring is floating between two of the boats.",
    "Several vessels have been secured to a pier with lines.",
    "The sails have been hoisted to the tops of the masts."
  ], "複数の船がロープで桟橋につながれています。line は船を係留する「ロープ」。救命浮輪は柱に掛かり、帆は上がっていません。"],
  ["塗装中の部屋", "B", [
    "A ladder has been folded flat and leaned against a window.",
    "A protective sheet has been laid beneath some painting equipment.",
    "A roller has been left on the windowsill above the paint cans.",
    "A worker is coating the wall next to the open ladder."
  ], "塗装道具の下に保護シートが敷かれています。has been laid は「敷いてある」。壁は塗りかけですが、今まさに塗っている人は写っていません。"],
  ["駅構内の階段", "D", [
    "A clock has been mounted at the foot of a stairway.",
    "Both escalators are situated on the same side of the steps.",
    "A barrier has been stretched across the entrance to the stairway.",
    "A flight of stairs is flanked by a pair of escalators."
  ], "階段の両側にエスカレーターがあります。be flanked by は「両側を〜に挟まれている」。時計は階段の上方にあり、手すりは階段を横切っていません。"],
  ["庭園の小道", "C", [
    "The hedges are being cut back along a straight walkway.",
    "A row of shrubs has been planted down the middle of a path.",
    "A paved walkway winds between neatly trimmed hedges.",
    "A fence separates the walkway from the bushes on either side."
  ], "舗装された小道が刈り込まれた生け垣の間を曲がりながら続いています。winds はここでは「曲がりくねって進む」。trimmed は手入れ後の状態です。"],
  ["窓際の机", "A", [
    "A pair of glasses rests across the open pages of a notebook.",
    "A notebook has been tucked beneath a stack of closed books.",
    "A pen has been laid across the keyboard of a laptop.",
    "A desk lamp is positioned on top of the books beside the laptop."
  ], "眼鏡が開いたノートの左右のページにまたがっています。rest は物が「置かれている」。ペンはノートの上で、ランプは本の上ではなく机に直接置かれています。"],
  ["荷役場の車両と荷物", "B", [
    "A load is being lifted clear of the ground by a forklift.",
    "Some covered goods are resting on pallets beside a parked forklift.",
    "A forklift operator is backing out through an open loading door.",
    "Several pallets have been stacked on the raised forks of a vehicle."
  ], "覆いの掛かった荷物がパレットの上に並んでいます。resting on は「載っている」。車両のフォークは下がっていて、パレットの下には入っていません。"],
  ["衣料品店の陳列", "B", [
    "The jackets are folded in piles beneath a row of shoes.",
    "Stacks of folded garments are displayed below a rail of jackets.",
    "The shoes have been lined up directly underneath the hanging jackets.",
    "A mirror has been placed horizontally across a pile of clothing."
  ], "ジャケットの下に畳んだ衣類が何山か並んでいます。garment は「衣類」、rail はここではハンガーを掛ける棒。靴は横の別の棚です。"],
  ["川沿いの風景", "D", [
    "A stone bridge runs parallel to the water's edge.",
    "Trees have been planted at regular intervals across the bridge.",
    "A series of boats has been moored beneath the arches.",
    "The arches of a stone bridge are reflected in the water below."
  ], "石橋のアーチが下の水面に映っています。be reflected in は「〜に映る」。橋は川岸に沿うのではなく両岸をつないでいます。"],
  // assets/photos-4.png
  ["歩道の作業員", "C", [
    "A worker is emptying a wheelbarrow onto a pile of sand.",
    "A worker is removing a glove as he stands by a stack of bricks.",
    "A worker is kneeling at the edge of a partially paved surface.",
    "A worker is using a broom to spread sand across the finished path."
  ], "作業員は舗装途中の境目にひざをついています。partially paved は「一部だけ舗装された」。手押し車は後ろにあり、両手で扱っているのは敷石です。"],
  ["駅のホームと端末", "A", [
    "A traveler has one hand on a suitcase handle as she operates a machine.",
    "A traveler is feeding a ticket into a slot below a screen.",
    "A traveler is lifting a suitcase over the threshold of a train.",
    "A traveler is using both hands to adjust the strap of a bag."
  ], "女性は片手でスーツケースの持ち手を握りながら機械を操作しています。as は同時進行。指先は挿入口ではなく画面に触れています。"],
  ["配送車の後部", "B", [
    "Both men are standing inside the vehicle stacking boxes against a wall.",
    "A carton is being passed between two men at the rear of a truck.",
    "One man is sealing a carton while the other closes the rear doors.",
    "The two men are lowering a box onto a handcart on the sidewalk."
  ], "トラック後部で箱が手渡されています。is being passed は受け渡しの最中。どちらが渡し手かを決めつけず、二人が立っている高さにも注目します。"],
  ["建物の外壁", "D", [
    "A man is setting up a stepladder directly beneath a window.",
    "A man is dipping a paint roller into a bucket at his feet.",
    "A man is stripping a layer of paint from a window frame.",
    "A man is applying paint to an exterior wall from a stepladder."
  ], "男性は脚立に乗り、外壁にローラーで塗料を塗っています。apply paint は「塗料を塗る」。足元のバケツにはローラーを浸していません。"],
  ["湖の小舟", "A", [
    "An oar extends over the water on either side of a boat.",
    "Both oars have been laid lengthwise inside a boat.",
    "A woman is fastening a life jacket while standing in a boat.",
    "A boat is drawn up on the shore in front of a wooded area."
  ], "左右に1本ずつオールが水面へ伸びています。on either side はこの文脈では「両側に」。救命胴衣はすでに着用し、女性は座っています。"],
  ["岩場の撮影機材", "C", [
    "The man is folding up the legs of a tripod on the shore.",
    "The man is holding a detached lens up to the light.",
    "The man is leaning forward to look through a camera mounted on a tripod.",
    "The man is carrying a tripod over his shoulder along the water's edge."
  ], "男性は前かがみになり、三脚に取り付けたカメラをのぞいています。mounted on は「〜に固定された」。三脚は開いて岩場に立っています。"],
  ["市場の青果売り場", "D", [
    "A vendor is adjusting the dial on the front of a scale.",
    "A vendor is emptying a wooden crate onto a display table.",
    "A vendor is bagging fruit that has already been weighed.",
    "A vendor is holding several pieces of fruit as she uses a scale."
  ], "女性は片手に果物を持ち、反対の手で量りの皿にある果物に触れています。scale は「量り」。目盛りには触れておらず、袋も手にしていません。"],
  ["温室の通路", "B", [
    "A man is lifting a hanging basket down from the roof of a greenhouse.",
    "A man is pushing a wheelbarrow between rows of potted plants.",
    "A man is tipping a load of soil out of a wheelbarrow.",
    "A man is placing pots on a shelf with both hands."
  ], "男性は鉢植えの列の間で一輪車を押しています。wheelbarrow は手押しの一輪車。荷台には鉢が載っていて、傾けて中身を出してはいません。"],
  ["山の展望地点", "C", [
    "The hikers are facing one another across a wooden railing.",
    "One of the hikers is fastening a strap on the other's backpack.",
    "One of the hikers has extended an arm toward a distant ridge.",
    "Both hikers are leaning forward with their hands on the fence."
  ], "一人が遠くの尾根へ腕を伸ばしています。ridge は「尾根」。二人は向かい合わず、どちらも山の方を向いています。"],
  // assets/photos-5.png
  ["衣料品店での接客", "B", [
    "The man is winding a measuring tape around the woman's waist.",
    "The man is measuring the length of a sleeve while the jacket is being worn.",
    "The woman is holding out a jacket for the man to measure.",
    "The man is pinning a strip of fabric to the hem of a skirt."
  ], "女性がジャケットを着たまま、男性が肩から袖口までの長さを測っています。while the jacket is being worn に注目。巻き尺は胴回りに巻かれていません。"],
  ["2台のモニターがある机", "C", [
    "The woman is holding a telephone receiver against her ear.",
    "The woman is typing on a keyboard with both hands.",
    "The woman is wearing a headset and has a pen poised over a document.",
    "The woman is pointing at a chart on a monitor with the tip of a pen."
  ], "ヘッドセットを着けた女性が書類にペンを構えています。poised over は「すぐに書けるように構えた」。画面にグラフはありますがペン先は机上の書類に向いています。"],
  ["レストランのテーブル", "A", [
    "A server is tilting a pitcher over a glass in front of a diner.",
    "A customer is pouring a drink for the person standing beside her.",
    "A server is clearing an empty glass from in front of a customer.",
    "A customer is reaching across the table to take a pitcher from a server."
  ], "給仕係が客の前のグラスに水差しを傾けています。tilt は「傾ける」、pitcher は「水差し」。注ぐ側が客と給仕係のどちらなのかに注目します。"],
  ["自動車の整備工場", "D", [
    "A man is reaching into an engine compartment through an open hood.",
    "A man is laying a wrench down on a work surface beside a car.",
    "A man is crouching next to a wheel that has been removed.",
    "A man is using a tool on the underside of an elevated vehicle."
  ], "男性は持ち上げられた車の下で上方に工具を当てています。underside は「底面」、elevated は「持ち上げられた」。ボンネットを開けて上からのぞく姿勢とは逆です。"],
  ["美術館の展示室", "C", [
    "A visitor is standing with her arms folded across her chest.",
    "A visitor is straightening a small frame beside a landscape painting.",
    "A visitor has her hands clasped behind her back as she faces a painting.",
    "A visitor is holding a guidebook open in front of a display."
  ], "女性は絵の方を向いて背中側で両手を組んでいます。clasp は「しっかり組む」。arms folded across her chest は胸の前で腕を組む姿勢です。"],
  ["コーヒー店のカウンター", "A", [
    "A worker is pressing down with one hand while gripping a handle with the other.",
    "A worker is fitting a handle into the front of an espresso machine.",
    "A worker is reaching for cups arranged on top of a machine.",
    "A worker is tipping coffee beans from a container into a grinder."
  ], "一方の手で取っ手を握り、もう一方で上から押しています。press down と grip の同時動作です。器具はまだマシンに取り付けられていません。"],
  ["洗濯機とバスケット", "D", [
    "A woman is hanging a damp towel over the door of a cabinet.",
    "A woman is standing on tiptoe to reach a stack of folded towels.",
    "A woman is pouring detergent into a drawer above a washer.",
    "A woman is crouching beside an open appliance with a towel in her hands."
  ], "女性は開いた洗濯機の横でしゃがみ、タオルを手にしています。crouch は「しゃがむ」、appliance は「家電製品」。洗濯物の出し入れの方向は問うていません。"],
  ["電子機器の作業台", "B", [
    "The man is tightening a screw on the arm of a lamp.",
    "The man is examining a circuit board beneath a magnifying lens.",
    "The man is sorting small components into drawers behind the bench.",
    "The man is using a soldering iron on a board laid flat on the table."
  ], "男性は拡大レンズの下で手に持った回路基板を調べています。beneath は「真下に」。はんだごては台にありますが、手に持っていません。"],
  ["講演会場", "A", [
    "A man is gesturing with one hand from behind a lectern.",
    "A man is bending down to adjust the height of a microphone.",
    "A man is walking between rows of chairs as he addresses an audience.",
    "A man is distributing handouts to people seated in the front row."
  ], "男性は演台の後ろで片手を使って身ぶりをしています。lectern は「演台」。聴衆は着席していますが、男性は客席の列の間にはいません。"]
];

advancedPhotos.forEach(([body,letter,options,note],i)=>{
  const prompt=i+9;
  const id='1-'+prompt;
  bank[id]={id,part:1,body,prompt,options,answer:'ABCD'.indexOf(letter),note,skill:'応用',advanced:true};
});

// 各シートは横3枚・縦3枚。問題番号から参照先と切り出し位置を求める。
function photoMarkup(q) {
  const sheet=Math.floor(q.prompt/9)+1;
  const cell=q.prompt%9;
  const filename=sheet===1?'photos.png':`photos-${sheet}.png`;
  const position=`${cell%3*50}% ${Math.floor(cell/3)*50}%`;
  return `<div class="photo" role="img" aria-label="${q.body}" style="background-image:url('assets/${filename}');background-position:${position}"></div>`;
}
