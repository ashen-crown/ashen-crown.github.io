'use strict';
(() => {

const {cast,bosses,shots}=JSON.parse(document.getElementById('lore').textContent);
const art={
 "emblem": "/img/home-0101/emblem.webp",
 "hero-bg": "/img/home-0101/hero-bg.webp",
 "gate": "/img/home-0101/gate.webp",
 "field": "/img/home-0101/field.webp",
 "dragon-alt": "/img/home-0101/dragon-alt.webp",
 "k-card": "/img/home-0101/k-card.webp",
 "raid-nirgal": "/img/home-0101/raid-nirgal.webp",
 "raid-void": "/img/home-0101/raid-void.webp",
 "unit-baikan": "/img/home-0101/unit-baikan.webp",
 "face-baikan": "/img/home-0101/face-baikan.webp",
 "unit-aurelia": "/img/home-0101/unit-aurelia.webp",
 "face-aurelia": "/img/home-0101/face-aurelia.webp",
 "unit-evelyn": "/img/home-0101/unit-evelyn.webp",
 "face-evelyn": "/img/home-0101/face-evelyn.webp",
 "unit-morga": "/img/home-0101/unit-morga.webp",
 "face-morga": "/img/home-0101/face-morga.webp",
 "unit-eila": "/img/home-0101/unit-eila.webp",
 "face-eila": "/img/home-0101/face-eila.webp",
 "s1-raid-1": "/img/s1-raid-1.webp",
 "shot-summon": "/img/home-0101/shot-summon.webp",
 "s1-party": "/img/s1-party.webp",
 "shot-forge": "/img/home-0101/shot-forge.webp",
 "s1-crown": "/img/s1-crown.webp",
 "s1-daily-dungeon": "/img/s1-daily-dungeon.webp",
 "auto-clash": "/img/home-0101/auto-clash.webp",
 "s1-sanctuary-1-v2": "/img/s1-sanctuary-1-v2.webp",
 "s1-lobby-mira": "/img/s1-lobby-mira.webp",
 "s1-territory-map": "/img/s1-territory-map.webp"
};
const english=document.documentElement.lang==='en';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const paint=(img,src,alt)=>{img.classList.remove('change');img.src=art[src];img.alt=alt;void img.offsetWidth;img.classList.add('change')};
const nav=$('.top'),menu=$('.menu');
function openMenu(v){nav.classList.toggle('open',v);menu.setAttribute('aria-expanded',String(v))}
menu.onclick=()=>openMenu(!nav.classList.contains('open'));document.addEventListener('click',e=>{if(!menu.contains(e.target))openMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){openMenu(false);menu.focus()}});
let ticking=false;function mark(){nav.classList.toggle('stuck',scrollY>30);let active='';for(let a of all('.nav a[href^="#"]')){let section=$(a.hash);if(section.getBoundingClientRect().top<innerHeight*.45)active=a.hash}for(let a of all('.nav a[href^="#"]')){if(active===a.hash)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}ticking=false}
window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(mark);ticking=true}},{passive:true});let lastWidth=innerWidth;window.addEventListener('resize',()=>{if(innerWidth!==lastWidth){openMenu(false);lastWidth=innerWidth}mark()});mark();
function choose(type,onSelect){
 const opts=all('[data-'+type+']');
 opts.forEach((b,idx)=>{b.onclick=()=>{opts.forEach(el=>el.setAttribute('aria-pressed',el===b));onSelect(idx)};b.onkeydown=e=>{let next=e.key==='ArrowLeft'?idx-1:e.key==='ArrowRight'?idx+1:e.key==='Home'?0:e.key==='End'?opts.length-1:null;if(next===null)return;e.preventDefault();let target=opts[(next+opts.length)%opts.length];target.focus({preventScroll:true});target.click()}})
}
choose('cast',i=>{let [key,name,job,history]=cast[i];$('#character').dataset.id=key;paint($('#character'),'unit-'+key,name);$('#member').textContent=name;$('#job').textContent=job;$('#story').textContent=history});
choose('boss',i=>{let [key,name,area,event,story,unlock]=bosses[i];$('#unlock').textContent=unlock;$('#raid').dataset.foe=i;paint($('#bossArt'),key,name+(english?' artwork':' 원화'));$('.place').textContent=area;$('#event').textContent=event;$('#legend').textContent=story});
let current=0;const zoom=$('#lightbox');
function showShot(i){current=(i+shots.length)%shots.length;let [key,name,head,story]=shots[current];let alt=name+(english?' screenshot':' 실제 게임 화면');paint($('#screen'),key,alt);$('#headline').textContent=head;$('#summary').textContent=story;all('.counter').forEach(t=>t.textContent=(current+1)+' / '+shots.length);all('[data-slide]').forEach((b,j)=>b.setAttribute('aria-pressed',j===current));if(zoom.open){paint($('#large'),key,alt);$('#lightlabel').textContent=name}}
choose('slide',showShot);all('[data-shift]').forEach(b=>b.onclick=()=>showShot(current+Number(b.dataset.shift)));
$('#magnify').onclick=()=>{zoom.showModal();showShot(current)};$('#dismiss').onclick=()=>zoom.close();zoom.addEventListener('click',e=>{if(e.target===zoom){let r=zoom.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)zoom.close()}});
zoom.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();showShot(current+(e.key==='ArrowRight'?1:-1))}};
for(let el of [$('#screen'),$('#large')]){let start;el.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});el.addEventListener('touchend',e=>{if(!start)return;let x=e.changedTouches[0].clientX-start.clientX,y=e.changedTouches[0].clientY-start.clientY;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.6){if(e.cancelable)e.preventDefault();showShot(current+(x<0?1:-1))}start=null},{passive:false})}

const notice=$('.consent');
if(notice)$('#top').after(notice);
const marketing=[...new URLSearchParams(location.search)].filter(([name])=>name.startsWith('utm_'));
if(marketing.length){
 const campaign='?'+new URLSearchParams(marketing);
 all('a[href="/play/"], a[href="/en/"], a[href="/"]').forEach(a=>a.search=campaign);
}
all('[data-track]').forEach(el=>el.addEventListener('click',()=>window.acTrack?.('cta_click',{place:el.dataset.track})));
all('[data-platform]').forEach(el=>el.onclick=()=>{$('#input-platform').selectedIndex=Number(el.dataset.platform)});
const signup=$('#playtest-form'), send=$('#submit-btn'), label=send.textContent;
signup.addEventListener('submit',e=>{
 if(send.disabled||$('#playtest-form [name="_honey"]').value){e.preventDefault();return}
 if(!signup.reportValidity()){e.preventDefault();return}
 window.acTrack?.('generate_lead',{form:'playtest'});
 send.disabled=true;send.setAttribute('aria-busy','true');send.textContent=english?'Sending…':'신청 중…';
});
window.addEventListener('pageshow',()=>{send.disabled=false;send.removeAttribute('aria-busy');send.textContent=label});
const copy=$('#copy-email-btn');
copy.onclick=async()=>{
 try{await navigator.clipboard.writeText('ashencrown.support@gmail.com');copy.textContent=english?'Copied':'복사됨'}
 catch{const range=document.createRange();range.selectNodeContents(copy.previousElementSibling);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);copy.textContent=english?'Select and copy':'선택한 주소 복사'}
};

})();
