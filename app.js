const $ = selector => document.querySelector(selector);
const main = $('#main'), settings = $('#settings');
const key = 'toeicMate.v1';
const all = Object.keys(bank);
const byPart = p => all.filter(id=>bank[id].part===p);
const letters = 'ABCD';
const pages = {home:'ホーム',book:'単語帳',review:'復習',chart:'学習記録'};
const pct = (a,b) => b ? Math.round(100*a/b) : 0;
function dateKey(offset=0) {
 const d = new Date();
 d.setDate(d.getDate()+offset);
 return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');
}
const today = () => dateKey();
const state = {goal:10, speed:1, days:{}, results:{}, saved:[], sessions:{}};
try { Object.assign(state,JSON.parse(localStorage.getItem(key))); }
catch { $('#warning').hidden=false; }
function persist() {
 try { localStorage.setItem(key,JSON.stringify(state)); }
 catch { $('#warning').hidden=false; }
}
let screen='home', filter=0, reviewTab=0, active=null, sessionKey='', query='', audioToken=0, finished=false;
const wrong = () => all.filter(id=>state.results[id]?.last===false);
const saved = id => state.saved.includes(id);
function streak() {
 let offset=state.days[today()] ? 0 : 1, n=0;
 while(state.days[dateKey(-offset-n)]) n++;
 return n;
}
function header() {
 $('#header').innerHTML = `<div class="wrap top">
 <button class="logo" data-page="home" aria-label="TOEIC Mate ホーム"><img src="assets/mark.svg" alt="">TOEIC<span>Mate</span></button>
 <nav aria-label="メインメニュー">${Object.entries(pages).map(([k,v])=>`<button data-page="${k}" ${screen===k?'aria-current="page"':''}>${icon(k,21)}${v}</button>`).join('')}</nav>
 <div class="tools"><span class="streak">${flame}<strong>${streak()}</strong>日連続</span><button class="square" data-do="settings" aria-label="設定" title="設定">${icon('settings',23)}</button></div></div>`;
}
function show(content,top=true) {
 main.innerHTML=content;
 if(top) { window.scrollTo(0,0); main.focus({preventScroll:true}); }
}
function go(page) {
 stopAudio();
 screen=page;
 query='';
 header();
 ({home,book,review,chart})[page]();
}
function weekly() {
 const monday=(new Date().getDay()+6)%7;
 return '<div class="week">'+[...'月火水木金土日'].map((day,i)=>{
  const n=state.days[dateKey(i-monday)]?.total||0;
  return `<div class="${n?'studied ':''}${i===monday?'today':''}" title="${day}曜日・${n}問"><span>${day}</span><b>${n?icon('check',16):i===monday?'<i></i>':''}</b></div>`;
 }).join('')+'</div>';
}
const bar = percent => `<div class="track"><i style="width:${Math.min(percent,100)}%"></i></div>`;
function home() {
 const n=state.days[today()]?.total||0, rate=pct(n,state.goal);
 const daily=state.sessions.daily;
 const pos=daily?.date===today()? daily.answers.length : 0;
 const done=state.days[today()]?.daily;
 show(`<div class="hero-row">
  <section class="hero">
   <div class="eyebrow">${icon('sun',20)} DAILY LESSON</div>
   <h1>今日のレッスン</h1>
   <div class="meta">${icon('stack',18)} ${pos?pos+' / 10問':'全10問'} <span></span> ${icon('clock',18)} 約5分</div>
   <button class="primary white" data-start="daily">${pos?'続きから始める':done?'もう一度挑戦する':'レッスンを始める'}${icon('arrow',21)}</button>
  </section>
  <section class="panel goal">
   <div class="row"><h2>${icon('target',23)}今日の目標</h2><button class="square" data-do="settings" aria-label="目標を編集" title="目標を編集">${icon('edit',18)}</button></div>
   <div class="row amount"><div><strong>${n}</strong> / ${state.goal} 問</div><b>${n>=state.goal?'達成！':rate+'%'}</b></div>
   ${bar(rate)}
   ${weekly()}
  </section>
 </div>
 <button class="panel challenge" data-start="challenge">
  <span class="challenge-icon">${icon('target',28)}</span>
  <span><strong>800点チャレンジ</strong><small>間接応答・文法・複数文書などの応用10問</small></span>
  <b>${state.sessions.challenge?'続きから':'挑戦する'}${icon('arrow',19)}</b>
 </button>
 <section class="practice"><div class="row section-head"><h2>パート別トレーニング <small>全${all.length.toLocaleString('ja-JP')}問</small></h2>
 <div class="seg" aria-label="問題の絞り込み">${['すべて','Listening','Reading'].map((item,i)=>`<button data-filter="${i}" aria-pressed="${filter===i}">${item}</button>`).join('')}</div></div>
 <div class="cards">${cards()}</div></section>`);
}
function cards() {
 return parts.map((name,p)=>{
   if(!p || (filter===1 && p>4) || (filter===2 && (p<5 || p>7)))return '';
   const ids=byPart(p), count=ids.filter(id=>state.results[id]).length;
   const progress=state.sessions[p]?.answers.length;
   return `<button class="panel card tone${p}" data-start="${p}">
     <span class="card-top">${art(p)}<span class="part-name">${p===8?'Vocabulary':'Part '+p}</span>${icon('right',18)}</span>
     <strong>${name}</strong>
     <span class="card-bottom">${bar(pct(count,ids.length))}<small>${count} / ${ids.length}問</small></span>
     ${progress?'<span class="in-progress">再開</span>':''}
   </button>`;
 }).join('');
}
function saveButton(id) {
 return `<button class="square bookmark" data-save="${id}" aria-pressed="${saved(id)}" aria-label="復習に保存" title="復習に保存">${icon('save',21,saved(id))}</button>`;
}
function book() {
 show(`<div class="row sub-head"><h1>単語帳</h1><button class="primary" data-start="8">単語クイズ${icon('arrow',18)}</button></div>
 <label class="search">${icon('search')}<input type="search" placeholder="英単語・日本語で検索" aria-label="単語検索" id="query"></label>
 <div class="panel list" id="words">${wordList()}</div>`);
}
function wordList() {
 return words.map(([en,ja,example],i)=> {
  if(![en,ja,example].some(s=>s.toLowerCase().includes(query)))return '';
  return `<div class="entry"><button data-speak="8-${i}" class="square blue" aria-label="${en} を再生">${icon('sound')}</button>
   <div class="text"><strong>${en}</strong> ${ja}<p>${example}</p></div>${saveButton('8-'+i)}</div>`;
 }).join('') || '<div class="empty">一致する単語がありません</div>';
}
function review() {
 const misses=wrong(), list=reviewTab?state.saved:misses;
 show(`<div class="row sub-head"><h1>復習</h1>${list.length?`<button class="primary" data-start="review">まとめて解く${icon('arrow',18)}</button>`:''}</div>
 <div class="seg review-tabs">${['間違えた問題','保存した問題'].map((t,i)=>`<button data-tab="${i}" aria-pressed="${reviewTab===i}">${t}（${i?state.saved.length:misses.length}）</button>`).join('')}</div>
 <div class="panel list">${list.map(id=>{
  const q=bank[id];
  const label=q.part===1?q.body:q.part===2?'音声問題 '+(byPart(2).indexOf(id)+1):q.prompt||q.body;
  return `<div class="entry">${art(q.part)}<button class="text" data-one="${id}"><b>${parts[q.part]}</b><p>${label}</p></button>${saveButton(id)}<button class="square" data-one="${id}" aria-label="解き直す">${icon('right')}</button></div>`;
 }).join('')||`<div class="empty">${icon(reviewTab?'save':'review',38)}<h2>${reviewTab?'保存した':'間違えた'}問題はありません</h2><p>${reviewTab?'問題や単語のしおりを押すと、ここに保存されます。':'間違えた問題はここに集まり、解き直して正解すると一覧から外れます。'}</p><button class="primary" data-page="home">ホームへ戻る</button></div>`}</div>`);
}
function chart() {
 const days=Object.values(state.days);
 const total=days.reduce((s,d)=>s+d.total,0);
 const correct=days.reduce((s,d)=>s+d.correct,0);
 const week=Array.from({length:7},(_,i)=>dateKey(i-6));
 const peak=Math.max(state.goal,...week.map(k=>state.days[k]?.total||0));
 show(`<div class="row sub-head"><h1>学習記録</h1>${state.recent?'<button class="primary" data-do="recent">直前の解答を見る</button>':''}</div>
 <div class="stats">${[['累計解答数',total,'問'],['正答率',total?pct(correct,total):'–','%'],['学習日数',days.length,'日']].map(([label,n,unit])=>`<div class="panel">${label}<div><strong>${n}</strong> ${unit}</div></div>`).join('')}</div>
 <section class="panel report"><h2>直近7日間の解答数</h2>
 <div class="graph">${week.map(k=>{
 const n=state.days[k]?.total||0;
 return `<div>${n}<i style="height:${Math.max(2,n/peak*130)}px"></i>${k.split('-').slice(1).join('/')}</div>`;
 }).join('')}</div></section>
 <section class="panel report"><h2>パート別の正答率</h2>
 ${parts.map((name,p)=>{
 if(!p)return '';
 const scores=byPart(p).map(id=>state.results[id]).filter(Boolean);
 const n=scores.reduce((s,r)=>s+r.total,0);
 const c=scores.reduce((s,r)=>s+r.correct,0);
 return `<div class="score"><span>${p===8?'':'Part '+p+'　'}${name}</span>${bar(pct(c,n))}<b>${n?pct(c,n)+'%':'–'}</b><small>${c} / ${n}問</small></div>`;
 }).join('')}</section>`);
}
// 同じ音声、文書、語彙グループからは1セットにつき1問を選ぶ。
function takeSet(pool,limit,used=new Set()) {
 const ids=[];
 for(const id of pool){
  const source=bank[id].source||id;
  if(used.has(source))continue;
  used.add(source);
  ids.push(id);
  if(ids.length===limit)break;
 }
 return ids;
}
function practiceSet(k) {
 const priority=id=>{
  const r=state.results[id];
  return r ? r.total*2+Number(r.last) : 0;
 };
 // 同じ解答回数なら直近の誤答を優先し、それ以外は順番に偏りが出ないよう混ぜる。
 const order=ids=>ids.map(id=>({id,rank:priority(id)+Math.random()}))
   .sort((a,b)=>a.rank-b.rank).map(item=>item.id);
 if(k!=='challenge')return takeSet(order(byPart(+k)),10);
 const used=new Set();
 const plan=[[2,2],[3,2],[4,1],[5,1,'文法'],[5,1,'語法'],[6,1],[7,2]];
 return plan.flatMap(([part,n,skill])=>{
  const pool=byPart(part).filter(id=>bank[id].advanced&&(!skill||bank[id].skill===skill));
  return takeSet(order(pool),n,used);
 });
}
// 同じ日は同じ10問を出し、同一素材に対する別の設問は日を分ける。
function dailySet() {
 const d=new Date();
 const serial=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
 const used=new Set();
 return [5,2,1,3,6,4,5,7,2,7].map(p=>{
   const pool=byPart(p);
   const stride=[0,1,2,5,5,11,5,5][p];
   const start=(serial*stride)%pool.length;
   return takeSet(pool.slice(start).concat(pool.slice(0,start)),1,used)[0];
 });
}
function launch(k,one) {
 const reviewMode=k==='review';
 finished=false;
 sessionKey=reviewMode?'':k;
 const ids=one?[one]:reviewMode?[...(reviewTab?state.saved:wrong())]:k==='daily'?dailySet():practiceSet(k);
 const previous=state.sessions[k];
 const title=reviewMode?'復習':k==='daily'?'今日のレッスン':k==='challenge'?'800点チャレンジ':parts[+k];
 active=previous && (k!=='daily'||previous.date===today())?previous:{date:today(),ids,title,index:0,answers:[]};
 if(sessionKey)state.sessions[k]=active;
 screen='quiz';
 persist();
 header();
 question();
}
function scriptLines(q) {
 const lines=q.options.map((s,i)=>letters[i]+'. '+s);
 if(q.part===1)return lines;
 if(q.part===2)return [q.body,...lines];
 if(q.part<=4)return [...q.body.split('\n'),q.prompt];
 return [q.prompt];
}
function stopAudio() {
 audioToken++;
 window.speechSynthesis?.cancel();
 const btn=$('#play');
 if(btn)btn.innerHTML=icon('play',17,true)+'音声を再生';
}
function speak(id) {
 const btn=$('#play');
 const playing=btn?.textContent==='停止';
 stopAudio();
 if(playing)return;
 const synth=window.speechSynthesis, token=audioToken;
 const lines=scriptLines(bank[id]);
 const fail=()=>{
   if(token!==audioToken)return;
   stopAudio();
   if(btn){
    $('#speech-error').hidden=false;
   } else {
    const el=$('[data-speak="'+id+'"]');
    if(el)el.innerHTML='再生不可';
   }
 };
 if(!synth||!window.SpeechSynthesisUtterance)return fail();
 if(btn)btn.innerHTML=icon('stop',17,true)+'停止';
 const voices=synth.getVoices().filter(v=>v.lang.startsWith('en')).sort((a,b)=>Number(b.lang==='en-US')-Number(a.lang==='en-US'));
 function play(i) {
   if(token!==audioToken)return;
   if(i===lines.length)return stopAudio();
   const u=new SpeechSynthesisUtterance(lines[i].replace(/^([ABCD])\. /,'($1) ... '));
   const voice=voices[bank[id].part===3&&i<lines.length-1&&i%2===1&&voices.length>1?1:0];
   u.lang=voice?.lang||'en-US';
   if(voice)u.voice=voice;
   u.rate=state.speed;
   u.onend=()=>setTimeout(()=>play(i+1),250);
   u.onerror=fail;
   synth.speak(u);
 }
 play(0);
}
function promptContent(q,answered) {
 if(q.part<5) {
  const photo=q.part===1?`<div class="photo" role="img" aria-label="${q.body}" style="background-position:${q.prompt%3*50}% ${Math.floor(q.prompt/3)*50}%"></div>`:'';
  return `<p class="instruction">${['','写真を最もよく表す英文を選んでください。','質問や発言に対して最も適切な応答を選んでください。','会話を聞いて、質問に答えてください。','説明を聞いて、質問に答えてください。'][q.part]}</p>
   ${photo}<div class="audio"><button class="primary" id="play" data-speak="${q.id}">${icon('play',17,true)}音声を再生</button>${speedSelect()}</div>
   <p id="speech-error" hidden>音声を再生できません。端末の英語音声を確認して再度お試しください。</p>
   ${answered?'':'<p class="audio-hint">英文スクリプトは解答後に表示されます</p>'}
   ${q.part>=3?'<h2 lang="en">'+q.prompt+'</h2>':''}`;
 }
 if(q.part===8)return `<p class="instruction">英単語の意味を選んでください。</p><div class="vocab">${q.prompt}<button class="square blue" data-speak="${q.id}" aria-label="発音を聞く">${icon('sound',23)}</button></div><p class="example" lang="en">${q.body}</p>`;
 return `<p class="instruction">${q.part===7?'文書を読んで、質問に答えてください。':'空欄に入る最も適切な語句または文を選んでください。'}</p>
 ${q.body?'<div lang="en" class="passage">'+q.body+'</div>':''}${q.prompt?'<h2 lang="en">'+q.prompt+'</h2>':''}`;
}
function speedSelect() {
 return `<select aria-label="読み上げ速度" data-speed>${[0.7,0.85,1,1.2,1.5].map(s=>`<option value="${s}" ${state.speed===s?'selected':''}>${s}倍</option>`).join('')}</select>`;
}
function question(afterPick=false) {
 stopAudio();
 const {ids,index,answers,title}=active;
 const id=ids[index],q=bank[id],pick=answers[index],answered=pick!==undefined,correct=pick===q.answer;
 const last=index===ids.length-1;
 show(`<div class="study"><div class="row quiz-head">
 ${finished?`<button data-do="results">${icon('back')}結果に戻る</button>`:
 `<button data-page="${sessionKey?'home':'review'}">${icon('back')} ${sessionKey?'中断する':'復習に戻る'}</button>`}
 <b>${title}</b><span>${index+1} / ${ids.length}</span></div>${bar(pct(answers.length,ids.length))}
 <article class="panel question">
 <div class="row"><b class="blue">${q.part===8?'Vocabulary':'Part '+q.part+'　'+parts[q.part]}</b>${saveButton(id)}</div>
 ${q.skill?`<span class="skill">${q.skill}</span>`:''}
 ${promptContent(q,answered)}
 <div class="choices ${q.part<=2?'compact':''}">${q.options.map((option,i)=>
 `<button data-pick="${i}" ${answered?'disabled':''} class="${answered?(i===q.answer?'correct':i===pick?'incorrect':''):''}"><b>${letters[i]}</b>${q.part<=2?'':'<span>'+option+'</span>'}${answered && (i===pick||i===q.answer)?icon(i===q.answer?'check':'close'):''}</button>`
 ).join('')}</div>
 ${answered?`<div id="feedback" tabindex="-1" class="feedback ${correct?'yes':''}" role="status"><h2>${correct?'正解！':'不正解'}　正解は ${letters[q.answer]}</h2>
 <strong>${q.options[q.answer]}</strong><p>${q.note}</p>
 ${q.part<5?`<details open><summary>英文スクリプト</summary><div lang="en" class="passage">${scriptLines(q).join('\n')}</div></details>`:''}</div>`:''}
 <div class="question-actions">
 ${index>0?`<button class="previous" data-do="previous">${icon('back',18)}前の問題</button>`:''}
 ${answered?`<button class="primary next" data-do="next">${last?'結果を見る':'次の問題へ'}${icon('arrow')}</button>`:''}
 </div></article></div>`,!afterPick);
 if(afterPick){
  $('#feedback').focus({preventScroll:true});
  if($('#feedback').offsetHeight>innerHeight-210)$('#feedback').scrollIntoView({block:'start'});
  else $('.next').scrollIntoView({block:'nearest'});
 }
}
function answer(pick) {
 const {ids,index,answers}=active;
 if(answers[index]!==undefined)return;
 const id=ids[index],correct=pick===bank[id].answer;
 answers.push(pick);
 const result=state.results[id]??={total:0,correct:0};
 const day=state.days[today()]??={total:0,correct:0};
 for(const item of [day,result]){item.total++; if(correct)item.correct++;}
 result.last=correct;
 if(sessionKey==='daily'&&answers.length===ids.length) day.daily=true;
 persist();
 header();
 question(true);
}
function moveTo(index) {
 if(index<0 || index>active.answers.length || index>=active.ids.length)return;
 active.index=index;
 if(!finished)persist();
 question();
}
function challengeSummary(ids,missed) {
 const tips = {
  2:'質問の意図に注目し、直接答えない応答がどんな事情を伝えているか確認しましょう。',
  3:'話者ごとに困っていることと、最後に合意した次の行動を整理しましょう。',
  4:'冒頭から話の目的をつかみ、聞き手への依頼や条件をメモしましょう。',
  5:'空欄の前後で必要な品詞を絞り、動詞と名詞の組み合わせまで確認しましょう。',
  6:'空欄の前後を読み、指示語が何を指すか、文がどんな関係で続くかを確認しましょう。',
  7:'文書ごとに日付や条件を拾い、例外が適用されるか照らし合わせましょう。'
 };
 const misses=p=>missed.filter(id=>bank[id].part===p).length;
 const targets=[2,3,4,5,6,7].filter(misses).sort((a,b)=>misses(b)-misses(a));
 const p=targets[0];
 const scores=['Listening','Reading'].map((label,i)=>{
  const set=ids.filter(id=>Number(bank[id].part>4)===i);
  return `<span>${label} <b>${set.filter(id=>!missed.includes(id)).length} / ${set.length}</b></span>`;
 }).join('');
 return `<div class="breakdown">${scores}</div>
 ${p?`<div class="study-tip"><b>次の練習におすすめ</b><p>${tips[p]}</p>
 <button class="blue" data-start="${p}">Part ${p}　${parts[p]}を練習 ${icon('arrow',16)}</button></div>`:''}`;
}
function results() {
 stopAudio();
 const {title,answers,ids}=active;
 if(answers.length!==ids.length)return;
 const missed=ids.filter((id,i)=>bank[id].answer!==answers[i]);
 if(!finished){
  delete state.sessions[sessionKey];
  state.recent={...active,mode:sessionKey};
  persist();
 }
 finished=true;
 show(`<section class="panel study result">
 ${art(missed.length?5:7)}<h1>${title}の結果</h1>
 <div class="amount"><strong>${ids.length-missed.length}</strong> / ${ids.length} 問正解</div>
 <p>${missed.length?'間違えた問題は「復習」から解き直せます。':'全問正解です！お疲れさまでした。'}</p>
 ${sessionKey==='challenge'?challengeSummary(ids,missed):''}
 <div class="answer-map"><h2>解答を見直す</h2>
 <div>${ids.map((id,i)=>{
  const ok=bank[id].answer===answers[i];
  return `<button data-jump="${i}" class="${ok?'ok':'miss'}" aria-label="第${i+1}問 ${ok?'正解':'不正解'}">${i+1}${icon(ok?'check':'close',16)}</button>`;
 }).join('')}</div></div>
 ${missed.length?'<button class="primary" data-do="retry">間違えた問題を解き直す</button>':''}
 ${sessionKey && sessionKey!=='daily'?`<button class="link" data-start="${sessionKey}">次のセットに進む ${icon('arrow',16)}</button>`:''}
 <button class="link" data-page="home">ホームに戻る</button></section>`);
}
function openSettings() {
 stopAudio();
 settings.innerHTML=`<form id="preferences">
 <div class="row"><h2 id="settings-title">学習設定</h2><button type="button" class="square" data-do="close" aria-label="閉じる">${icon('close')}</button></div>
 <label>1日の目標問題数 <input name="goal" type="number" value="${state.goal}" min="1" max="500" required></label>
 <label>読み上げ速度 ${speedSelect()}</label>
 <p>毎日のレッスンは全10問です。パート別の演習や復習も目標にカウントされます。</p>
 <button class="primary">保存する</button></form>`;
 settings.showModal();
}
settings.onsubmit=e=>{
 e.preventDefault();
 state.goal=Number(e.target.elements.goal.value);
 state.speed=Number($('#settings select').value);
 persist();
 settings.close();
 if(screen==='home')home();
 else if(screen==='chart')chart();
 else if($('#main select'))$('#main select').value=state.speed;
};
main.oninput=e=>{
 if(e.target.id==='query'){
  query=e.target.value.toLowerCase().trim();
  $('#words').innerHTML=wordList();
 }
};
main.onchange=e=>{
 if(e.target.matches('[data-speed]')){
  state.speed=Number(e.target.value);
  persist();
  stopAudio();
 }
};
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');
 if(!btn||btn.disabled)return;
 const d=btn.dataset;
 if(d.page)return go(d.page);
 if(d.filter){
  filter=Number(d.filter);
  for(const b of document.querySelectorAll('[data-filter]'))b.setAttribute('aria-pressed',b===btn);
  $('.cards').innerHTML=cards();
 }
 if(d.start)return launch(d.start);
 if(d.one)return launch('review',d.one);
 if(d.pick)return answer(+d.pick);
 if(d.speak)return speak(d.speak);
 if(d.save){
  if(saved(d.save))state.saved=state.saved.filter(id=>id!==d.save);
  else state.saved.push(d.save);
  persist();
  if(screen==='review'&&reviewTab)review();
  else btn.outerHTML=saveButton(d.save);
 }
 if(d.tab){reviewTab=+d.tab;review();}
 if(d.do==='settings')openSettings();
 if(d.do==='close')settings.close();
 if(d.do==='previous')moveTo(active.index-1);
 if(d.jump!==undefined)moveTo(+d.jump);
 if(d.do==='recent'){
  active={...state.recent};
  sessionKey=active.mode;
  finished=true;
  screen='quiz';
  header();
  results();
 }
 if(d.do==='results')results();
 if(d.do==='next'){
  if(active.index+1===active.ids.length)results();
  else moveTo(active.index+1);
 }
 if(d.do==='retry'){
  const missed=active.ids.filter((id,i)=>bank[id].answer!==active.answers[i]);
  active={ids:missed,index:0,answers:[],title:'復習'};
  finished=false;
  sessionKey='';
  question();
 }
});
window.addEventListener('pagehide',stopAudio);
go('home');
