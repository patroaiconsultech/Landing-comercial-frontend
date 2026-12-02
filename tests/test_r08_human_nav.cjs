'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const docker=fs.readFileSync(path.join(root,'Dockerfile'),'utf8');
test('R08 executive artwork represents people collaborating and remains local',()=>{
  const img=fs.statSync(path.join(root,'r08-executive-boardroom.webp'));
  assert.ok(img.size>20000&&img.size<300000);
  assert.match(docker,/COPY r08-executive-boardroom\.webp \/usr\/share\/nginx\/html\/r08-executive-boardroom\.webp/);
  const section=html.match(/<section id="signature-command"[\s\S]*?<\/section>/);
  assert.ok(section);
  assert.match(section[0],/src="r08-executive-boardroom.webp"/);
  assert.match(section[0],/profissionais reunidos à mesa/);
  assert.doesNotMatch(section[0],/signature-command\.webp/);
  assert.equal((html.match(/<img[^>]+src="r08-executive-boardroom.webp"/g)||[]).length,1);
});
test('R08 navigation retains routes, accessibility and multilingual labels',()=>{
 const nav=html.match(/<nav aria-label="Navegação principal"[\s\S]*?<\/nav>/)[0];
 for(const route of ['#efata-777','#solucoes','#auditoria','#venture-studio','#consultores-auditores','#metodo','#talentos','#institucional','#contato']){
   assert.ok(nav.includes('href="'+route+'"'),route);
 }
 assert.match(nav,/<details class="r08-nav-explore"><summary data-r08-nav="explore">Explorar<\/summary>/);
 assert.match(html,/<style id="r08-nav-and-executive-visual">/);
 const code=html.match(/<script id="r08-nav-i18n">([\s\S]*?)<\/script>/);
 assert.ok(code);assert.doesNotThrow(()=>new vm.Script(code[1]));
 assert.match(code[1],/en:'Explore'/);
 assert.match(code[1],/es:'Explorar'/);
});
test('R08 preserves R07 visuals and core commercial interaction points',()=>{
 for(const id of ['inicio','signature-solutions','efata-777','venture-studio','central-agentes','solucoes','auditoria','governanca','contato','talentos','privacidade-lgpd','patroai-insights']){
  assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1,id);
 }
 for(const asset of ['r07-efata-orchestration.svg','r07-governance.svg']){
  assert.match(html,new RegExp('src="'+asset.replace('.','\\.')+'"'));
 }
 assert.match(html,/id="signature-agent-card"/);
 assert.match(html,/id="patroai-public-agent-js"/);
 assert.match(html,/href="#talentos" data-r4-text="nav"/);
 assert.match(html,/content="index, follow, max-image-preview:large"/);
});
