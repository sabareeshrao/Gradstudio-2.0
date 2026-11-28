(()=>{'use strict';
const $=id=>document.getElementById(id);
const picker=$('card-picker'), links=Array.from(picker.querySelectorAll('a'));
function syncPicker(){const active=links.find(a=>a.getAttribute('href')===location.hash);links.forEach(a=>{if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});$('picker-current').textContent=active?active.querySelector('.picker-title').textContent:'Choose an idea card'}
links.forEach(a=>a.addEventListener('click',()=>{picker.open=false;const target=$(a.hash.slice(1));if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true})}}));window.addEventListener('hashchange',syncPicker);syncPicker();
const emails=[["FREE prize!",true],["Free office lunch",false],["Claim your reward",true],["Project update",false],["Competition prize list",false]];
function updateRules(){const rule=document.querySelector('input[name="rule"]:checked').value;let correct=0;emails.forEach(([t,truth],i)=>{const pred=rule==='both'?/free|prize/i.test(t):t.toLowerCase().includes(rule),ok=pred===truth;correct+=Number(ok);const row=document.querySelector('[data-mail="'+i+'"]');row.querySelector('.prediction').textContent=pred?'Spam':'Inbox';const result=row.querySelector('.result');result.textContent=ok?'Correct':'Wrong';result.className='result '+(ok?'good':'bad')});const acc=correct/emails.length*100;$('rule-accuracy').textContent=acc+'%';$('rule-bar').style.width=acc+'%'}
document.querySelectorAll('input[name="rule"]').forEach(el=>el.addEventListener('change',updateRules));updateRules();
const x10=a=>42+(a-750)/1500*283,y10=v=>158-(v-150)/50*34;
function updateArea(){const area=Number($('area').value),price=100+.1*area,x=x10(area),y=y10(price);$('area-value').textContent=area.toLocaleString('en-US')+' ft²';$('area-equation').textContent='100 + 0.1('+area+') = '+price;$('area-price').textContent='$'+(price*1000).toLocaleString('en-US');$('area-guide').setAttribute('d','M'+x+' 158 V'+y+' H42');$('area-point').setAttribute('cx',x);$('area-point').setAttribute('cy',y);$('area-warning').hidden=area>=1000&&area<=2000}
$('area').addEventListener('input',updateArea);updateArea();
const train=[[10,200],[15,250],[20,300],[18,300]],x11=a=>40+(a-5)/17.5*285,y11=v=>151-(v-100)*.52;
let w=10,steps=0;
const error=()=>train.reduce((s,[x,y])=>s+(100+w*x-y)**2,0)/train.length;
function updateTrain(){const loss=error();$('slope').textContent='$'+(w*10).toFixed(2);$('loss').textContent=loss.toFixed(2);$('steps').textContent=steps;$('loss-bar').style.width=Math.max(0,Math.min(100,loss))+'%';$('training-line').setAttribute('d','M40 '+y11(100+w*5)+' L325 '+y11(100+w*22.5));train.forEach(([x,y],i)=>$('residual-'+i).setAttribute('d','M'+x11(x)+' '+y11(y)+' V'+y11(100+w*x)))}
$('train-step').addEventListener('click',()=>{const g=train.reduce((s,[x,y])=>s+2*x*(100+w*x-y),0)/train.length;w-=.001*g;steps++;updateTrain()});$('train-reset').addEventListener('click',()=>{w=10;steps=0;updateTrain()});updateTrain();
const tr=[[1,2],[2,6],[3,5],[4,9]],test=[[1.5,3],[2.5,5],[3.5,7]];
const predict=(m,x)=>m==='flat'?5.5:m==='line'?2*x:(x<=2?2+4*(x-1):x<=3?6-(x-2):5+4*(x-3));
const mae=(data,m)=>data.reduce((s,[x,y])=>s+Math.abs(predict(m,x)-y),0)/data.length;
function updateFit(){const m=document.querySelector('input[name="fit-model"]:checked').value;const points=[1,2,3,4].map(x=>[70+(x-1)*75,170-predict(m,x)*15]);$('fit-curve').setAttribute('d',points.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' '));$('fit-curve').setAttribute('stroke',m==='line'?'#16a34a':'#ef4444');$('fit-train').textContent=mae(tr,m).toFixed(2);$('fit-test').textContent=mae(test,m).toFixed(2);$('fit-explain').textContent=m==='flat'?'The model ignores important relationships.':m==='line'?'The model captures the underlying relationship and performs well on unseen data.':'The model perfectly matches training examples but performs worse on unseen data.'}
document.querySelectorAll('input[name="fit-model"]').forEach(el=>el.addEventListener('change',updateFit));updateFit();
})();