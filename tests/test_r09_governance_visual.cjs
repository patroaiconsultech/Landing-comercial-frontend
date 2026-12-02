'use strict';
const test=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const docker=fs.readFileSync(path.join(root,'Dockerfile'),'utf8');
const section=html.match(/<section id="signature-solutions"[\s\S]*?<\/section>/);
test('R09 governance card uses dedicated optimized audit and data protection art',()=>{
 assert.ok(section,'signature solutions section not found');
 const card=section[0].match(/<a class="signature-card" href="#governanca" data-signature-service="5">[\s\S]*?<\/a>/);
 assert.ok(card,'governance card not found');
 assert.match(card[0],/src="r09-governance-card.webp"/);
 assert.match(card[0],/srcset="r09-governance-card-640.webp 640w, r09-governance-card.webp 1280w"/);
 assert.match(card[0],/alt="Ilustração conceitual de governança:/);
 assert.doesNotMatch(card[0],/signature-governance.webp|r08-executive-boardroom.webp/);
 assert.equal((html.match(/src="r09-governance-card.webp"/g)||[]).length,1);
 assert.equal((html.match(/src="r08-executive-boardroom.webp"/g)||[]).length,1);
 assert.equal((html.match(/src="r07-efata-orchestration.svg"/g)||[]).length,1);
});
test('R09 responsive images are real WebP files bundled locally, without new dependencies',()=>{
 const sizes=[['r09-governance-card.webp',1280],['r09-governance-card-640.webp',640]];
 for(const [file,width] of sizes){
   const bytes=fs.readFileSync(path.join(root,file));
   assert.ok(bytes.length>15000&&bytes.length<300000,file);
   assert.equal(bytes.toString('ascii',0,4),'RIFF');
   assert.equal(bytes.toString('ascii',8,12),'WEBP');
   assert.match(docker,new RegExp('COPY '+file.replace(/\./g,'\\.')+' /usr/share/nginx/html/'));
   assert.match(section[0],new RegExp(file.replace(/\./g,'\\.')));
 }
 assert.match(html,/content="index, follow, max-image-preview:large"/);
});
test('R09 preserves human boardroom, platform imagery and enterprise flows',()=>{
 for(const id of ['inicio','signature-command','efata-777','venture-studio','solucoes','central-agentes','governanca','contato','talentos']){
  assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1,id);
 }
 assert.match(html,/id="signature-agent-card"/);
 assert.match(html,/href="#contato"/);
 assert.match(html,/r07-governance.svg/);
 assert.match(html,/não garantem adequação legal automática/i);
});
