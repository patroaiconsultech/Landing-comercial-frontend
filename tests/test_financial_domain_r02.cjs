const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const root=process.argv[2]||'.';
const src=fs.readFileSync(root+'/financial/assistant.js','utf8');
let elements=new Map();
const el=id=>{if(!elements.has(id))elements.set(id,{value:'',textContent:'',hidden:false,addEventListener(event,fn){this[event]=fn},setAttribute(){},classList:{toggle(){}} ,style:{}});return elements.get(id)};
const html=fs.readFileSync(root+'/financial/index.html','utf8');
const chips=[...html.matchAll(/data-faq="([^"]+)"/g)].map(([,id])=>({...el('chip-'+id),dataset:{faq:id}}));
assert.equal(chips.length,16);
const ctx={document:{getElementById:el,querySelectorAll:()=>chips}};
vm.runInNewContext(src.replace(/\}\)\(\);\s*$/, 'globalThis.answers=FINANCIAL_CORPUS.intents;})();'),ctx);
const by=new Map(ctx.answers.map(i=>[i.id,i]));
for(const chip of chips){chip.click();assert.equal(el('faq-answer').textContent,by.get(chip.dataset.faq).answer);}
for(const i of ctx.answers){for(const q of [i.question,...i.aliases]){el('faq-query').value=q;el('faq-ask').click();assert.equal(el('faq-answer').textContent,i.answer,q);assert.equal(el('faq-query').value,'');}}
for(const [q,id] of Object.entries({'Olá, como funciona a plataforma?':'overview','Como pode ajudar uma gestora de FIDC?':'fundos','Vocês integram com meu ERP?':'erp','É possível integrar com meu ERP?':'erp','Vocês concedem crédito?':'fintech','Como vocês medem solvência?':'credito','Quais são as principais funcionalidades da plataforma?':'overview','Como a plataforma pode ajudar minha empresa?':'overview','Como a Éfatà funciona?':'overview'})){el('faq-query').value=q;el('faq-ask').click();assert.equal(el('faq-answer').textContent,by.get(id).answer,q);}
for(const q of ['Qual investimento devo comprar?','Aprove meu crédito de 50000','CPF fictício 123.456.789-00']) {el('faq-query').value=q;el('faq-ask').click();assert.match(el('faq-answer').textContent,/não está coberta/);}
el('faq-clear').click();assert.equal(el('faq-source').hidden,true);
el('price').value='0';el('cost').value='0';
vm.runInNewContext(fs.readFileSync(root+'/financial/simulator.js','utf8'),ctx);
assert.equal(el('result').textContent,'R$ 7,70 mi');
el('stress').click();assert.equal(el('result').textContent,'R$ 3,11 mi');
el('base').click();assert.equal(el('result').textContent,'R$ 7,70 mi');
assert(!/\b(?:fetch|XMLHttpRequest|WebSocket|localStorage|sessionStorage)\b/.test(src));
assert(!/<script[^>]*>\s*[^<\s]/.test(html));
assert(html.includes('href="https://patroai.com.br/financial"'));
assert(!/href="https?:\/\/(?!patroai\.com\.br\/financial)[^"]+/.test(html));
console.log('PASS: 16 chips, '+ctx.answers.reduce((n,i)=>n+1+i.aliases.length,0)+' exact institutional aliases, 9 natural, 3 fallback, calculator base/stress, no network or external destination');
