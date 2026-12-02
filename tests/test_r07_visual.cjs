'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const root=path.resolve(__dirname,'..'), html=fs.readFileSync(path.join(root,'index.html'),'utf8'), docker=fs.readFileSync(path.join(root,'Dockerfile'),'utf8');
test('R07 has two original, lightweight, packaged visuals with distinct placements',()=>{
  for(const file of ['r07-efata-orchestration.svg','r07-governance.svg']){
    const svg=fs.readFileSync(path.join(root,file),'utf8');
    assert.match(svg,/^<svg\s/);
    assert.ok(svg.length < 50000, file+' too large');
    assert.match(svg,/<title id=/);
    assert.doesNotMatch(svg,/<script|onload=|(?:href|src)="https?:/i);
    assert.match(docker,new RegExp('COPY '+file.replace('.','\\.')+' /usr/share/nginx/html/'));
    assert.equal((html.match(new RegExp('src="'+file.replace('.','\\.')+'"','g'))||[]).length,1);
  }
  assert.equal((html.match(/src="signature-command.webp"/g)||[]).length,0,'R08 removes the legacy command illustration from all sections');
  assert.match(html,/<section id="efata-777"[\s\S]*?<img src="r07-efata-orchestration.svg"/);
  assert.match(html,/<section class="section" id="governanca"[\s\S]*?<img src="r07-governance.svg"/);
});
test('R07 conserves content, conversion and agent integrations',()=>{
  for(const id of ['inicio','signature-solutions','signature-command','efata-777','venture-studio','solucoes','lideranca-como-servico','auditoria','central-agentes','resultados','metodo','tecnologia','institucional','palavra-do-ceo','governanca','talentos','contato','patroai-insights','privacidade-lgpd']){
    assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1,id);
  }
  assert.match(html,/id="signature-agent-card"/);
  assert.match(html,/id="patroai-public-agent-js"/);
  assert.match(html,/href="#contato"/);
  assert.match(html,/<script defer src="handoff-ui.js">/);
  assert.match(html,/<script defer src="diagnosis-ui.js">/);
  assert.match(html,/content="index, follow, max-image-preview:large"/); // R11 release metadata; staging robots header remains noindex
});
test('R07 editorial copy and visuals retain safe compliance wording',()=>{
  assert.doesNotMatch(html,/PatrioAI/);
  assert.match(html,/não garantem adequação legal automática/i);
  assert.match(html,/A conformidade é construída e comprovada/i);
  assert.match(html,/não é uma captura de produto homologado/i);
  assert.match(html,/r07-premium-refinement/);
});
