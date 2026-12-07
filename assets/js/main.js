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
function chips(id,f,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});cb();});});}
var GH=20,MN=30,DW=4;function pl(){$('pl-mv').textContent=MN;$('pl-dv').textContent=DW;var wk=MN*DW/60,w=Math.max(1,Math.ceil(GH/wk));$('pl-w').textContent=w;
 var ms=[[0.15,'Learn the basic tools and words'],[0.4,'First small project finished'],[0.7,'Practise the tricky parts'],[1,'Goal reached: '+GH+' focused hours']];$('pl-l').innerHTML=ms.map(function(m,i){return '<li style="animation-delay:'+(i*80)+'ms"><b>Week '+Math.max(1,Math.round(w*m[0]))+'</b> &middot; '+m[1]+'</li>';}).join('');}
if($('pl-w')){chips('pl-g',function(v){GH=+v;},pl);$('pl-m').addEventListener('input',function(){MN=+this.value;pl();});$('pl-d').addEventListener('input',function(){DW=+this.value;pl();});pl();}
var L=25,LEFT=1500,TOT=1500,TM=null,BR=false,R=0;function f2(s){return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2);}
function draw(){$('fc-t').textContent=f2(LEFT);$('fc-arc').style.strokeDashoffset=603*(1-LEFT/TOT);}
function reset(){clearInterval(TM);TM=null;BR=false;TOT=LEFT=L*60;$('fc-s').textContent='ready';$('fc-go').textContent='Start';$('fc-arc').style.stroke='#5B3FD9';$('fc-x').textContent='Goal: '+$('fc-g').value;draw();}
function tick(){LEFT--;draw();if(LEFT<=0){clearInterval(TM);TM=null;if(!BR){R++;$('fc-r').innerHTML=new Array(R+1).join('<i></i>');BR=true;TOT=LEFT=(R%4===0?15:5)*60;$('fc-s').textContent='break time';$('fc-arc').style.stroke='#B5E550';$('fc-go').textContent='Start break';$('fc-x').textContent='Nice work! Stand up, stretch and rest your eyes.';}else{BR=false;TOT=LEFT=L*60;$('fc-s').textContent='ready';$('fc-arc').style.stroke='#5B3FD9';$('fc-go').textContent='Start';$('fc-x').textContent='Ready for round '+(R+1)+'. Goal: '+$('fc-g').value;}draw();}}
if($('fc-t')){chips('fc-l',function(v){L=+v;},reset);$('fc-g').addEventListener('input',function(){if(!TM)$('fc-x').textContent='Goal: '+this.value;});$('fc-rs').addEventListener('click',reset);
 $('fc-go').addEventListener('click',function(){if(TM){clearInterval(TM);TM=null;this.textContent='Resume';$('fc-s').textContent='paused';return;}TM=setInterval(tick,1000);this.textContent='Pause';$('fc-s').textContent=BR?'resting':'focus';});reset();}
})();
