(()=>{
const country=[{"title": "tag us strange (banger at the kitchen table)", "src": "tag-us-strange.m4a", "time": "4:30"}, {"title": "unidentified - country", "src": "unidentified.m4a", "time": "3:16"}, {"title": "time loop - honky tonk", "src": "time-loop.m4a", "time": "4:21"}, {"title": "go wild \"call the hoes up\"", "src": "go-wild.m4a", "time": "2:16"}, {"title": "world is a sim (who coded this?)", "src": "world-is-a-sim.m4a", "time": "3:26"}, {"title": "you can keep that man", "src": "you-can-keep-that-man.m4a", "time": "3:44"}, {"title": "nerds only - nerdflex the remix", "src": "nerds-only.m4a", "time": "4:05"}, {"title": "we are the program", "src": "we-are-the-program.m4a", "time": "4:24"}, {"title": "neverland - country", "src": "neverland.m4a", "time": "2:54"}];
const fall=[{"title": "haunting my socials", "src": "haunting-my-socials.m4a", "time": "3:30"}, {"title": "fall is a spell (heart full of weird)", "src": "fall-is-a-spell.m4a", "time": "3:58"}, {"title": "spooky season (cozy autumn town)", "src": "spooky-season.m4a", "time": "2:52"}, {"title": "witchy season (autumn amen)", "src": "witchy-season.m4a", "time": "2:43"}];
class Album extends HTMLElement {
 connectedCallback(){
 if(this.audio)return;
 const tracks=this.hasAttribute('fall')?fall:country;
 const root=this.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 :host{display:block;width:100%;background:#101830;color:#fff5df;font:15px/1.45 system-ui;text-align:left;border-radius:14px;padding:14px 12px;box-sizing:border-box;min-width:0}
 strong{display:block;font:22px/1.2 Georgia,serif;margin:6px 0 14px}
 small{color:#ffc790;letter-spacing:.12em;text-transform:uppercase;font-size:11px}
 audio{box-sizing:border-box;min-width:0;width:100%;display:block;margin-bottom:12px}
 button{font:inherit;display:grid;align-items:center;width:100%;text-align:left;background:none;color:inherit;grid-template-columns:24px minmax(0,1fr) auto;gap:8px;border:none;border-top:1px solid #ffffff26;cursor:pointer;padding:11px 3px;min-height:46px}
 button:hover,button[aria-current=true]{color:#ffcb99;background:#ffc07b12}
 button:focus-visible{outline:2px solid #ffcd9c}
 b,time{font-size:12px;font-weight:500;font-variant-numeric:tabular-nums;color:#b9cbe8}
 :host([fall]){background:linear-gradient(145deg,#91441f,#552813);color:#fff7ea}
 :host([fall]) :is(b,time,small){color:#ffe1b9}
 :host([fall]) button:is(:hover,[aria-current=true]){color:#fff4ce;background:#ffbe752b}
 :host([fall]) audio{color-scheme:light;background:#ffdfb4;border-radius:28px}
 :host([fall]) audio::-webkit-media-controls-panel{background:#ffdfb4}
 </style><small>${tracks===fall?'4 tracks · pop jazz':'9 tracks · trap honky tonk'}</small><strong aria-live="polite"></strong><audio controls preload="none"></audio><div role="group" aria-label="Album tracks">${tracks.map((t,i)=>'<button type="button"><b>'+String(i+1).padStart(2,'0')+'</b><span>'+t.title+'</span><time>'+t.time+'</time></button>').join('')}</div><div role="status"></div>`;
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
 audio.onplay=()=>{document.querySelectorAll("bree-album").forEach(el=>{if(el!==this)el.audio?.pause()});document.querySelectorAll('audio').forEach(a=>a.pause());draw()};
 audio.onpause=draw;
 select(0)
 }
 disconnectedCallback(){this.audio?.pause()}
}
customElements.define('bree-album',Album);
document.addEventListener('play',e=>{if(e.target instanceof HTMLAudioElement)document.querySelectorAll('bree-album').forEach(a=>a.audio?.pause())},true);
document.addEventListener('close',e=>{if(e.target instanceof HTMLDialogElement){e.target.querySelectorAll('audio,bree-album').forEach(a=>(a.audio||a).pause())}},true)
})();
