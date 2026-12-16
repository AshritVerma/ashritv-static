(() => {
'use strict';
const items = window.PROJECTS;
const HOME=document.body.dataset.default, root=document.body.dataset.root;
const asset=root+'portfolio/assets/';
const main=document.querySelector('#content');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const groupNames={projects:'Selected work',robots:'Personal Robots',cyborg:'Cyborg Psychology',ccc:'CCC',archive:'Archive',home:'About',blog:'Blog'};
const paths={home:'',projects:'portfolio/',robots:'portfolio/personal-robotics/',cyborg:'portfolio/cyborg-psychology/',ccc:'portfolio/ccc/',archive:'projects/'};
const page=k=>k===HOME?'#'+k:root+paths[k]+(location.protocol==='file:'?'index.html':'');
const project=(k,view='')=>'#projects/'+k+(view?'/'+view:'');
const outside=(label,href)=>`<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
const play=`<svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 3a1 1 0 011.52-.86l11.6 7a1 1 0 010 1.72l-11.6 7A1 1 0 014 17z" fill="currentColor"/></svg>`;
const wave=`<svg class="brandmark" width="38" height="36" viewBox="4 6 56 50" fill="none" aria-hidden="true"><path d="M6 32C12 10 20 10 26 32S40 54 46 32S56 16 58 26" stroke="#b39aff" stroke-width="4" stroke-linecap="round"/><path d="M6 36C14 26 22 26 30 36S46 46 58 36" stroke="#64d9c2" stroke-width="2.5" stroke-linecap="round"/></svg>`;
const sets={
 projects:['gadfly-jibo','dost','ion-network','impactbench-ms','brain-music','rydberg','spark-studio','greendream','idea-attribution','ulta'],
 robots:['gadfly-jibo','kairos','spark-studio','greendream','brain-music'],
 cyborg:['dost','impactbench-ms','idea-attribution','agent-memory','ai-use-over-time','brain-music'],
 ccc:['gadfly','dialogue','dost','idea-attribution','ai-use-over-time','crowdcraft']
};
const features={
 'gadfly-jibo':{lead:'I gave an AI a seat in a graduate seminar. When my classmates shared personal stories, it could ask a question or stay quiet. Could a robot do something as simple as nod?',action:'Try the replay',label:'Social robotics',foot:'8 seminar sessions · Jibo tested separately'},
 dost:{lead:'I watched close friendships drift after moving to Cambridge. I built Döst to help me reach back out. How much of a friendship would you trust an AI to handle?',action:'Try the sandbox',label:'AI and relationships',foot:'10 users · Fictional sandbox'},
 gadfly:{lead:'I was the student who came to class full of questions and was too shy to ask most of them. So I built an AI student that raises its hand and waits to be called on.',action:'Watch Gadfly',label:'Group conversation',foot:'8 seminar sessions · About 9 participants'}
};
const short={
 'gadfly-jibo':'A seminar AI gets a body. Can a nod acknowledge a personal story without taking the floor?',
 gadfly:'An AI student that listens, raises its hand and waits for someone to call on it.',
 dost:'A texting assistant that remembers the details of a friendship and helps you get back in touch.',
 'ion-network':'I automated the fiber coupling of single photons for a trapped-ion network that reached 250(8) Hz.',
 'impactbench-ms':'What changes when an AI remembers earlier conversations? A pilot with 252 simulated trajectories.',
 'brain-music':'A Muse EEG headset steers a generative music model and live visuals in real time.',
 rydberg:'I built a cavity-locked 420 nm laser and cut control overhead from 1.5 seconds to 250 milliseconds per shot.',
 'spark-studio':'A playground where kids can build a game, play it, then take the code apart and remix it.',
 greendream:'By day, the Green Building becomes what you ask for. At night, it dreams the day back across 153 windows.',
 'idea-attribution':'Trace a suggestion through a chat to see where it first appeared and how it changed.',
 ulta:'A piece for Ian Chang, built from borrowed drums, reversed vocals and a D-minor section left open for him.',
 kairos:'The toolkit behind Gadfly’s timing, from asking for a turn to letting the moment pass.',
 'agent-memory':'I tested 57 memory architectures. The biggest gain came from fixing my own test.',
 'ai-use-over-time':'A proposed study of how people think alongside AI, with a dashboard that uses fictional responses.',
 crowdcraft:'More than 1,000 people joined the first two weeks of our crowdsourced AI art competitions.',
 dialogue:'Follow one comment through a conversation. Compare what happens when Gadfly asks a question or waits.'
};
const demos={'gadfly-jibo':'robot',gadfly:'film',dost:'dost','impactbench-ms':'memory','ai-use-over-time':'study',dialogue:'dialogue','idea-attribution':'trace'};
const labels={robot:'Scripted replay',dost:'Interactive sandbox',memory:'Memory replay',study:'Sample dashboard',film:'Interface video',dialogue:'Interactive transcript',trace:'Annotated example'};
const display={'gadfly-jibo':'Jibo tabletop tests',gadfly:'Seminar deployment','impactbench-ms':'Pilot study','ai-use-over-time':'Study design','idea-attribution':'Claude tool','brain-music':'Working demo',kairos:'Jibo pilot',greendream:'Hackathon demo'};
const stories={
 'gadfly-jibo':'I mapped Gadfly’s decisions onto Jibo’s light ring, gaze and movement. A raised hand asks for a turn. A nod can leave the floor with the person speaking.',
 gadfly:'Gadfly joined a graduate seminar at the MIT Media Lab for a semester. I revised it after each session, starting with a problem my classmates could hear. By the time it answered, everyone had moved on.',
 dost:'Döst remembers details about a relationship, helps draft a text and can reply on your behalf. The first version organized my roommate’s surprise birthday party. My friends ended up talking about the AI.',
 'impactbench-ms':'I added earlier conversations to the same test scenario, then varied which pieces of that history the model could see. The pilot measured model behavior in simulated conversations.',
 'ai-use-over-time':'The sign-up flow is built. No participants are enrolled. This prototype shows how you might explore changes in the same people’s responses over time.',
 'idea-attribution':'A suggestion can feel like your own by the end of a conversation. This tool traces where the words first appeared. That gives you a place to look, with no way to know from the text alone what you were already thinking.'
};
const talk={slug:'dialogue',title:'Who heard whom?',meta:{Years:'2026',Status:'Illustrative demo'},area:'Conversation',desc:short.dialogue};
const heroImage=k=>k==='gadfly'?'gadfly-states.jpg':(k==='gadfly-jibo'?'jibo':k)+'.svg';
const img=(k,lazy=false)=>`<img src="${asset+heroImage(k)}" width="1000" height="650" alt="" ${lazy?'loading="lazy"':'fetchpriority="high"'}>`;
const titles=k=>k==='impactbench-ms'?'ImpactBench-MS':k==='hologram'?'Pepper’s Ghost':(k==='dialogue'?talk:items[k]).title;
const status=p=>display[p.slug]||p.meta.Status;
const contact=`<a href="mailto:ashrit@mit.edu">ashrit@mit.edu</a>${outside('GitHub','https://github.com/AshritVerma')}${outside('LinkedIn','https://www.linkedin.com/in/ashritverma/')}`;
function chrome(k){
 document.querySelector('.mast').innerHTML=`<div class="wrap bar"><a class="identity" href="${page('home')}">${wave}Ashrit Verma</a><button class="nav-toggle" aria-controls="nav" aria-expanded="false">Menu</button><nav id="nav" aria-label="Portfolio">${[...(['robots','cyborg','ccc'].includes(HOME)?[HOME]:[]),'projects','archive','home'].map(s=>`<a ${k===s?'aria-current="page"':''} href="${page(s)}">${groupNames[s]}</a>`).join('')}<a href="mailto:ashrit@mit.edu">Contact</a></nav></div>`;
 const b=document.querySelector('.nav-toggle');
 b.onclick=()=>{const val=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',val);b.textContent=val?'Close':'Menu'};
 document.querySelector('#nav').onclick=()=>{b.setAttribute('aria-expanded','false');b.textContent='Menu'};
 document.querySelector('.foot').innerHTML=`<div class="wrap end"><a href="${page('home')}" class="identity">${wave}Ashrit Verma</a><nav aria-label="Contact">${contact}<a href="#blog">Blog</a></nav></div>`;
}
function hero(k){
 const slug=sets[k][0],f=features[slug], go=project(slug,'demo');
 return `<section class="lead"><div class="intro"><div class="kicker">${k==='ccc'?'Center for Constructive Communication':groupNames[k]}</div><h1>${esc(titles(slug))}</h1><p>${f.lead}</p>
 <div class="actions"><a class="primary" href="${go}">${play}${f.action}</a><a class="read" href="${project(slug)}">View project</a></div>
 <div class="fact">${f.foot}</div></div>
 <a class="hero-art" href="${go}" aria-label="${f.action} for ${esc(titles(slug))}">${img(slug)}${slug==='gadfly'?`<span class="watch">${play} 0:31</span>`:''}</a></section>`;
}
function card(k,context=''){
 const p=k==='dialogue'?talk:items[k];
 const href=project(k);
 const phrasing=context==='ccc'&&k==='dost'?'Döst pulled off a surprise party. Once my friends figured out who was texting, the AI became the subject of the group chat.':short[k]||p.desc;
 return `<article class="tile"><a class="art" href="${href}" tabindex="-1" aria-hidden="true">${img(k,true)}</a>
 <div class="tile-sub">${esc(status(p))} <span>·</span> ${esc(p.meta.Years)}</div><h3><a href="${href}">${esc(titles(k))}</a></h3><p>${esc(phrasing)}</p>
 ${demos[k]?`<a class="mini" href="${project(k,'demo')}">${play} ${labels[demos[k]]}</a>`:''}</article>`;
}
function tiles(list,k){return `<div class="tiles">${list.map(x=>card(x,k)).join('')}</div>`}
function routeArchive(){return `<a class="read" href="${page('archive')}">All ${Object.keys(items).length} projects</a>`}
function timeline(current){
 const rows=[['gadfly','Seminar','A laptop listened to the discussion and raised a virtual hand. A classmate decided when it could speak.'],['hologram','Pepper’s Ghost','Seven display revisions brought a floating particle fly up to eye level. It still couldn’t turn toward a speaker.'],['gadfly-jibo','Jibo','The robot can signal a request to speak with its light ring. A scripted replay tests what changes when a nod is an option.']];
 return `<section class="timeline"><h2>From a laptop to Jibo</h2><div>${rows.map(([k,t,d])=>`<div><h3>${k===current?t:`<a href="${project(k)}">${t}</a>`}</h3><p>${d}</p></div>`).join('')}</div></section>`;
}
function group(k){
 return `<div class="wrap">${hero(k)}<section class="also"><div class="headrow"><h2>${k==='projects'?'More selected work':'Related projects'}</h2>${routeArchive()}</div>${tiles(sets[k].slice(1),k)}</section>
 ${k==='robots'?timeline():''}${k==='projects'?`<a class="photo-strip" href="${project('ion-network')}"><img src="${asset}ion-bench.jpg" width="3886" height="1151" loading="lazy" alt="The three-node apparatus at Duke"><span><strong>Inside the Duke Quantum Center</strong> · View the lab photos and results</span></a>`:''}<div class="browse"><h2>Explore the archive</h2><p>Search across research, hardware, creative work and early ideas.</p>${routeArchive()}</div></div>`;
}
function about(){return `<div class="wrap"><section class="bio"><div class="kicker">About</div><h1>Ashrit Verma</h1><p>I build AI agents and the systems they run on. I'm a Fellow in MIT's Advanced Study Program, working with MIT Media Lab research groups on human–AI interaction.</p><div class="actions"><a class="primary" href="${page('projects')}">Selected work</a><a class="read" href="mailto:ashrit@mit.edu">ashrit@mit.edu</a></div></section>
 <section class="also"><div class="headrow"><h2>Featured projects</h2>${routeArchive()}</div>${tiles(sets.projects.slice(0,3))}</section>
 <section id="home--about" class="background"><h2>Background</h2>${window.BACKGROUND}</section><div id="home--contact" class="contact">${contact}</div></div>`}


const sourceRepo='https://github.com/AshritVerma/';
const kitURL=sourceRepo+'kairos-robot-kit/tree/main/docs/images';
const posterURL='https://drive.google.com/file/d/1s4PR78vBTTARgHbSlsKd8wWwvOScoNBR/view';
const thesisURL='https://drive.google.com/file/d/1khYQCLYMBGt4xNXTpOOJ0w0kIHGLP3iZ/view';
const face=['kairos-face-cues.png','The four states of the Kairos screen interface. A lit ring signals a request to speak.','panorama'];
const galleryData={
 'gadfly-jibo':['How a robot asks for the floor','Kairos browser prototype',kitURL,[face]],
 kairos:['The rehearsal kit','Kairos robot kit · simulated session',kitURL,[face,['kairos-browser-body.png','A simulated participant with a question ready.','tall'],['kairos-remote.png','The facilitator chooses whether to call on Kairos.','tall'],['kairos-report.png','An example report of the turns in a rehearsal.','tall']]],
 'ion-network':['Building the three-node network','Ashrit Verma and the Duke Quantum Center team · TSRC 2023',posterURL,[
 ['ion-bench.jpg','The three-node experimental apparatus at Duke.','panorama'],
 ['ion-lab-before.jpg','September 10, 2021. The optics tables before assembly.'],
 ['ion-lab-after.jpg','May 27, 2022. The experimental setup eight months later.'],
 ['barium-ions.jpg','Camera image of the first pair of barium ions.','small'],
 ['ion-middle-node.png','In-vacuum optics for the middle node.'],
 ['first-ions.png','Camera images of the first barium and ytterbium ions in the three traps.','panorama'],
 ['ion-heating-rates.png','Heating measurements from the Alice, Bob and Cleo traps.','panorama']]],
 'duke-thesis':['Selecting a barium isotope','Ashrit Verma · Duke undergraduate thesis',thesisURL,[['barium-levels.png','Figure 10. Energy levels and isotope shifts in barium-133 and barium-138, using values from Hucul et al.'],['doppler.png','Figure 12. Laser frequency in the frame of a moving atom.']]],
 'ghz-analyzer':['A third node','Ashrit Verma and the Duke Quantum Center team · TSRC 2023',posterURL,[['three-node-protocol.png','The proposed protocol for entangling three nodes.'],['ion-middle-node.png','A closer look at the middle node’s optics.']]],
 'spark-studio':['From prompt to playable game','Watch the Spark Studio team demo','https://www.youtube.com/watch?v=5Gxh25fKweY',[['spark-studio-demo-thumbnail.jpg','The starting prompt in the hackathon demo.'],['spark-studio-game.jpg','The turtle game in the same demo. Kids can play, inspect the code and try changes.']]],
 'brain-music':['How the signal becomes music','brAIn-music · system architecture',sourceRepo+'brAIn-music/blob/main/slides_assets/architecture_diagram_v3.png',[['architecture_diagram_v3.webp','One process connects the Muse 2 headset, Lyria RealTime and the visuals in the browser.']]],
 gadfly:['The first turn-taking rules','Gadfly · v2 state diagram',sourceRepo+'gadfly-v3-public/blob/main/docs/signal_state_machine_v2.png',[['signal_state_machine_v2.webp','An earlier version of the interface used a 0.35 threshold. The later Jibo comparisons used 0.65.']]],
 mindcraft:['MindCraft artwork','Original MindCraft graphics',sourceRepo+'mindcraft-front/tree/main/assets',[['mindcraft-blue.png','The blue MindCraft mark.','icon'],['mindcraft-pink.png','The pink variant.','icon']]],
 squishygpt:['App icon','SquishyGPT',sourceRepo+'squishygpt/blob/main/public/icons/icon-512.png',[['squishygpt-icon.png','The SquishyGPT app icon.','icon']]]
};
function extraFilm(k){
 const green=k==='greendream', stem=green?'greendream-demo':'gadfly-hologram';
 const title=green?'One day in 153 windows':'The particle fly';
 const caption=green?'A scripted simulation on a grid of nine columns and seventeen rows. As night falls, the objects from the day return in a dream sequence.':'A replay of Om Gokhale’s particle avatar from the Gadfly display code. A sphere listens, a fly asks to speak and a yellow wave speaks. The replay uses scripted cues and simulated audio levels.';
 const ref=green?'GreenDream/blob/main/demo/preview.gif':'gadfly-v3-public/tree/main/public';
 return `<section class="album movie ${green?'green':''}"><video playsinline muted controls preload="none" aria-label="${title}. Silent simulation." src="${asset+stem}.mp4" poster="${asset+stem}.jpg" width="${green?120:704}" height="${green?216:440}"></video><div><div class="kicker">${green?'Window simulation':'Display simulation'}</div><h2>${title}</h2><p>${caption}</p><p class="credit">${outside('Project source',sourceRepo+ref)} ${green?'':` · <a href="${asset}gadfly-LICENSE.txt">MIT license</a>`}</p></div></section>`;
}
function gallery(k){
 if(k==='greendream'||k==='hologram')return extraFilm(k);
 if(!Object.hasOwn(galleryData,k))return '';
 const [heading,by,link,pics]=galleryData[k];
 const entries=pics.map(([file,desc,kind],i)=>`<figure class="${kind||''}"><button class="open-photo" data-photo="${i}" aria-label="Enlarge image. ${esc(desc)}"><img loading="lazy" src="${asset+file}" alt="${esc(desc)}"><span aria-hidden="true"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M6 10h8m-4-4v8"/></svg></span></button><figcaption>${esc(desc)}</figcaption></figure>`).join('');
 return `<section class="album"><h2>${heading}</h2><div class="images ${k==='kairos'?'three':''} ${pics.length===1?'single':''}">${entries}</div><p class="credit">${outside(by,link)}</p></section>
 <dialog class="viewer" aria-label="Image viewer"><div><button type="button" data-close autofocus>Close</button><a class="original" target="_blank" rel="noopener">Full resolution</a></div><img alt=""><p aria-live="polite"></p>${pics.length>1?'<div class="viewer-nav"><button data-prev>Previous</button><button data-next>Next</button></div>':''}</dialog>`;
}
function galleryEvents(k){
 const dlg=main.querySelector('.viewer');
 if(!dlg)return;
 const pics=galleryData[k][3];let current=0;
 function show(num){
  current=(num+pics.length)%pics.length;
  const [file,desc]=pics[current],el=dlg.querySelector('img');
  el.src=asset+file;el.alt=desc;
  dlg.querySelector('a').href=el.src;
  dlg.querySelector('p').textContent=(pics.length>1?`${current+1} / ${pics.length}   ·   `:'')+desc;
 }
 main.querySelectorAll('[data-photo]').forEach(btn=>{btn.onclick=()=>{show(Number(btn.dataset.photo));dlg.showModal()}});
 dlg.querySelector('[data-close]').onclick=()=>dlg.close();
 if(pics.length>1){
  dlg.querySelector('[data-prev]').onclick=()=>show(current-1);
  dlg.querySelector('[data-next]').onclick=()=>show(current+1);
  dlg.onkeydown=e=>{if(e.key==='ArrowLeft')show(current-1);else if(e.key==='ArrowRight')show(current+1)};
 }
 dlg.onclick=e=>{if(e.target===dlg&&e.clientY<dlg.getBoundingClientRect().top)dlg.close()};
}
function motion(){
 const prefersStatic=window.matchMedia('(prefers-reduced-motion: reduce)');
 for(const el of main.querySelectorAll('.art img, .hero-art img, .still img')){
  const src=el.getAttribute('src');
  if(!src.endsWith('.svg'))continue;
  const box=el.parentElement;
  const playOnce=()=>{if(!prefersStatic.matches)el.src=src+'#motion'};
  const reset=()=>{if(el.getAttribute('src')!==src)el.src=src};
  box.onpointerenter=playOnce;box.onpointerleave=reset;
  box.onfocus=playOnce;box.onblur=reset;
 }
}


function credit(){return `<p class="credit">Gadfly animations by Om Zugo, ${outside('MIT Media Lab','https://www.media.mit.edu/projects/gadfly/overview/')}. ${outside('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/')}. Resized and converted to MP4 and still images.</p>`}
function movie(){
 return `<div class="films">${[['discussion','A question for the room','The interface asks “What, specifically, did social media introduce that is new?”'],['states','Gadfly’s signals','The particle display changes shape to show Gadfly’s state.']].map(([id,title,desc])=>`<figure><video aria-label="${title}. Silent animation" playsinline controls muted preload="none" poster="${asset}gadfly-${id}.jpg" width="1120" height="698" src="${asset}gadfly-${id}.mp4"><a href="${asset}gadfly-${id}.mp4">View MP4</a></video><figcaption><strong>${title}</strong> ${desc}</figcaption></figure>`).join('')}</div>${credit()}
 <div class="pivot"><div><h3>Who heard whom?</h3><p>Follow the next few turns of a fictional seminar to see whether anyone picks up a classmate’s idea.</p></div><a class="primary" href="${project('dialogue')}">Explore the transcript</a></div>`;
}
function trace(){
 return `<div class="trace"><p class="kicker">Fictional example</p><p><b>You</b> Let’s get the lab together <mark>for dinner</mark>.</p><p><b>Assistant</b> How about <em>the first Sunday of every month</em>?</p><p><b>You</b> <mark>Dinner</mark> on <em>the first Sunday of each month</em>. We can take turns cooking.</p><p>A human introduced dinner. The assistant first suggested a monthly Sunday, and the human added the rotation. This hand-annotated example shows a pattern to look for. It is independent of the live tool.</p></div>`
}
function interactive(k){
 const name=demos[k];
 if(!name)return '';
 const head={robot:'Three ways to respond',film:'Gadfly in the seminar',memory:'Did I actually say that?',dost:'Who gets to reply?',study:'Six months of fictional responses',dialogue:'Follow the conversation',trace:'Where did the idea start?'};
 const pre={robot:'Switch between three scripted stories and compare how the rules change Jibo’s response. The animation illustrates logged decisions. The seminar used a laptop and a holographic display.',film:'Two silent interface clips from the MIT Media Lab.',memory:'Give the assistant a reminder, then compare its answer with what the person actually said. All scenarios are scripted and separate from the benchmark results.',dost:'Switch between sender and recipient. Try changing what Döst remembers, what it can send and who gives consent. These controls illustrate design choices using a fictional chat.',study:'Compare groups and individual profiles. These values illustrate a possible dashboard for the planned study.',dialogue:'Select a turn to trace a reply. Switch between two scripted versions of the same scene to see who returns to the original idea.',trace:''};
 return `<section id="demo" tabindex="-1" class="demo-section"><div class="demo-header"><h2>${head[name]}</h2><a href="${project(k)}" class="read">Project overview</a></div>${pre[name]?`<p class="pre">${pre[name]}</p>`:''}
 ${name==='film'?movie():name==='trace'?trace():`<div id="sandbox"></div>`}</section>`;
}
function graph(t,rows,note){
 return `<section class="graph"><h2>${t}</h2>${rows.map(([label,num,value])=>`<div class="result-row"><span>${label}</span><i aria-hidden="true"><i style="width:${num}%"></i></i><b>${value}</b></div>`).join('')}<p class="limit">${note}</p></section>`
}
function facts(k){
 switch(k){
 case 'gadfly-jibo':return timeline(k);
 case 'impactbench-ms':return `<section class="finding"><h2>What the pilot found</h2><p>Across 252 trajectories and 1,080 probe verdicts, none of the primary contrasts was distinguishable from zero. With only 18 base scenarios, the intervals were about 20 percentage points wide.</p></section>`+graph('When a user mentioned a conversation that never happened',[['Model A rejected the premise',79,'79%'],['Model B supplied a matching memory',65,'65%']],'Exploratory results from two different models. The bars measure different behaviors and do not add up to 100%.');
 case 'gadfly':return graph('Time to reply',[['First seminar',100,'~20 s'],['After streaming',10,'< 2 s']],'Eight sessions with about nine people. The second bar shows an upper bound. API costs stayed under $40 for the semester. These are engineering measures. The effect on the discussion has yet to be measured.')+timeline(k);
 case 'kairos':return `<section class="finding"><h2>The 90-second rule</h2><p>In 74 of the 150 scripted runs where Kairos spoke, it spoke again within 90 seconds at least once. Those 150 runs came from 187 runs across five prompt conditions. The separate disclosure rule was excluded.</p><p>I moved the timing constraint into code. The <a href="${project('gadfly-jibo','demo')}">Jibo replay</a> explores what the robot can do while it waits.</p></section>`;
 case 'dost':return `<section class="finding"><h2>It planned the party and missed the point.</h2><p>The surprise worked. It handled the rides, the reservation and the food allergies. It also took over the group chat. Once my friends realized part of “me” was an AI, the conversation drifted from my roommate to the novelty of a machine.</p><p>Ten people in my circle have used Döst. The next question is whether it leads to more time together. A reunion after 60 days of silence would tell me more than a count of messages sent.</p></section>`;
 case 'agent-memory':return graph('Retrieval control score',[['Original evaluation',36,'0.36'],['Corrected evaluation',62,'0.62']],'The biggest gain came from showing the newest session first and passing only the user’s lines. The same change raised every learner’s score by 0.20 to 0.25.');
 case 'rydberg':return graph('Control overhead per experimental shot',[['Original control stack',100,'1,500 ms'],['Reworked BLACS',100/6,'250 ms']],'I redesigned the state machine and ran more workers concurrently. These times describe software overhead for each shot.');
 case 'ion-network':return `<section class="finding"><h2>250(8) Hz at a fidelity of at least 93.7%</h2><p>The team combined single-photon collection with continuous sympathetic cooling by a co-trapped ion. I automated the fiber coupling and connected it to the lab’s control software. ${outside('Physical Review Letters 133, 090802',items[k].links[0][1])}</p></section>`;
 case 'hologram':return timeline(k);
 default:return '';
 }
}
function detail(k){
 const p=k==='dialogue'?talk:items[k],m=p.meta, own=m['My contribution']||m['My role'];
 const nav=sets[HOME]&&sets[HOME].includes(k)?HOME:HOME==='archive'?'archive':'projects';
 const caseLink=nav==='archive'?'#archive':page(nav);
 const line=k==='dialogue'?'An interactive reading of a fictional conversation. The transcript, interventions and reply links are scripted examples.':stories[k]||p.desc;
 let cover=(k in short||k==='hologram')&&!demos[k];
 const content=`<section class="case-head ${cover?'has-art':''}"><div><a class="crumb" href="${caseLink}">${groupNames[nav]}</a><div class="kicker">${esc(p.area)} &nbsp; / &nbsp; ${esc(status(p))} &nbsp; / &nbsp; ${esc(m.Years)}</div><h1>${esc(titles(k))}</h1>
 <p class="summary">${esc(line)}</p>${demos[k]?`<a href="${project(k,'demo')}" class="primary">${play}${labels[demos[k]]}</a>`:''}
 </div>${cover?`<div class="still">${img(k)}</div>`:''}</section>`;
 if(k==='dialogue')return `<div class="wrap case">${content}${interactive(k)}<div class="finding"><h2>Back to the seminar</h2><p>Gadfly’s real deployment ran for eight sessions. The transcript above illustrates one way to read a discussion. It includes no participant data.</p><a class="read" href="${project('gadfly')}">Read the Gadfly case study</a></div></div>`;
 const ext=p.links.map(a=>outside(a[0],a[1]));
 const meta=`<div class="role">${own?`<div><b>My contribution</b><p>${esc(own)}</p></div>`:''}${m.Context?`<div><b>Context</b><p>${esc(m.Context)}</p></div>`:''}</div>`;
 const sections=p.sections.map(([a,b])=>`<details><summary>${esc(a==='Numbers, metrics, measurements of success'?'Results and measurements':a)}</summary><div class="copy">${b}</div></details>`);
 const more=m.Funding?`<p><strong>Funding</strong> ${esc(m.Funding)}</p>`:'';
 if(p.build||more)sections.push(`<details><summary>Tools, costs and resources</summary><div class="copy">${p.build}${more}</div></details>`);
 const connections={'gadfly-jibo':['gadfly','hologram','kairos'],'gadfly':['dialogue','hologram','gadfly-jibo','kairos'],dost:['impactbench-ms','idea-attribution','ai-use-over-time'],'impactbench-ms':['dost','agent-memory','idea-attribution'],'brain-music':['ulta','greendream'],'idea-attribution':['impactbench-ms','ai-use-over-time'],kairos:['gadfly','gadfly-jibo']};
 const related=Array.from(new Set([...(connections[k]||[]),...p.related])).filter(slug=>slug==='dialogue'||Object.hasOwn(items,slug));
 return `<div class="wrap case">${content}${own||m.Context?meta:''}
 ${ext.length?`<div class="sources">${ext.slice(0,3).join('')}</div>`:''}
 ${k==='impactbench-ms'?facts(k):''}${interactive(k)}${['gadfly-jibo','gadfly'].includes(k)?'':gallery(k)}${k==='impactbench-ms'?'':facts(k)}${['gadfly-jibo','gadfly'].includes(k)?gallery(k):''}
 <section class="notes">${p.why?`<div class="why"><h2>Why I made it</h2><p>${esc(p.why)}</p></div>`:''}
 ${sections.join('')}
 ${ext.length>3?`<details><summary>More links and references</summary><div class="copy links">${ext.slice(3).join('')}</div></details>`:''}
 ${related.length?`<details><summary>Related projects</summary><div class="copy links">${related.map(id=>`<a href="${project(id)}">${esc(titles(id))}</a>`).join('')}</div></details>`:''}
 ${p.contact?`<div class="collab">${p.contact}</div>`:''}</section></div>`;
}

const all=Object.values(items);
const stage=p=>['Idea','In design','Proposal + simulation','Study design','Forthcoming'].includes(p.meta.Status)?'Ideas and plans':['Ongoing','In progress','Fall 2026','Pre-launch'].includes(p.meta.Status)?'In progress':['MVP','Pilot on Jibo','Prototype','Working demo','Demoed','Designed'].includes(p.meta.Status)?'Prototypes and demos':'Built and completed';
const priority={'Built and completed':0,'Prototypes and demos':1,'In progress':2,'Ideas and plans':3};
const profile={q:'',a:'',s:'',sort:'By stage'};
function archive(){
 const options=(a,d,selected)=>[[d,''],...a.map(v=>[v,v])].map(([title,v])=>`<option ${v===selected?'selected':''} value="${esc(v)}">${esc(title)}</option>`).join('');
 return `<div class="wrap archive"><div class="kicker">Ashrit Verma</div><h1>Project archive</h1><div class="filters">
 <label>Search<input type="search" placeholder="Name, keyword or #tag" id="q" value="${esc(profile.q)}"></label>
 <label>Area<select id="a">${options([...new Set(all.map(p=>p.area))].sort(),'All areas',profile.a)}</select></label>
 <label>Stage<select id="s">${options(Object.keys(priority),'All stages',profile.s)}</select></label>
 <label>Sort<select id="sort">${options(['Newest','Oldest','Title'],'By stage',profile.sort)}</select></label></div>
 <div class="result-count"><span id="count" aria-live="polite"></span><button id="reset">Clear filters</button></div>
 <div id="results"></div></div>`;
}
function listenArchive(){
 const form=['q','a','s','sort'].map(t=>document.getElementById(t));
 function render(){
  form.forEach(el=>profile[el.id]=el.value);
  const words=profile.q.toLowerCase().trim().split(/\s+/);
  const results=all.filter(p=> (!profile.s||stage(p)===profile.s)&&(!profile.a||profile.a===p.area)&&words.every(w=>w.startsWith('#')?p.tags.includes(w.slice(1)):[p.title,p.slug,p.area,p.desc,p.meta.Years,p.meta.Status,...p.tags].join(' ').toLowerCase().includes(w)));
  const year=p=>Number(p.meta.Years.slice(-4))||0;
  const cmp=(a,b)=>a.title.localeCompare(b.title);
  results.sort((a,b)=>profile.sort==='Title'?cmp(a,b):profile.sort==='Newest'?year(b)-year(a)||cmp(a,b):profile.sort==='Oldest'?year(a)-year(b)||cmp(a,b):priority[stage(a)]-priority[stage(b)]||year(b)-year(a)||cmp(a,b));
  document.querySelector('#count').textContent=results.length+' of '+all.length+' projects';
  let last='';
  document.querySelector('#results').innerHTML=results.map(p=>{
   const g=stage(p);
   let heading=(!profile.sort&&last!==g)?`<h2>${g}</h2>`:'';
   last=g;
   return heading+`<article class="row"><span>${esc(p.meta.Years)}</span><div><h3><a href="${project(p.slug)}">${esc(p.title)}</a></h3><p>${esc(p.desc)}</p>
   <div class="tags">${p.tags.map(tag=>`<button data-tag="${esc(tag)}">#${esc(tag)}</button>`).join('')}</div></div><span>${esc(p.area)}</span><span>${esc(status(p))}</span></article>`;
  }).join('')||'<p class="empty">No matches. Try a different word or clear the filters.</p>';
 }
 document.querySelector('#results').onclick=event=>{if(event.target.dataset.tag){form[0].value='#'+event.target.dataset.tag;render();form[0].focus()}};
 form.forEach(e=>e.addEventListener('input',render));
 document.querySelector('#reset').onclick=()=>{form.forEach(e=>e.value='');render();form[0].focus()};
 render();
}
const map={'portfolio/personal-robots':'robots','portfolio/personal-robotics':'robots','portfolio/cyborg-psychology':'cyborg','portfolio/ccc':'ccc',portfolio:'projects','home--about':'home','home--contact':'home'};
let stop=null,previous='',visitedArchive=false;
function route(){
 const hash=location.hash.slice(1);
 if(hash==='content'&&previous){main.focus();return}
 const key=hash==='content'?HOME:Object.hasOwn(map,hash)?map[hash]:hash||HOME;
 const [base,id,part]=key.split('/');
 const isCase=base==='projects'&&!!id&&(id==='dialogue'||Object.hasOwn(items,id));
 const k=isCase?(visitedArchive||HOME==='archive'?'archive':sets[HOME]&&sets[HOME].includes(id)?HOME:'projects'):key;
 const heading=isCase?titles(id):(groupNames[k]||'Portfolio');
 document.title=(k==='home'?'Ashrit Verma — Human–AI interaction':heading+' — Ashrit Verma');
 const sameCase=isCase&&previous===base+'/'+id;
 if(!sameCase){
  if(typeof stop==='function')stop();
  stop=null; chrome(k);
  if(isCase){
   main.innerHTML=detail(id);galleryEvents(id);
   const canvas=document.getElementById('sandbox');
   if(canvas)stop=window.PortfolioDemos[demos[id]](canvas);
   if(visitedArchive){const a=main.querySelector('.crumb');a.href='#archive';a.textContent='Archive'}
  }else if(Object.hasOwn(sets,k))main.innerHTML=group(k);
  else if(k==='home')main.innerHTML=about();
  else if(k==='archive'){main.innerHTML=archive();listenArchive()}
  else if(k==='blog')main.innerHTML='<div class="wrap bio"><h1>Blog</h1><p>More coming soon!</p></div>';
  else main.innerHTML=`<div class="wrap bio"><h1>Project not found</h1><a class="read" href="${page('archive')}">Browse all projects</a></div>`;
 }
 if(!sameCase)motion();
 if(!isCase)visitedArchive=k==='archive';
 previous=isCase?base+'/'+id:key;
 const anchor=(part==='demo'?'demo':hash.startsWith('home--')?hash:'');
 const target=anchor&&document.getElementById(anchor);
 if(target){target.focus({preventScroll:true});target.scrollIntoView({block:'start'})}
 else{window.scrollTo(0,0); if(hash)main.focus({preventScroll:true})}
}
window.addEventListener('hashchange',route);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const menu=document.querySelector('.nav-toggle[aria-expanded="true"]');if(menu){menu.click();menu.focus()}}});
route();
})();
