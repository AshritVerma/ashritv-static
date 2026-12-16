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
    @container (max-width:650px) {
      .cl-social .cs-grid { grid-template-columns:1fr; }
      .cl-social .cs-grid svg { max-width:17rem; }
      .cl-social button { padding:.5rem .15rem; font-size:.82rem; }
      .cl-social .cs-jibo { max-height:9rem; }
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

  demos['gadfly-jibo'] = el => {
    const get = setup(el,'When is a nod enough?',
      'Choose a rule to replay a scripted story. The counts show how many logged runs ended without Gadfly speaking, across all three stories. Whether anyone felt heard is still an open question.',
      `<div class="cs-menu"></div><div class="cs-grid"><div class="cs-center cs-robot"></div>
       <div><div class="cs-chart"><label>Story <select><option>Maya</option><option>Theo</option><option>Jordan</option></select></label>
       <button type="button">Replay</button></div><div class="cs-line"></div><div class="cs-answer" role="status"></div></div></div>
       <div class="cs-note"></div>`);
    const stories = [
      'Maya says her grandfather, who has dementia, talks most to a smart speaker. “My mom says that’s a mercy.”',
      'Theo begins his story with “This is kind of personal.”',
      'Jordan describes a fake video his uncle shared. He gets to the personal part later.'
    ];
    const results = [
      ['Gadfly challenged the story.', 'Gadfly treated “a mercy” as an argument and asked to speak.', 'The rule caught the disclosure and turned the question into a nod.'],
      ['Gadfly treated the story as a point to question.', 'The model chose a nod at every sentence.', 'The rule had the same outcome as the optional nod here.'],
      ['Gadfly challenged the opening claim.', 'Gadfly asked to speak before Jordan got to the personal part.', 'The rule caught the disclosure too late to cancel the earlier request.']
    ];
    const notes = ['The original prompt could request a turn or stay silent.',
      'I added a third choice. The model could acknowledge the speaker with a nod.',
      'When the model flagged a personal disclosure, the software required a nod.'];
    let mode;
    function play() {
      const story = get('select').selectedIndex;
      const nod = (story === 0 && mode === 2) || (story === 1 && mode !== 0);
      const action = nod ? 'Nodded quietly' : 'Spoke when called on';
      get('.cs-robot').innerHTML = `<svg class="cs-jibo" viewBox="0 0 210 168" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <ellipse cx="105" cy="151" rx="57" ry="9" stroke="var(--rule)"/>
        <path d="M79 79Q89 99 76 118L66 144Q105 157 144 144L134 118Q121 99 131 79"/>
        <path d="M76 118Q105 129 134 118"/>
        ${nod ? '' : '<path class="cs-ring" d="M75 120Q105 131 135 120" stroke="#64dcca" stroke-width="4"/>'}
        <g class="cs-head" style="--cs-turn:${nod?18:-8}deg;--cs-drop:${nod?8:0}px">
          <rect x="45" y="18" width="118" height="78" rx="37" fill="var(--bg)"/>
          <rect x="73" y="26" width="82" height="62" rx="30"/>
          <circle cx="121" cy="57" r="13" stroke="none" fill="currentColor"/>
        </g></svg><strong class="cs-blue cs-finish" aria-hidden="true">${action}</strong>`;
      get('.cs-line').textContent = stories[story];
      get('.cs-answer').innerHTML = `<div class="cs-finish"><span class="visually-hidden">${action}. </span>${results[story][mode]}</div>`;
      get('.cs-note').textContent = notes[mode];
    }
    get('select').onchange = play;
    get('button').onclick = play;
    menu(get('.cs-menu'),'Silent runs by rule',['0 / 15','3 / 9','6 / 9'].map((n,i) =>
      `<span class="cs-count">${n}</span>${['Question only','Optional nod','Nod on disclosure'][i]}`),2,i => { mode = i; play(); });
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
})();

