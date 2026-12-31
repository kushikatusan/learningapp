// 追加教材のIDは初版の問題から独立させ、保存済みの回答や途中の演習を維持する。
function register(part, id, body, prompt, choices, correct, note, skill, source, advanced) {
  // 解答や中断した画面を開き直しても、同じ問題には同じ順で選択肢を出す。
  let seed = 17;
  for (const character of id) seed = Math.imul(seed ^ character.charCodeAt(0), 16777619) >>> 0;
  const options = [...choices];
  for (let i=options.length-1; i>0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((seed / 4294967296) * (i+1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  const answer = options.indexOf(correct);
  bank[id] = {part,id,body,prompt,options,answer,note,skill,source,advanced};
}

lex.forEach(([word,meaning,example,sentence],i)=>{
  const group = lex.slice(i-i%4,i-i%4+4);
  const phrase = example.replace('~',word);
  const source = 'lex-'+Math.floor(i/4);
  const id = '8-'+words.length;
  words.push([word,meaning,phrase]);
  register(8,id,phrase,word,group.map(r=>r[1]),meaning,
    word+' は「'+meaning+'」という意味です。','語彙',source,true);
  const contrasts = group.filter(r=>r[0]!==word).map(r=>r[0]+'（'+r[1]+'）').join('、');
  register(5,'usage-'+i,'',sentence.replace('~','____'),group.map(r=>r[0]),word,
    word+'（'+meaning+'）を使います。'+sentence.replace('~',word)+'\n他の選択肢は '+contrasts+'。','語法',source,true);
});

grammar.forEach(([pool,...items],i)=>{
  for (let j=0;j<4;j++) {
    const sentence=items[j*2];
    const options=pool.split('/').map(s=>sentence.startsWith('~') ? s[0].toUpperCase()+s.slice(1) : s);
    register(5,'grammar-'+i+'-'+j,'',sentence.replace('~','____'),options,options[j],
      items[j*2+1],i<8?'品詞':'文法','grammar-'+i,i>=8);
  }
});

reply.forEach(([line,correct,b,c,note],i)=>{
  register(2,'reply-'+i,line,'',[correct,b,c],correct,note,'間接応答','reply-'+i,true);
});

for (const [part,sets,skill] of [[3,dialogues,'会話理解'],[4,talks,'要点把握'],[7,reading,'複数文書']]) {
  sets.forEach(([passage,...items],i)=>{
    const source='set-'+part+'-'+i;
    items.forEach((line,j)=>{
      const [prompt,correct,b,c,d,note]=line.split('|');
      register(part,source+'-'+j,passage.replaceAll('/','\n'),prompt,[correct,b,c,d],correct,
        note,skill,source,j>0);
    });
  });
}

cloze.forEach(([passage,...items],i)=>{
  const rows=items.map(s=>s.split('|'));
  const source='cloze-'+i;
  rows.forEach(([correct,b,c,d,note],j)=>{
    const body=passage.replaceAll('/','\n').replace(/\[(\d)\]/g,(_,k)=>+k===j?'____':rows[k][0]);
    register(6,source+'-'+j,body,'',[correct,b,c,d],correct,note,j===2?'文挿入':'文脈判断',source,j!==0);
  });
});
