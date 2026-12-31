// Loaded only by the local test page in a temporary browser profile.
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
     check(n('.choices button')===(q.part===2?3:4),'choices '+id);
     check(q.note&&q.options[q.answer]&&new Set(q.options).size===q.options.length,'content '+id);
     pick(q.answer);
     check(n('.correct')===1 && n('.feedback.yes')===1,'answer '+id);
     check(document.documentElement.scrollWidth<=innerWidth,'overflow '+id);
     nextQuestion();
   }
   check(n('.result')===1,'results');
 };
 try{
   check(n('.card')===8,'cards');
   check(all.length===104,'question count');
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
   finish();
   check(state.days[today()].daily&&state.days[today()].correct===9,'daily result');
   click('[data-do="retry"]');
   finish();
   check(!wrong().length,'retry');
   page('review');
   click('[data-tab="1"]');
   check(n('.entry')===1,'bookmarked');
   click('[data-save]');
   check(n('.entry')===0,'remove bookmark');
   page('book');
   check(n('.entry')===32,'word count');
   const input=document.querySelector('#query');
   input.value='INVOICE';
   input.dispatchEvent(new Event('input',{bubbles:true}));
   check(n('.entry')===1,'search');
   for(let p=1;p<=8;p++) {page('home');start(p);finish();}
   page('chart');
   check(n('.score')===8,'chart');
   const savedState=JSON.parse(localStorage.getItem(key));
   check(savedState.days[today()].total===115 && savedState.days[today()].correct===114,'score');
   check(savedState.goal===20 && Object.keys(savedState.results).length===104,'saved');
   document.title='PASS 104 questions / 115 attempts';
 } catch(error) {
   document.title='FAIL '+error.stack;
 }
});
