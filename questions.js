// 選択肢の正解番号は左から0, 1, 2, 3。問題IDは進捗保存にも使用する。
const parts = ['','写真描写問題','応答問題','会話問題','説明文問題','短文穴埋め問題','長文穴埋め問題','読解問題','英単語クイズ'];
const bank = {};
function add(part, rows) {
 rows.forEach(([body, prompt, choices, answer, note], i) => {
   const id = part + '-' + i;
   bank[id] = { id, part, body, prompt, options:choices.split('|'), answer, note };
 });
}
add(1, [
 ['女性とホワイトボード','She is sitting at a desk.|She is drawing a diagram on a board.|She is opening a cabinet.|She is handing a pen to a colleague.',1,'女性はボードに図を描いています。draw a diagram は「図を描く」。'],
 ['屋外の自転車','Some bicycles are parked in a row.|A cyclist is crossing the street.|The bicycles are being repaired.|A man is inflating a tire.',0,'自転車が一列に停められています。in a row は「一列に」。修理中の人はいません。'],
 ['厨房の調理人','He is washing some plates.|He is hanging up a pan.|He is pouring milk into a bowl.|He is slicing vegetables.',3,'調理人が野菜を薄く切っています。slice は「薄く切る」。'],
 ['会議室','People are taking their seats.|A screen is being installed.|Chairs surround a long table.|The windows are covered by curtains.',2,'椅子が長いテーブルを囲んでいます。surround は「囲む」。'],
 ['倉庫で働く男性','He is operating a forklift.|He is holding a cardboard box.|He is reaching for a shelf.|He is writing on a label.',1,'男性は段ボール箱を抱えています。cardboard は「厚紙、段ボール」。'],
 ['空港の窓からの眺め','A plane is taking off.|Travelers are sitting by the window.|A plane is parked near the terminal.|People are walking down some steps.',2,'飛行機がターミナルの近くに停まっています。take off は「離陸する」。'],
 ['花と女性','A woman is watering some flowers.|A woman is picking fruit.|A woman is moving a pot.|A woman is sweeping a path.',0,'女性が花に水をやっています。water は動詞で「水をやる」という意味です。'],
 ['水辺の風景','Some boats are tied to a dock.|People are resting under a tree.|A fence is being painted.|Several benches are facing the water.',3,'複数のベンチが水の方を向いています。face は動詞で「〜の方を向く」。'],
 ['通路を歩く男性','He is putting on a tie.|He is pulling a suitcase.|He is buying a ticket.|He is lifting a bag onto a shelf.',1,'男性はスーツケースを引いて歩いています。pull は「引く」、lift は「持ち上げる」。']
].map(([alt, lines, answer, note], index)=>[alt,index,lines,answer,note]));
add(2, [
 ['When will the new printer arrive?','It was easy to install.|Probably on Thursday.|Near the reception desk.',1,'「新しいプリンターはいつ届きますか」。When に対して「おそらく木曜日です」と時期を答えます。'],
 ['Who is in charge of the sales report?','There is no extra charge.|It went up by ten percent.|I believe Julia is.',2,'「営業報告書の担当は誰ですか」。in charge of は「〜を担当して」。charge を料金と取り違えないようにしましょう。'],
 ['Would you mind closing the window?','Of course not.|A window seat, please.|At six this evening.',0,'「窓を閉めていただけますか」。Of course not. は「もちろん構いません」と依頼を引き受ける返答です。'],
 ['Where can I pick up my visitor pass?','For about an hour.|At the security desk.|Yes, I visited last year.',1,'「入館証はどこで受け取れますか」。受付場所を示す at the security desk が適切です。'],
 ['Why was the workshop canceled?','In the main hall.|I can work tomorrow.|The instructor was ill.',2,'「なぜ講習会は中止になったのですか」。講師が病気だったという理由を答えます。'],
 ['Have you sent the revised contract yet?','I am still waiting for approval.|It is a construction site.|Every other Monday.',0,'「修正した契約書はもう送りましたか」。まだ承認を待っているという間接的な否定です。'],
 ['How often does the shuttle run?','It takes half an hour.|Every twenty minutes.|To the airport.',1,'「シャトルバスの運行間隔は？」。How often は頻度、How long は所要時間を尋ねます。'],
 ['Should we meet online or at the office?','It is on the third floor.|I met him last week.|A video call would be easier.',2,'「オンラインとオフィスのどちらで会いますか」。ビデオ通話が楽だとオンラインを選んでいます。'],
 ['Is this seat taken?','No, go ahead.|I took the train.|It starts at eight.',0,'「この席は空いていますか」。No は誰も使っていないという意味で、どうぞと勧めています。'],
 ['How much did the repairs cost?','Just under two hundred dollars.|For two days.|I fixed it myself.',0,'「修理代はいくらでしたか」。just under は「〜を少し下回る」。'],
 ['Could you help me move these files?','At the movie theater.|Sure, let me get a cart.|Yes, I filed the report.',1,'「この書類を運ぶのを手伝ってくれますか」。台車を取りに行くと応じています。'],
 ['We are running low on envelopes, aren’t we?','He runs every morning.|The lower floor.|I ordered some yesterday.',2,'「封筒が残り少ないですよね」。run low on は「〜が少なくなる」。すでに注文したと返しています。']
].map(([line,choices,answer,note])=>[line,'',choices,answer,note]));
add(3, [
 ['Are we still meeting in room six at ten?\nThat room is being painted. I booked the library instead.\nGreat. I will meet you there at ten.','Where will the speakers meet?','In room six|At a paint store|In the library|At a café',2,'会議室は塗装中なので図書室を予約したと答えています。instead は「代わりに」。'],
 ['My laptop keeps shutting down. Is there a technician here?\nShe is on a lunch break. Could you come back at one?\nSure. I will get something to eat in the meantime.','What problem does the first speaker mention?','A computer turns off unexpectedly.|A lunch order is missing.|A screen is cracked.|A meeting has been canceled.',0,'keeps shutting down は何度も電源が落ちてしまうことを表します。'],
 ['Did the invitations go out this morning?\nNot yet. We need the final guest list from the director.\nI will call him right now.','What will the first speaker do next?','Send invitations|Make a phone call|Book a venue|Hire a director',1,'招待状を送るために名簿が必要です。最後の I will call him right now. が次の行動です。'],
 ['I booked a single room for two nights under Lee.\nWelcome, Mr. Lee. Could I see some identification?\nHere is my passport.','Where is the conversation most likely taking place?','At a bank|At a travel agency|At a library|At a hotel',3,'single room、two nights、passport からホテルのチェックインだと分かります。'],
 ['These posters look great, but the address is wrong.\nSorry about that. We can print replacements this afternoon.\nThanks. Please deliver them by five.','What needs to be corrected?','The date|The address|The color|The price',1,'ポスターの住所が誤っています。replacements は「代わりの品」です。'],
 ['Can you drive me to the station?\nMy car is at the repair shop. Why don’t we share a taxi?\nGood idea. I will book one.','How will the speakers get to the station?','By bus|By bicycle|By taxi|On foot',2,'車は修理中なのでタクシーの相乗りを提案し、相手も同意しています。'],
 ['I would like to return this shirt. The sleeves are too short.\nDo you have your receipt?\nYes, it is in the bag.','Why is the customer returning the shirt?','It does not fit.|It is damaged.|It is the wrong color.|It was too expensive.',0,'袖が短すぎるため、サイズが合わないという言い換えが正解です。'],
 ['How was the marketing seminar?\nThe speaker was excellent. You can watch a recording on our website.\nThanks, I missed it because of a client visit.','Why did the first speaker miss the seminar?','A train was delayed.|The website was down.|The seminar was full.|There was a client visit.',3,'because of a client visit が理由です。録画はウェブサイトで見られます。'],
 ['The soup smells delicious. Does it contain milk?\nYes, but the tomato salad is dairy free.\nI will have the salad, then.','What does the customer order?','Some milk|A tomato salad|A bowl of soup|A sandwich',1,'乳製品不使用のサラダを選んでいます。注文の I will have は「〜をください」です。']
]);
add(5, [
 ['Please contact the front desk if you need any additional ____.','assist|assistance|assisted|helpful',1,'形容詞 additional の後には名詞 assistance（支援）が入ります。「さらにお手伝いが必要なら受付にご連絡ください」。'],
 ['All expense reports must ____ by Friday.','submit|submitting|be submitted|submission',2,'報告書は提出される側なので受動態です。助動詞 must の後は be + 過去分詞。'],
 ['The new software runs more ____ than the previous version.','efficiently|efficient|efficiency|efficiencies',0,'動詞 runs を修飾する副詞 efficiently（効率的に）が必要です。more と than で比較を表します。'],
 ['____ the heavy rain, the outdoor market remained open.','Although|Because|Even|Despite',3,'後ろが名詞句 the heavy rain なので前置詞 Despite（〜にもかかわらず）が入ります。Although の後には通常、主語と動詞が続きます。'],
 ['Ms. Tanaka has worked in the accounting department ____ 2019.','during|since|for|until',1,'現在完了で継続の起点を表すときは since。期間の長さには for を使います。'],
 ['Employees should keep ____ identification cards visible at all times.','them|theirs|their|they',2,'名詞 identification cards の前には所有格 their（彼らの）が入ります。'],
 ['The board decided ____ the proposal at its next meeting.','to review|review|reviewing|reviewed',0,'decide to do で「〜することを決める」。取締役会は次回の会議で提案を検討することにしました。'],
 ['The manager ____ approved the budget is on vacation.','whose|which|whom|who',3,'先行詞は人を表す manager で、関係節の主語が必要なので who を選びます。'],
 ['Please make a ____ before visiting the showroom.','reserve|reservation|reserved|reserves',1,'make a reservation は「予約する」。冠詞 a の後に単数名詞が入ります。'],
 ['Customers can choose ____ a refund or an exchange.','both|neither|either|whether',2,'either A or B で「AかBのどちらか」。ここでは返金と交換から選べます。'],
 ['The package will arrive ____ three business days.','within|while|between|along',0,'within + 期間で「〜以内に」。荷物は3営業日以内に届きます。'],
 ['This is the ____ conference room in the building.','large|largely|larger|largest',3,'the と比較の範囲 in the building があるので最上級 largest が適切です。'],
 ['The factory will resume production as soon as the parts ____.','arrives|arrive|will arrive|arriving',1,'未来のことでも時を表す副詞節では現在形を使います。主語 parts は複数形です。'],
 ['The director is responsible ____ training new employees.','at|to|for|by',2,'be responsible for で「〜に責任を持つ」。前置詞 for の後に動名詞 training が続きます。'],
 ['Due to high demand, the store has decided to ____ its opening hours.','extend|extension|extensive|extensively',0,'decide to の後は動詞の原形です。extend opening hours は「営業時間を延長する」。']
].map(([prompt,choices,answer,note])=>['',prompt,choices,answer,note]));
add(6, [
 ['Office Relocation\n\nOur team is moving to a larger office next month. The new building is close to the station. ____, it offers plenty of bicycle parking.','However|In addition|Instead|Otherwise',1,'駅に近いことに加え、駐輪場も充実しています。利点を追加する In addition が適切です。'],
 ['Dear Mr. Cruz,\n\nThank you for your order. We shipped your items this morning. You can ____ the shipment using the link below.','attend|reduce|track|borrow',2,'出荷後、リンクで荷物を追跡できます。track a shipment は「配送状況を追跡する」。'],
 ['To all employees,\n\nThe kitchen will be closed on Monday for cleaning. ____ Normal service will resume on Tuesday.','Please use the lounge on that day.|We sell cleaning products.|The kitchen opened last year.|Tuesday is a public holiday.',0,'月曜日にキッチンが使えないので、その日の代わりの場所としてラウンジを案内する文が自然です。'],
 ['Customer Notice\n\nWe recently updated our online store. Since then, several customers ____ problems logging in. Our team is working on a solution.','reporting|to report|reports|have reported',3,'Since then（それ以来）と現在までの報告を結び付ける現在完了を選びます。'],
 ['Dear Ms. Park,\n\nWe are pleased to offer you the position of sales assistant. Please confirm your ____ of this offer by June 5.','acceptable|acceptance|accept|acceptably',1,'所有格 your の後には名詞 acceptance（承諾）が入ります。採用の申し出を受けるかどうかの確認です。'],
 ['Event Update\n\nAll seats for the evening performance have been sold. ____, tickets for the afternoon show are still available.','Similarly|Therefore|However|For example',2,'夜は完売、午後は購入できるという対比なので「しかし」を意味する However が適切です。'],
 ['Dear guests,\n\nWe provide a free shuttle to the airport. It leaves the hotel ____ thirty minutes, starting at six in the morning.','every|all|few|much',0,'every + 数字 + 複数名詞で「〜ごとに」。シャトルは30分間隔で出発します。'],
 ['Volunteer Day\n\nJoin us at the park this Saturday. We will be planting trees, so please wear clothes that can get ____. Gloves will be provided.','expensive|formal|quiet|dirty',3,'植樹作業に合うのは汚れてもよい服です。get dirty は「汚れる」。'],
 ['Payment Reminder\n\nOur records show that invoice 82 is overdue. Please send payment by Friday. ____','We look forward to meeting the new team.|If you have already paid, please ignore this message.|The product comes in four colors.|Tickets are sold at the door.',1,'支払いの督促メールなので、すでに支払い済みの場合はこの連絡を無視してくださいという文が自然です。']
].map(([body,choices,answer,note])=>[body,'',choices,answer,note]));
add(7, [
 ['Staff Notice — June 8\n\nThe main parking lot will be closed for repairs from June 12 through June 14. Employees may park at the sports center free of charge by showing their staff ID.','What must employees show to park for free?','A driver’s license|A repair receipt|A staff ID|A parking ticket',2,'by showing their staff ID（社員証を提示することで）が無料駐車の条件です。'],
 ['From  Maya Chen\nTo  Luis Ortiz\nSubject  Presentation\n\nHi Luis, thank you for editing the slides. I added a chart on page five this morning. Could you print 20 copies of the updated file for our visitors?','What is Luis asked to do?','Print some documents|Create a chart|Greet visitors|Edit a video',0,'Could you print 20 copies が依頼です。グラフを追加したのは送信者のマヤです。'],
 ['River Café • Lunch Menu\n\nVegetable soup    $5\nChicken sandwich    $8\nGarden salad    $6\n\nAdd a drink to any lunch item for $2. On Fridays, drinks are free with a sandwich.','How much is a chicken sandwich with a drink on Friday?','$5|$6|$10|$8',3,'金曜日はサンドイッチに無料の飲み物が付くため、サンドイッチ代の8ドルだけです。'],
 ['Team chat\n\nKen   Can you cover the front desk from two to three? I have a dentist appointment.\nAnna   I have a call until two thirty. I can help after that.\nKen   Thanks! I will ask Ben about the first half hour.','When can Anna start helping?','At 2:00|At 2:30|At 3:00|At 3:30',1,'アンナの電話は2時半までです。その後から手伝えると述べています。'],
 ['Green Street Bookshop\n\nMeet author Alan Reed on May 8 at 6 PM. Admission is free, but space is limited. Reserve your seat by sending your name to events@example.com. Books will be sold after the talk.','How can readers reserve a seat?','By buying a book|By visiting the shop|By sending an email|By calling the author',2,'名前を指定アドレスに送ると席を予約できます。入場は無料ですが席数に限りがあります。'],
 ['Delivery Policy\n\nStandard shipping takes five business days. Orders over $50 qualify for free standard shipping. Express delivery costs $12 regardless of the order amount.','What is true about express delivery?','Its price is fixed.|It is always free.|It takes five days.|It is only for large orders.',0,'regardless of は「〜に関係なく」。注文金額を問わず速達料金は12ドルで固定です。'],
 ['West End Library\n\nMonday–Friday    9 AM–8 PM\nSaturday    10 AM–5 PM\nSunday    Closed\n\nBooks may be returned at any time using the box outside the front entrance.','What can visitors do on Sunday?','Attend a lecture|Use the computers|Borrow a book|Return a book',3,'日曜日は休館ですが、入口の外の返却ボックスはいつでも利用できます。'],
 ['From  Omar\nThe projector we ordered will arrive at noon on Thursday. Can we test it together then?\n\nFrom  Emi\nI am out all day Thursday. How about Friday at nine?\n\nFrom  Omar\nThat works. See you in the conference room.','When will the colleagues test the projector?','Thursday morning|Friday morning|Thursday afternoon|Friday afternoon',1,'木曜正午は配達予定です。金曜朝9時という提案に That works.（それで大丈夫です）と同意しています。'],
 ['Customer Review • Harbor Hotel\n\nThe room was quiet, the breakfast was excellent, and the staff were friendly. My only complaint was the slow internet connection. I had to go to a nearby café to join a video meeting.','What disappointed the reviewer?','The room size|The breakfast|The internet speed|The staff',2,'My only complaint was（唯一の不満は）に続く slow internet connection が答えです。']
]);

