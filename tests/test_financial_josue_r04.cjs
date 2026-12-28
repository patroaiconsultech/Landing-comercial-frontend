const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),cp=require('node:child_process');
const root=process.argv[2]||'.';
const js=fs.readFileSync(root+'/financial/assistant.js','utf8'),html=fs.readFileSync(root+'/financial/index.html','utf8');
const els=new Map();function el(id){if(!els.has(id))els.set(id,{value:'',textContent:'',hidden:false,addEventListener(e,f){this[e]=f;},setAttribute(){},classList:{toggle(){}},style:{}});return els.get(id)}
const chips=[...html.matchAll(/data-faq="([^"]+)"/g)].map(([,id])=>({...el('chip-'+id),dataset:{faq:id}}));
assert.equal(chips.length,16);
const ctx={document:{getElementById:el,querySelectorAll:()=>chips}};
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
assert(html.includes('src="/financial/assistant.js?v=R04"'));
assert(html.includes('href="/#contato"')&&html.includes('Falar com a PatroAI'));
assert(html.includes('Josué | Agente Financeiro da PatroAI')&&html.includes('Sou Josué, o agente financeiro da PatroAI.'));
assert(html.indexOf('id="faq-query"')<html.indexOf('id="faq-chips"'));
assert(!/href="https?:\/\/(?!patroai\.com\.br\/financial)[^"]+/.test(html));
if(process.env.CI){
 const base=cp.execFileSync('git',['show','HEAD^:financial/assistant.js'],{encoding:'utf8'});
 const canonical=s=>s.slice(s.indexOf('const FINANCIAL_CORPUS = '),s.indexOf('const PUBLIC_FINANCIAL_OPTIONS'));
 assert.equal(canonical(js),canonical(base),'financial corpus and matcher must be intact');
}
console.log('PASS '+n+' institutional and conversational checks, simulator base/stress, privacy, local navigation, commercial CTA');
