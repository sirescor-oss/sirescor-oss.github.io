/* Versión de prueba en la web de los juegos del búho: tras unas partidas ganadas invita a descargar la app gratis */
(function(){
var S=document.currentScript,APP=S.dataset.app,IOS=S.dataset.ios,NAME=S.dataset.name||'';
var IOS_LIVE=false;/* poner true cuando Apple apruebe las apps */
var FREE=4,MAX=8;
var GP='https://play.google.com/store/apps/details?id='+APP+'&referrer=utm_source%3Dweb%26utm_medium%3Ddemo';
var AS='https://apps.apple.com/app/id'+IOS;
function n(){try{return +localStorage.getItem('demoWins')||0}catch(e){return 0}}
function setn(v){try{localStorage.setItem('demoWins',String(v))}catch(e){}}
var ios=/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)&&'ontouchend' in document;
function css(){if(document.getElementById('demoCss'))return;var s=document.createElement('style');s.id='demoCss';s.textContent=
'.dmo{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(20,10,40,.72);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;animation:dmF .3s}'+
'.dmo .bx{width:min(100%,420px);background:linear-gradient(180deg,#FFF9EC,#FFEFCC);color:#2A1E10;border-radius:26px;padding:22px 20px 18px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.4);animation:dmU .45s cubic-bezier(.2,1.4,.4,1)}'+
'.dmo img{width:96px;height:96px;object-fit:contain;animation:dmB 2.4s ease-in-out infinite}'+
'.dmo h2{margin:6px 0 6px;font-size:1.45rem;line-height:1.2}.dmo p{margin:0 0 14px;color:#6B5434;font-size:1rem;line-height:1.4}'+
'.dmo ul{text-align:left;margin:0 auto 16px;padding:0;list-style:none;display:inline-block;font-size:.98rem}.dmo li{margin:4px 0}'+
'.dmo a.gp,.dmo a.as{display:block;margin:8px 0;padding:14px 16px;border-radius:999px;font-weight:900;font-size:1.05rem;text-decoration:none;color:#fff;background:linear-gradient(180deg,#8A5CF0,#6236C9);box-shadow:0 4px 0 #43218F}'+
'.dmo a.as{background:linear-gradient(180deg,#333,#111);box-shadow:0 4px 0 #000}'+
'.dmo .soon{font-size:.9rem;color:#7A6446;margin:6px 0}'+
'.dmo button{margin-top:6px;border:0;background:none;color:#6B5434;font:inherit;font-size:.95rem;text-decoration:underline;cursor:pointer;padding:8px}'+
'@keyframes dmF{from{opacity:0}}@keyframes dmU{from{transform:translateY(30px) scale(.95);opacity:0}}@keyframes dmB{0%,100%{transform:rotate(0)}30%{transform:rotate(-7deg) translateY(-3px)}60%{transform:rotate(6deg)}}';
document.head.appendChild(s)}
function gate(force){var w=n();css();var end=w>=MAX;
 var o=document.createElement('div');o.className='dmo';
 o.innerHTML='<div class="bx"><img src="buho.png" alt=""><h2>'+(end?'¡Te has ganado la app completa!':'¿Te está gustando?')+'</h2><p>'+(end?'Has terminado la versión de prueba. Sigue jugando gratis en tu móvil:':'Descarga '+NAME+' gratis y juega sin límites:')+'</p>'+
 '<ul><li>♾️ Niveles infinitos</li><li>📶 Sin conexión, donde quieras</li><li>⭐ Tienda de Lumo, regalos y retos diarios</li></ul>'+
 (ios&&IOS_LIVE?'<a class="as" href="'+AS+'" target="_blank" rel="noopener"> Descargar en App Store</a>':'')+
 '<a class="gp" href="'+GP+'" target="_blank" rel="noopener">▶ Descargar en Google Play</a>'+
 (IOS_LIVE?(ios?'':'<a class="as" href="'+AS+'" target="_blank" rel="noopener"> App Store (iPhone y iPad)</a>'):'<div class="soon">Muy pronto también en iPhone y iPad</div>')+
 (end?'<button class="bk">Volver a los juegos del búho</button>':'<button class="cn">Seguir jugando un poco más</button>')+'</div>';
 document.body.appendChild(o);
 var c=o.querySelector('.cn');if(c)c.onclick=function(){o.remove()};
 var b=o.querySelector('.bk');if(b)b.onclick=function(){location.href='../../'}}
function hook(){if(!window.LREC||LREC.__demo)return !!(window.LREC&&LREC.__demo);var orig=LREC.slot;LREC.slot=function(){var w=n()+1;setn(w);var r=orig.apply(this,arguments);if(w>=FREE&&(w===FREE||w>=MAX||w===FREE+2))setTimeout(gate,1600);return r};LREC.__demo=true;return true}
if(!hook())window.addEventListener('load',hook);
window.DEMO={gate:gate};
})();
