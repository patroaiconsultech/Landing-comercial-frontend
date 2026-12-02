'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root,'index.html'), 'utf8');
const docker = fs.readFileSync(path.join(root,'Dockerfile'), 'utf8');
const section = html.match(/<!-- PATROAI \/ EFATA 777 R06: seção institucional independente; preserva todas as seções existentes -->([\s\S]*?)<!-- \/PATROAI \/ EFATA 777 R06 -->/);
const escaped = (s) => s.replace(/[.*+?^$\{\}()|[\]\\]/g, '\\$&');

test('R06 adds exactly one isolated section while preserving all existing major journeys', () => {
  assert.ok(section, 'R06 semantic section markers missing');
  assert.equal((html.match(/id="efata-777"/g)||[]).length,1);
  for(const id of ['inicio','venture-studio','solucoes','auditoria','central-agentes','metodo','tecnologia','governanca','institucional','talentos','contato','privacidade-lgpd','signature-agent-card']){
    assert.match(html,new RegExp('id="'+escaped(id)+'"'),id);
  }
  assert.ok(html.indexOf('id="efata-777"') < html.indexOf('id="venture-studio"'));
  assert.equal((html.match(/<form\b/gi)||[]).length,0,'commercial page unexpectedly added an HTML form');
  assert.match(html, /<script id="patroai-public-agent-js">/);
  assert.match(html, /<script defer src="handoff-ui.js">/);
  assert.match(html, /<script defer src="diagnosis-ui.js">/);
});

test('R06 uses existing conversion path and deployed local assets', () => {
  assert.match(section[1], /href="#contato"/);
  assert.match(section[1], /href="#solucoes"/);
  assert.match(html, /<a href="#efata-777" aria-label="Conheça a plataforma eFATÀ 777">/);
  assert.match(html, /href="#efata-777" data-signature-service="3"/);
  assert.ok(fs.statSync(path.join(root,'signature-command.webp')).size > 0);
  assert.match(docker,/COPY signature-command\.webp \/usr\/share\/nginx\/html\/signature-command\.webp/);
  assert.match(html, /src="r08-executive-boardroom.webp"/); // original executive illustration replaced in R08; R06 and eFATÀ kept
});

test('R06 describes the product and avoids unsupported LGPD certification claims', () => {
  for(const phrase of ['multiagente','multiusuário','rastreabilidade','Sabiá','LGPD','compliance','aprovação humana']){
    assert.ok(html.toLocaleLowerCase('pt-BR').includes(phrase.toLocaleLowerCase('pt-BR')),phrase);
  }
  assert.match(section[1], /não garantem adequação legal automática/i);
  assert.match(section[1], /funcionalidades e disponibilidade dependem de validação técnica/i);
});

test('R06 English and Spanish localized entries cover every field', () => {
  const script=html.match(/<script id="efata-r06-i18n">([\s\S]*?)<\/script>/);
  assert.ok(script,'localization script missing');
  assert.doesNotThrow(()=>new vm.Script(script[1]));
  const match=script[1].match(/const copy=(\{.*?\});const section=/);
  assert.ok(match,'translation data missing');
  const langs=JSON.parse(match[1]);
  const keys=[...section[1].matchAll(/data-e-t="([^"]+)"/g)].map(x=>x[1]);
  for(const lang of ['en','es']){
    for(const key of keys)assert.ok(langs[lang][key],lang+' missing: '+key);
  }
  assert.doesNotMatch(script[1], /\bfetch\s*\(|XMLHttpRequest|localStorage|sessionStorage|sendBeacon/);
});
