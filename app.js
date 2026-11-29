(function(){
var M={Coffee:[['Espresso',30],['Latte',55],['Cappuccino',55],['Iced coffee',60]],Food:[['Croissant',40],['Sandwich',85],['Cheesecake',70]],Drinks:[['Water',10],['Orange juice',45],['Lemonade',40]]};
var tab='Coffee',o={},K='pos-demo-v1',H=JSON.parse(localStorage.getItem(K)||'[]');
function $(i){return document.getElementById(i)}function f(n){return n.toFixed(2)+' EGP'}
function tabs(){$('tabs').innerHTML='';Object.keys(M).forEach(function(t){var b=document.createElement('button');b.textContent=t;b.className=t===tab?'on':'';b.onclick=function(){tab=t;tabs();prod()};$('tabs').appendChild(b)})}
function prod(){$('prod').innerHTML='';M[tab].forEach(function(p){var d=document.createElement('div');d.className='it';var b=document.createElement('b');b.textContent=p[0];var s=document.createElement('span');s.textContent=f(p[1]);d.append(b,s);d.onclick=function(){o[p[0]]=o[p[0]]||{p:p[1],q:0};o[p[0]].q++;draw()};$('prod').appendChild(d)})}
function total(){var s=0;Object.keys(o).forEach(function(k){s+=o[k].p*o[k].q});return s}
function draw(){$('lines').innerHTML='';Object.keys(o).forEach(function(k){var r=document.createElement('div');r.className='ln';var s=document.createElement('span');s.textContent=k;var m=document.createElement('button');m.textContent='-';m.onclick=function(){if(--o[k].q<=0)delete o[k];draw()};var q=document.createElement('b');q.textContent=o[k].q;var a=document.createElement('button');a.textContent='+';a.onclick=function(){o[k].q++;draw()};var t=document.createElement('span');t.style.textAlign='right';t.textContent=f(o[k].p*o[k].q);r.append(s,m,q,a,t);$('lines').appendChild(r)});
var s=total();$('sub').textContent=f(s);$('tax').textContent=f(s*.14);$('tot').textContent=f(s*1.14);
$('hist').innerHTML='';H.slice(-5).reverse().forEach(function(h){var d=document.createElement('div');d.className='h';d.textContent='#'+h.n+' '+h.m+' '+f(h.t);$('hist').appendChild(d)});$('rev').textContent=f(H.reduce(function(a,h){return a+h.t},0))}
function pay(m){var s=total();if(!s)return;H.push({n:H.length+1,m:m,t:s*1.14});localStorage.setItem(K,JSON.stringify(H));o={};draw()}
$('cash').onclick=function(){pay('cash')};$('card').onclick=function(){pay('card')};$('clr').onclick=function(){o={};draw()};tabs();prod();draw()})();
