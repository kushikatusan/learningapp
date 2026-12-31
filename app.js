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
let screen='home', filter=0, reviewTab=0, active=null, sessionKey='', query='', audioToken=0;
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
 <section class="practice"><div class="row section-head"><h2>パート別トレーニング</h2>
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
  const label=q.part===1?q.body:q.part===2?q.body:q.prompt||q.body;
  return `<div class="entry">${art(q.part)}<button class="text" data-one="${id}"><b>${parts[q.part]}</b><p>${label}</p></button>${saveButton(id)}<button class="square" data-one="${id}" aria-label="解き直す">${icon('right')}</button></div>`;
 }).join('')||`<div class="empty">${icon(reviewTab?'save':'review',38)}<h2>${reviewTab?'保存した':'間違えた'}問題はありません</h2><p>${reviewTab?'問題や単語のしおりを押すと、ここに保存されます。':'間違えた問題はここに集まり、解き直して正解すると一覧から外れます。'}</p><button class="primary" data-page="home">ホームへ戻る</button></div>`}</div>`);
}
function chart() {
 const days=Object.values(state.days);
 const total=days.reduce((s,d)=>s+d.total,0);
 const correct=days.reduce((s,d)=>s+d.correct,0);
 const week=Array.from({length:7},(_,i)=>dateKey(i-6));
 const peak=Math.max(state.goal,...week.map(k=>state.days[k]?.total||0));
 show(`<div class="sub-head"><h1>学習記録</h1></div>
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
// どの端末でも同じ日に同じ10問を出す。各パート内では日ごとに順番を進める。
function dailySet() {
 const d=new Date();
 const serial=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
 const count={};
 const sequence=[5,2,1,3,6,4,5,7,2,7];
 return sequence.map(p=>{
   const ids=byPart(p);
   const step=sequence.filter(item=>item===p).length;
   count[p]=(count[p]||0)+1;
   return ids[(serial*step+count[p]-1)%ids.length];
 });
}
function launch(k,one) {
 const reviewMode=k==='review';
 sessionKey=reviewMode?'':k;
 const ids=one?[one]:reviewMode?[...(reviewTab?state.saved:wrong())]:k==='daily'?dailySet():byPart(+k);
 const previous=state.sessions[k];
 const title=reviewMode?'復習':k==='daily'?'今日のレッスン':parts[+k];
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
    $('details').open=true;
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
   const voice=voices[bank[id].part===3&&i===1&&voices.length>1?1:0];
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
   <p id="speech-error" hidden>英語音声を再生できません。下の英文をご利用ください。</p>
   <details ${answered?'open':''}><summary>英文スクリプト</summary><div lang="en" class="passage">${scriptLines(q).join('\n')}</div></details>
   ${q.part>=3?'<h2 lang="en">'+q.prompt+'</h2>':''}`;
 }
 if(q.part===8)return `<p class="instruction">英単語の意味を選んでください。</p><div class="vocab">${q.prompt}<button class="square blue" data-speak="${q.id}" aria-label="発音を聞く">${icon('sound',23)}</button></div><p class="example" lang="en">${q.body}</p>`;
 return `<p class="instruction">${q.part===7?'文書を読んで、質問に答えてください。':'空欄に入る最も適切な語句または文を選んでください。'}</p>
 ${q.body?'<div lang="en" class="passage">'+q.body+'</div>':''}${q.prompt?'<h2 lang="en">'+q.prompt+'</h2>':''}`;
}
function speedSelect() {
 return `<select aria-label="読み上げ速度" data-speed>${[0.7,0.85,1,1.2,1.5].map(s=>`<option value="${s}" ${state.speed===s?'selected':''}>${s}倍</option>`).join('')}</select>`;
}
function question() {
 stopAudio();
 const {ids,index,answers,title}=active;
 const id=ids[index],q=bank[id],pick=answers[index],answered=pick!==undefined,correct=pick===q.answer;
 const last=index===ids.length-1;
 show(`<div class="study"><div class="row quiz-head">
 <button data-page="${sessionKey?'home':'review'}">${icon('back')} ${sessionKey?'中断する':'復習に戻る'}</button>
 <b>${title}</b><span>${index+1} / ${ids.length}</span></div>${bar(pct(answers.length,ids.length))}
 <article class="panel question">
 <div class="row"><b class="blue">${q.part===8?'Vocabulary':'Part '+q.part+'　'+parts[q.part]}</b>${saveButton(id)}</div>
 ${promptContent(q,answered)}
 <div class="choices ${q.part<=2?'compact':''}">${q.options.map((option,i)=>
 `<button data-pick="${i}" ${answered?'disabled':''} class="${answered?(i===q.answer?'correct':i===pick?'incorrect':''):''}"><b>${letters[i]}</b>${q.part<=2?'':'<span>'+option+'</span>'}${answered && (i===pick||i===q.answer)?icon(i===q.answer?'check':'close'):''}</button>`
 ).join('')}</div>
 ${answered?`<div id="feedback" tabindex="-1" class="feedback ${correct?'yes':''}" role="status"><h2>${correct?'正解！':'不正解'}　正解は ${letters[q.answer]}</h2>
 <strong>${q.options[q.answer]}</strong><p>${q.note}</p></div>
 <button class="primary next" data-do="next">${last?'結果を見る':'次の問題へ'}${icon('arrow')}</button>`:''}
 </article></div>`,!answered);
 if(answered){
  $('#feedback').focus({preventScroll:true});
  $('.next').scrollIntoView({block:'nearest'});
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
 question();
}
function next() {
 stopAudio();
 if(active.index+1<active.ids.length){
   active.index++;
   persist();
   return question();
 }
 const {title,answers,ids}=active;
 const missed=ids.filter((id,i)=>bank[id].answer!==answers[i]);
 delete state.sessions[sessionKey];
 persist();
 show(`<section class="panel study result">
 ${art(missed.length?5:7)}<h1>${title}の結果</h1>
 <div class="amount"><strong>${ids.length-missed.length}</strong> / ${ids.length} 問正解</div>
 <p>${missed.length?'間違えた問題は「復習」から解き直せます。':'全問正解です！お疲れさまでした。'}</p>
 ${missed.length?'<button class="primary" data-do="retry">間違えた問題を解き直す</button>':''}
 <button class="link" data-page="home">ホームに戻る</button></section>`);
 active={ids:missed};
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
 if(d.do==='next')next();
 if(d.do==='retry'){
  active={ids:active.ids,index:0,answers:[],title:'復習'};
  sessionKey='';
  question();
 }
});
window.addEventListener('pagehide',stopAudio);
go('home');
