const fs=require('fs');const src=['content1','content2','content3'].map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n');
const o=new Function(src+';return {LING_NEW,CULT_NEW,READ_CHAPTERS,COMP_CHAPTERS,SPEAK_CHAPTERS,FR_CHAPTERS,PAPERS}')();
let n=0,q=0,cd=0,d=0,e=0;const ids=new Set();
for(const [k,v] of Object.entries(o)) if(k!=='PAPERS') for(const c of v){n++;q+=c.quiz.length;cd+=c.cards.length;e+=c.exam.length;
 if(!/^[a-z]+$/.test(c.id)||ids.has(c.id))console.log('ID',c.id);ids.add(c.id);
 c.quiz.forEach(x=>{if(x.o.length!==4||new Set(x.o).size!==4||x.a!==0||!x.why)console.log('Q',c.id,x.q)});
 c.drills.forEach(x=>{d+=x.items.length;if(x.options)x.items.forEach(i=>{if(!x.options.includes(i[1]))console.log('D',c.id,x.title,i)})});
 ['notes','cards','match'].forEach(f=>c[f].forEach(i=>{if(i.length!==2)console.log(f,c.id,i)}));}
for(const p of o.PAPERS){const t=p.sections.reduce((a,s)=>a+s.pts,0);if(t!==p.total)console.log('TOTAL',p.id,t);for(const s of p.sections){const sum=s.items.reduce((a,i)=>a+(i.rows?i.rows.length*i.each:i.pts),0);if(s.choose?s.items.some(i=>i.pts!==s.pts):sum!==s.pts)console.log('SEC',p.id,s.title,sum,s.pts);
 const norm=x=>x.toLowerCase().replace(/<[^>]+>/g,'');s.items.forEach(i=>i.rows&&i.rows.forEach(r=>{if(!r[2].startsWith('=')&&!r[2].split(' ').every(k=>k.split('/').some(a=>norm(r[1]).includes(a))))console.log('KEY',p.id,r)}))}}
console.log({chapters:n,quiz:q,cards:cd,drillItems:d,exam:e,papers:o.PAPERS.length});
