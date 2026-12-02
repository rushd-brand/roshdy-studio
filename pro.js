(function(){
if(window.__rsp)return;window.__rsp=1;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var WA=(window.__C&&window.__C.whatsapp)||'201101090427';
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var I={
 zoom:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>',
 x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 nx:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
 pv:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
 dl:'<svg viewBox="0 0 24 24"><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"/></svg>',
 wa:'<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 01-13.4 7.8L3 21l1.3-4.4A9 9 0 1121 12z"/></svg>',
 up:'<svg viewBox="0 0 24 24"><path d="M12 19V5m0 0l-6 6m6-6l6 6"/></svg>',
 grid:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
 flag:'<svg viewBox="0 0 24 24"><path d="M5 21V4m0 0h11l-2 4 2 4H5"/></svg>',
 cal:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
 user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
 chk:'<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>'
};
var CI={'all':I.grid,'حملات':I.flag,'حجز':I.cal,'مراجعات':I.chk,'تكريم':I.star,'بورتريه':I.user};
/* scroll progress + back to top */
var bar=document.createElement('div');bar.className='rsp-bar';document.body.appendChild(bar);
var up=document.createElement('button');up.className='rsp-up';up.setAttribute('aria-label','لفوق');up.innerHTML=I.up;document.body.appendChild(up);
up.onclick=function(){window.scrollTo({top:0,behavior:RM?'auto':'smooth'})};
var tk=0;function onS(){if(tk)return;tk=1;requestAnimationFrame(function(){tk=0;var h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')';up.classList.toggle('on',scrollY>700)})}
addEventListener('scroll',onS,{passive:true});onS();
/* gallery cards */
var wks=$$('.wk');
wks.forEach(function(w,i){
 var im=$('img',w),alt=im?im.alt:'',cat=w.dataset.c==='بورتريه'?'بورتريه وأغلفة':w.dataset.c;
 var n=String(i+1).padStart(2,'0');
 var ov=document.createElement('div');ov.className='rsp-ov';ov.innerHTML='<b></b><span class="rc">'+(CI[w.dataset.c]||I.grid)+'<i style="font-style:normal"></i></span>';
 $('b',ov).textContent=alt;$('i',ov).textContent=cat;
 var z=document.createElement('div');z.className='rsp-zoom';z.innerHTML=I.zoom;
 var no=document.createElement('div');no.className='rsp-no';no.textContent='#'+n;
 w.appendChild(ov);w.appendChild(z);w.appendChild(no);
 var sp=$('span',w);if(sp)sp.style.display='none';
 w.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var r=w.getBoundingClientRect();w.style.setProperty('--mx',(e.clientX-r.left)/r.width*100+'%');w.style.setProperty('--my',(e.clientY-r.top)/r.height*100+'%')});
});
if('IntersectionObserver' in window&&!RM){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target;el.style.setProperty('--k',(wks.indexOf(el)%6));el.classList.add('rsp-in');io.unobserve(el)}})},{threshold:.05});wks.forEach(function(w){io.observe(w)})}
/* filter icons + counts */
$$('#fl .fb').forEach(function(b){var f=b.dataset.f;var c=f==='all'?wks.length:wks.filter(function(w){return w.dataset.c===f}).length;b.insertAdjacentHTML('afterbegin',CI[f]||'');b.insertAdjacentHTML('beforeend','<span class="n">'+c+'</span>')});
/* lightbox */
var L=document.createElement('div');L.className='rsl';L.setAttribute('role','dialog');L.setAttribute('aria-modal','true');L.setAttribute('aria-label','معرض الأعمال');
L.innerHTML='<div class="rsl-bg"><div class="rsl-glow"></div></div><div class="rsl-top"><button class="rsl-b x" aria-label="إغلاق">'+I.x+'</button><div class="t"><b></b><span></span></div><a class="rsl-b dl" aria-label="تحميل" download>'+I.dl+'</a><button class="rsl-b zm" aria-label="تكبير">'+I.zoom+'</button></div><button class="rsl-b rsl-nav p" aria-label="السابق">'+I.pv+'</button><button class="rsl-b rsl-nav n" aria-label="التالي">'+I.nx+'</button><div class="rsl-stage"><img class="rsl-img" alt=""></div><div class="rsl-th"><div class="rsl-strip"></div><div class="rsl-cta"><a class="btn wa big" target="_blank" rel="noopener">'+I.wa+' اطلب تصميم بنفس الأسلوب</a></div></div>';
document.body.appendChild(L);
var img=$('.rsl-img',L),st=$('.rsl-stage',L),strip=$('.rsl-strip',L),glow=$('.rsl-glow',L),cur=0,vis=[],sc=1,tx=0,ty=0;
function setT(){img.style.transform='translate('+tx+'px,'+ty+'px) scale('+sc+')';img.classList.toggle('zoom',sc>1)}
function reset(){sc=1;tx=ty=0;setT()}
function build(){vis=$$('.wk').filter(function(w){return !w.classList.contains('hide')});strip.innerHTML='';vis.forEach(function(w,i){var b=document.createElement('button');b.setAttribute('aria-label',$('img',w).alt);var m=document.createElement('img');m.src=$('img',w).src;m.alt='';b.appendChild(m);b.onclick=function(){go(i)};strip.appendChild(b)})}
function go(i,first){cur=(i+vis.length)%vis.length;var s=$('img',vis[cur]);var show=function(){img.src=s.src;img.alt=s.alt;glow.style.backgroundImage='url('+s.src+')';img.classList.remove('sw');reset()};
 if(first||RM){show()}else{img.classList.add('sw');setTimeout(show,200)}
 var cat=vis[cur].dataset.c==='بورتريه'?'بورتريه وأغلفة':vis[cur].dataset.c;
 $('.t b',L).textContent=s.alt;$('.t span',L).textContent=cat+'  ·  '+(cur+1)+' / '+vis.length;
 var d=$('.dl',L);d.href=s.src;d.setAttribute('download','roshdy-studio-'+(cur+1)+'.webp');
 $('.rsl-cta .btn',L).href='https://wa.me/'+((window.__C&&window.__C.whatsapp)||WA)+'?text='+encodeURIComponent('أهلاً، عجبني تصميم «'+s.alt+'» في معرض الاستوديو وعايز تصميم بنفس الأسلوب');
 $$('button',strip).forEach(function(b,k){b.classList.toggle('on',k===cur)});var a=$('button.on',strip);if(a&&a.scrollIntoView)a.scrollIntoView({inline:'center',block:'nearest',behavior:RM?'auto':'smooth'});
 var nb=vis[(cur+1)%vis.length];if(nb){var pi=new Image();pi.src=$('img',nb).src}}
