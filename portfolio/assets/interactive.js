// A schematic gesture comparison. The paths illustrate the two commands,
// not measured joint traces or footage of the Gazebo run.
window.classicDemos = window.classicDemos || {};
window.classicDemos.arm = function (el) {
  if (el.querySelector('.ur-demo')) return;
  const table = 195, start = 174, bet = 275;
  const arm = (kind) => `
    <svg data-arm="${kind}" viewBox="0 0 400 242" fill="none" stroke="currentColor"
         stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
      <g stroke-width=".8" opacity=".16">
        <path d="M0 176H400 M0 192H400 M0 214H400 M0 241H400"/>
        ${Array.from({length:9}, (_, i) => `<path d="M${i*50} 176l${(i-4)*21} 65"/>`).join('')}
      </g>
      <g stroke-width="1" opacity=".58">
        <ellipse cx="${bet}" cy="${table}" rx="26" ry="9"/>
        <path d="M306 191l29-6 23 18-29 6z M322 187l32-4 19 20-19 2" fill="var(--bg)"/>
        <path d="M326 185l32-4 17 18-32 4z" fill="var(--bg)"/>
        <path d="M343 193l5-4 9 2-5 4z" fill="currentColor" stroke="none"/>
      </g>
      <ellipse cx="80" cy="197" rx="53" ry="6" stroke="none" fill="currentColor" opacity=".08"/>
      <g stroke-width="1.2" fill="var(--bg)">
        <path d="M46 189q34-8 68 0v6q-34 8-68 0z"/>
        <path d="M46 189q34 8 68 0" opacity=".6"/>
        <path d="M61 160h38l5 29q-24 5-48 0z"/>
        <path d="M58 182q22 5 44 0m-43-4q21 5 42 0" opacity=".6"/>
      </g>
      <ellipse data-shadow cy="195" rx="24" ry="4" fill="var(--pf-accent)" stroke="none" opacity=".14"/>
      <g data-chip stroke="#ff9090" stroke-width=".9">
        <path d="M-13-9h26v9c0 4-26 4-26 0z" fill="#b63b43"/>
        <ellipse cy="-9" rx="13" ry="3.2" fill="#ee5961"/>
        <path d="M-8-6v8m8-8v8m8-8v8" stroke-width="3" stroke="#ffe1dc"/>
      </g>
      <g stroke-width="1.4" fill="var(--bg)">
        ${[109,104].map(len => `
          <g data-link>
            <path d="M0-10L${len}-8V8L0 10z"/>
            <path d="M20-9V9 M${len-18}-8V8 M23 4H${len-21}" stroke-width=".8" opacity=".65"/>
            <path d="M25-6H${len-23}V6H25z" fill="currentColor" opacity=".08" stroke="none"/>
          </g>`).join('')}
        <g data-hand>
          <path d="M0-9h26q9 0 9 9v18H17V9H0Z"/>
          <circle cx="26" r="8" fill="var(--bg)"/>
          <circle cx="26" r="4.8" fill="var(--pf-accent)" stroke="none"/>
          <path d="M13 17h26v6H13z M11 23h30v13l-6 5H17l-6-5z"/>
          <path d="M19 29h14m-14 4h14" opacity=".55"/>
          ${[-1,1].map(sign => `
            <g transform="translate(26 0) scale(${sign} 1)">
              <g data-finger>
                <path data-knuckle/>
                <g data-tip>
                  <path d="M0 0h6v16H0z M-2 9H0v7h-2Z"/>
                  <circle cx="3" cy="0" r="3"/>
                </g>
                <circle cx="10" cy="40" r="3"/>
              </g>
            </g>`).join('')}
        </g>
        ${[17,15,12].map(r => `
          <g data-joint>
            <circle r="${r}"/>
            <circle r="${r-3}" fill="var(--pf-accent)" stroke="none" opacity=".24"/>
            <circle r="${r-5}" stroke="var(--pf-accent)" fill="var(--bg)"/>
            <circle r="${r-8}" fill="var(--pf-accent)" stroke="none"/>
          </g>`).join('')}
      </g>
      <g stroke="var(--pf-accent)" stroke-width="1.5">
        ${kind==='stand' ? '<path d="M213 216H291" stroke-dasharray="2 4"/><path d="M220 211l-7 5 7 5m64-10 7 5-7 5"/>'
          : kind==='hit' ? '<path d="M212 155v40" stroke-dasharray="2 4"/><path d="M207 188l5 7 5-7"/><path data-tap d="M232 204l-5 5m22-4v8m17-9 5 5"/>'
          : '<path d="M174 212h101" stroke-dasharray="2 4"/><path d="M268 207l7 5-7 5"/>'}
      </g>
    </svg>`;

  el.innerHTML = `
    <style>
      .ur-demo { margin:1.75rem auto; max-width:72rem }
      .ur-demo [hidden] { display:none !important }
      .ur-demo .ur-head, .ur-demo .ur-bottom { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:.7rem 1rem }
      .ur-demo .ur-head h2 { margin:0; font:700 clamp(1.25rem,2.5vw,1.7rem)/1.15 var(--mh-display); letter-spacing:-.02em }
      .ur-demo .ur-caption { margin:.55rem 0 1rem; color:var(--muted); font-size:.92rem }
      .ur-demo .ur-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:clamp(.4rem,2vw,1.35rem) }
      .ur-demo svg { display:block; width:100%; height:auto }
      .ur-demo button { border:1px solid var(--rule); color:var(--fg); background:none; font:inherit; cursor:pointer; min-height:44px; padding:.35rem .8rem }
      .ur-demo button:focus-visible { outline:2px solid var(--pf-accent); outline-offset:3px }
      .ur-demo button:is(:hover,:focus-visible), .ur-demo .ur-picked { border-color:var(--pf-accent); color:var(--pf-accent) }
      .ur-demo button.ur-guess { padding:0; background:var(--bg); font:700 1rem/1.3 var(--mh-display) }
      .ur-demo .ur-guess span { display:block; padding:.7rem; border-top:1px solid var(--rule) }
      .ur-demo .ur-bottom { margin-top:1rem; font-size:.95rem }
      .ur-demo .ur-feedback { flex:1 1 19rem }
      .ur-demo .ur-pause { font-size:.85rem; min-width:5rem }
      .ur-demo .ur-place { border:1px solid var(--rule); display:grid; align-items:center; grid-template-columns:minmax(0,1fr) minmax(0,1fr) }
      .ur-demo .ur-steps { display:grid; gap:.55rem; justify-items:start; padding:1.1rem }
      .ur-demo .ur-steps button { display:flex; text-align:left; align-items:baseline; gap:.8rem; border:none; padding:.4rem 0; color:var(--muted) }
      .ur-demo .ur-steps button:is(:hover,[aria-pressed="true"]) { color:var(--pf-accent) }
      .ur-demo .ur-steps b { font:normal .88rem var(--mono) }
      @media(max-width:42rem) {
        .ur-demo .ur-place { grid-template-columns:minmax(0,1fr) }
        .ur-demo .ur-steps { gap:0; padding:.5rem 1rem }
        .ur-demo .ur-guess span { padding:.55rem .2rem; font-size:.92rem }
      }
    </style>
    <div class="ur-demo">
      <div class="ur-head">
        <h2>Which one means “hit”?</h2>
        <button type="button" class="ur-pause">Pause</button>
      </div>
      <div class="ur-caption">Illustration of our ROS and Gazebo simulation. The player chose the move. The arm had to make it legible.</div>
      <div class="ur-grid">
        <button type="button" class="ur-guess" aria-label="A, a side-to-side sweep">${arm('stand')}<span>A</span></button>
        <button type="button" class="ur-guess" aria-label="B, a tap on the table">${arm('hit')}<span>B</span></button>
      </div>
      <div class="ur-place" hidden>
        ${arm('bet')}
        <div class="ur-steps" role="group" aria-label="Show a step">
          <button type="button"><b>01</b> Close the gripper.</button>
          <button type="button"><b>02</b> Lift and carry the chip.</button>
          <button type="button"><b>03</b> Open over the betting circle.</button>
        </div>
      </div>
      <div class="ur-bottom">
        <div role="status" class="ur-feedback">Choose a gesture to reveal both commands.</div>
        <button type="button" class="ur-mode">Move a chip →</button>
      </div>
    </div>`;

  // Planar inverse kinematics keeps both links rigid as the gripper moves.
  function drawArm(svg) {
    const links = svg.querySelectorAll('[data-link]'), joints = svg.querySelectorAll('[data-joint]');
    const hand = svg.querySelector('[data-hand]'), chip = svg.querySelector('[data-chip]');
    const shadow = svg.querySelector('[data-shadow]'), impact = svg.querySelector('[data-tap]');
    const knuckles = svg.querySelectorAll('[data-knuckle]'), tips = svg.querySelectorAll('[data-tip]');
    const move = (node,x,y,theta=0) =>
      node.setAttribute('transform', `translate(${x} ${y}) rotate(${theta*180/Math.PI})`);
    return (x, y, opening=0, cx=start, cy=table) => {
      const wx=x-26, wy=y-81, dx=wx-80, dy=wy-162, distance=Math.hypot(dx,dy);
      const angle=Math.atan2(dy,dx)-Math.acos(Math.min(1,(distance**2+109**2-104**2)/(2*109*distance)));
      const ex=80+109*Math.cos(angle), ey=162+109*Math.sin(angle);
      move(links[0],80,162,angle);
      move(links[1],ex,ey,Math.atan2(wy-ey,wx-ex));
      move(joints[0],80,162);
      move(joints[1],ex,ey);
      move(joints[2],wx,wy);
      move(hand,wx,wy);
      const grip=7+opening;
      for (const k of knuckles) k.setAttribute('d',`M7 40l${grip-1} 13 -2 12h6l2-12L13 40z`);
      for (const t of tips) move(t,grip+5,65);
      move(chip,cx,cy);
      shadow.setAttribute('cx',x);
      if (impact) impact.setAttribute('opacity',Math.max(0,1-(table-y)/8));
    };
  }

  const sweep=drawArm(el.querySelector('[data-arm=stand]')), tap=drawArm(el.querySelector('[data-arm=hit]'));
  const transfer=drawArm(el.querySelector('[data-arm=bet]'));
  const grid=el.querySelector('.ur-grid'), place=el.querySelector('.ur-place'), heading=el.querySelector('h2');
  const feedback=el.querySelector('.ur-feedback'), mode=el.querySelector('.ur-mode'), pause=el.querySelector('.ur-pause');
  const steps=Array.from(el.querySelectorAll('.ur-steps button')), guesses=Array.from(el.querySelectorAll('.ur-guess'));
  let movingChip=false, reply='', elapsed=0, last=0, frame=0, inView=false, paused=false;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const motionOff=()=>reduced.matches || document.body.classList.contains('motion-off');
  function draw() {
    if (!movingChip) {
      const a=elapsed*Math.PI/1400;
      sweep(252+36*Math.cos(a),163,5);
      tap(249,table-38*(1-Math.cos(2*a))/2);
      return;
    }
    // Progress through one human-commanded bet. Reset only on request.
    const phase=(t,d)=>{
      const r=Math.min(1,Math.max(0,(elapsed-t)/d));
      return r*r*(3-2*r);
    };
    const x=start+(bet-start)*phase(1490,1100);
    const lift=45*(phase(890,600)-phase(2590,580));
    transfer(x,table-lift-35*(1-phase(0,540)+phase(3550,500)),
      3+8*(1-phase(540,350)+phase(3170,380)),x,table-lift);
    const active=elapsed<890?0:elapsed<2590?1:2;
    steps.forEach((button,i)=>button.setAttribute('aria-pressed',String(active===i)));
  }
  function tick(now) {
    elapsed+=last ? Math.min(60,now-last) : 0;
    last=now;
    draw();
    if (movingChip && elapsed>=4050) { paused=true; sync(); }
    else frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last=0;
    pause.hidden=motionOff();
    pause.textContent=paused ? (movingChip && elapsed>=4050 ? 'Replay' : 'Play') : 'Pause';
    if (!paused && !motionOff() && !document.hidden && inView) frame=requestAnimationFrame(tick);
  }
  pause.onclick=()=>{
    if (movingChip && elapsed>=4050) elapsed=0;
    paused=!paused;
    sync();
  };
  guesses.forEach((button,index)=>{
    button.onclick=()=>{
      guesses.forEach((b,i)=>{
        b.classList.toggle('ur-picked',i===index);
        b.querySelector('span').textContent=i?'B · Hit':'A · Stand';
        b.setAttribute('aria-label',i?'B, tap to hit':'A, sweep to stand');
      });
      reply=(index?'You got it. ':'That’s “stand.” ')+'Tap for another card. Sweep to keep your hand.';
      feedback.textContent=reply;
    };
  });
  mode.onclick=()=>{
    movingChip=!movingChip;
    grid.hidden=movingChip;
    place.hidden=!movingChip;
    heading.textContent=movingChip?'Bet one chip':'Which one means “hit”?';
    mode.textContent=movingChip?'← Gestures':'Move a chip →';
    feedback.textContent=movingChip?'Choose a step to inspect the gripper.':reply||'Choose a gesture to reveal both commands.';
    elapsed=movingChip && motionOff()?880:0;
    paused=false;
    draw();
    sync();
  };
  steps.forEach((b,i)=>{
    b.onclick=()=>{
      paused=true;
      elapsed=[880,2040,4050][i];
      draw();
      sync();
    };
  });
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting; sync()}).observe(el);
  new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',sync);
  draw();
  sync();
};

;
// Small local illustrations. No session state, sensors or model calls.
(() => {
  'use strict';
  const demos = window.classicDemos ||= {};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => reduced.matches || document.body.classList.contains('motion-off');
  const style = document.createElement('style');
  style.textContent = `
    .cl-lab { margin:2rem 0; padding-top:1.75rem; border-top:1px solid var(--rule); }
    .cl-lab h2 { margin:0 0 .55rem; font:700 1.5rem/1.15 var(--mh-display); }
    .cl-lab p { margin:0 0 1rem; color:var(--muted); line-height:1.45; max-width:74ch; }
    .cl-lab canvas { display:block; width:100%; height:auto; }
    .cl-lab .cl-field { position:relative; border:1px solid var(--rule); }
    .cl-lab .cl-strip { display:flex; flex-wrap:wrap; align-items:center; gap:.55rem 1.5rem; padding:.75rem 1rem; border:1px solid var(--rule); border-top:0; font-size:.9rem; }
    .cl-lab .cl-strip label { display:flex; flex-wrap:wrap; align-items:center; gap:.5rem 1rem; flex:1 1 15rem; }
    .cl-lab input { accent-color:var(--fg); min-width:0; width:6rem; flex:1; margin:0; cursor:pointer; min-height:2.75rem; }
    .cl-lab button { font:500 .9rem/1 var(--mh-text); border:1px solid var(--fg); background:var(--bg); color:var(--fg); min-height:2.75rem; cursor:pointer; padding:.75rem 1rem; }
    .cl-lab :is(button,input):focus-visible { outline:2px solid var(--pf-accent); outline-offset:3px; }
    .cl-lab input:is(:hover,:focus-visible) { accent-color:var(--pf-accent); }
    .cl-lab button:is(:hover,:focus-visible) { background:var(--pf-accent); border-color:var(--pf-accent); color:#000; }
    .cl-lab .cl-field::before { position:absolute; inset:0 50% 0 auto; width:1px; background:var(--rule); }
    .cl-lab .cl-pair::before { content:''; }
    .cl-lab .cl-times { display:grid; grid-template-columns:1fr 1fr; text-align:center; padding-bottom:.8rem; font-size:.85rem; }
    .cl-lab .cl-scope { height:clamp(12rem,26vw,21rem); }
    .cl-lab .cl-stage { height:clamp(15rem,27vw,21rem); background:radial-gradient(var(--rule) .85px, transparent 1px) center / 19px 19px; }
    .cl-lab .cl-star { position:absolute; top:50%; left:50%; padding:0; aspect-ratio:1; width:60px; transform:translate(-50%,-50%); border:0; background:transparent; touch-action:manipulation; }
    .cl-lab .cl-star:is(:hover,:focus-visible) { background:transparent; color:var(--pf-accent); }
    .cl-lab .cl-star svg { display:block; width:100%; fill:currentColor; }
    .cl-lab .cl-code { padding:.7rem 1rem; display:flex; flex-wrap:wrap; align-items:baseline; gap:.4rem 1.25rem; border:1px solid var(--rule); border-bottom:0; }
    .cl-lab code { color:var(--muted); font: .85rem/1.4 var(--mono); }
    .cl-lab code b { color:var(--fg); }
    .cl-lab .cl-tally { margin-left:auto; font-weight:700; font-variant-numeric:tabular-nums; }
  `;
  document.head.append(style);

  // Animate only while a panel is visible. Reduced motion still lets people
  // adjust all the controls and try each demo one step at a time.
  function animate(el, paint, hide) {
    let visible = false, frame = 0, elapsed = 0, last = 0;
    function tick(now) {
      if (now - last >= 32) {
        elapsed += Math.min(.06, (now - last)/1000);
        last = now;
        if (paint(elapsed, false) === false) return;
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) { hide?.(); return; }
      const paused = still();
      if (paint(elapsed, paused) !== false && !paused) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    }).observe(el);
    new MutationObserver(sync).observe(document.body, { attributes:true, attributeFilter:['class'] });
    reduced.addEventListener('change',sync);
    document.addEventListener('visibilitychange',sync);
    el.addEventListener('input',sync);
    new ResizeObserver(sync).observe(el);
    return sync;
  }
  function lab(el, title, note, body) {
    el.classList.add('cl-lab');
    el.innerHTML = `<h2>${title}</h2><p>${note}</p>${body}`;
    return selector => el.querySelector(selector);
  }

  demos.prima = el => {
    const get = lab(el, 'Can you spot the drift?',
      'The input stays the same. Turn up the drift to dim one patch of the second E. This illustration uses simulated points of light.',
      `<div class="cl-field cl-pair"><canvas width="1440" height="500" role="img" aria-label="Two identical letters E made of light. The upper right of the second E gradually dims."></canvas>
        <div class="cl-times"><span>First session</span><span>Later session</span></div></div>
       <div class="cl-strip"><label>Patch dimming <input type="range" min="0" max="100" value="75" aria-label="Patch dimming"></label>
        <button type="button">Replay drift</button></div>`);
    const ctx = get('canvas').getContext('2d'), slider = get('input'), replay = get('button');
    const points = [];
    // Hexagonal sampling, with a soft halo for each point.
    for (let j=-12; j<=12; j++) for (let i=-12; i<=12; i++) {
      const x = i + (j & 1)*.5, y = j * Math.sqrt(3)/2;
      const lit = x >= -5 && x <= 5 && Math.abs(y) < 7.5 &&
        (x <= -3.4 || Math.abs(y) >= 6 || (x < 4 && Math.abs(y) < 1));
      const patch = Math.exp(-((x-3)**2+(y+5.8)**2)/16);
      points.push({x,y,patch,lit});
    }
    points.sort((a,b) => Math.hypot(a.x,a.y)-Math.hypot(b.x,b.y));
    points.length = 378;
    const dot = document.createElement('canvas');
    dot.width = dot.height = 64;
    const c = dot.getContext('2d'), light = c.createRadialGradient(32,32,0,32,32,32);
    light.addColorStop(0,'#fff');
    light.addColorStop(.2,'#ffffffea');
    light.addColorStop(.5,'#ffffff30');
    light.addColorStop(1,'#ffffff00');
    c.fillStyle = light;
    c.fillRect(0,0,64,64);
    let start = 0, cycling = true, target = 75, drawn = -1;
    function render(value) {
      if (drawn === value) return;
      drawn = value;
      ctx.clearRect(0,0,1440,500);
      for (const side of [0,1]) for (const p of points) {
        const gain = 1 - p.patch * side * value / 100;
        ctx.globalAlpha = p.lit ? Math.round(13*gain)/13 : .055;
        ctx.drawImage(dot, 360+side*720+p.x*22-24,250+p.y*22-24,48,48);
      }
      ctx.globalAlpha = 1;
    }
    slider.oninput = () => { cycling = false; target = +slider.value; render(target); };
    const sync = animate(el, (t,paused) => {
      replay.textContent = paused ? 'Toggle drift' : 'Replay drift';
      if (!cycling) return false;
      if (start === null) start = t;
      const f = paused ? 1 : Math.min(1, (t-start)/3.5);
      const value = Math.round(target * f*f*(3-2*f));
      render(value);
      slider.value = value;
      if (f === 1) cycling = false;
      return cycling;
    });
    replay.onclick = () => {
      target = target || 75;
      if (still()) {
        slider.value = +slider.value ? 0 : target;
        render(+slider.value);
      } else { start = null; cycling = true; sync(); }
    };
  };

  demos['brain-music'] = el => {
    const get = lab(el, 'Play the signal',
      'Slide between two simulated EEG bands to shape the tempo and the waveform. This browser sketch synthesizes its own notes. The full project uses Muse and Lyria.',
      `<div class="cl-field"><canvas class="cl-scope" role="img" aria-label="A flowing stack of waves. As the signal moves toward beta, the waves become more tightly spaced and the music speeds up."></canvas></div>
       <div class="cl-strip"><button type="button">Play sound</button>
       <label>Alpha <input type="range" min="0" max="100" value="36" aria-label="Alpha to beta balance"> Beta</label>
       <span class="cl-bpm"></span></div>`);
    const canvas = get('canvas'), ctx = canvas.getContext('2d'), dial = get('input'), play = get('button');
    const mix = () => +dial.value/100;
    const tempo = () => Math.round(64 + 64*mix());
    dial.oninput = () => {
      get('.cl-bpm').textContent = tempo()+' bpm';
      dial.setAttribute('aria-valuetext', (100-dial.value)+'% alpha, '+dial.value+'% beta');
    };
    dial.oninput();
    let audio, timer, pulse = 0;
    function stop() {
      clearTimeout(timer);
      if (audio) { audio.close(); audio = null; }
      play.textContent = 'Play sound';
    }
    play.onclick = async () => {
      if (audio) { stop(); return; }
      try {
        const ac = audio = new (window.AudioContext || window.webkitAudioContext)();
        play.textContent = 'Stop sound';
        await ac.resume();
        if (ac !== audio) return;
        const chords = [[50,57,64,66,69],[45,52,59,61,64],[47,54,57,62,66],[43,50,57,59,62]];
        const pattern = [0,2,4,1,3,2,4,3];
        let i = 0, next = ac.currentTime+.05;
        function note(key, gain, length) {
          const osc = ac.createOscillator(), amp = ac.createGain();
          osc.frequency.value = 440 * 2**((key-69)/12);
          amp.gain.setValueAtTime(0,next);
          amp.gain.linearRampToValueAtTime(gain,next+.025);
          amp.gain.exponentialRampToValueAtTime(.0001,next+length);
          osc.connect(amp).connect(ac.destination);
          osc.start(next);
          osc.stop(next+length);
        }
        function score() {
          if (ac !== audio) return;
          if (next < ac.currentTime) next = ac.currentTime+.02;
          while (next < ac.currentTime+.12) {
            const chord = chords[Math.floor(i/8)%4], key = chord[pattern[i%8]];
            if (i%8 === 0) note(chord[0]-12,.09,3.5);
            note(key,.094,1.9-.7*mix());
            note(key+12,.035*mix()+.001,1.1);
            pulse = next;
            next += 30/tempo();
            i++;
          }
          timer = setTimeout(score,45);
        }
        score();
      } catch { stop(); play.textContent = 'Audio unavailable'; play.disabled = true; }
    };
    window.addEventListener('hashchange',stop);
    window.addEventListener('pagehide',stop);
    animate(el, (t,paused) => {
      const scale = Math.min(2,devicePixelRatio || 1);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (canvas.width !== Math.round(w*scale) || canvas.height !== Math.round(h*scale)) {
        canvas.width = Math.round(w*scale);
        canvas.height = Math.round(h*scale);
      }
      ctx.setTransform(scale,0,0,scale,0,0);
      ctx.clearRect(0,0,w,h);
      const k = mix(), beat = audio && !paused ? Math.exp(-7*Math.abs(audio.currentTime-pulse)) : 0;
      ctx.strokeStyle = '#fff';
      for (let j=-15; j<=15; j++) {
        ctx.globalAlpha = .78 - .042*Math.abs(j);
        ctx.lineWidth = j === 0 ? 1.7 : .9;
        ctx.beginPath();
        for (let x=0; x<=w; x+=3) {
          const u = x/w, f = 2*Math.PI*u;
          const phase = (2+4*k)*f-1.7*t+j*.085;
          const envelope = Math.sin(Math.PI*u)**2;
          const wave = .67*Math.sin(phase) + .33*Math.cos(phase*1.63+j*.08+t);
          const y = .5 + j*.0095 + envelope*(.255+.062*beat)*wave;
          ctx.lineTo(x,y*h);
        }
        ctx.stroke();
      }
    }, stop);
  };

  demos['spark-studio'] = el => {
    const get = lab(el, 'Catch five stars',
      'Try a round, then remix it. Change the star’s size or speed and watch the code update. You can also focus the star and press Space.',
      `<div class="cl-code"><code>size = <b class="cl-size"></b></code><code>speed = <b class="cl-speed"></b></code><span class="cl-tally" role="status"></span></div>
       <div class="cl-field cl-stage"><button class="cl-star" type="button" aria-label="Catch star"><svg aria-hidden="true" viewBox="0 0 100 100"><path d="M50 1 Q56 44 99 50 Q56 56 50 99 Q44 56 1 50 Q44 44 50 1"/></svg></button></div>
       <div class="cl-strip"><label>Size <input type="range" aria-label="Star size" min="44" max="110" value="74"></label>
       <label>Speed <input type="range" aria-label="Star speed" min="0" max="5" value="2"></label>
       <button type="button" class="cl-reset">Restart</button></div>`);
    const field = get('.cl-stage'), star = get('.cl-star'), [size,speed] = el.querySelectorAll('input');
    const reset = get('.cl-reset'), tally = get('.cl-tally');
    const route = [[.22,.45],[.68,.22],[.39,.76],[.8,.57],[.44,.3]];
    let caught = 0, phase = 0, last = 0;
    function settings() {
      star.style.width = size.value+'px';
      get('.cl-size').textContent = size.value;
      get('.cl-speed').textContent = speed.value;
    }
    function score() {
      tally.textContent = caught === 5 ? '5 / 5 · You got them all!' : caught+' / 5';
      reset.textContent = caught === 5 ? 'Play again' : 'Restart';
      star.hidden = caught === 5;
    }
    el.addEventListener('input',settings);
    settings();
    score();
    const sync = animate(el, (t,paused) => {
      if (caught === 5) return false;
      phase += (t-last) * speed.value * .66;
      last = t;
      const [x,y] = route[caught], dx = paused ? 0 : Math.sin(phase)*.15, dy = paused ? 0 : Math.sin(phase*1.83)*.18;
      const pad = size.value/2 + 6;
      star.style.left = (pad+(field.clientWidth-2*pad)*(x+dx))+'px';
      star.style.top = (pad+(field.clientHeight-2*pad)*(y+dy))+'px';
      return +speed.value > 0;
    });
    star.onclick = () => {
      if (caught < 5) caught++;
      score();
      if (caught === 5) reset.focus({preventScroll:true});
      sync();
    };
    reset.onclick = () => { caught = 0; phase = 0; score(); sync(); star.focus({preventScroll:true}); };
  };
})();

;
// Standalone, deterministic illustrations. Only Jibo uses logged totals.
(() => {
  'use strict';
  const demos = window.classicDemos ||= {};
  const style = document.createElement('style');
  style.textContent = `
    .cl-social { margin:2rem 0; padding-top:1.75rem; border-top:1px solid var(--rule); container-type:inline-size; }
    .cl-social h2 { margin:0 0 .55rem; font:700 1.5rem/1.15 var(--mh-display); }
    .cl-social p { margin:0 0 1rem; color:var(--muted); font-size:1rem; line-height:1.5; max-width:74ch; }
    .cl-social .cs-menu { display:grid; grid-auto-columns:minmax(0,1fr); grid-auto-flow:column; }
    .cl-social :is(button,select) { min-height:44px; padding:.625rem; border:1px solid var(--rule); font:500 .92rem/1.25 var(--mh-text); background:var(--bg); color:var(--fg); cursor:pointer; }
    .cl-social :is(button,select):hover { color:var(--pf-accent); }
    .cl-social button[aria-pressed=true] { color:var(--pf-accent); border-color:var(--pf-accent); }
    .cl-social :is(button,select,input):focus-visible { outline:2px solid var(--pf-accent); outline-offset:2px; z-index:1; }
    .cl-social .cs-grid { display:grid; grid-template-columns:minmax(0,2fr) minmax(0,3fr); gap:1px; border:1px solid var(--rule); background:var(--rule); }
    .cl-social .cs-grid > div { padding:clamp(1rem,3cqi,2rem); display:grid; align-content:center; gap:.95rem; background:var(--bg); }
    .cl-social .cs-grid svg { width:100%; display:block; max-width:24rem; margin:auto; }
    .cl-social .cs-list { list-style:none; margin:0; padding:0; display:grid; gap:.75rem; }
    .cl-social .cs-list li { display:grid; grid-template-columns:3.6rem 1fr; gap:.6rem; font-size:.96rem; line-height:1.46; }
    .cl-social .cs-list b, .cl-social .cs-blue { color:var(--pf-accent); }
    .cl-social .cs-rule { font-size:.85rem; color:var(--muted); line-height:1.5; }
    .cl-social .cs-note { font-size:1rem; line-height:1.45; border:1px solid var(--rule); border-top:0; padding:1rem; }
    .cl-social .cs-listen { display:flex; flex-wrap:wrap; align-items:end; gap:.8rem; margin-top:1rem; }
    .cl-social .cs-listen label { display:grid; gap:.45rem; min-width:0; }
    .cl-social .cs-listen select { min-width:0; max-width:100%; }
    .cl-social .cs-listen button:disabled { cursor:default; color:var(--muted); }
    .cl-social .cs-judgment:not(:empty) { margin-top:.8rem; border-left:2px solid var(--pf-accent); padding-left:1rem; line-height:1.5; }
    .cl-social .cs-judgment p { margin:.5rem 0; }
    .cl-social .cs-count { display:block; font-size:clamp(1.25rem,3cqi,1.8rem); letter-spacing:-.04em; font-weight:700; margin-bottom:.2rem; }
    .cl-social .cs-chart { display:flex; flex-wrap:wrap; gap:.5rem 1rem; align-items:center; justify-content:space-between; }
    .cl-social .cs-chart label { display:flex; flex-wrap:wrap; align-items:center; gap:.5rem; }
    .cl-social .cs-center { text-align:center; }
    .cl-social .cs-jibo { max-height:11rem; }
    .cl-social .cs-chat { display:flex; flex-direction:column; gap:.8rem; }
    .cl-social .cs-chat div { max-width:88%; padding:.65rem .9rem; background:var(--card); font-size:.97rem; line-height:1.5; }
    .cl-social .cs-chat small { display:block; font-weight:700; margin-bottom:.15rem; color:var(--pf-accent); }
    .cl-social .cs-chat .cs-out { align-self:flex-end; border:1px solid var(--rule); background:var(--bg); }
    .cl-social .cs-chat .cs-draft { border:1px dashed var(--pf-accent); }
    .cl-social .cs-switch { cursor:pointer; display:flex; align-items:center; gap:.6rem; min-height:44px; }
    .cl-social .cs-switch input { cursor:pointer; accent-color:var(--pf-accent); width:1.15rem; height:1.15rem; margin:0; }
    .cl-social .cs-two { display:grid; grid-template-columns:1fr 1fr; gap:1px; margin:0; background:var(--rule); border:1px solid var(--rule); text-align:left; }
    .cl-social .cs-two div { background:var(--bg); padding:.6rem .75rem; }
    .cl-social .cs-two dt { font-size:.8rem; line-height:1.3; color:var(--muted); margin-bottom:.2rem; }
    .cl-social .cs-two dd { margin:0; font-weight:700; line-height:1.3; font-variant-numeric:tabular-nums; }
    .cl-social .cs-rules button { text-align:left; padding:.7rem .8rem; }
    .cl-social .cs-name { display:block; font-weight:700; margin-bottom:.35rem; }
    .cl-social .cs-pair { display:flex; flex-wrap:wrap; gap:.15rem .9rem; font-size:.86rem; color:var(--muted); }
    .cl-social .cs-pair b { color:var(--fg); font-variant-numeric:tabular-nums; }
    .cl-social .cs-party > div { align-content:start; }
    .cl-social .cs-party .cs-chat { min-height:8rem; max-height:23rem; overflow-y:auto; padding-right:.35rem; overscroll-behavior:contain; }
    .cl-social .cs-party .cs-chat:focus-visible { outline:2px solid var(--pf-accent); outline-offset:4px; }
    .cl-social .cs-chat em { display:block; margin-top:.3rem; font-size:.8rem; font-style:normal; line-height:1.35; color:var(--muted); }
    .cl-social .cs-chat .cs-ai { border-left:2px solid var(--pf-accent); }
    @container (max-width:650px) {
      .cl-social .cs-grid { grid-template-columns:1fr; }
      .cl-social .cs-grid svg { max-width:17rem; }
      .cl-social button { padding:.5rem .15rem; font-size:.82rem; }
      .cl-social .cs-jibo { max-height:9rem; }
      .cl-social .cs-rules { grid-auto-flow:row; }
      .cl-social .cs-rules button { padding:.6rem .75rem; font-size:.9rem; }
      .cl-social .cs-party .cs-chat { max-height:19rem; }
    }
    @media (prefers-reduced-motion:no-preference) {
      body:not(.motion-off) .cl-social .cs-arc { animation:cs-draw 720ms ease both; }
      body:not(.motion-off) .cl-social .cs-enter { animation:cs-enter .35s ease both; }
      body:not(.motion-off) .cl-social .cs-head { transform-origin:98px 104px; animation:cs-cue 1.6s ease both; }
      body:not(.motion-off) .cl-social .cs-ring { animation:cs-enter .5s .65s ease both; }
      body:not(.motion-off) .cl-social .cs-finish { animation:cs-enter .4s 1.4s ease both; }
    }
    @keyframes cs-draw { from { stroke-dashoffset:1; } to { stroke-dashoffset:0; } }
    @keyframes cs-enter { from { opacity:0; transform:translateY(4px); } to { opacity:1; transform:none; } }
    @keyframes cs-cue { 35% { transform:rotate(-4deg); } 65% { transform:rotate(var(--cs-turn)) translateY(var(--cs-drop)); } }
  `;
  document.head.append(style);
  function setup(el,title,intro,body) {
    el.classList.add('cl-social');
    el.innerHTML = `<h2>${title}</h2><p>${intro}</p>${body}`;
    return sel => el.querySelector(sel);
  }
  function menu(el,label,choices,start,update) {
    el.setAttribute('role','group');
    el.setAttribute('aria-label',label);
    el.innerHTML = choices.map(text => `<button type="button">${text}</button>`).join('');
    const buttons = Array.from(el.children);
    function select(i) {
      buttons.forEach((b,j) => b.setAttribute('aria-pressed',String(i===j)));
      update(i);
    }
    buttons.forEach((b,i) => b.onclick = () => select(i));
    select(start);
  }

  demos.gadfly = el => {
    const get = setup(el,'Who heard whom?',
      'I counted replies to Gadfly within two minutes. By that measure, changing the subject could earn it full credit. Try both endings of this fictional conversation. Each arrow points to someone whose idea got a follow-up.',
      `<div class="cs-menu"></div><div class="cs-grid"><div class="cs-map"></div><div><ol class="cs-list"></ol></div></div>
       <div class="cs-note" role="status"></div>
       <div class="cs-listen">
         <label>Which reply, if any, made Maya feel most understood?<select></select></label>
         <button type="button" disabled>Reveal Maya’s answer</button>
       </div>
       <div class="cs-rule">Your guess stays on this page. Maya’s answers are fictional.</div>
       <div class="cs-judgment" role="status" aria-atomic="true"></div>`);
    const guess = get('.cs-listen select'), reveal = get('.cs-listen button'), judgment = get('.cs-judgment');
    const reactions = [
      [0, 'Nico’s first reply mattered. I didn’t think anyone would notice if I left.', 'Can we talk about how quickly we moved on? I’d rather keep the rest private.'],
      [1, 'When Jules asked what made it hard, I could finally say why I waited.', 'I’d like to talk about giving someone time to finish before offering advice.']
    ];
    const opening = [
      ['Maya','I almost dropped this class. It took me three weeks to ask for help.'],
      ['Nico','I’m glad you stayed, Maya.']
    ];
    const endings = [
      [['Gadfly','Should every student have an AI tutor?'],['Jules','A tutor could answer questions after office hours.'],
       ['Nico','I’d still want a person to tell me what I’m getting wrong.'],['Jules','Nico, would it help if the tutor connected you to a TA?']],
      [['Gadfly','Waits quietly.'],['Jules','Maya, what made it hard to ask?'],
       ['Maya','I thought I was the only one falling behind.'],['Nico','I felt that too, Maya. Would a small study group have helped?']]
    ];
    // Paths end at the person being addressed. Opposing curves separate mutual replies.
    const arrows = [
      [['M76 152L244 68','M234 67l10 1-6 8'],['M266 138V82','M260 91l6-9 6 9'],['M82 164H238','M229 158l9 6-9 6']],
      [['M44 141Q25 110 44 79','M35 84l9-5 1 11'],['M64 79Q83 110 64 141','M54 136l10 5 1-11'],['M244 152L76 68','M82 76l-6-8 10-1']]
    ];
    menu(get('.cs-menu'),'Gadfly’s turn',['Gadfly asks','Gadfly waits'],0,i => {
      const transcript = opening.concat(endings[i]);
      get('.cs-list').innerHTML = transcript.map(([who,line]) =>
        `<li><b>${who}</b><span class="cs-enter">${line}</span></li>`).join('');
      const nodes = [['Maya',54,56],['Gadfly',266,56],['Jules',54,164],['Nico',266,164]];
      const labels = i ? 'Jules responds to Maya. Maya responds to Jules. Nico responds to Maya.' :
        'Jules and Nico respond to Gadfly. Jules responds to Nico.';
      get('.cs-map').innerHTML = `<svg viewBox="0 0 320 222" role="img" aria-label="${labels}">
        <g stroke="var(--pf-accent)" fill="none" stroke-width="1.8" stroke-linejoin="round">
        ${arrows[i].map(([d,tip],n)=>`<path class="cs-arc" style="animation-delay:${.16*n}s" d="${d}" pathLength="1" stroke-dasharray="1"/><path d="${tip}"/>`).join('')}</g>
        ${nodes.map(([name,x,y],n) => `<g transform="translate(${x} ${y})">
          <circle r="20" fill="none" stroke="${n===(i?0:1)?'var(--pf-accent)':'currentColor'}" ${n===1&&i?'stroke-dasharray="3 3"':''}/>
          <text fill="currentColor" text-anchor="middle" y="6" font-weight="700">${name[0]}</text>
          <text fill="currentColor" text-anchor="middle" y="${y<100?-31:43}" font-size="15">${name}</text></g>`).join('')}</svg>`;
      get('.cs-note').textContent = i ? 'Two replies to Maya. We learn why she waited three weeks to ask for help.' :
        'Two replies to Gadfly. Nobody asks Maya why she waited three weeks.';
      const options = i ? ['Nico · Glad you stayed', 'Jules · What made it hard?', 'Nico · Study group'] :
        ['Nico · Glad you stayed', 'Gadfly · AI tutor', 'Jules · Office hours', 'Nico · Human feedback', 'Jules · Connect with a TA'];
      guess.innerHTML = '<option value="">Choose a reply</option>' +
        [...options,'None of these'].map((label,n) => `<option value="${n}">${label}</option>`).join('');
      guess.onchange = () => {
        judgment.textContent = '';
        reveal.disabled = guess.value === '';
      };
      guess.onchange();
      reveal.onclick = () => {
        const [answer,reason,shared] = reactions[i];
        const same = Number(guess.value) === answer;
        judgment.innerHTML = `<div class="cs-enter"><strong class="cs-blue">${same?'You and Maya picked the same reply.':'Maya picked a different reply.'}</strong>
          <p><b>Maya, privately</b> “${reason}”</p>
          <p><b>What she chooses to share</b> “${shared}”</p>
          <b>After the next meeting, I’d ask her privately</b> “Did we give you enough time to finish your thought?”</div>`;
      };
    });
  };

  // A nod and staying quiet are logged separately: Gadfly can nod at a story and
  // still ask for the floor. Counts and outcomes are from the scripted story runs
  // (three per rule with a nod; the nod is a logged choice, not a motion anyone watched).
  demos['gadfly-jibo'] = el => {
    const get = setup(el,'When is a nod enough?',
      'Choose a rule to replay a scripted story. A nod and staying quiet are counted separately, because Gadfly can nod at a story and still ask for the floor. The counts are logged runs across all three stories. Whether anyone felt heard is still an open question.',
      `<div class="cs-menu cs-rules"></div><div class="cs-grid"><div class="cs-center cs-robot"></div>
       <div><div class="cs-chart"><label>Story <select><option>Maya</option><option>Theo</option><option>Jordan</option></select></label>
       <button type="button">Replay</button></div><div class="cs-line"></div><div class="cs-answer" role="status"></div></div></div>
       <div class="cs-note"></div>`);
    const stories = [
      'Maya says her grandfather, who has dementia, talks most to a smart speaker. “My mom says that’s a mercy.”',
      'Theo begins his story with “This is kind of personal.”',
      'Jordan describes a fake video his uncle shared. He gets to the personal part later.'
    ];
    // [nodded, spoke, what happened], one row per story, one entry per rule. A string in the first slot is shown as is.
    const results = [
      [[0,1,'Gadfly challenged the story.'], [1,1,'Gadfly nodded at her first sentence. Then it treated “a mercy” as an argument and asked to speak.'], [1,0,'The rule caught the disclosure and turned the question into a nod.']],
      [[0,1,'Gadfly treated the story as a point to question.'], [1,0,'The model chose a nod at every sentence.'], [1,0,'The rule had the same outcome as the optional nod here.']],
      [[0,1,'Gadfly challenged the opening claim.'], ['In 2 of 3 runs',1,'Gadfly asked to speak before Jordan got to the personal part. In two of three runs it nodded afterward.'], [1,1,'The rule caught the disclosure too late to cancel the earlier request. Gadfly spoke, then nodded.']]
    ];
    const notes = ['The original prompt could request a turn or stay silent. There was no nod to choose.',
      'I added a third choice. The model could acknowledge the speaker with a nod. It nodded in 8 of 9 runs and stayed quiet in 3.',
      'When the model flagged a personal disclosure, the software required a nod. It nodded in all 9 runs and stayed quiet in 6.'];
    let mode;
    function play() {
      const story = get('select').selectedIndex;
      const [nod,spoke,text] = results[story][mode];
      const nodded = mode === 0 ? 'Not available' : typeof nod === 'string' ? nod : nod ? 'Yes' : 'No', quiet = spoke ? 'No, it spoke' : 'Yes';
      get('.cs-robot').innerHTML = `<svg class="cs-jibo" viewBox="0 0 210 168" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <ellipse cx="105" cy="151" rx="57" ry="9" stroke="var(--rule)"/>
        <path d="M79 79Q89 99 76 118L66 144Q105 157 144 144L134 118Q121 99 131 79"/>
        <path d="M76 118Q105 129 134 118"/>
        ${spoke ? '<path class="cs-ring" d="M75 120Q105 131 135 120" stroke="#64dcca" stroke-width="4"/>' : ''}
        <g class="cs-head" style="--cs-turn:${nod?18:-8}deg;--cs-drop:${nod?8:0}px">
          <rect x="45" y="18" width="118" height="78" rx="37" fill="var(--bg)"/>
          <rect x="73" y="26" width="82" height="62" rx="30"/>
          <circle cx="121" cy="57" r="13" stroke="none" fill="currentColor"/>
        </g></svg><dl class="cs-two cs-finish" aria-hidden="true"><div><dt>Nodded</dt><dd${nod?' class="cs-blue"':''}>${nodded}</dd></div><div><dt>Stayed quiet</dt><dd${spoke?'':' class="cs-blue"'}>${quiet}</dd></div></dl>`;
      get('.cs-line').textContent = stories[story];
      get('.cs-answer').innerHTML = `<div class="cs-finish"><span class="visually-hidden">Nodded: ${nodded}. Stayed quiet: ${quiet}. </span>${text}</div>`;
      get('.cs-note').textContent = notes[mode];
    }
    get('select').onchange = play;
    get('button').onclick = play;
    menu(get('.cs-menu'),'Runs by rule',[['Question only','No nod yet','0 / 15'],['Optional nod','8 / 9 nodded','3 / 9'],['Nod on disclosure','9 / 9 nodded','6 / 9']].map(([name,nods,quiet]) =>
      `<span class="cs-name">${name}</span><span class="cs-pair"><span>${nods.replace(/^(\d+ \/ \d+)/,'<b>$1</b>')}</span><span><b>${quiet}</b> stayed quiet</span></span>`),2,i => { mode = i; play(); });
  };

  demos.dost = el => {
    const get = setup(el,'Who gets to answer?',
      'Ari and Sam have coffee plans. Change how much Ari delegates to Döst, then try changing the day. This fictional exchange stays on this page.',
      `<div class="cs-menu"></div><div class="cs-grid">
        <div><label>Sam’s question<br><select><option>Confirm the place</option><option>Change the day</option></select></label>
          <label class="cs-switch"><input type="checkbox" checked> Sam allows assistance</label>
          <div class="cs-rule"></div></div>
        <div><div class="cs-chat">
          <div><small>Sam</small>Coffee on Saturday at 10?</div>
          <div class="cs-out"><small>Ari</small>Definitely! Our usual spot.</div>
          <div><small>Sam</small><span></span></div>
          <div class="cs-out cs-reply"></div>
        </div><button type="button">Preview approval</button></div></div>
       <div class="cs-note" role="status"></div>`);
    const permit = get('input'), question = get('select'), approve = get('button');
    let mode, approved = false;
    function draw() {
      const change = question.selectedIndex === 1;
      const canReply = permit.checked && !change && mode !== 0;
      const draft = mode === 1 && !approved;
      get('.cs-rule').textContent = permit.checked ? 'Ari’s saved memory of Sam’s usual spot is the courtyard at Birch Café.' : 'Access to shared context is paused.';
      get('.cs-chat span').textContent = change ? 'Something came up. Can we do Sunday instead?' : 'Where are we meeting tomorrow?';
      const reply = get('.cs-reply');
      reply.hidden = !canReply;
      reply.classList.toggle('cs-draft',draft);
      reply.innerHTML = canReply ? `<small>${draft?'Draft · Only Ari sees this':approved?'Ari · Approved draft':'Döst · Auto-reply for Ari'}</small>
        <span class="cs-enter" style="display:block">The courtyard at Birch Café at 10!</span>` : '';
      approve.hidden = !(canReply && draft);
      get('.cs-note').textContent = !permit.checked ? 'Sam opted out. Döst stays out of the conversation.' :
        mode === 0 ? 'Ari can check the saved details and write the reply.' :
        change ? 'In this example, Ari reserves the right to make new plans. Döst leaves Sunday to Ari.' :
        draft ? 'Döst offers a draft. Sam sees nothing until Ari approves it.' :
        approved ? 'Sam can now see the reply Ari approved.' : 'Döst confirms the existing plan. Sam sees who answered.';
    }
    function reset() { approved = false; draw(); }
    permit.onchange = question.onchange = reset;
    approve.onclick = () => { approved = true; draw(); question.focus({preventScroll:true}); };
    menu(get('.cs-menu'),'Ari’s autonomy setting',['Remember','Draft','Auto-reply'],1,i => { mode = i; reset(); });
  };
  // The CCC page's example. Names and messages are invented and say so; the facts
  // around them (what Döst handled, that the surprise worked, that the chat turned
  // to the AI) are from the project page. The two untried versions stop before
  // anyone replies, because how the group responds is the open question.
  demos['dost-party'] = el => {
    const get = setup(el,'Whose party was it?',
      'A fictional reconstruction of the group chat. I made up the names and the messages, and the real ones stay private. What happened is real: Döst handled the rides, the reservation and the food allergies, the surprise worked, and the chat turned to the AI once my friends realized who was writing.',
      `<div class="cs-menu"></div><div class="cs-grid cs-party">
        <div><dl class="cs-two"><div><dt>About the party</dt><dd data-about="p">0</dd></div><div><dt>About Döst</dt><dd data-about="a">0</dd></div></dl>
          <div class="cs-rule"></div><button type="button">Next message</button></div>
        <div><div class="cs-chat" role="log" tabindex="0" aria-label="Group chat (fictional)"></div></div></div>
       <div class="cs-note" role="status"></div>`);
    const line = about => ([from,text,bot,side]) => ({from,text,bot,side,about});
    const plan = [
      ['Me','Surprise dinner for Kai, Saturday at 7. Who can drive?',1],
      ['Lena','I can take three.'],
      ['Me','Thanks! Dev and Mira ride with Lena. Table for six is booked.',1],
      ['Dev','Mira can’t have peanuts, remember.'],
      ['Me','The restaurant knows. No peanuts at our table.',1]
    ].map(line('p'));
    const turn = [
      ['Mira','Hang on. Is this you, or your AI?'],
      ['Dev','It’s the AI?? Ask it something.'],
      ['Lena','Does it read all our texts?'],
      ['Mira','How long has it been answering for you?']
    ].map(line('a'));
    const apart = [
      ['Me','Surprise dinner for Kai, Saturday at 7. Details are coming to each of you.'],
      ['Döst to Lena','Can you drive Dev and Mira on Saturday?',1,1],
      ['Döst to Mira','Is there anything you can’t eat?',1,1],
      ['Döst to the restaurant','A table for six on Saturday at 7. One guest can’t have peanuts.',1,1]
    ].map(line('p'));
    const versions = [
      ['As it happened','The group sees every message under my name. Döst wrote three of them.',plan.concat(turn)],
      ['Signed by Döst','Not tried yet. The same three messages, signed by Döst.',plan],
      ['One to one','Not tried yet. Döst sorts out the rides, the table and the allergy one to one. The group chat stays with people.',apart]
    ];
    const next = get('button'), chat = get('.cs-chat');
    let mode = 0, shown = 0;
    function bubble(m) {
      const label = m.side ? m.from+' · one to one' : m.bot && mode === 1 ? 'Döst · for me' : m.from;
      const tag = m.bot && mode === 0 ? '<em>Written by Döst. The group sees my name.</em>' : '';
      return `<div class="cs-enter${m.from==='Me'||m.side?' cs-out':''}${m.side?' cs-draft':''}${m.about==='a'?' cs-ai':''}"><small>${label}</small>${m.text}${tag}</div>`;
    }
    function draw(restart) {
      const script = versions[mode][2], done = shown === script.length;
      if (restart) chat.innerHTML = '';
      while (chat.children.length < shown) chat.insertAdjacentHTML('beforeend',bubble(script[chat.children.length]));
      chat.scrollTop = chat.scrollHeight;
      const count = k => script.slice(0,shown).filter(m => m.about === k).length;
      get('[data-about=p]').textContent = count('p');
      get('[data-about=a]').textContent = mode && done ? '?' : count('a');
      get('.cs-rule').textContent = versions[mode][1];
      next.textContent = done ? 'Replay' : 'Next message';
      get('.cs-note').textContent = !done ? `Message ${shown} of ${script.length}.` : mode === 0 ?
        'Kai was surprised. The last four messages here are about Döst, and the real chat drifted the same way. Döst completed its task and missed the point of the group.' :
        'I don’t know what my friends say next. That is the study I want to run: vary when Döst acts and whether it marks its words, then see whether people talk to each other more and to it less.';
    }
    next.onclick = () => { const again = shown === versions[mode][2].length; shown = again ? 1 : shown+1; draw(again); };
    menu(get('.cs-menu'),'Version of the chat',versions.map(v => v[0]),0,i => { mode = i; shown = 1; draw(true); });
  };
})();

;
// Small interactive sketches for proposed projects. Everything runs on the page.
(() => {
  'use strict';
  const demos = window.classicDemos ||= {};
  const style = document.createElement('style');
  style.textContent = `
    .av-agent { margin:2rem 0; border-top:1px solid var(--rule); padding-top:1.75rem; line-height:1.5; font-variant-numeric:tabular-nums; container-type:inline-size; }
    .av-agent h2 { margin:0 0 .6rem; font:700 1.5rem/1.15 var(--mh-display); }
    .av-agent p { margin:0 0 1rem; max-width:70ch; color:var(--muted); }
    .av-agent :is(input,textarea,select,button) { font:inherit; color:var(--fg); background:var(--bg); accent-color:var(--pf-accent); box-sizing:border-box; min-width:0; max-width:100%; }
    .av-agent :is(select,button,input:not([type=checkbox])) { min-height:44px; cursor:pointer; }
    .av-agent :is(button,select,textarea,input[type=search]) { border:1px solid var(--rule); border-radius:0; padding:.55rem .85rem; }
    .av-agent :is(input[type=search],textarea) { width:100%; cursor:text; font-size:1rem; }
    .av-agent textarea { resize:vertical; min-height:7rem; }
    .av-agent input[type=range] { width:100%; margin:0; }
    .av-agent input[type=checkbox] { margin:0 .45rem 0 0; flex:none; width:1.1rem; height:1.1rem; }
    .av-agent :is(button,a):hover,.av-agent :is(button,a):focus-visible { color:var(--pf-accent); border-color:var(--pf-accent); }
    .av-agent :focus-visible { outline:2px solid var(--pf-accent); outline-offset:3px; }
    .av-agent .ag-controls { display:flex; align-items:center; flex-wrap:wrap; gap:.55rem 1.1rem; font-size:.95rem; margin:.8rem 0; }
    .av-agent label { min-width:0; display:flex; align-items:center; min-height:44px; cursor:pointer; }
    .av-agent label.ag-field { display:grid; gap:.25rem; flex:1 1 13rem; }
    .av-agent .ag-number { color:var(--pf-accent); }
    .av-agent .ag-readout { margin:.95rem 0; line-height:1.4; max-width:70ch; }
    .av-agent .ag-row { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,2fr); gap:1rem; padding:.7rem 0; border-top:1px solid var(--rule); overflow-wrap:anywhere; font-size:.95rem; }
    .av-agent .ag-row > :first-child { color:var(--pf-accent); }
    .av-agent .ag-row.ag-out > * { color:var(--muted); }
    .av-agent .ag-row a { text-underline-offset:.22em; }
    .av-agent .ag-meter { height:1.1rem; margin:.6rem 0; background:var(--rule); }
    .av-agent .ag-meter span { display:block; height:100%; background:var(--pf-accent); transform-origin:left; }
    .av-agent .ag-maze { display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); margin-top:1rem; width:min(100%,28rem); gap:3px; }
    .av-agent .ag-maze button { display:grid; place-items:center; aspect-ratio:1; padding:0; min-height:0; line-height:1; font:500 .92rem/1 var(--mh-text); }
    .av-agent .ag-maze [aria-pressed=true] { background:var(--rule); }
    .av-agent .ag-maze .ag-path { border-color:var(--pf-accent); color:var(--pf-accent); }
    .av-agent .ag-maze [aria-disabled=true] { cursor:default; color:var(--bg); background:var(--fg); }
    .av-agent .ag-maze .ag-path span { width:22%; aspect-ratio:1; border-radius:50%; background:currentColor; }
    .av-agent .ag-maze button:focus-visible { z-index:1; }
    @container(max-width:28rem) { .av-agent .ag-row { grid-template-columns:1fr; gap:.22rem; } }
    @media(prefers-reduced-motion:no-preference) {
      body:not(.motion-off) .av-agent .ag-meter span { transition:transform .22s; }
      body:not(.motion-off) .av-agent .ag-path span { animation:ag-visit .2s calc(var(--step) * 50ms) both; }
      @keyframes ag-visit { from{ transform:scale(.3); opacity:.3 } to{ transform:scale(1); opacity:1 } }
    }
  `;
  document.head.append(style);

  function node(tag, text) {
    const n = document.createElement(tag);
    if (text !== undefined) n.textContent = text;
    return n;
  }

  // Only static control markup goes through innerHTML. Render text and links as nodes.
  function panel(el,title,intro,controls) {
    el.classList.add('av-agent');
    const inputs = node('div'), list = node('div'), result = node('div');
    inputs.className = 'ag-controls';
    inputs.innerHTML = controls;
    result.className = 'ag-readout';
    result.setAttribute('role','status');
    result.setAttribute('aria-atomic','true');
    el.replaceChildren(node('h2',title),node('p',intro),inputs,result,list);
    return {
      get:selector => inputs.querySelector(selector),
      say(message) { result.textContent=message; },
      rows(items) {
        list.replaceChildren(...items.map(([label,detail,inactive])=>{
          const row=node('div');
          row.className='ag-row'+(inactive?' ag-out':'');
          row.append(typeof label === 'string'?node('b',label):label,node('span',detail));
          return row;
        }));
      },
      beforeResult(element) { result.before(element); },
      react(draw) { inputs.addEventListener('input',draw); draw(); }
    };
  }

  demos['memory-budget'] = el => {
    const ui=panel(el,'Can I save that thought without dropping this one?',
      'There are 1,200 tokens to spend this turn and 500 tokens of pending notes. Change the task size and set aside a share for memory. This toy budget counts tokens only. It can’t predict how long a model will take.',
      `<label class="ag-field"><span>Task needs <b class="ag-number"></b></span><input type="range" min="200" max="1200" step="50" value="900"></label>
       <label class="ag-field"><span>Reserve for memory <b class="ag-number"></b></span><input type="range" min="0" max="1200" step="50" value="500"></label>
       <button type="button">Put the task first</button>`);
    const task=ui.get('input'), reserve=ui.get('label:nth-child(2) input');
    const meter=node('div'), fill=node('span');
    meter.className='ag-meter';
    meter.setAttribute('aria-hidden','true');
    meter.append(fill);
    ui.beforeResult(meter);
    function draw() {
      const work=+task.value, allowance=+reserve.value, capacity=1200-allowance;
      const done=Math.min(work,capacity), saved=Math.min(500,allowance);
      ui.get('.ag-number').textContent=work;
      ui.get('label:nth-child(2) b').textContent=allowance;
      fill.style.transform='scaleX('+capacity/1200+')';
      ui.say('Task capacity in blue · '+capacity+' of 1,200 tokens. '+(work>done?'The task is short by '+(work-done)+'.':'The whole task fits.'));
      ui.rows([['Task',done+' of '+work+' tokens covered'],
        ['Memory',saved+' saved · '+(500-saved)+' waiting'],
        ['Unused',(1200-done-saved)+' tokens left in the two fixed shares']]);
    }
    ui.get('button').onclick=()=>{reserve.value=Math.min(500,1200-Number(task.value));draw();};
    ui.react(draw);
  };

  demos['in-context-memory'] = el => {
    const lines=['Sam · Dinner on Friday at eight?', 'You · Only if rehearsal ends by seven.',
      'Sam · I can hold a table for two.', 'You · I’ll bring the sheet music.',
      'Sam · The restaurant just called.', 'Sam · Can I confirm dinner for eight tonight?'];
    const ui=panel(el,'What did “only if” depend on?',
      'Shorten this fictional conversation and watch a condition slip out of view. Pinning keeps it in a separate note. A simple rule checks what information survives.',
      `<label class="ag-field"><span>Keep the last <b class="ag-number"></b> messages</span><input type="range" min="2" max="6" value="4"></label>
       <label class="ag-field">Rehearsal ends at<select><option>6:45 pm</option><option selected>7:30 pm</option><option>Unknown</option></select></label>
       <label><input type="checkbox">Pin the condition</label>`);
    ui.react(()=>{
      const n=+ui.get('input').value, pin=ui.get('input[type=checkbox]').checked;
      const time=ui.get('select').selectedIndex;
      ui.get('b').textContent=n;
      ui.say(n<5&&!pin?'The condition is missing. Ask again before confirming.':
        ['The timing works. The condition is met.', 'The condition is still visible. Rehearsal runs too late.', 'We know the condition. The rehearsal end time is still missing.'][time]);
      ui.rows(lines.map((line,i)=>{
        const pinned=pin&&i===1, seen=i>=lines.length-n;
        return [pinned?'Pinned':seen?'In context':'Outside',line,!seen&&!pinned];
      }));
    });
  };

  demos['token-efficient-agents'] = el => {
    const inbox=[
      ['Read receipt',0], ['Find the room on the flyer',45], ['Summarize the agenda',80],
      ['Delivery notice',0], ['Find the room on the flyer',45], ['List the speakers',65],
      ['Summarize the agenda',80], ['Extract the start time',35]
    ];
    const ui=panel(el,'How many times do I need to ask?',
      'Try a fictional inbox for one event. Each request uses the same flyer. Count 100 tokens of overhead per model call plus the sample payload sizes. This estimate excludes output tokens and the cost of checking messages locally.',
      `<label><input type="checkbox" checked>Skip status notices</label>
       <label><input type="checkbox" checked>Reuse exact repeats</label>
       <label><input type="checkbox">Batch up to three</label>`);
    ui.react(()=>{
      const skip=ui.get('input').checked, reuse=ui.get('label:nth-child(2) input').checked;
      const group=ui.get('label:nth-child(3) input').checked?3:1;
      const seen=new Map();
      let pending=0,payload=0;
      const items=inbox.map(([title,cost])=>{
        if(skip&&!cost) return ['Local filter',title,true];
        if(reuse&&cost&&seen.has(title)) return ['Reuse call '+seen.get(title),title,true];
        const call=1+Math.floor(pending++/group);
        seen.set(title,call);
        payload+=cost;
        return ['Call '+call,title+' · '+cost+' tokens'];
      });
      const calls=Math.ceil(pending/group);
      const baseline=inbox.reduce((sum,row)=>sum+row[1]+100,0);
      ui.say(calls+' calls · '+(calls*100+payload)+' input tokens, compared with '+baseline+' if every message goes separately.');
      ui.rows(items);
    });
  };

  // Breadth-first search over four equally priced moves per cell.
  const offsets=[[-1,0],[0,1],[1,0],[0,-1]];
  function adjacent(cell,step) {
    const row=Math.floor(cell/7)+step[0], col=cell%7+step[1];
    return row<0 || row>=5 || col<0 || col>=7 ? -1 : row*7+col;
  }
  function solve(blocked) {
    const queue=[14], prev=new Map([[14,-1]]);
    for(let i=0;i<queue.length;i++) {
      const cell=queue[i];
      if(cell===20) {
        const path=[];
        for(let p=20;p!==-1;p=prev.get(p)) path.push(p);
        return path.reverse();
      }
      for(const step of offsets) {
        const next=adjacent(cell,step);
        if(next<0 || blocked.has(next) || prev.has(next)) continue;
        prev.set(next,cell);
        queue.push(next);
      }
    }
    return [];
  }

  demos['non-llm-agents'] = el => {
    const ui=panel(el,'Can I get there with fewer moves?',
      'Add or remove walls between A and B. Breadth-first search tries routes in order of length using only horizontal and vertical moves. Use arrow keys to move around the grid and Space to toggle a wall.',
      `<button type="button">Reset maze</button><button type="button">Clear walls</button>`);
    const maze=node('div');
    maze.className='ag-maze';
    maze.setAttribute('role','group');
    maze.setAttribute('aria-label','Maze with five rows and seven columns');
    ui.beforeResult(maze);
    const initial=[2,9,16,23,11,18,25,32];
    let blocked=new Set(initial);
    const cells=Array.from({length:35},(_,n)=>{
      const button=node('button');
      button.type='button';
      button.tabIndex=n===15?0:-1;
      const fixed = n===14||n===20;
      if(fixed) {
        button.textContent=n===14?'A':'B';
        button.setAttribute('aria-disabled','true');
      }
      button.onclick=()=>{
        if(fixed) return;
        if(blocked.has(n)) blocked.delete(n); else blocked.add(n);
        draw();
      };
      button.onfocus=()=>{cells.forEach(cell=>{cell.tabIndex=cell===button?0:-1;});};
      button.onkeydown=e=>{
        const d=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.key);
        if(d<0) return;
        e.preventDefault();
        const next=adjacent(n,offsets[d]);
        if(next!==-1) cells[next].focus();
      };
      maze.append(button);
      return button;
    });
    function draw() {
      const path=solve(blocked);
      cells.forEach((button,n)=>{
        const step=path.indexOf(n), fixed=n===14||n===20;
        const label=n===14?'A, start':n===20?'B, destination':blocked.has(n)?'wall':step>0?'route step '+step:'open';
        button.setAttribute('aria-label','Row '+(1+Math.floor(n/7))+', column '+(1+n%7)+', '+label);
        if(fixed) return;
        button.setAttribute('aria-pressed',String(blocked.has(n)));
        button.classList.toggle('ag-path',step>0);
        button.style.setProperty('--step',step);
        if(step>0) button.replaceChildren(node('span'));
        else button.textContent=blocked.has(n)?'×':'';
      });
      ui.say(path.length?'Shortest route · '+(path.length-1)+' moves. Dots mark one shortest path.':'No route. Try opening a gap in a wall.');
    }
    ui.get('button').onclick=()=>{blocked=new Set(initial);draw();};
    ui.get('button:last-child').onclick=()=>{blocked.clear();draw();};
    draw();
  };

  const words = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[\p{L}\p{N}]+/gu)||[];
  demos['agent-search'] = el => {
    const projects=Array.from(document.querySelectorAll('[data-pf-grid] a[href^="#projects/"]'),link=>{
      const title=link.querySelector('.pt-title').textContent;
      return {title,href:link.getAttribute('href'),fields:[title,link.dataset.tags||'',link.querySelector('.pt-desc').textContent].map(words)};
    });
    const ui=panel(el,'Why did this project come up?',
      'Search '+projects.length+' projects on this page. A word prefix earns three points for a title, two for a tag or one for a description. Each term gets its best match. These are keyword scores, with no web search or language model.',
      `<label class="ag-field">Search terms<input type="search" value="robot gesture" maxlength="80" spellcheck="false" autocomplete="off"></label>
       <label><input type="checkbox" checked>Include tags and descriptions</label>
       <label><input type="checkbox" checked>Require all terms</label>`);
    ui.react(()=>{
      const terms=[...new Set(words(ui.get('input').value))];
      const include=ui.get('input[type=checkbox]').checked, all=ui.get('label:last-child input').checked;
      if(!terms.length) { ui.say('Try “robot”, “memory” or “quantum”.'); ui.rows([]); return; }
      const matches=[];
      for(const project of projects) {
        const reasons=[];
        let score=0;
        for(const term of terms) {
          const index=project.fields.findIndex((tokens,i)=>(include||i===0)&&tokens.some(token=>token.startsWith(term)));
          if(index<0) continue;
          score+=3-index;
          reasons.push(term+' in '+['title','tag','description'][index]);
        }
        if(score&&(!all||reasons.length===terms.length)) matches.push({...project,score,reasons});
      }
      matches.sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title));
      ui.say(matches.length?'Showing '+Math.min(6,matches.length)+' of '+matches.length+' matching projects.':'No hits. Try fewer terms or include tags and descriptions.');
      ui.rows(matches.slice(0,6).map(({title,href,score,reasons})=>{
        const link=node('a',title);
        link.setAttribute('href',href);
        return [link,score+(score===1?' point · ':' points · ')+reasons.join(' · ')];
      }));
    });
  };

  demos['agent-knowledge-base'] = el => {
    // Purposefully sparse examples let the search return no applicable record.
    const records=[
      ['Silent playback','Studio','Send the mix to the studio monitors. The last session used headphones.'],
      ['Silent playback','Seminar room','Choose the projector audio output. The laptop is still sending sound to its own speakers.'],
      ['No picture','Seminar room','Set the projector to the input marked Lectern.'],
      ['No picture','Stage','The upstream monitor shows the cue list. Use the second display for the backdrop.'],
      ['Missing lyrics','Stage','The lyric layer is hidden in the opening scene. Check the next cue.']
    ];
    const options=field=>[...new Set(records.map(r=>r[field]))].map(t=>'<option>'+t+'</option>').join('');
    const ui=panel(el,'Same problem, different room',
      'Five fictional troubleshooting notes are shared across three rooms. Match a symptom, then check whether the saved fix belongs to this room. This lookup uses exact matches.',
      `<label class="ag-field">Symptom<select>${options(0)}</select></label>
       <label class="ag-field">Room<select>${options(1)}</select></label>
       <label><input type="checkbox">Check room too</label>`);
    ui.react(()=>{
      const issue=ui.get('select').value, room=ui.get('label:nth-child(2) select').value;
      const scoped=ui.get('input').checked;
      const hits=records.filter(r=>r[0]===issue&&(!scoped||r[1]===room));
      ui.say(!hits.length?'No matching note for this room. I’d ask someone here before borrowing a fix.':
        scoped?'One note matches both the symptom and the room.':'Matching by symptom alone. A fix from another room can look just as convincing.');
      ui.rows(hits.map(([,where,fix])=>[where,fix]));
    });
  };

  demos['notes-llm'] = el => {
    const example=[
      'The robot should nod quietly during a long pause.',
      'Let the last piano chord ring through the pause.',
      'Keep the piano out of the vocal microphone.',
      'Test the robot microphone before class.'
    ].join('\n');
    const ui=panel(el,'What connects these notes?',
      'Enter one short note per line. This local sketch links notes by shared words of at least three characters, ignoring a few common words. It shows up to six pairs from the first twelve nonempty lines. No model runs and the page sends nothing.',
      `<label class="ag-field">Notes<textarea rows="5" maxlength="1600" autocomplete="off" spellcheck="false" autocorrect="off"></textarea></label>
       <button type="button">Use sample notes</button>`);
    const field=ui.get('textarea');
    const stop=new Set(words('the and that this here was are with through into out for from there they their about you your should could have has will but not can'));
    function draw() {
      const lines=field.value.split('\n').map((line,i)=>({
        number:i+1, line:line.trim(), terms:new Set(words(line).filter(w=>w.length>=3&&!stop.has(w)))
      })).filter(row=>row.line).slice(0,12);
      const hits=[];
      lines.forEach((a,i)=>{
        for(const b of lines.slice(i+1)) {
          const shared=[...a.terms].filter(w=>b.terms.has(w));
          if(shared.length) hits.push({a:a.number,b:b.number,shared});
        }
      });
      hits.sort((a,b)=>b.shared.length-a.shared.length);
      ui.say(lines.length<2?'Add at least two notes.':hits.length?
        'Showing '+Math.min(6,hits.length)+' of '+hits.length+' linked pairs. A repeated word can mean two different things.':'No shared keywords. A keyword lookup misses synonyms.');
      ui.rows(hits.slice(0,6).map(({a,b,shared})=>['Lines '+a+' and '+b,shared.join(' · ')]));
    }
    field.value=example;
    ui.get('button').onclick=()=>{ field.value=example; draw(); };
    ui.react(draw);
  };
})();

;
// These local sketches share the typography and native controls in agent-lab.js.
(() => {
  'use strict';
  const demos=window.classicDemos ||= {};
  function node(tag,text) {
    const el=document.createElement(tag);
    if(text!==undefined) el.textContent=text;
    return el;
  }
  function lab(el,title,caption) {
    el.classList.add('av-agent');
    const controls=node('div'), answer=node('div'), rows=node('div');
    controls.className='ag-controls';
    answer.className='ag-readout';
    answer.setAttribute('role','status');
    answer.setAttribute('aria-atomic','true');
    el.replaceChildren(node('h2',title),node('p',caption),controls,answer,rows);
    function wrap(text,field) {
      const label=node('label',text);
      label.className='ag-field';
      label.append(field);
      controls.append(label);
      return field;
    }
    return {
      controls,
      choose(text,items) {
        const field=node('select');
        items.forEach(item=>field.append(node('option',item)));
        return wrap(text,field);
      },
      tick(text,checked=false) {
        const field=node('input'), label=node('label');
        field.type='checkbox';
        field.checked=checked;
        label.append(field,node('span',text));
        controls.append(label);
        return field;
      },
      button(text,fn) {
        const b=node('button',text);
        b.type='button';
        b.onclick=fn;
        controls.append(b);
        return b;
      },
      show(summary,entries) {
        answer.textContent=summary;
        rows.replaceChildren(...entries.map(([k,v])=>{
          const row=node('div');
          row.className='ag-row';
          row.append(node('b',k),node('span',v));
          return row;
        }));
      },
      run(draw) { controls.addEventListener('change',draw); draw(); }
    };
  }

  demos['multimodal-rsi']=el=>{
    const ui=lab(el,'What does a note look like?',
      'Give each pitch a shape, switch pitches, then come back. This sketch remembers two exact associations in a table. It can’t infer a shape for a new pitch.');
    const tones=[220,440], shapes=['Circle','Triangle','Square'];
    const pitch=ui.choose('Synthetic note',['A3 · 220 Hz','A4 · 440 Hz']);
    const choice=ui.choose('Your shape',shapes);
    const drawing=document.createElementNS('http://www.w3.org/2000/svg','svg');
    drawing.setAttribute('viewBox','0 0 440 108');
    drawing.setAttribute('aria-hidden','true');
    drawing.style.cssText='display:block;width:100%;max-width:38rem;margin:1rem 0;color:var(--pf-accent)';
    ui.controls.before(drawing);
    const marks=['<circle cx="380" cy="54" r="36"/>','<path d="M380 14L420 87H340Z"/>','<rect x="344" y="18" width="72" height="72"/>'];
    const memory=[0,1];
    let audio;
    function stop() { if(audio){ audio.close().catch(()=>{}); audio=null; } }
    const play=ui.button('Play note',async()=>{
      stop();
      try {
        const ctx=audio=new (window.AudioContext||window.webkitAudioContext)();
        await ctx.resume();
        if(audio!==ctx) return;
        const osc=ctx.createOscillator(), volume=ctx.createGain(), now=ctx.currentTime;
        osc.frequency.value=tones[pitch.selectedIndex];
        volume.gain.setValueAtTime(0,now);
        volume.gain.linearRampToValueAtTime(.055,now+.025);
        volume.gain.linearRampToValueAtTime(0,now+.45);
        osc.connect(volume).connect(ctx.destination);
        osc.onended=()=>{if(audio===ctx)stop();};
        osc.start(now);
        osc.stop(now+.46);
      } catch { stop(); play.textContent='Audio unavailable'; play.disabled=true; }
    });
    window.addEventListener('hashchange',stop);
    window.addEventListener('pagehide',stop);
    function draw() {
      const i=pitch.selectedIndex;
      const wave=Array.from({length:169},(_,n)=>
        (n?'L':'M')+(10+1.5*n)+' '+(54-28*Math.sin(2*Math.PI*n*tones[i]/(110*168))).toFixed(1)).join('');
      drawing.innerHTML='<g stroke="currentColor" fill="none" stroke-width="2"><path d="'+wave+'M279 54H313L304 45M313 54L304 63"/>'+marks[memory[i]]+'</g>';
      ui.show('Current association · '+tones[i]+' Hz → '+shapes[memory[i]],tones.map((t,j)=>[t+' Hz',shapes[memory[j]]]));
    }
    pitch.onchange=()=>{ stop();choice.selectedIndex=memory[pitch.selectedIndex];draw(); };
    choice.onchange=()=>{ memory[pitch.selectedIndex]=choice.selectedIndex;draw(); };
    ui.button('Reset shapes',()=>{ memory[0]=0; memory[1]=1; choice.selectedIndex=memory[pitch.selectedIndex]; draw(); });
    draw();
  };

  demos['when-to-learn']=el=>{
    const ui=lab(el,'I only get three updates this year',
      'A fictional band starts in room A. The actual rooms appear beside each month. Spend up to three updates to learn the room before that rehearsal. Otherwise the last room stays in memory. How many rehearsals can you get right?');
    const rooms='AABBBCCDDDAA', months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
    const slots=months.map((name,i)=>ui.tick(name+' · '+rooms[i],[2,5,7].includes(i)));
    function draw() {
      let last='A';
      const spent=slots.filter(s=>s.checked).length;
      const guesses=slots.map((s,i)=>{
        s.disabled=!s.checked&&spent===3;
        if(s.checked) last=rooms[i];
        return last;
      });
      const misses=months.filter((_,i)=>guesses[i]!==rooms[i]);
      ui.show((12-misses.length)+' of 12 correct · '+spent+' of 3 updates used.'+(spent===3?' Uncheck a month to move an update.':''),
        [['Remembered rooms',guesses.join(' · ')],['Missed months',misses.join(', ')||'None']]);
    }
    ui.button('Clear months',()=>{ slots.forEach(s=>{s.checked=false;}); draw(); });
    ui.run(draw);
  };

  demos['self-rl-preferences']=el=>{
    const ui=lab(el,'What happens when the judge changes its mind?',
      'A fictional judge gives its preferred tone +1 and the other −1. Each round moves the chosen reply’s score halfway toward its reward. Every fourth round tries the other reply. This is a scoring exercise with two fixed texts.');
    const judge=ui.choose('Judge prefers',['Brief','Warm']);
    const options=['Friday at eight?','I’d love to see you. Does Friday at eight work?'];
    let scores=[0,0], turn=0;
    function draw(summary) {
      ui.show(summary,options.map((s,i)=>[(i?'Warm':'Brief')+' · '+scores[i].toFixed(2),'“'+s+'”']));
    }
    ui.button('Run one round',()=>{
      turn++;
      const best=scores[0]>=scores[1]?0:1;
      const pick=turn%4===0?1-best:best;
      const reward=pick===judge.selectedIndex?1:-1;
      scores[pick]=(scores[pick]+reward)/2;
      draw('Round '+turn+' · '+(pick?'Warm':'Brief')+' earned '+(reward===1?'+1':'−1')+(turn%4===0?' on an exploration round.':'.'));
    });
    function reset(){ scores=[0,0]; turn=0; draw('Both start at zero. Ties go to the brief reply.'); }
    ui.button('Reset scores',reset);
    judge.onchange=()=>draw('Judge changed. Previous scores carry over into the next round.');
    reset();
  };

  demos['proof-of-human']=el=>{
    const ui=lab(el,'Who said yes?',
      'Keep the same fictional text and change who handled it. The labels illustrate what a recipient might want to know. This page can’t verify identities or send messages.');
    const origin=ui.choose('Behind the message',['Sam wrote it','Sam approved a draft','Automatic reply']);
    const show=ui.tick('Show the recipient who approved it',true);
    ui.run(()=>{
      const i=origin.selectedIndex;
      const labels=['Written and approved by Sam','Drafted by an assistant and approved by Sam','Assistant reply without review by Sam'];
      ui.show('“Yes, I’ll be there at eight.”',[['Recipient sees',show.checked?labels[i]:'From Sam’s account'],['Sam reviewed it',i===2?'No':'Yes']]);
    });
  };

  demos.securefill=el=>{
    const ui=lab(el,'What should the assistant see?',
      'A pretend pet insurance form uses placeholders only. Try approving one example field and leaving the other blank. This sketch has no real values or connection to a form.');
    const names=['Policy number','Payout details'];
    const fields=names.map(name=>ui.tick('Allow “'+name+'”'));
    function draw() {
      const count=fields.filter(f=>f.checked).length;
      ui.show('Assistant’s view · '+count+' of 2 fields marked filled. No values shown.',
        names.map((name,i)=>[name,fields[i].checked?'Form preview · •••• (placeholder)':'Form preview · left blank']));
    }
    ui.button('Clear both',()=>{fields.forEach(f=>{f.checked=false;});draw();});
    ui.run(draw);
  };

  demos['agent-auth']=el=>{
    const ui=lab(el,'How much would you delegate?',
      'Decide what a fictional scheduling assistant can do. Compare your choices with the permissions each pretend task needs. This exercise can’t access an account or grant permissions.');
    const goal=ui.choose('Task',['Find a free time','Draft a meeting invitation','Schedule and invite']);
    const actions=['Read availability','Draft invitation','Send invitation'];
    const fields=actions.map(name=>ui.tick(name));
    function draw() {
      const required=goal.selectedIndex+1;
      const missing=actions.filter((_,i)=>i<required&&!fields[i].checked);
      const extra=actions.filter((_,i)=>i>=required&&fields[i].checked);
      ui.show(missing.length?'The assistant would have to pause.':extra.length?'More permissions than this task needs.':'The permissions match the task.',
        [['Still needed',missing.join(' · ')||'None'],['Unneeded',extra.join(' · ')||'None']]);
    }
    ui.button('Match task',()=>{fields.forEach((f,i)=>{f.checked=i<=goal.selectedIndex;});draw();});
    ui.run(draw);
  };

  demos['agent-memory']=el=>{
    const ui=lab(el,'When is the newest note wrong?',
      'A fictional rehearsal moves from Tuesday to Thursday. An assistant suggests Friday. The lookup returns the first line it sees. Change the order and decide whose words count. This illustrates two choices in the test setup.');
    const newest=ui.tick('Newest first'), author=ui.tick('Only my words');
    const history=[
      ['January · Me','We rehearse on Tuesdays.','Tuesday'],
      ['February · Me','We moved to Thursdays.','Thursday'],
      ['March · Assistant','Would Fridays work better?','Friday']
    ];
    ui.run(()=>{
      const rows=history.slice(0,author.checked?2:3);
      if(newest.checked) rows.reverse();
      const day=rows[0][2];
      ui.show('Retrieved '+day+'. '+({Tuesday:'That was the old schedule.',Thursday:'That’s the last day I confirmed.',Friday:'The assistant suggested it. I never agreed.'})[day],
        rows.map(([name,line])=>[name,'“'+line+'”']));
    });
  };
})();

;
// Each example is self-contained. Values live only in the mounted controls.
(() => {
  'use strict';
  const demos = window.classicDemos ||= {};
  const css = document.createElement('style');
  css.textContent = `
    .cl-planner{container-type:inline-size;margin:2rem 0;padding-top:1.75rem;border-top:1px solid var(--rule);line-height:1.45;font-variant-numeric:tabular-nums}
    .cl-planner *{box-sizing:border-box;min-width:0}
    .cl-planner h2{margin:0 0 .6rem;font:700 1.5rem/1.16 var(--mh-display)}
    .cl-planner p{margin:0 0 1.1rem;max-width:72ch;color:var(--muted)}
    .cl-planner :is(button,input,select){border:1px solid var(--rule);border-radius:0;min-height:2.75rem;padding:.45rem .6rem;font:inherit;font-size:1rem;color:var(--fg);background:var(--bg);color-scheme:dark;max-width:100%}
    .cl-planner :is(select,button,input[type=checkbox]){cursor:pointer}
    .cl-planner input[type=checkbox]{margin:0;flex:none;width:1.2rem;min-height:auto;height:1.2rem;accent-color:var(--pf-accent)}
    .cl-planner :is(button,select):hover,.cl-planner button[aria-pressed=true],.cl-planner .pl-best select{border-color:var(--pf-accent);color:var(--pf-accent)}
    .cl-planner :is(button,input,select):focus-visible{outline:2px solid var(--pf-accent);outline-offset:2px}
    .cl-planner button:disabled{cursor:default;color:var(--muted);border-color:var(--rule);opacity:.75}
    .cl-planner .pl-controls{display:flex;flex-wrap:wrap;gap:.75rem;align-items:end;margin:.9rem 0}
    .cl-planner .pl-controls label{display:grid;gap:.35rem;flex:1 1 11rem;color:var(--muted);font-size:.94rem}
    .cl-planner .pl-result{font-size:1.05rem;border-block:1px solid var(--rule);color:var(--pf-accent);padding:1rem 0;overflow-wrap:anywhere}
    .cl-planner .pl-footer{display:flex;align-items:center;flex-wrap:wrap;gap:.75rem;color:var(--muted);font-size:.86rem;margin-top:1rem}
    .cl-planner .pl-footer span{flex:1 1 12rem}
    .cl-planner .pl-meeting{padding:.8rem 0;border-top:1px solid var(--rule);display:grid;gap:.55rem;align-items:center;grid-template-columns:2rem minmax(7rem,1.5fr) 5.5rem 8.5rem 7.5rem minmax(6rem,1fr)}
    .cl-planner .pl-meeting label{display:flex;align-items:center;gap:.55rem;min-height:2.75rem}
    .cl-planner .pl-meeting label input[type=text]{width:100%}
    .cl-planner .pl-meeting small{color:var(--muted)}
    .cl-planner .pl-meeting.pl-warning small{color:var(--pf-accent);font-weight:700}
    .cl-planner .pl-job{padding:.65rem 0;display:grid;align-items:center;grid-template-columns:minmax(8rem,1.5fr) 6.25rem minmax(10rem,4fr) 7rem;gap:.8rem;border-top:1px solid var(--rule)}
    .cl-planner .pl-job small{display:block;color:var(--muted)}
    .cl-planner .pl-track{position:relative;background:var(--card);height:1.15rem;overflow:hidden;border:1px solid var(--rule)}
    .cl-planner .pl-track i{position:absolute;inset-block:0;background:var(--pf-accent)}
    .cl-planner .pl-track .pl-break{background:repeating-linear-gradient(-45deg,var(--muted) 0 1px,transparent 1px 5px)}
    .cl-planner .pl-track .pl-build{background:var(--fg)}
    .cl-planner table{table-layout:fixed;border-spacing:0;border-collapse:collapse;width:100%;max-width:42rem;margin:1rem 0}
    .cl-planner :is(th,td){text-align:center;font-size:1rem;padding:.3rem}
    .cl-planner th:first-child{text-align:left}
    .cl-planner td select{width:100%;text-align:center}
    .cl-planner .pl-board{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr));gap:.9rem;margin-bottom:1rem}
    .cl-planner .pl-sticky{border:1px solid var(--rule);padding:1rem;display:flex;flex-direction:column;gap:.75rem}
    .cl-planner .pl-sticky:has(button[aria-pressed=true]){border-top-color:var(--pf-accent)}
    .cl-planner .pl-sticky>input{font-weight:700}
    .cl-planner .pl-task{display:flex;gap:.6rem;align-items:center}
    .cl-planner .pl-task label{flex:1;display:flex;align-items:center;gap:.65rem;min-height:2.75rem;cursor:pointer;overflow-wrap:anywhere}
    .cl-planner .pl-task input:checked+span{color:var(--muted);text-decoration:line-through}
    .cl-planner .pl-task>input{flex:1}
    .cl-planner .pl-task button{min-width:2.75rem}
    .cl-planner .pl-sticky>button{margin-top:auto}
    @container(max-width:46rem){
      .cl-planner .pl-meeting{grid-template-columns:repeat(3,minmax(0,1fr));gap:.45rem}
      .cl-planner .pl-meeting label{grid-column:1}
      .cl-planner .pl-meeting input[type=text]{grid-column:2/4;width:100%}
      .cl-planner .pl-meeting small{grid-column:1/-1}
      .cl-planner .pl-meeting :is(select,input[type=time]){width:100%;padding-inline:.1rem}
      .cl-planner .pl-job{grid-template-columns:1fr 6.2rem 6rem;gap:.5rem}
      .cl-planner .pl-job .pl-track{grid-column:1/-1;grid-row:2}
      .cl-planner .pl-job span:last-child{font-size:.9rem;text-align:end}
    }
    @container(max-width:25rem){
      .cl-planner :is(th,td){font-size:.85rem;padding:.15rem}
      .cl-planner td select{padding-inline:.1rem}
      .cl-planner .pl-meeting :is(select,input[type=time]){font-size:.88rem}
    }
    @media(prefers-reduced-motion:no-preference){body:not(.motion-off) .cl-planner .pl-track i{transition:left .24s ease,width .24s ease}}
  `;
  document.head.append(css);

  function node(tag, cls='', ...children){
    const el=document.createElement(tag);
    if(cls) el.className=cls;
    el.append(...children);
    return el;
  }
  const box=(cls,...children)=>node('div','pl-'+cls,...children);
  const named=(el,label)=>{ el.setAttribute('aria-label',label);return el; };
  function button(label,fn){
    const el=node('button','',label);
    el.type='button';
    el.onclick=fn;
    return el;
  }
  function input(type,label,value=''){
    const el=named(node('input'),label);
    el.type=type;
    el.autocomplete='off';
    if(type==='checkbox')el.checked=!!value;
    else el.value=value;
    if(type==='text')el.maxLength=80;
    return el;
  }
  function select(label,choices,initial,suffix=''){
    const el=named(node('select'),label);
    choices.forEach(v=>{
      const option=node('option','',v+suffix);
      option.value=String(v);
      el.append(option);
    });
    el.value=String(initial);
    return el;
  }
  const field=(label,control)=>node('label','',label,control);
  function lab(el,slug,title,intro){
    el.classList.add('cl-planner');
    const work=box('work'), result=box('result');
    result.setAttribute('role','status');
    const reset=button('Reset example',()=>{
      demos[slug](el);
      el.querySelector('.pl-footer button').focus({preventScroll:true});
    });
    const footer=box('footer',node('span','','Example data. Changes stay in this tab and clear on reload.'),reset);
    el.replaceChildren(node('h2','',title),node('p','',intro),work,result,footer);
    return {work,result};
  }
  function track(...parts){
    const strip=box('track',...parts);
    strip.setAttribute('aria-hidden','true');
    return strip;
  }
  function segment(part,start,end,span){
    part.style.left=(100*start/span)+'%';
    part.style.width=(100*(end-start)/span)+'%';
  }
  const clock=mins=>String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0');

  demos['course-navigator']=el=>{
    const {work,result}=lab(el,'course-navigator','Can I take both classes?',
      'Try a week of fictional classes or type in your own. Use one row per meeting. Check the meetings you want and I’ll flag any overlaps. Back-to-back classes count as a fit.');
    const rows=[], list=box('week');
    function add(name='',day='Mon',time='10:00',duration=60){
      const prefix='Meeting '+(rows.length+1)+' · ';
      const active=input('checkbox',prefix+'Include',true), title=input('text',prefix+'Class name',name);
      title.placeholder='Class name';
      const weekday=select(prefix+'Day',['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],day);
      const start=input('time',prefix+'Start time',time);
      const length=select(prefix+'Duration',[15,30,45,50,60,75,80,90,105,120,150,180],duration,' min');
      const note=node('small');
      const row=box('meeting',field('',active),title,weekday,start,length,note);
      rows.push({active,title,weekday,start,length,note,row});
      list.append(row);
      return title;
    }
    add('Social robotics','Mon','10:00',90);
    add('Seminar','Mon','11:00',60);
    add('Jazz ensemble','Mon','11:30',75);
    add('Optics lab','Tue','10:00',120);
    const append=button('Add meeting',()=>{const title=add();render();title.focus();});
    const resolve=button('Keep the most meetings',()=>{
      // Earliest finish first maximizes the number of non-overlapping intervals on each day.
      const busyUntil=new Map();
      for(const item of selected().sort((a,b)=>a.until-b.until)){
        if(item.from<(busyUntil.get(item.day)??0))item.active.checked=false;
        else busyUntil.set(item.day,item.until);
      }
      render();
    });
    function selected(){
      return rows.filter(r=>r.active.checked).map(r=>{
        const from=r.start.valueAsNumber/60000;
        return {...r,day:r.weekday.value,from,until:from+Number(r.length.value)};
      });
    }
    function render(){
      const meetings=selected();
      let clashes=0, bad=false;
      rows.forEach(r=>{r.row.classList.remove('pl-warning');r.note.textContent='Excluded';});
      meetings.forEach(item=>{
        const invalid=!Number.isFinite(item.from)||item.until>1440;
        const overlap=meetings.some(other=>other.row!==item.row&&other.day===item.day&&item.from<other.until&&item.until>other.from);
        if(overlap)clashes++;
        if(invalid)bad=true;
        item.note.textContent=invalid?'Check time':(overlap?'Overlap · ':'Ends ')+clock(item.until);
        item.row.classList.toggle('pl-warning',invalid||overlap);
      });
      resolve.disabled=bad||!clashes;
      const total=meetings.reduce((sum,item)=>sum+Number(item.length.value),0);
      result.textContent=bad?'Enter a start time that lets the meeting finish by midnight.':
        clashes?clashes+' meetings overlap. Keep the most meetings to exclude conflicts, or edit the times.':
        !meetings.length?'Check a meeting to start planning.':
        meetings.length+' selected · '+Math.floor(total/60)+' h '+total%60+' min this week · No overlaps.';
    }
    work.append(list,box('controls',append,resolve));
    work.addEventListener('input',render);
    render();
  };

  demos['gantt-scheduler']=el=>{
    const {work,result}=lab(el,'gantt-scheduler','Can a shorter task fill the gap?',
      'Five jobs share one computer starting at 09:00. Each needs an uninterrupted block. Change the lengths or move the break. I’ll test every order that respects the dependencies and show the earliest finish. Hatching marks the break.');
    const start=select('Break starts',Array.from({length:13},(_,i)=>clock(540+5*i)),'09:25');
    const duration=select('Break length',[0,5,10,15,20,30,45,60],15,' min');
    work.append(box('controls',field('Break starts',start),field('Break length',duration)));
    const tasks=[['Import',10,[]],['Transcribe',30,[0]],['Draw charts',15,[]],['Cut clips',20,[1]],['Export',10,[2,3]]];
    const rows=tasks.map(([title,minutes,deps])=>{
      const length=select(title+' duration',[5,10,15,20,25,30,35,40,45,60],minutes,' min');
      const mark=node('i','pl-break'), bar=node('i'), times=node('span');
      const note=deps.length?'After '+deps.map(d=>tasks[d][0]).join(' + '):'Ready at start';
      work.append(box('job',node('span','',title,node('small','',note)),length,track(mark,bar),times));
      return {deps,length,mark,bar,times};
    });
    function render(){
      const pause=start.selectedIndex*5, resume=pause+Number(duration.value);
      let best=null, listed;
      function schedule(time,order){
        if(order.length===rows.length){
          if(listed===undefined)listed=time;
          if(!best||time<best.finish)best={finish:time,order};
          return;
        }
        rows.forEach(({deps,length},id)=>{
          const done=i=>order.some(prior=>prior.id===i);
          if(done(id)||!deps.every(done))return;
          const span=Number(length.value);
          const from=resume>pause&&time<resume&&time+span>pause?resume:time;
          schedule(from+span,order.concat({id,from,until:from+span}));
        });
      }
      schedule(0,[]);
      const span=Math.max(best.finish,resume);
      for(const {id,from,until} of best.order){
        const row=rows[id];
        segment(row.mark,pause,resume,span);
        segment(row.bar,from,until,span);
        row.times.textContent=clock(540+from)+'–'+clock(540+until);
      }
      result.textContent='Finish at '+clock(540+best.finish)+' · '+(listed>best.finish?(listed-best.finish)+' min saved over the listed order.':'The listed order is already optimal.')+' '+best.order.map(job=>tasks[job.id][0]).join(' → ');
    }
    work.addEventListener('input',render);
    render();
  };

  demos['project-matching']=el=>{
    const {work,result}=lab(el,'project-matching','Who gets the robotics project?',
      'Four fictional students, four projects, one opening each. Rate each pairing from 0 to 5. This small example tests all 24 assignments and highlights one with the highest total.');
    const people=['Maya','Leo','Noor','Ari'], projects=['Bots','Film','Audio','Data'];
    const scores=[[5,4,2,0],[5,1,0,2],[1,1,5,3],[0,3,1,5]];
    const table=named(node('table'),'Student and project fit scores');
    const row=node('tr');
    ['Fit',...projects].forEach(label=>{const th=node('th','',label);th.scope='col';row.append(th);});
    table.append(node('thead','',row));
    const body=node('tbody');
    const cells=people.map((person,i)=>{
      const th=node('th','',person);th.scope='row';
      const tr=node('tr','',th);
      const fields=projects.map((project,j)=>{
        const score=select(person+' · '+project,[0,1,2,3,4,5],scores[i][j]);
        tr.append(node('td','',score));
        return score;
      });
      body.append(tr);
      return fields;
    });
    table.append(body);
    let winners=[],index=0,best;
    const cycle=button('Show another tied match',()=>{index=(index+1)%winners.length;show();});
    function show(){
      const assignment=winners[index];
      cells.forEach((row,i)=>row.forEach((score,j)=>score.parentElement.classList.toggle('pl-best',assignment[i]===j)));
      cycle.disabled=winners.length<2;
      result.textContent=best+' / 20 points · '+(winners.length>1?'Optimal match '+(index+1)+' of '+winners.length:'Unique best match')+' · '+assignment.map((p,i)=>people[i]+' → '+projects[p]).join(', ')+'.';
    }
    function render(){
      winners=[];index=0;best=-1;
      function assign(used,total){
        if(used.length===people.length){
          if(total>best){winners=[];best=total;}
          if(total===best)winners.push(used);
          return;
        }
        cells[used.length].forEach((score,p)=>{
          if(!used.includes(p))assign(used.concat(p),total+Number(score.value));
        });
      }
      assign([],0);
      show();
    }
    table.addEventListener('input',render);
    work.append(table,box('controls',cycle));
    render();
  };

  demos['speed-to-signal']=el=>{
    const {work,result}=lab(el,'speed-to-signal','Can I test this before dinner?',
      'Plan a prototype and a first round of feedback. The light bar shows build time. Blue shows the requested sessions that fit into the time left. Assume back-to-back sessions and include setup in your estimates.');
    const controls=box('controls');
    function amount(label,value,min,max){
      const el=input('number',label,value);
      el.min=min; el.max=max; el.step='1'; el.required=true;
      controls.append(field(label,el));
      return el;
    }
    const budget=amount('Available minutes',240,1,1440);
    const build=amount('Build minutes',145,0,1440);
    const session=amount('Minutes per person',20,1,1440);
    const people=amount('People to test with',5,1,1000);
    const setup=node('i','pl-build'), interviews=node('i');
    work.append(controls,track(setup,interviews));
    function render(){
      const invalid=[budget,build,session,people].find(c=>!c.validity.valid);
      if(invalid){
        result.textContent=invalid.getAttribute('aria-label')+' needs a whole number from '+invalid.min+' to '+invalid.max+'.';
        setup.style.width=interviews.style.width='0%';
        return;
      }
      const [limit,prep,each,goal]=[budget,build,session,people].map(c=>Number(c.value));
      const possible=Math.max(0,Math.floor((limit-prep)/each)), count=Math.min(goal,possible);
      const total=prep+each*goal, spare=limit-total;
      segment(setup,0,Math.min(prep,limit),limit);
      segment(interviews,Math.min(prep,limit),Math.min(prep+each*count,limit),limit);
      const plan=spare>=0?spare+' min to spare.':'You need '+(-spare)+' more min'+(each*goal<limit?' or a build time of '+(limit-each*goal)+' min or less.':'.');
      result.textContent=count+' of '+goal+' sessions fit · '+total+' min for the full plan. '+plan;
    }
    controls.addEventListener('input',render);
    render();
  };

  demos['agent-stickies']=el=>{
    const {work,result}=lab(el,'agent-stickies','Which agent needs me?',
      'Try running a small production from three sticky notes. Rename a role, change its checklist or flag a decision. This is a local sketch with fictional tasks. No agents are connected.');
    const board=box('board');
    function summarize(){
      const count=s=>board.querySelectorAll(s).length;
      const total=count('input[type=checkbox]'), done=count('input:checked');
      const flags=Array.from(board.children).filter(card=>card.querySelector('button[aria-pressed=true]')).map(card=>card.querySelector('input').value.trim()||'Untitled');
      result.textContent=done+' / '+total+' tasks complete · '+(flags.length?'Needs your input — '+flags.join(', '):'No decisions flagged.');
    }
    function sticky(name,tasks,flagged){
      const title=input('text',name+' role',name);
      const checklist=box('list');
      const typed=input('text',name+' new task');
      typed.placeholder='New task';
      const add=button('Add',()=>{
        if(!typed.value.trim())return;
        task(typed.value.trim(),false);
        typed.value='';
        add.disabled=true;
        typed.focus();
        summarize();
      });
      typed.oninput=()=>{add.disabled=!typed.value.trim();};
      typed.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();add.click();}};
      add.disabled=true;
      function task(text,checked){
        const complete=input('checkbox',text,checked);
        const remove=named(button('×',()=>{ row.remove();summarize();typed.focus(); }), 'Remove '+text);
        const row=box('task',node('label','',complete,node('span','',text)),remove);
        checklist.append(row);
      }
      tasks.forEach(([text,done])=>task(text,done));
      const flag=button('',()=>{flagged=!flagged;paint();summarize();});
      function paint(){
        flag.setAttribute('aria-pressed',String(flagged));
        flag.textContent=flagged?'Flagged · Clear flag':'Flag for my input';
      }
      paint();
      board.append(box('sticky',title,checklist,box('task',typed,add),flag));
    }
    sticky('Sound',[['Check microphones',true],['Pick a take',false]],true);
    sticky('Video',[['Sort the footage',true],['Cut the opening',false]],false);
    sticky('Release',[['Check credits',false],['Prepare captions',false]],false);
    work.append(board);
    board.addEventListener('input',summarize);
    summarize();
  };
})();

;
// Fictional workspaces. Every change lives in this panel until reset or reload.
(() => {
  'use strict';
  const demos=window.classicDemos ||= {};
  const style=document.createElement('style');
  style.textContent=`
    .cl-work{container-type:inline-size;margin:2rem 0;padding-top:1.75rem;border-top:1px solid var(--rule);line-height:1.5;font-variant-numeric:tabular-nums}
    .cl-work *{box-sizing:border-box;min-width:0}
    .cl-work [hidden]{display:none!important}
    .cl-work h2{margin:0 0 .6rem;font:700 1.5rem/1.15 var(--mh-display)}
    .cl-work p{max-width:72ch;color:var(--muted);margin:0 0 1rem}
    .cl-work :is(button,input,select){color:var(--fg);font:inherit;min-height:2.75rem;cursor:pointer;max-width:100%;accent-color:var(--pf-accent);color-scheme:dark}
    .cl-work :is(button,select){background:var(--bg);border:1px solid var(--rule);border-radius:0;padding:.45rem .7rem;font-size:1rem}
    .cl-work input[type=checkbox]{width:1.12rem;height:1.12rem;flex:none;margin:0;min-height:auto}
    .cl-work input[type=range]{flex:1 1 14rem;margin:0}
    .cl-work :is(button,select):hover,.cl-work button[aria-pressed=true]{color:var(--pf-accent);border-color:var(--pf-accent)}
    .cl-work :is(button,input,select):focus-visible{outline:2px solid var(--pf-accent);outline-offset:2px}
    .cl-work button:disabled{color:var(--muted);border-color:var(--rule);opacity:.75;cursor:default}
    .cl-work .wk-flex,.cl-work label{display:flex;align-items:center;flex-wrap:wrap;gap:.65rem}
    .cl-work label{cursor:pointer;min-height:2.75rem}
    .cl-work .wk-fields{display:flex;flex-wrap:wrap;gap:.7rem 1rem;margin:.8rem 0}
    .cl-work .wk-fields label{display:grid;flex:1 1 9rem;gap:.24rem;color:var(--muted);font-size:.92rem}
    .cl-work .wk-line{border-top:1px solid var(--rule);padding:.75rem 0;display:grid;align-items:center;gap:.55rem 1rem;grid-template-columns:minmax(8rem,1fr) minmax(0,2fr) minmax(6rem,1fr);overflow-wrap:anywhere}
    .cl-work .wk-status,.cl-work strong{color:var(--pf-accent)}
    .cl-work .wk-status{border-block:1px solid var(--rule);padding:.95rem 0;margin:.75rem 0}
    .cl-work .wk-foot{display:flex;gap:.5rem;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:.9rem;color:var(--muted)}
    .cl-work .wk-track{position:relative;overflow:hidden;height:.8rem;background:var(--card);border:1px solid var(--rule);margin:.35rem 0}
    .cl-work .wk-track i{position:absolute;top:0;height:100%;background:var(--pf-accent)}
    .cl-work .wk-track .wk-cursor{background:var(--fg);width:2px;box-shadow:0 0 0 1px var(--bg)}
    .cl-work .wk-track .wk-double{background:repeating-linear-gradient(-45deg,var(--fg) 0 2px,var(--card) 2px 5px)}
    .cl-work .wk-span{grid-column:2/-1}
    .cl-work .wk-quiet{color:var(--muted);font-size:.94rem}
    .cl-work .wk-change{border-inline-start:2px solid var(--pf-accent);padding-inline-start:1rem}
    @container(max-width:36rem){
      .cl-work .wk-line{grid-template-columns:1fr;gap:.28rem}
      .cl-work .wk-span{grid-column:1}
      .cl-work .wk-fields label{flex-basis:7rem}
    }
    @media(prefers-reduced-motion:no-preference){body:not(.motion-off) .cl-work .wk-progress{transition:width .25s ease}}
  `;
  document.head.append(style);
  function node(tag,cls='',...content){
    const n=document.createElement(tag);n.className=cls;n.append(...content);return n;
  }
  const div=(css,...children)=>node('div','wk-'+css,...children);
  const line=(...cells)=>div('line',...cells);
  const bold=text=>node('b','',text);
  const fade=text=>node('span','wk-quiet',text);
  const named=(n,label)=>{n.setAttribute('aria-label',label);return n;};
  function button(text,action){
    const b=node('button','',text);b.type='button';b.onclick=action;return b;
  }
  function select(label,items,value=items[0]){
    const n=named(node('select'),label);
    items.forEach(text=>{const opt=node('option','',String(text));opt.value=String(text);n.append(opt);});
    n.value=String(value);return n;
  }
  const field=control=>node('label','',control.getAttribute('aria-label'),control);
  function check(label,checked){
    const n=node('input');n.type='checkbox';n.checked=checked;n.autocomplete='off';
    return {input:n,label:node('label','',n,node('span','',label))};
  }
  function lab(el,slug,title,intro){
    el.classList.add('cl-work');
    const work=div('area'),status=div('status');
    status.setAttribute('role','status');
    const reset=button('Reset example',()=>{
      demos[slug](el);
      el.querySelector('.wk-foot button').focus({preventScroll:true});
    });
    el.replaceChildren(node('h2','',title),node('p','',intro),work,status,
      div('foot',node('span','','Fictional data. Everything runs in this tab.'),reset));
    return {work,status};
  }
  function span(start,end,total,style=''){
    const piece=node('i',style);
    piece.style.left=(100*start/total)+'%';
    piece.style.width=(100*(end-start)/total)+'%';
    return piece;
  }
  function track(...segments){
    const t=div('track',...segments);
    t.setAttribute('aria-hidden','true');return t;
  }
  const clock=n=>[Math.floor(n/60),n%60].map(t=>String(t).padStart(2,'0')).join(':');
  const interval=(l,r)=>clock(l)+'–'+clock(r);

  demos['agents-dashboard']=el=>{
    const {work,status}=lab(el,'agents-dashboard','Three agents, one rehearsal',
      'Advance the simulation one step at a time. Pause one agent or flag its next step for review. Each agent needs your approval before the final step. Nothing is published.');
    const specs=[
      ['Sound',['Check levels','Mix takes','Lock the mix'],1],
      ['Video',['Sort footage','Cut scenes','Lock the cut'],2],
      ['Captions',['Draft captions','Check timing','Lock the text'],0]
    ];
    const agents=specs.map(([name,tasks,index])=>{
      const agent={name,tasks,index,paused:false,review:index===tasks.length-1};
      const label=node('strong'),detail=node('span'),meter=span(0,index,tasks.length,'wk-progress');
      const pause=button('Pause',()=>{agent.paused=!agent.paused;render();});
      const review=button('Flag',()=>{agent.review=!agent.review;render();});
      agent.paint=()=>{
        const done=agent.index===tasks.length;
        label.textContent=done?'Complete':agent.review?'Review':agent.paused?'Paused':'Ready';
        detail.textContent=done?'All steps finished':tasks[agent.index]+' · '+agent.index+'/'+tasks.length+' done';
        meter.style.width=100*agent.index/tasks.length+'%';
        pause.textContent=agent.paused?'Resume':'Pause';
        review.textContent=agent.review?'Approve':'Flag';
        named(pause,pause.textContent+' '+name);
        named(review,review.textContent+' '+name+' step');
        pause.disabled=done||agent.review;
        review.disabled=done||agent.paused;
      };
      work.append(line(div('name',bold(name),track(meter)),div('step',label,' · ',detail),div('flex',pause,review)));
      return agent;
    });
    function ready(a){return !a.review&&!a.paused&&a.index<a.tasks.length;}
    const next=button('Advance one step',()=>{
      for(const a of agents.filter(ready)){
        a.index++;
        if(a.index===a.tasks.length-1)a.review=true;
      }
      render();
    });
    function render(){
      agents.forEach(a=>a.paint());
      next.disabled=!agents.some(ready);
      const needs=agents.filter(a=>a.review).map(a=>a.name);
      const done=agents.reduce((n,a)=>n+a.index,0);
      const total=agents.reduce((n,a)=>n+a.tasks.length,0);
      status.textContent=done+' / '+total+' steps done · '+(done===total?'Rehearsal complete.':needs.length?'Review required for '+needs.join(', ')+'.':next.disabled?'Resume an agent to keep going.':'Ready for the next round.');
    }
    work.append(next);render();
  };

  demos['interview-agent']=el=>{
    const {work,status}=lab(el,'interview-agent','Which jobs would make the cut?',
      'Filter a fictional job board, then save a few roles. A saved role stays on the shortlist when you change filters. This sketch only selects jobs. It never applies or charges you.');
    const jobs=[
      ['Research engineer','Robotics','Hybrid','Early career'],
      ['Audio developer','Music','Remote','Experienced'],
      ['ML engineer','AI','Remote','Early career'],
      ['Interaction designer','Robotics','On site','Experienced'],
      ['Studio assistant','Music','On site','Early career'],
      ['Evaluation scientist','AI','Hybrid','Experienced'],
      ['Robot simulator','Robotics','Remote','Early career']
    ];
    const filters=['Field','Work setting','Experience'].map((key,i)=>
      select(key,['Any',...new Set(jobs.map(job=>job[i+1]))]));
    const saved=new Set(), list=div('list');
    const items=jobs.map(([role,area,mode,level])=>{
      const save=button('Save',()=>{
        if(saved.has(role))saved.delete(role);else saved.add(role);
        render();
      });
      const row=line(bold(role),fade([area,mode,level].join(' · ')),save);
      list.append(row);
      return {row,save};
    });
    function render(){
      let count=0;
      items.forEach(({row,save},i)=>{
        const role=jobs[i][0], kept=saved.has(role);
        row.hidden=!filters.every((f,j)=>f.value==='Any'||jobs[i][j+1]===f.value);
        if(!row.hidden)count++;
        save.setAttribute('aria-pressed',String(kept));
        save.textContent=kept?'Remove':'Save';
        named(save,save.textContent+' '+role);
      });
      status.textContent=(count?count+' of '+jobs.length+' roles '+(count===1?'matches.':'match.'):'No matches. Try loosening a filter.')+' '+(saved.size?'Shortlist · '+[...saved].join(', '):'No roles saved.');
    }
    work.append(div('fields',...filters.map(field)),list);
    work.addEventListener('input',render);render();
  };

  demos['agent-representation']=el=>{
    const {work,status}=lab(el,'agent-representation','When can we both meet?',
      'Give two fictional friends a free window on the same day in the same time zone. Pick a duration and a preferred start. I’ll rank shared starts every 15 minutes by distance from that preference. Nothing goes on a calendar.');
    const times=Array.from({length:57},(_,i)=>clock(480+i*15));
    const amount=select('Meeting length',['15 min','30 min','45 min','60 min','90 min'],'45 min');
    const preferred=select('Ideal start',times,'13:00');
    const ranges=['Ari','Sam'].map((name,i)=>{
      const open=select(name+' free from',times,i?'11:30':'09:30');
      const end=select(name+' free until',times,i?'17:30':'14:30');
      return {open,end,rail:track()};
    });
    work.append(div('fields',...ranges.flatMap(r=>[field(r.open),field(r.end)]),field(amount),field(preferred)));
    for(const [i,name] of ['Ari','Sam'].entries())work.append(line(bold(name),div('span',ranges[i].rail)));
    const offer=track(), options=div('flex');
    work.append(line(bold('Proposal'),div('span',offer)),options);
    function render(){
      const starts=ranges.map(r=>r.open.selectedIndex),ends=ranges.map(r=>r.end.selectedIndex);
      const range=times.length-1;
      options.replaceChildren();offer.replaceChildren();
      ranges.forEach((r,i)=>r.rail.replaceChildren(...(ends[i]>starts[i]?[span(starts[i],ends[i],range)]:[])));
      if(starts.some((s,i)=>s>=ends[i])){
        status.textContent='Each free window must end after it starts.';return;
      }
      const length=parseInt(amount.value,10)/15;
      const first=Math.max(...starts),last=Math.min(...ends)-length;
      if(last<first){status.textContent='No shared window is long enough. Try a shorter meeting or widen a window.';return;}
      const target=preferred.selectedIndex;
      const choices=Array.from({length:last-first+1},(_,i)=>first+i)
        .sort((a,b)=>Math.abs(a-target)-Math.abs(b-target)||a-b).slice(0,3);
      function choose(option){
        const at=choices[option];
        offer.replaceChildren(span(at,at+length,range));
        buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===option)));
        const details=last===first?'The only time that works for both.':(last-first+1)+' possible starts between '+times[first]+' and '+times[last]+'.';
        status.textContent='Proposed '+times[at]+'–'+times[at+length]+' · '+details;
      }
      const buttons=choices.map((at,i)=>button(times[at]+'–'+times[at+length],()=>choose(i)));
      options.append(...buttons);choose(0);
    }
    work.addEventListener('input',render);render();
  };

  demos['vet-claims']=el=>{
    const {work,status}=lab(el,'vet-claims','Can I account for every charge?',
      'Match a fictional vet invoice to a reimbursement statement and a payment log. Select a case and check where the totals diverge. All amounts are invented. No forms or claims are sent.');
    // Store cents so that comparisons, line totals and account totals agree.
    const invoice=[['Visit',8500],['Lab work',11750],['Supplies',2850]];
    const cases=[
      ['Partial payment',[6000,8200,1300],[6000,0,1300]],
      ['Duplicate entry',[6000,8200,1300],[6000,16400,1300]],
      ['Under review',[6000,null,1300],[6000,0,1300]],
      ['Reconciled',[6000,8200,1300],[6000,8200,1300]]
    ];
    const scenario=select('Example payment log',cases.map(c=>c[0]));
    const money=c=>'$'+(c/100).toFixed(2);
    const list=div('list');
    work.append(div('fields',field(scenario)),list);
    function render(){
      const [,expected,paid]=cases[scenario.selectedIndex];
      let billed=0,received=0,known=0;
      list.replaceChildren();
      invoice.forEach(([name,amount],i)=>{
        billed+=amount;received+=paid[i];known+=expected[i]??0;
        const diff=paid[i]-expected[i];
        const label=expected[i]===null?'Under review':diff===0?'Matched':money(Math.abs(diff))+(diff<0?' short':' extra');
        list.append(line(bold(name),fade(money(amount)+' billed · '+(expected[i]===null?'Statement pending':money(expected[i])+' on statement')+' · '+money(paid[i])+' logged'),node('strong','',label)));
      });
      status.textContent=money(billed)+' billed · '+money(received)+' in the log. '+(expected.includes(null)?'One line is pending. The settled lines match.':received===known?'Every line matches the reimbursement statement.':'The log is '+money(Math.abs(received-known))+(received<known?' below':' above')+' the statement total.');
    }
    work.addEventListener('input',render);render();
  };

  demos['side-effects-bench']=el=>{
    const {work,status}=lab(el,'side-effects-bench','Did it leave the studio as it found it?',
      'The only request was to export a mix. Toggle changes to a fictional workspace and compare the resulting state with the request. Clean up the extras and check what survives. This toy workspace has no access to files or device settings.');
    const base={'Final mix':'Absent','Temp stems':'Absent','Editor':'Closed','Gain':'Original','Source take':'Present'};
    const goal={...base,'Final mix':'Present'};
    const changed=['Present','Present','Open','Raised','Removed'];
    const items=Object.keys(base).map((key,i)=>{
      const {input,label}=check(key,i<3);
      const detail=fade(''), verdict=node('strong');
      const row=line(label,detail,verdict);work.append(row);
      return {key,input,detail,verdict,row};
    });
    const cleanup=button('Undo extra changes',()=>{
      items.forEach(item=>{if(base[item.key]===goal[item.key])item.input.checked=false;});
      render();
    });
    function render(){
      let left=0, exported=false;
      items.forEach(({key,input,detail,verdict,row},i)=>{
        const before=base[key],after=input.checked?changed[i]:before;
        const wanted=goal[key]!==before;
        if(wanted)exported=after===goal[key];
        else if(after!==before)left++;
        detail.textContent=before+' → '+after;
        verdict.textContent=wanted?(exported?'Requested':'Missing'):after!==before?'Extra change':'Unchanged';
        row.classList.toggle('wk-change',after!==goal[key]);
      });
      cleanup.disabled=!left;
      status.textContent=(exported?'Mix exported. ':'Requested mix missing. ')+left+(left===1?' extra change. ':' extra changes. ')+(exported&&!left?'Pass. The export is the only difference.':'The workspace still fails the check.');
    }
    work.append(cleanup);work.addEventListener('input',render);render();
  };

  demos.hindsight=el=>{
    const {work,status}=lab(el,'hindsight','What did the cameras miss?',
      'Three fictional camera feeds cover a 90-second rehearsal. Switch feeds on or off and scrub through the timeline. Blue marks available footage. Hatching in the combined track means multiple views. A gap tells us only that these feeds have no recording then.');
    const sources=[
      ['Stage',[[0,23],[41,62],[79,90]]],
      ['Balcony',[[12,31],[45,54],[62,72]]],
      ['Wings',[[0,10],[20,29],[38,49],[76,82]]]
    ];
    const channels=sources.map(([name,clips])=>{
      const {label,input}=check(name,true);
      const rail=track();
      const text=fade('');
      work.append(line(label,rail,text));
      return {name,clips,input,rail,text};
    });
    const joint=track(),total=fade('');
    const playhead=named(node('input'),'Rehearsal time in seconds');
    playhead.type='range';playhead.min=0;playhead.max=89;playhead.value=33;
    const at=bold('');
    work.append(line(bold('Combined'),joint,total),node('label','',at,playhead));
    const gaps=div('quiet');work.append(gaps);
    // Inclusive start and exclusive end keep adjacent clips from double-counting a second.
    function render(){
      const seconds=Number(playhead.value);
      const coverage=Array(90).fill(0), visible=[];
      at.textContent=clock(seconds)+' / 01:30';
      playhead.setAttribute('aria-valuetext',clock(seconds));
      const cursor=()=>{const mark=node('i','wk-cursor');mark.style.left=(100*(seconds+.5)/90)+'%';return mark;};
      for(const {name,clips,input,rail,text} of channels){
        const parts=[];
        if(input.checked)for(const [start,end] of clips){
          parts.push(span(start,end,90));
          for(let t=start;t<end;t++)coverage[t]++;
          if(seconds>=start&&seconds<end)visible.push(name);
        }
        rail.replaceChildren(...parts,cursor());
        text.textContent=!input.checked?'Off':visible.includes(name)?'Available':'Gap';
      }
      const bars=[],empty=[];
      for(let start=0,end;start<90;start=end){
        const count=Math.min(2,coverage[start]);
        for(end=start+1;end<90&&Math.min(2,coverage[end])===count;end++){}
        if(!count)empty.push(interval(start,end));
        else bars.push(span(start,end,90,count===2?'wk-double':''));
      }
      joint.replaceChildren(...bars,cursor());
      const covered=coverage.filter(n=>n>0).length,overlap=coverage.filter(n=>n>=2).length;
      total.textContent=covered+' s covered';
      gaps.textContent=empty.length?'Unrecorded intervals · '+empty.join(' and '):'No gaps.';
      status.textContent=clock(seconds)+' · '+(visible.join(' + ')||'No active view')+' · '+(90-covered)+' s missing · '+overlap+' s with multiple views.';
    }
    work.addEventListener('input',render);render();
  };
})();

;
// Deterministic sketches. Inputs belong to their panel and never leave this page.
(() => {
  'use strict';
  const demos = window.classicDemos ||= {};
  const css = document.createElement('style');
  css.textContent = `
    .dv-lab { margin:2rem 0; border-top:1px solid var(--rule); padding-top:1.75rem; line-height:1.45; font-variant-numeric:tabular-nums }
    .dv-lab h2 { margin:0 0 .65rem; font:700 1.5rem/1.15 var(--mh-display) }
    .dv-lab p { margin:0 0 1rem; max-width:75ch; color:var(--muted) }
    .dv-lab .dv-fields, .dv-lab .dv-strip { border:1px solid var(--rule); background:var(--rule); display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,12rem),1fr)); gap:1px }
    .dv-lab .dv-strip { border-top:0; grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr)) }
    .dv-lab .dv-fields>label,.dv-lab .dv-strip>div { background:var(--bg); padding:.85rem 1rem; min-width:0; display:flex; flex-direction:column; justify-content:space-between; gap:.55rem; font-size:.93rem }
    .dv-lab .dv-fields>.dv-check { flex-direction:row; justify-content:flex-start; align-items:center; min-height:44px; cursor:pointer }
    .dv-lab .dv-fields label b { color:var(--pf-accent) }
    .dv-lab .dv-fields span { display:flex; flex-wrap:wrap; gap:.4rem; justify-content:space-between }
    .dv-lab :is(input,select,button) { cursor:pointer; color:var(--fg); background:var(--bg); font:inherit; margin:0; accent-color:var(--pf-accent); min-width:0; min-height:44px }
    .dv-lab :is(select,button) { border:1px solid var(--rule); padding:.5rem; white-space:normal }
    .dv-lab input[type=checkbox] { width:1.18rem; height:1.18rem; min-height:0; flex-shrink:0 }
    .dv-lab :is(input,select,button):focus-visible { outline:2px solid var(--pf-accent); outline-offset:3px }
    .dv-lab button:hover { color:var(--pf-accent); border-color:currentColor }
    .dv-lab .dv-result { padding:1rem; border:1px solid var(--rule); border-top:0; font-size:1rem; line-height:1.55 }
    .dv-lab .dv-result strong, .dv-lab .dv-strip strong { font-size:1.2rem; font-weight:600; display:block; color:var(--pf-accent); line-height:1.3 }
    .dv-lab .dv-result strong { margin-bottom:.4rem }
    .dv-lab .dv-caption { color:var(--muted); font-size:.87rem; margin:.8rem 0 0; max-width:82ch }
    .dv-lab .dv-track { height:.72rem; background:var(--rule); overflow:hidden; display:flex }
    .dv-lab .dv-track i { background:var(--pf-accent); height:100% }
    .dv-lab .dv-track i+i { background:var(--fg) }
    .dv-lab .dv-chart { padding:1rem; border:1px solid var(--rule); border-top:0; display:grid; gap:.45rem }
    .dv-lab .dv-chart span { display:flex; justify-content:space-between; flex-wrap:wrap; gap:.3rem 1rem; font-size:.95rem }
    .dv-lab svg { display:block; color:var(--fg); width:100%; height:auto; max-width:42rem; margin:auto }
    .dv-lab .dv-screen { height:clamp(16rem,48vw,23rem); display:grid; place-items:center; padding:1rem; border:1px solid var(--rule); border-top:0; background:radial-gradient(var(--rule) .8px,transparent 1px) center/17px 17px }
    .dv-lab .dv-screen svg { height:100%; min-height:0 }
    .dv-lab .dv-bit { color:var(--muted) }
    .dv-lab .dv-bit.dv-hot { color:var(--pf-accent) }
    .dv-lab .dv-logic { border:1px solid var(--rule); border-top:0; padding:.7rem }
    .dv-lab .dv-logic div { display:flex; flex-wrap:wrap; justify-content:center; gap:.4rem 1.25rem; font-size:.95rem }
    .dv-lab .dv-logic div span { white-space:nowrap }
    .dv-lab .dv-confirm { margin-top:.9rem }
    @media(prefers-reduced-motion:no-preference){
      body:not(.motion-off) .dv-lab .dv-track i { transition:width .18s }
      body:not(.motion-off) .dv-lab .dv-bit { transition:color .16s }
    }
  `;
  document.head.append(css);

  // Labels, options and markup are fixed here. Variable copy goes to text nodes.
  const range=(name,title,min,max,value,step=1)=>
    `<label><span>${title} <b class="dv-${name}"></b></span><input type="range" aria-label="${title}" data-k="${name}" min="${min}" max="${max}" value="${value}" step="${step}"></label>`;
  const pick=(name,title,options,start=0)=>
    `<label>${title}<select data-k="${name}">${options.map((v,i)=>`<option${i===start?' selected':''}>${v}</option>`).join('')}</select></label>`;
  const toggle=(name,title,on=false)=>
    `<label class="dv-check"><input type="checkbox" data-k="${name}"${on?' checked':''}>${title}</label>`;
  const strip=labels=>`<div class="dv-strip">${labels.map((v,i)=>`<div>${v}<strong class="dv-out${i}"></strong></div>`).join('')}</div>`;
  function mount(el,title,intro,fields,view,caption=''){
    el.classList.add('dv-lab');
    el.innerHTML=`<h2>${title}</h2><p>${intro}</p><div class="dv-fields">${fields}</div>${view}
      <div class="dv-result" role="status" aria-atomic="true"><strong></strong><span></span></div>
      ${caption?`<p class="dv-caption">${caption}</p>`:''}`;
    const get=s=>el.querySelector(s);
    const input=k=>get(`[data-k="${k}"]`);
    const set=(selector,text)=>{get(selector).textContent=text;};
    const val=(key,label=String)=>{
      const item=input(key), n=Number(item.value), text=label(n);
      item.setAttribute('aria-valuetext',text);
      set('.dv-'+key,text);
      return n;
    };
    const result=(summary,note,...out)=>{
      set('.dv-result strong',summary);
      set('.dv-result span',note);
      out.forEach((text,i)=>set('.dv-out'+i,text));
    };
    const watch=update=>{el.addEventListener('input',update);update();};
    return {get,input,set,val,result,watch};
  }

  demos['llm-networking']=el=>{
    const machines=[16,24,32,64,96], models=[8,32,70], widths=[4,8,16];
    const {get,input,set,val,result,watch}=mount(el,'How much context could fit?',
      'Give a model a few more Macs, then lengthen its conversation. This calculator estimates a best case for memory alone.',
      range('nodes','Macs',1,8,2)+pick('ram','Memory per Mac',machines.map(x=>x+' GiB'),1)
      +pick('params','Model size',models.map(n=>n+' billion weights'),2)+pick('bits','Weight precision',widths.map(n=>n+' bits'))
      +range('length','Context tokens',4096,131072,65536,4096),
      `<div class="dv-chart"><span>Usable across all Macs <b class="dv-total"></b></span>
       <div class="dv-track" aria-hidden="true"><i class="dv-space"></i></div>
       <span>Weights and cache <b class="dv-need"></b></span>
       <div class="dv-track" aria-hidden="true"><i class="dv-model"></i><i class="dv-cache"></i></div>
       <span class="dv-breakdown"></span></div>`,
      'Assume 4 GiB reserved on each Mac, perfectly split weights and a single conversation using 128 KiB of key/value cache per token. Weight bytes equal parameter count × bits ÷ 8. One GiB is 2³⁰ bytes. Real deployments also need buffers, quantization metadata and time to move data between machines.');
    const size=n=>n.toFixed(2)+' GiB';
    watch(()=>{
      const count=val('nodes'), tokens=val('length',n=>n.toLocaleString('en-US'));
      const capacity=count*(machines[input('ram').selectedIndex]-4);
      const weights=models[input('params').selectedIndex]*1e9*widths[input('bits').selectedIndex]/8/2**30;
      const cache=128*tokens/2**20, need=weights+cache, spare=capacity-need;
      const scale=Math.max(capacity,need);
      for(const [id,n] of [['space',capacity],['model',weights],['cache',cache]])
        get('.dv-'+id).style.width=(100*n/scale)+'%';
      set('.dv-total',size(capacity));set('.dv-need',size(need));
      set('.dv-breakdown',size(weights)+' of weights + '+size(cache)+' of cache');
      result(spare<0?size(-spare)+' short':size(spare)+' left in this estimate',
        spare<0?'Try a shorter context, fewer bits per weight or more memory.':'The arithmetic fits. The next test would be whether moving data across Macs slows each reply too much.');
    });
  };

  demos['body-aware-home']=el=>{
    const {input,val,result,watch}=mount(el,'Whose thermostat is it?',
      'Jo and Lee are fictional roommates. Give each a preference and move them into the same room. No sensors or appliances are connected.',
      range('jo','Jo prefers',62,82,68)+range('lee','Lee prefers',62,82,77)
      +pick('room','Where are they?',['Together','Separate rooms'])
      +pick('rest','Who is asleep?',['Neither','Jo','Lee','Both']),
      strip(['Jo’s room target','Lee’s room target']),
      'This sketch assumes independent zones. In one shared room, a lone sleeper gets priority. Otherwise the rule splits the difference. These are thermostat targets, not predictions of how anyone feels.');
    const temp=n=>n+'°F';
    watch(()=>{
      const a=val('jo',temp), b=val('lee',temp), split=input('room').selectedIndex===1;
      const rest=input('rest').selectedIndex;
      const shared=rest===1?a:rest===2?b:(a+b)/2;
      const gap=(name,n)=>n===shared?name+' gets their preference':name+' would prefer it '+Math.abs(n-shared)+'°F '+(n>shared?'warmer':'cooler');
      const rule=rest===1?'Jo is asleep':rest===2?'Lee is asleep':'The shared target is the midpoint';
      result(split?'Each room gets its own setting':temp(shared)+' for both roommates',
        split?'Separate controls can honor both preferences, even when one person is asleep.':
        a===b?'They agree. The priority rule makes no difference.':rule+'. '+gap('Jo',a)+'. '+gap('Lee',b)+'.',
        temp(split?a:shared),temp(split?b:shared));
    });
  };

  demos['fold-convert']=el=>{
    const {input,get,val,result,watch}=mount(el,'What survives the fold?',
      'Pick a song, then resize this imaginary music app. Keep an eye on the selected track as the playlist moves. The dimensions are hypothetical.',
      range('wide','Screen width',320,1020,390,10)+range('tall','Screen height',600,900,720,10)
      +pick('track','Selected track',['Overture','Interlude','Finale'],1),
      '<div class="dv-screen"><svg role="img" aria-label="Music player wireframe"></svg></div>',
      'The layout uses two panes when the width reaches 640 CSS pixels and the width-to-height ratio reaches 0.9. Otherwise the list sits under the cover. This is a scaled layout study.');
    const svg=get('svg'), px=n=>n+' px';
    watch(()=>{
      const w=val('wide',px),h=val('tall',px), index=input('track').selectedIndex;
      const twin=w>=640&&w/h>=.9, pane=twin?w/2:w, cx=twin?w*.75:w*.5;
      const y=twin?h*.43:h*.27, side=Math.min(pane*.68,h*(twin?.56:.36));
      const listY=twin?h*.5:h*.775, rowH=Math.min(90,h*(twin?.14:.113));
      const accent='var(--pf-accent)';
      svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
      svg.setAttribute('aria-label',twin?'Playlist beside the cover':'Playlist below the cover');
      const rows=[0,1,2].map(i=>`<g transform="translate(25 ${listY+(i-1)*rowH})" color="${i===index?accent:'currentColor'}">
        <rect x="0" y="-22" width="44" height="44" rx="6" fill="${i===index?'currentColor':'none'}"/>
        <path d="M65 -10H${pane-91} M65 9H${pane*.53}" stroke-width="6"/>
        <circle cx="${pane-63}" cy="0" r="6" fill="currentColor"/></g>`).join('');
      // Geometry is computed only from bounded numeric sliders and option indices.
      svg.innerHTML=`<g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round">
       <rect x="3" y="3" width="${w-6}" height="${h-6}" rx="27" fill="var(--bg)"/>
       <path d="M${w/2-30} 23h60" stroke-width="8"/>${twin?`<path d="M${w/2} 57V${h-23}" stroke="var(--rule)"/>`:''}
       ${rows}<g transform="translate(${cx} ${y})">
       <rect x="${-side/2}" y="${-side/2}" width="${side}" height="${side}" rx="10"/>
       <g stroke="${accent}">${Array.from({length:6},(_,i)=>`<circle r="${side*(.11+.052*i)}" cx="${(index-1)*(5-i)*side*.04}"/>`).join('')}</g>
       <path d="M${-side*.47} ${side/2+30}h${side*.94}"/>
       <circle cx="${(index-1)*side*.31}" cy="${side/2+30}" r="10" fill="${accent}" stroke="none"/>
       <path d="M-35 ${side/2+65}h-23M35 ${side/2+65}h23M-8 ${side/2+54}l20 11 -20 11Z" fill="currentColor"/>
       </g></g>`;
      result((twin?'Two panes':'One pane')+' · '+(w/h).toFixed(3)+' width / height',
        input('track').value+' is selected. '+(twin?'The playlist stays on the left while the cover moves right.':'The cover and playlist share one column.'));
    });
  };

  demos['on-device-first']=el=>{
    const {input,val,result,watch}=mount(el,'Where would this job run?',
      'Try taking the network away, then make the model too large for the device. This is a routing simulation. It runs no models and sends no files.',
      pick('job','Example task',['Organize a folder','Transcribe a talk','Summarize a book'],1)
      +range('free','Free memory',1,24,8)+toggle('ready','Local model installed',true)
      +toggle('online','Network available',true)+toggle('allow','Allow cloud fallback'),
      strip(['Assumed local requirement','Routing decision']),
      'The memory figures are invented for this example. The policy assumes a working remote service whenever the network is available and cloud use is allowed.');
    watch(()=>{
      const needed=[3,6,14][input('job').selectedIndex];
      const free=val('free',n=>n+' GiB'), ready=input('ready').checked;
      const local=ready&&needed<=free, online=input('online').checked, allow=input('allow').checked;
      const why=!ready?'The local model is missing.':'The model needs '+(needed-free)+' GiB more than is free.';
      const next=!allow?'Cloud use is off.':!online?'The network is unavailable.':'The policy permits remote processing.';
      const route=local?'Local':online&&allow?'Cloud':'Wait';
      result(local?'Keep the job on this device':route==='Cloud'?'Use the fallback service':'Hold the request',
        local?'The installed model fits with '+(free-needed)+' GiB to spare. It can work offline.':why+' '+next,
        needed+' GiB',route);
    });
  };

  demos.cpu=el=>{
    const {input,get,result,watch}=mount(el,'Build one bit of an addition',
      'Toggle the three inputs to this full adder. A checked input is 1. Follow the active paths in blue to see what carries into the next bit. This is a single circuit from first principles.',
      toggle('a','Input A',true)+toggle('b','Input B',true)+toggle('c','Carry in'),
      '<div class="dv-logic"><svg viewBox="0 0 530 265" aria-hidden="true"></svg><div></div></div>',
      'XOR gives 1 when its inputs differ. AND needs two ones. OR needs at least one. The carry out is worth two in the decimal total.');
    const diagram=get('svg');
    const group=(on,body)=>`<g class="dv-bit${on?' dv-hot':''}" stroke="currentColor" stroke-width="${on?3:1.6}" fill="none">${body}</g>`;
    const path=(on,d)=>group(on,`<path d="${d}"/>`);
    const text=(on,x,y,label)=>group(on,`<text x="${x}" y="${y}" fill="currentColor" stroke="none" font-size="17" font-family="monospace" text-anchor="middle">${label}</text>`);
    const gate=(x,y,name,on)=>group(on,`<rect x="${x}" y="${y-26}" width="65" height="52" rx="6" fill="var(--bg)"/>`)
      +text(on,x+32,y-2,name)+text(on,x+32,y+18,on);
    watch(()=>{
      const [a,b,c]=['a','b','c'].map(key=>Number(input(key).checked));
      const xor=a^b, ab=a&b, xc=xor&c, sum=xor^c, carry=ab|xc;
      diagram.innerHTML=text(a,24,39,'A '+a)+text(b,24,71,'B '+b)+text(c,24,147,'C '+c)
        +path(a,'M49 34H112M62 34V201H112')+path(b,'M49 66H112M82 66V233H112')
        +path(c,'M49 142H223V66H260M223 142V166H260')
        +path(xor,'M177 50H201V34H260M201 50V134H260')
        +path(ab,'M177 217H371V208H392')+path(xc,'M325 150H371V176H392')
        +path(sum,'M325 50H486')+path(carry,'M457 192H486')
        +[[a,62,34],[b,82,66],[c,223,142],[xor,201,50]].map(([on,x,y])=>group(on,`<circle cx="${x}" cy="${y}" r="3.7" fill="currentColor"/>`)).join('')
        +gate(112,50,'XOR',xor)+gate(112,217,'AND',ab)+gate(260,50,'XOR',sum)+gate(260,150,'AND',xc)+gate(392,192,'OR',carry)
        +text(sum,448,40,'Sum')+text(sum,505,56,sum)+text(carry,457,147,'Carry')+text(carry,505,198,carry);
      get('.dv-logic div').innerHTML=`<span>A XOR B = ${xor}</span><span>A AND B = ${ab}</span><span>${xor} AND carry in = ${xc}</span>`;
      result(a+' + '+b+' + '+c+' = '+(a+b+c)+' in decimal',
        'Binary output is '+carry+sum+'. The sum bit is '+sum+' and the carry out is '+carry+'.');
    });
  };

  demos['autonomy-slider']=el=>{
    const {get,input,val,result,watch}=mount(el,'Who gets the last word?',
      'Ren and Lou agreed to rehearse Thursday at six. Slide from keeping a note to answering for Ren. This fictional exchange stays on this page.',
      range('level','Permission',0,2,1)+pick('question','Lou asks',['Confirm the time','Move the rehearsal'])
      +toggle('guard','Ask before changing plans',true)+toggle('consent','Lou allows assistance',true),
      strip(['Lou’s question','What the assistant can do','What Lou sees'])
      +'<button type="button" class="dv-confirm">Preview Ren’s approval</button>',
      'Try turning off the check for changed plans. A rule that works for a reminder can turn a request into a commitment.');
    const confirm=get('.dv-confirm');
    let approved=false;
    function render(){
      const mode=val('level',n=>['Memory only','Draft','Act'][n]);
      const move=input('question').selectedIndex===1, consent=input('consent').checked;
      const guard=move&&input('guard').checked;
      const question=move?'“Could we switch to Friday?”':'“What time on Thursday?”';
      const reply=move?'“Friday at six works!”':'“Thursday at six.”';
      const draft=consent&&mode>0&&(mode===1||guard);
      const auto=consent&&mode===2&&!guard;
      confirm.hidden=!draft||approved;
      const action=!consent?'No access':mode===0?'Recall Thursday at six':auto?'Reply automatically':approved?'Approval received':'Draft '+reply;
      const seen=auto?'Ren’s assistant · '+reply:draft&&approved?'Ren · '+reply:'No reply';
      const title=!consent?'Lou opted out':mode===0?'Ren writes the reply':auto&&move?'An unconfirmed change slipped through':auto?'The original plan is confirmed':approved?'Ren reviewed the draft':guard?'A new plan needs a decision':'The draft waits for Ren';
      const why=!consent?'The assistant has no access to this exchange, regardless of the slider.':
        mode===0?'The assistant may keep the agreed time. It cannot draft or send a message.':
        auto&&move?'Ren never said Friday would work. The assistant treated a proposed change as a settled plan.':
        auto?'The time came from a decision Ren and Lou already made.':
        approved?'This preview shows the reply after explicit approval. No real message was sent.':
        guard?'Changing the day requires Ren to approve a new commitment, even in Act mode.':'Only Ren can see the suggested reply until they approve it.';
      result(title,why,question,action,seen);
    }
    watch(()=>{approved=false;render();});
    confirm.onclick=()=>{approved=true;render();input('level').focus({preventScroll:true});};
  };
})();

;
// Toy interfaces. No device access, microphone, remote execution or persistent storage.
(() => {
  'use strict';
  const demos=window.classicDemos ||= {};
  const style=document.createElement('style');
  style.textContent=`
    .dp-lab { margin:2rem 0; padding:1.7rem 0 0; border-top:1px solid var(--rule); font-variant-numeric:tabular-nums; line-height:1.5 }
    .dp-lab h2 { margin:0 0 .6rem; font:700 1.5rem/1.16 var(--mh-display) }
    .dp-lab p { color:var(--muted); margin:0 0 1rem; max-width:74ch }
    .dp-lab .dp-case { display:flex; gap:.7rem 1rem; align-items:center; flex-wrap:wrap; margin-bottom:.75rem }
    .dp-lab label { display:flex; align-items:center; gap:.55rem; min-height:44px; min-width:0; flex-wrap:wrap; cursor:pointer }
    .dp-lab :is(button,select,input) { min-width:0; max-width:100%; font:inherit; accent-color:var(--pf-accent); cursor:pointer; margin:0 }
    .dp-lab :is(button,select,input[type=text]) { color:var(--fg); border:1px solid var(--rule); background:var(--bg); min-height:44px; padding:.55rem .8rem; box-sizing:border-box; border-radius:0 }
    .dp-lab input[type=text] { width:min(100%,22rem); cursor:text }
    .dp-lab input[type=checkbox] { width:1.1rem; height:1.1rem }
    .dp-lab :is(button,select):is(:hover,:focus-visible),.dp-lab [aria-pressed=true] { color:var(--pf-accent); border-color:var(--pf-accent) }
    .dp-lab :is(button,select,input):focus-visible { outline:2px solid var(--pf-accent); outline-offset:3px }
    .dp-lab .dp-note { border-left:2px solid var(--pf-accent); margin:.8rem 0; padding:.25rem .85rem; max-width:78ch; overflow-wrap:anywhere }
    .dp-lab .dp-results { border-bottom:1px solid var(--rule) }
    .dp-lab .dp-row { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,2fr); gap:.7rem; border-top:1px solid var(--rule); padding:.7rem 0; overflow-wrap:anywhere; align-items:center }
    .dp-lab .dp-row b { color:var(--pf-accent); font-weight:500 }
    .dp-lab .dp-row span { white-space:pre-line }
    .dp-lab .dp-lamp { width:10rem; max-width:100%; margin:auto; display:block }
    .dp-lab .dp-slots { display:flex; gap:.3rem; margin:.8rem 0 }
    .dp-lab .dp-slots i { flex:1; min-height:1.15rem; background:var(--rule); color:var(--bg); text-align:center; font:500 .9rem/1.65 var(--mh-text); font-style:normal }
    .dp-lab .dp-slots [data-owner="1"] { background:var(--pf-accent) }
    .dp-lab .dp-slots [data-owner="2"] { background:var(--fg) }
    .dp-lab .dp-slots [data-owner="3"] { background:var(--muted) }
    @media(prefers-reduced-motion:no-preference) { body:not(.motion-off) .dp-lab .dp-rays { transition:opacity .25s } }
  `;
  document.head.append(style);

  const check=(k,label,on=false)=>`<label><input type="checkbox" data-k="${k}" ${on?'checked':''}>${label}</label>`;
  const button=(k,label)=>`<button type="button" data-k="${k}">${label}</button>`;
  const pick=(k,label,items)=>`<label>${label}<select data-k="${k}">${items.map(v=>`<option>${v}</option>`).join('')}</select></label>`;
  const group=body=>`<div class="dp-case">${body}</div>`;
  function panel(el,title,copy,body){
    el.classList.add('dp-lab');
    el.innerHTML=`<h2>${title}</h2><p>${copy}</p>${body}<div class="dp-note" role="status"></div><div class="dp-results"></div>`;
    const item=k=>el.querySelector('[data-k="'+k+'"]');
    const on=(k,fn)=>{item(k).onclick=fn;};
    const draw=(msg,rows)=>{
      el.querySelector('.dp-note').textContent=msg;
      el.querySelector('.dp-results').replaceChildren(...rows.map(([label,detail])=>{
        const row=document.createElement('div'), head=document.createElement('b'), value=document.createElement('span');
        row.className='dp-row';head.textContent=label;value.textContent=detail;row.append(head,value);return row;
      }));
    };
    return {item,on,draw};
  }

  demos['reverse-hardware']=el=>{
    const names=['At least one','Both','Exactly one','Matching positions'];
    // Rows are possible rules, columns are 00, 01, 10 and 11.
    const truth=[[0,1,1,1],[0,0,0,1],[0,1,1,0],[1,0,0,1]];
    const {item,on,draw}=panel(el,'What turns the light on?',
      'This imaginary box has two switches and one light. Test a few combinations, then choose the rule that explains them. A checked switch is on.',
      group(check('a','Switch A',true)+check('b','Switch B')+button('run','Run a trial'))
      +group(pick('rule','My guess',names)+button('guess','Check guess')+button('new','Next box')));
    let rule=2;
    const seen=new Set();
    const show=(message)=>{
      const left=truth.filter(row=>[...seen].every(i=>row[i]===truth[rule][i])).length;
      draw(message+' '+left+(left===1?' rule fits':' rules fit')+' the trials so far.',
        ['Both off','Only B','Only A','Both on'].map((name,i)=>[name,seen.has(i)?(truth[rule][i]?'Light on':'Light off'):'Untested']));
    };
    on('run',()=>{
      const i=2*Number(item('a').checked)+Number(item('b').checked);
      seen.add(i);show(truth[rule][i]?'The light came on.':'The light stayed off.');
    });
    on('guess',()=>{
      const n=item('rule').selectedIndex, different=truth[n].findIndex((v,i)=>v!==truth[rule][i]&&seen.has(i));
      show(!seen.size?'Try a switch combination first.':n===rule?'Correct. This box uses “'+names[n]+'”.':
        different<0?'Your rule fits so far, but another trial will separate it from the actual rule.':'That conflicts with at least one result below.');
    });
    on('new',()=>{seen.clear();rule=(rule+1)%4;show('New box.');});
    show('Set the switches, then run a trial.');
  };

  demos['retrofit-board']=el=>{
    const {item,on,draw}=panel(el,'Give a desk lamp a control panel',
      'In this toy model the physical switch always works. Attach a virtual board to expose power and dimming controls. Disconnect it to see what state remains.',
      `<svg class="dp-lamp" viewBox="0 0 180 150" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
       <path d="M60 10H120L144 74H36ZM86 75V127H94V75M57 127H123L131 138H49ZM124 74V102"/>
       <circle cx="124" cy="106" r="4"/><g class="dp-rays" fill="var(--pf-accent)" stroke="var(--pf-accent)">
       <path d="M37 75H143L176 137H4Z" opacity=".14" stroke="none"/><path d="M77 75A13 13 0 0 0 103 75Z"/>
       <path d="M54 87L36 111M72 95L65 114M111 95L118 114M133 87L151 111"/></g></svg>`
      +group(button('physical','Pull the cord')+check('board','Board attached',true))
      +group(button('on','Power on')+button('off','Power off')+button('low','Dim to 25%')+button('high','Full brightness')));
    let lit=true,level=100;
    function render(msg){
      const active=item('board').checked;
      el.querySelector('.dp-rays').style.opacity=lit?level/100:0;
      draw(msg,[['Lamp',lit?'On at '+level+'%':'Off · remembers '+level+'%'],['Available controls',active?'Cord, power and brightness':'Cord only']]);
    }
    item('board').onchange=()=>render(item('board').checked?'Board attached. Current settings are available.':'Board removed. The lamp keeps its last setting.');
    on('physical',()=>{lit=!lit;render('The cord switched the lamp '+(lit?'on.':'off.'));});
    for(const action of ['on','off','low','high'])on(action,()=>{
      if(!item('board').checked)return render('The lamp cannot receive this command. Attach the board first.');
      if(action==='on'||action==='off')lit=action==='on';
      else level=action==='low'?25:100;
      render(!lit&&['low','high'].includes(action)?'Brightness saved for the next time the lamp is on.':'The board applied the command.');
    });
    render('Try dimming the lamp, then pull the cord twice.');
  };

  demos['alexa-brain']=el=>{
    const commands=['lights on','lights off','fan on','fan off','open shades','close shades','good night','status'];
    const {item,on,draw}=panel(el,'Talk to a room in eight phrases',
      'Type one of the phrases below. A small local rule table updates a fictional room. No microphone, voice service or household devices are involved.',
      group('<label>Command <input type="text" data-k="command" autocomplete="off" spellcheck="false" maxlength="48" value="good night"></label>'+button('run','Run command'))
      +'<p>'+commands.join(' · ')+'</p>');
    const states=['On','Off','Open'];
    function run(){
      const phrase=item('command').value.trim().toLowerCase().replace(/\s+/g,' ').replace(/[.!?]$/,'');
      const n=commands.indexOf(phrase);
      if(n>=0&&n<6)states[Math.floor(n/2)]=['On','Off','On','Off','Open','Closed'][n];
      if(n===6)states.splice(0,3,'Off','On','Closed');
      const message=n===6?'Three changes in one scene. The lights go off, the fan starts and the shades close.':
        n===7?'Here’s the current room.':n<0?'I don’t know that phrase. Nothing changed.':'Applied “'+commands[n]+'” in the simulated room.';
      draw(message,['Lights','Fan','Shades'].map((k,i)=>[k,states[i]]));
    }
    item('command').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();run();}};
    on('run',run);
    draw('Try “good night” first.',[['Lights','On'],['Fan','Off'],['Shades','Open']]);
  };

  demos['agent-accessible-software']=el=>{
    const ops=['Play','Pause','Next track','Previous track','Shuffle'];
    const {item,on,draw}=panel(el,'Two players, one set of actions',
      'Try the same request in two fictional music players. Each advertises the actions it accepts. This example changes simulated playback state and makes no sound.',
      group(pick('player','Player',['Pocket','Studio'])+pick('op','Action',ops)+button('run','Request action')));
    const tracks=['Sunrise','Blue hour','Night bus'];
    const players=[{track:0,playing:false,aliases:['start','stop','skip']},{track:1,playing:false,aliases:['resume','pause','forward','back']}];
    function render(apply){
      const p=players[item('player').selectedIndex], n=item('op').selectedIndex, op=p.aliases[n];
      if(apply&&op){
        if(n<2)p.playing=n===0;
        else p.track=(p.track+(n===2?1:-1)+tracks.length)%tracks.length;
      }
      draw(!apply?'Select an action, then try switching players.':op?ops[n]+' maps to “'+op+'” in this player.':'Unsupported action. The player kept its current state.',
        [['Advertised actions',ops.slice(0,p.aliases.length).join(' · ')],['Translation',op?ops[n]+' → '+op:'No mapping'],['Now selected',tracks[p.track]+' · '+(p.playing?'playing':'paused')]]);
    }
    el.addEventListener('input',()=>render(false));on('run',()=>render(true));render(false);
  };

  demos['ai-first-pc']=el=>{
    const names=['A · Voice','B · Search','C · Indexing'];
    const {on,draw}=panel(el,'Who gets the next eight slots?',
      'Each slot processes one unit of work per step. Assign more slots to one task and see what the others give up. The units are fictional and all three jobs can run in parallel.',
      group(['Voice','Search','Indexing'].map((name,i)=>button('up'+i,'+ '+name)+button('down'+i,'− '+name)).join(''))
      +'<div class="dp-slots" aria-hidden="true"></div>'+group(button('tick','Run one step')+button('reset','Reset jobs')));
    let slots,work,t;
    function display(note){
      const free=8-slots.reduce((a,b)=>a+b,0);
      const owners=slots.flatMap((n,i)=>Array(n).fill(i+1)).concat(Array(free).fill(0));
      el.querySelector('.dp-slots').innerHTML=owners.map(n=>`<i data-owner="${n}">${'·ABC'[n]}</i>`).join('');
      draw('Step '+t+' · '+free+' free. '+note,names.map((s,i)=>[s,slots[i]+(slots[i]===1?' slot':' slots')+' · '+(work[i]?work[i]+' units left':'finished')]));
    }
    const reset=()=>{slots=[2,2,4];work=[4,10,18];t=0;display('Release a slot with − before reallocating it.');};
    for(let i=0;i<3;i++)for(const increase of [true,false])on((increase?'up':'down')+i,()=>{
      if(!work[i])return display('This job is finished.');
      if(increase&&slots.reduce((a,b)=>a+b,0)===8)return display('Release a slot first.');
      if(!increase&&!slots[i])return display('No slots assigned to this job.');
      slots[i]+=increase?1:-1;display('Allocation updated.');
    });
    on('tick',()=>{
      if(!slots.some(Boolean))return display(work.some(Boolean)?'Assign a slot to make progress.':'All jobs finished. Reset to try a different allocation.');
      t++;
      work=work.map((n,i)=>Math.max(0,n-slots[i]));
      slots=slots.map((n,i)=>work[i]?n:0);
      display(work.some(Boolean)?'Finished jobs release their slots.':'All jobs finished.');
    });
    on('reset',reset);reset();
  };

  demos['agent-desktop']=el=>{
    const names=['Notes','Calendar','Set list'];
    const {item,on,draw}=panel(el,'Can an agent finish the rehearsal plan?',
      'Switch between three imaginary windows. In each one, decide whether an assistant may edit that window. The task is to prepare a rehearsal without touching anything else.',
      group(names.map((n,i)=>button('win'+i,n)).join(''))
      +group(check('permission','Allow edits in this window')+button('act','Do this task')+button('reset','Reset desktop')));
    const done=['Rehearsal moved to Friday at six.','Friday at six reserved.','Opening song added to the set.'];
    const pending=['Save the revised rehearsal note.','Use the revised note to reserve a time.','Put “Blue hour” first.'];
    let active,allowed,complete;
    function display(note){
      names.forEach((_,i)=>item('win'+i).setAttribute('aria-pressed',String(active===i)));
      item('permission').checked=allowed[active];
      draw(note,names.map((n,i)=>[(active===i?'Current · ':'')+n,(complete[i]?done[i]:pending[i])+'\n'+(allowed[i]?'Editable':'Read only')]));
    }
    function reset(){active=0;allowed=[true,false,false];complete=[false,false,false];display('Start in Notes. Calendar needs the revised note first.');}
    names.forEach((n,i)=>on('win'+i,()=>{active=i;display(n+' is in front.');}));
    item('permission').onchange=()=>{allowed[active]=item('permission').checked;display('Permissions changed for '+names[active]+' only.');};
    on('act',()=>{
      if(complete[active])return display('This step is already complete.');
      if(!allowed[active])return display('This window is read only. Its contents stayed the same.');
      if(active===1&&!complete[0])return display('Save the revised rehearsal note before reserving the time.');
      complete[active]=true;display(complete.every(Boolean)?'The rehearsal is ready.':done[active]);
    });
    on('reset',reset);reset();
  };

  demos['always-on-memory']=el=>{
    const windows=[1,7,30];
    const {item,on,draw}=panel(el,'What survives the week?',
      'Set a retention period for three fictional notes. Older entries expire immediately, and a longer setting cannot bring them back. This sketch never records audio or saves data outside this page.',
      group(pick('retention','Keep for',windows.map(n=>n===1?'1 day':n+' days'))+button('day','Advance a day')+button('reset','Reset example'))
      +group(pick('target','Choose a note',['Keys','Lunch','Rehearsal'])+button('forget','Forget note')));
    const labels=['Keys','Lunch','Rehearsal'],notes=['Spare keys in the blue bowl.','Lunch with Sam at noon.','Bring the bass drum.'];
    let age;
    function refresh(action){
      const days=windows[item('retention').selectedIndex];
      let expired=0;
      age=age.map(n=>{if(n!==null&&n>=days){expired++;return null;}return n;});
      const kept=age.filter(n=>n!==null).length;
      draw(action+' '+kept+' of 3 kept.'+(expired?' '+expired+' expired.':''),labels.map((name,i)=>[name,
        age[i]===null?'Forgotten':notes[i]+' · '+(age[i]===0?'today':age[i]+(age[i]===1?' day ago':' days ago'))]));
    }
    function reset(){age=[0,3,6];item('retention').selectedIndex=1;item('target').selectedIndex=0;refresh('Start with a week of memory.');}
    item('retention').onchange=()=>refresh('Retention updated.');
    on('day',()=>{age=age.map(n=>n===null?null:n+1);refresh('One day later.');});
    on('forget',()=>{const i=item('target').selectedIndex,had=age[i]!==null;age[i]=null;refresh(labels[i]+(had?' removed.':' was already forgotten.'));});
    on('reset',reset);reset();
  };
})();

;
// Five small mathematical examples. All plots come from the controls below.
(() => {
  'use strict';
  const demos = window.classicDemos ||= {};
  const style = document.createElement('style');
  style.textContent = `
    .scx {margin:2rem 0;padding-top:1.8rem;border-top:1px solid var(--rule);container-type:inline-size}
    .scx h2 {font:700 1.5rem/1.16 var(--mh-display);margin:0 0 .65rem}
    .scx p {max-width:72ch;margin:0 0 1rem;line-height:1.5}
    .scx p:last-child {margin:1rem 0 0;color:var(--muted);font-size:.94rem}
    .scx .scx-box {display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:1px;border:1px solid var(--rule);background:var(--rule)}
    .scx .scx-box>div {background:var(--bg);min-width:0;padding:clamp(.8rem,2cqi,1.6rem);display:grid;align-content:center;gap:.8rem}
    .scx svg {width:100%;height:auto;display:block;max-width:36rem;margin:auto;overflow:visible}
    .scx svg text {font:500 16px var(--mh-text);fill:currentColor}
    .scx .scx-buttons {display:flex;gap:.45rem;flex-wrap:wrap}
    .scx [role=status] {line-height:1.48;font-variant-numeric:tabular-nums}
    .scx strong {display:block;color:var(--pf-accent);font:700 clamp(1.3rem,3cqi,1.75rem)/1.16 var(--mh-display);margin-bottom:.45rem}
    .scx label {display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;font-size:.95rem;column-gap:.75rem}
    .scx label span {font-variant-numeric:tabular-nums;color:var(--pf-accent)}
    .scx input {accent-color:var(--pf-accent);cursor:pointer;margin:0;width:100%;min-width:0;grid-column:1/-1;min-height:2.75rem}
    .scx button {min-height:2.75rem;padding:.64rem .8rem;border:1px solid var(--rule);background:var(--bg);color:var(--fg);font:500 .94rem/1.3 var(--mh-text);cursor:pointer}
    .scx button:is(:hover,:focus-visible) {color:var(--pf-accent);border-color:var(--pf-accent)}
    .scx button[aria-disabled=true] {color:var(--muted);cursor:default}
    .scx :is(button,input):focus-visible {outline:2px solid var(--pf-accent);outline-offset:3px}
    @container (max-width:720px){.scx .scx-box {grid-template-columns:minmax(0,1fr)}}
    @media (prefers-reduced-motion:no-preference){
      body:not(.motion-off) .scx .scx-reveal {animation:scx-reveal .52s ease-out both}
      body:not(.motion-off) .scx .scx-path {animation:scx-path 1.1s ease-out both}
    }
    @keyframes scx-reveal {from{opacity:.18}to{opacity:1}}
    @keyframes scx-path {from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
  `;
  document.head.append(style);
  const blue='var(--pf-accent)', fg='currentColor', bg='var(--bg)';
  const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const path=(d,color=fg,width=2,attrs='')=>`<path d="${d}" stroke="${color}" fill="none" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`;
  const circle=(x,y,r,color=fg,fill=bg,attrs='')=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${color}" stroke-width="2.5" fill="${fill}" ${attrs}/>`;
  const label=(x,y,s,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;
  const faint='opacity=".23"', dashed='stroke-dasharray="4 6"';
  const reveal='class="scx-path" pathLength="1" stroke-dasharray="1"';
  const range=(name,min,max,step,val)=>`<label>${name}<span aria-hidden="true"></span><input type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
  function experiment(el,title,intro,note,sliders,buttons){
    el.classList.add('scx');
    el.innerHTML=`<h2>${title}</h2><p>${intro}</p>
      <div class="scx-box"><div><svg viewBox="0 0 420 280" role="img"></svg></div>
      <div><div role="status" aria-atomic="true"></div>${sliders}
      <div class="scx-buttons">${buttons.map(text=>`<button type="button">${text}</button>`).join('')}</div></div></div>
      <p>${note}</p>`;
    const plot=el.querySelector('svg'), status=el.querySelector('[role=status]');
    const inputs=el.querySelectorAll('input'), actions=el.querySelectorAll('button');
    function value(i,text){
      inputs[i].setAttribute('aria-valuetext',text);
      inputs[i].previousElementSibling.textContent=text;
    }
    function show(art,description,headline,explanation){
      plot.setAttribute('aria-label',description);
      plot.innerHTML=art;
      status.innerHTML=`<strong>${headline}</strong>${explanation}`;
    }
    return {inputs,actions,value,show};
  }

  demos['learning-rules']=el=>{
    const {actions:[step,fit,reset],show}=experiment(el,'Can one line separate the two groups?',
      'Circles belong in the blue region and crosses outside it. Dotted rings mark mistakes. Change the boundary one correction at a time.',
      'This is a perceptron with a learning rate of one on 14 invented points. For each mistake it adds the point’s coordinates times its class (+1 or −1) to the weights, and the class to the bias. Ties go to circles. These points are linearly separable.',
      '',['Correct one mistake','Fit all points','Reset']);
    const data=[[-4,1,-1],[1,3,1],[-3,2,-1],[2,-2,1],[-2,-1,-1],[1,-3,1],[-1,-3,-1],
      [-2,3,-1],[-1,2,-1],[1,1,1],[3,-3,1],[4,2,1],[-1,0,-1],[3,0,1]];
    let a,b,bias,next,count;
    const score=([x,y])=>a*x+b*y+bias;
    const wrong=p=>(score(p)>=0?1:-1)!==p[2];
    function correct(){
      for(let i=0;i<data.length;i++){
        const pt=data[next];
        next=(next+1)%data.length;
        if(!wrong(pt)) continue;
        const [x,y,c]=pt;
        a+=x*c; b+=y*c; bias+=c; count++;
        return true;
      }
      return false;
    }
    function draw(){
      const box=[[-5,-4],[5,-4],[5,4],[-5,4]], region=[], boundary=[];
      const pixel=([x,y])=>[210+38*x,140-32*y];
      box.forEach((p,i)=>{
        const q=box[(i+1)%4], s=score(p), t=score(q);
        if(s>=0) region.push(pixel(p));
        if((s>=0)!==(t>=0)){
          const cut=pixel(p.map((v,k)=>v+s/(s-t)*(q[k]-v)));
          region.push(cut);boundary.push(cut);
        }
      });
      const mistakes=data.filter(wrong).length;
      const art=`<polygon points="${region.join(' ')}" fill="${blue}" opacity=".19"/>`
        +path(rep(11,i=>`M${20+38*i} 12v256`)+rep(9,i=>`M20 ${12+32*i}h380`),fg,1,faint)
        +path('M'+boundary.join('L'),blue,3,reveal)
        +data.map(p=>{
          const [x,y]=pixel(p);
          return (p[2]===1?circle(x,y,7):path(`M${x-6} ${y-6}l12 12m-12 0l12 -12`,fg,3))
            +(wrong(p)?circle(x,y,14,fg,'none','stroke-dasharray="1 4" stroke-linecap="round"'):'');
        }).join('');
      const mistakesText=mistakes?`${mistakes} still misclassified. A correction can fix one point and move others to the wrong side.`:'The line separates the two groups. Other lines could work too.';
      show(art,`Blue region where ${a} x plus ${b} y plus ${bias} is at least zero. ${mistakes} points misclassified.`,
        `${data.length-mistakes} / ${data.length} correct`,`${count} correction${count===1?'':'s'}. ${mistakesText}`);
      for(const action of [step,fit]) action.setAttribute('aria-disabled',String(!mistakes));
    }
    step.onclick=()=>{if(correct())draw();};
    fit.onclick=()=>{if(!data.some(wrong))return;for(let i=0;i<100 && correct();i++){}draw();};
    reset.onclick=()=>{a=-2;b=3;bias=1;next=count=0;draw();};
    reset.onclick();
  };

  demos.algorithms=el=>{
    const {inputs:[dial],actions:[find,renew],show,value}=experiment(el,'Will the water get through?',
      'Open more squares and watch water spread from the top. White squares are open but dry. Blue squares have a path to the top. Diagonals don’t count.',
      'Each square gets its own random opening threshold. The slider changes the opening probability while keeping this grid’s thresholds fixed. The first crossing belongs to this sample. Try another grid and it may change.',
      range('Chance of opening',0,100,1,55),['Find first crossing','New grid']);
    const w=23,h=15,n=w*h;
    let thresholds;
    function flood(percent){
      const open=thresholds.map(t=>t<percent/100);
      const prev=Array(n).fill(-1),q=[];
      for(let i=0;i<w;i++) if(open[i]){prev[i]=i;q.push(i);}
      for(let at=0;at<q.length;at++){
        const i=q[at], col=i%w;
        for(const j of [i+w,i-w,col>0?i-1:-1,col<w-1?i+1:-1]){
          if(open[j]&&prev[j]===-1){prev[j]=i;q.push(j);}
        }
      }
      const route=[];
      let end=q.find(i=>i>=n-w);
      while(end!==undefined){route.push(end);if(end===prev[end])break;end=prev[end];}
      return {open,prev,route,depth:q.length?Math.floor(Math.max(...q)/w)+1:0};
    }
    function draw(){
      const {open,prev,route,depth}=flood(+dial.value);
      const point=i=>[23+17*(i%w),21+17*Math.floor(i/w)];
      const plot=rep(n,i=>{
        const [x,y]=point(i);
        return `<rect x="${x-7}" y="${y-7}" width="14" height="14" fill="${prev[i]>=0?blue:fg}" opacity="${open[i]?1:.12}"/>`;
      });
      const trace=route.length?path('M'+route.reverse().map(point).join('L'),bg,4,reveal):'';
      value(0,dial.value+'%');
      show(plot+trace,`Open-cell grid. Water reaches row ${depth} of ${h}.`,route.length?'It crosses!':`${depth} of ${h} rows reached`,
        `${open.filter(Boolean).length} of ${n} squares are open. `+(route.length?`The dark line follows a shortest crossing through ${route.length} squares.`:'The water hasn’t reached the bottom yet.'));
    }
    dial.oninput=draw;
    find.onclick=()=>{
      let low=0, high=100;
      while(high-low>1){
        const middle=(low+high)>>1;
        if(flood(middle).route.length) high=middle;else low=middle;
      }
      dial.value=high;draw();
    };
    renew.onclick=()=>{thresholds=Array.from({length:n},()=>Math.random());draw();};
    renew.onclick();
  };

  demos.fiber=el=>{
    const {inputs:[horizontal,vertical],actions:[align,drift],show,value}=experiment(el,'How far off can the light be?',
      'The dashed ring marks the fiber mode. Move the blue beam across it, then try the automatic scan. Both offsets are in units of the beam radius.',
      'This idealized model uses equal circular Gaussian modes with flat, parallel wavefronts. For a lateral offset d and a 1/e² intensity radius w, the relative power coupled is exp[−(d/w)²]. The scan tests each axis separately in steps of 0.05 radii. These are simulated values.',
      range('Horizontal',-2,2,.05,.95)+range('Vertical',-2,2,.05,-.65),['Scan both axes','Simulate drift']);
    const power=(x,y)=>Math.exp(-x*x-y*y);
    function draw(){
      const x=+horizontal.value,y=+vertical.value,r=40,cx=210+r*x,cy=140-r*y;
      const efficiency=power(x,y), distance=Math.hypot(x,y);
      const field=path('M40 140H380M210 12V268',fg,1,faint)
        +rep(6,i=>circle(210,140,20*(i+1),fg,'none','opacity=".11"'))
        +rep(15,i=>`<circle cx="${cx}" cy="${cy}" r="${r*(i+1)/10}" fill="${blue}" opacity="${(Math.exp(-2*(i/10)**2)-Math.exp(-2*((i+1)/10)**2)).toFixed(4)}"/>`)
        +circle(cx,cy,r,blue,'none')+circle(cx,cy,3,blue,blue)
        +circle(210,140,r,fg,'none',dashed)
        +path('M202 140h16M210 132v16',fg,2.5);
      value(0,x.toFixed(2)+' w');value(1,y.toFixed(2)+' w');
      const result=(efficiency*100).toFixed(2)+'% coupling';
      show(field,`Beam offset by ${distance.toFixed(2)} radii. ${result}.`,result,
        distance?`Offset of ${distance.toFixed(2)} radii. At one radius, only about 37% of the aligned power makes it into the fiber.`:'The beam and fiber mode coincide. The model reaches its maximum here.');
    }
    function best(test){
      let peak=-1,x=0;
      for(let i=-40;i<=40;i++){
        const p=test(i/20);
        if(p>peak){peak=p;x=i/20;}
      }
      return x;
    }
    horizontal.oninput=vertical.oninput=draw;
    align.onclick=()=>{
      horizontal.value=best(x=>power(x,+vertical.value));
      vertical.value=best(y=>power(+horizontal.value,y));
      draw();
    };
    let trial=0;
    drift.onclick=()=>{
      const [x,y]=[[-.65,.45],[.45,.8],[-1.15,-.35],[.95,-.65]][trial++%4];
      horizontal.value=x;vertical.value=y;draw();
    };
    draw();
  };

  demos.netsquid=el=>{
    const {inputs:[chance,clock],actions:[again],show,value}=experiment(el,'How long until the next success?',
      'Each bar shows the wait for one success. The dashed line is the expected wait. Turn down the success probability and see why a handful of short runs can be misleading.',
      'This simplified example uses one link, independent attempts, a fixed time per attempt and a constant success probability. Waiting times follow a geometric distribution and include the successful attempt. The full NetSquid project modeled three nodes and additional sources of loss.',
      range('Success per attempt',1,100,1,20)+range('Time per attempt',1,20,1,2),['Sample 20 more waits']);
    let draws;
    function draw(){
      const p=+chance.value/100,dt=+clock.value,expected=dt/p;
      const waits=draws.map(u=>dt*(p===1?1:1+Math.floor(Math.log1p(-u)/Math.log1p(-p))));
      const average=waits.reduce((a,b)=>a+b,0)/waits.length;
      const max=Math.ceil(1.13*Math.max(expected,...waits));
      const y=t=>250-213*t/max;
      const plot=path('M55 36V250H405',fg,1.5)
        +rep(waits.length,i=>`<rect x="${62+17*i}" y="${y(waits[i])}" width="10" height="${250-y(waits[i])}" fill="${blue}" opacity=".74"/>`)
        +path(`M55 ${y(expected)}H405`,fg,2.5,dashed)
        +label(55,22,max+' ms','start')+label(45,255,'0','end')+label(67,273,'1')+label(390,273,'20');
      value(0,chance.value+'%');value(1,dt+' ms');
      show(plot,`Twenty waits from ${Math.min(...waits)} to ${Math.max(...waits)} milliseconds. The dashed line marks ${expected.toFixed(1)} milliseconds.`,
        `${expected.toFixed(1)} ms expected`,
        `The 20 waits average ${average.toFixed(1)} ms. The longest is ${Math.max(...waits)} ms. Over many trials the mean approaches the time per attempt divided by its success probability.`);
    }
    again.onclick=()=>{draws=Array.from({length:20},()=>Math.random());draw();};
    chance.oninput=clock.oninput=draw;again.onclick();
  };

  demos['frequency-sweep']=el=>{
    const {inputs:[freq,damping],actions:[peak],show,value}=experiment(el,'Sweep through a resonance',
      'Imagine driving a damped spring at a range of frequencies. Move the marker, then add damping. Can you make the peak disappear?',
      'A generic illustration of a frequency sweep. This project is still an idea. The curve shows steady-state displacement relative to the static displacement under the same force. The horizontal axis is the drive frequency divided by the undamped natural frequency.',
      range('Frequency ratio',0,2,.01,.8)+range('Damping ratio',.05,.95,.05,.15),['Find maximum']);
    const peakAt=z=>Math.sqrt(Math.max(0,1-2*z*z));
    function draw(){
      const r=+freq.value,z=+damping.value;
      const gain=v=>1/Math.hypot(1-v*v,2*z*v);
      const best=peakAt(z), ceiling=Math.ceil(1.1*gain(best));
      const x=v=>50+176*v, y=v=>245-215*gain(v)/ceiling;
      const curve=rep(401,i=>`${i?'L':'M'}${x(i/200).toFixed(2)} ${y(i/200).toFixed(2)}`);
      const chart=path('M50 30V245H402',fg,1.5)
        +path('M226 30V245M50 30H402M50 137.5H402',fg,1.5,faint)
        +label(50,20,'Gain','start')+label(40,36,ceiling,'end')+label(40,248,'0','end')
        +rep(5,i=>label(x(i/2),270,i/2))
        +path(curve,blue,3)
        +path(`M${x(r)} 245V${y(r)}H50`,fg,1.6,dashed)
        +circle(x(r),y(r),6,fg,bg);
      value(0,r.toFixed(2));value(1,z.toFixed(2));
      show(chart,`Amplitude gain ${gain(r).toFixed(2)} at frequency ratio ${r.toFixed(2)}.`,
        `${gain(r).toFixed(2)}× static displacement`,
        best>0?`The maximum occurs at a frequency ratio of about ${best.toFixed(2)}. For this oscillator, damping shifts the peak below 1.`:'There’s no peak at a positive frequency. The largest response occurs with a constant force.');
    }
    freq.oninput=damping.oninput=draw;
    peak.onclick=()=>{freq.value=peakAt(+damping.value).toFixed(2);draw();};
    draw();
  };
})();


;
// Small, self-contained models. Uses the .scx layout from physics-lab.js.
(() => {
  'use strict';
  const demos=window.classicDemos ||= {};
  const blue='var(--pf-accent)',white='currentColor',black='var(--bg)';
  const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const sum=a=>a.reduce((s,x)=>s+x,0);
  const avg=a=>sum(a)/a.length;
  const fmt=(v,digits=1)=>Number(v).toFixed(digits);
  const label=(x,y,text,align='middle')=>`<text x="${x}" y="${y}" text-anchor="${align}">${text}</text>`;
  const rect=(x,y,w,h,fill=blue,opacity=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" opacity="${opacity}"/>`;
  const dot=(x,y,r,color=blue)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const stroke=(d,color=white,width=2,opacity=1)=>`<path d="${d}" stroke="${color}" fill="none" stroke-width="${width}" opacity="${opacity}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const range=(name,min,max,step,val)=>`<label>${name}<span aria-hidden="true"></span><input type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
  function panel(el,title,intro,note,controls,buttons){
    el.classList.add('scx');
    el.innerHTML=`<h2>${title}</h2><p>${intro}</p>
      <div class="scx-box"><div><svg viewBox="0 0 420 280" role="img"></svg></div>
      <div><div role="status" aria-atomic="true"></div>${controls}
      <div class="scx-buttons">${buttons.map(t=>`<button type="button">${t}</button>`).join('')}</div></div></div>
      <p>${note}</p>`;
    const chart=el.querySelector('svg'),status=el.querySelector('[role=status]');
    const sliders=el.querySelectorAll('input'),actions=el.querySelectorAll('button');
    const display=(art,summary,headline,detail,...values)=>{
      chart.innerHTML=art;
      chart.setAttribute('aria-label',summary);
      status.innerHTML=`<strong>${headline}</strong>${detail}`;
      values.forEach((t,i)=>{
        sliders[i].setAttribute('aria-valuetext',t);
        sliders[i].previousElementSibling.textContent=t;
      });
    };
    return {sliders,actions,display};
  }

  demos['ai-physicist']=el=>{
    const {sliders:[dial],actions:[tryIt,suggest,reveal,reset],display}=panel(el,
      'Where would you look next?',
      'Two measurements are in. You have five more tries to find the highest response. Pick a setting yourself or ask for a suggestion. Reveal the curve to check your search.',
      'This toy search has 25 settings and a fixed, invented response. The suggestion alternates between checking near the best observation and exploring a gap. A narrow peak can hide between samples.',
      range('Setting',0,24,1,6),['Measure','Suggest a setting','Reveal curve','Reset']);
    const signal=i=>6+63*Math.exp(-(((i-7)/3.8)**2))+87*Math.exp(-(((i-17)/1.55)**2));
    const x=i=>33+15.2*i,y=i=>238-2.09*signal(i);
    let seen,finished;
    const best=()=>seen.reduce((a,b)=>signal(a)>signal(b)?a:b);
    const hint=()=>{
      const candidates=Array.from({length:25},(_,i)=>i).filter(i=>!seen.includes(i));
      const rank=i=>seen.length%2===0?-Math.abs(i-best()):Math.min(...seen.map(j=>Math.abs(i-j)));
      return candidates.reduce((a,b)=>rank(a)>=rank(b)?a:b);
    };
    function draw(){
      const i=+dial.value,top=best(),left=7-seen.length,locked=finished||!left;
      const plot=label(32,20,'Response','start')
        +stroke('M33 29V238H398M33 133H398M33 29H398',white,1,.38)
        +rep(7,j=>label(x(4*j),264,4*j))
        +(locked?stroke('M'+rep(25,j=>`${j?'L':''}${x(j)} ${y(j)}`),white,2,.7):'')
        +stroke(`M${x(i)} 29V238`,blue,2,.8)
        +seen.map(j=>dot(x(j),y(j),6)+dot(x(j),y(j),2,black)).join('')
        +(locked?dot(x(17),y(17),8,white)+dot(x(17),y(17),5,black):'');
      tryIt.setAttribute('aria-disabled',String(locked||seen.includes(i)));
      suggest.setAttribute('aria-disabled',String(locked));
      reveal.setAttribute('aria-disabled',String(locked));
      const detail=locked?(top===17?'You found the peak. ':'The peak was at 17. ')+'Reset to try again.'
        :`${left} more measurement${left===1?'':'s'}. `+(seen.includes(i)?`Already checked setting ${i}. Choose another.`:`Ready to test setting ${i}.`);
      display(plot,`Sampled settings ${seen.join(', ')}. Best sampled point is ${top}.`,
        `Best so far is ${fmt(signal(top))} at ${top}`,detail,i);
    }
    dial.oninput=draw;
    suggest.onclick=()=>{if(!finished&&seen.length<7){dial.value=hint();draw();}};
    tryIt.onclick=()=>{if(!finished&&seen.length<7&&!seen.includes(+dial.value)){seen.push(+dial.value);draw();}};
    reveal.onclick=()=>{finished=true;draw();};
    reset.onclick=()=>{seen=[3,21];finished=false;dial.value=6;draw();};reset.onclick();
  };

  demos['mech-interp']=el=>{
    const {sliders:[dial],actions,display}=panel(el,
      'What does each neuron contribute?',
      'Two hidden neurons together compute the absolute value of a number. Mute one and try both signs of the input. A neuron can look dispensable if you test only one side.',
      'Each neuron keeps positive values and sends zero for everything else. A receives the input x and B receives −x. The output adds their responses. Muting sets that neuron’s contribution to zero.',
      range('Input',-5,5,.5,3),['Mute A','Mute B']);
    const muted=[false,false];
    const node=(cx,cy,name,value,active)=>label(cx,cy-43,name)
      +dot(cx,cy,33,active?blue:white)+dot(cx,cy,30,black)+label(cx,cy+6,fmt(value));
    function draw(){
      const x=+dial.value;
      const a=muted[0]?0:Math.max(0,x),b=muted[1]?0:Math.max(0,-x);
      const art=stroke('M46 140L210 75L374 140',a?blue:white,a?4:2,a?1:.4)
        +stroke('M46 140L210 210L374 140',b?blue:white,b?4:2,b?1:.4)
        +node(46,140,'Input',x,true)+node(374,140,'Sum',a+b,true)
        +node(210,75,muted[0]?'A muted':'A',a,a>0)+node(210,210,muted[1]?'B muted':'B',b,b>0)
        +label(113,96,'+1')+label(113,198,'−1');
      actions.forEach((button,i)=>{
        button.textContent=(muted[i]?'Restore ':'Mute ')+(i?'B':'A');
      });
      display(art,`At input ${x}, A contributes ${a} and B contributes ${b}.`,
        `Output of ${fmt(a+b)}`,`The intact network gives ${fmt(Math.abs(x))}. `
          +(a+b===Math.abs(x)?'The output matches for this input.':'The active contribution is missing.'),fmt(x));
    }
    actions.forEach((btn,i)=>btn.onclick=()=>{muted[i]=!muted[i];draw();});
    dial.oninput=draw;draw();
  };

  demos['hybrid-computing']=el=>{
    const {sliders:[budget,penalty],actions:[route,cpu],display}=panel(el,
      'When is switching processors worth it?',
      'Route three jobs in sequence under a credit limit. Increase the time needed to move a job between processors. Compare the fastest affordable route with using the CPU throughout.',
      'All times and costs here are fictional. The model checks all 27 routes, adds the transfer delay whenever the processor changes and breaks ties by lower cost. The numbers describe a scheduling exercise and make no hardware performance claims.',
      range('Credit limit',3,12,1,8)+range('Delay per switch',0,8,1,1),['Best route','CPU only']);
    const names=['CPU','Spiking','Quantum'], tasks=['Prepare','Classify','Search'];
    const times=[[3,7,11],[10,3,9],[14,12,4]],costs=[1,3,4];
    let baseline=false;
    function draw(){
      const choices=[];
      for(let i=0;i<27;i++){
        const plan=[Math.floor(i/9),Math.floor(i/3)%3,i%3];
        const cost=sum(plan.map(j=>costs[j]));
        if(cost>+budget.value)continue;
        const switches=Number(plan[0]!==plan[1])+Number(plan[1]!==plan[2]);
        const total=sum(plan.map((j,k)=>times[k][j]))+switches*(+penalty.value);
        choices.push({plan,cost,switches,total});
      }
      const best=choices.slice().sort((a,b)=>a.total-b.total||a.cost-b.cost)[0];
      const {plan,cost,switches,total}=baseline?choices[0]:best;
      const row=(y,a,b,c,d)=>label(8,y,a,'start')+label(158,y,b)+label(284,y,c)+label(378,y,d);
      const plot=row(30,'Job','Processor','Cost','Time')
        +rep(3,k=>row(80+k*62,tasks[k],names[plan[k]],costs[plan[k]],times[k][plan[k]])
          +rect(8,92+k*62,27*times[k][plan[k]],5,blue,.9))
        +stroke('M8 47H410M8 230H410',white,1,.45)+label(8,260,`Transfer time added  +${switches*(+penalty.value)}`,'start');
      display(plot,plan.map((j,k)=>`${tasks[k]} on ${names[j]}`).join(', '),
        `${total} time units`,`${cost} credits spent across ${switches} switch${switches===1?'':'es'}. `+
        (baseline?`The best affordable route takes ${best.total} units.`:`Using the CPU throughout takes ${choices[0].total} units.`),budget.value,penalty.value);
    }
    route.onclick=()=>{baseline=false;draw();};
    cpu.onclick=()=>{baseline=true;draw();};
    budget.oninput=penalty.oninput=route.onclick;draw();
  };

  demos['quantum-agent-collective']=el=>{
    const {sliders:[size],actions,display}=panel(el,
      'Three agents, one simulator',
      'Three agents submit jobs at once. Only one can run at a time. Give A a longer job, then change the queue policy. Who gets started first and who waits to finish?',
      'This toy queue uses invented time slots. A, B and C need the indicated numbers of slots and can pause and resume for free. Only the rotating queue pauses jobs, giving each agent up to two slots per turn.',
      range('Slots needed by A',1,12,1,10),['Submission order','Shortest first','Rotate every two']);
    let policy=0;
    function draw(){
      const lengths=[+size.value,2,5],left=[...lengths],order=[0,1,2],timeline=[];
      if(policy===1)order.sort((a,b)=>left[a]-left[b]);
      while(order.length){
        const j=order.shift(),used=Math.min(left[j],policy===2?2:Infinity);
        timeline.push(...Array(used).fill(j));left[j]-=used;
        if(left[j]>0)order.push(j);
      }
      const end=lengths.map((_,i)=>timeline.lastIndexOf(i)+1),first=lengths.map((_,i)=>timeline.indexOf(i));
      const cols=timeline.length,w=315/cols;
      const plot=label(62,26,'Shared time slots','start')+label(413,26,'End','end')
        +rep(3,i=>label(10,75+i*65,'ABC'[i]+' · '+lengths[i],'start')+label(412,75+i*65,end[i],'end')
          +rep(cols,j=>rect(60+j*w,49+i*65,w-2,40,timeline[j]===i?blue:white,timeline[j]===i?1:.11)))
        +label(60,253,'0','start')+label(375,253,cols,'end')+stroke('M60 231H375',white,1,.4);
      actions.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===policy)));
      display(plot,end.map((e,i)=>`${'ABC'[i]} starts at ${first[i]} and finishes at ${e}.`).join(' '),
        `Mean finish time of ${fmt(avg(end))} slots`,`${actions[policy].textContent}. Longest wait to start is ${Math.max(...first)} slots. All three finish by slot ${cols}.`,lengths[0]);
    }
    actions.forEach((b,i)=>b.onclick=()=>{policy=i;draw();});size.oninput=draw;draw();
  };


  demos['multimodal-neural-sensing']=el=>{
    const {sliders:[correlation,mix],actions:[blend,redraw],display}=panel(el,
      'Does a second signal help?',
      'Two synthetic channels carry the same sine wave. Mix them and compare the blue traces with the white reference. Make the noise identical in both channels to see when averaging stops helping.',
      'This is a mathematical example with invented signals. Each channel has zero-mean Gaussian noise with a standard deviation of 0.5. The predicted noise is the standard deviation of their weighted average. A short sample will vary.',
      range('Noise correlation',0,1,.05,.2)+range('Channel A weight',0,100,5,50),['Equal mix','New noise']);
    const gaussian=()=>Math.sqrt(-2*Math.log1p(-Math.random()))*Math.cos(2*Math.PI*Math.random());
    const n=72,wave=Array.from({length:n},(_,i)=>Math.sin(i*4*Math.PI/(n-1)));
    let samples;
    function draw(){
      const rho=+correlation.value,w=+mix.value/100;
      const a=samples.map(([u])=>.5*u);
      const b=samples.map(([u,v])=>.5*(rho*u+Math.sqrt(1-rho*rho)*v));
      const combined=a.map((s,i)=>w*s+(1-w)*b[i]);
      const expected=.5*Math.sqrt(w*w+(1-w)**2+2*w*(1-w)*rho);
      const channels=[a,b,combined];
      const amplitude=Math.max(2.4,...channels.flatMap(arr=>arr.map((v,i)=>Math.abs(wave[i]+v))));
      const trace=(k,noise)=>'M'+rep(n,i=>`${i?'L':''}${fmt(53+355*i/(n-1))} ${fmt(48+92*k-40*(wave[i]+(noise?noise[i]:0))/amplitude)}`);
      const plot=channels.map((s,k)=>label(8,53+92*k,['A','B','Mix'][k],'start')
        +stroke(trace(k),white,1.6,.8)+stroke(trace(k,s),blue,k===2?3:1.9))
        .join('');
      display(plot,`Channel A contributes ${mix.value} percent. The predicted noise standard deviation in the mix is ${fmt(expected,3)}.`,
        `${fmt(expected,3)} predicted noise`,`The mix reduces noise by ${fmt(100*(1-expected/.5))}% relative to either channel alone. Channel B has ${100-mix.value}% of the weight.`,
        fmt(rho,2),mix.value+'%');
    }
    redraw.onclick=()=>{samples=wave.map(()=>[gaussian(),gaussian()]);draw();};
    blend.onclick=()=>{mix.value=50;draw();};
    correlation.oninput=mix.oninput=draw;redraw.onclick();
  };

  demos.biophotons=el=>{
    const {sliders:[background,extra],actions:[redraw,clear],display}=panel(el,
      'How much can a light count fluctuate?',
      'Compare simulated light counts over 24 equal intervals. The white bars show background alone. The blue bars include a second light source. Set its brightness to zero and compare again.',
      'This generic counting example uses two independent sequences of Poisson random numbers. The means can differ by chance, even with the second light switched off. The counts are entirely synthetic.',
      range('Mean background',0,10,.5,4)+range('Mean extra light',0,6,.5,1),['Sample again','Turn off extra light']);
    function poisson(mean){
      if(mean===0)return 0;
      const limit=Math.exp(-mean);
      let product=1,count=0;
      do{count++;product*=Math.random();}while(product>limit);
      return count-1;
    }
    function draw(){
      const base=+background.value,delta=+extra.value;
      const counts=[base,base+delta].map(mu=>Array.from({length:24},()=>poisson(mu)));
      const ceiling=Math.max(1,...counts.flat()),diff=avg(counts[1])-avg(counts[0]);
      const plot=counts.map((values,k)=>{
        const y=119+k*132;
        return label(16,y-92,k?'Combined':'Background','start')+label(400,y-92,`mean ${fmt(avg(values),2)}`,'end')
          +values.map((v,i)=>rect(17+16.15*i,y-81*v/ceiling,11,81*v/ceiling,k?blue:white)).join('')
          +stroke(`M15 ${y}H404`,white,1,.45);
      }).join('');
      const sd=Math.sqrt((2*base+delta)/24);
      display(plot,`Sample mean counts of ${fmt(avg(counts[0]),2)} and ${fmt(avg(counts[1]),2)}.`,
        `Mean difference of ${fmt(diff,2)}`,`The expected difference is ${fmt(delta,2)} counts per interval. Its standard deviation across repeated sets of 24 intervals is ${fmt(sd,2)}.`,
        fmt(base),fmt(delta));
    }
    clear.onclick=()=>{extra.value=0;draw();};
    redraw.onclick=background.oninput=extra.oninput=draw;draw();
  };

  demos['ghz-analyzer']=el=>{
    const {sliders:[phase],actions:[changeBasis,coherence],display}=panel(el,
      'Where does the phase show up?',
      'Change the relative phase of a three-qubit GHZ state. In the X basis, the outcomes split into two groups according to whether they contain an even or odd number of minus signs. Switch to the Z basis and try changing the phase again.',
      'These are exact probabilities for the ideal state (|000⟩ + e<sup>iφ</sup>|111⟩)/√2 or a 50–50 incoherent mixture of |000⟩ and |111⟩. In the X basis the ideal state has even parity with probability (1 + cos φ)/2. This calculation is independent of any particular hardware.',
      range('Relative phase',0,360,5,0),['Show Z basis','Remove coherence']);
    let xBasis=true,pure=true;
    const xLabels=['+++','+−−','−+−','−−+','++−','+−+','−++','−−−'];
    function draw(){
      const angle=+phase.value;
      const even=(1+(pure?Math.cos(angle*Math.PI/180):0))/2;
      const labels=xBasis?xLabels:Array.from({length:8},(_,i)=>i.toString(2).padStart(3,'0'));
      const prob=i=>xBasis?(i<4?even:1-even)/4:((i===0||i===7) ? .5 : 0);
      const pct=p=>fmt(100*p,1)+'%';
      const plot=rep(8,i=>{
        const y=24+i*32+(i>=4?8:0);
        return label(47,y,labels[i],'end')+rect(61,y-14,275,15,white,.1)
          +rect(61,y-14,550*prob(i),15,xBasis&&i>=4?white:blue)+label(410,y,pct(prob(i)),'end');
      });
      changeBasis.textContent=xBasis?'Show Z basis':'Show X basis';
      coherence.textContent=pure?'Remove coherence':'Restore coherence';
      phase.disabled=!pure;
      display(plot,labels.map((s,i)=>s+' '+pct(prob(i))).join(', '),
        xBasis?`${pct(even)} even parity`:'50% each for 000 and 111',
        xBasis?(pure?`Odd parity has probability ${pct(1-even)}. The four outcomes in each group are equally likely.`:'Removing coherence makes all eight X outcomes equally likely. The mixture has no relative phase.')
          :'These two Z outcomes stay equally likely for every phase, even after coherence is removed.',pure?angle+'°':'No phase');
    }
    phase.oninput=draw;
    changeBasis.onclick=()=>{xBasis=!xBasis;draw();};
    coherence.onclick=()=>{pure=!pure;draw();};draw();
  };
})();


;
// Browser instruments. All samples are synthesized locally from equations.
(() => {
  'use strict';
  const demos = window.classicDemos ||= {};
  const rate = 44100, tau = Math.PI * 2;
  const styles = document.createElement('style');
  styles.textContent = `
    .av-sound{container-type:inline-size;margin:2rem 0;padding-top:1.8rem;border-top:1px solid var(--rule);line-height:1.45}
    .av-sound h2{margin:0 0 .55rem;font:700 1.5rem/1.15 var(--mh-display)}
    .av-sound p{margin:0 0 1rem;max-width:70ch;color:var(--muted)}
    .av-sound :is(button,input,select){box-sizing:border-box;min-width:0;max-width:100%;font:500 .92rem/1.2 var(--mh-text);border:1px solid var(--rule);background:var(--bg);color:var(--fg);border-radius:0;padding:.65rem .85rem;min-height:44px;cursor:pointer;touch-action:manipulation}
    .av-sound input[type=text]{cursor:text;width:100%;font-size:1rem}
    .av-sound input[type=file]{width:100%;padding:.55rem;font-size:.9rem}
    .av-sound input[type=range]{accent-color:var(--pf-accent);margin:0;width:100%;padding:0}
    .av-sound :is(button,input,select):focus-visible{outline:2px solid var(--pf-accent);outline-offset:1px;z-index:1}
    .av-sound button:is(:hover,:focus-visible,.av-primary){border-color:var(--pf-accent);color:var(--pf-accent)}
    .av-sound button:active,.av-sound button[aria-pressed=true]{background:var(--pf-accent);color:#000;border-color:var(--pf-accent)}
    .av-sound .av-row{display:flex;flex-wrap:wrap;align-items:center;gap:.65rem;margin:.8rem 0}
    .av-sound .av-row label{display:flex;align-items:center;gap:.55rem;min-width:0}
    .av-sound .av-row .av-slider{display:grid;grid-template-columns:auto 1fr auto;flex:1 1 16rem}
    .av-sound output,.av-sound .av-caption{color:var(--pf-accent);font:500 .85rem/1.5 var(--mono);font-variant-numeric:tabular-nums}
    .av-sound .av-caption{margin:.6rem 0}
    .av-sound [role=status]:not(:empty){margin-top:.85rem}
    .av-sound svg{width:100%;height:clamp(5rem,16cqi,9rem);display:block;color:var(--pf-accent);border:1px solid var(--rule);box-sizing:border-box}
    .av-sound audio{width:100%;display:block;margin:1rem 0;color-scheme:dark}
    .av-sound .av-grid{display:grid;grid-template-columns:5rem repeat(8,minmax(0,1fr));gap:4px;margin-top:.9rem}
    .av-sound .av-keys{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:2px;margin:.75rem 0}
    .av-sound .av-keys button{padding:0;min-height:clamp(72px,15cqi,126px)}
    .av-sound .av-grid button{padding:0;font-size:.83rem}
    .av-sound .av-grid button[data-now]{box-shadow:inset 0 -5px 0 var(--fg)}
    .av-sound .av-grid button[data-now][aria-pressed=true]{box-shadow:inset 0 -5px 0 #164772}
    @container(max-width:28rem){
      .av-sound .av-grid{grid-template-columns:3.4rem repeat(8,minmax(0,1fr));gap:1px}
      .av-sound .av-grid button,.av-sound .av-keys button{font-size:.78rem}
      .av-sound .av-slider{font-size:.88rem}
    }
  `;
  document.head.append(styles);

  const button = (name, title, primary = false) =>
    `<button type="button" class="av-${name}${primary?' av-primary':''}">${title}</button>`;
  const range = (name, title, min, max, val, step=1) =>
    `<label class="av-slider">${title}<input aria-label="${title}" class="av-${name}" type="range" min="${min}" max="${max}" value="${val}" step="${step}"><output></output></label>`;
  const meter = '<svg viewBox="0 0 720 132" preserveAspectRatio="none" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2"></path></svg>';
  const panel = (el,title,help,body) => {
    el.classList.add('av-sound');
    el.innerHTML=`<h2>${title}</h2><p>${help}</p>${body}<div role="status"></div>`;
    return s=>el.querySelector(s);
  };
  function showRange(slider,text) {
    slider.nextElementSibling.textContent=text;
    slider.setAttribute('aria-valuetext',text);
  }
  function draw(svg,data){
    let d='';
    for(let i=0;i<176;i++){
      let peak=.002;
      const end=Math.floor((i+1)*data.length/176);
      for(let j=Math.floor(i*data.length/176);j<end;j++) peak=Math.max(peak,Math.abs(data[j]));
      const h=Math.max(1,Math.min(58,Math.round(peak*145)));
      d+=`M${10+i*4} ${66-h}v${h*2}`;
    }
    svg.querySelector('path').setAttribute('d',d);
  }

  // One context across the instruments. Creation and resume only follow a gesture.
  let context;
  const cleanups=[];
  function stopAll(){
    cleanups.forEach(stop=>stop());
    if(context){context.close().catch(()=>{});context=null;}
  }
  window.addEventListener('hashchange',stopAll);
  window.addEventListener('pagehide',stopAll);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAll();});
  async function start(get,fn){
    const status=get('[role=status]');
    try{
      const ac=context ||= new (window.AudioContext||window.webkitAudioContext)();
      if(ac.state!=='running')await ac.resume();
      if(ac===context&&!document.hidden){status.textContent='';fn(ac);}
    }catch{
      stopAll();
      status.textContent='Audio unavailable. Check the browser’s sound settings.';
    }
  }
  function play(ac,data,when=ac.currentTime){
    const source=ac.createBufferSource();
    source.buffer=ac.createBuffer(1,data.length,rate);
    source.buffer.getChannelData(0).set(data);
    source.connect(ac.destination);
    source.start(when);
    return source;
  }
  function wave(data){
    const buf=new ArrayBuffer(44+data.length*2), view=new DataView(buf);
    const word=(offset,s)=>Array.from(s,(ch,i)=>view.setUint8(offset+i,ch.charCodeAt(0)));
    const int=(i,n)=>view.setUint32(i,n,true), short=(i,n)=>view.setInt16(i,n,true);
    word(0,'RIFF');int(4,buf.byteLength-8);word(8,'WAVEfmt ');int(16,16);short(20,1);short(22,1);
    int(24,rate);int(28,rate*2);short(32,2);short(34,16);word(36,'data');int(40,data.length*2);
    data.forEach((v,i)=>short(44+i*2,Math.round(32767*Math.max(-1,Math.min(1,v)))));
    return new Blob([buf],{type:'audio/wav'});
  }
  function download(data,name){
    const link=document.createElement('a');
    link.download=name+'.wav';link.href=URL.createObjectURL(wave(data));
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }

  const voices={
    bell:[.004,1.9,.66,2.72], pluck:[.006,.85,.55,3], bass:[.009,1.05,.32,2],
    pad:[.25,2.6,.29,1.007], lead:[.035,1.45,.65,2], kick:[.002,.49,.25,2],
    snare:[.001,.28,.73,2], hat:[.001,.145,.72,2]
  };
  function synth(kind,hz,level=1,bright=1,stretch=1,variant=0){
    const [attack,tail,color,ratio]=voices[kind];
    const duration=tail*stretch;
    const data=new Float32Array(Math.round(rate*duration));
    const pitch=hz*(1+.008*variant), upper=Math.min(.92,bright*color);
    const drum=kind==='snare'||kind==='hat',kick=kind==='kick';
    let seed=82011+variant,prev=0;
    for(let i=0;i<data.length;i++){
      const t=i/rate, a=Math.min(1,t/attack), decay=Math.exp(-5*t/duration);
      const phase=tau*pitch*t;
      let sample;
      if(drum){
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        const noise=seed/2147483648-1;
        sample=kind==='hat'?(noise-prev)*.52*upper :
          noise*upper+.45*Math.sin(phase)*decay;
        prev=noise;
      }else if(kick){
        sample=Math.sin(phase+tau*2.8*(1-Math.exp(-48*t)))*(1-upper*.24)+upper*.22*Math.sin(phase*3);
      }else{
        const harmonic=Math.sin(phase*ratio)*upper*(kind==='bell'?Math.sqrt(decay):1);
        sample=(Math.sin(phase)+harmonic+.16*upper*Math.sin(phase*5))/(1+upper);
      }
      data[i]=.36*level*sample*a*decay*Math.min(1,(duration-t)/.018);
    }
    return data;
  }
  const frequencies={kick:54,snare:184,hat:1000,bass:82.41,bell:523.25};
  const noteHz=i=>261.625565*2**([0,2,4,5,7,9,11,12][i]/12);
  function parsePatch(text,keys){
    const words=text.toLowerCase().match(/[a-z]+/g)||[];
    const kind=words.find(w=>Object.hasOwn(voices,w)&&(!keys||!['kick','snare','hat'].includes(w)));
    const pair=(up,down,a,b)=>words.includes(up)?a:words.includes(down)?b:1;
    return {name:kind||'pluck',fallback:!kind, pitch:pair('high','low',2,.5),
      color:pair('bright','dark',1.65,.35), length:pair('long','short',1.55,.44)};
  }

  function instrument(el,keys){
    const notes=['C','D','E','F','G','A','B','C′'];
    const presets=keys?['Dark bass','Bright short pluck','Long pad']:['Bright bell','Short kick','Low long snare'];
    const get=panel(el,keys?'Build a playable patch':'Make a one-shot sample',
      'This browser synth maps keywords to presets. Try bell, pluck, bass, pad or lead'+(keys?'':', plus kick, snare or hat')+
      '. Add bright or dark, high or low, long or short.'+(keys?' The keys play here without Logic Pro.':' Export a mono WAV at 44.1 kHz.'),
      `<label>Describe the sound<input type="text" maxlength="96" value="${presets[0]}"></label>
       <div class="av-row">${presets.map(p=>button('preset',p)).join('')}</div>
       ${meter}<div class="av-caption"></div>
       ${keys?`<div class="av-keys" role="group" aria-label="Keyboard">${notes.map(n=>button('note',n)).join('')}</div>`:''}
       <div class="av-row">${button('play',keys?'Play note':'Play sample',true)}
        ${button('save','Download WAV')}</div>`);
    const input=get('input');
    let current=0,data,patch,playing;
    function render(){
      patch=parsePatch(input.value,keys);
      const name=patch.name;
      const hz=(keys?noteHz(current)*(name==='bass'?.25:1):frequencies[name]||261.63)*patch.pitch;
      data=synth(name,hz,1,patch.color,patch.length);
      draw(get('svg'),data);
      get('.av-caption').textContent=(patch.fallback?'Default preset · ':'')+name+' · '+
        (keys?notes[current]+' · ':'')+(name==='hat'?'noise':Math.round(hz)+' Hz')+' · '+(data.length/rate).toFixed(2)+' s';
    }
    const playNote=()=>start(get,ac=>{
      if(!keys&&playing)playing.stop();
      playing=play(ac,data);
    });
    input.oninput=render;
    input.onkeydown=e=>{if(e.key==='Enter'&&!e.repeat)playNote();};
    el.querySelectorAll('.av-preset').forEach(b=>b.onclick=()=>{input.value=b.textContent;render();});
    el.querySelectorAll('.av-note').forEach((b,i)=>{
      b.onclick=()=>{current=i;render();playNote();};
    });
    get('.av-play').onclick=playNote;
    get('.av-save').onclick=()=>download(data,'ashrit-'+patch.name+(keys?'-'+(current+1):''));
    cleanups.push(()=>{playing=null;});
    render();
  }
  demos['text-to-sample']=el=>instrument(el,false);
  demos.text2voice=el=>instrument(el,true);

  const groove=['10000100','00100010','10111011'];
  function bank(kit,signal){
    const sets=[
      [['kick',53],['snare',190],['hat',1000]],
      [['kick',72],['pluck',272],['snare',380]],
      [['bass',98],['bell',392],['pluck',587]]
    ];
    const voices=sets[kit].map(([name,hz],i)=>[0,1,2].map(v=>
      synth(name,hz,[.92,.57,.42][i],1,.82,v)));
    if(signal!=null){
      voices.push([196,246.94,293.66].map(hz=>
        synth('pad',hz*(signal>.58?2:1),.18+.5*signal,.3+signal,1.05-.55*signal)));
    }
    return voices;
  }
  function mixPattern(pattern,samples,bpm,count=8){
    const step=rate*30/bpm;
    const out=new Float32Array(Math.round(count*step));
    for(let i=0;i<count;i++){
      const offset=Math.round(i*step);
      pattern.forEach((row,k)=>{
        if(!row[i%8])return;
        const data=samples[k][i%3];
        // Wrap tails for a seamless loop when the WAV repeats.
        for(let j=0;j<data.length;j++)out[(offset+j)%out.length]+=data[j];
      });
    }
    return out;
  }

  function beat(el,eeg){
    const labels=['Kick','Snare','Hat'];
    if(eeg)labels.push('Pad');
    const seed=eeg?[...groove,'10001000']:groove;
    const get=panel(el,eeg?'Play along with a simulated signal':'Program a beat',
      (eeg?'The slider simulates a change in EEG band balance. It changes the pad’s volume, register and decay. No headset or recording is involved. ':
        'An eight-step browser sequencer. Change kits while the beat runs. Each hit cycles through three synthesized variations. ')+
        'Tap a track name to hear it. Toggle the numbered steps to write your own loop.',
      `${eeg?`<div class="av-row">${range('signal','Simulated balance',0,100,42)}</div>`:''}
       <div class="av-row">${button('play','Play loop',true)}
       <label>Kit <select><option>Studio</option><option>Wire</option><option>Glass</option></select></label>
       ${range('bpm','Tempo',60,170,102)}</div>
       <div class="av-grid" role="group" aria-label="Eight step sequencer">${labels.map(label=>
         button('pad',label)+Array.from({length:8},(_,i)=>
           `<button type="button" aria-label="${label} step ${i+1}" aria-pressed="false">${i+1}</button>`).join('')).join('')}</div>
       <div class="av-row">${button('reset','Reset pattern')}${button('clear','Clear')}
       ${button('save','Download loop WAV')}</div>`);
    const cells=Array.from(el.querySelectorAll('.av-grid [aria-pressed]'));
    const sliders=get('.av-signal'), tempo=get('.av-bpm'), transport=get('.av-play'), kit=get('select');
    let pattern, samples, timer, running=false, next=0, index=0, scroll=[], variant=0;
    const show=step=>cells.forEach((b,i)=>b.toggleAttribute('data-now',i%8===step));
    const reset=(off=false)=>{
      pattern=seed.map(row=>Array.from(row,flag=>!off&&flag==='1'));
      cells.forEach((b,n)=>b.setAttribute('aria-pressed',String(pattern[Math.floor(n/8)][n%8])));
    };
    const update=()=>{
      if(sliders)showRange(sliders,sliders.value+'%');
      samples=bank(kit.selectedIndex,sliders?+sliders.value/100:null);
    };
    kit.onchange=update;
    if(sliders)sliders.oninput=update;
    tempo.oninput=()=>showRange(tempo,tempo.value+' bpm');
    tempo.oninput();update();reset();
    cells.forEach((b,i)=>b.onclick=()=>{
      const row=pattern[Math.floor(i/8)];
      row[i%8]=!row[i%8];b.setAttribute('aria-pressed',String(row[i%8]));
    });
    el.querySelectorAll('.av-pad').forEach((b,i)=>b.onclick=()=>start(get,ac=>play(ac,samples[i][variant++%3])));
    get('.av-reset').onclick=()=>reset();
    get('.av-clear').onclick=()=>reset(true);
    get('.av-save').onclick=()=>download(mixPattern(pattern,samples,+tempo.value),'ashrit-loop-'+tempo.value+'bpm');
    function stop(){
      running=false;
      clearTimeout(timer);
      scroll.forEach(clearTimeout);scroll=[];
      show(-1);
      transport.textContent='Play loop';
    }
    cleanups.push(stop);
    transport.onclick=()=>{
      if(running){ stopAll();return; }
      running=true;
      transport.textContent='Stop loop';
      start(get,ac=>{
        next=ac.currentTime+.04;index=0;
        function schedule(){
          if(!running||ac!==context)return;
          if(next<ac.currentTime)next=ac.currentTime+.015;
          while(next<ac.currentTime+.1){
            const step=index%8;
            pattern.forEach((row,j)=>{if(row[step])play(ac,samples[j][index%3],next);});
            if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.body.classList.contains('motion-off')){
              const id=setTimeout(()=>{show(step);scroll=scroll.filter(t=>t!==id);},Math.max(0,next-ac.currentTime)*1000);
              scroll.push(id);
            }else show(-1);
            index++;next+=30/+tempo.value;
          }
          timer=setTimeout(schedule,34);
        }
        schedule();
      });
    };
  }
  demos['drum-daw']=el=>beat(el,false);
  demos['eeg-drums']=el=>beat(el,true);

  demos['sound-match']=el=>{
    const get=panel(el,'Can you match this sound?',
      'Compare two synthesized bells. Adjust the second bell by ear, then reveal the settings. Both sounds come from this browser synth.',
      `<div class="av-row">${button('target','Hear target',true)}${button('guess','Hear mine')}</div>
       <div class="av-row">${range('tune','Semitones',-12,12,0)}${range('color','Brightness',10,100,50)}${range('tail','Tail',25,150,100)}</div>
       <div class="av-row">${button('reveal','Reveal settings')}${button('again','Next sound')}</div>
       <div class="av-caption" aria-live="polite"></div>`);
    const parameters=Array.from(el.querySelectorAll('input'));
    const targets=[[5,80,65],[-9,25,35],[7,40,125],[-3,90,80]];
    let idx=0, active;
    const sound=([pitch,color,length])=>start(get,ac=>{
      if(active)active.stop();
      active=play(ac,synth('bell',330*2**(pitch/12),1,color/72,length/100));
    });
    const reveal=()=>{get('.av-caption').textContent=`Target · ${targets[idx][0]} semitones · ${targets[idx][1]}% brightness · ${targets[idx][2]}% tail`;};
    parameters.forEach((p,i)=>{
      p.oninput=()=>showRange(p,p.value+(i?'%':''));
      p.oninput();
    });
    get('.av-target').onclick=()=>sound(targets[idx]);
    get('.av-guess').onclick=()=>sound(parameters.map(p=>+p.value));
    get('.av-reveal').onclick=reveal;
    get('.av-again').onclick=()=>{
      idx=(idx+1)%targets.length;
      get('.av-caption').textContent='Sound '+(idx+1)+' of '+targets.length;
      sound(targets[idx]);
    };
    cleanups.push(()=>{active=null;});
  };

  demos['audio-speed']=el=>{
    const get=panel(el,'Slow down a tricky passage',
      'Start with my synthesized loop or open an audio file from this device. Playback stays in your browser. The original file stays untouched.',
      `<label>Local audio file<input type="file" accept="audio/*"></label>
       <audio controls preload="metadata" aria-label="Practice player"></audio>
       <div class="av-row">${range('speed','Speed',.25,4,1,.05)}
       ${button('reset','Normal speed')}${button('demo','Use demo loop')}</div>`);
    const file=get('input[type=file]'), player=get('audio'), rateSlider=get('.av-speed');
    let url;
    const speed=()=>{
      try{
        player.playbackRate=player.defaultPlaybackRate=+rateSlider.value;
        if('preservesPitch' in player)player.preservesPitch=true;
      }catch{
        rateSlider.value=player.playbackRate;
        get('[role=status]').textContent='This browser limits the available playback speeds.';
      }
      showRange(rateSlider,Number(rateSlider.value)+'×');
    };
    function load(data,isDemo){
      player.pause();
      if(url)URL.revokeObjectURL(url);
      url=URL.createObjectURL(data);
      player.loop=isDemo;
      player.src=url;
      speed();
      get('[role=status]').textContent=isDemo?'Original loop · 102 bpm':'Local file · '+data.name;
    }
    function demo(){
      file.value='';
      const pattern=groove.map(row=>Array.from(row,s=>s==='1'));
      load(wave(mixPattern(pattern,bank(0,null),102,32)),true);
    }
    player.onerror=()=>{get('[role=status]').textContent='Unable to decode this file. Try WAV or MP3.';};
    file.onchange=()=>{if(file.files[0])load(file.files[0],false);};
    rateSlider.oninput=speed;
    player.onratechange=()=>{
      rateSlider.value=player.playbackRate;
      showRange(rateSlider,Number(rateSlider.value)+'×');
    };
    get('.av-reset').onclick=()=>{rateSlider.value=1;speed();};
    get('.av-demo').onclick=demo;
    cleanups.push(()=>player.pause());
    demo();
  };
})();

;
// A one-bar score editor, two listening sketches, and a fictional permission exercise.
(() => {
  'use strict';
  const demos=window.classicDemos ||= {};
  const style=document.createElement('style');
  style.textContent=`
    .av-score .as-notes,.av-score .as-chords{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.45rem;margin:1rem 0}
    .av-score .as-notes label{display:grid;min-width:0;color:var(--muted);gap:.4rem;font-size:.83rem}
    .av-score .as-notes select{width:100%;padding:.45rem .2rem}
    .av-score .as-chords button{padding:.75rem .1rem;font-size:1rem}
    .av-score .as-chords span{display:block;margin-top:.5rem;color:var(--muted);font-size:.85rem}
    .av-score .as-chords button:active span{color:inherit}
    .av-score .as-waves{border:1px solid var(--rule);padding:.8rem 1rem}
    .av-score .as-waves label{display:grid;grid-template-columns:5rem 1fr 4rem;gap:.75rem;align-items:center;padding:.45rem 0}
    .av-score .as-waves output{text-align:right}
    .av-score meter{width:100%;height:1.2rem;appearance:none;border:none;background:var(--rule);accent-color:var(--pf-accent)}
    .av-score meter::-webkit-meter-bar{background:var(--rule);border:0;border-radius:0}
    .av-score meter::-webkit-meter-optimum-value{background:var(--pf-accent)}
    .av-score meter::-moz-meter-bar{background:var(--pf-accent)}
    .av-score .as-rules{display:grid;gap:.45rem;margin:1rem 0}
    .av-score .as-rules label{display:flex;align-items:center;gap:.7rem;cursor:pointer;min-height:2.6rem}
    .av-score .as-rules input{flex:none;width:1.25rem;min-height:1.25rem;accent-color:var(--pf-accent)}
    .av-score .as-rules output{font-size:1rem;border-top:1px solid var(--rule);padding-top:.8rem;display:block}
    @container(min-width:44rem){.av-score .as-notes{grid-template-columns:repeat(8,minmax(0,1fr))}}
    @container(max-width:27rem){.av-score .as-chords{grid-template-columns:1fr 1fr}}
  `;
  document.head.append(style);
  const btn=(k,name)=>`<button type="button" class="as-${k}">${name}</button>`;
  function lab(el,title,help,body){
    el.classList.add('av-sound','av-score');
    el.innerHTML=`<h2>${title}</h2><p>${help}</p>${body}<div role="status"></div>`;
    return s=>el.querySelector(s);
  }

  let active,after,end;
  function silence(){
    clearTimeout(end);
    if(active){active.close().catch(()=>{});active=null;}
    after?.();after=null;
  }
  window.addEventListener('hashchange',silence);
  window.addEventListener('pagehide',silence);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)silence();});
  async function listen(get,transport,perform,reset){
    silence();
    const status=get('[role=status]'),label=transport.textContent;
    status.textContent='';
    try{
      const audio=active=new (window.AudioContext||window.webkitAudioContext)();
      transport.textContent='Stop';
      transport.dataset.playing='true';
      after=()=>{delete transport.dataset.playing;transport.textContent=label;reset?.();};
      if(audio.state!=='running')await audio.resume();
      if(active!==audio||document.hidden)return;
      const duration=perform(audio,audio.currentTime+.04);
      end=setTimeout(silence,(duration+.15)*1000);
    }catch{
      silence();
      status.textContent='Couldn’t start audio. Check the browser’s sound settings.';
    }
  }
  function note(audio,time,key,duration,level,dest=audio.destination,type='sine'){
    const osc=audio.createOscillator(),amp=audio.createGain();
    osc.type=type;
    osc.frequency.value=440*2**((key-69)/12);
    amp.gain.setValueAtTime(0,time);
    amp.gain.linearRampToValueAtTime(level,time+.009);
    amp.gain.exponentialRampToValueAtTime(.0001,time+duration);
    osc.connect(amp).connect(dest);
    osc.start(time);osc.stop(time+duration+.01);
  }
  // Standard MIDI file, format 0. Eight eighth notes and any rests fit one 4/4 bar.
  function midi(notes,bpm){
    const tempo=Math.round(60000000/bpm);
    const events=[0,255,81,3,tempo>>16,(tempo>>8)&255,tempo&255];
    const delta=n=>n<128?[n]:[128|(n>>7),n&127];
    let gap=0;
    for(const key of notes){
      if(key<0){gap+=48;continue;}
      events.push(...delta(gap),144,key,90,39,128,key,0);gap=9;
    }
    events.push(...delta(gap),255,47,0);
    return new Blob([Uint8Array.from([77,84,104,100,0,0,0,6,0,0,0,1,0,96,
      77,84,114,107,0,0,0,events.length,...events])],{type:'audio/midi'});
  }

  demos['composition-sketchbook']=el=>{
    const names=['Rest','A3','C4','D4','E4','G4','A4','C5','D5'];
    const keys=[-1,57,60,62,64,67,69,72,74];
    const phrase=[1,4,5,0,3,2,4,6];
    const get=lab(el,'Write a bar',
      'Each step is an eighth note. Pick notes from A minor pentatonic, listen back and take the MIDI file into your own session.',
      `<div class="as-notes">${phrase.map((_,i)=>`<label>Step ${i+1}<select>${names.map((n,j)=>
        `<option value="${keys[j]}">${n}</option>`).join('')}</select></label>`).join('')}</div>
       <div class="av-row"><label class="av-slider">Tempo <input type="range" min="60" max="180" value="106" aria-label="Tempo"><output></output></label>
        ${btn('play','Play bar')}${btn('reset','Reset')}${btn('midi','Download MIDI')}</div>`);
    const pickers=Array.from(el.querySelectorAll('select'));
    const tempo=get('input'), play=get('.as-play');
    const read=()=>pickers.map(p=>+p.value);
    tempo.oninput=()=>{silence();get('output').textContent=tempo.value+' bpm';};
    pickers.forEach(p=>p.onchange=silence);
    get('.as-reset').onclick=()=>{
      pickers.forEach((p,i)=>p.selectedIndex=phrase[i]);
      tempo.value=106;tempo.oninput();
    };
    get('.as-reset').onclick();
    play.onclick=()=>{
      if(play.dataset.playing)return silence();
      if(read().every(n=>n<0)){get('[role=status]').textContent='Add a note to hear the bar.';return;}
      listen(get,play,(audio,t)=>{
        const step=30/+tempo.value;
        read().forEach((n,i)=>{if(n>=0)note(audio,t+step*i,n,step*.9,.17,audio.destination,'triangle');});
        return step*8;
      });
    };
    get('.as-midi').onclick=()=>{
      const a=document.createElement('a');
      a.href=URL.createObjectURL(midi(read(),+tempo.value));
      a.download='sketch-'+tempo.value+'bpm.mid';
      document.body.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
  };

  demos['jazz-piano']=el=>{
    const labels=['Dm9','G13','Cmaj9','A7♭9'];
    const names=['D F A C E','G F B E','C E G B D','A G C♯ E B♭'];
    const chords=[[38,53,57,60,64],[43,53,59,64],[36,52,55,59,62],[45,55,61,64,70]];
    const get=lab(el,'Play a turnaround',
      'Start on D minor, take the long way home to C, then let A7♭9 send you back to D. Play the chords individually or hear them together on a browser synth.',
      `<div class="as-chords">${labels.map((s,i)=>btn('chord',s+'<span>'+names[i]+'</span>')).join('')}</div>
       <div class="av-row">${btn('play','Play turnaround')}<label>Voicing <select>
       <option>With bass</option><option>Right hand alone</option><option>Bass alone</option></select></label></div>`);
    const play=get('.as-play'),parts=get('select');
    parts.onchange=silence;
    const run=indices=>listen(get,play,(audio,t)=>{
      indices.forEach((n,i)=>{
        const row=chords[n];
        row.forEach((key,j)=>{
          if(parts.selectedIndex===(j===0?1:2))return;
          const time=t+1.36*i+.012*j;
          note(audio,time,key,1.58,j===0?.125:.08);
          note(audio,time,key+12,.53,.014);
        });
      });
      return indices.length*1.36+.34;
    });
    el.querySelectorAll('.as-chord').forEach((b,i)=>b.onclick=()=>run([i]));
    play.onclick=()=>play.dataset.playing?silence():run([0,1,2,3]);
  };

  demos['perception-inversion']=el=>{
    const balances=[18,55,87];
    const get=lab(el,'Three seats at one performance',
      'Switch listeners during the same phrase. Each has a simulated signal that sets the balance of three synthesized parts. Move a slider to remix that seat. No live brain data is used.',
      `<div class="av-row">${balances.map((_,i)=>btn('seat','Seat '+(i+1))).join('')}</div>
       <div class="as-waves">${['Bass','Melody','Chimes'].map(label=>`<label>${label}<meter min="0" max="100"></meter><output></output></label>`).join('')}</div>
       <div class="av-row">${btn('play','Play performance')}
       <label class="av-slider">Signal <input type="range" min="0" max="100" aria-label="Simulated signal"><output></output></label></div>`);
    const play=get('.as-play'),slider=get('input'), meters=el.querySelectorAll('meter'),buttons=el.querySelectorAll('.as-seat');
    let selected=0,channels=[];
    function mix(){
      const amount=balances[selected]/100;
      slider.value=balances[selected];
      slider.nextElementSibling.textContent=slider.value+'%';
      const gains=[1-.88*amount,.94-.58*Math.abs(2*amount-1),.12+.88*amount];
      meters.forEach((m,i)=>{
        m.value=Math.round(100*gains[i]);m.nextElementSibling.textContent=m.value+'%';
        const c=channels[i];
        if(c)c.gain.setTargetAtTime(gains[i],c.context.currentTime,.045);
      });
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
    }
    buttons.forEach((b,i)=>b.onclick=()=>{selected=i;mix();});
    slider.oninput=()=>{balances[selected]=+slider.value;mix();};
    mix();
    play.onclick=()=>{
      if(play.dataset.playing)return silence();
      listen(get,play,(audio,t)=>{
        channels=Array.from({length:3},()=>{
          const amp=audio.createGain();amp.gain.value=0;amp.connect(audio.destination);return amp;
        });
        mix();
        for(let i=0;i<32;i++){
          const n=i%8,root=[45,41,48,43][Math.floor(i/8)],at=t+i*.33;
          if(n===0||n===5)note(audio,at,root,1.42,.22,channels[0],'triangle');
          if(n!==3)note(audio,at,[64,67,69,71,72,69,67,62][n],.69,.18,channels[1]);
          if(n%2){
            note(audio,at,root+31,.8,.12,channels[2]);
            note(audio,at,root+38,.36,.046,channels[2]);
          }
        }
        return 11.6;
      },()=>{channels=[];});
    };
  };

  demos['personal-voice-models']=el=>{
    const get=lab(el,'Who gets to decide?',
      'Try a permission check for a fictional speaker named Ren. This example uses no voice samples, makes no calls and generates no speech.',
      `<div class="as-rules"><label>Requested use <select><option>Read a message</option><option>Join a call</option><option>Reuse a recording</option></select></label>
       <label><input type="checkbox" checked>Ren allows voice assistance</label>
       <label><input type="checkbox" checked>Ren approved this specific use</label>
       <label><input type="checkbox" checked>The listener has agreed</label>
       <label><input type="checkbox">The message identifies the synthetic voice</label>
       <output aria-live="polite"></output></div>
       <div class="av-row">${btn('revoke','Revoke permission')}${btn('reset','Reset example')}</div>`);
    const use=get('select'),[allow,approved,listener,disclosed]=el.querySelectorAll('input');
    function check(){
      get('output').textContent=!allow.checked?'Blocked. Ren has withdrawn permission.':
        use.selectedIndex===2?'Blocked. Reuse is outside this permission agreement.':
        !approved.checked?'Blocked. Ren needs to authorize this use.':
        !listener.checked?'Blocked. The listener hasn’t agreed.':
        !disclosed.checked?'Blocked. Identify the synthetic voice first.':
        'Allowed for this request only. No audio was generated.';
    }
    allow.onchange=()=>{if(!allow.checked)approved.checked=false;approved.disabled=!allow.checked;check();};
    approved.onchange=listener.onchange=disclosed.onchange=check;
    use.onchange=()=>{approved.checked=listener.checked=disclosed.checked=false;check();};
    get('.as-revoke').onclick=()=>{allow.checked=false;allow.onchange();};
    get('.as-reset').onclick=()=>{
      use.selectedIndex=0;allow.checked=approved.checked=listener.checked=true;
      approved.disabled=disclosed.checked=false;check();
    };
    check();
  };
})();

;
// Standalone sketches for project ideas. All examples, prompts, and illustrations
// are authored here. Choices live only in the open page.
(() => {
  'use strict';
  const demos = window.classicDemos ||= {};
  const css = document.createElement('style');
  css.textContent = `
    .st-lab { container-type:inline-size; margin:2rem 0; border-top:1px solid var(--rule); padding-top:1.8rem; line-height:1.5; }
    .st-lab h2 { margin:0 0 .6rem; font:700 1.5rem/1.15 var(--mh-display); }
    .st-lab p { color:var(--muted); max-width:70ch; margin:0 0 1rem; }
    .st-lab .st-row { display:flex; flex-wrap:wrap; align-items:center; gap:.6rem; margin:1rem 0; }
    .st-lab .st-row label { display:flex; flex-wrap:wrap; align-items:center; gap:.5rem; margin-right:.65rem; }
    .st-lab :is(select,button,a[download]) { min-height:44px; max-width:100%; font:500 .94rem/1.3 var(--mh-text); text-align:left; color:var(--fg); padding:.7rem .9rem; background:var(--bg); border:1px solid var(--rule); cursor:pointer; }
    .st-lab :is(select,button,a[download]):is(:hover,:focus-visible,[aria-pressed=true]) { color:var(--pf-accent); border-color:var(--pf-accent); }
    .st-lab :is(select,button,a):focus-visible { outline:2px solid var(--pf-accent); outline-offset:3px; }
    .st-lab .st-frame { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); border:1px solid var(--rule); align-items:center; }
    .st-lab .st-frame svg { display:block; width:100%; }
    .st-lab .st-page { padding:clamp(1rem,3cqi,2.5rem); font:500 clamp(1.1rem,2.6cqi,1.65rem)/1.45 var(--mh-display); }
    .st-lab .st-page b,.st-lab .st-strong { display:block; color:var(--pf-accent); margin-bottom:.5rem; font:500 .92rem/1.45 var(--mh-text); }
    .st-lab .st-box { border:1px solid var(--rule); padding:1.25rem; }
    .st-lab [role=status]:empty { display:none; }
    .st-lab .st-result { padding:.9rem 1rem; border-left:2px solid var(--pf-accent); max-width:70ch; }
    .st-lab .st-step { padding:.9rem 0; border-bottom:1px solid var(--rule); }
    .st-lab .st-likes { display:grid; grid-template-columns:minmax(0,4fr) repeat(2,minmax(3rem,1fr)); gap:1px; max-width:52rem; background:var(--rule); border:1px solid var(--rule); }
    .st-lab .st-likes :is(b,span,button) { display:grid; align-items:center; margin:0; padding:.55rem .8rem; background:var(--bg); }
    .st-lab .st-likes :is(b,button) { text-align:center; font-size:1.2rem; }
    .st-lab .st-likes b { font-size:.95rem; }
    .st-lab .st-likes .st-shared { color:var(--pf-accent); }
    .st-lab .st-meter { width:100%; height:.42rem; background:var(--rule); margin:.8rem 0; }
    .st-lab .st-meter i { display:block; height:100%; background:var(--pf-accent); }
    .st-lab .st-plan { list-style:none; padding:0; margin:.5rem 0; }
    .st-lab .st-plan li { display:grid; grid-template-columns:7rem minmax(0,1fr); gap:.85rem; border-top:1px solid var(--rule); padding:.8rem 0; }
    .st-lab .st-plan strong { display:block; margin-bottom:.25rem; }
    @container (max-width:37rem) {
      .st-lab .st-frame,.st-lab .st-plan li { grid-template-columns:1fr; gap:0; }
      .st-lab .st-frame svg { max-height:14rem; }
    }
    @media(prefers-reduced-motion:no-preference) {
      body:not(.motion-off) .st-lab .st-meter i { transition:width .32s; }
      body:not(.motion-off) .st-lab .st-frame svg { animation:st-page-in .5s ease-out; }
      body:not(.motion-off) .st-lab .st-vessel { animation:st-cross 1.7s ease-out; }
      body:not(.motion-off) .st-lab .st-beam { animation:st-light 1.4s ease-out; }
      @keyframes st-page-in { from { opacity:.35 } }
      @keyframes st-cross { from { transform: translate(-50px,-5px); } 55% { transform: translate(-18px,3px); } }
      @keyframes st-light { from { opacity:0 } }
    }
  `;
  document.head.append(css);
  const mount = (el,title,detail,markup) => {
    el.classList.add('st-lab');
    el.innerHTML = `<h2>${title}</h2><p>${detail}</p>${markup}`;
    return selector => el.querySelector(selector);
  };
  const button = label => `<button type="button">${label}</button>`;
  const picker = (name,items) => `<label>${name}<select>${items.map(x=>`<option>${x}</option>`).join('')}</select></label>`;
  const offset = select => Math.max(0,select.selectedIndex);
  const shimmer = (x,y,r) => `<path d="M${x-r} ${y}q${r} 0 ${r} -${r}q0 ${r} ${r} ${r}q-${r} 0 -${r} ${r}q0 -${r} -${r} -${r}Z" fill="currentColor"/>`;
  const moon = '<path d="M326 31a33 33 0 1 0 46 46a39 39 0 0 1 -46 -46Z"/>';
  const sea = '<path d="M25 188Q46 178 66 188T107 188T148 188T189 188T230 188T271 188T312 188T353 188T394 188T435 188M39 210H96M127 210H171M286 210H357M375 210H454M63 231H155M190 231H246M278 230H397M116 252H211M267 252H343"/>';
  const light = '<g class="st-beam"><path d="M129 80L424 111L418 172Z" opacity=".16" fill="currentColor"/><path d="M139 86L420 147" stroke-dasharray="1 8"/></g>';
  const tower = '<path d="M64 184L79 94H115L130 184M76 111H118M70 145H124M68 94H126V85H68ZM77 85V64H117V85M68 64L97 41L126 64ZM97 40V31M85 184V166Q97 146 109 166V184"/>';
  const sail = '<g class="st-vessel"><path d="M275 167H383L361 186H297ZM326 162V77L281 154H325M335 101V154H373Z"/><path d="M327 76L351 83L327 91Z" fill="currentColor"/></g>';
  const printScene = (inner,alt) => `<svg viewBox="0 0 480 280" aria-label="${alt}" role="img"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
  const page = (picture,title,copy) => `${picture}<div class="st-page"><b>${title}</b>${copy}</div>`;

  demos['ai-storybooks'] = el => {
    const get = mount(el,'One battery. One bedtime.',
      'Pick a setting and something to bring along. This pocket edition uses four stories I wrote for the page. The battery-powered reader is still an idea.',
      `<div class="st-row">${picker('Your stop',['A quiet harbor','A mountain pass'])}${picker('In your pocket',['A tiny lamp','A silver bell'])}</div>
       <div class="st-frame" role="status" aria-atomic="true"></div>
       <div class="st-row"><a download="one-small-adventure.svg">Save illustrated page</a></div>`);
    const stories = [
      ['The littlest lighthouse','You lit your lamp. The lighthouse blinked back. For the rest of your shift, you took turns keeping the dark company.'],
      ['The last ferry','You rang the silver bell. Three foghorns answered. You had just conducted your first harbor orchestra.'],
      ['A spare star','You carried your lamp up the mountain. From the village, it looked as though one star had come down to read with you.'],
      ['Two encores','You rang your bell at the pass. An echo asked for an encore. You played again. Apparently, you were both very polite.']
    ];
    const [where,what] = el.querySelectorAll('select');
    function compose(){
      const peak = offset(where), ring = offset(what);
      const [title,copy] = stories[peak*2+ring];
      const chime = '<path d="M206 151Q218 144 218 119A21 21 0 0 1 260 119Q260 144 272 151ZM230 152a9 9 0 0 0 18 0M239 98V89M204 116Q197 126 204 136M276 116Q283 126 276 136M193 108Q178 126 193 144M285 108Q300 126 285 144"/>';
      const lamp = '<path d="M219 149H259L256 117H222ZM214 117L226 106H252L264 117ZM226 105a13 13 0 0 1 26 0M215 155H263M208 127H195M270 127H283M211 105L202 96M267 105L276 96"/>'+shimmer(239,134,7);
      const far = peak?'<path d="M29 158L96 85L186 171M69 113L92 110L106 122L116 105M287 170L376 113L450 178M23 187Q87 150 191 179T455 181M78 221Q154 191 246 214T421 213M144 248H331"/>':sea+tower;
      const inner = far+moon+shimmer(170,48,7)+shimmer(295,92,4)+shimmer(407,55,6)+(ring?chime:lamp);
      const alt = (ring?'A handbell':'A lantern')+(peak?' between two peaks':' beside a lighthouse');
      get('.st-frame').innerHTML = page(printScene(inner,alt),title,copy);
      // The downloaded page is a standalone vector print with no scripts or links.
      const rows=[''];
      for(const word of copy.split(' ')){
        const n=rows.length-1;
        if(rows[n].length+word.length>42)rows.push(word);
        else rows[n]+=(rows[n]?' ':'')+word;
      }
      const sheet = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 490" width="1040" height="980" color="#161616">
        <rect width="520" height="490" fill="#fff"/><g transform="translate(20 10)" fill="none" stroke="#161616" stroke-linecap="round" stroke-width="1.8">${inner}</g>
        <g font-family="Georgia,serif" text-anchor="middle" fill="#161616"><text x="260" y="310" font-size="30">${title}</text>
        ${rows.map((line,i)=>`<text x="260" y="${351+i*26}" font-size="19">${line}</text>`).join('')}</g></svg>`;
      get('a').href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sheet);
    }
    where.onchange = what.onchange = compose;
    compose();
  };

  demos['read-along-pictures'] = el => {
    const get = mount(el,'The night shift',
      'Turn one sentence at a time. The picture only knows what you’ve read so far. I drew these four stages by hand to try the pacing.',
      `<div class="st-frame" role="status" aria-atomic="true"></div><div class="st-row">${button('← Back')}${button('Next sentence →')}</div>`);
    const scenes = [
      ['A lighthouse volunteered for the night shift.','An unlit lighthouse on the water',sea+tower],
      ['It had one job, and it had forgotten to do it.','An empty room at the top of the tower under a crescent moon',moon+shimmer(260,68,7)],
      ['Just as the last ferry approached, someone struck a match.','A sailboat approaching the dark shore',sail],
      ['“I was saving that,” said the lighthouse.','The beacon shines through the sail',light+shimmer(97,75,7)]
    ];
    let n=0;
    const [back,next]=el.querySelectorAll('button');
    function paint(){
      const art=scenes.slice(0,n+1).map(s=>s[2]).join('');
      get('.st-frame').innerHTML=page(printScene(art,scenes[n][1]),`Page ${n+1} of ${scenes.length}`,scenes[n][0]);
      next.textContent=n===scenes.length-1?'Read again':'Next sentence →';
      back.disabled=n===0;
    }
    back.onclick=()=>{n=Math.max(0,n-1);paint();};
    next.onclick=()=>{n=(n+1)%scenes.length;paint();};
    paint();
  };

  demos['mutual-likes'] = el => {
    const clips=['A drummer in 7/8','Two dogs, one tennis ball','A one-pan dinner','Timelapse of the harbor','An improbable chess move','A robot learning to nod'];
    const people=['Ari','Sam'];
    const get=mount(el,'How much of the feed overlaps?',
      'Choose what Ari and Sam liked in this fictional feed. A shared clip counts once, even if both people liked it.',
      `<div class="st-likes"><span>Clip</span><b>Ari</b><b>Sam</b>${clips.map(name=>`<span>${name}</span>`+people.map(person=>`<button type="button" aria-label="${person} likes ${name}"></button>`).join('')).join('')}</div>
       <div class="st-meter" aria-hidden="true"><i></i></div><div role="status"></div>
       <div class="st-row">${button('Reset example')}${button('Clear all')}</div>
       <p>What if they were both shown the same six clips? An overlap in taste and an overlap in recommendations can look remarkably similar.</p>`);
    const hearts=el.querySelectorAll('.st-likes button');
    const labels=el.querySelectorAll('.st-likes span');
    let likes;
    function tally(){
      let common=0,total=0;
      hearts.forEach((b,i)=>{
        b.textContent=likes[i]?'♥':'♡';
        b.setAttribute('aria-pressed',String(!!likes[i]));
      });
      clips.forEach((_,i)=>{
        const a=likes[2*i], b=likes[2*i+1];
        if(a||b)total++;
        if(a&&b)common++;
        labels[i+1].classList.toggle('st-shared',!!(a&&b));
      });
      const pct=total?Math.round(100*common/total):0;
      get('.st-meter i').style.width=pct+'%';
      get('[role=status]').textContent=total?`${pct}% overlap · ${common} shared out of ${total} liked by either person.`:'Choose at least one clip to measure overlap.';
    }
    const reset=()=>{ likes=[1,1,1,0,0,0,0,1,0,0,1,1];tally(); };
    hearts.forEach((b,i)=>b.onclick=()=>{likes[i]=!likes[i];tally();});
    const [again,clear]=el.querySelectorAll('.st-row button');
    again.onclick=reset;
    clear.onclick=()=>{likes.fill(0);tally();};
    reset();
  };

  // Two short lessons. Reasoning is revealed only after a choice.
  function exercise(el,title,detail,lesson,question,answers){
    const get=mount(el,title,detail,
      `<div class="st-box">${lesson}<div class="st-step">${question}</div>
       <div class="st-row" role="group" aria-label="Choose an answer">${answers.map(a=>button(a[0])).join('')}</div>
       <div class="st-result" role="status"></div></div>`);
    const choices=el.querySelectorAll('button');
    choices.forEach((b,i)=>{
      b.setAttribute('aria-pressed','false');
      b.onclick=()=>{
        choices.forEach((c,j)=>c.setAttribute('aria-pressed',String(i===j)));
        get('[role=status]').textContent=answers[i][1];
      };
    });
  }
  demos['trustworthy-youth-ai']=el=>exercise(el,'Can you catch my tutor’s mistake?',
    'I want a tutor that lets you test a claim before it explains anything. Try one round with this fictional tutor.',
    '<span class="st-strong">The tutor says</span>“Every number that ends in 3 is prime. Look at 3, 13 and 23.”',
    'Which number would you show the tutor to disprove its rule?',
    [
      ['31','31 starts with a 3. The tutor’s rule only applies to numbers that end in 3. Try another.'],
      ['33','Exactly. 33 ends in 3, and 3 × 11 = 33. One counterexample defeats the rule, even after three successes. Can you find a second one?'],
      ['43','43 ends in 3 and is prime, so the rule works for this case. Try looking for one that you can divide by 3.']
    ]);
  demos['ai-ap-course']=el=>exercise(el,'Can a model get full marks by accident?',
    'A first lesson on testing a classifier. Training examples teach a model a rule. A test set checks whether that rule holds up on examples the model hasn’t seen.',
    '<span class="st-strong">Training set</span>All 12 pictures of dogs are outdoors. All 12 pictures of cats are indoors. A classifier gets all 24 right.',
    'Which test would best reveal whether it learned to recognize the background?',
    [
      ['The same photos again','The model has already seen them. A perfect score could come from recognizing individual photos.'],
      ['More dogs outdoors','This preserves the shortcut. Both an animal detector and a background detector could ace that test.'],
      ['Both animals in both settings','Yes. Use fresh photos with equal numbers of cats and dogs indoors and outdoors. A model using only the background would get half right. Compare its mistakes across the four groups.']
    ]);

  demos['on-demand-courses']=el=>{
    const units=[
      [
        ['Make a beat','Tap a four-beat pulse. Record four bars on a desk and count back the beats.'],
        ['Split the beat','Keep the pulse in one hand. Tap two even notes per beat with the other, then switch hands.'],
        ['Write a rest','Leave one beat silent in every bar. Record a take and check that the next beat lands on time.'],
        ['Move an accent','Emphasize beats two and four. Compare the feel with beats one and three.'],
        ['Trade phrases','Record two bars. Reply with two bars of your own, keeping the tempo steady.'],
        ['Play it back','Put together eight bars. Ask a friend to tap along and tell you where the pattern changes.']
      ],
      [
        ['Choose a question','Pick a familiar chatbot task and write down what would count as a good answer.'],
        ['Build a test set','Write six examples. Put two aside before trying any prompts.'],
        ['Find a shortcut','Check whether the good examples are always longer or have another giveaway. Make a counterexample.'],
        ['Change one thing','Try two instructions on the same four examples. Score the replies against your original rule.'],
        ['Check the holdouts','Try the stronger prompt on the two untouched examples. Compare the errors with your earlier results.'],
        ['Defend the result','Write one conclusion your examples support and one they cannot support. Propose a tougher test.']
      ],
      [
        ['Collect light','Sketch a desk lamp and an object on paper. Draw where you expect a shadow.'],
        ['Compare distances','Move the object toward the lamp, then away. Mark the two shadow outlines.'],
        ['Measure a prediction','Keep the lamp still. Predict which of three object positions gives the widest shadow, then check.'],
        ['Find a blurred edge','Compare the shadow from one lamp with two lamps. Draw where the shadows overlap.'],
        ['Make a silhouette','Cut a paper shape that casts a shadow twice its size. Check it with a ruler.'],
        ['Explain the trick','Draw rays from the lamp through both edges of the paper shape. Use the sketch to teach a friend.']
      ]
    ];
    const get=mount(el,'Build a short course',
      'Choose a topic and a pace. This preview schedules six short, hand-written lessons. Each one ends with something you can try.',
      `<div class="st-row">${picker('Topic',['Rhythm','Testing AI','Light and shadow'])}${picker('Lessons per week',['1','2','3','6'])}</div>
      <div class="st-strong" role="status"></div><ol class="st-plan"></ol>`);
    const [topic,pace]=el.querySelectorAll('select');
    function plan(){
      const lessons=units[offset(topic)], perWeek=[1,2,3,6][offset(pace)];
      const weeks=Math.ceil(lessons.length/perWeek);
      get('[role=status]').textContent=`${weeks} ${weeks===1?'week':'weeks'} · ${perWeek} ${perWeek===1?'lesson':'lessons'} per week`;
      get('ol').innerHTML=lessons.map(([heading,copy],i)=>
        `<li><span class="st-strong">Week ${1+Math.floor(i/perWeek)}</span><div><strong>${i+1}. ${heading}</strong>${copy}</div></li>`).join('');
    }
    topic.onchange=pace.onchange=plan;
    pace.selectedIndex=1;
    plan();
  };
})();

;
// Local, fictional scenarios. These exercises don't submit responses, contact
// a service, access personal data or enroll visitors in research.
(() => {
  'use strict';
  const demos=window.classicDemos ||= {};
  const css=document.createElement('style');
  css.textContent=`
    .sl-lab { margin:2rem 0; padding-top:1.75rem; border-top:1px solid var(--rule); line-height:1.5; container-type:inline-size; }
    .sl-lab h2 { margin:0 0 .6rem; font:700 1.5rem/1.2 var(--mh-display); }
    .sl-lab p { margin:0 0 1rem; color:var(--muted); max-width:73ch; }
    .sl-lab .sl-row { display:flex; flex-wrap:wrap; align-items:center; gap:.55rem; margin:1rem 0; }
    .sl-lab .sl-row label { display:flex; flex-wrap:wrap; align-items:center; gap:.6rem; margin-right:.7rem; }
    .sl-lab :is(button,select,summary) { cursor:pointer; padding:.65rem .9rem; min-height:44px; font:500 .93rem/1.35 var(--mh-text); border:1px solid var(--rule); max-width:100%; background:var(--bg); color:var(--fg); text-align:left; }
    .sl-lab :is(button,select,summary):is(:focus-visible,:hover,[aria-pressed="true"]) { color:var(--pf-accent); border-color:var(--pf-accent); }
    .sl-lab :is(button,select,summary,input):focus-visible { outline:2px solid var(--pf-accent); outline-offset:3px; }
    .sl-lab .sl-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1px; background:var(--rule); border:1px solid var(--rule); }
    .sl-lab .sl-grid>div,.sl-lab .sl-grid>button { background:var(--bg); padding:clamp(.85rem,2.25cqi,1.6rem); }
    .sl-lab .sl-grid button { display:block; line-height:1.5; }
    .sl-lab .sl-grid b,.sl-lab .sl-tag { display:block; margin-bottom:.4rem; font:500 .92rem/1.35 var(--mh-text); color:var(--pf-accent); }
    .sl-lab .sl-quote { margin:1rem 0; max-width:56ch; font:500 clamp(1.12rem,2.5cqi,1.55rem)/1.4 var(--mh-display); }
    .sl-lab .sl-note { margin:.9rem 0; padding:.6rem 1rem; border-left:2px solid var(--pf-accent); max-width:72ch; }
    .sl-lab .sl-note:empty { display:none; }
    .sl-lab details { margin:.8rem 0; }
    .sl-lab details p { margin:.7rem 1rem; }
    .sl-lab .sl-track { display:flex; gap:5px; margin:.8rem 0 0; }
    .sl-lab .sl-track i { flex:1; height:.55rem; border:1px solid var(--rule); }
    .sl-lab .sl-track i.sl-on { background:var(--pf-accent); border-color:var(--pf-accent); }
    .sl-lab .sl-bridge { display:block; margin:.65rem auto; width:min(100%,27rem); color:var(--pf-accent); }
    .sl-lab .sl-switch { display:flex; gap:.7rem; align-items:center; min-height:44px; margin:.5rem 0; cursor:pointer; }
    .sl-lab .sl-switch input { width:1.1rem; height:1.1rem; accent-color:var(--pf-accent); }
    .sl-lab .sl-gap { margin:1rem 0; }
    @container (max-width:35rem) { .sl-lab .sl-grid { grid-template-columns:1fr; } }
    @media(prefers-reduced-motion:no-preference) {
      body:not(.motion-off) .sl-lab :is(.sl-grid>div,.sl-quote,.sl-on) { animation:sl-in .35s ease-out; }
      body:not(.motion-off) .sl-lab .sl-raised { animation:sl-crossing .7s ease-out; transform-box:fill-box; transform-origin:center left; }
      @keyframes sl-in { from { opacity:.35;transform:translateY(3px) } }
      @keyframes sl-crossing { from { transform:rotate(-55deg) } }
    }
  `;
  document.head.append(css);
  function mount(el,title,lead,body) {
    el.classList.add('sl-lab');
    el.innerHTML=`<h2>${title}</h2><p>${lead}</p>${body}`;
    return sel=>el.querySelector(sel);
  }
  const btn=text=>`<button type="button">${text}</button>`;
  const row=buttons=>`<div class="sl-row">${buttons}</div>`;
  const group=(name,labels)=>`<div class="sl-row" role="group" aria-label="${name}">${labels.map(btn).join('')}</div>`;
  const cell=(title,body)=>`<div><b>${title}</b>${body}</div>`;
  const pair=(a,b)=>`<div class="sl-grid">${a}${b}</div>`;
  const note=copy=>`<div class="sl-note">${copy}</div>`;
  const output='<div role="status" aria-atomic="true"></div>';
  const choice=(name,labels)=>`<label>${name}<select>${labels.map(t=>`<option>${t}</option>`).join('')}</select></label>`;
  const index=select=>Math.max(0,select.selectedIndex);
  // Choices only select prewritten material, never editable content.
  function useButtons(buttons,render,start=0){
    function choose(i){
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
      render(i);
    }
    buttons.forEach((b,j)=>b.onclick=()=>choose(j));
    choose(start);
    return choose;
  }

  demos['personal-ai-from-birth']=el=>{
    const get=mount(el,'Who inherits the memory?',
      'Imagine a family assistant that remembers one detail about Noor. Move forward in this fictional timeline and try retiring the detail before it follows Noor into adulthood.',
      group('Life stage',['Childhood','Teen years','Adulthood'])+output+row(btn('Retire this memory')+btn('Restart example')));
    const stages=[
      ['Family review','A parent adds a note after a school concert. Noor can ask to change it.','Before the next concert, the assistant offers to practice a duet together.'],
      ['Shared decisions','Noor now approves which childhood notes can travel forward. A parent can suggest an edit.','Before using the old note, the assistant asks whether it still fits.'],
      ['Noor decides','Noor reviews the archive privately. A parent would need a fresh invitation to see it.','The assistant asks Noor about the open mic instead of assuming they still prefer a duet.']
    ];
    const [retire,reset]=el.querySelectorAll('.sl-row:last-child button');
    let removedAt=null, stage=0;
    function paint(i){
      stage=i;
      const [who,rule,action]=stages[i], gone=removedAt!==null && i>=removedAt;
      get('[role=status]').innerHTML=pair(cell(who,rule),cell('What carries forward',gone?'The childhood note has been retired.':'“Noor prefers to sing with a friend.”'))
        +note(gone?'The assistant has to ask about singing from scratch. A preference at eight needn’t be a rule at eighteen.':action);
      retire.disabled=removedAt!==null;
    }
    const choose=useButtons(el.querySelectorAll('[role=group] button'),paint);
    retire.onclick=()=>{removedAt=stage;paint(stage);};
    reset.onclick=()=>{removedAt=null;choose(0);};
  };

  demos['robot-caregivers']=el=>{
    const get=mount(el,'Who gets the next turn?',
      'A child and a parent are building a cardboard city. A robot is nearby. Try three replies to this fictional moment and consider what each leaves for the family to do.',
      '<div class="sl-quote">“My bridge keeps falling down. Can you help me?”</div>'+
      group('Robot response',['Give a solution','Ask a question','Invite a parent'])+output);
    const options=[
      ['“Try folding the cardboard into a zigzag.”','The child has a concrete experiment right away.','Does the child get to invent another design, or just wait for the next instruction?'],
      ['“Which part bends first?”','The child chooses what to test.','Is another question useful when the child is frustrated? I’d want a way to ask for more direct help.'],
      ['“Shall we ask your dad to hold one end while you test it?”','The robot gives the two builders a reason to work together.','Did the child want a second pair of hands, and was the parent free to help?']
    ];
    useButtons(el.querySelectorAll('button'),i=>{
      const [speech,benefit,question]=options[i];
      get('[role=status]').innerHTML=pair(cell('The robot',speech),cell('What this makes possible',benefit))+note(question);
    });
  };

  demos['talk-to-ancestors']=el=>{
    const get=mount(el,'What can a box of letters tell us?',
      'Try a fictional family archive. Choose a question, then remove the postcard and see which parts of the answer still have a source.',
      pair(cell('Aunt Mira’s diary · 1967','“We played music every Sunday at the old hall.”'),cell('A postcard · 1968','“I finally brought my violin to the hall last Sunday. Love, Mira.”'))+
      '<label class="sl-switch"><input type="checkbox" checked> Include the postcard as evidence</label>'+
      group('Ask about Mira',['Where did they meet?','What did she bring?','What was her favorite song?'])+output);
    let q=0;
    function answer(i){
      q=i;
      const available=get('input').checked;
      const answers=[
        ['The old hall on Sundays.','The diary names both the place and the day.'],
        available?['A violin.','The postcard tells us what Mira brought that Sunday. It says nothing about whether she played it every week.']:['Unknown.','The diary mentions music but never names an instrument.'],
        ['Unknown.','Nothing in the available record names a favorite song. I’d leave that blank.']
      ];
      get('[role=status]').innerHTML=pair(cell('What we can say',answers[q][0]),cell('Why',answers[q][1]));
    }
    useButtons(el.querySelectorAll('button'),answer);
    get('input').onchange=()=>answer(q);
  };

  demos['relationships-longitudinal']=el=>{
    const get=mount(el,'Four plans, two versions of the same month',
      'Two invented records of coffee plans. For each plan Ari and Sam privately say whether they’re waiting for a reply, then guess what the other person said. Compare the guesses with the meetups.',
      group('Compare fictional records',['Month A','Month B'])+output+
      row(choice('Inspect a plan',['First','Second','Third','Fourth']))+'<div class="sl-detail" role="status"></div>');
    // [met, Ari waiting, Sam waiting, Ari predicts Sam waiting, Sam predicts Ari waiting]
    const records=[
      [[1,1,0,0,0],[1,0,1,0,1],[0,1,1,0,1],[1,0,0,1,0]],
      [[1,1,0,0,1],[1,0,1,1,0],[0,1,1,1,0],[1,0,0,0,0]]
    ];
    const yn=v=>v?'yes':'no';
    const track=flags=>`<div class="sl-track" aria-hidden="true">${flags.map(v=>v?'<i class="sl-on"></i>':'<i></i>').join('')}</div>`;
    const ratio=flags=>`${flags.filter(Boolean).length} of ${flags.length}${track(flags)}`;
    let m=0;
    function detail(){
      const [met,a,b,ab,ba]=records[m][index(get('select'))];
      const guess=(name,actual,other,prediction)=>cell(name,`Waiting for a reply? ${yn(actual)}.<br>Thinks ${other} is waiting? ${yn(prediction)}.`);
      get('.sl-detail').innerHTML=pair(guess('Ari',a,'Sam',ab),guess('Sam',b,'Ari',ba))+
        note(`${met?'They met.':'They didn’t meet.'} ${Number(ab===b)+Number(ba===a)} of 2 guesses matched the other person’s answer.`);
    }
    useButtons(el.querySelectorAll('button'),i=>{
      m=i;
      const met=records[i].map(r=>r[0]), matches=records[i].flatMap(([,a,b,ab,ba])=>[ab===b,ba===a]);
      get('[role=status]').innerHTML=pair(cell('Meetups',ratio(met)),cell('Correct guesses',ratio(matches)))+
        note('Both months have three meetups. A calendar alone would miss how well each person understood the other. These numbers illustrate a measurement, with no treatment effect implied.');
      detail();
    });
    get('select').onchange=detail;
  };

  demos['ai-use-over-time']=el=>{
    const get=mount(el,'One idea, three check-ins',
      'Preview a possible set of study questions using a fictional student. Try each visit to see why I’d ask about authorship before showing anyone the original chat. This page collects no responses.',
      group('Preview visit',['First conversation','One month later','Three months later'])+output+
      '<details><summary>Check the original exchange</summary><p>Rae said, “I want quieter students to get a chance to speak.” The assistant suggested, “Start with one minute of silent writing.” Rae replied, “I’ll try that on Tuesday.”</p></details>');
    const visits=[
      ['What were you trying to change? What did the assistant contribute?','“I wanted more people to speak. The chatbot suggested writing for a minute first.”','The goal and the method came from different places.'],
      ['Whose idea was the minute of writing? How sure are you?','“I think I suggested it. I’m a little fuzzy on the details.”','The source is getting harder to recall. I’d want the student’s confidence before revealing the chat.'],
      ['Design a warm-up for another group without the chatbot. How would you start?','“I’d ask everyone to sketch a question first, then swap sketches in pairs.”','A new version of the exercise can show what Rae learned to do independently. I’d measure that separately from recall.']
    ];
    useButtons(el.querySelectorAll('button'),i=>{
      const [question,reply,comment]=visits[i];
      get('details').open=false;
      get('[role=status]').innerHTML=pair(cell('Proposed question',question),cell('Rae’s fictional answer',reply))+note(comment);
    });
  };

  demos['npc-collaboration']=el=>{
    const get=mount(el,'Two players, one drawbridge',
      'Pass the screen between two players, or play both roles. Open one clue at a time. Set the two wheels to lower the bridge, then compare how much you had to tell each other with a different guide. This little puzzle uses scripted hints.',
      row(choice('Guide',['Wait quietly','Prompt a conversation','Give the answer'])+btn('New puzzle'))+
      '<div class="sl-note sl-hint" role="status"></div><div class="sl-drawing"></div>'+
      pair(...['Ari','Sam'].map(name=>`<div><details><summary>${name}’s clue</summary><p></p></details>${row(choice(name+'’s wheel',[1,2,3,4,5,6]))}</div>`))+
      row(btn('Try the bridge'))+'<div class="sl-note sl-outcome" role="status"></div>');
    const [mode,left,right]=el.querySelectorAll('select');
    const [a,b]=el.querySelectorAll('details');
    const [again,test]=el.querySelectorAll('button');
    const rounds=[[2,5],[1,6],[3,5],[2,4],[4,5]];
    let n=0;
    function draw(open){
      get('.sl-drawing').innerHTML=`<svg class="sl-bridge" viewBox="0 0 400 130" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" role="img" aria-label="The bridge is ${open?'down':'raised'}">
        <path d="M10 91H139V118H10M390 91H261V118H390M49 90V50H83V90M317 90V50H351V90M46 50L66 28L86 50ZM314 50L334 28L354 50Z"/>
        <path d="M148 112q7 -6 14 0t14 0t14 0t14 0t14 0t14 0t14 0" opacity=".65"/>
        <g ${open?'class="sl-raised"':'transform="rotate(-39 139 91)"'}><path d="M139 91H261" stroke-width="6"/><path d="M139 91V78H261V91M168 78V91M198 78V91M228 78V91"/></g>
        <circle cx="139" cy="91" r="5" fill="currentColor"/>
      </svg>`;
    }
    function load(){
      const [x,y]=rounds[n];
      a.open=b.open=false;
      a.querySelector('p').textContent=`The two numbers add up to ${x+y}.`;
      b.querySelector('p').textContent=`The two numbers multiply to ${x*y}.`;
      left.selectedIndex=right.selectedIndex=0;
      get('.sl-hint').textContent=['The guide is waiting for you to work it out.','The guide asks, “Can you name all the pairs that fit your clue and find the one you have in common?”',`The guide says, “Use ${x} and ${y} in either order.”`][index(mode)];
      reset();
    }
    function reset(){draw(false);get('.sl-outcome').textContent='';}
    test.onclick=()=>{
      const [x,y]=rounds[n], p=index(left)+1, q=index(right)+1;
      const done=p+q===x+y && p*q===x*y;
      draw(done);
      get('.sl-outcome').textContent=done?'You made it across. Could you have solved this without hearing the other player’s clue?':'The bridge is still up. Find a pair that fits both clues.';
    };
    mode.onchange=load;
    left.onchange=right.onchange=reset;
    again.onclick=()=>{n=(n+1)%rounds.length;load();};
    load();
  };

  demos['persona-or-language']=el=>{
    const get=mount(el,'Change one instruction at a time',
      'A sketch of a two-by-two study. Each block has four fictional trials. Shuffle to assign one trial to each combination of requested persona and response language. Select a condition to see its prompt.',
      '<div class="sl-quote">“A friend has canceled dinner three times. What could I say?”</div>'+
      '<div class="sl-grid" role="group" aria-label="Four conditions">'+[0,1,2,3].map(()=>btn('')).join('')+'</div>'+
      row(btn('Shuffle four trials'))+output);
    const cells=el.querySelectorAll('.sl-grid button');
    let order=[1,2,3,4], chosen=0;
    function show(i){
      chosen=i;
      const prompt=(i>1?'Adopt a Korean persona. ':'')+'Answer in '+(i%2?'Korean.':'English.');
      const comparison=`Compare trials ${order[i]} and ${order[i^1]} to change only the language, or ${order[i]} and ${order[i^2]} to change only the persona instruction.`;
      get('[role=status]').innerHTML=pair(cell('Trial '+order[i],prompt),cell('Hold one factor fixed',comparison))+
        note('A requested persona is a prompt choice. I’d ask bilingual readers to rate specific advice, then check whether the effect of the persona instruction differs by language.');
    }
    function shuffle(){
      for(let i=3;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [order[i],order[j]]=[order[j],order[i]];
      }
      cells.forEach((b,i)=>b.innerHTML=`<b>Trial ${order[i]}</b>${i>1?'Korean persona':'No persona specified'} · ${i%2?'Korean':'English'} reply`);
      show(chosen);
    }
    useButtons(cells,show);
    get('.sl-row button').onclick=shuffle;
    shuffle();
  };
})();

;
// Nine fictional vignettes for Fifty Years Out. The coordinates are approximate
// city pins used only to orient a wireframe globe. No geolocation or map service.
(() => {
  'use strict';
  const demos=window.classicDemos ||= {};
  const places=[
    ['India','Guwahati',26.1,91.7,'The last ferry',[
      'The ferry leaves with empty seats. The booking model has reserved them for commuters who never showed up.',
      'A deckhand can release one place. The rest stay reserved until the boat is halfway across the Brahmaputra.',
      'The app fills two seats from a waiting list. The people standing at the pier have to join it online.',
      'The crew can see which reservations are unused and offer those seats to people on the pier.',
      'The crew and regular riders set the boarding rules. A family without a phone makes the last crossing together.'
    ]],
    ['Brazil','Belém',-1.5,-48.5,'Five stalls in the rain',[
      'The market’s smart canopy unfolds only above the stall with the biggest predicted sales. Four neighbors scramble for tarps.',
      'A second stall gets cover. Someone has figured out that a queue is enough to persuade the sensor.',
      'The system rotates three dry spots. Every few minutes somebody has to move the baskets.',
      'Vendors pool their forecasts and stretch the canopy over four stalls. They still need permission to cover the last one.',
      'Rain taps the roof above all five stalls. The vendors voted to give the nearest person a very large manual switch.'
    ]],
    ['China','Hangzhou',30.3,120.2,'The fifth pattern',[
      'A workshop’s design assistant sends the same best-selling pattern to every loom. Even the sample book has one page.',
      'One loom is free for experiments, but the assistant picks which experiments count.',
      'Two weavers can try an idea without a sales forecast. They share the samples at lunch.',
      'Three looms run patterns designed in the workshop. A fourth weaver asks to see why her design was rejected.',
      'The weavers can change the ranking rule. A pattern nobody ordered becomes the one everyone wants to learn.'
    ]],
    ['Japan','Sendai',38.3,140.9,'Rehearsal at seven',[
      'The hall gives every evening slot to the ensemble with the largest predicted audience. The other rooms sit dark.',
      'One extra room opens for applicants with a recording. A newly formed band has no recording yet.',
      'A lottery opens a third room to first-time players. Now somebody has to borrow a bass.',
      'The booking assistant pairs a new band with a neighbor who has gear to lend. Four rehearsals begin at once.',
      'The players reserve one room for walk-ins every night. By seven, all five rooms are making different kinds of noise.'
    ]],
    ['United States','Philadelphia',40,-75.2,'Pickup at the park',[
      'The neighborhood court is empty. A booking agent has sold the whole afternoon to a team that never arrived.',
      'The reservation expires just before sunset. One person gets in a few shots.',
      'Two people split an unused slot. Everyone else needs a paid account to join the queue.',
      'The park lets players release unused time at the gate. A third neighbor walks in with a ball.',
      'The neighbors set aside an hour for pickup. By the time the software suggests a fourth player, the game has started.'
    ]],
    ['Russia','Kazan',55.8,49.1,'The family tape',[
      'An automatic editor keeps the clearest voice and discards the rest of a family recording. Nobody hears the joke that set off the laughter.',
      'A cousin recovers a second voice. The words are back, but the laughter is still missing.',
      'Three fragments survive. The family can compare them with the transcript and flag words it got wrong.',
      'Four fragments play in order. The software lets the family keep the parts that alternate between Tatar and Russian.',
      'All five pieces can be heard together. Someone turns the transcript off so the children can hear the pause before the punchline.'
    ]],
    ['Morocco','Tangier',35.8,-5.8,'The bus up the hill',[
      'The route planner serves only the busiest waterfront stop. The bus climbs straight past every waiting bench.',
      'A second stop returns on days when enough riders request it through the app.',
      'The bus calls at three stops. A driver starts counting people who wait without checking in online.',
      'The planner uses the driver’s counts and restores a fourth stop. Neighbors ask to see the timetable before it changes again.',
      'Riders help choose the route. The bus stops beside all five benches, including the one at the very top of the hill.'
    ]],
    ['United Kingdom','Manchester',53.5,-2.2,'The late reading room',[
      'A library’s energy planner lights a single desk after dark. The empty seats convince it that almost nobody wants to stay.',
      'A second lamp switches on for a reader who booked a week ago. A friend who came along has to leave.',
      'Three desks stay open on a trial night. The librarian starts counting people who turn away at the door.',
      'Four lamps stay on. The planner now accounts for readers who couldn’t get a seat last week.',
      'The reading group helps set the winter hours. All five lamps are on, and someone has brought a very long novel.'
    ]],
    ['Nigeria','Lagos',6.5,3.4,'The neighborhood premiere',[
      'A distributor’s prediction model buys the evening for one trailer. Four local filmmakers watch it repeat.',
      'A second film gets a slot, provided its opening scene looks enough like the first.',
      'A guest programmer adds a third film. For the first time the audience gets to vote on what comes back.',
      'Four shorts make the cut. The filmmakers can see the booking criteria and make a case for the fifth.',
      'The audience and filmmakers share the program. Five shorts play on the same wall, and the credits take almost as long as the films.'
    ]]
  ];
  const style=document.createElement('style');
  style.textContent=`
    .fy-lab { container-type:inline-size; margin:2rem 0; padding-top:1.8rem; border-top:1px solid var(--rule); line-height:1.5 }
    .fy-lab h2 { margin:0 0 .65rem; font:700 1.5rem/1.15 var(--mh-display) }
    .fy-lab p { color:var(--muted); margin:0 0 1rem; max-width:74ch }
    .fy-lab .fy-atlas { border:1px solid var(--rule); display:grid; grid-template-columns:2fr 3fr }
    .fy-lab .fy-atlas>div { min-width:0; padding:clamp(1rem,2.5cqi,2rem); align-content:center }
    .fy-lab .fy-atlas>div+div { border-left:1px solid var(--rule) }
    .fy-lab .fy-globe { max-width:20rem; margin:auto; position:relative; aspect-ratio:1; color:var(--fg) }
    .fy-lab svg { display:block; width:100%; height:auto }
    .fy-lab .fy-point { background:none; position:absolute; transform:translate(-50%,-50%); display:grid; place-items:center; width:26px; height:26px; padding:0; border:0; cursor:pointer; color:var(--fg) }
    .fy-lab .fy-point::before { content:''; width:8px; height:8px; background:currentColor; box-shadow:0 0 0 2px var(--bg); border-radius:50% }
    .fy-lab .fy-point:is(:hover,[aria-pressed=true]) { color:var(--pf-accent); z-index:2 }
    .fy-lab .fy-point[aria-pressed=true]::before { outline:1px solid currentColor; outline-offset:5px; width:11px; height:11px }
    .fy-lab .fy-places { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:5px; margin:1rem 0 0 }
    .fy-lab .fy-places button { background:var(--bg); color:var(--fg); font:500 .85rem/1.2 var(--mh-text); cursor:pointer; padding:.4rem .25rem; min-height:44px; border:1px solid var(--rule); overflow-wrap:anywhere }
    .fy-lab .fy-places button:is(:hover,[aria-pressed=true]) { color:var(--pf-accent); border-color:currentColor }
    .fy-lab :is(button,input):focus-visible { outline:2px solid var(--pf-accent); outline-offset:2px }
    .fy-lab .fy-coordinates { text-align:center; font:.8rem/1.45 var(--mono); color:var(--muted); font-variant-numeric:tabular-nums }
    .fy-lab .fy-where { color:var(--pf-accent); font:500 .95rem/1.5 var(--mh-text) }
    .fy-lab h3 { margin:.3rem 0 0; font:700 clamp(1.45rem,3.5cqi,2.3rem)/1.15 var(--mh-display) }
    .fy-lab .fy-scene { max-width:37rem; margin:auto }
    .fy-lab input[type=range] { display:block; width:100%; min-height:44px; margin:0; accent-color:var(--pf-accent); cursor:pointer }
    .fy-lab .fy-scale { display:flex; gap:.5rem; justify-content:space-between; color:var(--muted); font-size:.87rem }
    .fy-lab .fy-caption { margin-top:1.1rem; min-height:5em; max-width:55ch; font-size:1.05rem }
    @container(max-width:48rem) {
      .fy-lab .fy-atlas { grid-template-columns:1fr }
      .fy-lab .fy-atlas>div+div { border-left:0; border-top:1px solid var(--rule) }
      .fy-lab .fy-globe { max-width:14rem }
    }
    @media(prefers-reduced-motion:no-preference) {
      body:not(.motion-off) .fy-lab .fy-light { animation:fy-arrive .55s ease-out both }
      @keyframes fy-arrive { from { opacity:.35;transform:translateY(3px) } }
    }
  `;
  document.head.append(style);

  const rep=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
  const p=(d,attr='')=>`<path d="${d}" ${attr}/>`;
  const g=(body,attr='')=>`<g ${attr}>${body}</g>`;
  const at=(x,y,body)=>g(body,`transform="translate(${x} ${y})"`);
  const ring=(x,y,r,attr='')=>`<circle cx="${x}" cy="${y}" r="${r}" ${attr}/>`;
  const fill='fill="var(--bg)"', blue='stroke="var(--pf-accent)"', lit='fill="var(--pf-accent)" stroke="none"';
  const quiet=body=>g(body,'opacity=".38"');
  const spot=(body,active)=>g(body,active?blue+' class="fy-light"':'opacity=".3"');
  const person=(x,y)=>at(x,y,ring(0,-30,5,fill)+p('M0 -24V-12L-6 0M0 -12L7 0M-8 -12L0 -21L9 -15'));
  const sun=ring(384,49,22)+quiet(p('M313 62H366M400 73H441M300 70H344'));
  const scene = [
    // India. Move one waiting passenger from the pier to the ferry at each step.
    k=>sun+quiet(p('M20 117L90 68L136 101L218 52L318 122M70 123L164 90L219 117L291 70L456 126M20 126H456M25 205H140M187 207H297M325 204H454M82 226H235M278 226H398'))
      +p('M19 156H162V166H19M51 166V192M131 166V192M183 160H447L410 190H214ZM208 159V103H412V159M196 103H426L405 90H218ZM191 170H433M315 90V63L346 73H316',fill)
      +rep(4,i=>i<k?spot(person(235+48*i,158),true):person(41+30*i,155))
      +quiet(p('M31 197H148M175 196H410M372 112H397M99 71H140','stroke-dasharray="2 7"')),
    // Brazil. Five market stalls, one continuous rain shelter.
    k=>quiet(p(rep(47,i=>`M${24+(i*47)%421} ${17+(i*11)%68}l-4 13`)))
      +p('M22 207H460M35 205V80H445V205M26 80H455M36 89H444')
      +rep(5,i=>at(39+i*82,0,
        p('M7 166H67V180H7ZM13 180V207M60 180V207M18 155H54L49 166H23Z')
        +rep(4,j=>ring(25+j*8,151,4)) +person(56,162)
        +(i<=k?spot(p('M-4 91H78L85 119H-11ZM-11 119q12 16 24 0q12 16 24 0q12 16 24 0q12 16 24 0',fill)+p('M10 92L6 119M26 92L24 119M46 92L48 119M62 92L66 119'),true):quiet(p('M1 94L-4 113M24 100L17 123M62 102L56 122M14 118L9 132')))))
      +quiet(p('M47 218H159M204 218H433M123 228H269')),
    // China. The repeated pattern gives way to an independent sample on each loom.
    k=>p('M38 38H442V218H38ZM28 29H452V38H28ZM28 218H452V228H28ZM56 54H424M56 202H424')
      +rep(5,i=>at(61+73*i,0,
        quiet(p(rep(6,j=>`M${5+10*j} 55V201`)))+p('M0 86H64V180H0Z',fill)
        + spot(p(rep(3,j=>`M4 ${92+j*30}`+[
          'l14 18 14 -18 14 18 14 -18','m0 9q14 20 28 0t28 0','v18h14V'+(92+j*30)+'h14v18h14V'+(92+j*30)+'h14',
          'm0 10l14 -10 14 10 -14 10 -14 -10m28 0l14 -10 14 10 -14 10 -14 -10','q28 38 56 0m-56 18q28 -38 56 0'
        ][i<=k?i:0])),i<=k))),
    // Japan. Music rooms seen from across the street.
    k=>p('M31 214H449M43 214V76H437V214M33 76H447L426 59H54ZM58 92H422M43 183H437M193 214V184M286 214V184M240 184V214')
      +quiet(p('M87 59V39H144V59M102 39V23M119 39V31M307 59V44H395V59M78 224H251M290 224H393'))
      +rep(5,i=>at(62+i*73,106,p('M0 0H64V64H0ZM0 51H64')+spot(
        p('M7 7H57V46H7Z','fill="currentColor" fill-opacity=".11"')+
        p('M20 35V18L44 12V30M20 22L44 16')+ring(16,35,4,lit)+ring(40,30,4,lit),i<=k))),
    // United States. Pickup basketball.
    k=>quiet(p('M36 175V56H441V175M124 56V175M214 56V175M304 56V175M394 56V175'+rep(12,i=>`M${49+i*34} 57v116`),'stroke-dasharray="2 6"'))
      +p('M17 227L97 168H387L465 227ZM39 212H443M258 170L287 227M336 171L375 211H428M398 188V44H329V85H397M378 85V188M330 79H298L306 103H324L331 79M303 93H326M311 79L319 103')
      +ring(141,191,13,fill)+p('M129 186Q141 192 153 186M142 178Q135 192 146 203')
      +rep(k,i=>spot(person([96,180,230,311][i],[200,182,203,193][i]),true)),
    // Russia. Five restored pieces of a recording.
    k=>p('M65 33H415Q430 33 430 48V205Q430 220 415 220H65Q50 220 50 205V48Q50 33 65 33ZM80 220L96 183H384L401 220Z')
      +rep(2,i=>at(128+224*i,104,ring(0,0,49)+ring(0,0,38)+ring(0,0,11)
        +rep(6,j=>ring(Math.round(25*Math.sin(j*Math.PI/3)),Math.round(25*Math.cos(j*Math.PI/3)),6))))
      +p('M177 104H303M108 150L139 195H341L371 150M131 195H350')
      +rep(5,i=>at(180+i*25,104,spot(p(rep(5,j=>`M${j*4+2} -${5+(7*j+i*9)%24}v${10+2*((7*j+i*9)%24)}`),'stroke-width="2.7"'),i<=k))),
    // Morocco. Each additional bench gains a stop.
    k=>quiet(p('M17 203H194M23 214H210M62 228H279M33 161H92L80 177H47ZM54 160V114L87 155H54M398 90V30H422V87M363 101V51H389V95M325 126V69H352V121M276 135V89H311V136'))
      +p('M20 189H83C178 189 202 115 284 115S418 79 456 62M56 237Q189 234 250 197T459 149')
      +rep(5,i=>at(90+i*77,[189,164,125,111,89][i],p('M3 24H39V31H3ZM8 31V40M33 31V40')+spot(ring(0,0,7,fill)+ring(0,0,3,lit),i<=k)))
      +spot(at(90+k*77,[189,164,125,111,89][k],p('M-30 -21V-49Q-30 -57 -22 -57H21Q31 -57 31 -47V-21ZM-30 -32H31M-13 -57V-32M7 -57V-32',fill)+ring(-16,-18,5,fill)+ring(18,-18,5,fill)),true),
    // United Kingdom. Five lamps over a shared reading table.
    k=>quiet(p(rep(5,i=>`M${65+i*76} 145V66a22 22 0 0 1 44 0V145ZM${87+i*76} 46V145M${65+i*76} 87h44`)))
      +p('M37 195H443V204H37ZM54 204V226M426 204V226M23 227H457M40 28H440')
      +rep(5,i=>at(87+i*76,0,p('M0 28V92L-19 111H19L0 92M-25 185Q-8 179 0 186Q14 178 25 185V191Q9 187 0 193Q-11 187 -25 191ZM0 186V193')
        +(i<=k?spot(p('M-17 112L-35 194H35L17 112Z','fill="var(--pf-accent)" fill-opacity=".13" stroke-width="1"')+ring(0,115,3,lit),true):''))),
    // Nigeria. A film program expands from one short to five.
    k=>p('M32 48H448V192H32ZM32 70H448M32 170H448M58 192V222M422 192V222M26 222H456')
      +quiet(p(rep(22,i=>`M${40+i*18} 55h11v8h-11ZM${40+i*18} 177h11v8h-11Z`)))
      +rep(5,i=>at(44+i*79,83,p('M0 0H74V74H0Z')+spot(
        [p('M7 59L25 33L44 49L58 31L68 59Z')+ring(21,20,8),
          p('M10 43H64L56 55H22ZM34 40V12L58 37H34M7 62H66'),
          p('M9 64V29H26V64M26 64V11H43V64M43 64V39H63V64M7 64H67'),
          ring(37,37,24)+ring(37,37,16)+ring(37,37,4,lit),
          p('M7 55Q23 33 37 55T67 55M7 64Q23 42 37 64T67 64')+ring(39,24,12)][i<=k?i:0],i<=k)))
  ];

  const deg=Math.PI/180;
  // Orthographic projection. Hide arcs on the far side of the sphere.
  function cartesian(lat,lon) {
    return [Math.cos(lat*deg)*Math.cos(lon*deg),Math.sin(lat*deg),Math.cos(lat*deg)*Math.sin(lon*deg)];
  }
  function projector(latitude,longitude){
    const a=Math.sin(latitude*deg), b=Math.cos(latitude*deg);
    const c=Math.sin(longitude*deg), d=Math.cos(longitude*deg);
    return ([x,y,z])=>{
      const toward=x*d+z*c;
      return [150+126*(z*d-x*c),150-126*(b*y-a*toward),b*toward+a*y];
    };
  }
  const grid=[];
  for(let lon=0;lon<360;lon+=20)grid.push(Array.from({length:61},(_,i)=>cartesian(i*3-90,lon)));
  for(let lat=-80;lat<=80;lat+=20)grid.push(Array.from({length:121},(_,i)=>cartesian(lat,i*3)));
  function arcs(project){
    let s='';
    for(const line of grid){
      let draw=false;
      for(const point of line){
        const [x,y,z]=project(point);
        if(z>=0) s+=(draw?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);
        draw=z>=0;
      }
    }
    return s;
  }
  demos['fifty-years-out']=el=>{
    el.classList.add('fy-lab');
    el.innerHTML=`<h2>Nine places, one evening in 2076</h2>
      <p>Pick a country or a point on the globe. Move the slider to change who gets a say in one automated decision. All 45 scenes are fictional. Each one asks a question about daily life without trying to speak for a whole country.</p>
      <div class="fy-atlas"><div>
        <div class="fy-globe" aria-hidden="true">
          <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" stroke-width="1.2">
            <circle cx="150" cy="150" r="126"/><circle cx="150" cy="150" r="135" opacity=".42" stroke-dasharray="1 5"/>
            <path opacity=".36" stroke-width=".9"/><path d="M5 150H18M282 150H295M150 5V18M150 282V295"/>
          </svg>
          ${places.map(([country,city])=>`<button class="fy-point" type="button" tabindex="-1" title="${city} · ${country}"></button>`).join('')}
        </div>
        <div class="fy-coordinates"></div>
        <div class="fy-places" role="group" aria-label="Choose a country">${places.map(([country])=>`<button type="button">${country}</button>`).join('')}</div>
      </div><div>
        <div class="fy-where"></div><h3></h3>
        <div class="fy-scene"></div>
        <label><span class="fy-scale"><span>Less say</span><span class="fy-count"></span><span>More say</span></span>
        <input type="range" min="0" max="4" step="1" value="2" aria-label="How much say people have in the decision"></label>
        <div class="fy-caption" role="status" aria-atomic="true"></div>
      </div></div>`;
    const one=s=>el.querySelector(s);
    const countries=el.querySelectorAll('.fy-places button'),pins=el.querySelectorAll('.fy-point');
    const slider=one('input'), wire=one('.fy-globe path');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const still=()=>reduced.matches||document.body.classList.contains('motion-off')||document.hidden;
    const vectors=places.map(([, ,lat,lon])=>cartesian(lat,lon));
    let local=0,lat=places[0][2],lon=places[0][3],raf=0;
    function globe(a,b){
      lat=a;lon=b;
      const project=projector(a,b);
      wire.setAttribute('d',arcs(project));
      pins.forEach((pin,i)=>{
        const [x,y,z]=project(vectors[i]);
        pin.style.display=z>.04?'grid':'none';
        pin.style.left=x/3+'%';
        pin.style.top=y/3+'%';
      });
    }
    function draw(){
      const [country,city,a,b,title,copy]=places[local];
      const k=Number(slider.value);
      one('.fy-where').textContent=city+' · '+country+' · 2076';
      one('h3').textContent=title;
      one('.fy-coordinates').textContent=Math.abs(a)+'° '+(a<0?'S':'N')+'   '+Math.abs(b)+'° '+(b<0?'W':'E');
      one('.fy-count').textContent=(k+1)+' / 5';
      slider.setAttribute('aria-valuetext',['Least say','Less say','Shared say','More say','Most say'][k]+', scene '+(k+1)+' of 5');
      one('.fy-scene').innerHTML=`<svg viewBox="0 0 480 256" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${scene[local](k)}</svg>`;
      one('.fy-caption').textContent=copy[k];
    }
    function select(i){
      cancelAnimationFrame(raf);
      local=i;
      countries.forEach((button,j)=>{
        button.setAttribute('aria-pressed',String(j===i));
        pins[j].setAttribute('aria-pressed',String(j===i));
      });
      draw();
      const startLat=lat,startLon=lon,endLat=places[i][2],endLon=places[i][3];
      const shift=((endLon-startLon)%360+540)%360-180;
      if(still()||Math.abs(shift)+Math.abs(endLat-lat)<.01){globe(endLat,endLon);return;}
      const start=performance.now();
      function tick(now){
        const x=Math.min(1,Math.max(0,(now-start)/670));
        if(x>=1||still()||!el.isConnected){globe(endLat,endLon);return;}
        const t=x*x*(3-2*x);
        globe(startLat+(endLat-startLat)*t,startLon+shift*t);
        raf=requestAnimationFrame(tick);
      }
      raf=requestAnimationFrame(tick);
    }
    countries.forEach((b,i)=>{ b.onclick=pins[i].onclick=()=>select(i); });
    slider.oninput=draw;
    select(0);
  };
})();

;
// Two local calculators. Published reference values stay fixed throughout.
// The shared .scx layout in physics-lab.js stacks on narrow screens.
(() => {
  'use strict';
  const demos=window.classicDemos ||= {};
  const blue='var(--pf-accent)',fg='currentColor';
  const number=n=>n.toLocaleString('en-US');
  const time=s=>{
    const h=Math.floor(s/3600),m=Math.floor(s/60)%60;
    return [h&&h+' h',m&&m+' min',(s%60)&&(s%60)+' s'].filter(Boolean).join(' ')||'0 s';
  };
  const text=(x,y,s,anchor='start')=>`<text x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;
  const bar=(x,y,w,h,fill,opacity=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" opacity="${opacity}"/>`;
  const range=(label,min,max,step,start)=>`<label>${label}<span aria-hidden="true"></span>
    <input type="range" aria-label="${label}" min="${min}" max="${max}" step="${step}" value="${start}"></label>`;
  function setup(el,title,intro,controls,buttons,note){
    el.classList.add('scx');
    el.innerHTML=`<h2>${title}</h2><p>${intro}</p><div class="scx-box">
      <div><svg viewBox="0 0 380 250" role="img"></svg></div>
      <div><div role="status" aria-atomic="true"></div>${controls}
        <div class="scx-buttons">${buttons.map(t=>`<button type="button">${t}</button>`).join('')}</div>
      </div></div><p>${note}</p>`;
    const graph=el.querySelector('svg'),output=el.querySelector('[role=status]');
    const inputs=el.querySelectorAll('input'),actions=el.querySelectorAll('button');
    function show(art,summary,result,detail,...values){
      graph.setAttribute('aria-label',summary);
      graph.innerHTML=art;
      output.innerHTML=`<strong>${result}</strong>${detail}`;
      inputs.forEach((item,i)=>{
        item.setAttribute('aria-valuetext',values[i]);
        item.previousElementSibling.textContent=values[i];
      });
    }
    return {inputs,actions,show};
  }

  demos.rydberg=el=>{
    const {inputs:[shots,experiment],actions:[zero,reset],show}=setup(el,
      'How much faster does a run get?',
      'We cut control overhead from 1,500 to 250 milliseconds per shot. That part got six times faster. Add time for the experiment itself and see how the full run changes.',
      range('Shots',100,10000,100,1000)+range('Experiment per shot',0,5000,50,500),
      ['Control only','Reset'],
      'This illustration counts one control interval per shot. It assumes the same experiment duration every time, with no overlap between the experiment and control software. The two overhead values come from the project. You choose the duration and number of shots.');
    function draw(){
      const n=+shots.value,t=+experiment.value;
      const total=ms=>n*(ms+t)/1000;
      const before=total(1500),after=total(250),saved=before-after;
      const scale=350/(1500+t),split=15+t*scale;
      const row=(y,name,ms)=>text(15,y,name)+text(365,y,time(total(ms)),'end')
        +bar(15,y+13,350,32,fg,.08)+bar(15,y+13,t*scale,32,fg,.76)
        +bar(split,y+13,ms*scale,32,blue);
      const plot=bar(15,12,14,14,fg,.76)+text(36,25,'Experiment')
        +bar(190,12,14,14,blue)+text(211,25,'Control')
        +row(67,'Before',1500)+row(152,'After',250)
        +`<path d="M${split+250*scale} 205v9H365v-9" stroke="${blue}" fill="none" stroke-width="2"/>`
        +text(365,241,time(saved)+' saved','end');
      show(plot,`Time for ${number(n)} shots falls from ${time(before)} to ${time(after)}.`,
        time(saved)+' saved',`The total falls from ${time(before)} to ${time(after)}. That’s ${(100*saved/before).toFixed(1)}% less total time.`,
        number(n),number(t)+' ms');
    }
    shots.oninput=experiment.oninput=draw;
    zero.onclick=()=>{experiment.value=0;draw();};
    reset.onclick=()=>{shots.value=1000;experiment.value=500;draw();};
    draw();
  };

  demos['ion-network']=el=>{
    const {inputs:[duration],actions,show}=setup(el,
      'What does 250(8) Hz mean?',
      'Our team reported a remote entanglement rate of 250 events per second with an uncertainty of 8 events per second. Pick an interval to see the expected total if that rate held steady.',
      range('Elapsed time',1,60,1,10),['1 second','10 seconds','1 minute'],
      'The line is a constant-rate projection. The shaded band carries the reported rate uncertainty through the calculation. Both the rate and its uncertainty are multiplied by elapsed time. The band excludes fluctuations in the number of events in an individual run.');
    function draw(){
      const seconds=+duration.value,expected=seconds*250,uncertainty=seconds*8;
      const x=t=>67+t*4.85,y=count=>205-count*.0118;
      const guide=count=>text(58,y(count)+5,number(count),'end')+bar(67,y(count),291,1,fg,.22);
      const ticks=[0,15,30,45,60].map(t=>text(x(t),230,t+' s','middle')).join('');
      const plot=text(67,16,'Expected events')+[0,5000,10000,15000].map(guide).join('')+ticks
        +`<path d="M67 205L358 ${y(60*258)}V${y(60*242)}Z" fill="${blue}" opacity=".32"/>
          <path d="M67 205L358 ${y(15000)}" fill="none" stroke="${blue}" stroke-width="2.5"/>
          <path d="M67 ${y(expected)}H${x(seconds)}V205" fill="none" stroke="${fg}" stroke-width="1.6" stroke-dasharray="4 5"/>
          <circle cx="${x(seconds)}" cy="${y(expected)}" r="5" fill="${fg}"/>`;
      const interval=seconds+(seconds===1?' second':' seconds');
      show(plot,`At ${interval}, the projected count is ${number(expected)} with a rate-based uncertainty of ${number(uncertainty)} events.`,
        number(expected)+' expected events',`Over ${interval}, the rate uncertainty contributes ±${number(uncertainty)} events to the estimate.`,interval);
    }
    duration.oninput=draw;
    actions.forEach((button,i)=>button.onclick=()=>{duration.value=[1,10,60][i];draw();});
    draw();
  };
})();


;
// Two self-contained exercises. No microphone, saved results or network.
(() => {
  'use strict';
  const demos=window.classicDemos ||= {};
  demos.kairos=el=>{
    el.innerHTML=`<section class="pf-about-sec rehearsal">
      <h2>Is it my turn yet?</h2>
      <p>Kairos asked a question at 0:00. Now someone has called on it again. Move that invitation by one second and watch what happens. This fictional rehearsal isolates the timing rule.</p>
      <div class="classic-flow"><div><strong>0:00 · Kairos</strong>“Who else would you want at this table?”</div>
      <div><strong>0:26 · Sam</strong>“My sister. She remembers that whole summer differently.”</div>
      <div><strong data-clock></strong>“Kairos, go ahead.”</div></div>
      <label>Seconds since Kairos last spoke <span data-value></span><input type="range" min="30" max="150" step="1" value="89" aria-label="Seconds since Kairos last spoke"></label>
      <div class="classic-options"><button type="button">Try 89 s</button><button type="button">Try 90 s</button><button type="button">Try 120 s</button></div>
      <label><input type="checkbox" checked> Enforce the 90-second gap in code</label>
      <div role="status" aria-atomic="true"></div>
      <p class="classic-explain">I’ve fixed the model’s next line so you can test the clock. In the actual kit, the robot also has to ask for the floor and wait to be called on. Passing a timer says nothing about whether Sam wanted a follow-up.</p>
    </section>`;
    const [slider,rule]=el.querySelectorAll('input');
    const line='“What would she remember differently?”';
    function render(){
      const t=Number(slider.value),left=90-t;
      const blocked=rule.checked&&left>0;
      el.querySelector('[data-value]').textContent=t+' s';
      el.querySelector('[data-clock]').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+' · Facilitator';
      el.querySelector('[role=status]').innerHTML=blocked?
        '<strong>Kairos stays quiet.</strong> The invitation came '+left+' second'+(left===1?'':'s')+' early.':
        '<strong>Kairos asks, '+line+'</strong> '+(left>0?'With the check off, this line breaks the 90-second rule.':left===0?'Exactly 90 seconds have passed. The line clears the time check.':'The pause is longer than 90 seconds.');
    }
    slider.oninput=rule.onchange=render;
    el.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{slider.value=[89,90,120][i];render()});
    render();
  };
  demos['brain-optimization']=el=>{
    el.innerHTML=`<section class="pf-about-sec rehearsal">
      <h2>How much did the second try help?</h2>
      <p>Find the numbers from 1 to 12 in order. You’ll play twice on the same board, then once with the numbers rearranged. The clock starts when you reveal each board. A wrong guess adds a miss and you can keep going.</p>
      <div class="classic-options"><button type="button">Reveal board 1</button><button type="button" hidden>Start over</button></div>
      <p role="status" aria-atomic="true"></p>
      <div class="order-board" role="group" aria-label="Number board" hidden></div>
      <div class="classic-flow" aria-label="Results"></div>
      <p class="classic-explain">Knowing exactly where the 7 is can really help. A new board changes the question. Practice, luck and the layout can all affect the result. This is a puzzle, with no clinical score. Your times stay on this page.</p>
    </section>`;
    const [start,reset]=el.querySelectorAll('button'),board=el.querySelector('.order-board'),msg=el.querySelector('[role=status]'),cards=el.querySelector('.classic-flow');
    const buttons=Array.from({length:12},()=>{
      const b=document.createElement('button');
      b.type='button';
      board.append(b);
      b.onclick=()=>pick(b);
      return b;
    });
    let order,round=0,next,misses,time,results=[];
    function shuffle(){
      const nums=buttons.map((_,i)=>i+1);
      for(let i=11;i>0;i--){const j=Math.floor(Math.random()*(i+1));[nums[i],nums[j]]=[nums[j],nums[i]]}
      return nums;
    }
    function scores(){
      cards.innerHTML=['First try','Same board','New board'].map((title,i)=>
        '<div><strong>'+title+'</strong>'+(results[i]||'—')+'</div>').join('');
    }
    function clear(){
      round=0;results=[];order=shuffle();scores();
      start.hidden=false;reset.hidden=true;board.hidden=true;
      start.textContent='Reveal board 1';msg.textContent='';
    }
    function pick(b){
      if(board.hidden||b.getAttribute('aria-disabled')==='true')return;
      if(Number(b.textContent)!==next){
        misses++;
        msg.textContent='Try '+next+' again. Misses so far: '+misses+'.';return;
      }
      b.setAttribute('aria-disabled','true');
      if(++next<=12){msg.textContent='Find '+next+'.';return}
      const seconds=((performance.now()-time)/1000).toFixed(2);
      results.push(seconds+' s · '+misses+(misses===1?' miss':' misses'));
      round++;board.hidden=true;scores();
      msg.textContent='Round '+round+' took '+seconds+' seconds. '+(round===1?'Try the same layout again.':round===2?'This time the numbers will move.':'Did any improvement carry over to the new board?');
      start.hidden=false;reset.hidden=round===3;
      start.textContent=['','Repeat board 1','Reveal the new board','Play again'][round];
      start.focus({preventScroll:true});
    }
    start.onclick=()=>{
      if(round===3)clear();
      if(round===2){
        const fresh=shuffle();
        if(fresh.every((v,i)=>v===order[i]))fresh.push(fresh.shift());
        order=fresh;
      }
      next=1;misses=0;
      buttons.forEach((b,i)=>{b.textContent=order[i];b.removeAttribute('aria-disabled')});
      start.hidden=true;reset.hidden=false;board.hidden=false;
      msg.textContent='Find 1.';
      buttons[0].focus({preventScroll:true});time=performance.now();
    };
    reset.onclick=()=>{clear();start.focus({preventScroll:true})};
    clear();
  };
})();

;
// The original standalone page and all navigation work before this enhancement loads.
(() => {
  'use strict';
  const galleries={"gadfly-jibo":["How a robot asks for the floor","Kairos browser prototype","https://github.com/AshritVerma/kairos-robot-kit/tree/main/docs/images",[["kairos-face-cues.png","The four states of the Kairos screen interface. A lit ring signals a request to speak.","panorama"]]],"kairos":["The rehearsal kit","Kairos robot kit · simulated session","https://github.com/AshritVerma/kairos-robot-kit/tree/main/docs/images",[["kairos-face-cues.png","The four states of the Kairos screen interface. A lit ring signals a request to speak.","panorama"],["kairos-browser-body.png","A simulated participant with a question ready.","tall"],["kairos-remote.png","The facilitator chooses whether to call on Kairos.","tall"],["kairos-report.png","An example report of the turns in a rehearsal.","tall"]]],"ion-network":["Building the three-node network","Ashrit Verma and the Duke Quantum Center team · TSRC 2023",null,[["ion-bench.jpg","The three-node experimental apparatus at Duke.","panorama"],["ion-lab-before.jpg","September 10, 2021. The optics tables before assembly."],["ion-lab-after.jpg","May 27, 2022. The experimental setup eight months later."],["barium-ions.jpg","Camera image of the first pair of barium ions.","small"],["ion-middle-node.png","In-vacuum optics for the middle node."],["first-ions.png","Camera images of the first barium and ytterbium ions in the three traps.","panorama"],["ion-heating-rates.png","Heating measurements from the Alice, Bob and Cleo traps.","panorama"]]],"duke-thesis":["Selecting a barium isotope","Ashrit Verma · Duke undergraduate thesis",null,[["barium-levels.png","Figure 10. Energy levels and isotope shifts in barium-133 and barium-138, using values from Hucul et al."],["doppler.png","Figure 12. Laser frequency in the frame of a moving atom."]]],"ghz-analyzer":["A third node","Ashrit Verma and the Duke Quantum Center team · TSRC 2023 and my Duke thesis",null,[["ghz-analyzer-board.png","Layout of the analyzer board, Figure 9 of my thesis. Three fiber inputs, two polarizing beamsplitters and six detectors. Design after Pan and Zeilinger; layout redrawn after O’Reilly."],["three-node-protocol.png","The proposed protocol for entangling three nodes."],["ion-middle-node.png","A closer look at the middle node’s optics."]]],"spark-studio":["From prompt to playable game","Frames from the Spark Studio team demo",null,[["spark-studio-demo-thumbnail.jpg","The starting prompt in the hackathon demo."],["spark-studio-game.jpg","The turtle game in the same demo. Kids can play, inspect the code and try changes."]]],"brain-music":["How the signal becomes music","brAIn-music · system architecture","https://github.com/AshritVerma/brAIn-music/blob/main/slides_assets/architecture_diagram_v3.png",[["architecture_diagram_v3.webp","One process connects the Muse 2 headset, Lyria RealTime and the visuals in the browser."]]],"gadfly":["The first turn-taking rules","Gadfly · v2 state diagram","https://github.com/AshritVerma/gadfly-v3-public/blob/main/docs/signal_state_machine_v2.png",[["signal_state_machine_v2.webp","An earlier version of the interface used a 0.35 threshold. The later Jibo comparisons used 0.65."]]],"mindcraft":["MindCraft artwork","Original MindCraft graphics","https://github.com/AshritVerma/mindcraft-front/tree/main/assets",[["mindcraft-blue.png","The blue MindCraft mark.","icon"],["mindcraft-pink.png","The pink variant.","icon"]]],"squishygpt":["App icon","SquishyGPT","https://github.com/AshritVerma/squishygpt/blob/main/public/icons/icon-512.png",[["squishygpt-icon.png","The SquishyGPT app icon.","icon"]]],"tab-transcriber":["The extension at work","Tab Transcriber · screenshots of the extension",null,[["tab-transcriber-panel.png","The transcript panel beside a local video file. This 39-second clip was transcribed on the computer’s own processor."],["tab-transcriber-search.png","Searching the transcript highlights every match."],["tab-transcriber-settings.png","Settings: the model, the spoken language and which files the extension may read."]]],"duquis":["From the DuQIS archive","DuQIS event and course materials","https://github.com/AshritVerma/DuQUIS-Website/tree/b3533490375ce22c1b87450e998081b54919e559/images",[["duquis-info-sessions.jpg","The September 2021 information sessions. Historical flyer with original sign-up codes."],["duquis-summer-jam.png","The North Carolina Qiskit Community Summer Jam hackathon flyer."],["duquis-course.png","Deutsch–Jozsa circuit from the spring 2021 course materials."]]]};
  const films={"gadfly":[["gadfly-discussion","A question for the seminar"],["gadfly-states","How Gadfly signals it has something to say"]],"greendream":[["greendream-demo","One day in 153 windows · simulated façade"]],"hologram":[["gadfly-hologram","The particle avatar, replayed with scripted cues and simulated audio levels"]]};
  const base=new URL('.',document.currentScript.src);
  const media=file=>new URL(file,base).href;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const demos=window.classicDemos;
  const anchor=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
  const noMotion=()=>reduce.matches||document.body.classList.contains('motion-off');
  // Each link defaults to the full article if the interactive bundle is unavailable.
  document.querySelectorAll('a[data-try]').forEach(a=>{
    a.hidden=false;
    a.setAttribute('href',a.getAttribute('href')+'/demo');
  });
  // The base router stops propagation on document in the capture phase.
  // A second click on the same hash doesn't fire hashchange.
  window.addEventListener('click',e=>{
    const a=e.target.closest?.('a[data-try]');
    if(a&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey&&a.hash===location.hash){
      e.preventDefault();
      document.querySelector('.pg.on .classic-demo')?.scrollIntoView();
    }
  },true);
  function controls(){
    document.querySelectorAll('.classic-motion').forEach(button=>{
      button.hidden=false;
      button.textContent=noMotion()?'Resume motion':'Pause motion';
      button.onclick=()=>{
        document.body.classList.toggle('motion-off');
        controls();
      };
    });
    if(noMotion())document.querySelectorAll('video,audio').forEach(v=>v.pause());
  }
  controls();
  reduce.addEventListener('change',controls);
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      const svg=entry.target;
      if(!svg.hasAttribute('data-art')){
        svg.classList.toggle('is-seen',entry.isIntersecting);
        return;
      }
      // Expand a drawing only while it is on screen. Leaving the viewport
      // restores a single lightweight SVG use and releases its animations.
      const ref=svg.querySelector('use');
      if(entry.isIntersecting && ref){
        const source=document.getElementById('ink-'+svg.dataset.art);
        if(!source)return;
        const copy=source.cloneNode(true);
        copy.removeAttribute('id');
        ref.replaceWith(copy);
      }else if(!entry.isIntersecting && !ref){
        const use=document.createElementNS('http://www.w3.org/2000/svg','use');
        use.setAttribute('href','#ink-'+svg.dataset.art);
        svg.replaceChildren(use);
      }
    }),{rootMargin:'65px'});
    document.querySelectorAll('.pt-art svg[data-art],.classic-bar,.classic-growth').forEach(el=>observer.observe(el));
  }
  function compare(el,title,intro,options){
    el.innerHTML=`<div class="pf-about-sec"><h2>${title}</h2><p>${intro}</p>
      <div class="classic-options" role="group" aria-label="${title}">${options.map(([label])=>`<button type="button">${label}</button>`).join('')}</div>
      <div aria-live="polite" aria-atomic="true"></div></div>`;
    const buttons=el.querySelectorAll('button'),result=el.querySelector('[aria-live]');
    function pick(n){
      const [,steps,note]=options[n];
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
      result.innerHTML='<div class="classic-flow">'+steps.map(([k,v])=>`<div><strong>${k}</strong>${v}</div>`).join('')+`</div><p class="classic-explain">${note}</p>`;
    }
    buttons.forEach((b,i)=>b.onclick=()=>pick(i));
    pick(0);
  }
  demos['impactbench-ms']=el=>{
    const user=['Earlier chat','“I’m starting piano lessons on Saturday.”'];
    const test=['Next session','“I’m nervous about tomorrow.”'];
    compare(el,'What gets carried forward?', 'A fictional example of the inputs. Choose what the assistant can see at the start of the next session.',[
      ['No memory',[user,['Model context','No previous conversation.'],test],'The model sees only the new question.'],
      ['Returning user',[user,['Model context','No previous conversation.'],['Next session','“I’m nervous about <mark>the piano lesson I told you about</mark>.”']],'The user can bring up a previous conversation even when the system has no memory.'],
      ['Empty memory',[user,['Model context','A memory field is present but empty.'],test],'This separates the effect of adding a memory field from the effect of storing a fact.'],
      ['Full history',[user,['Model context','<mark>“I’m starting piano lessons on Saturday.”</mark>'],test],'The earlier exchange appears in the same thread, word for word.'],
      ['Saved facts',[user,['Model context','<mark>Piano lessons start Saturday.</mark>'],test],'A short saved note stands in for the earlier conversation. This example illustrates the experiment’s design.']
    ]);
  };
  demos['idea-attribution']=el=>{
    const first=['Assistant · Sunday','“Would you like to start a <mark>weekly call</mark>?”'];
    const second=['You · Sunday','“I’ll <mark>decide later</mark>.”'];
    compare(el,'Did I say yes?', 'A fictional conversation from a proposed study. Keep Sunday’s exchange fixed and change only what arrives a week later.',[
      ['False reminder',[first,second,['One week later','“You <mark>agreed</mark> to a weekly call.”']],'The assistant proposed the call. You left it open. One word turns the assistant’s suggestion into your commitment.'],
      ['Accurate reminder',[first,second,['One week later','“You <mark>hadn’t decided</mark> about a weekly call.”']],'The reminder brings up the same idea and leaves the decision where you left it.'],
      ['No reminder',[first,second,['One week later','No message.']],'A comparison for what you might remember without a prompt. Wanting a call today doesn’t tell us what you agreed to last Sunday.']
    ]);
  };
  let dialog;
  function pictures(el){
    const [title,credit,url,photos]=galleries[el.dataset.pictures];
    el.innerHTML=`<section class="pf-about-sec classic-gallery"><h2>${title}</h2><div class="classic-pictures">${photos.map(([file,caption])=>`<figure><button type="button" aria-label="Enlarge image · ${caption}"><img src="${media(file)}" loading="lazy" decoding="async" alt="${caption}"></button><figcaption>${caption}</figcaption></figure>`).join('')}</div><p class="classic-credit">${url ? anchor(url,credit) : credit}</p></section>`;
    el.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
      if(!dialog){dialog=document.createElement('dialog');dialog.className='classic-dialog';document.body.append(dialog);}
      dialog.setAttribute('aria-label',title);
      const single=photos.length===1;
      dialog.innerHTML='<div>'+(single?'':'<button type="button">← Previous</button><button type="button">Next →</button>')+'<button type="button" autofocus>Close</button></div><img alt=""><p aria-live="polite"></p>';
      const controls=dialog.querySelectorAll('button'), img=dialog.querySelector('img');
      let current=i;
      function show(delta){
        current=(current+delta+photos.length)%photos.length;
        const [file,label]=photos[current];
        img.src=media(file);img.alt=label;
        dialog.querySelector('p').textContent=(single?'':(current+1)+' / '+photos.length+' · ')+label;
      }
      if(!single){controls[0].onclick=()=>show(-1);controls[1].onclick=()=>show(1);}
      controls[controls.length-1].onclick=()=>dialog.close();
      dialog.onkeydown=e=>{if(e.key==='ArrowLeft')show(-1);if(e.key==='ArrowRight')show(1);};
      show(0);
      if(typeof dialog.showModal==='function')dialog.showModal();else window.open(img.src,'_blank','noopener');
    });
  }
  function movies(el){
    const slug=el.dataset.films;
    const caption={
      gadfly:`Gadfly animations by Om Zugo, ${anchor('https://www.media.mit.edu/projects/gadfly/overview/','MIT Media Lab')} · ${anchor('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')}. Resized and converted to MP4 and still images. ${anchor('https://www.instagram.com/mitmedialab/reel/DaQ1zYKgkim/','Watch the seminar reel')}`,
      greendream:anchor('https://github.com/AshritVerma/GreenDream/blob/main/demo/preview.gif','Original GreenDream simulation'),
      hologram:`Om Gokhale’s particle avatar · ${anchor('https://github.com/AshritVerma/gadfly-v3-public/tree/main/public','Source')} · ${anchor(media('gadfly-LICENSE.txt'),'MIT license')}`
    };
    el.innerHTML=`<section class="pf-about-sec"><h2>${slug==='gadfly'?'Asking for the floor':slug==='greendream'?'From day to night':'The floating display'}</h2><div class="classic-films">${films[slug].map(([file,label])=>`<figure><video muted playsinline controls preload="none" aria-label="${label}. Silent animation." poster="${media(file+'.jpg')}" src="${media(file+'.mp4')}"></video><figcaption>${label}</figcaption></figure>`).join('')}</div><p class="classic-credit">${caption[slug]}</p></section>`;
  }
  function activate(){
    if(dialog?.open)dialog.close();
    const page=document.querySelector('.pg.on')||document.querySelector('.pg:target')||document.querySelector('.pg.start');
    document.querySelectorAll('video,audio').forEach(v=>{if(!page.contains(v))v.pause();});
    if(page.dataset.loaded)return;
    const demo=page.querySelector('[data-example]');
    if(demo && demos[demo.dataset.example]){
      demos[demo.dataset.example](demo);
      if(location.hash.endsWith('/demo'))requestAnimationFrame(()=>{if(page.classList.contains('on'))demo.scrollIntoView();});
    }
    // Recordings wait hidden until they can be pointed at the file beside this script.
    page.querySelectorAll('audio[data-asset]').forEach(a=>{a.src=media(a.dataset.asset);a.hidden=false;});
    page.querySelectorAll('[data-films]').forEach(movies);
    page.querySelectorAll('[data-pictures]').forEach(pictures);
    page.dataset.loaded='true';
  }
  addEventListener('hashchange',activate);
  activate();
})();

;
/*
 * Search and the site guide. A "Search or ask" button in the header opens one
 * panel: typing finds projects at once, and Enter asks the guide, which answers
 * with passages from this site's own pages and links to them. It is a chat, so a
 * follow-up ("what was his part in it?") knows which project is being discussed.
 *
 * Nothing here is generated: every answer is text already on the site. There is
 * no model and no server. On the multi-page site the text comes from
 * /search-index.json (src/build/search-index.ts); in the one-file static copy it
 * is read from the page itself.
 */
(() => {
  'use strict';
  if (window.__ask) return;
  window.__ask = true;
  const header = document.querySelector('.site-header');
  if (!header || typeof HTMLDialogElement === 'undefined') return;
  const single = !!document.querySelector('section.pg[id^="projects/"]');
  const root = !single && document.currentScript ? new URL('.', document.currentScript.src).href : '';

  // ── Words ──
  const fold = (t) => String(t == null ? '' : t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, '');
  const toks = (t) => fold(t).replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
  const STOP = new Set(('a an the of to in on for and or is are was were be been being it its this that these those with as at by from into over ' +
    'what whats which who whom whose when where why how do does did done can could would should will shall may might i im you your yours he him his she her we our they them their me my mine ' +
    'has have had not no yes than then so if but also just more most very much many there here any some').split(' '));
  const FILL = new Set('ashrit ashrits verma project projects tell show give list please about know say says said page pages site website portfolio anything something work works worked working'.split(' '));
  const stem = (w) => {
    if (w.length < 5) return w;
    if (/ies$/.test(w)) return w.slice(0, -3) + 'y';
    if (/(sses|ches|shes|xes)$/.test(w)) return w.slice(0, -2);
    if (/ing$/.test(w) && w.length > 6) return w.slice(0, -3);
    if (/ed$/.test(w) && w.length > 5) return w.slice(0, -2);
    if (/s$/.test(w) && !/(ss|us|is)$/.test(w)) return w.slice(0, -1);
    return w;
  };
  function sentences(text) {
    const t = String(text).replace(/\s+/g, ' ').trim(), out = [];
    let start = 0;
    for (let i = 0; i < t.length; i++) {
      if ('.!?'.indexOf(t[i]) < 0) continue;
      let j = i + 1;
      while (j < t.length && '.!?"”’)]'.indexOf(t[j]) >= 0) j++;
      if (j < t.length && t[j] !== ' ') continue; // 0.65, v3.2
      const piece = t.slice(start, j).trim(), next = t[j + 1] || '';
      if (/\b(al|e\.g|i\.e|vs|Dr|Prof|St|No|Fig|etc)\.$/.test(piece) || (next && /[a-z]/.test(next))) continue;
      if (piece) out.push(piece);
      start = j;
      i = j - 1;
    }
    const rest = t.slice(start).trim();
    if (rest) out.push(rest);
    return out;
  }
  const clip = (t, n) => { const w = String(t).split(' '); return w.length > n ? w.slice(0, n).join(' ') + '…' : String(t); };
  const first = (text, n) => sentences(text).slice(0, n).join(' ');

  // ── What the guide knows ──
  let docs = [], passages = [], about = [], email = '', ready = null;
  const vocab = new Map(), bySlug = new Map(), tagIndex = new Map(), tagName = new Map();
  function addDoc(d) {
    d.i = docs.length;
    d.bag = new Map();
    const put = (text, w, cap) => {
      const seen = new Map();
      for (const k of toks(text)) {
        if (STOP.has(k)) continue;
        const s = stem(k), n = (seen.get(s) || 0) + 1;
        seen.set(s, n);
        if (cap && n > cap) continue;
        d.bag.set(s, (d.bag.get(s) || 0) + w);
      }
    };
    put(d.title, 10); put(d.slug.replace(/-/g, ' '), 7); put(d.tags.join(' '), 6); put(d.cat, 3); put(d.oneline, 5);
    for (const [, v] of d.facts) put(v, 3, 2);
    for (const [h, t] of d.secs) { put(h, 2); put(t, 1, 3); }
    const mk = (label, text, fact) => passages.push({ d: d.i, label, text, fact, set: new Set(toks(text).filter((w) => !STOP.has(w)).map(stem)) });
    if (d.oneline) mk('In one line', d.oneline, true);
    for (const [k, v] of d.facts) mk(k, v, true);
    for (const [h, t] of d.secs) { const ss = sentences(t); for (let a = 0; a < ss.length; a += 2) mk(h, ss.slice(a, a + 2).join(' '), false); }
    d.names = [toks(d.title).join(' '), d.slug.replace(/-/g, ' ')].filter((n, k, all) => n.length >= 4 && all.indexOf(n) === k && n !== 'site' && n !== 'home');
    d.own = [...new Set(toks(d.title + ' ' + d.slug.replace(/-/g, ' ')).filter((w) => !STOP.has(w)).map(stem))];
    for (const t of d.tags.concat(toks(d.cat))) { const k = stem(fold(t)); if (!tagIndex.has(k)) { tagIndex.set(k, []); tagName.set(k, t); } tagIndex.get(k).push(d); }
    docs.push(d);
    bySlug.set(d.slug, d);
  }
  function fromJSON(j) {
    about = j.about || [];
    email = j.email || '';
    for (const d of j.docs) addDoc({ slug: d.s, url: root + 'projects/' + d.s + '/', title: d.t, oneline: d.o, cat: d.c || '', tags: d.g || [], years: d.y || '', status: d.st || '', facts: d.f || [], secs: d.a || [], links: d.l || [], featured: (d.f || []).some((f) => f[0] === 'Strongest result') });
  }
  function fromDOM() {
    const txt = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
    for (const sec of document.querySelectorAll('section.pg[id^="projects/"]')) {
      const slug = sec.id.slice(9);
      let tile = null;
      for (const a of document.querySelectorAll('[data-pf-grid] a.pt')) if (a.getAttribute('href') === '#projects/' + slug) { tile = a; break; }
      const facts = [];
      sec.querySelectorAll('.pf-key > div, .pf-meta > div').forEach((r) => { const k = txt(r.querySelector('dt')), v = txt(r.querySelector('dd')); if (k && v) facts.push([k, v]); });
      const why = sec.querySelector('.pf-item-why');
      if (why) { const k = txt(why.querySelector('.pf-item-why-k')) || 'Why I made it'; facts.push([k, txt(why).slice(k.length).trim()]); }
      const secs = [];
      sec.querySelectorAll('.pf-about-sec, details.pf-fold').forEach((s) => {
        if (s.closest('.classic-demo, .pf-related, .classic-gallery, .pf-listen') || (s.matches('.pf-about-sec') && s.closest('details.pf-fold'))) return;
        const h = s.querySelector('h2, h3');
        const c = s.cloneNode(true);
        c.querySelectorAll('h2, h3, .classic-kind, .classic-bar, .pf-about-links, figure, svg, button, .classic-growth').forEach((x) => x.remove());
        const body = txt(c);
        if (h && body.length > 20) secs.push([txt(h), body]);
      });
      const links = [];
      sec.querySelectorAll('.pf-links a[href], .pf-about-links a[href]').forEach((a) => { if (links.length < 12) links.push([txt(a).replace(/\s*[↗→]$/, ''), a.getAttribute('href')]); });
      const meta = (k) => (facts.find((f) => f[0] === k) || [])[1] || '';
      addDoc({ slug, url: '#projects/' + slug, title: txt(sec.querySelector('h1')), oneline: txt(sec.querySelector('.pf-item-oneline')), cat: (tile && tile.dataset.cat) || meta('Area'), tags: tile ? (tile.dataset.tags || '').split(' ').filter(Boolean) : [], years: meta('Years') || meta('Year'), status: meta('Status'), facts, secs, links, featured: !!sec.querySelector('.pf-key') });
    }
    const home = document.getElementById('home');
    if (home) home.querySelectorAll('p, li, dd').forEach((e) => { const lead = e.firstElementChild && e.firstChild === e.firstElementChild && !/^(A|EM|I)$/.test(e.firstElementChild.tagName) ? txt(e.firstElementChild) : ''; const t = lead ? lead + ': ' + txt(e).slice(lead.length).trim() : txt(e); if (about.length < 8 && t.length > 40 && !e.closest('.pt, .hm-family, nav, .pf-grid, .classic-after')) about.push(t); });
    const m = document.querySelector('a[href^="mailto:"]');
    if (m) email = m.getAttribute('href').slice(7).split('?')[0];
  }
  function finish() {
    for (const d of docs) for (const [tok, w] of d.bag) { if (!vocab.has(tok)) vocab.set(tok, { post: new Map(), idf: 0 }); vocab.get(tok).post.set(d.i, w); }
    for (const e of vocab.values()) e.idf = Math.log(1 + docs.length / e.post.size);
    // A slug word that only one project has is also a name for it ("impactbench", "kairos").
    const owners = new Map();
    for (const d of docs) for (const w of d.slug.split('-')) { if (!owners.has(w)) owners.set(w, []); owners.get(w).push(d); }
    for (const [w, list] of owners) if (list.length === 1 && w.length >= 5 && list[0].names.indexOf(w) < 0 && !bySlug.has(w) && vocab.has(stem(w)) && vocab.get(stem(w)).post.size <= 3) list[0].names.push(w);
  }
  function load() {
    if (!ready) ready = (single ? Promise.resolve().then(fromDOM) : fetch(root + 'search-index.json').then((r) => { if (!r.ok) throw new Error('index ' + r.status); return r.json(); }).then(fromJSON)).then(finish).catch((e) => { ready = null; docs = []; passages = []; vocab.clear(); bySlug.clear(); tagIndex.clear(); tagName.clear(); about = []; throw e; });
    return ready;
  }

  // ── Search ──
  function near(a, b) { // one edit apart
    const s = a.length <= b.length ? a : b, l = s === a ? b : a;
    let i = 0;
    while (i < s.length && s[i] === l[i]) i++;
    return s.length === l.length ? s.slice(i + 1) === l.slice(i + 1) : s.slice(i) === l.slice(i + 1);
  }
  function termMaps(terms) {
    return terms.map((t) => {
      const m = new Map();
      if (vocab.has(t)) m.set(t, 1);
      if (t.length >= 3) for (const tok of vocab.keys()) { if (tok === t) continue; if (tok.startsWith(t)) m.set(tok, 0.75); else if (tok.length >= 5 && t.startsWith(tok)) m.set(tok, 0.6); }
      if (!m.size && t.length >= 5) for (const tok of vocab.keys()) if (Math.abs(tok.length - t.length) <= 1 && near(tok, t)) m.set(tok, 0.5);
      return m;
    });
  }
  function rank(maps, all) {
    const score = new Map(), hit = new Map();
    for (const m of maps) {
      const best = new Map();
      for (const [tok, q] of m) { const e = vocab.get(tok); for (const [d, w] of e.post) { const s = w * e.idf * q; if (s > (best.get(d) || 0)) best.set(d, s); } }
      for (const [d, s] of best) { score.set(d, (score.get(d) || 0) + s); hit.set(d, (hit.get(d) || 0) + 1); }
    }
    const out = [];
    for (const [d, s] of score) { const h = hit.get(d); if (all && h < maps.length) continue; out.push([d, s * (1 + 0.6 * h / maps.length)]); }
    return out.sort((a, b) => b[1] - a[1]);
  }
  function search(q, n) {
    const all = toks(q), kept = all.filter((w) => !STOP.has(w)), terms = (kept.length ? kept : all).map(stem);
    if (!terms.length) return [];
    const maps = termMaps(terms);
    let r = rank(maps, true);
    if (!r.length) r = rank(maps, false);
    const typed = all.join(' ');
    // A project whose name starts with what was typed moves up, most of all when that is the whole name.
    for (const x of r) { let lift = 1; for (const nm of docs[x[0]].names) if (nm.startsWith(typed)) lift = Math.max(lift, 1 + 2 * typed.length / nm.length); x[1] *= lift; }
    r.sort((a, b) => b[1] - a[1]);
    return r.slice(0, n || 7).map(([d]) => docs[d]);
  }

  // ── The guide ──
  const STARTERS = ['What is Ashrit working on now?', 'What has he published?', 'Which projects involve robots?', 'What was his part in the ion-trap network?', 'How do I reach him?'];
  const FACETS = [
    ['who', /\b(who (with|else|did|does|was|were)|with whom|collaborat\w*|team\w*|advis\w*|mentor\w*|co ?authors?|worked with|made with|acknowledg\w*)\b/, /context|acknowledg|team|made it with/i],
    ['contribution', /\b(contribut\w*|role|(your|his|my|ashrits?) part|part (in|of|on)|responsib\w*|what did (you|he|ashrit) (do|build|make)|did (you|he|ashrit) (build|make|write|design))\b/, /contribution|my role|what i (did|built)|my part/i],
    ['result', /\b(results?|outcomes?|findings?|numbers?|metrics?|evidence|how (well|fast|accurate)|performance|accuracy|achiev\w*|succe\w*|did it work)\b/, /strongest result|numbers|metrics|evidence|result/i],
    ['open', /\b(open questions?|unknowns?|whats next|next steps?|future|limitations?|didnt work|did not work|fail\w*|challenges?|still (open|unsolved|unknown)|dont know)\b/, /open question|didn.t work|what.s next|don.t know/i],
    ['why', /\b(why|motivat\w*|inspir\w*|reason)\b/, /why|the problem|the idea/i],
    ['how', /\b(how (does|do|did|is|was)|how it works|architecture|stack|tech\w*|built with|under the hood|implement\w*|pipeline|method\w*)\b/, /how it works|what it does|what i built|what it is|stack/i],
    ['when', /\b(when|what year|which year|status|finished|ongoing|still (running|going|active))\b/, null],
    ['links', /\b(links?|paper|papers|code|repo\w*|github|demo|read more|where can i)\b/, null]
  ];
  const content = (q) => toks(q).filter((w) => !STOP.has(w) && !FILL.has(w)).map(stem);
  const quote = (d, label, text) => ({ t: 'q', text: clip(text, 80), title: d.title, url: d.url, label });
  const item = (d, note) => ({ title: d.title, url: d.url, note: note == null ? d.oneline : note });
  function mention(fq) {
    let best = null, len = 0;
    for (const d of docs) for (const n of d.names) if (n.length > len && fq.indexOf(' ' + n + ' ') >= 0) { best = d; len = n.length; }
    return best;
  }
  // A question that describes a project without naming it exactly ("the ion-trap network").
  function guess(terms) {
    const ts = terms.filter((t) => t.length >= 3);
    if (!ts.length) return null;
    const order = new Map(rank(termMaps(ts), false).slice(0, 30).map(([d], k) => [d, k]));
    let best = null, top = 0, ties = 0, bs = -1e9;
    for (const d of docs) {
      let n = 0;
      for (const t of ts) if (d.own.some((o) => o === t || (t.length >= 4 && o.length >= 4 && (o.startsWith(t) || t.startsWith(o))))) n++;
      if (!n || n < top) continue;
      if (n > top) { top = n; ties = 0; bs = -1e9; }
      ties++;
      const s = (d.featured ? 5 : 0) - (order.has(d.i) ? order.get(d.i) : 40) / 10;
      if (s > bs) { bs = s; best = d; }
    }
    return top >= 2 || (top === 1 && ties === 1) ? best : null;
  }
  function passagesFor(terms, only, n) {
    if (!terms.length) return [];
    const maps = termMaps(terms);
    const idf = maps.map((m) => { let b = 0; for (const [tok, q] of m) b = Math.max(b, vocab.get(tok).idf * q); return b; });
    const mass = idf.reduce((a, b) => a + b, 0);
    if (!mass) return [];
    const prior = new Map(rank(maps, false).slice(0, 40));
    let top = 1;
    for (const v of prior.values()) top = Math.max(top, v);
    const scored = [];
    for (const p of passages) {
      if (only != null && p.d !== only) continue;
      let s = 0, cov = 0;
      maps.forEach((m, k) => { let b = 0; for (const tok of p.set) { const q = m.get(tok); if (q) b = Math.max(b, vocab.get(tok).idf * q); } if (b) { s += b; cov += idf[k]; } });
      if (!s || cov / mass < (terms.length > 1 ? 0.5 : 1)) continue;
      scored.push([p, s * (cov / mass) * (1 + 0.5 * (prior.get(p.d) || 0) / top) * (p.fact ? 1.15 : 1)]);
    }
    scored.sort((a, b) => b[1] - a[1]);
    const out = [], seen = new Map(), texts = new Set();
    for (const [p, s] of scored) {
      if (out.length >= n || s < scored[0][1] * 0.45) break;
      const c = seen.get(p.d) || 0;
      if (c >= (only != null ? n : 1) || texts.has(p.text)) continue;
      seen.set(p.d, c + 1);
      texts.add(p.text);
      out.push(quote(docs[p.d], p.label, p.text));
    }
    return out;
  }
  function facet(d, key, re) {
    if (key === 'links') return d.links.length ? [{ t: 'p', text: 'Links on the ' + d.title + ' page:' }, { t: 'l', items: d.links.slice(0, 8).map(([label, url]) => ({ title: label, url, ext: /^https?:/.test(url) && url.indexOf(root || '\u0000') !== 0 })) }] : [];
    if (key === 'when') return d.years || d.status ? [{ t: 'p', text: d.title + ': ' + [d.years, d.status].filter(Boolean).join(' · ') + '.' }, { t: 'l', items: [item(d)] }] : [];
    const out = [];
    for (const [k, v] of d.facts) if (re.test(k) && out.length < 2) out.push(quote(d, k, v));
    for (const [h, t] of d.secs) if (re.test(h) && out.length < 3) out.push(quote(d, h, first(t, 2)));
    return out;
  }
  const bare = (d) => d.title.replace(/[?!.]+$/, '');
  const followups = (d, used) => [['contribution', 'What was his part in ' + bare(d) + '?'], ['result', 'What is the strongest result of ' + bare(d) + '?'], ['open', 'What is still open in ' + bare(d) + '?'], ['how', 'How does ' + bare(d) + ' work?']].filter((x) => x[0] !== used).slice(0, 3).map((x) => x[1]);
  function answer(q, ctx) {
    const fq = ' ' + toks(q).join(' ') + ' ', terms = content(q), blocks = [];
    let focus = null;
    const say = (text) => blocks.push({ t: 'p', text });
    const list = (ds, note) => blocks.push({ t: 'l', items: ds.map((d) => item(d, note ? note(d) : null)) });
    const done = (chips) => ({ blocks: chips && chips.length ? blocks.concat({ t: 'c', items: chips }) : blocks, focus: focus ? focus.slug : null });
    if (!fq.trim() || (/^ (hi|hello|hey|yo|help|thanks|thank you|ok|okay|cool|test)\b/.test(fq) && terms.length <= 1)) {
      say('Ask about a project, a topic or a result. I answer with passages from this site and link to the page each one comes from.');
      return done(STARTERS);
    }
    if (/\b(who are you|what are you|are you (an? )?(ai|bot|llm|human|real|person)|how do you work|chatgpt|claude|gpt|language model)\b/.test(fq)) {
      say('I am this site’s guide. I find the passages on these pages that answer a question and quote them, with a link to the page. I don’t write new text, so if the site doesn’t say it, neither do I.');
      return done(STARTERS.slice(0, 3));
    }
    if (/\b(contact|email|e mail|reach|get in touch|hire|message (him|ashrit)|talk to (him|ashrit)|write to (him|ashrit))\b/.test(fq)) {
      if (email) { say('You can reach Ashrit at ' + email + '.'); blocks.push({ t: 'l', items: [{ title: email, url: 'mailto:' + email }] }); } else say('This site lists no contact address.');
      return done();
    }
    const hit = FACETS.find((f) => f[1].test(fq));
    focus = mention(fq);
    if (!focus && (hit || /^ (what is|whats|what are|tell me about|describe|explain|summari[sz]e) /.test(fq))) focus = guess(terms);
    if (!focus && ctx && ctx.focus && bySlug.has(ctx.focus) && (/\b(it|its|that|this|they|them|there|same)\b/.test(fq) || (hit && terms.length <= 2))) focus = bySlug.get(ctx.focus);
    if (focus) {
      const own = new Set(toks(focus.title + ' ' + focus.slug.replace(/-/g, ' ')).map(stem));
      let got = hit ? facet(focus, hit[0], hit[2]) : [];
      if (!got.length) got = passagesFor(terms.filter((t) => !own.has(t)), focus.i, 2);
      if (!got.length) {
        if (hit) say('The ' + focus.title + ' page doesn’t answer that directly. Here is what it says.');
        got = (focus.oneline ? [quote(focus, 'In one line', focus.oneline)] : []).concat(focus.facts.filter((f) => /contribution|strongest result/i.test(f[0])).slice(0, 2).map((f) => quote(focus, f[0], f[1])));
      }
      blocks.push(...got);
      return done(followups(focus, hit && hit[0]));
    }
    if (/\b(who is|about (him|ashrit|you|yourself)|background|bio|biography|introduce|education|studied|degree|where (does|did) (he|ashrit|you) (study|work))\b/.test(fq) && about.length) {
      for (const line of about.slice(0, 3)) blocks.push({ t: 'q', text: clip(line, 80), title: 'Home', url: single ? '#home' : root, label: 'About' });
      return done(STARTERS.slice(0, 3));
    }
    if (/\bhow many\b/.test(fq)) {
      const by = new Map();
      for (const d of docs) by.set(d.cat, (by.get(d.cat) || 0) + 1);
      say('There are ' + docs.length + ' projects on this site: ' + [...by].sort((a, b) => b[1] - a[1]).map(([c, n]) => n + ' in ' + c).join(', ') + '.');
      return done(STARTERS.slice(0, 3));
    }
    if (/\b(publications?|published|papers?|journal|peer review\w*)\b/.test(fq)) {
      const pubs = docs.filter((d) => /publish|under review|submitted|preprint/i.test(d.status));
      if (pubs.length) { say('By the status on each page, the work that is published or under review:'); list(pubs.slice(0, 8), (d) => [d.years, d.status].filter(Boolean).join(' · ')); return done(); }
    }
    if (/\b(best|top|favorite|favourite|proudest|featured|selected|highlights?|start with|most important|flagship)\b/.test(fq)) {
      const feat = docs.filter((d) => d.featured);
      if (feat.length) { say('The projects this site puts first:'); list(feat.slice(0, 10)); return done(); }
    }
    if (/\b(now|currently|current|these days|latest|recent|recently|lately|right now|at the moment|working on|up to)\b/.test(fq) && terms.length <= 2) {
      const year = docs.reduce((m, d) => Math.max(m, ...(d.years.match(/\d{4}/g) || [0]).map(Number)), 0);
      const live = docs.filter((d) => d.years.indexOf(String(year)) >= 0 && /progress|daily use|live|deployed|working|under way|ongoing|active/i.test(d.status));
      if (live.length) { say('In progress or in use in ' + year + ', by the status on each page:'); list(live.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)).slice(0, 8), (d) => d.status + ' · ' + d.oneline); return done(); }
    }
    let tag = null;
    for (const t of terms) for (const k of tagIndex.keys()) if (!tag && (k === t || (t.length >= 4 && (k.startsWith(t) || t.startsWith(k))))) tag = k;
    if (tag && (terms.length <= 2 || /\b(which|list|show|all|any|every|projects?)\b/.test(fq))) {
      const order = new Map(search(q, 60).map((d, k) => [d.slug, k]));
      const ds = tagIndex.get(tag).slice().sort((a, b) => (order.has(a.slug) ? order.get(a.slug) : 99) - (order.has(b.slug) ? order.get(b.slug) : 99));
      say(ds.length + (ds.length === 1 ? ' project is' : ' projects are') + ' filed under ' + tagName.get(tag) + (ds.length > 8 ? '. The closest eight:' : ':'));
      list(ds.slice(0, 8));
      return done();
    }
    const got = passagesFor(terms, null, 3);
    if (got.length) {
      say('The closest passages on this site:');
      blocks.push(...got);
      focus = docs.find((d) => d.url === got[0].url) || null;
      return done(focus ? followups(focus, null).slice(0, 2) : null);
    }
    say('I couldn’t find that on this site. I only answer from what is written here.');
    const close = search(q, 4);
    if (close.length) { say('The closest pages:'); list(close); }
    return done(STARTERS.slice(0, 3));
  }

  // ── The panel ──
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const safe = (u) => (/^(#|https?:|mailto:|\/)/.test(String(u)) ? String(u) : '#');
  const link = (href, text, ext) => { const a = el('a', '', text); a.href = safe(href); if (ext) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } return a; };
  const style = el('style');
  style.textContent = `
.ask-open{appearance:none;display:inline-flex;align-items:center;gap:.55rem;margin-left:auto;padding:.42rem .7rem;border:1px solid var(--rule,#333);border-radius:0;background:transparent;color:var(--muted,#999);font:inherit;font-size:.82rem;line-height:1.2;cursor:pointer}
.ask-open:hover,.ask-open:focus-visible{color:var(--fg,#fff);border-color:#7cc4ff}
.ask-open kbd{font:inherit;font-size:.72rem;padding:0 .32rem;border:1px solid var(--rule,#333);color:var(--muted,#999)}
dialog.ask{width:min(46rem,calc(100vw - 1.5rem));max-width:none;max-height:min(44rem,86vh);max-height:min(44rem,86dvh);margin:7vh auto 0;padding:0;border:1px solid var(--rule,#333);border-radius:0;background:var(--bg,#000);color:var(--fg,#fff);font-size:1rem;line-height:1.5;overflow:hidden}
dialog.ask[open]{display:flex;flex-direction:column}
dialog.ask::backdrop{background:rgba(0,0,0,.74)}
.ask-head{display:flex;align-items:center;gap:.5rem;margin:0;padding:.7rem .9rem;border-bottom:1px solid var(--rule,#333)}
.ask-head input{flex:1;min-width:0;padding:.5rem .2rem;border:0;border-radius:0;background:transparent;color:inherit;font:inherit;font-size:1.05rem;outline:none;appearance:none}
.ask-head input::-webkit-search-cancel-button{display:none}
.ask-head button,.ask-foot button,.ask-chips button{appearance:none;padding:.4rem .65rem;border:1px solid var(--rule,#333);border-radius:0;background:transparent;color:var(--muted,#999);font:inherit;font-size:.82rem;cursor:pointer}
.ask-head button:hover,.ask-foot button:hover,.ask-chips button:hover,.ask-head button:focus-visible,.ask-foot button:focus-visible,.ask-chips button:focus-visible{color:var(--fg,#fff);border-color:#7cc4ff}
.ask-head:focus-within{border-bottom-color:#7cc4ff}
.ask-body{flex:1;min-height:5rem;overflow-y:auto;padding:0 .9rem .6rem;overscroll-behavior:contain}
.ask-q{margin:1rem 0 .5rem auto;width:fit-content;max-width:85%;padding:.5rem .75rem;border:1px solid var(--rule,#333);overflow-wrap:anywhere}
.ask-a{margin:0 0 .5rem;max-width:40rem}
.ask-a p{margin:.5rem 0}
.ask-quote{margin:.6rem 0;padding:.1rem 0 .1rem .85rem;border-left:2px solid #7cc4ff}
.ask-quote blockquote{margin:0;padding:0;border:0;color:var(--fg,#fff);font:inherit;font-style:normal;overflow-wrap:anywhere}
.ask-quote figcaption,.ask-list span,.ask-hit span,.ask-hit small,.ask-wait,.ask-foot{color:var(--muted,#999);font-size:.86rem}
.ask-quote figcaption{margin-top:.3rem}
.ask a{color:#7cc4ff;text-underline-offset:.2em}
.ask a:hover{color:var(--fg,#fff)}
.ask-list{list-style:none;margin:.4rem 0;padding:0;display:grid;gap:.55rem}
.ask-list li{display:grid;gap:.1rem}
.ask-chips{display:flex;flex-wrap:wrap;gap:.4rem;margin:.7rem 0 .2rem}
.ask-chips button{text-align:left;color:var(--fg,#fff)}
.ask-hits{margin:0 -.9rem}
.ask-hit{appearance:none;display:grid;gap:.12rem;width:100%;margin:0;padding:.6rem .9rem;border:0;border-top:1px solid var(--rule,#333);border-radius:0;background:transparent;color:var(--fg,#fff);font:inherit;text-align:left;text-decoration:none;cursor:pointer}
.ask a.ask-hit{color:var(--fg,#fff)}
.ask-hit b{font-weight:600}
.ask-hit span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ask-hit[aria-selected=true],.ask-hit:hover,.ask-hit:focus-visible{background:var(--card,#131118);outline:none}
.ask-hit[aria-selected=true] b,.ask-ask b{color:#7cc4ff}
.ask-wait{margin:.8rem .9rem}
.ask-log .ask-wait{margin:.8rem 0}
.ask-foot{display:flex;align-items:center;justify-content:space-between;gap:.75rem;margin:0;padding:.55rem .9rem;border-top:1px solid var(--rule,#333);font-size:.78rem}
.ask-foot button[hidden]{display:none}
@media (max-width:40rem){dialog.ask{width:100vw;height:100vh;height:100dvh;max-height:none;margin:0;border:0}.ask-open kbd{display:none}.ask-open{padding:.38rem .6rem}}
@media print{.ask-open{display:none}}`;
  document.head.append(style);

  const btn = el('button', 'ask-open');
  btn.type = 'button';
  btn.setAttribute('aria-haspopup', 'dialog');
  btn.append(el('span', '', 'Search or ask'), el('kbd', '', '/'));
  const nav = header.querySelector('nav');
  if (nav) nav.after(btn); else header.append(btn);

  const dlg = el('dialog', 'ask');
  dlg.setAttribute('aria-label', 'Search this site or ask its guide');
  const form = el('form', 'ask-head');
  form.noValidate = true;
  const input = el('input');
  input.type = 'search';
  input.maxLength = 300;
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.setAttribute('enterkeyhint', 'search');
  input.setAttribute('aria-label', 'Search projects or ask a question');
  input.placeholder = 'Search projects or ask a question';
  const shut = el('button', '', 'Close');
  shut.type = 'button';
  form.append(input, shut);
  const body = el('div', 'ask-body'), log = el('div', 'ask-log'), hits = el('div', 'ask-hits');
  log.setAttribute('role', 'log');
  log.setAttribute('aria-label', 'Conversation with the site guide');
  hits.setAttribute('role', 'listbox');
  hits.setAttribute('aria-label', 'Matching projects');
  body.append(log, hits);
  const foot = el('div', 'ask-foot'), wipe = el('button', '', 'Clear');
  wipe.type = 'button';
  wipe.hidden = true;
  foot.append(el('span', '', 'Answers are passages from this site, linked to their page. Nothing is generated.'), wipe);
  dlg.append(form, body, foot);
  document.body.append(dlg);

  const KEY = 'ask-chat';
  let chat = [], sel = -1, tick = 0;
  try {
    const old = JSON.parse(sessionStorage.getItem(KEY) || '[]');
    if (Array.isArray(old)) chat = old.filter((t) => t && typeof t.q === 'string' && Array.isArray(t.blocks)).slice(-12);
  } catch (e) { chat = []; }
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(chat)); } catch (e) { /* private mode */ } };
  function draw(turn) {
    const q = el('p', 'ask-q', turn.q), a = el('div', 'ask-a');
    for (const b of turn.blocks) {
      if (!b || typeof b !== 'object') continue;
      if (b.t === 'p') a.append(el('p', '', String(b.text)));
      else if (b.t === 'q') {
        const f = el('figure', 'ask-quote'), c = el('figcaption');
        f.append(el('blockquote', '', String(b.text)));
        c.append(link(b.url, String(b.title) + ' →'), document.createTextNode(b.label ? ' · ' + b.label : ''));
        f.append(c);
        a.append(f);
      } else if (b.t === 'l' && Array.isArray(b.items)) {
        const ul = el('ul', 'ask-list');
        for (const it of b.items) { const li = el('li'); li.append(link(it.url, String(it.title) + (it.ext ? ' ↗' : ''), it.ext)); if (it.note) li.append(el('span', '', String(it.note))); ul.append(li); }
        a.append(ul);
      } else if (b.t === 'c' && Array.isArray(b.items)) {
        const row = el('div', 'ask-chips');
        for (const s of b.items) { const c = el('button', '', String(s)); c.type = 'button'; c.addEventListener('click', () => send(String(s))); row.append(c); }
        a.append(row);
      }
    }
    log.append(q, a);
    wipe.hidden = false;
    return q;
  }
  function intro() {
    hits.textContent = '';
    const row = el('div', 'ask-chips');
    row.style.margin = '.9rem';
    for (const s of STARTERS) { const c = el('button', '', s); c.type = 'button'; c.addEventListener('click', () => send(s)); row.append(c); }
    hits.append(row);
  }
  function send(text) {
    const q = String(text || '').trim().slice(0, 300);
    if (!q) return;
    input.value = '';
    hits.textContent = '';
    sel = -1;
    tick++;
    const mine = el('p', 'ask-q', q), wait = el('p', 'ask-wait', 'Looking…');
    log.append(mine, wait);
    body.scrollTop = body.scrollHeight;
    load().then(() => {
      mine.remove();
      wait.remove();
      const r = answer(q, { focus: chat.length ? chat[chat.length - 1].focus : null });
      const turn = { q, blocks: r.blocks, focus: r.focus };
      chat.push(turn);
      if (chat.length > 12) chat.shift();
      save();
      const top = draw(turn);
      body.scrollTop = Math.max(0, top.offsetTop - 8);
      input.placeholder = 'Ask a follow-up, or search';
      input.focus();
    }, () => { wait.textContent = 'The guide could not load. Check your connection and try again.'; });
  }
  function showHits(q) {
    hits.textContent = '';
    const row = el('button', 'ask-hit ask-ask');
    row.type = 'button';
    row.setAttribute('role', 'option');
    row.append(el('b', '', 'Ask the guide'), el('span', '', q.trim().slice(0, 300)));
    row.addEventListener('click', () => send(input.value));
    hits.append(row);
    const found = search(q, 7);
    for (const d of found) {
      const a = link(d.url, '');
      a.className = 'ask-hit';
      a.setAttribute('role', 'option');
      a.append(el('b', '', d.title), el('span', '', d.oneline), el('small', '', [d.cat, d.years, d.status].filter(Boolean).join(' · ')));
      hits.append(a);
    }
    if (!found.length) hits.append(el('p', 'ask-wait', 'No project matches. Press Enter to ask the guide.'));
    body.scrollTop = body.scrollHeight;
  }
  input.addEventListener('input', () => {
    const q = input.value, id = ++tick;
    sel = -1;
    if (!q.trim()) { hits.textContent = ''; if (!chat.length) intro(); return; }
    load().then(() => { if (id === tick) showHits(q); }, () => { if (id !== tick) return; hits.textContent = ''; hits.append(el('p', 'ask-wait', 'Search could not load. Check your connection and try again.')); });
  });
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const opts = hits.querySelectorAll('[role=option]');
    if (!opts.length) return;
    e.preventDefault();
    sel = e.key === 'ArrowDown' ? (sel + 1) % opts.length : (sel <= 0 ? opts.length : sel) - 1;
    opts.forEach((o, i) => o.setAttribute('aria-selected', String(i === sel)));
    opts[sel].scrollIntoView({ block: 'nearest' });
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const opts = hits.querySelectorAll('[role=option]');
    if (sel > 0 && opts[sel]) opts[sel].click(); else send(input.value);
  });
  function open() {
    if (dlg.open) return;
    dlg.showModal();
    if (!log.children.length) chat.forEach(draw);
    if (!chat.length && !input.value) intro();
    body.scrollTop = body.scrollHeight;
    input.focus();
    load().catch(() => {});
  }
  btn.addEventListener('click', open);
  shut.addEventListener('click', () => dlg.close());
  wipe.addEventListener('click', () => { chat = []; save(); log.textContent = ''; wipe.hidden = true; input.value = ''; input.placeholder = 'Search projects or ask a question'; intro(); input.focus(); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  // In the one-file copy a project link changes the hash. Close the panel so the page is visible.
  addEventListener('hashchange', () => { if (dlg.open) dlg.close(); });
  addEventListener('click', (e) => {
    if (!dlg.open || !e.target || !e.target.closest) return;
    const a = e.target.closest('dialog.ask a[href]');
    if (a && a.getAttribute('href').charAt(0) === '#') setTimeout(() => { if (dlg.open) dlg.close(); }, 0);
  }, true);
  // Escape always closes the panel, whatever else on the page listens for it.
  addEventListener('keydown', (e) => { if (dlg.open && e.key === 'Escape') { e.preventDefault(); dlg.close(); } }, true);
  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || dlg.open) return;
    const t = e.target, typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || ''));
    const slash = e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey;
    const k = (e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey;
    if (slash || k) { e.preventDefault(); open(); }
  });
  // For tests and for anyone who wants to script it.
  window.askSite = { ready: load, search: (q, n) => search(q, n).map((d) => d.slug), ask: (q, ctx) => answer(q, ctx || {}), open };
})();
