const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('multiplica/index.html','utf8');
const source=html.slice(html.indexOf('function renderReply('),html.indexOf('function refresh(){',html.indexOf('function renderReply(')));
function fixture(){
 const document={createElement(tag){assert.equal(tag,'strong');return {tag,textContent:''}},createTextNode(text){return {tag:'text',textContent:text}}};
 const node={children:[],style:{},replaceChildren(){this.children=[]},appendChild(child){this.children.push(child)}};
 const render=vm.runInNewContext(source+'\nrenderReply',{document});
 return {render,node};
}
test('bold and line breaks preserved',()=>{const {render,node}=fixture();render(node,'**Receita**\nR$ 99 mil');assert.equal(node.style.whiteSpace,'pre-wrap');assert.equal(node.children.length,2);assert.equal(node.children[0].tag,'strong');assert.equal(node.children[0].textContent,'Receita');assert.equal(node.children[1].textContent,'\nR$ 99 mil');});
test('provider markup remains literal text',()=>{const {render,node}=fixture();const input='<b>texto</b> **<i>exemplo</i>**';render(node,input);assert.equal(node.children[0].tag,'text');assert.equal(node.children[0].textContent,'<b>texto</b> ');assert.equal(node.children[1].tag,'strong');assert.equal(node.children[1].textContent,'<i>exemplo</i>');});
test('new response replaces previous response',()=>{const {render,node}=fixture();render(node,'old');render(node,'new');assert.equal(node.children.length,1);assert.equal(node.children[0].textContent,'new');});
