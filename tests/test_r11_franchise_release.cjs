'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const nginx=fs.readFileSync(path.join(root,'default.conf.template'),'utf8');
const docker=fs.readFileSync(path.join(root,'Dockerfile'),'utf8');
const body=html.match(/<!-- PATROAI R11 — expansão comercial em estruturação; não constitui oferta pública de franquia -->([\s\S]*?)<!-- \/PATROAI R11 — franquias -->/);
test('R11 adds isolated franchise interest section without removing business content',()=>{
 assert.ok(body,'R11 franchise section missing');
 for(const id of ['franquias','efata-777','signature-command','venture-studio','solucoes','central-agentes','governanca','contato','signature-agent-card','talentos'])assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1,id);
 assert.ok(html.indexOf('id="franquias"')>html.indexOf('id="efata-777"'));
 assert.ok(html.indexOf('id="franquias"')<html.indexOf('id="venture-studio"'));
 assert.match(html,/href="#franquias" data-fr-nav/);
 assert.match(html,/href="#franquias" data-fr-footer/);
 for(const s of ['PatroAI concentra propriedade intelectual','Master regional','franqueado','implantação','treinamento','contratuais','Rede em estruturação'])assert.match(body[1],new RegExp(s,'i'));
});
test('R11 contact paths are user-initiated WhatsApp messages, no new CRM submission',()=>{
 const links=[...body[1].matchAll(/href="(https:\/\/wa\.me\/\d+\?text=[^"]+)"/g)];
 assert.equal(links.length,2);
 for(const x of links){const u=new URL(x[1].replace(/&amp;/g,'&'));assert.equal(u.hostname,'wa.me');assert.equal(u.pathname,'/5551989697605');assert.ok(u.searchParams.get('text').startsWith('Olá, PatroAI!'));}
 assert.doesNotMatch(body[1],/<form\b|fetch\(|XMLHttpRequest|type="submit"/i);
 assert.match(body[1],/não constitui Circular de Oferta de Franquia/i);
 assert.doesNotMatch(body[1],/ganho garantido|lucro garantido|franquia disponível|território garantido/i);
});
test('R11 translations PT EN ES are complete, syntax valid and do not trigger network',()=>{
 const m=html.match(/<script id="patroai-r11-franchise-i18n">([\s\S]*?)<\/script>/);
 assert.ok(m);assert.doesNotThrow(()=>new vm.Script(m[1]));
 const pack=m[1].match(/const texts=(\{.*?\});const originals/);assert.ok(pack);
 const data=JSON.parse(pack[1]);const keys=[...body[1].matchAll(/data-fr="([^"]+)"/g)].map(x=>x[1]);
 for(const lang of ['en','es'])for(const k of keys)assert.ok(data[lang][k],lang+' missing '+k);
 assert.doesNotMatch(m[1],/\bfetch\s*\(|XMLHttpRequest|sendBeacon|localStorage/);
});
test('R11 public SEO and host-restricted staging noindex are present',()=>{
 assert.match(html,/<meta content="index, follow, max-image-preview:large" name="robots"/);
 assert.match(html,/<link rel="canonical" href="https:\/\/patroai\.com\.br\/"/);
 assert.match(nginx,/set \$patroai_robots "noindex, nofollow";/);
 assert.match(nginx,/if \(\$host = "patroai\.com\.br"\)/);
 assert.match(nginx,/set \$patroai_robots "index, follow";/);
 assert.match(nginx,/add_header X-Robots-Tag \$patroai_robots always;/);
 for(const file of ['robots.txt','sitemap.xml']){assert.ok(fs.statSync(path.join(root,file)).size>0);assert.match(docker,new RegExp('COPY '+file.replace('.','\\.')+' /usr/share/nginx/html/'));}
 assert.doesNotMatch(html.slice(0,html.indexOf('<script>\n(function(){\n  \'use strict\';\n  const textTranslations')),/Prévia visual · proposta de nova landing|Material para aprovação editorial • Sem publicação|Prévia integrada ao contrato público/);
 assert.match(html,/id="patroai-r11-release-copy"/);
});
