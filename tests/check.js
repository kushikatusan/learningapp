// Loaded only by the local test page in a temporary browser profile.
const sheets=['photos.png','photos-2.png','photos-3.png','photos-4.png','photos-5.png'].map(file=>{
 const img=new Image();
 img.src='assets/'+file;
 return img;
});
window.addEventListener('load', () => {
 const check=(ok,label)=>{ if(!ok) throw new Error(label); };
 const click=sel=>document.querySelector(sel).click();
 const n=sel=>document.querySelectorAll(sel).length;
 const page=name=>click('[data-page="'+name+'"]');
 const start=k=>click('[data-start="'+k+'"]');
 const pick=i=>click('[data-pick="'+i+'"]');
 const nextQuestion=()=>click('[data-do="next"]');
 const finish=()=>{
   for(const id of active.ids.slice(active.index)){
     const q=bank[id];
     if(q.part===1) {
       const photo=document.querySelector('.photo');
       const sheet=sheets[Math.floor(q.prompt/9)];
       check(photo && photo.style.backgroundImage.includes(sheet.src.split('/').pop()),'photo sheet '+id);
       check(photo.style.backgroundPosition===`${q.prompt%3*50}% ${Math.floor(q.prompt%9/3)*50}%`,'photo position '+id);
     }
     check(n('.choices button')===(q.part===2?3:4),'choices '+id);
     check(q.note&&q.options[q.answer]&&new Set(q.options).size===q.options.length,'content '+id);
     if(q.part<=4) {
       check(!n('details') && !main.textContent.includes(scriptLines(q)[0]),'hidden transcript '+id);
     }
     pick(q.answer);
     if(q.part<=4) check(n('details[open]')===1 && main.textContent.includes(scriptLines(q)[0]),'revealed transcript '+id);
     check(n('.correct')===1 && n('.feedback.yes')===1,'answer '+id);
     check(document.documentElement.scrollWidth<=innerWidth,'overflow '+id);
     nextQuestion();
   }
   check(n('.result')===1,'results');
 };
 try{
   check(n('.card')===8,'cards');
   check(all.length===1036,'question count');
   check(new Set(all.map(id=>JSON.stringify([bank[id].body,bank[id].prompt]))).size===all.length,'distinct questions');
   check(sheets.every(img=>img.naturalWidth===1536 && img.naturalHeight===1024),'photo files');
   check(byPart(1).length===45 && byPart(1).every((id,i)=>bank[id].prompt===i && !!bank[id].advanced===(i>=9)),'photo sequence');
   for(const id of all){
     const q=bank[id];
     check(!/\[\d\]|~/.test(q.body+q.prompt),'unresolved placeholder '+id);
     if(q.part===5||q.part===6)check((q.body+q.prompt).split('____').length===2,'one blank '+id);
   }
   click('[data-filter="1"]');
   check(n('.card')===4,'listening');
   click('[data-filter="2"]');
   check(n('.card')===3,'reading');
   click('[data-filter="0"]');
   click('[data-do="settings"]');
   document.querySelector('[name=goal]').value=20;
   document.querySelector('#settings select').value='0.85';
   click('form .primary');
   check(state.goal===20&&state.speed===0.85,'settings');
   start('daily');
   check(new Set(active.ids).size===10,'daily size');
   const id=active.ids[0];
   click('[data-save]');
   pick((bank[id].answer+1)%4);
   check(n('.incorrect')===1 && wrong()[0]===id,'incorrect');
   page('home');
   start('daily');
   check(n('.feedback')===1 && state.days[today()].total===1,'resume');
   nextQuestion();
   check(!n('details'),'no script on new question');
   const utterance=window.SpeechSynthesisUtterance;
   window.SpeechSynthesisUtterance=undefined;
   click('#play');
   check(!document.querySelector('#speech-error').hidden&&!n('details'),'no transcript after audio error');
   window.SpeechSynthesisUtterance=utterance;
   click('[data-do="previous"]');
   check(active.index===0 && n('.incorrect')===1 && n('[data-pick]:disabled')===4,'previous');
   nextQuestion();
   finish();
   check(state.days[today()].daily&&state.days[today()].correct===9,'daily result');
   click('[data-jump="1"]');
   check(active.index===1 && n('details[open]')===1,'review script');
   click('[data-do="results"]');
   check(state.days[today()].total===10,'review must not score');
   page('chart');
   click('[data-do="recent"]');
   click('[data-do="retry"]');
   finish();
   check(!wrong().length,'retry');
   page('review');
   click('[data-tab="1"]');
   check(n('.entry')===1,'bookmarked');
   click('[data-save]');
   check(n('.entry')===0,'remove bookmark');
   page('book');
   check(n('.entry')===272,'word count');
   const input=document.querySelector('#query');
   input.value='INVOICE';
   input.dispatchEvent(new Event('input',{bubbles:true}));
   check(n('.entry')>=1 && document.querySelector('#words').textContent.includes('invoice'),'search');
   page('home');
   start('challenge');
   check(active.ids.length===10 && active.ids.every(id=>bank[id].advanced),'advanced');
   const sample=active.ids.join();
   page('home');
   start('challenge');
   check(active.ids.join()===sample,'same challenge');
   check(bank[active.ids[0]].part===1 && n('.photo')===1,'challenge photo');
   pick((bank[active.ids[0]].answer+1)%4);
   nextQuestion();
   finish();
   check(n('.breakdown span')===2 && n('.study-tip [data-start="1"]')===1,'challenge advice');
   check(document.querySelector('.breakdown').textContent.includes('4 / 5'),'listening score');
   for(let p=1;p<=8;p++) {
     page('home');
     start(p);
     check(active.ids.length===Math.min(10,byPart(p).length),'set size');
     check(new Set(active.ids.map(id=>bank[id].source||id)).size===active.ids.length,'distinct source');
     // Exercise every item independently of randomized practice selection.
     active.ids=byPart(p);
     question();
     finish();
   }
   page('chart');
   check(n('.score')===8,'chart');
   const savedState=JSON.parse(localStorage.getItem(key));
   check(savedState.days[today()].total===all.length+21 && savedState.days[today()].correct===all.length+19,'score');
   check(savedState.goal===20 && Object.keys(savedState.results).length===all.length,'saved');
   document.title=`PASS ${all.length} questions / ${savedState.days[today()].total} attempts`;
 } catch(error) {
   document.title='FAIL '+error.stack;
 }
});
