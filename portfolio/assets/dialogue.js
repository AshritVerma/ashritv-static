/* Who heard whom? All dialogue and reply labels are fictional, fixed examples.
   A "reply" edge targets one earlier turn. Counts include substantive edges only. */
(() => {
  'use strict';
  const actors = {
    Maya: '#1356c8',
    Gadfly: '#b64508',
    Nico: '#3f4c59',
    Jules: '#3f4c59',
  };
  const kinds = {
    open: 'Opening story',
    shift: 'Redirect',
    ack: 'Acknowledgment',
    reply: 'Substantive reply',
    wait: 'No spoken turn'
  };
  const opening = [
    { who: 'Maya', type: 'open', line: 'I almost dropped this class. It took me three weeks to ask for help.',
      note: 'Follow the arrows back to Maya. Which responses explore what happened to her?' },
    { who: 'Nico', type: 'ack', to: 1, line: 'I’m glad you stayed, Maya.',
      note: 'Nico acknowledges Maya without asking about the difficulty she described.' }
  ];
  const scenes = [
    opening.concat([
      { who: 'Gadfly', type: 'shift', to: 1, line: 'Should every student have an AI tutor?',
        note: 'Gadfly picks up the theme of getting help and shifts the discussion away from Maya’s story.' },
      { who: 'Jules', type: 'reply', to: 3, line: 'A tutor could answer questions after office hours.',
        note: 'Jules answers Gadfly’s question about tutoring. We still haven’t heard why Maya hesitated.' },
      { who: 'Nico', type: 'reply', to: 3, line: 'I’d still want a person to tell me what I’m getting wrong.',
        note: 'Nico offers a second answer to Gadfly. By reply count alone, the AI looks quite successful.' },
      { who: 'Jules', type: 'reply', to: 5, line: 'Nico, would it help if the tutor connected you to a TA?',
        note: 'The students are talking to each other again, but the conversation has moved on from Maya.' }
    ]),
    opening.concat([
      { who: 'Gadfly', type: 'wait', line: 'Gadfly waits.',
        note: 'No one has to answer the agent. This moment has no outgoing arrow because Gadfly hasn’t spoken.' },
      { who: 'Jules', type: 'reply', to: 1, line: 'Maya, what made it hard to ask?',
        note: 'Jules picks up the unresolved part of Maya’s opening story and gives her the floor.' },
      { who: 'Maya', type: 'reply', to: 4, line: 'I thought I was the only one falling behind.',
        note: 'Maya answers Jules. She gets to explain what made asking for help difficult.' },
      { who: 'Nico', type: 'reply', to: 5, line: 'I felt that too, Maya. Would a small study group have helped?',
        note: 'Nico responds directly to Maya’s explanation. The group is still exploring her experience.' }
    ])
  ];
  const fmt = n => String(n).padStart(2,'0');
  const icon = name => {
    const glyph = {
      prev: '<path d="m12.5 4-6 6 6 6"/>',
      next: '<path d="m7.5 4 6 6-6 6"/>',
      play: '<path d="m5 3 11 7-11 7Z" fill="currentColor" stroke="none"/>',
      pause: '<path d="M6.5 4v12m7-12v12" stroke-width="3.5"/>',
      down: '<path d="m4 7 6 6 6-6"/>'
    }[name];
    return '<svg class="rrd-icon" viewBox="0 0 20 20" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyph+'</svg>';
  };
  const styles = `
    .rr-dialogue {
      --rrd-ink:#17202b; --rrd-muted:#505a65; --rrd-rule:#d7dad7;
      --rrd-mono:ui-monospace,"SFMono-Regular",Consolas,"Liberation Mono",monospace;
      display:block; container:rrDialogue / inline-size; background:#fcfcf8; color:var(--rrd-ink);
      border:1px solid var(--rrd-rule); border-radius:16px; text-align:left; letter-spacing:normal;
      font:400 15px/1.48 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
      color-scheme:light; min-width:0; isolation:isolate;
    }
    .rr-dialogue *, .rr-dialogue *::before, .rr-dialogue *::after {box-sizing:border-box}
    .rr-dialogue .rrd-shell {padding:clamp(14px,3.7cqw,32px)}
    .rr-dialogue button,.rr-dialogue summary {cursor:pointer; margin:0; text-transform:none; letter-spacing:inherit; font:inherit; color:inherit; -webkit-tap-highlight-color:transparent;}
    .rr-dialogue button {appearance:none; background:none; border:0; border-radius:0; padding:0; box-shadow:none; min-width:0; width:auto; height:auto; white-space:normal; text-align:inherit}
    .rr-dialogue button:disabled {opacity:.32;cursor:default}
    .rr-dialogue button:focus-visible,.rr-dialogue summary:focus-visible {outline:3px solid #1a65dc;outline-offset:3px}
    .rr-dialogue .rrd-shell .rrd-small {font:600 11px/1.45 var(--rrd-mono);color:var(--rrd-muted);letter-spacing:.065em;text-transform:uppercase}
    .rr-dialogue .rrd-header {display:flex; justify-content:space-between; align-items:center;gap:12px;flex-wrap:wrap;}
    .rr-dialogue .rrd-header h3 {color:var(--rrd-ink);padding:0;margin:4px 0 0;font:650 clamp(26px,4cqw,36px)/1.08 system-ui,sans-serif;letter-spacing:-.045em;text-transform:none}
    .rr-dialogue .rrd-toggle {display:flex;border:1px solid var(--rrd-rule);background:#f1f2ed;border-radius:11px; padding:3px;gap:2px}
    .rr-dialogue .rrd-toggle button {flex:1; white-space:nowrap; padding:0 13px;min-height:36px; border-radius:8px;font-size:13px;font-weight:600; text-align:center;}
    .rr-dialogue .rrd-toggle button:hover {background:#e6e8e5}
    .rr-dialogue .rrd-toggle button[aria-pressed=true] {background:var(--rrd-ink); color:#fff}
    .rr-dialogue .rrd-board {display:grid; grid-template-columns:minmax(0,1fr) minmax(176px,26%);margin:22px 0 0; padding:20px 0;border-block:1px solid var(--rrd-rule);align-items:stretch}
    .rr-dialogue .rrd-graph {min-width:0;display:flex; flex-flow:column;justify-content:center;padding-right:clamp(14px,3cqw,26px)}
    .rr-dialogue .rrd-hint {font-size:13px;color:var(--rrd-muted);line-height:1.35}
    .rr-dialogue .rrd-curves {position:relative; height:clamp(75px,12cqw,108px); margin:2px 0 0}
    .rr-dialogue .rrd-curves svg {height:100%;width:100%;max-width:none; display:block;overflow:visible;}
    .rr-dialogue .rrd-nodes {display:grid;grid-template-columns:repeat(6,minmax(0,1fr)); gap:0; position:relative;}
    .rr-dialogue .rrd-nodes::before {content:"";position:absolute;left:8.33%;right:8.33%; height:1px; background:#cbd2d3;top:17px;}
    .rr-dialogue .rrd-nodes button {display:flex;align-items:center;justify-content:flex-start;flex-flow:column;gap:5px;z-index:1;color:var(--rrd-person);font-size:13px;font-weight:600;line-height:1.3;border-radius:4px;}
    .rr-dialogue .rrd-step {display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#fcfcf8;border:1.5px solid currentColor;font:600 13px var(--rrd-mono);letter-spacing:0}
    .rr-dialogue .rrd-nodes button[data-silent=true] .rrd-step {border-style:dashed}
    .rr-dialogue .rrd-nodes button[data-target=true] .rrd-step {background:var(--rrd-tint);border-width:2px}
    .rr-dialogue .rrd-nodes button[aria-pressed=true] .rrd-step {color:white;background:var(--rrd-person);border-color:var(--rrd-person);box-shadow:0 0 0 4px var(--rrd-tint)}
    .rr-dialogue .rrd-nodes button:hover .rrd-step {box-shadow:0 0 0 4px var(--rrd-tint)}
    .rr-dialogue .rrd-key {display:flex;flex-wrap:wrap; gap:5px 16px; margin:17px 0 0;align-items:center;justify-content:center;font-size:12px;color:var(--rrd-muted)}
    .rr-dialogue .rrd-key span {display:flex;align-items:center;gap:6px}
    .rr-dialogue .rrd-key i {display:block;width:21px; height:0;border-top:2px solid currentColor}
    .rr-dialogue .rrd-key .rrd-dash {border-top-style:dashed}
    .rr-dialogue .rrd-key .rrd-dot {border-top-style:dotted;border-top-width:3px}
    .rr-dialogue .rrd-stats {border-left:1px solid var(--rrd-rule);padding-left:clamp(14px,3cqw,24px); display:flex;justify-content:center;flex-direction:column}
    .rr-dialogue .rrd-totals {display:flex;gap:12px;flex-wrap:wrap;margin:14px 0}
    .rr-dialogue .rrd-count {display:flex;flex-direction:column;align-items:flex-start;flex:1;gap:3px;font-weight:550; font-size:13px;white-space:nowrap}
    .rr-dialogue .rrd-count strong {font:550 36px/1 system-ui,sans-serif;letter-spacing:-.05em;font-variant-numeric:tabular-nums}
    .rr-dialogue .rrd-result {line-height:1.47; font-size:13px; color:var(--rrd-muted)}
    .rr-dialogue .rrd-focus {padding-block:19px 20px;display:grid;grid-template-columns:1fr auto; align-items:center;gap:10px 14px;}
    .rr-dialogue .rrd-who {display:flex;gap:7px;align-items:center;font-weight:650;flex-wrap:wrap}
    .rr-dialogue .rrd-owner {font-size:16px;color:var(--rrd-person);letter-spacing:-.02em}
    .rr-dialogue .rrd-who button {font-size:13px;color:var(--rrd-muted); text-decoration:underline;text-decoration-color:#a8afaf;text-underline-offset:3px;}
    .rr-dialogue .rrd-controls {display:flex;gap:6px;align-items:center}
    .rr-dialogue .rrd-controls button {border:1px solid var(--rrd-rule);border-radius:8px;display:inline-flex;justify-content:center;align-items:center;gap:5px;min-height:36px;min-width:36px;font:550 13px/1.3 system-ui,sans-serif;}
    .rr-dialogue .rrd-controls button:first-child {padding:0 11px 0 8px;min-width:90px;}
    .rr-dialogue .rrd-controls button:hover:enabled {background:#e7ecef}
    .rr-dialogue .rrd-icon {display:inline-block; flex:none;margin:0;width:16px;height:16px; vertical-align:middle}
    .rr-dialogue .rrd-active {grid-column:1 / -1;min-width:0}
    .rr-dialogue .rrd-quote {font:500 clamp(19px,2.65cqw,24px)/1.32 system-ui,sans-serif;letter-spacing:-.026em;text-wrap:pretty}
    .rr-dialogue .rrd-meaning {font-size:14px;line-height:1.5;color:var(--rrd-muted);margin-top:9px}
    .rr-dialogue .rrd-meaning b {font-weight:650;color:var(--rrd-ink)}
    .rr-dialogue .rrd-details {border:0;border-radius:0;border-top:1px solid var(--rrd-rule);margin:0;padding:0; background:none;color:inherit}
    .rr-dialogue .rrd-details summary {list-style:none;display:flex;align-items:center;justify-content:space-between; gap:10px;padding:15px 0 3px;font-size:14px;font-weight:600}
    .rr-dialogue .rrd-details summary::-webkit-details-marker {display:none}
    .rr-dialogue .rrd-details[open] summary .rrd-icon {transform:rotate(180deg)}
    .rr-dialogue .rrd-list {margin:11px 0 0;padding:0;display:grid;gap:4px}
    .rr-dialogue .rrd-list button {display:grid;grid-template-columns:90px minmax(0,1fr) 122px;gap:8px;align-items:baseline; font-size:13px; border-radius:8px;line-height:1.5;text-align:left;padding:10px;background:#f1f2ef}
    .rr-dialogue .rrd-list button:hover,.rr-dialogue .rrd-list button[aria-pressed=true] {background:var(--rrd-tint)}
    .rr-dialogue .rrd-list strong {color:var(--rrd-person);font-weight:650}
    .rr-dialogue .rrd-relation {font-size:12px;text-align:right;color:var(--rrd-muted)}
    .rr-dialogue .rrd-list button[aria-pressed=true] {box-shadow:inset 3px 0 0 var(--rrd-person)}
    .rr-dialogue .rrd-note {font-size:12px;color:var(--rrd-muted);margin-top:14px;line-height:1.5}
    @container rrDialogue (max-width:670px) {
      .rr-dialogue .rrd-board {grid-template-columns:1fr;padding:15px 0;gap:16px;margin-top:16px}
      .rr-dialogue .rrd-graph {padding:0;}
      .rr-dialogue .rrd-stats {display:grid; grid-template-columns:auto 1fr;gap:7px 16px; align-items:center; border:0;border-top:1px solid var(--rrd-rule);padding:14px 0 0;}
      .rr-dialogue .rrd-stats .rrd-small {grid-column:1 / -1;font-size:10px}
      .rr-dialogue .rrd-totals {margin:0;gap:18px}
      .rr-dialogue .rrd-count {font-size:12px}
      .rr-dialogue .rrd-count strong {font-size:29px}
      .rr-dialogue .rrd-list button {grid-template-columns:1fr auto;gap:5px;}
      .rr-dialogue .rrd-list button span:nth-child(2) {grid-row:2;grid-column:1 / -1;}
    }
    @container rrDialogue (max-width:530px) {
      .rr-dialogue .rrd-toggle {width:100%;}
      .rr-dialogue .rrd-hint {font-size:12px;}
      .rr-dialogue .rrd-toggle button {padding:0 6px;min-height:39px}
      .rr-dialogue .rrd-nodes button {font-size:11px}
      .rr-dialogue .rrd-key {gap:4px 10px;font-size:11px;justify-content:space-around}
      .rr-dialogue .rrd-key span {gap:4px}
      .rr-dialogue .rrd-key i {width:14px}
      .rr-dialogue .rrd-stats {gap:6px 13px;}
      .rr-dialogue .rrd-result {font-size:12px;}
      .rr-dialogue .rrd-focus {grid-template-columns:1fr;gap:11px;padding:14px 0}
      .rr-dialogue .rrd-controls {grid-row:3;gap:8px;justify-content:flex-end;}
      .rr-dialogue .rrd-controls button {min-height:40px;min-width:42px;}
      .rr-dialogue .rrd-controls button:first-child {margin-right:auto}
      .rr-dialogue .rrd-meaning {font-size:13px;}
    }
    @container rrDialogue (max-width:315px) {
      .rr-dialogue .rrd-stats {grid-template-columns:1fr}
      .rr-dialogue .rrd-count {flex-direction:row;align-items:center;gap:8px}
      .rr-dialogue .rrd-step {width:30px;height:30px;font-size:12px}
      .rr-dialogue .rrd-nodes::before {top:15px;}
      .rr-dialogue .rrd-nodes button {font-size:10px;}
      .rr-dialogue .rrd-key {gap:4px 7px}
    }
  `;
  function colorVars(name) {
    const color=actors[name];
    return '--rrd-person:'+color+';--rrd-tint:'+color+'1a';
  }
  function arcs(turns, selected) {
    // Time runs left to right. Every arrow points at the earlier, addressed turn.
    const fan=turns.map((_,i)=>turns.filter(t=>t.to===i+1));
    const paths=[];
    turns.forEach((t,i)=>{
      if(!t.to) return;
      const j=t.to-1, dist=i-j;
      const x1=50+i*100;
      const x2=50+j*100+((fan[j].length-1)/2-fan[j].indexOf(t))*17;
      const high=dist===1 ? 53 : dist===2 ? 13 : -25;
      const selectedEdge = i===selected || j===selected;
      const color=actors[turns[j].who];
      const dash=t.type==='ack'?'1 5':t.type==='shift'?'6 6':'';
      const d='M '+x1+' 108 C '+x1+' '+high+' '+x2+' '+high+' '+x2+' 101';
      const element='<g opacity="'+(selectedEdge ? 1:.62)+'"><path d="'+d+'" stroke="'+color+'" fill="none" stroke-width="'+(selectedEdge?2.6:1.7)+'" stroke-dasharray="'+(dash||'none')+'" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path d="M '+(x2-6)+' 99 h12 l-6 10Z" fill="'+color+'"/></g>';
      if(selectedEdge) paths.push(element);
      else paths.unshift(element);
    });
    return '<svg viewBox="0 0 600 110" preserveAspectRatio="none" aria-hidden="true">'+paths.join('')+'</svg>';
  }
  function init(root) {
    if(root.rrDialogueStop) root.rrDialogueStop();
    root.innerHTML=`<section class="rr-dialogue" aria-label="Who heard whom? Interactive replay">
      <style>${styles}</style>
      <div class="rrd-shell">
        <div class="rrd-header">
          <div><div class="rrd-small">Fictional seminar · 06 moments</div><h3>Who heard whom?</h3></div>
          <div class="rrd-toggle" role="group" aria-label="Choose the scripted scenario">
            <button type="button" data-scene="0">Gadfly asks</button>
            <button type="button" data-scene="1">Gadfly waits</button>
          </div>
        </div>
        <div class="rrd-board">
          <div class="rrd-graph">
            <div class="rrd-hint">Select a moment. Arrows point back to the remark being answered.</div>
            <div class="rrd-curves" aria-hidden="true"></div>
            <div class="rrd-nodes" role="group" aria-label="Seminar timeline"></div>
            <div class="rrd-key">
              <span><i></i>Substantive</span>
              <span><i class="rrd-dot"></i>Acknowledgment</span>
              <span><i class="rrd-dash"></i>Redirect</span>
            </div>
          </div>
          <div class="rrd-stats" aria-live="polite">
            <div class="rrd-small">Substantive replies</div>
            <div class="rrd-totals"></div>
            <div class="rrd-result"></div>
          </div>
        </div>
        <div class="rrd-focus">
          <div class="rrd-who"></div>
          <div class="rrd-controls">
            <button type="button" data-transport="play"></button>
            <button type="button" aria-label="Previous moment" data-transport="prev">${icon('prev')}</button>
            <button type="button" aria-label="Next moment" data-transport="next">${icon('next')}</button>
          </div>
          <div class="rrd-active" aria-live="polite" aria-atomic="true"></div>
        </div>
        <details class="rrd-details"><summary>Full transcript and reply links${icon('down')}</summary><div class="rrd-list"></div></details>
        <div class="rrd-note">Two scripted examples with hand-labeled replies. Counts cover the full scene and exclude acknowledgments and redirects. They don’t measure whether a speaker felt heard.</div>
      </div>
    </section>`;
    const pane=root.querySelector('.rr-dialogue');
    const el=sel=>pane.querySelector(sel);
    const ctrl=key=>el('[data-transport="'+key+'"]');
    const nodes=el('.rrd-nodes'), list=el('.rrd-list');
    let scene=0, step=2, timer=null, paused=false;
    const turns=()=>scenes[scene];
    function changeScene(n) {
      scene=n;
      const data=turns();
      pane.querySelectorAll('[data-scene]').forEach(b=>b.setAttribute('aria-pressed', String(Number(b.dataset.scene)===scene)));
      el('.rrd-totals').innerHTML=['Maya','Gadfly'].map(person=>{
        const amount=data.filter(t=>t.type==='reply' && data[t.to-1].who===person).length;
        return '<div class="rrd-count" style="color:'+actors[person]+'"><strong>'+amount+'</strong><span>to '+person+'</span></div>';
      }).join('');
      el('.rrd-result').textContent=scene===0 ?
        'Maya’s story goes unexplored. Two people answer the agent instead.' :
        'A classmate follows up on Maya’s story. She explains why she waited.';
      nodes.innerHTML=data.map((t,i)=>`<button type="button" data-moment="${i}" data-silent="${t.type==='wait'}" style="${colorVars(t.who)}" aria-label="Moment ${i+1}, ${t.who}, ${kinds[t.type]}${t.to?', to moment '+t.to:''}"><span class="rrd-step">${fmt(i+1)}</span><span>${t.who}</span></button>`).join('');
      list.innerHTML=data.map((t,i)=>`<button type="button" data-moment="${i}" style="${colorVars(t.who)}"><strong>${fmt(i+1)} · ${t.who}</strong><span>${t.line}</span><span class="rrd-relation">${kinds[t.type]}${t.to?' to '+fmt(t.to):''}</span></button>`).join('');
      render();
    }
    function render() {
      const data=turns(), t=data[step];
      el('.rrd-curves').innerHTML=arcs(data,step);
      pane.querySelectorAll('[data-moment]').forEach(b=>{
        b.setAttribute('aria-pressed',String(Number(b.dataset.moment)===step));
        b.dataset.target=String(Number(b.dataset.moment)===t.to-1);
      });
      const target=t.to ? data[t.to-1] : null;
      el('.rrd-who').innerHTML=`<span class="rrd-small">${fmt(step+1)} / 06</span><span class="rrd-owner" style="${colorVars(t.who)}">${t.who}</span>`+
        (target?`<button type="button" data-parent="${t.to-1}">to ${target.who} · ${fmt(t.to)}</button>`:'');
      el('.rrd-active').innerHTML=`<div class="rrd-quote">${t.type==='wait'?t.line:'“'+t.line+'”'}</div><div class="rrd-meaning"><b>${kinds[t.type]}.</b> ${t.note}</div>`;
      ctrl('prev').disabled=step===0;
      ctrl('next').disabled=step===data.length-1;
      ctrl('play').innerHTML=timer!==null ? icon('pause')+'Pause' : icon('play')+(paused?'Resume':'Replay');
    }
    function stop() {
      if(timer!==null) clearInterval(timer);
      timer=null;
      paused=false;
    }
    root.rrDialogueStop=stop;
    function play() {
      if(timer!==null) {stop();paused=true;render();return;}
      if(!paused || step===turns().length-1) step=0;
      paused=false;
      timer=setInterval(()=>{
        if(!pane.isConnected || document.hidden) {stop();paused=true;render();return;}
        step+=1;
        if(step>=turns().length-1) stop();
        render();
      },4400);
      render();
    }
    pane.addEventListener('click',event=>{
      const button=event.target.closest('button');
      if(!button || !pane.contains(button)) return;
      const item=button.dataset;
      if(item.transport==='play') {play();return;}
      stop();
      if(item.scene!==undefined) {changeScene(Number(item.scene));return;}
      if(item.moment!==undefined) step=Number(item.moment);
      else if(item.parent!==undefined) step=Number(item.parent);
      else if(item.transport==='prev') step=Math.max(0,step-1);
      else if(item.transport==='next') step=Math.min(turns().length-1,step+1);
      render();
      if(item.parent!==undefined) nodes.children[step].focus({preventScroll:true});
    });
    nodes.addEventListener('keydown',event=>{
      const keys=['ArrowLeft','ArrowRight','Home','End'];
      if(!keys.includes(event.key)) return;
      const pos=Number(event.target.dataset.moment);
      if(!Number.isInteger(pos)) return;
      event.preventDefault();
      stop();
      step=event.key==='Home'?0:event.key==='End'?turns().length-1:
        Math.max(0,Math.min(turns().length-1,pos+(event.key==='ArrowLeft'?-1:1)));
      render();
      nodes.children[step].focus({preventScroll:true});
    });
    changeScene(0);
  }
  window.PortfolioDemos=window.PortfolioDemos||{};
  window.PortfolioDemos.dialogue=init;
})();
