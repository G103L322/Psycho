(function(){
const num=s=>{const v=parseFloat(String(s||'').replace(',','.').replace(/[^0-9.\-]/g,''));return isFinite(v)?v:NaN};
function arcSvg(r){
 const lo=5,hi=30,cx=100,cy=100,R=80;
 const ok=!isNaN(r),fr=ok?Math.max(0,Math.min(1,(r-lo)/(hi-lo))):0,ang=Math.PI*(1-fr);
 const tx=(cx+R*Math.cos(ang)).toFixed(1),ty=(cy-R*Math.sin(ang)).toFixed(1);
 const d='M'+(cx-R)+' '+cy+'A'+R+' '+R+' 0 0 1 '+(cx+R)+' '+cy;
 return '<svg viewBox="0 0 200 112" aria-hidden="true"><path class="tk" d="'+d+'"/>'+(ok?'<path class="vv" d="'+d+'" pathLength="100" stroke-dasharray="'+(fr*100).toFixed(1)+' 200"/><circle class="th" cx="'+tx+'" cy="'+ty+'" r="9"/>':'')+'</svg>';
}
function sync(){
 const on=document.body.dataset.sty==='sos';
 document.querySelectorAll('.zc').forEach(z=>{
  let a=z.querySelector(':scope>.sosarc');
  if(!on){if(a)a.remove();return}
  const zh=z.querySelector(':scope>.zh');if(!zh)return;
  const zt=z.querySelector('.zt'),rb=z.querySelector('.zr b');
  const ts=zt?zt.textContent.trim():'',rs=rb?rb.textContent.trim():'';
  const k=ts+'|'+rs;
  if(!a){a=document.createElement('div');a.className='sosarc';zh.after(a)}
  if(a.dataset.k!==k){a.dataset.k=k;a.innerHTML=arcSvg(num(rs))+'<div class="ct"><b>'+(ts||'–')+'</b><small>'+(rs?'obiettivo '+rs:'')+'</small></div>'}
 });
}
let q=0;const sched=()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;try{sync()}catch(e){}})};
const root=document.getElementById('a');
if(root)new MutationObserver(sched).observe(root,{childList:true,subtree:true,characterData:true});
new MutationObserver(sched).observe(document.body,{attributes:true,attributeFilter:['data-sty']});
sched();
})();
