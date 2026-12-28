(()=>{"use strict";
const total=1000000;
function calculate(delay,loss){
 if(!Number.isInteger(delay)||!Number.isInteger(loss)||delay<0||delay>60||loss<0||loss>30)throw new RangeError("Premissas inválidas");
 const writtenoff=total*loss/100, overdue=(total-writtenoff)*delay/100, received=total-writtenoff-overdue;
 return {received,overdue,writtenoff};
}
const $=id=>document.getElementById(id), money=new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0});
function render(){
 const delay=Number($("fidc-delay").value),loss=Number($("fidc-loss").value),r=calculate(delay,loss);
 $("fidc-delay-value").textContent=delay+"%"; $("fidc-loss-value").textContent=loss+"%";
 $("fidc-received").textContent=money.format(r.received);$("fidc-overdue").textContent=money.format(r.overdue);$("fidc-writtenoff").textContent=money.format(r.writtenoff);
 $("fidc-bar-received").style.width=(100*r.received/total)+"%";$("fidc-bar-overdue").style.width=(100*r.overdue/total)+"%";$("fidc-bar-loss").style.width=(100*r.writtenoff/total)+"%";
 $("fidc-base").setAttribute("aria-pressed",String(delay===10&&loss===2));$("fidc-stress").setAttribute("aria-pressed",String(delay===30&&loss===8));
}
function set(delay,loss){$("fidc-delay").value=String(delay);$("fidc-loss").value=String(loss);render()}
$("fidc-delay").addEventListener("input",render);$("fidc-loss").addEventListener("input",render);
$("fidc-base").addEventListener("click",()=>set(10,2));$("fidc-stress").addEventListener("click",()=>set(30,8));
render();
})();