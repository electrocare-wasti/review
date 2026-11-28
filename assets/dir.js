(function(){var G=window.GID,PH=window.PH,all=[],S=[],M='',C={},shown=0,cur=[],N=30;
var $=function(i){return document.getElementById(i)};
function f(n){return n.toLocaleString('en-US')}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
fetch('/review/data/'+G+'.json').then(function(r){return r.json()}).then(function(d){all=d.i;S=d.s;M=d.m;C=d.c;
var tp={};all.forEach(function(x){tp[x[11]]=(tp[x[11]]||0)+1});var fcs=$('fc');Object.keys(tp).sort().forEach(function(t){var o=document.createElement('option');o.value=t;o.textContent=t+' ('+tp[t]+')';fcs.appendChild(o)});var br={};all.forEach(function(x){if(x[1])br[x[1]]=(br[x[1]]||0)+1});
Object.keys(br).sort().forEach(function(b){var o=document.createElement('option');o.value=b;o.textContent=b+' ('+br[b]+')';$('fb').appendChild(o)});
['q','fb','fc','pmin','pmax','fs'].forEach(function(i){var e=$(i);if(e)e.addEventListener(i=='q'||i=='pmin'||i=='pmax'?'input':'change',run)});
$('more').addEventListener('click',draw);run()});
function run(){var q=$('q').value.trim().toLowerCase(),b=$('fb').value,c=$('fc')?$('fc').value:'',mn=+$('pmin').value||0,mx=+$('pmax').value||1e12,s=$('fs').value;
cur=all.filter(function(x){return(!b||x[1]==b)&&(!c||x[11]==c)&&x[4]>=mn&&x[4]<=mx&&(!q||(x[1]+' '+x[2]+' '+x[3]+' '+x[13]).toLowerCase().indexOf(q)>-1)});
if(s=='pa')cur.sort(function(a,b){return a[4]-b[4]});else if(s=='pd')cur.sort(function(a,b){return b[4]-a[4]});
$('list').innerHTML='';shown=0;$('cnt').textContent=f(cur.length)+' منتج من '+f(all.length)+' · الأسعار: '+M;draw()}
function draw(){var l=$('list'),h='',e=Math.min(shown+N,cur.length);
for(var i=shown;i<e;i++){var x=cur[i],sp=[];if(x[6])sp.push(x[6]+' لتر');if(x[7])sp.push(x[7]+' كجم');if(x[8])sp.push(x[8]+' حصان');
var im=x[12]?(x[12].indexOf('http')==0?x[12]:'https://f.nooncdn.com/p/'+x[12]+'?width=240'):PH;h+='<a class="pc" href="/review/p/'+x[0]+'.html"><img src="'+im+'" alt="" width="96" height="96" loading="lazy" referrerpolicy="no-referrer" '+(x[12]?'class="ri" onerror="this.onerror=null;this.src=\''+PH+'\'"':'')+'><div class="pad">'+(x[1]?'<span class="br">'+esc(x[1])+'</span>':'')+'<h3>'+esc(x[3])+'</h3><div class="sp">'+esc(CATl(x))+(sp.length?' · '+sp.join(' · '):'')+'</div>'+(x[5]>x[4]?'<div class="wasp">'+f(x[5])+' ج.م</div>':'')+'<div class="pl"><b>'+f(x[4])+' ج.م</b><span>'+(x[10]?'تقديري · ':'')+esc(S[x[9]])+' · '+esc(M)+'</span></div></div></a>'}
l.insertAdjacentHTML('beforeend',h);shown=e;$('more').hidden=shown>=cur.length}
function CATl(x){return x[11]}
})();