function open(w){if(window.__loadB)window.__loadB();build();var i=vis.indexOf(w);L.classList.add('on');document.body.style.overflow='hidden';go(i<0?0:i,true);$('.x',L).focus()}
function close(){L.classList.remove('on');document.body.style.overflow=''}
document.addEventListener('click',function(e){var w=e.target.closest&&e.target.closest('.wk');if(w&&!e.target.closest('.rsl')){e.preventDefault();e.stopImmediatePropagation();open(w)}},true);
document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.rsp-card');if(c){e.preventDefault();var w=wks[+c.dataset.k];if(w)open(w)}});
$('.x',L).onclick=close;$('.rsl-bg',L).onclick=close;st.onclick=function(e){if(e.target===st)close()};
$('.p',L).onclick=function(){go(cur-1)};$('.n',L).onclick=function(){go(cur+1)};
$('.zm',L).onclick=function(){if(sc>1)reset();else{sc=2.2;setT()}};
img.ondblclick=function(){if(sc>1)reset();else{sc=2.4;setT()}};
img.onclick=function(){if(sc===1){sc=2;setT()}};
addEventListener('keydown',function(e){if(!L.classList.contains('on'))return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')go(cur+1);else if(e.key==='ArrowRight')go(cur-1)});
/* drag + swipe + wheel */
var pd=null,moved=0;
st.addEventListener('pointerdown',function(e){pd={x:e.clientX,y:e.clientY,tx:tx,ty:ty};moved=0;st.setPointerCapture&&st.setPointerCapture(e.pointerId)});
st.addEventListener('pointermove',function(e){if(!pd)return;var dx=e.clientX-pd.x,dy=e.clientY-pd.y;moved=Math.max(moved,Math.abs(dx)+Math.abs(dy));if(sc>1){img.style.transition='none';tx=pd.tx+dx;ty=pd.ty+dy;setT()}});
st.addEventListener('pointerup',function(e){if(!pd)return;var dx=e.clientX-pd.x;img.style.transition='';if(sc===1&&Math.abs(dx)>60&&Math.abs(dx)>Math.abs(e.clientY-pd.y)){go(dx<0?cur+1:cur-1)}pd=null});
st.addEventListener('wheel',function(e){e.preventDefault();sc=Math.min(4,Math.max(1,sc*(e.deltaY<0?1.15:.87)));if(sc===1){tx=ty=0}setT()},{passive:false});
img.addEventListener('click',function(e){if(moved>6){e.stopImmediatePropagation()}},true);
/* home marquee of works */
var ex=$('#explore');
if(ex&&wks.length){
 var sec=document.createElement('section');sec.className='rsp-mq';sec.innerHTML='<div class="wrap"><span class="eyebrow">LATEST WORK</span><h2>آخر <span class="grad">شغلنا</span></h2></div><div class="rsp-track"></div><div class="rsp-mqcta"><a class="btn" href="#/works">شوف المعرض كامل ←</a></div>';
 ex.parentNode.insertBefore(sec,ex);
 var tr=$('.rsp-track',sec),filled=0;
 function fill(){if(filled)return;var ready=wks.filter(function(w){return $('img',w).src});if(ready.length<wks.length){return}filled=1;
  var cards=wks.map(function(w,k){var c=document.createElement('div');c.className='rsp-card';c.dataset.k=k;c.setAttribute('role','button');c.setAttribute('aria-label',$('img',w).alt);c.style.aspectRatio=(w.style.getPropertyValue('--ar')||'4/5').replace(/\s/g,'');var m=document.createElement('img');m.src=$('img',w).src;m.alt=$('img',w).alt;c.appendChild(m);return c});
  cards.forEach(function(c){tr.appendChild(c)});cards.forEach(function(c){var d=c.cloneNode(true);d.setAttribute('aria-hidden','true');tr.appendChild(d)})}
 var t=0;(function poll(){fill();if(!filled&&t++<60)setTimeout(poll,500)})();
 if('IntersectionObserver' in window){var o2=new IntersectionObserver(function(es){if(es[0].isIntersecting){if(window.__loadB)window.__loadB();o2.disconnect()}},{rootMargin:'400px'});o2.observe(sec)}
}
})();
