(()=>{
const tracks=[{"title": "tag us strange (banger at the kitchen table)", "src": "tag-us-strange.m4a", "time": "4:31"}, {"title": "neverland (country)", "src": "neverland.m4a", "time": "2:54"}, {"title": "we are the program", "src": "we-are-the-program.m4a", "time": "4:24"}, {"title": "nerds only (nerdflex)", "src": "nerds-only.m4a", "time": "4:06"}, {"title": "you can keep that man", "src": "you-can-keep-that-man.m4a", "time": "3:44"}, {"title": "world is a sim (who coded this?)", "src": "world-is-a-sim.m4a", "time": "3:26"}, {"title": "go wild “call the hoes up”", "src": "go-wild.m4a", "time": "2:16"}, {"title": "time loop (honkytonk)", "src": "time-loop.m4a", "time": "4:22"}, {"title": "unidentified (country)", "src": "unidentified.m4a", "time": "3:17"}];
class Album extends HTMLElement {
 connectedCallback(){
 if(this.audio)return;
 const root=this.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 :host{display:block;background:#101830;color:#fff5df;font:15px/1.45 system-ui;text-align:left;border-radius:14px;padding:16px;box-sizing:border-box;min-width:0}
 strong{display:block;font:22px/1.2 Georgia,serif;margin:6px 0 14px}
 small{color:#ffc790;letter-spacing:.12em;text-transform:uppercase;font-size:11px}
 audio{width:100%;display:block;margin-bottom:12px}
 button{font:inherit;display:grid;align-items:center;width:100%;text-align:left;background:none;color:inherit;grid-template-columns:24px 1fr auto;gap:8px;border:none;border-top:1px solid #ffffff26;cursor:pointer;padding:11px 3px;min-height:46px}
 button:hover,button[aria-current=true]{color:#ffcb99;background:#ffc07b12}
 button:focus-visible{outline:2px solid #ffcd9c}
 b,time{font-size:12px;font-weight:500;font-variant-numeric:tabular-nums;color:#b9cbe8}
 </style><small>9 tracks · trap honky-tonk build</small><strong aria-live="polite"></strong><audio controls preload="none"></audio><div role="group" aria-label="Album tracks">${tracks.map((t,i)=>'<button type="button"><b>'+String(i+1).padStart(2,'0')+'</b><span>'+t.title+'</span><time>'+t.time+'</time></button>').join('')}</div><div role="status"></div>`;
 const audio=this.audio=root.querySelector('audio'),buttons=[...root.querySelectorAll('button')],status=root.querySelector('[role=status]');
 let index=0;
 function draw(){
  buttons.forEach((b,i)=>{const current=i===index,playing=current&&!audio.paused;b.setAttribute('aria-current',String(current));b.setAttribute('aria-label',(playing?'Pause ':'Play ')+tracks[i].title);b.firstChild.textContent=current?(playing?'Ⅱ':'▶'):String(i+1).padStart(2,'0')});
 }
 function select(i){
  index=i;status.textContent='';audio.src=tracks[i].src;audio.setAttribute('aria-label',tracks[i].title);root.querySelector('strong').textContent=tracks[i].title;draw()
 }
 function play(){audio.play().catch(e=>{if(e.name!=='AbortError')status.textContent='Press play to retry or choose another track.'})}
 buttons.forEach((b,i)=>b.onclick=()=>{if(i!==index)select(i);else if(!audio.paused){audio.pause();return}play()});
 audio.onended=()=>{if(index+1<tracks.length){select(index+1);play()}};
 audio.onplay=()=>{document.querySelectorAll('audio').forEach(a=>a.pause());draw()};
 audio.onpause=draw;
 select(0)
 }
 disconnectedCallback(){this.audio?.pause()}
}
customElements.define('bree-album',Album);
document.addEventListener('play',e=>{if(e.target instanceof HTMLAudioElement)document.querySelectorAll('bree-album').forEach(a=>a.audio?.pause())},true);
document.addEventListener('close',e=>{if(e.target instanceof HTMLDialogElement){e.target.querySelectorAll('audio,bree-album').forEach(a=>(a.audio||a).pause())}},true)
})();
