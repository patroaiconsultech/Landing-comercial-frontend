const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),cp=require('node:child_process');
const root=process.argv[2]||'.';
const js=fs.readFileSync(root+'/financial/assistant.js','utf8'),html=fs.readFileSync(root+'/financial/index.html','utf8');
const els=new Map();function element(){return {value:'',textContent:'',hidden:false,children:[],scrollTop:0,scrollHeight:0,addEventListener(e,f){this[e]=f;},setAttribute(){},classList:{toggle(){}},style:{},appendChild(ch){this.children.push(ch);},removeChild(ch){this.children.splice(this.children.indexOf(ch),1);},replaceChildren(){this.children=[];},get firstChild(){return this.children[0]}}}function el(id){if(!els.has(id))els.set(id,element());return els.get(id)}
const chips=[...html.matchAll(/data-faq="([^"]+)"/g)].map(([,id])=>({...el('chip-'+id),dataset:{faq:id}}));
assert.equal(chips.length,16);
const ctx={document:{getElementById:el,createElement:()=>element(),querySelectorAll:s=>s==='[data-faq]'?chips:[]}};
vm.runInNewContext(js.replace(/\}\)\(\);\s*$/,'globalThis.answers=FINANCIAL_CORPUS.intents;})();'),ctx);
let n=0;const data=ctx.answers,by=new Map(data.map(i=>[i.id,i]));
function ask(q){el('faq-query').value=q;el('faq-ask').click();assert.equal(el('faq-query').value,'');return el('faq-answer').textContent;}
for(const chip of chips){chip.click();assert.equal(el('faq-answer').textContent,by.get(chip.dataset.faq).answer);n++;}
for(const i of data)for(const alias of [i.question,...i.aliases]){if(['ola','oi','bom dia','boa tarde','boa noite'].includes(alias))assert.match(ask(alias),/Que bom receber/);else assert.equal(ask(alias),i.answer,alias);n++;}
for(const [q,id] of Object.entries({'Olá, como funciona a plataforma?':'overview','Como pode ajudar uma gestora de FIDC?':'fundos','Vocês integram com meu ERP?':'erp','É possível integrar com meu ERP?':'erp','Vocês concedem crédito?':'fintech','Como vocês medem solvência?':'credito','Quais são as principais funcionalidades da plataforma?':'overview','Como a plataforma pode ajudar minha empresa?':'overview','Como a Éfatà funciona?':'overview','Olá! Como a plataforma ajuda uma gestora?':'fundos','Olá, tudo bem? Como funciona a plataforma?':'overview','e o ERP?':'erp','e a CVM?':'normas','quanto custa?':'valor','Sou gestora de fundos':'fundos','Trabalho em uma securitizadora':'fundos','Qual o valor da plataforma?':'valor','Quanto custa a solução?':'valor'})){assert.equal(ask(q),by.get(id).answer,q);n++;}
for(const [q,part] of [['Olá, como vai?','Que bom receber'],['Oi! Tudo bem?','Que bom receber'],['Bom dia','Que bom receber'],['como você está?','Que bom receber'],['Quem é você?','Sou Josué'],['Obrigado','Por nada'],['Tchau','Obrigado pela visita'],['Pode me ajudar?','Claro'],['Qual investimento devo comprar?','não oferece recomendações'],['CPF fictício 123.456.789-00','proteger'],['Aprove meu crédito de 50000','proteger'],['Qual a cor do céu?','ainda não tenho uma resposta validada'],['Quero uma demonstração','Será um prazer'],['Quero falar com alguém','Falar com a PatroAI'],['Olá! Quero uma demonstração','Será um prazer'],['Como entrar em contato?','canal institucional']]){assert.ok(ask(q).includes(part),q);assert.equal(el('faq-source').hidden,true,q);n++;}
ask('Como pode ajudar uma gestora de FIDC?');assert.match(ask('Pode detalhar?'),/dossiês de crédito e recebíveis/);n++;
el('faq-clear').click();assert.match(el('faq-answer').textContent,/Que bom receber/);assert.doesNotMatch(ask('Pode detalhar?'),/dossiês/);n+=2;
el('price').value='0';el('cost').value='0';vm.runInNewContext(fs.readFileSync(root+'/financial/simulator.js','utf8'),ctx);
assert.equal(el('result').textContent,'R$ 7,70 mi');el('stress').click();assert.equal(el('result').textContent,'R$ 3,11 mi');el('base').click();assert.equal(el('result').textContent,'R$ 7,70 mi');
assert(!/\b(?:fetch|XMLHttpRequest|WebSocket|localStorage|sessionStorage)\b/.test(js));
assert(!/<script[^>]*>\s*[^<\s]/.test(html));
assert(html.includes('src="/financial/assistant.js?v=R05"'));
assert(html.includes('href="/#contato"')&&html.includes('Falar com a PatroAI'));
assert(html.includes('Josué | Agente Financeiro da PatroAI')&&html.includes('Sou Josué, o agente financeiro da PatroAI.'));
assert(html.indexOf('id="faq-query"')<html.indexOf('id="faq-chips"'));
assert(!/href="https?:\/\/(?!patroai\.com\.br\/financial)[^"]+/.test(html));
if(process.env.CI){
 const base=cp.execFileSync('git',['show','HEAD^:financial/assistant.js'],{encoding:'utf8'});
 const canonical=s=>s.slice(s.indexOf('const FINANCIAL_CORPUS = '),s.indexOf('const PUBLIC_FINANCIAL_OPTIONS'));
 assert.equal(canonical(js),canonical(base),'financial corpus and matcher must be intact');
}
assert(html.indexOf('id="assistente-financeiro"')<html.indexOf('id="frentes"'));
assert(html.includes('class="fixed-josue"')&&html.includes('href="#fidc-lab"'));
assert(html.includes('Josué')&&html.includes('id="faq-history"'));
el('faq-clear').click();assert.equal(el('faq-history').children.length,0);
ask('Olá, como vai?');assert.equal(el('faq-history').children.length,2);
ask('Qual investimento devo comprar?');assert.equal(el('faq-history').children.length,4);
ask('Meu CPF é 123.456.789-00');assert.equal(el('faq-history').children.at(-1).children[1].textContent,'Mensagem omitida por privacidade.');
for(let i=0;i<40;i++)ask('Como funciona a plataforma?');
assert.equal(el('faq-history').children.length,16);
el('faq-clear').click();assert.equal(el('faq-history').children.length,0);
assert.match(ask('Quero simular um FIDC'),/R\$ 1 milhão/);
el('fidc-delay').value='10';el('fidc-loss').value='2';
const fidc=fs.readFileSync(root+'/financial/fidc.js','utf8');
vm.runInNewContext(fidc.replace(/\}\)\(\);\s*$/,'globalThis.fidcCalculate=calculate;})();'),ctx);
assert.match(el('fidc-received').textContent,/882\.000/);assert.match(el('fidc-overdue').textContent,/98\.000/);assert.match(el('fidc-writtenoff').textContent,/20\.000/);
el('fidc-stress').click();assert.match(el('fidc-received').textContent,/644\.000/);assert.match(el('fidc-overdue').textContent,/276\.000/);assert.match(el('fidc-writtenoff').textContent,/80\.000/);
let calculations=0;for(let d=0;d<=60;d++)for(let l=0;l<=30;l++){const r=ctx.fidcCalculate(d,l);assert.equal(r.received+r.overdue+r.writtenoff,1000000);assert(r.received>=0&&r.overdue>=0&&r.writtenoff>=0);calculations++;}
assert(!/\b(?:fetch|XMLHttpRequest|WebSocket|localStorage|sessionStorage)\b/.test(fidc));
console.log('PASS '+n+' institutional and conversational checks, bounded chat history, privacy, both simulators, '+calculations+' FIDC scenario calculations');