;
// The original standalone page and all navigation work before this enhancement loads.
(() => {
  'use strict';
  const galleries={"gadfly-jibo":["How a robot asks for the floor","Kairos browser prototype","https://github.com/AshritVerma/kairos-robot-kit/tree/main/docs/images",[["kairos-face-cues.png","The four states of the Kairos screen interface. A lit ring signals a request to speak.","panorama"]]],"kairos":["The rehearsal kit","Kairos robot kit · simulated session","https://github.com/AshritVerma/kairos-robot-kit/tree/main/docs/images",[["kairos-face-cues.png","The four states of the Kairos screen interface. A lit ring signals a request to speak.","panorama"],["kairos-browser-body.png","A simulated participant with a question ready.","tall"],["kairos-remote.png","The facilitator chooses whether to call on Kairos.","tall"],["kairos-report.png","An example report of the turns in a rehearsal.","tall"]]],"ion-network":["Building the three-node network","Ashrit Verma and the Duke Quantum Center team · TSRC 2023",null,[["ion-bench.jpg","The three-node experimental apparatus at Duke.","panorama"],["ion-lab-before.jpg","September 10, 2021. The optics tables before assembly."],["ion-lab-after.jpg","May 27, 2022. The experimental setup eight months later."],["barium-ions.jpg","Camera image of the first pair of barium ions.","small"],["ion-middle-node.png","In-vacuum optics for the middle node."],["first-ions.png","Camera images of the first barium and ytterbium ions in the three traps.","panorama"],["ion-heating-rates.png","Heating measurements from the Alice, Bob and Cleo traps.","panorama"]]],"duke-thesis":["Selecting a barium isotope","Ashrit Verma · Duke undergraduate thesis",null,[["barium-levels.png","Figure 10. Energy levels and isotope shifts in barium-133 and barium-138, using values from Hucul et al."],["doppler.png","Figure 12. Laser frequency in the frame of a moving atom."]]],"ghz-analyzer":["A third node","Ashrit Verma and the Duke Quantum Center team · TSRC 2023",null,[["three-node-protocol.png","The proposed protocol for entangling three nodes."],["ion-middle-node.png","A closer look at the middle node’s optics."]]],"spark-studio":["From prompt to playable game","Frames from the Spark Studio team demo",null,[["spark-studio-demo-thumbnail.jpg","The starting prompt in the hackathon demo."],["spark-studio-game.jpg","The turtle game in the same demo. Kids can play, inspect the code and try changes."]]],"brain-music":["How the signal becomes music","brAIn-music · system architecture","https://github.com/AshritVerma/brAIn-music/blob/main/slides_assets/architecture_diagram_v3.png",[["architecture_diagram_v3.webp","One process connects the Muse 2 headset, Lyria RealTime and the visuals in the browser."]]],"gadfly":["The first turn-taking rules","Gadfly · v2 state diagram","https://github.com/AshritVerma/gadfly-v3-public/blob/main/docs/signal_state_machine_v2.png",[["signal_state_machine_v2.webp","An earlier version of the interface used a 0.35 threshold. The later Jibo comparisons used 0.65."]]],"mindcraft":["MindCraft artwork","Original MindCraft graphics","https://github.com/AshritVerma/mindcraft-front/tree/main/assets",[["mindcraft-blue.png","The blue MindCraft mark.","icon"],["mindcraft-pink.png","The pink variant.","icon"]]],"squishygpt":["App icon","SquishyGPT","https://github.com/AshritVerma/squishygpt/blob/main/public/icons/icon-512.png",[["squishygpt-icon.png","The SquishyGPT app icon.","icon"]]],"duquis":["From the DuQUIS archive","DuQUIS event and course materials","https://github.com/AshritVerma/DuQUIS-Website/tree/b3533490375ce22c1b87450e998081b54919e559/images",[["duquis-info-sessions.jpg","The September 2021 information sessions. Historical flyer with original sign-up codes."],["duquis-summer-jam.png","The North Carolina Qiskit Community Summer Jam hackathon flyer."],["duquis-course.png","Deutsch–Jozsa circuit from the spring 2021 course materials."]]]};
  const films={"gadfly":[["gadfly-discussion","A question for the seminar"],["gadfly-states","How Gadfly signals it has something to say"]],"greendream":[["greendream-demo","One day in 153 windows · simulated façade"]],"hologram":[["gadfly-hologram","The particle avatar, replayed with scripted cues and simulated audio levels"]]};
  const base=new URL('.',document.currentScript.src);
  const media=file=>new URL(file,base).href;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const demos=window.classicDemos;
  const anchor=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
  const noMotion=()=>reduce.matches||document.body.classList.contains('motion-off');
  // Each link defaults to the full article if the interactive bundle is unavailable.
  document.querySelectorAll('a[data-try]').forEach(a=>a.setAttribute('href',a.getAttribute('href')+'/demo'));
  function controls(){
    document.querySelectorAll('.classic-motion').forEach(button=>{
      button.hidden=false;
      button.textContent=noMotion()?'Resume motion':'Pause motion';
      button.onclick=()=>{
        document.body.classList.toggle('motion-off');
        controls();
      };
    });
    if(noMotion())document.querySelectorAll('video').forEach(v=>v.pause());
  }
  controls();
  reduce.addEventListener('change',controls);
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.target.matches('.art'))entry.target.classList.toggle('out-of-view',!entry.isIntersecting);
      else entry.target.classList.toggle('is-seen',entry.isIntersecting);
    }),{rootMargin:'65px'});
    document.querySelectorAll('.pt-art svg[viewBox],.classic-bar,.classic-growth').forEach(el=>observer.observe(el));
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
    document.querySelectorAll('video').forEach(v=>{if(!page.contains(v))v.pause();});
    if(page.dataset.loaded)return;
    const demo=page.querySelector('[data-example]');
    if(demo)demos[demo.dataset.example](demo);
    page.querySelectorAll('[data-films]').forEach(movies);
    page.querySelectorAll('[data-pictures]').forEach(pictures);
    page.dataset.loaded='true';
  }
  addEventListener('hashchange',activate);
  activate();
})();
