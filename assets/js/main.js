(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var C={t:5,b:3,l:2,d:1,s:2},MAX={t:15,b:10,l:6,d:8,s:6};
function cp(){['t','b','l','d','s'].forEach(function(k){$('cp-'+k).textContent=C[k];});var base=C.t*C.b+C.d,sh=Math.max(1,C.s),n=base*(1+C.l)*sh;$('cp-n').textContent=n;
 $('cp-s').textContent=(C.t+C.b+C.l+C.d+C.s)+' pieces make '+n+' outfit combinations, enough for '+(n>=30?'more than a month':n+' days')+' without repeating.';
 var gain={t:(C.b)*(1+C.l)*sh,b:C.t*(1+C.l)*sh,l:base*sh,d:(1+C.l)*sh,s:base*(1+C.l)},best=Object.keys(gain).sort(function(a,b){return gain[b]-gain[a];})[0],nm={t:'top',b:'bottom',l:'layer',d:'dress',s:'pair of shoes'};
 $('cp-t').textContent='Best next addition: one more '+nm[best]+', which adds '+gain[best]+' outfits.';var h='';['t','b','l','d','s'].forEach(function(k){h+='<i style="height:'+Math.max(6,C[k]/MAX[k]*100)+'%"></i>';});$('cp-b').innerHTML=h;}
if($('cp-n')){[].slice.call(document.querySelectorAll('#cp-in button')).forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.k;C[k]=Math.max(k==='d'||k==='l'?0:1,Math.min(MAX[k],C[k]+(+b.dataset.d)));cp();});});cp();}
var TX={w30:'Machine wash at up to 30°C on a normal cycle.',w40:'Machine wash at up to 40°C.',hand:'Hand wash only in lukewarm water; do not wring.',nobl:'Do not use bleach of any kind.',tum:'Tumble dry on a low heat setting.',notum:'Do not tumble dry; air dry instead.',flat:'Dry flat to keep the shape, away from direct heat.',iron1:'Iron on a low setting, up to 110°C, without steam if possible.',dry:'Can be professionally dry cleaned.'};
function lb(){var on=[].slice.call(document.querySelectorAll('#lb-s button.on')).map(function(b){return b.dataset.v;});$('lb-l').innerHTML=on.length?on.map(function(v){return '<li>'+TX[v]+'</li>';}).join(''):'<li>Tap a symbol to see what it means.</li>';
 $('lb-x').textContent=on.indexOf('hand')>-1||on.indexOf('flat')>-1?'This is a delicate piece: wash it with similar items and use a mild detergent.':on.indexOf('notum')>-1?'Hang it to dry straight away to reduce creases.':'When unsure, choose the cooler and gentler option.';}
if($('lb-l')){[].slice.call(document.querySelectorAll('#lb-s button')).forEach(function(b,k){if(k===0||k===3||k===7)b.classList.add('on');b.addEventListener('click',function(){b.classList.toggle('on');lb();});});lb();}
})();
(function(){var b=[].slice.call(document.querySelectorAll('.cv-sn-t button')),p=[].slice.call(document.querySelectorAll('.cv-sn-p'));b.forEach(function(x){x.addEventListener('click',function(){b.forEach(function(y){y.classList.toggle('on',y===x);});p.forEach(function(q){q.classList.toggle('on',q.dataset.s===x.dataset.s);});});});})();
