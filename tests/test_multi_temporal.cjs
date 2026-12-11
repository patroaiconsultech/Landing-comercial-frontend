const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const html=fs.readFileSync('multiplica/index.html','utf8');
const conf=fs.readFileSync('default.conf.template','utf8');
test('MULTI response timeout leaves explicit proxy margin',()=>{const p=conf.match(/location = \/v1\/public\/multiplica\/chat \{([\s\S]*?)\n    \}/)[1];assert.match(p,/proxy_read_timeout 150s;/);assert.match(p,/proxy_next_upstream off;/);assert.match(html,/AbortSignal\.timeout\(165000\)/);assert.match(html,/AbortSignal\.timeout\(35000\)/);});
test('commercial chat retains original deadline',()=>{const p=conf.match(/location = \/v1\/public\/chat \{([\s\S]*?)\n    \}/)[1];assert.match(p,/proxy_read_timeout 25s;/);});
