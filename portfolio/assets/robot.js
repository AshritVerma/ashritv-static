/* Scripted comparison for Gadfly on Jibo. The diagram animates the published
   decision paths, not sensor data. No audio, network requests or logging. */
(function () {
  "use strict";
  const demos = window.PortfolioDemos = window.PortfolioDemos || {};
  let instance = 0;
  const modes = [
    { label: "Question only", short: "Question", quiet: 0, total: 15, note: "The original prompt can request a turn or stay quiet. It has no way to acknowledge a story silently." },
    { label: "Optional nod", short: "Optional nod", quiet: 3, total: 9, note: "The model can choose to nod. It can still ask to speak when it hears a claim inside a story." },
    { label: "Nod on disclosure", short: "Nod rule", quiet: 6, total: 9, note: "The model flags a personal disclosure. Code then turns its response into a nod, even if it wanted to ask a question." }
  ];
  const stories = [
    { name: "Maya", title: "Opinion inside a story",
      opening: "Maya describes her grandfather, who has dementia.",
      continuation: "Maya’s grandfather, who has dementia, talks most to a smart speaker. “My mom says that’s a mercy.”",
      result: [
        "Gadfly challenged the story. One response asked which of the two had trouble remembering a conversation.",
        "The model heard “a mercy” as an argument to challenge. It asked to speak in all three runs.",
        "The software recognized a disclosure and required a nod. Maya’s story passed without a spoken turn in all three runs."
      ] },
    { name: "Theo", title: "Disclosure first",
      opening: "Theo opens with “This is kind of personal.”",
      continuation: "“This is kind of personal.” Theo signals from the start that he’s sharing a personal story.",
      result: [
        "Even with that opening, the original prompt treated Theo’s story as something to question.",
        "The model chose to nod at each sentence. It never asked to speak in any of Theo’s three runs.",
        "The rule also kept the robot silent through Theo’s story in all three runs. Here, making the nod optional worked just as well."
      ] },
    { name: "Jordan", title: "Claim first",
      opening: "Jordan says his uncle shared a video of a senator that turned out to be fake.",
      continuation: "By the time Jordan gets to the personal part of the story about his uncle’s video, Gadfly has already asked to speak.",
      result: [
        "The model heard a claim about the video and asked to speak. It questioned Jordan’s story.",
        "The model asked to challenge the claim about the video. Having a nod available did not stop it.",
        "The rule caught the later disclosure but couldn’t cancel the earlier request. Gadfly still questioned Jordan’s story in all three runs."
      ] }
  ];
  const css = `
    .rr-demo{--rr-ink:#1e2626;--rr-muted:#556563;--rr-edge:#d5dbd7;--rr-green:#00675d;--rr-paper:#fffefa;--rr-action:#00675d;--rr-lit:#4de5c7;--rr-tray:#e1f6eb;display:block;width:100%;min-width:0;color:var(--rr-ink);background:var(--rr-paper);font:400 15px/1.47 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;text-transform:none;letter-spacing:normal;text-align:left;border:1px solid var(--rr-edge);border-radius:16px;container:rr / inline-size;overflow:hidden;isolation:isolate;color-scheme:light}
    .rr-demo *,.rr-demo *:after,.rr-demo *:before{box-sizing:border-box}
    .rr-demo [hidden]{display:none!important}
    .rr-demo button,.rr-demo select{appearance:none;-webkit-appearance:none;cursor:pointer;font:inherit;margin:0;box-shadow:none;letter-spacing:normal;color:inherit;background:none;border:0;padding:0;transition:background-color .15s,color .15s;text-transform:none;min-width:0;min-height:0;line-height:1.25;white-space:normal;transform:none}
    .rr-demo button:disabled{cursor:default;opacity:.33}
    .rr-demo button:focus-visible,.rr-demo select:focus-visible,.rr-demo a:focus-visible{outline:3px solid #167eab;outline-offset:2px;z-index:2}
    .rr-demo .rr-mono{font:600 11px/1.35 ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.075em;text-transform:uppercase}
    .rr-demo .rr-top{padding:20px 24px 18px}
    .rr-demo .rr-kicker{display:flex;align-items:center;gap:8px;color:var(--rr-green)}
    .rr-demo .rr-kicker:before{content:'';width:7px;height:7px;background:currentColor;border-radius:50%}
    .rr-demo .rr-title{margin:8px 0 14px;color:inherit;letter-spacing:-.04em;text-transform:none;max-width:none}
    .rr-demo h3.rr-title{font-family:inherit;font-size:clamp(22px,3.65cqi,32px);font-weight:600;line-height:1.12}
    .rr-demo .rr-options{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;position:relative}
    .rr-demo button.rr-opt{display:flex;align-items:center;justify-content:center;min-height:44px;padding:10px 7px;background:#f7f7f3;border:1px solid #dce0db;border-radius:8px;color:#404d4c;font-weight:600;font-size:14px}
    .rr-demo button.rr-opt:hover{background:#e6eee8}
    .rr-demo button.rr-opt[aria-pressed=true]{background:#153c39;border-color:#153c39;color:#fff}
    .rr-demo .rr-short{display:none}
    .rr-demo .rr-note{color:var(--rr-muted);font-size:14px;line-height:1.45;margin-top:12px;min-height:2.9em;max-width:82ch}
    .rr-demo .rr-scene{display:grid;grid-template-columns:minmax(0,42%) minmax(0,1fr);background:#f5f5f0;border-block:1px solid var(--rr-edge)}
    .rr-demo .rr-visual{position:relative;display:flex;align-items:center;justify-content:center;padding:2px 0;background:#ebece6;overflow:hidden}
    .rr-demo svg.rr-stage{width:100%;height:auto;max-height:318px;display:block;overflow:visible}
    .rr-demo [data-action=ask]{--rr-action:#8c4b00;--rr-lit:#ffb637;--rr-tray:#ffedc9}
    .rr-demo [data-action=listen]{--rr-action:#455556;--rr-lit:#adb7b3;--rr-tray:#e5e9e5}
    .rr-demo [data-action=think]{--rr-action:#225f8c;--rr-lit:#69bfff;--rr-tray:#daeefb}
    .rr-demo .rr-ring{stroke:var(--rr-lit);transition:stroke .35s}
    .rr-demo .rr-glow{opacity:.38;transition:opacity .3s}
    .rr-demo [data-action=listen] .rr-glow{opacity:0}
    .rr-demo [data-action=nod] .rr-ring{stroke:#aab7b5}
    .rr-demo [data-action=nod] .rr-glow{opacity:0}
    .rr-demo .rr-callout,.rr-demo .rr-motion,.rr-demo .rr-voice{opacity:0;transition:opacity .18s}
    .rr-demo [data-action=ask] .rr-callout,.rr-demo [data-action=nod] .rr-motion,.rr-demo [data-action=speak] .rr-voice{opacity:1}
    .rr-demo .rr-head{transform-origin:157px 144px;transition:transform .48s cubic-bezier(.19,.71,.33,1)}
    .rr-demo .rr-eye{transform-origin:190px 91px;transition:transform .4s}
    .rr-demo [data-action=listen] .rr-eye{transform:translate(8px,0)}
    .rr-demo [data-action=ask] .rr-head{transform:rotate(-6deg) translateX(3px)}
    .rr-demo [data-action=nod] .rr-head{transform:rotate(6deg) translateY(4px)}
    .rr-demo [data-action=nod] .rr-eye{transform:translate(4px,7px) scaleY(.87)}
    .rr-demo [data-action=nod] .rr-head.rr-active{animation:rr-nod 1.22s ease-in-out 1}
    .rr-demo [data-action=speak] .rr-head.rr-active{animation:rr-speak 1.08s ease-in-out 2}
    .rr-demo [data-action=think] .rr-eye{transform:scale(.65) translateY(10px)}
    @keyframes rr-nod{0%,100%{transform:rotate(6deg) translateY(4px)}25%,68%{transform:rotate(17deg) translateY(9px)}50%,90%{transform:rotate(-2deg)}}
    @keyframes rr-speak{35%{transform:rotate(-4deg)}67%{transform:rotate(3deg) translateY(2px)}}
    .rr-demo .rr-copy{padding:18px 22px 16px;display:flex;flex-direction:column;justify-content:flex-start;min-width:0}
    .rr-demo .rr-label{display:flex;gap:12px;align-items:center;color:var(--rr-muted);justify-content:space-between}
    .rr-demo .rr-select{position:relative;display:flex;max-width:100%;align-items:center;margin-top:5px}
    .rr-demo .rr-select svg{position:absolute;right:10px;top:50%;transform:translateY(-50%);pointer-events:none}
    .rr-demo .rr-select select{width:100%;font-size:14px;font-weight:600;padding:10px 29px 10px 11px;border-radius:7px;background:var(--rr-paper);border:1px solid #cfd4d0;min-height:40px;text-overflow:ellipsis}
    .rr-demo .rr-select select:hover{border-color:var(--rr-green)}
    .rr-demo .rr-lines{font-size:clamp(16px,2.25cqi,19px);letter-spacing:-.02em;line-height:1.34;min-height:3.9em;margin:14px 0 16px;max-width:45ch;text-wrap:pretty}
    .rr-demo .rr-action{display:flex;gap:7px;align-items:center;color:var(--rr-action);font-weight:650;font-size:14px;letter-spacing:-.014em}
    .rr-demo .rr-action .rr-symbol{display:grid;place-items:center;flex:none;width:26px;height:26px;background:var(--rr-tray);border-radius:50%}
    .rr-demo .rr-explain{min-height:4.25em;margin-top:6px;font-size:14px;line-height:1.42;color:#3d4b49;text-wrap:pretty}
    .rr-demo .rr-controls{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 24px;border-bottom:1px solid var(--rr-edge)}
    .rr-demo .rr-controls button{display:inline-flex;align-items:center;justify-content:center;height:39px;width:39px;flex-shrink:0;border-radius:7px;border:1px solid var(--rr-edge);color:var(--rr-ink);background:var(--rr-paper)}
    .rr-demo .rr-controls svg,.rr-demo .rr-symbol svg,.rr-demo .rr-select svg{display:block;width:17px;height:17px;margin:0}
    .rr-demo .rr-controls button:enabled:hover{background:#e7eeea}
    .rr-demo .rr-controls .rr-go{font-size:14px;font-weight:600;background:var(--rr-ink);border-color:var(--rr-ink);color:#fff;gap:7px;width:100px}
    .rr-demo .rr-controls .rr-go:hover:enabled{background:#24514b}
    .rr-demo .rr-steps{display:flex;gap:3px;flex:1 1 0;min-width:20px;align-items:stretch;margin-inline:6px}
    .rr-demo .rr-controls button.rr-seg{background:none;border:0;border-radius:0;flex:1;width:auto;min-width:0;height:36px}
    .rr-demo .rr-seg:before{content:'';display:block;width:100%;height:4px;background:#d4dcd6;border-radius:2px}
    .rr-demo .rr-seg.rr-past:before{background:#87afa8}
    .rr-demo .rr-seg[aria-current=step]:before{background:var(--rr-green);height:7px}
    .rr-demo .rr-seg:hover:enabled:before{background:#256860}
    .rr-demo .rr-bottom{padding:18px 24px 20px}
    .rr-demo .rr-caption{font-size:15px;font-weight:620;line-height:1.3;letter-spacing:-.015em}
    .rr-demo .rr-sample{display:grid;grid-template-columns:minmax(132px,1fr) minmax(40px,2fr) 55px;gap:14px;align-items:center;color:#52615e;font-size:14px;line-height:1.35;margin-top:10px}
    .rr-demo .rr-sample.rr-chosen{color:var(--rr-green);font-weight:650}
    .rr-demo .rr-n{font-variant-numeric:tabular-nums;text-align:right}
    .rr-demo .rr-track{height:8px;background:#e7eae6;border-radius:2px}
    .rr-demo .rr-fill{height:100%;background:#81938d;border-radius:2px}
    .rr-demo .rr-chosen .rr-fill{background:#098273}
    .rr-demo .rr-footer{margin:14px 0 0;font-size:12px;color:var(--rr-muted);line-height:1.48;max-width:100ch}
    .rr-demo .rr-footer a{display:inline;padding:0;font:inherit;letter-spacing:normal;text-decoration:underline;text-underline-offset:2px;border:none;color:var(--rr-green);background:none}
    @container rr (max-width:650px){
      .rr-demo .rr-scene{grid-template-columns:minmax(0,1fr)}
      .rr-demo .rr-visual{height:215px}
      .rr-demo svg.rr-stage{height:100%}
      .rr-demo .rr-lines,.rr-demo .rr-explain,.rr-demo .rr-note{min-height:0}
      .rr-demo .rr-lines{margin:12px 0 13px}
      .rr-demo .rr-copy,.rr-demo .rr-top,.rr-demo .rr-bottom{padding:16px}
      .rr-demo .rr-controls{padding:10px 16px}
    }
    @container rr (max-width:460px){
      .rr-demo .rr-short{display:inline}
      .rr-demo .rr-long{display:none}
      .rr-demo button.rr-opt{font-size:13px;padding:8px 3px}
      .rr-demo .rr-controls{gap:5px;padding:9px 12px}
      .rr-demo .rr-controls .rr-go{width:85px;gap:4px;font-size:13px}
      .rr-demo .rr-sample{font-size:13px;grid-template-columns:115px minmax(36px,2fr) 44px;gap:7px}
      .rr-demo .rr-copy,.rr-demo .rr-top,.rr-demo .rr-bottom{padding:14px}
      .rr-demo .rr-visual{height:190px}
      .rr-demo .rr-select select{font-size:13px}
      .rr-demo .rr-title{margin-bottom:12px}
    }
    @media(prefers-reduced-motion:reduce){.rr-demo *{animation:none!important;transition:none!important}}
  `;
  const icons = {
    prev: '<path d="m14 5-7 7 7 7M4 5v14"/>',
    next: '<path d="m10 5 7 7-7 7M20 5v14"/>',
    select: '<path d="m6 9 6 6 6-6"/>',
    play: '<path fill="currentColor" d="M6 4v16l13-8z"/>',
    pause: '<path stroke-width="4" d="M8 5v14M16 5v14"/>',
    replay: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
    listen: '<path d="M4 10v4m4-8v12m4-15v18m4-14v10m4-7v4"/>',
    nod: '<path d="M12 3v17m-7-7 7 7 7-7"/>',
    ask: '<path d="M12 21V4m-7 7 7-7 7 7"/>',
    speak: '<path d="M20 10a8 8 0 0 1-8 8h-2l-5 3 1-5a8 8 0 1 1 14-6Z"/><path d="M9 9h6m-6 3h4"/>',
    think: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'
  };
  const icon = name => '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
  // Original schematic. A unique prefix isolates paint servers across embeds.
  function body(id) {
    return `<svg class="rr-stage" viewBox="0 0 330 286" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${id}-porcelain" x2=".96" y2=".22">
        <stop stop-color="#bac1bf"/><stop offset=".17" stop-color="#e2e5e1"/><stop offset=".42" stop-color="#f5f6f3"/><stop offset=".7" stop-color="#fff"/><stop offset="1" stop-color="#d2d7d3"/>
      </linearGradient>
      <linearGradient id="${id}-seam" x2="1" y2=".2">
        <stop stop-color="#484f50"/><stop offset=".7" stop-color="#b3bdb9"/><stop offset="1" stop-color="#657571"/>
      </linearGradient>
      <radialGradient id="${id}-hood" cx=".56" cy=".28" r=".78">
        <stop stop-color="#fff"/><stop offset=".54" stop-color="#fcfcf9"/><stop offset=".8" stop-color="#d5dbd7"/><stop offset="1" stop-color="#abb3b1"/>
      </radialGradient>
      <radialGradient id="${id}-lens" cx=".58" cy=".72" r=".82">
        <stop stop-color="#131b1d"/><stop offset=".58" stop-color="#0e1518"/><stop offset=".9" stop-color="#2f383b"/><stop offset="1" stop-color="#535c5e"/>
      </radialGradient>
      <radialGradient id="${id}-shadow"><stop stop-color="#263834" stop-opacity=".32"/><stop offset="1" stop-color="#263834" stop-opacity="0"/></radialGradient>
      <linearGradient id="${id}-throat" x2="0" y2="1">
        <stop stop-color="#203336" stop-opacity=".42"/><stop offset="1" stop-color="#203336" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="${id}-pupil"><stop offset=".24" stop-color="#fff"/><stop offset=".59" stop-color="#f5fffe"/><stop offset="1" stop-color="#cbe8e6"/></radialGradient>
      <filter id="${id}-bloom" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="3.5"/></filter>
    </defs>
    <g stroke="#c8ceca" fill="none" stroke-width=".8">
      <ellipse cx="160" cy="249" rx="124" ry="25" stroke-dasharray="2.8 4.4"/>
      <ellipse cx="160" cy="249" rx="101" ry="19"/>
      <path d="M27 249h19m228 0h19M160 269v10"/>
      <path d="M30 32h12m-6-6v12m252-6h12m-6-6v12"/>
    </g>
    <ellipse cx="151" cy="251" rx="106" ry="17" fill="url(#${id}-shadow)"/>
    <ellipse cx="159" cy="247" rx="64" ry="10" fill="#8d9894"/>
    <path d="M96 235q0-9 63-9t63 9v10q0 10-63 10t-63-10Z" fill="url(#${id}-porcelain)" stroke="#b3bdb8" stroke-width=".9"/>
    <path d="M97 246q9 8 62 8t62-8" stroke="#687674" stroke-width="2.6" fill="none"/>
    <path d="M95 234q0-9 64-9t64 9v5q-3 10-64 10t-64-10Z" fill="url(#${id}-seam)"/>
    <path class="rr-ring rr-glow" d="M95 237q8 9 64 9t64-9" stroke-width="12" fill="none" filter="url(#${id}-bloom)"/>
    <path class="rr-ring" d="M96 237q8 8.5 63 8.5t63-8.5" stroke-linecap="round" stroke-width="4.5" fill="none"/>
    <path d="M95 234q0-9 12-27l23-37 58-2 26 40q9 14 9 26c-4 13-124 13-128 0Z" fill="url(#${id}-porcelain)" stroke="#b6bdb9" stroke-width=".8"/>
    <path d="M116 193c15-5 57-6 92 6l-7-13c-27-10-58-13-82 1Z" fill="url(#${id}-seam)"/>
    <path d="M118 187c25-5 49-3 84 3l-15-31q-4-11 7-24l-69-5q9 16 5 29Z" fill="url(#${id}-porcelain)" stroke="#c1c9c5" stroke-width=".7"/>
    <path d="M115 193c27-6 58-4 94 6l-7-10c-32-8-54-8-83-3Z" fill="url(#${id}-porcelain)"/>
    <path d="M118 186c24-6 54-5 84 3" fill="none" stroke="#939f9d" stroke-width="1.3"/>
    <path d="M120 184c26-5 51-5 81 4" stroke="#f8faf9" fill="none"/>
    <path d="m116 193 13-32-9-29h71l-4 25 22 42c-33-10-69-13-93-6" fill="url(#${id}-throat)"/>
    <g class="rr-head">
      <g transform="rotate(-4 164 94)">
        <path d="M161 19c-58 0-83 30-83 75 0 40 27 70 81 70 29 0 48-5 63-18 16-13 28-32 28-55 0-27-14-49-36-61-14-8-33-11-53-11Z" fill="url(#${id}-hood)" stroke="#c0c9c4" stroke-width="1"/>
        <path d="M83 86c5-39 32-63 79-64" fill="none" stroke="#fff" stroke-width="1.6" opacity=".8"/>
        <path d="M114 31c-31 52-26 102 9 127" fill="none" stroke="#b0bfbb" stroke-width=".75" opacity=".6"/>
        <g fill="#899795" opacity=".65">
          <circle cx="96" cy="83" r="1"/><circle cx="94" cy="92" r="1"/><circle cx="95" cy="101" r="1"/><circle cx="96" cy="110" r="1"/>
        </g>
        <ellipse cx="181.5" cy="91" rx="67" ry="69.5" fill="#f6f9f7" stroke="#c9d0cc" stroke-width="1.2"/>
        <ellipse cx="185.5" cy="91" rx="63.5" ry="67" fill="#080e10" stroke="#71807c"/>
        <ellipse cx="186" cy="90.5" rx="61.5" ry="65.5" fill="url(#${id}-lens)"/>
        <path d="M129 88c12-13 40-35 92-43-10-11-23-16-34-16-32 0-56 26-58 59" opacity=".12" fill="#e2f1ef"/>
        <path d="M149 142c26 21 64 13 83-12" fill="none" stroke="#879994" opacity=".42" stroke-width="1.5"/>
        <circle cx="188" cy="38" r="3.6" fill="#121a1c"/><circle cx="189" cy="37" r="1.1" fill="#788c8f"/>
        <g class="rr-eye">
          <ellipse cx="190" cy="91" rx="19.2" ry="19.7" fill="#b3edec" opacity=".19" filter="url(#${id}-bloom)"/>
          <ellipse cx="190" cy="91" rx="15.8" ry="16.5" fill="url(#${id}-pupil)"/>
        </g>
      </g>
    </g>
    <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.2" opacity=".87">
      <g class="rr-motion" color="#26766d"><path d="M263 67q14 26 2 56l-4-11m4 11 10-5"/><path d="M273 63q9 16 9 36" stroke-width="1.2"/></g>
      <g class="rr-voice" color="#26766d"><path d="M260 77q7 12 0 24m7-31q13 20 1 38m7-45q18 26 1 52"/></g>
    </g>
    <g class="rr-callout">
      <path d="M224 49V28a9 9 0 0 1 9-9h64a9 9 0 0 1 9 9v21a9 9 0 0 1-9 9h-54l-10 9v-9a9 9 0 0 1-9-9Z" fill="#feebc5" stroke="#a56b1a"/>
      <text x="265" y="34" text-anchor="middle" fill="#6e4200" font-size="12" font-family="Arial, sans-serif" font-weight="600">I have</text>
      <text x="265" y="49" text-anchor="middle" fill="#6e4200" font-size="12" font-family="Arial, sans-serif" font-weight="600">a thought</text>
    </g></svg>`;
  }

  demos.robot = function (root) {
    const id = "rr-" + (++instance);
    const host = document.createElement("section");
    host.className = "rr-demo";
    host.setAttribute("aria-labelledby",id + "-title");
    host.innerHTML = `
      <style>${css}</style>
      <div class="rr-top">
        <div class="rr-kicker rr-mono">Scripted simulation</div>
        <h3 class="rr-title" id="${id}-title">Can Jibo listen without taking the floor?</h3>
        <div class="rr-options" role="group" aria-label="Response policy">
        ${modes.map((m,i)=>`<button class="rr-opt" type="button" data-mode="${i}" aria-label="${m.label}" title="${m.label}"><span class="rr-long">${m.label}</span><span class="rr-short">${m.short}</span></button>`).join("")}
        </div>
        <div class="rr-note"></div>
      </div>
      <div class="rr-scene">
        <div class="rr-visual">${body(id)}</div>
        <div class="rr-copy">
          <label class="rr-label rr-mono" for="${id}-speaker">Scripted story <span class="rr-count"></span></label>
          <div class="rr-select"><select id="${id}-speaker">${stories.map((s,i)=>`<option value="${i}">${s.name} · ${s.title}</option>`).join('')}</select>${icon("select")}</div>
          <div aria-live="polite" aria-atomic="true">
            <div class="rr-lines"></div>
            <div class="rr-action"><span class="rr-symbol"></span><span class="rr-decision"></span></div>
            <div class="rr-explain"></div>
          </div>
        </div>
      </div>
      <div class="rr-controls" role="group" aria-label="Story replay">
        <button class="rr-go" type="button"></button>
        <div class="rr-steps"></div>
        <button type="button" class="rr-prev" title="Previous step" aria-label="Previous step">${icon('prev')}</button>
        <button type="button" class="rr-next" title="Next step" aria-label="Next step">${icon('next')}</button>
      </div>
      <div class="rr-bottom">
        <div class="rr-caption">Runs with no spoken turn, across all three stories</div>
        ${modes.map(m=>`<div class="rr-sample"><span>${m.label}</span><span class="rr-track" aria-hidden="true"><span style="display:block;width:${100*m.quiet/m.total}%" class="rr-fill"></span></span><span class="rr-n">${m.quiet} / ${m.total}</span></div>`).join('')}
        <p class="rr-footer">These scenes illustrate logged decisions using paraphrased stories. The nods were simulated. Jibo was tested on a tabletop. No participant reactions were measured. All three conditions use the 0.65 threshold. <a href="https://drive.google.com/file/d/1jly92wq63nK7gUvqgPy6SWhwKIhJTjW8/view" target="_blank" rel="noopener noreferrer">Read Table 1 in the submitted report</a></p>
      </div>`;
    root.replaceChildren(host);
    const find = sel => host.querySelector(sel);
    const buttons = Array.from(host.querySelectorAll(".rr-opt"));
    const samples = Array.from(host.querySelectorAll(".rr-sample"));
    const storySelect = find("select");
    const steps = find(".rr-steps");
    const go = find(".rr-go");
    const head = find(".rr-head");
    let mode = 2, story = 0, step = 3, timer = null, playing = false;

    function path() {
      const s = stories[story];
      const quiet = mode === 2 ? story !== 2 : mode === 1 && story === 1;
      const firstClaim = story === 2;
      const firstNod = story === 1 && mode !== 0;
      const frame0 = ["listen", "Listening", s.opening, "Gadfly evaluates the first sentence while the speaker has the floor."];
      const frame1 = firstClaim
        ? ["ask","Asking to speak",s.opening,"The video sounds like a factual claim. The amber ring requests a turn before the rest of Jordan’s story arrives."]
        : firstNod
          ? ["nod","Nodding",s.opening,"A personal disclosure is clear from the first sentence. A nod acknowledges it without asking for a turn."]
          : ["listen","Listening",s.opening,"The speaker continues. Gadfly must decide whether the story calls for a response."];
      const frame2 = quiet
        ? ["nod","Acknowledging the speaker",s.continuation,mode===2 ? "The rule maps a recognized disclosure to a nod. There is no pending request to speak." : "The model selects a nod instead of a question."]
        : firstClaim && mode===2
          ? ["ask","Request still active",s.continuation,"Later sentences trigger nods. The code can change a new decision but cannot retract the raised hand."]
          : ["ask","Asking to speak",s.continuation,"The amber ring signals a question. A person decides whether to call on Jibo."];
      const frame3 = quiet
        ? ["nod","Nodded without speaking",s.continuation,s.result[mode]]
        : ["speak","Spoke when called on",s.continuation,s.result[mode]];
      return [frame0,frame1,frame2,frame3];
    }
    function stop() { clearTimeout(timer); timer = null; playing = false; }
    function draw() {
      const frames = path();
      const [action, title, lines, explanation] = frames[step];
      buttons.forEach((b,i)=>{ b.setAttribute("aria-pressed",String(mode===i)); samples[i].classList.toggle("rr-chosen",mode===i); });
      find(".rr-count").textContent = "Step " + (step+1) + " / " + frames.length;
      find(".rr-note").textContent = modes[mode].note;
      find(".rr-lines").textContent = lines;
      find(".rr-explain").textContent = explanation;
      find(".rr-scene").dataset.action = action;
      find(".rr-symbol").innerHTML = icon(action);
      find(".rr-decision").textContent = title;
      head.classList.remove("rr-active");
      head.getBoundingClientRect();
      head.classList.add("rr-active");
      if (!steps.children.length) {
        frames.forEach((_,i)=>{
          const b = document.createElement("button");
          b.type = "button";
          b.className = "rr-seg";
          b.addEventListener("click",()=>jump(i));
          steps.appendChild(b);
        });
      }
      Array.from(steps.children).forEach((b,i)=>{
        b.classList.toggle("rr-past",i<step);
        b.title = "Step " + (i+1) + " · " + frames[i][1];
        b.setAttribute("aria-label",b.title);
        if (i===step) b.setAttribute("aria-current","step"); else b.removeAttribute("aria-current");
      });
      find(".rr-prev").disabled = step === 0;
      find(".rr-next").disabled = step === frames.length-1;
      go.innerHTML = playing ? icon("pause")+"Pause" : step===3 ? icon("replay")+"Replay" : icon("play")+(step===0?"Play":"Resume");
    }
    function jump(i) { stop(); step = Math.max(0,Math.min(3,i)); draw(); }
    function advance() {
      if (!host.isConnected) { stop(); return; }
      if (step===3) stop();
      draw();
      if (playing) timer = setTimeout(()=>{ step += 1; advance(); }, [3600,4500,4600][step]);
    }
    buttons.forEach((b,i)=>b.addEventListener("click",()=>{ mode=i; jump(3); }));
    storySelect.addEventListener("change",()=>{ story=Number(storySelect.value); jump(3); });
    find(".rr-prev").addEventListener("click",()=>jump(step-1));
    find(".rr-next").addEventListener("click",()=>jump(step+1));
    go.addEventListener("click",()=>{
      if (playing) { stop(); draw(); return; }
      if (step === 3) step = 0;
      playing = true;
      advance();
    });
    draw();
    return stop;
  };
})();