const words = [
 ['invoice','請求書','Please send the invoice by mail.'],['deadline','締め切り','The deadline is Friday.'],['receipt','領収書','Keep your receipt for a refund.'],['budget','予算','We stayed within our budget.'],
 ['postpone','延期する','We may postpone the meeting.'],['confirm','確認する','Please confirm your attendance.'],['approve','承認する','The director will approve the plan.'],['submit','提出する','Submit your application online.'],
 ['available','利用できる','Wi-Fi is available in the lobby.'],['mandatory','必須の','Training is mandatory for all staff.'],['annual','年に一度の','Our annual festival is in May.'],['temporary','一時的な','This is a temporary solution.'],
 ['applicant','応募者','Each applicant needs a résumé.'],['colleague','同僚','I had lunch with a colleague.'],['supplier','供給業者','We found a local supplier.'],['passenger','乗客','Each passenger may bring one bag.'],
 ['shipment','発送品','The shipment arrived on time.'],['maintenance','保守・点検','The elevator needs maintenance.'],['venue','会場','We chose a larger venue.'],['branch','支店','Our Osaka branch opens today.'],
 ['purchase','購入する','You can purchase tickets online.'],['attend','出席する','Can you attend the seminar?'],['negotiate','交渉する','We need to negotiate the price.'],['renew','更新する','Please renew your membership.'],
 ['promptly','速やかに','Please reply promptly.'],['approximately','およそ','The trip takes approximately an hour.'],['recently','最近','We recently moved downtown.'],['frequently','頻繁に','The schedule changes frequently.'],
 ['reliable','信頼できる','We need a reliable partner.'],['eligible','資格がある','You are eligible for a discount.'],['complimentary','無料の','Enjoy a complimentary breakfast.'],['convenient','便利な','The location is convenient.']
];
add(8, words.map(([word,meaning,example],i)=>{
 const options = words.slice(i-i%4,i-i%4+4).map(w=>w[1]);
 const answer=(i*3+Math.floor(i/4)+1)%4;
 options.splice(i%4,1);
 options.splice(answer,0,meaning);
 return [example,word,options.join('|'),answer,word+' は「'+meaning+'」という意味です。'];
}));
add(4, [
 ['Attention, passengers. The express train to Boston will now leave from track eight instead of track three. The departure time remains unchanged.','What has changed?','The destination|The departure time|The fare|The departure track',3,'列車の出発番線が3番線から8番線に変わりました。時刻は unchanged（変更なし）です。'],
 ['Thank you for calling Hill Dental Clinic. Our office is closed for the holiday. We will reopen on Tuesday at nine. To change an appointment, please visit our website.','How can callers change an appointment?','Online|By mail|In person today|By leaving a message',0,'予約の変更はウェブサイトで行うよう案内しています。appointment は診療などの予約です。'],
 ['Welcome to the city museum. Before we begin our tour, please leave large bags in the lockers beside the entrance. Photography is allowed without a flash.','What are visitors asked to do first?','Buy tickets|Turn off their phones|Store large bags|Take a photograph',2,'見学の前に大きな荷物を入口横のロッカーに預けるよう求めています。'],
 ['Good morning, everyone. Our sales increased by fifteen percent in June. To thank you for your hard work, management has arranged a staff lunch for Friday.','Why is a lunch being arranged?','To welcome a manager|To reward employees|To meet a supplier|To introduce a product',1,'To thank you for your hard work（皆さんの努力に感謝するため）が目的です。'],
 ['This is a reminder that the west elevator will be out of service tomorrow for inspection. Please use the east elevator or the stairs.','Why will the west elevator be unavailable?','An inspection is planned.|The building is closing.|An event is taking place.|New stairs are being built.',0,'for inspection は「点検のため」。out of service は「使用停止中」です。'],
 ['Looking for fresh bread? Stop by Pine Bakery before ten on weekdays and get a free coffee with any sandwich. We are across from the station.','What is offered at no charge?','A sandwich|A train ticket|A loaf of bread|A cup of coffee',3,'平日10時前にサンドイッチを買うとコーヒーが無料です。at no charge は free と同じ意味です。'],
 ['Hi, Alex. This is Sara from the design team. The client approved the logo. Please send the final files to the printer before noon.','What is Alex asked to do?','Meet a client|Design a new logo|Forward some files|Repair a printer',2,'最終ファイルを正午までに印刷業者に送る依頼です。forward はここでは「転送する」。'],
 ['Heavy rain is expected this afternoon. As a result, the outdoor concert has been moved to the community center. Tickets will still be valid.','What prompted the change?','Poor ticket sales|A weather forecast|A scheduling error|A power failure',1,'午後の大雨の予報が変更の理由です。as a result は「その結果」。'],
 ['Welcome aboard. The flight to Seoul will take about two hours. For safety, please place all small bags under the seat in front of you.','Where should small bags be placed?','Under the seat ahead|At the gate|In the aisle|On an empty seat',0,'under the seat in front of you は「前の座席の下に」。aisle は「通路」。']
]);
