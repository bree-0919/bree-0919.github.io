const $=s=>document.querySelector(s);const panel=$('#panel'),body=$('#panel-body');let projects=[],currentCategory=null,returnFocus=null;
const categories={research:{title:'Research',lead:'Questions about minds, media, sleep, sensory environments, and human flourishing.',match:p=>p.focuses.includes('research')},music:{title:'Music',lead:'Original music, creative process, and inquiry into sound and sensory experience.',match:p=>p.focuses.includes('music')},digital:{title:'Digital media',lead:'Exploring how media and technology shape experience through research, measurement, data, and creative experimentation.',match:p=>p.focuses.includes('digital')},future:{title:'Portfolio',lead:'Research, writing, and creative technology in one collection.',match:()=>true}};
const thumbnailSource=file=>file==='night-portfolio-4x.jpg'?'portfolio-world-preview.webp':/^(?:cover[0-5]\.jpg|fall-cover\.jpg|vancouver-portrait\.jpeg)$/.test(file)?file.replace(/\.jpe?g$/,'.webp'):file;
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function show(html,back=false){document.documentElement.classList.remove('portfolio-view');document.documentElement.classList.add('view-open');landscape.inert=true;closeMenu();if(!panel.open){returnFocus=$('#portfolio-menu').contains(document.activeElement)?$('#explore-menu'):document.activeElement;panel.show()}body.innerHTML=html;$('#back').hidden=!back;panel.scrollTop=0;$('#close').focus({preventScroll:true});updateZoomControls()}
function label(p){return p.kind||p.type}
function sourceLink(f){return `<a class="work-source" href="${safe(f.url)}" ${f.format==='DOCX'?'download':'target="_blank" rel="noopener"'}>${safe(f.label)}<small>${safe(f.format)} · ${safe(f.sizeLabel)}</small></a>`}
function rows(items){return items.map(p=>{const first=p.files.find(f=>f.format==='PDF'||f.format==='HTML')||p.files[0];return `<article class="work-card"><a class="work-card-main" href="${safe(p.detailUrl)}"><figure><img src="${safe(thumbnailSource(p.thumbnail))}" alt="Artwork for ${safe(p.title)}" loading="lazy" width="1200" height="750"></figure><div class="work-card-copy"><p class="work-meta">${safe(p.date)} · ${safe(p.kind)}</p><h3>${safe(p.title)}</h3><p>${safe(p.description)}</p><span class="work-details">Project details</span></div></a></article>`}).join('')}
function bind(){}
function connections(key){
 const booking=`<details name="connect" style="margin:0;border-bottom:1px solid #20304933;color:#203049"><summary style="cursor:pointer;font-weight:600;padding:14px 0;line-height:1.35">Bookings &amp; general inquiries</summary><p style="margin:6px 0">For shows, creative projects, research inquiries, or a quick hello, email me directly.</p><a style="overflow-wrap:anywhere;text-decoration:underline" href="mailto:themultiversemom@gmail.com">themultiversemom@gmail.com</a></details>`;
 const submissions=key==='music'?`<p class="lead">The attention my music drew on social media led to connections in Nashville’s music industry. Through those connections, I now work as a junior A&amp;R music scout for FROMM Consulting, Voyager Sync Publishing, and Emerald Order.</p><details name="connect" style="margin:0;border-bottom:1px solid #20304933;color:#203049"><summary style="cursor:pointer;font-weight:600;padding:14px 0;line-height:1.35">Submit a song for live review</summary>
<p>Send one song for a public listening session. Join the free queue or request a $20 USD skip-the-line spot. Priority starts after payment is confirmed.</p>
<a style="display:inline-block;padding:10px 0;font-weight:600" target="_blank" rel="noopener noreferrer" href="https://docs.google.com/forms/d/e/1FAIpQLSdSjBqWMNUgio_pR9Liy_wumX78AAn24ONiHHmkTxWmFsVgkQ/viewform">Submit for live review ↗</a>
<p>I’ll announce the first date and platform on my socials. Follow me on <a href="https://www.tiktok.com/@themultiversemom" target="_blank" rel="noopener noreferrer">TikTok</a>, <a href="https://www.instagram.com/themultiversemom/" target="_blank" rel="noopener noreferrer">Instagram</a> or <a href="https://www.facebook.com/bree.washington1" target="_blank" rel="noopener noreferrer">Facebook</a> for updates.</p>
</details><details name="connect" style="margin:0;border-bottom:1px solid #20304933;color:#203049"><summary style="cursor:pointer;font-weight:600;padding:14px 0;line-height:1.35">Introduce yourself for A&amp;R</summary><p>Tell me about your sound, share a track and your artist links, and let me know what you’re working toward. I listen privately. Submissions are free.</p>
<a style="display:inline-block;padding:10px 0;font-weight:600" target="_blank" rel="noopener noreferrer" href="https://docs.google.com/forms/d/e/1FAIpQLSd2w8BVC75UpJ0vvKU_dStOWDmLNQL2cj8UnTIgz9p7fNIOBg/viewform">Submit your artist profile ↗</a></details><details name="connect" style="margin:0;border-bottom:1px solid #20304933;color:#203049"><summary style="cursor:pointer;font-weight:600;padding:14px 0;line-height:1.35">Ask about artist coaching</summary><p>Building your audience and looking for guidance? Tell me where you are and what you’d like to work on. We can discuss a paid coaching session or a bootcamp. Coaching is optional and has no bearing on A&amp;R decisions.</p><a href="mailto:themultiversemom@gmail.com?subject=Artist%20coaching%20inquiry">Email me about coaching ↗</a></details>`:'';
 const contact=`<details id="collab" name="connect" style="margin:0;border-bottom:1px solid #20304933;color:#203049"><summary style="cursor:pointer;font-weight:600;padding:14px 0;line-height:1.35">Join my fan mailing list</summary><p>Get new music, show announcements, live review dates, and occasional updates on my other projects. Just your email is enough.</p><a href="https://docs.google.com/forms/d/e/1FAIpQLSfKFfTOnatNwI0pxQ3aP-wlSW9calC_1rXqCZl31XXacItzpQ/viewform" target="_blank" rel="noopener noreferrer">Open form in a new tab ↗</a><iframe title="Join Bree Washington’s mailing list" loading="lazy" src="https://docs.google.com/forms/d/e/1FAIpQLSfKFfTOnatNwI0pxQ3aP-wlSW9calC_1rXqCZl31XXacItzpQ/viewform?embedded=true" style="display:block;width:100%;height:1080px;border:0;margin-top:16px;border-radius:12px"></iframe></details>`;
 return {booking,submissions,contact};
}
function category(key){
 currentCategory=key;
 const intro={
 research:'I’m interested in how music, media, and technology can deepen our connection to ourselves and the world around us. I want to design and test experiences that help people notice what they feel in their bodies, explore where their sense of self begins and ends, and find out whether those shifts in awareness can support well-being.\n\nMy work spans experimental psychology, psychometrics, qualitative health research, and interdisciplinary research proposals.',
 music:'Suno is what got me producing my own songs. I write in many voices as The Multiverse Mom and release music as neurocloudy using a model of my own voice. These songs have the exact sound, cadence, and style of my natural singing voice. If you know me in person, you might not be surprised my songs are fast and filled with words. That’s how I talk. If neurocloudy sounds a little weird to you, well, mission accomplished. Think of these songs as demos.',
 digital:''
 };
 const digitalNote=key==='digital'?`<details style="margin:20px 0;padding:2px 0 2px 16px;border-left:3px solid #617da5;color:#203049"><summary style="cursor:pointer;padding:6px 0;font:normal 22px/1.2 Georgia,serif">My digital twin and this world</summary><p style="margin:12px 0;font-size:16px;line-height:1.55">She’s my AI twin, and she’s also me. I am drawing on my background in the beauty industry and my recent lessons in Photoshop and social media to create hyperrealistic images and videos in my own likeness. I pair them with songs I write and produce using a model of my voice.</p><p style="margin:12px 0;font-size:16px;line-height:1.55">I’m a full-time mom homeschooling my kids and a full-time university student. My twin lets me be the face of my music and social media without picking a lane.</p><p style="margin:12px 0;font-size:16px;line-height:1.55">Extending myself into a digital twin has given me a way to explore who I’m becoming. I can try a look, hear my own voice in a song I imagined, and create some authenticity. That process has changed how I see myself and what I want to bring to the studio and the stage.</p><p style="margin:12px 0;font-size:16px;line-height:1.55">I build interactive worlds like this one with ChatGPT. We work back and forth on the imagery, sound, and code until the output feels like me.</p></details>`:'';
 const writingNote=key==='research'?`<details style="margin:20px 0;padding:2px 0 2px 16px;border-left:3px solid #617da5;color:#203049"><summary style="cursor:pointer;padding:6px 0;font:normal 22px/1.2 Georgia,serif">From Intellectual Curiosity to Scientific Inquiry</summary><p style="margin:0;font-size:16px;line-height:1.55">At Washington State University, I used coursework in psychology, digital technology and culture, and science and technology writing to pursue my own research questions. Through my Professional Science and Technology Writing certificate coursework, I learned to explain what the evidence supports.</p><p style="margin:12px 0 0;font-size:16px;line-height:1.55">I use AI to brainstorm research questions, find studies to review, and organize my ideas. I also use it to help me understand new material. Then I think through how it connects to what I already know and share those reflections with AI so I can keep track of them. From there, I look for new ways to approach the assignment through my own lens. AI helps me keep track of all the ideas that come up. Then I’m ready to write.</p><p style="margin:12px 0 0;font-size:16px;line-height:1.55">My projects on <a href="dream-recall-life-satisfaction.html"><em>Dream Recall &amp; Life Satisfaction</em></a> and <a href="risky-decision-making.html"><em>Risky Decision Making</em></a> ask how we remember our experiences, how we make choices, and how those patterns relate to the way we evaluate our lives.</p><p style="margin:12px 0 0;font-size:16px;line-height:1.55">I also study how media shapes what people feel and pay attention to. I developed a <a href="social-media-jealousy-scale.html"><em>Social Media Jealousy Scale</em></a>, analyzed <a href="spotify-audio-features.html">how audio features relate to Spotify popularity</a>, and pitched and led <a href="too-many-billionaires.html"><em>Too Many Billionaires</em></a>, a study of how students interpret wealth and opportunity in digital media. I served as senior editor, analyzed the data, created the visuals, and wrote the report.</p><p style="margin:12px 0 0;font-size:16px;line-height:1.55">I want to understand what helps people flourish in the environments they live and learn in. In <a href="light-mind.html"><em>Light Mind</em></a>, I proposed a multisensory learning pilot for incarcerated women. At the <a href="echo-lab.html">ECHO Lab</a>, I contribute to research on how environments and life transitions shape Puerto Rican experiences with asthma.</p></details>`:'';
 const processNote=key==='music'?`<details style="color:#253952;margin:0 0 18px"><summary style="cursor:pointer;font-weight:600;padding:8px 0">How I make my music</summary><p class="lead">I love music across genres, and the right song gives me full-body chills.</p><p class="lead">By the time Suno came out, I’d already spent a lot of time learning how to work with AI. That’s when the magic started.</p><p class="lead">I’ve always been a singer. For years, I tried to sound like singers I admired. When I started experimenting with a model of my own voice, I heard a sound that felt unmistakably like me. That voice came out of getting curious about what I might sound like if I stopped reaching for someone else’s sound.</p><p class="lead">I write every word and choose the melody, vocal runs, instruments, and structure. In my AI-assisted process, I use Suno to generate instrumentals and work with my voice model. I often go through more than a hundred versions before a song sounds right.</p><p class="lead">I’m getting ready to perform live and see what I can do on my own in my home studio. I can ask AI for help learning Logic Pro and still play, sing, and record the music myself. Just wait.</p></details>`:'';
 const gallery=projects.filter(p=>p.focuses.includes(key)).map(p=>{
  const audio=p.files.find(f=>f.format==='M4A');
  const img=f=>'<img src="'+safe(thumbnailSource(f))+'" alt="" loading="lazy">';
  const art=p.slug==='cover-art'?'<span class="mini-covers">'+[0,3,2,4,1,5].map(i=>img('cover'+i+'.jpg')).join('')+'</span>':img(p.thumbnail);
  return '<article class="focus-entry"><a href="'+safe(p.detailUrl)+'">'+art+'<span class="focus-meta">'+safe(p.kind)+' · '+safe(p.date)+'</span><h3>'+safe(p.title)+' ↗</h3><p>'+safe(p.description)+'</p></a>'+(p.slug==='country-album'?'<bree-album></bree-album>':p.slug==='fall-is-a-spell'?'<bree-album fall></bree-album>':audio?'<audio controls preload="metadata" aria-label="Play '+safe(p.title)+'" src="'+safe(audio.url)+'"></audio>':'')+'</article>';
 }).join('');
 const {booking,submissions,contact}=connections(key);
 const linkedArtists=new Set();
 const introText=key==='music'?safe(intro.music).replace(/The Multiverse Mom|neurocloudy/g,name=>{if(linkedArtists.has(name))return name;linkedArtists.add(name);return `<a href="https://open.spotify.com/artist/${name==='neurocloudy'?'6jFRCrz0WOQseFuWKg37Ne':'1H8w5NXw9XU7cIP9Oi7fWP'}" target="_blank" rel="noopener noreferrer" aria-label="${name} on Spotify" title="Listen on Spotify" style="color:inherit;text-decoration:underline;text-underline-offset:4px;font-weight:600">${name} ↗</a>`}):safe(intro[key]);
 const socialHeader=key==='research'?'<p class="eyebrow" style="text-transform:none"><a href="https://www.linkedin.com/in/bree-washington/" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline;text-underline-offset:4px;display:inline-block;padding:6px 0">bree washington · LinkedIn ↗</a></p>':key==='digital'?`<div style="margin:10px 0 16px;color:#263c5b"><strong style="font-size:15px">@themultiversemom</strong><div role="group" aria-label="Social profiles" style="display:flex;flex-wrap:wrap;gap:0 16px;font-size:14px">${[['Instagram','https://www.instagram.com/themultiversemom/'],['TikTok','https://www.tiktok.com/@themultiversemom'],['Facebook','https://www.facebook.com/bree.washington1']].map(([name,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer" style="color:inherit;padding:9px 0;text-decoration:underline;text-underline-offset:4px">${name} ↗</a>`).join('')}</div></div>`:'<p class="eyebrow" style="text-transform:none">bree washington</p>';
 show(socialHeader+'<h2 id="panel-title">'+categories[key].title+'</h2>'+(key==='music'?`<details style="margin:20px 0;padding:2px 0 2px 16px;border-left:3px solid #617da5;color:#203049"><summary style="cursor:pointer;padding:6px 0;font:normal 22px/1.2 Georgia,serif">The story behind neurocloudy</summary><p style="margin:12px 0;font-size:16px;line-height:1.55">${introText}</p></details>`:introText?'<p class="lead">'+introText.split('\n\n').join('</p><p class="lead">')+'</p>':'')+writingNote+digitalNote+'<div class="focus-gallery">'+gallery+'</div><a class="editorial-index-link" href="portfolio-index.html">View full portfolio</a>'+(key==='music'?processNote+submissions+booking+contact:booking));
}
function openProject(id){const p=projects.find(p=>p.id===id);if(p)location.href=p.detailUrl}
function archive(){currentCategory=null;show(`<p class="eyebrow" style="text-transform:none">bree washington · selected projects</p><h2 id="panel-title">Portfolio</h2><p class="lead">Browse research, science writing, coursework, and academic web projects.</p><a class="editorial-index-link" href="portfolio-index.html">Open the editorial portfolio index</a><div class="filters"><label>Search<input id="search" type="search" placeholder="Find a project…"></label><label>Focus<select id="focus"><option value="">All focuses</option><option value="research">Research</option><option value="digital">Digital media</option><option value="ideas">Proposed research</option></select></label><label>Type<select id="practice"><option value="">All types</option><option>Research experience</option><option>Coursework</option><option>Proposed research</option></select></label></div><p id="result-count" role="status"></p><div class="work-grid" id="results"></div>`);document.documentElement.classList.add('portfolio-view');function filter(){const q=$('#search').value.toLowerCase(),t=$('#practice').value,f=$('#focus').value;const last=['selected-writing','portfolio-design'];
const found=projects.filter(p=>p.type!=='Creative work').sort((a,b)=>last.indexOf(a.slug)-last.indexOf(b.slug)).filter(p=>(p.title+' '+p.description+' '+p.methods.join(' ')).toLowerCase().includes(q)&&(!t||p.type===t)&&(!f||(f==='ideas'?p.type==='Proposed research':p.focuses.includes(f))));$('#results').innerHTML=found.length?rows(found):'<p>No matching projects. Try another search or filter.</p>';$('#result-count').textContent=found.length+(found.length===1?' project':' projects')}for(const id of ['search','practice','focus'])$('#'+id).addEventListener(id==='search'?'input':'change',filter);filter()}
function about(){const {submissions,contact}=connections('music');
const profiles=[['LinkedIn','https://www.linkedin.com/in/bree-washington/'],['Instagram','https://www.instagram.com/themultiversemom/'],['TikTok','https://www.tiktok.com/@themultiversemom'],['Facebook','https://www.facebook.com/bree.washington1'],['The Multiverse Mom · Spotify','https://open.spotify.com/artist/1H8w5NXw9XU7cIP9Oi7fWP'],['neurocloudy · Spotify','https://open.spotify.com/artist/6jFRCrz0WOQseFuWKg37Ne']];
const links=profiles.map(([label,url])=>`<a style="display:inline-block;padding:10px 0;text-decoration:underline;color:#24436b" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join('');
currentCategory='about';show(`<p class="eyebrow" style="text-align:center">the girl behind the multiverse mom</p><h2 id="panel-title" style="text-align:center">bree washington</h2><div class="about-editorial"><figure class="bree-portrait"><img src="bree-washington-portrait.webp" alt="Portrait supplied by Bree Washington" width="1284" height="2282"></figure><div><p class="approved-intro">I’m drawn to weird questions about consciousness, longevity, and what it might mean to become superhuman. How far can we deepen our awareness of our bodies and the world around us? I want to use technology and my creative mind to make that feeling of being infinitely connected to the cosmos and each other tangible and productive. I want to study whether those experiences can help us live healthier—and longer—lives.</p><p class="approved-intro">At Washington State University’s ECHO Lab, I work as a research assistant under the guidance of my principal investigator, Dr. Colón. For our paper on Puerto Rican experiences with asthma, I reviewed literature on embodied cognition, life transitions, and overall health and contributed writing about my own experiences with asthma. I’m a co-author on the paper, which Dr. Colón submitted for publication. That work raised a question I want to pursue further. How might knowing our own bodies better shape our health?</p><section aria-label="Creative work" style="border-top:1px solid #20304940;margin-top:24px;padding-top:8px"><p class="approved-intro">I write songs as The Multiverse Mom, release music as neurocloudy, and build interactive spaces like this one. I created an AI twin in my own likeness to represent me across my music and social media.</p><p class="approved-intro">Before I started working with AI, I’d wear myself out trying to bring an idea to life and still feel it wasn’t quite right. Now I use AI across my work, it doesn’t always save time, but I do always successfully bring my visions to life. What I’ve learned is how to describe exactly what I want, consider what comes back, and refine it until it matches what I imagined.</p></section><p><strong>Bookings, creative collaborations, and professional inquiries</strong><br><a style="overflow-wrap:anywhere;color:#24436b;text-decoration:underline;text-underline-offset:3px" href="mailto:themultiversemom@gmail.com">themultiversemom@gmail.com</a></p></div></div><nav aria-label="Social and music profiles" style="display:flex;gap:0 18px;flex-wrap:wrap;margin:18px 0">${links}</nav>${submissions.slice(submissions.indexOf('<details'))}${contact}`)}
document.querySelectorAll('[data-category]').forEach(b=>b.onclick=()=>travelTo(b.dataset.category));$('#about').onclick=about;$('#board-about').onclick=()=>travelTo('about');$('#archive').onclick=()=>travelTo('future');$('#back').onclick=()=>currentCategory&&categories[currentCategory]?category(currentCategory):archive();$('#close').onclick=()=>exitFocus(true);panel.addEventListener('close',()=>{document.documentElement.classList.remove('portfolio-view','view-open');landscape.inert=false;if(!switchingDestination){returnWorld(overviewOnClose);overviewOnClose=false;const compact=landscape.clientWidth<=1100&&landscape.clientHeight>landscape.clientWidth;(compact?$('#explore-menu'):returnFocus)?.focus({preventScroll:true})}});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let paused=reduced.matches;try{paused=paused||localStorage.getItem('bree-still')==='true'}catch{}function applyMotion(){document.documentElement.classList.toggle('paused',paused);$('#motion').textContent=paused?'Enable motion':'Reduce motion';$('#motion').setAttribute('aria-pressed',String(paused))}$('#motion').onclick=()=>{paused=!paused;try{localStorage.setItem('bree-still',String(paused))}catch{}applyMotion()};reduced.addEventListener('change',e=>{if(e.matches){paused=true;applyMotion()}});applyMotion();
const projectsReady=fetch('projects.json?v=screen117',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(p=>{projects=p}).catch(()=>{$('#load-status').textContent='Project collection could not load. Please refresh.'});


// A guided camera journey keeps artwork and destinations in the same world.
const landscape=$('.board-scroll'),board=$('.board');
let manualZoom=1,autoFramed=true,overviewOnClose=false;let destination=null,switchingDestination=false,journeyToken=0,cameraAnimation=null;
const places={research:{x:.24,y:.38},music:{x:.78,y:.35},digital:{x:.79,y:.76},future:{x:.504,y:.206},about:{x:.49,y:.77}};

const space=$('.camera-space');let baseWidth=0,baseHeight=0,baseTop=0,baseLeft=0,renderedZoom=1;

// Preserve the complete sky/moon region; expand only the lower gameboard.
const skyJoin=210;
function isPortraitWorld(){return innerWidth<=1100&&innerHeight>innerWidth}
function mapWorldY(y){const xScale=baseWidth/2168;return y<=skyJoin?y*xScale:skyJoin*xScale+(y-skyJoin)*(baseHeight-skyJoin*xScale)/(725-skyJoin)}
function sizeArtwork(){
 const xScale=baseWidth/2168,join=skyJoin*xScale,lowerScale=(baseHeight-join)/(725-skyJoin);
 const upper=$('.art-upper'),lower=$('.art-lower');
 const sky=$('.sky-atmosphere'),skyWidth=Math.max(baseWidth,landscape.clientWidth);
 Object.assign(sky.style,{top:(-(landscape.clientHeight-baseHeight))+'px',left:((baseWidth-skyWidth)/2)+'px',width:skyWidth+'px'});
 sky.style.setProperty('--attached-sky-height',(landscape.clientHeight-baseHeight+join+32)+'px');
 Object.assign(upper.style,{top:'0px',height:(skyJoin*xScale)+'px'});
 Object.assign(upper.firstElementChild.style,{height:(725*xScale)+'px',top:'0px'});
 Object.assign(lower.style,{top:(join-1)+'px',height:(baseHeight-join+1)+'px'});
 Object.assign(lower.firstElementChild.style,{height:(725*lowerScale)+'px',top:(-skyJoin*lowerScale+1)+'px'});
 $('.moon-halo').style.top=(baseHeight+100*xScale)+'px';
 Object.assign($('.portal-sign').style,{top:(.165*725*xScale)+'px',height:(.082*725*xScale)+'px'});
 for(const [cls,top,height] of [['research',14,48],['future',14,35],['music',14,42],['digital',56,38],['home',56,38]]){
  const el=$('.hotspot.'+cls),y=mapWorldY(top/100*725),bottom=mapWorldY((top+height)/100*725);
  Object.assign(el.style,{top:y+'px',height:(bottom-y)+'px'});
 }
}

function measureWorld(){const w=landscape.clientWidth,h=landscape.clientHeight;baseWidth=isPortraitWorld()?Math.max(w,h*1.65):(matchMedia('(orientation:landscape) and (pointer:coarse)').matches?w:Math.min(w,h*2.25));const natural=baseWidth*725/2168;baseHeight=Math.min(h*.82,natural+(h-natural)*.15);if(isPortraitWorld())baseHeight=natural;else if(h>500&&matchMedia('(hover:hover) and (pointer:fine)').matches)baseHeight=Math.min(h*.82,baseHeight+h*.045);sizeArtwork();return {w,h}}
function transitionBoard(oldRect,next,animate){
 const viewport=landscape.getBoundingClientRect();
 const from=`translate(${oldRect.left-viewport.left-baseLeft+landscape.scrollLeft}px,${oldRect.top-viewport.top-baseTop+landscape.scrollTop}px) scale(${oldRect.width/baseWidth})`;
 cameraAnimation?.cancel();board.style.transform=next;
 if(animate&&!paused&&!reduced.matches){cameraAnimation=board.animate([{transform:from},{transform:next}],{duration:950,easing:'cubic-bezier(.22,.65,.18,1)'});return cameraAnimation.finished.catch(()=>{})}
 return Promise.resolve();
}
let detailImage;
function sharpenBoard(){
 if(detailImage)return;
 const image=detailImage=new Image();
 image.onload=()=>board.querySelectorAll('.art-upper img,.art-lower img').forEach(img=>img.src=image.src);
 image.onerror=()=>{detailImage=null};
 image.src='world-zoom.webp';
}
function cameraTo(key,animate=true){
 if(key||manualZoom>1)sharpenBoard();
 const oldRect=board.getBoundingClientRect();
 const oldW=Math.max(landscape.clientWidth,space.offsetWidth),oldH=Math.max(landscape.clientHeight,space.offsetHeight);
 const centerX=(landscape.scrollLeft+landscape.clientWidth/2)/oldW;
 const centerY=(landscape.scrollTop+landscape.clientHeight/2)/oldH;
 const wasAtBottom=landscape.scrollTop>=oldH-landscape.clientHeight-2;
 const {w,h}=measureWorld();
 const east=key==='music'||key==='digital';
 panel.classList.toggle('east-island',east);
 if(isPortraitWorld())return portraitCamera(key,oldRect,animate,w,h);
 if(key){
  Object.assign(space.style,{width:w+'px',height:h+'px'});landscape.scrollLeft=0;landscape.scrollTop=0;
  baseLeft=(w-baseWidth)/2;baseTop=h-baseHeight;
  Object.assign(board.style,{width:baseWidth+'px',height:baseHeight+'px',left:baseLeft+'px',top:baseTop+'px',margin:'0'});
  const p=places[key];
  let scale=w<650?2.35:2.15, targetX=w*.31, targetY=h*.51;
  if(key==='future'){
   // Center the portal sign in the clear space above the wide gallery.
   targetX=w/2;
   const room=h<=500&&w>h?84:w<=650?h*.38:Math.min(160,Math.max(84,h*.17))+64;
   targetY=room*.43;
  }
  if(east){
   // Frame the stage and studio themselves, leaving the outer scenery at the edges.
   const short=h<=500&&w>h;
   const edge=short?Math.min(460,w*.54)+12:Math.min(440,w*.43)+w*.04;
   const stacked=w<=650&&!short;
   const available=stacked?w:w-edge;
   targetX=stacked?w/2:edge+available/2;
   targetY=h*(stacked?.19:key==='digital'?.58:.48);
   scale=stacked?Math.min(2.15,available*.90/(baseWidth*.29),h*.35/(baseHeight*.42))
    :Math.min(2.3,available/(baseWidth*.246),h*.9/(baseHeight*.42));
  }
  let tx=targetX-baseLeft-p.x*baseWidth*scale;
  let ty=targetY-baseTop-mapWorldY(p.y*725)*scale;
  if(east){
   tx=Math.max(tx,w+1-baseLeft-baseWidth*scale);
   if(key==='digital'&&(w>650||h<=500))ty=Math.max(ty,h*.96-baseTop-baseHeight*scale);
  }
  return transitionBoard(oldRect,`translate(${tx}px,${ty}px) scale(${scale})`,animate);
 }
 const contentW=Math.max(w,baseWidth*manualZoom),contentH=Math.max(h,h*manualZoom);
 Object.assign(space.style,{width:contentW+'px',height:contentH+'px'});
 baseLeft=(contentW-baseWidth*manualZoom)/2;baseTop=contentH-baseHeight*manualZoom;
 Object.assign(board.style,{width:baseWidth+'px',height:baseHeight+'px',left:baseLeft+'px',top:baseTop+'px',margin:'0'});
 // Enter through the lower walkway; subsequent zooms preserve the area being explored.
 if(manualZoom===1){landscape.scrollLeft=0;landscape.scrollTop=0}
 else if(renderedZoom===1){landscape.scrollLeft=baseWidth*manualZoom*.49-w/2;landscape.scrollTop=contentH-h}
 else {landscape.scrollLeft=centerX*contentW-w/2;landscape.scrollTop=wasAtBottom?contentH-h:centerY*contentH-h/2}
 renderedZoom=manualZoom;
 return transitionBoard(oldRect,`scale(${manualZoom})`,animate);
}
// One explicit camera owns portrait dragging, zoom and reset. Native scroll
// restoration and mobile toolbar changes cannot move this camera independently.
let portraitPose=null,portraitReset=true;
function portraitPanned(){
 if(!isPortraitWorld()||!portraitPose||destination)return false;
 const p=portraitPose;
 return Math.abs(p.x-(p.bw*.49-p.w/2))>2||Math.abs(p.y-p.pad)>2;
}
function clampPortrait(){
 const p=portraitPose;if(!p)return;
 p.x=Math.max(0,Math.min(p.bw*p.z-p.w,p.x));
 p.y=Math.max(0,Math.min((p.h+p.pad)*p.z-p.h,p.y));
}
function portraitTransform(){const p=portraitPose;return `translate(${-p.x}px,${(p.h+p.pad-baseHeight)*p.z-p.y}px) scale(${p.z})`}
function renderPortraitDrag(){if(manualZoom>1)sharpenBoard();
 clampPortrait();cameraAnimation?.cancel();board.style.transform=portraitTransform();updateZoomControls();
}
function portraitCamera(key,oldRect,animate,w,h){
 Object.assign(space.style,{width:w+'px',height:h+'px'});
 landscape.scrollTo(0,0);baseLeft=0;baseTop=0;
 Object.assign(board.style,{width:baseWidth+'px',height:baseHeight+'px',left:'0px',top:'0px',margin:'0'});
 const pad=h*.22,sky=$('.sky-atmosphere'),artY=h+pad-baseHeight;
 Object.assign(sky.style,{top:-artY+'px',left:'0px',width:baseWidth+'px'});
 sky.style.setProperty('--attached-sky-height',(artY+skyJoin*baseWidth/2168+32)+'px');
 if(key){
  const p=places[key],east=key==='music'||key==='digital',z=east?Math.min(1.25,w*.92/(baseWidth*.29),h*.34/(baseHeight*.42)):1.25;
  return transitionBoard(oldRect,`translate(${w*.5-p.x*baseWidth*z}px,${h*(key==="future"?.17:east?.19:.27)-mapWorldY(p.y*725)*z}px) scale(${z})`,animate);
 }
 const previous=portraitPose,z=manualZoom;
 if(!previous||portraitReset){
  portraitPose={x:baseWidth*.49-w/2,y:pad,z,w,h,pad,bw:baseWidth};portraitReset=false;
 }else{
  const bottom=Math.abs(previous.y-((previous.h+previous.pad)*previous.z-previous.h))<2;
  const cx=(previous.x+previous.w/2)/(previous.bw*previous.z);
  const cy=(previous.y+previous.h/2)/((previous.h+previous.pad)*previous.z);
  portraitPose={x:cx*baseWidth*z-w/2,y:bottom?(h+pad)*z-h:cy*(h+pad)*z-h/2,z,w,h,pad,bw:baseWidth};
 }
 clampPortrait();renderedZoom=z;
 const result=transitionBoard(oldRect,portraitTransform(),animate);updateZoomControls();return result;
}
// Every orientation starts at the same whole-board overview.
function openingZoom(){return 1}
function layoutBoard(){const upright=isPortraitWorld();if(document.documentElement.classList.contains('portrait-world')!==upright)portraitReset=true;document.documentElement.classList.toggle('portrait-world',upright);if(autoFramed&&!destination)manualZoom=openingZoom();manualZoom=Math.min(manualZoom,zoomLimit());updateZoomControls();cameraTo(destination,false)}
async function travelTo(key){
 history.replaceState(null,'','#'+(key==='future'?'portfolio':key));
 const token=++journeyToken;closeMenu();
 if(panel.open){switchingDestination=true;panel.close();await new Promise(requestAnimationFrame);switchingDestination=false}
 destination=key;document.documentElement.classList.add('at-destination');$('#return-world').hidden=false;
 $('#journey-status').textContent='Travelling to '+(categories[key]?.title||'Bree Washington');
 const preview=key==='about'?'bree-washington-portrait.webp':projects.find(p=>p.focuses.includes(key))?.thumbnail;
 if(preview){const image=new Image();image.src=thumbnailSource(preview)}
 await cameraTo(key);
 if(token!==journeyToken)return;
 if(key==='about')about();else if(key==='future')archive();else category(key);
 const nav=document.createElement('nav');nav.className='destination-links';nav.setAttribute('aria-label','Visit another destination');
 for(const [id,c] of Object.entries(categories)){const b=document.createElement('button');b.textContent=c.title;b.setAttribute('aria-pressed',String(id===key));b.onclick=()=>travelTo(id);nav.append(b)}
 if(key==='about'){
  const cv=document.createElement('a');
  cv.href='bree-washington-cv.pdf';cv.target='_blank';cv.rel='noopener';
  cv.textContent='CV ↗';cv.setAttribute('aria-label','CV, PDF, 3 pages, opens in a new tab');
  nav.prepend(cv);nav.style.flexWrap='wrap';
 }
 body.prepend(nav);$('#journey-status').textContent='Arrived at '+(categories[key]?.title||'Bree Washington');
}
function returnWorld(overview=false){history.replaceState(null,'',location.pathname+location.search);portraitReset=true;manualDrag=null;portraitPointers.clear();portraitPinch=null;autoFramed=!overview;manualZoom=overview?1:openingZoom();renderedZoom=1;++journeyToken;destination=null;document.documentElement.classList.remove('at-destination');$('#return-world').hidden=true;updateZoomControls();cameraTo(null);$('#journey-status').textContent=overview?'The whole world':'Returned to my world'}
function exitFocus(overview=false){if(panel.open){overviewOnClose=overview;panel.close()}else returnWorld(overview)}
$('#return-world').onclick=()=>exitFocus();
function closeMenu(){$('#portfolio-menu').hidden=true;$('#explore-menu').setAttribute('aria-expanded','false')}
$('#explore-menu').onclick=()=>{const open=$('#portfolio-menu').hidden;$('#portfolio-menu').hidden=!open;$('#explore-menu').setAttribute('aria-expanded',String(open))};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#portfolio-menu').hidden){closeMenu();return}if(panel.open)panel.close();else if(destination)returnWorld()}});
let layoutFrame;
function scheduleLayout(){cancelAnimationFrame(layoutFrame);layoutFrame=requestAnimationFrame(layoutBoard)}
window.addEventListener('resize',scheduleLayout);
window.visualViewport?.addEventListener('resize',()=>{if(!isPortraitWorld()&&window.visualViewport.scale===1)scheduleLayout()});
// Mobile browsers may restore nested scrolling after navigation or rotation.
// A fresh landing always owns its camera position; deliberate zoom remains local.
window.addEventListener('pageshow',event=>{
 if(!event.persisted)return;
 portraitReset=true;autoFramed=true;manualZoom=1;renderedZoom=1;
 if(panel.open){switchingDestination=true;panel.close();requestAnimationFrame(()=>switchingDestination=false)}
 destination=null;document.documentElement.classList.remove('at-destination');$('#return-world').hidden=true;
 requestAnimationFrame(()=>{layoutBoard();projectsReady.then(()=>{const key=location.hash.slice(1);if(['research','music','digital','portfolio','about'].includes(key)&&!panel.open)travelTo(key==='portfolio'?'future':key)})})
});
requestAnimationFrame(layoutBoard);

function zoomLimit(){return landscape.clientWidth<650?5:2.8}
function updateZoomControls(){
 $('#zoom-out').disabled=manualZoom<=1;$('#zoom-in').disabled=manualZoom>=zoomLimit();
 $('#zoom-status').textContent=Math.round(manualZoom*100)+' percent; home view is the zoom-out limit';
 document.documentElement.classList.toggle('manual-zoom',manualZoom>1);
 const zoomed=manualZoom>1||Boolean(destination)||panel.open||portraitPanned();
 $('#zoom-fit').textContent=zoomed?'Zoom out':'Zoom';
 $('#zoom-fit').setAttribute('aria-label',zoomed?'Zoom out to overview':'Zoom into the world');
}
function setManualZoom(next){if(destination)return;if(next<=1)portraitReset=true;manualDrag=null;portraitPointers.clear();portraitPinch=null;autoFramed=false;manualZoom=Math.min(zoomLimit(),Math.max(1,Math.round(next*100)/100));updateZoomControls();cameraTo(null)}
$('#zoom-in').onclick=()=>setManualZoom(manualZoom+.3);$('#zoom-out').onclick=()=>setManualZoom(manualZoom-.3);$('#zoom-fit').onclick=()=>{if(panel.open||destination)exitFocus(true);else if(manualZoom>1||portraitPanned())setManualZoom(1);else setManualZoom(manualZoom+.3)};updateZoomControls();

// Native two-axis scrolling plus grab-to-pan; browser scroll bounds prevent overshooting.
let manualDrag=null,suppressIslandClick=false;
const portraitPointers=new Map();let portraitPinch=null;
function pinchPortraitStart(){const [a,b]=[...portraitPointers.values()],p=portraitPose;const x=(a.x+b.x)/2,y=(a.y+b.y)/2;portraitPinch={distance:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),z:p.z,x:(p.x+x)/p.z,y:(p.y+y)/p.z};manualDrag=null;suppressIslandClick=true}
landscape.addEventListener('pointerdown',e=>{
 if(isPortraitWorld()){
  if(destination||e.button>0||!portraitPose)return;
  autoFramed=false;portraitPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(portraitPointers.size>=2){pinchPortraitStart();return}
  suppressIslandClick=false;manualDrag={portrait:true,id:e.pointerId,x:e.clientX,y:e.clientY,left:portraitPose.x,top:portraitPose.y};return;
 }
 if(destination||(manualZoom<=1&&!isPortraitWorld())||e.button>0||e.pointerType==='touch')return;
 autoFramed=false;manualDrag={x:e.clientX,y:e.clientY,left:landscape.scrollLeft,top:landscape.scrollTop};suppressIslandClick=false;
});
window.addEventListener('pointermove',e=>{
 if(isPortraitWorld()&&portraitPointers.has(e.pointerId)&&!destination){
  portraitPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(portraitPinch&&portraitPointers.size>=2){
   const [a,b]=[...portraitPointers.values()],g=portraitPinch;
   manualZoom=Math.max(1,Math.min(zoomLimit(),g.z*Math.hypot(a.x-b.x,a.y-b.y)/g.distance));
   portraitPose.z=manualZoom;portraitPose.x=g.x*manualZoom-(a.x+b.x)/2;portraitPose.y=g.y*manualZoom-(a.y+b.y)/2;renderedZoom=manualZoom;renderPortraitDrag();if(e.cancelable)e.preventDefault();return;
  }
 }
 if(manualDrag?.portrait&&e.pointerId!==manualDrag.id)return;
 if(!manualDrag||destination)return;
 const dx=e.clientX-manualDrag.x,dy=e.clientY-manualDrag.y;
 if(!suppressIslandClick&&Math.hypot(dx,dy)<6)return;
 suppressIslandClick=true;cameraAnimation?.cancel();
 if(manualDrag.portrait){
  if(!landscape.hasPointerCapture(manualDrag.id))landscape.setPointerCapture(manualDrag.id);
  portraitPose.x=manualDrag.left-dx;portraitPose.y=manualDrag.top-dy;renderPortraitDrag();if(e.cancelable)e.preventDefault();return;
 }
 landscape.scrollLeft=manualDrag.left-dx;landscape.scrollTop=manualDrag.top-dy;
});
landscape.addEventListener('wheel',e=>{autoFramed=false;if(isPortraitWorld()&&!destination&&portraitPose){e.preventDefault();portraitPose.x+=e.deltaX;portraitPose.y+=e.deltaY;renderPortraitDrag()}},{passive:false});
landscape.addEventListener('touchstart',()=>autoFramed=false,{passive:true});
function endWorldPointer(e){portraitPointers.delete(e.pointerId);portraitPinch=null;manualDrag=null;setTimeout(()=>suppressIslandClick=false,0)}
window.addEventListener('pointerup',endWorldPointer);
window.addEventListener('pointercancel',endWorldPointer);
landscape.addEventListener('click',e=>{if(suppressIslandClick){e.preventDefault();e.stopImmediatePropagation();suppressIslandClick=false}},true);
landscape.addEventListener('keydown',e=>{
 if(destination||(manualZoom<=1&&!isPortraitWorld())||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
 e.preventDefault();autoFramed=false;const amount=Math.max(50,Math.min(180,landscape.clientWidth*.14));
 if(isPortraitWorld()&&portraitPose){portraitPose.x+=e.key==='ArrowRight'?amount:e.key==='ArrowLeft'?-amount:0;portraitPose.y+=e.key==='ArrowDown'?amount:e.key==='ArrowUp'?-amount:0;renderPortraitDrag();return}
 landscape.scrollBy({left:e.key==='ArrowRight'?amount:e.key==='ArrowLeft'?-amount:0,top:e.key==='ArrowDown'?amount:e.key==='ArrowUp'?-amount:0,behavior:'instant'});
});

layoutBoard();
projectsReady.then(()=>{
 const key=location.hash.slice(1);
 if(['research','music','digital','portfolio','about'].includes(key)&&!panel.open&&!destination)travelTo(key==='portfolio'?'future':key)
});
