'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),docker=fs.readFileSync(path.join(root,'Dockerfile'),'utf8');
test('R10 CEOaaS image is original and distinct from Intelligence Executive image',()=>{
 const ceo=html.match(/<a class="signature-card" href="#lideranca-como-servico" data-signature-service="0">[\s\S]*?<\/a>/);
 const command=html.match(/<section id="signature-command"[\s\S]*?<\/section>/);
 assert.ok(ceo&&command,'Expected services and executive sections');
 assert.match(ceo[0],/src="r10-ceoaas-leadership.webp"/);
 assert.match(ceo[0],/srcset="r10-ceoaas-leadership-640.webp 640w, r10-ceoaas-leadership.webp 1280w"/);
 assert.match(ceo[0],/alt="Liderança executiva em ação:/);
 assert.doesNotMatch(ceo[0],/src="signature-ceo.webp"|r08-executive-boardroom.webp/);
 assert.match(command[0],/src="r08-executive-boardroom.webp"/);
 assert.doesNotMatch(command[0],/r10-ceoaas-leadership.webp/);
 assert.equal((html.match(/src="r10-ceoaas-leadership.webp"/g)||[]).length,1);
});
test('R10 local responsive CEOaaS assets are WebP, optimized and copied to Docker',()=>{
 for(const file of ['r10-ceoaas-leadership.webp','r10-ceoaas-leadership-640.webp']){
  const bytes=fs.readFileSync(path.join(root,file));
  assert.ok(bytes.length>15000&&bytes.length<150000,file+' size limit');
  assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');
  assert.ok(docker.includes('COPY '+file+' /usr/share/nginx/html/'+file));
 }
});
test('R10 maintains R09 governance, R07 eFATA and conversion',()=>{
 for(const asset of ['r09-governance-card.webp','r07-efata-orchestration.svg','r08-executive-boardroom.webp'])assert.ok(html.includes('src="'+asset+'"'),asset);
 for(const id of ['signature-solutions','signature-command','efata-777','governanca','contato','signature-agent-card','venture-studio']){
   assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1,id);
 }
 assert.match(html,/href="#contato"/);assert.match(html,/content="index, follow, max-image-preview:large"/);
});
