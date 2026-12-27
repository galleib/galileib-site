(function(){
/* כתובת המייל שאליה יישלחו הפניות. להחליף כאן, במקום אחד בלבד */
var EMAIL="info@galileib.com";
var f=document.getElementById("cf");if(!f)return;
var msg=document.getElementById("cmsg"),btn=f.querySelector("button");
f.addEventListener("submit",function(e){
 e.preventDefault();
 if(f.elements["website"].value)return;
 if(EMAIL.indexOf("@")<0){msg.textContent="הטופס עדיין לא מחובר לכתובת מייל.";msg.className="cmsg err";return}
 btn.disabled=true;msg.textContent="שולחים...";msg.className="cmsg";
 fetch("https://formsubmit.co/ajax/"+encodeURIComponent(EMAIL),{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},
  body:JSON.stringify({"שם":document.getElementById("cn").value,"טלפון":document.getElementById("cp").value,"עמוד":location.pathname,"_subject":"פנייה חדשה מהאתר","_captcha":"false","_template":"table"})})
 .then(function(r){if(!r.ok)throw 0;return r.json()})
 .then(function(){f.reset();msg.textContent="תודה! קיבלנו את פרטיך ונחזור אליך בהקדם.";msg.className="cmsg ok"})
 .catch(function(){msg.textContent="משהו השתבש בשליחה. אפשר לנסות שוב או לפנות אלינו בוואטסאפ.";msg.className="cmsg err"})
 .then(function(){btn.disabled=false});
});
})();
(function(){function f(){var c=document.querySelector('.crow .c'),l=document.querySelector('.clogo');if(!c||!l||window.innerWidth<=860){if(l)l.style.removeProperty('--lg');return}l.style.setProperty('--lg',c.offsetHeight+'px')}window.addEventListener('load',f);window.addEventListener('resize',f);f()})();
(function(){var v=document.querySelectorAll('video[autoplay]');if(!v.length)return;var rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(rm)return;function p(x){var r=x.play();if(r&&r.catch)r.catch(function(){})}if('IntersectionObserver' in window){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)p(e.target);else e.target.pause()})},{threshold:.2});v.forEach(function(x){x.muted=true;o.observe(x)})}else v.forEach(p)})();
;(function(){var c=document.querySelector('.anav .anc a[aria-current]');if(c&&c.parentNode){var p=c.parentNode;p.scrollLeft=c.offsetLeft-p.clientWidth/2+c.clientWidth/2-(p.offsetLeft||0)}})();
;(function(){var dds=document.querySelectorAll('.abar .dd>a');if(!dds.length)return;
function mob(){return window.matchMedia('(max-width:860px)').matches}
function closeAll(){document.querySelectorAll('.abar .dd.open').forEach(function(d){d.classList.remove('open');d.querySelector('ul').removeAttribute('style')})}
dds.forEach(function(a){var u=a.parentNode.querySelector('ul');var li=document.createElement('li');li.className='allc';li.innerHTML='<a href="'+a.getAttribute('href')+'">לכל המאמרים בקטגוריה ←</a>';u.insertBefore(li,u.firstChild);
a.addEventListener('click',function(e){if(!mob())return;e.preventDefault();var d=a.parentNode,was=d.classList.contains('open');closeAll();if(!was){d.classList.add('open');var r=d.parentNode.getBoundingClientRect();u.style.cssText='display:block;position:fixed;top:'+r.bottom+'px;left:12px;right:12px;min-width:0;max-width:none;max-height:60vh;overflow:auto'}})});
document.addEventListener('click',function(e){if(!e.target.closest('.abar'))closeAll()});
window.addEventListener('scroll',closeAll,{passive:true})})();
/* סרטונים שמתנגנים לבד: כפתור עצירה, וכיבוד "הפחתת תנועה" */
(function(){
var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function vids(){return [].slice.call(document.querySelectorAll("video[autoplay]:not([controls])"))}
function setup(){
 var vs=vids();if(!vs.length||document.documentElement.getAttribute("data-vp"))return;
 document.documentElement.setAttribute("data-vp","1");
 if(rm)vs.forEach(function(v){v.removeAttribute("autoplay");v.pause()});
 if(vs.length>3){
  var bl=document.querySelector(".bl"),b=document.createElement("button");b.type="button";b.className="vpbg";
  var on=!rm;function lab(){b.textContent=on?"עצירת כל הסרטונים בעמוד":"הפעלת הסרטונים בעמוד";b.setAttribute("aria-pressed",String(!on))}
  lab();b.onclick=function(){on=!on;vids().forEach(function(v){on?v.play():v.pause()});lab()};
  if(bl&&bl.parentNode)bl.parentNode.insertBefore(b,bl);else document.body.insertBefore(b,document.body.firstChild);
 }else{
  vs.forEach(function(v){
   if(v.classList.contains("loopvid")&&v.parentNode.querySelector(".pv"))return;
   var p=v.parentNode;if(getComputedStyle(p).position==="static")p.style.position="relative";
   var b=document.createElement("button");b.type="button";b.className="vpb";
   function lab(){var pl=!v.paused;b.textContent=pl?"\u275A\u275A":"\u25B6";b.setAttribute("aria-label",pl?"עצירת הסרטון":"הפעלת הסרטון")}
   v.addEventListener("play",lab);v.addEventListener("pause",lab);lab();
   b.onclick=function(){v.paused?v.play():v.pause()};p.appendChild(b);
  });
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setup);else setup();
})();
