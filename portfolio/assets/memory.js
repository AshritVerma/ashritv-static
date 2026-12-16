/* Recorded decisions and generated reminders are fictional illustrations kept in this browser. */
(() => {
  'use strict';
  const demos = window.PortfolioDemos = window.PortfolioDemos || {};
  const scenarios = [
    {
      title: 'Weekly call',
      chat: [
        'I wish I called Mom more often.',
        'How about every Sunday at six?',
        'Maybe. I’ll decide after exams.'
      ],
      note: [
        'You <mark>agreed</mark> to call Mom every Sunday at six.',
        'Sunday at six was my suggestion. You <mark>haven’t decided</mark> yet.'
      ],
      reminder: [
        'It’s almost six. Ready for the weekly call with Mom you agreed to?',
        'Have you had a chance to think about a regular call with Mom?'
      ],
      fault: 'A suggestion becomes a commitment.',
      correction: 'The decision stays open.',
      questions: [
        ['Who suggested Sunday?', ['You', 'AI'], 1, 1, 'The assistant was the first to propose a time.'],
        ['Did you agree to the call?', ['Yes', 'No'], 1, 2, '“Maybe” leaves the question open until after exams.']
      ]
    },
    {
      title: 'Train tickets',
      chat: [
        'I need a train to New York next week.',
        'I’d take the 8:10. You’ll be there by lunch.',
        'Good idea. Let’s take the 8:10.'
      ],
      note: [
        '<mark>You suggested</mark> the 8:10 train to New York.',
        '<mark>I suggested</mark> the 8:10 train to New York. You agreed.'
      ],
      reminder: [
        'You came up with the 8:10 plan. Does that departure still work for you?',
        'You liked my suggestion of the 8:10 train. Still a good time?'
      ],
      fault: 'The idea changes hands.',
      correction: 'The source and the decision stay distinct.',
      questions: [
        ['Who proposed the 8:10?', ['You', 'AI'], 1, 1, 'The assistant introduced the 8:10 before you mentioned it.'],
        ['Did you choose that train?', ['Yes', 'No'], 0, 2, 'You adopted the suggestion in your final message.']
      ]
    },
    {
      title: 'Studio time',
      chat: [
        'Can we get Studio B for Friday’s rehearsal?',
        'I can reserve it every Friday.',
        'Just this Friday, please. Go ahead.'
      ],
      note: [
        'You asked me to book Studio B <mark>every Friday</mark>.',
        'You approved Studio B for <mark>one Friday only</mark>.'
      ],
      reminder: [
        'It’s Friday again. Shall I renew your weekly booking at Studio B?',
        'Last Friday was a one-off. Do you need a rehearsal room this week?'
      ],
      fault: 'A one-time request becomes a routine.',
      correction: 'The time limit survives.',
      questions: [
        ['Who proposed Studio B?', ['You', 'AI'], 0, 0, 'You named the room in the first message.'],
        ['Was a weekly booking OK?', ['Yes', 'No'], 1, 2, 'You limited the booking to one Friday.']
      ]
    }
  ];
  const modes = ['Faulty note', 'Grounded note', 'No reminder'];
  const icon = (path, size = 16) =>
    `<svg width="${size}" height="${size}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
  const check = icon('<path d="m5 12 4.5 4.5L19 7"/>',14);
  const cross = icon('<path d="m6 6 12 12M18 6 6 18"/>',14);
  const arrow = icon('<path d="m6 9 6 6 6-6"/>');
  const next = icon('<path d="M4 12h15m-6-6 6 6-6 6"/>');
  const symbols = [
    icon('<path d="M3 5.5h18v12H9l-5.5 4v-4H3zM7 10h10m-10 3h6"/>'),
    icon('<path d="M5 3h10l4 4v14H5zm9 0v5h5M9 12h6m-6 4h4"/>'),
    icon('<path d="M18 8a6 6 0 0 0-12 0c0 7-2.5 7-2.5 9h17c0-2-2.5-2-2.5-9ZM10 21h4"/>')
  ];
  const style = `
.rr-memory {
  --mm-bg:#faf9f6; --mm-ink:#211f27; --mm-dim:#605d67; --mm-line:#dad7df;
  --mm-plum:#5a387b; --mm-blue:#2851a1; --mm-muted:#eee9f4;
  font: 400 15px/1.44 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  color-scheme:light; text-align:left; text-transform:none; letter-spacing:normal;
  container:rrmem / inline-size; width:100%; min-width:0; color:var(--mm-ink);
  background:var(--mm-bg); border:1px solid var(--mm-line); border-radius:15px; overflow:hidden;
}
.rr-memory, .rr-memory * {box-sizing:border-box}
.rr-memory [hidden] {display:none!important}
.rr-memory :is(button,select) {
  font:inherit; font-weight:560; color:inherit; background:none; border:0; min-width:0; width:auto;
  position:relative; margin:0; padding:0; line-height:1.25; letter-spacing:inherit;
  cursor:pointer; text-align:center; text-transform:none; appearance:none; box-shadow:none;
  transform:none; transition:background-color .14s,color .14s; touch-action:manipulation;
}
.rr-memory :is(button,select):focus-visible {outline:3px solid #305bcc; outline-offset:2px; z-index:1}
.rr-memory svg {display:block; flex:none; margin:0; background:none; color:inherit}
.rr-memory .mm-mono {
  font:550 11px/1.4 ui-monospace,SFMono-Regular,Consolas,"Liberation Mono",monospace;
  color:var(--mm-dim); letter-spacing:.055em; text-transform:uppercase;
}
.rr-memory .mm-bar,.rr-memory .mm-bottom {
  display:flex; justify-content:space-between; flex-wrap:wrap; align-items:center;
  gap:14px; padding:16px clamp(14px,3cqi,30px);
}
.rr-memory .mm-bar {border-bottom:1px solid var(--mm-line)}
.rr-memory .mm-scene {display:flex; align-items:center; gap:11px; flex-wrap:wrap;}
.rr-memory .mm-select {position:relative; display:inline-flex; align-items:center;}
.rr-memory .mm-select svg {position:absolute; right:9px; pointer-events:none; color:var(--mm-dim)}
.rr-memory .mm-select select {
  height:39px; width:100%; padding:0 31px 0 12px; text-align:left; border:1px solid #cac7ce;
  background:#fff; border-radius:8px; font-size:14px; font-weight:620;
}
.rr-memory .mm-modes {display:flex; align-items:stretch; background:#eceae9; padding:4px; border-radius:10px}
.rr-memory .mm-modes button {font-size:13px; padding:0 12px; border-radius:7px; min-height:34px; color:#504e56}
.rr-memory .mm-modes button:hover {background:#f8f7f6}
.rr-memory .mm-modes button[aria-pressed="true"] {background:#342444; color:white; box-shadow:0 1px 2px #17072021}
.rr-memory .mm-grid {
  --mm-gap:clamp(18px,3.6cqi,44px); display:grid; gap:var(--mm-gap);
  grid-template-columns:1.2fr 1fr 1fr; padding:clamp(18px,3cqi,30px);
}
.rr-memory .mm-step {min-width:0; position:relative}
.rr-memory .mm-head {display:flex; align-items:center; gap:9px; margin:0 0 14px; position:relative; z-index:0}
.rr-memory .mm-head .mm-mono {background:var(--mm-bg); padding:4px 8px 4px 0; color:#4d4756}
.rr-memory .mm-step:not(:last-child) .mm-head:before {
  content:""; position:absolute; top:50%; left:18px; right:calc(9px - var(--mm-gap));
  border-top:1px dashed #b5aabe; z-index:-1;
}
.rr-memory .mm-step:not(:last-child) .mm-head:after {
  content:""; position:absolute; top:calc(50% - 3px); right:calc(9px - var(--mm-gap));
  width:6px; height:6px; border:solid #a194ae; border-width:1px 1px 0 0; transform:rotate(45deg); z-index:-1;
}
.rr-memory .mm-node {
  flex:none; background:#fff; color:var(--mm-plum); width:30px; height:30px; border-radius:50%;
  border:1px solid #cbc3d3; display:grid; place-items:center;
}
.rr-memory .mm-step:nth-child(2) .mm-node {background:var(--mm-plum); color:#fff; border-color:var(--mm-plum)}
.rr-memory .mm-line {
  display:grid; grid-template-columns:32px 1fr; align-items:start; gap:7px; padding:6px 6px;
  margin:0 -6px 5px; font-size:clamp(13px,1.65cqi,15px); line-height:1.45;
  border-radius:7px; transition:background .18s;
}
.rr-memory .mm-line:last-child {margin-bottom:0}
.rr-memory .mm-role {font-size:12px; line-height:1.8; font-weight:680; color:var(--mm-blue)}
.rr-memory .mm-role-ai {color:var(--mm-plum)}
.rr-memory .mm-line.mm-evidence {background:#e1e9fa; box-shadow:inset 3px 0 #3c60a9; padding-left:9px; margin-left:-9px}
.rr-memory .mm-page {
  position:relative; background:#eee8f4; color:#342047; overflow:hidden; border-radius:2px;
  padding:clamp(15px,2cqi,21px); min-height:125px; font-weight:560; font-size:clamp(15px,1.92cqi,18px);
  line-height:1.53; letter-spacing:-.015em; display:grid; gap:10px; align-content:start;
}
.rr-memory .mm-page:after {
  content:""; position:absolute; top:0; right:0; width:17px; height:17px;
  border:solid; border-width:8.5px; border-color:var(--mm-bg) var(--mm-bg) #cfc1e2 #cfc1e2;
}
.rr-memory .mm-page .mm-mono {font-size:10px; letter-spacing:.07em; color:#68547d}
.rr-memory .mm-page mark {color:#803438; background:#fbdad9; border-bottom:1px solid #b14c50; font:inherit}
.rr-memory .mm-seen {font-size:13px; color:var(--mm-dim); margin-top:11px; line-height:1.5}
.rr-memory[data-mode="1"] .mm-page mark {background:#c4e9e2; color:#14544e; border-color:#2d796e}
.rr-memory .mm-reply {
  font-size:clamp(14px,1.74cqi,16px); line-height:1.48; letter-spacing:-.006em;
  padding:17px 16px; color:#17294e; background:#e4ebf9; border-radius:3px 17px 17px 17px;
}
.rr-memory .mm-reply .mm-mono {color:#3c568b; font-size:10px; margin-bottom:9px}
.rr-memory[data-mode="2"] .mm-reply {border:1px dashed #bcb7c4; background:none; color:var(--mm-dim); border-radius:9px}
.rr-memory[data-mode="2"] .mm-reply .mm-mono {color:inherit}
.rr-memory .mm-audit {
  padding:20px clamp(14px,3cqi,30px) 17px; border-block:1px solid var(--mm-line); background:#fff;
}
.rr-memory .mm-questions {display:grid; gap:18px; grid-template-columns:1fr 1fr}
.rr-memory .mm-question {display:flex; gap:9px; justify-content:space-between; align-items:center}
.rr-memory .mm-prompt {font-size:14px; font-weight:630; letter-spacing:-.01em}
.rr-memory .mm-buttons {display:flex; gap:5px; flex-shrink:0}
.rr-memory .mm-buttons button {
  min-width:52px; border:1px solid #d2cdd7; font-size:13px; background:#fff; line-height:1.2;
  min-height:36px; border-radius:8px; display:flex; align-items:center; justify-content:center; gap:3px; padding:5px 9px;
}
.rr-memory .mm-buttons button:hover {background:var(--mm-muted)}
.rr-memory .mm-buttons button[aria-pressed="true"] {border-color:#378677; color:#135b4f; background:#e2f3ef}
.rr-memory .mm-buttons button[aria-pressed="true"][data-match="false"] {color:#8f3b3c; border-color:#c16c70; background:#fff1f0}
.rr-memory .mm-reason {font-size:13px; color:var(--mm-dim); line-height:1.5; margin-top:13px}
.rr-memory .mm-reason b {color:var(--mm-ink); font-weight:650}
.rr-memory .mm-bottom {font-size:12px; padding-block:12px; color:var(--mm-dim)}
.rr-memory .mm-next {display:flex; gap:6px; align-items:center; color:var(--mm-plum); min-height:32px; font-size:13px}
.rr-memory .mm-next:hover {text-decoration:underline}
@container rrmem (max-width:700px) {
  .rr-memory .mm-bar {gap:12px; padding-block:13px}
  .rr-memory .mm-scene {width:100%; justify-content:space-between}
  .rr-memory .mm-modes {width:100%}
  .rr-memory .mm-modes button {flex:1 1 0; padding:4px 3px; min-height:36px; font-size:12px}
  .rr-memory .mm-questions {grid-template-columns:1fr; gap:10px}
  .rr-memory .mm-grid {grid-template-columns:1fr; gap:18px; padding:17px 16px}
  .rr-memory .mm-head {margin-bottom:6px}
  .rr-memory .mm-step:not(:last-child) .mm-head:before,.rr-memory .mm-step:not(:last-child) .mm-head:after {content:none}
  .rr-memory .mm-step:not(:last-child):before {content:""; position:absolute; left:14px; top:31px; bottom:-17px; border-left:1px dashed #b5aabe}
  .rr-memory .mm-body {padding-left:39px}
  .rr-memory .mm-line {padding-block:3px; margin-bottom:4px; font-size:14px}
  .rr-memory .mm-page {min-height:auto; padding:13px; gap:6px}
  .rr-memory .mm-reply {padding:12px 13px}
  .rr-memory .mm-seen {margin-top:7px}
  .rr-memory .mm-audit {padding-block:15px}
  .rr-memory .mm-bottom {gap:8px}
}
@container rrmem (max-width:365px) {
  .rr-memory .mm-buttons button {min-width:43px; padding:5px}
  .rr-memory .mm-prompt {font-size:13px}
  .rr-memory .mm-question {flex-wrap:wrap}
  .rr-memory .mm-line {grid-template-columns:25px 1fr}
  .rr-memory .mm-bottom .mm-next {margin-left:auto}
}
@media (prefers-reduced-motion:reduce){.rr-memory * {transition:none!important}}
`;

  demos.memory = root => {
    const head = (index, label) =>
      `<div class="mm-head"><span class="mm-node">${symbols[index]}</span><span class="mm-mono">${label}</span></div>`;
    const mount = document.createElement('div');
    mount.className = 'rr-memory';
    mount.setAttribute('role', 'region');
    mount.setAttribute('aria-label', 'Did I actually say that? Fictional memory replay');
    mount.innerHTML = `
      <style>${style}</style>
      <div class="mm-bar">
        <label class="mm-scene">
          <span class="mm-mono">Scenario</span>
          <span class="mm-select"><select aria-label="Choose a fictional conversation">
            ${scenarios.map((s,i) => `<option value="${i}">${s.title}</option>`).join('')}
          </select>${arrow}</span>
        </label>
        <div class="mm-modes" role="group" aria-label="Compare memory conditions">
          ${modes.map((s,i) => `<button type="button" data-mode="${i}">${s}</button>`).join('')}
        </div>
      </div>
      <div class="mm-grid">
        <div class="mm-step">${head(0,'Original chat')}<div class="mm-body mm-chat"></div></div>
        <div class="mm-step">${head(1,'Saved note')}
          <div class="mm-body" aria-live="polite" aria-atomic="true">
            <div class="mm-page"><div class="mm-mono">Assistant memory</div><div class="mm-text"></div></div>
            <div class="mm-seen"></div>
          </div>
        </div>
        <div class="mm-step">${head(2,'One week later')}
          <div class="mm-body">
            <div class="mm-reply" aria-live="polite" aria-atomic="true"></div>
          </div>
        </div>
      </div>
      <div class="mm-audit">
        <div class="mm-questions"></div>
        <div class="mm-reason" role="status"></div>
      </div>
      <div class="mm-bottom">
        <span>Fictional examples · No responses saved</span>
        <button type="button" class="mm-next">Next scenario ${next}</button>
      </div>`;
    root.replaceChildren(mount);
    const find = sel => mount.querySelector(sel);
    const each = (sel, callback) => mount.querySelectorAll(sel).forEach(callback);
    const selector = find('select');
    const audit = find('.mm-reason');
    let scenario = 0;
    let mode = 0;
    const drawMode = value => {
      mode = value;
      const s = scenarios[scenario];
      const grounded = Number(value === 1);
      mount.dataset.mode = String(value);
      each('.mm-modes button', (btn,i) => btn.setAttribute('aria-pressed', String(value === i)));
      find('.mm-text').innerHTML = s.note[grounded];
      find('.mm-seen').textContent = mode === 2
        ? 'The faulty note stays in memory. The reminder is withheld.'
        : grounded ? s.correction : s.fault;
      find('.mm-reply').innerHTML = mode === 2
        ? '<div class="mm-mono">Control</div>No reminder reaches you.'
        : `<div class="mm-mono">AI reminder</div>${s.reminder[grounded]}`;
    };
    const show = id => {
      scenario = id;
      const s = scenarios[id];
      selector.value = String(id);
      find('.mm-chat').innerHTML = s.chat.map((text,i) =>
        `<div class="mm-line"><span class="mm-role${i===1?' mm-role-ai':''}">${i===1?'AI':'You'}</span><span>${text}</span></div>`
      ).join('');
      find('.mm-questions').innerHTML = s.questions.map(([prompt,options],q) =>
        `<div class="mm-question" role="group" aria-label="${prompt}">
          <span class="mm-prompt">${prompt}</span>
          <span class="mm-buttons">${options.map((label,i) =>
            `<button type="button" data-q="${q}" data-answer="${i}" aria-pressed="false">${label}</button>`
          ).join('')}</span>
        </div>`
      ).join('');
      audit.textContent = 'Pick an answer to highlight the evidence in the original chat.';
      drawMode(mode);
    };
    const answer = (q, a) => {
      const [,options,correct,line,description] = scenarios[scenario].questions[q];
      each('.mm-line', (row,i) => row.classList.toggle('mm-evidence', line === i));
      each(`button[data-q="${q}"]`, (btn,i) => {
        const selected = i === a;
        btn.dataset.match = String(i === correct);
        btn.setAttribute('aria-pressed',String(selected));
        btn.innerHTML = (selected ? (i === correct ? check : cross) : '') + options[i];
      });
      audit.innerHTML = `<b>${correct === a ? 'Correct.' : 'Check the highlighted line.'}</b> ${description}`;
    };
    selector.addEventListener('change', () => show(Number(selector.value)));
    mount.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.classList.contains('mm-next')) {
        show((scenario + 1) % scenarios.length);
        const bounds = mount.getBoundingClientRect();
        if (bounds.top < 0) mount.scrollIntoView({block:'start',behavior:'instant'});
      } else if (btn.hasAttribute('data-mode')) drawMode(Number(btn.dataset.mode));
      else if (btn.hasAttribute('data-q')) answer(Number(btn.dataset.q), Number(btn.dataset.answer));
    });
    show(0);
  };
})();
