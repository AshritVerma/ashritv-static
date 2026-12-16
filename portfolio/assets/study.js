// Closed, deterministic example. The series below are entirely fictional.
(function () {
  "use strict";
  const demos = window.PortfolioDemos = window.PortfolioDemos || {};
  demos.study = function (root) {
    // [initial use frequency, 6 delegation scores, 6 ownership scores]
    const data = [
      ["light", [3,4,3,4,3,3], [8,7,8,8,9,8]],
      ["light", [2,2,3,3,4,5], [8,8,8,7,7,6]],
      ["light", [5,4,3,4,5,4], [6,7,8,7,7,8]],
      ["light", [4,3,4,4,5,7], [9,8,8,8,7,6]],
      ["light", [2,3,4,5,7,6], [9,8,7,5,4,5]],
      ["light", [3,3,2,2,3,2], [6,7,8,9,7,8]],
      ["daily", [6,6,7,8,8,8], [6,6,5,5,4,4]],
      ["daily", [7,8,7,6,5,6], [8,7,6,7,8,8]],
      ["daily", [5,7,8,8,7,9], [6,6,5,6,7,6]],
      ["daily", [4,5,5,7,8,8], [7,7,6,5,4,5]],
      ["daily", [7,5,6,5,5,5], [4,6,6,7,7,8]],
      ["daily", [6,7,8,9,8,7], [8,7,6,6,7,8]]
    ];
    const measures = {
      1: ["Delegation", "How much of the thinking did you leave to AI this month?", "None", "All of it"],
      2: ["Idea ownership", "How much of the final idea felt like your own?", "None", "All of it"]
    };
    const state = {metric:1, group:"all", month:5, lines:true};
    const choices=(key,items,label)=>`<div class="st-switch" role="group" aria-label="${label}">${items.map(([value,text])=>`<button type="button" data-choice="${key}" data-value="${value}" aria-pressed="false">${text}</button>`).join("")}</div>`;
    root.innerHTML=`
<style>
.rr-study{
  --ink:#181f29;--paper:#faf9f6;--muted:#566170;--cobalt:#234fcd;--hair:#d8dbe0;
  --mono:ui-monospace,"SFMono-Regular",Consolas,monospace;
  color-scheme:light;container-type:inline-size;width:100%;background:var(--paper);color:var(--ink);border:1px solid var(--hair);border-radius:16px;overflow:hidden;
  font:400 15px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:left;letter-spacing:normal;
}
.rr-study,.rr-study *{box-sizing:border-box}
.rr-study :is(button,select,label,input){font:inherit;letter-spacing:normal;color:inherit;line-height:1.2;text-transform:none;margin:0}
.rr-study button{background:transparent;position:static;box-shadow:none;min-height:34px;height:auto;width:auto;border:0;font-weight:600;font-size:13px;cursor:pointer}
.rr-study :is(button,select,summary,input):focus-visible{outline:3px solid var(--cobalt);outline-offset:2px}
.rr-study :is(.st-bar,.st-config,.st-foot,.st-legend){display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.rr-study .st-bar{background:#fff;border-bottom:1px solid var(--hair);padding:14px 22px}
.rr-study .st-head{font-size:17px;font-weight:650;letter-spacing:-.02em}
.rr-study .st-tag,.rr-study .st-label{font:500 11px/1.4 var(--mono);text-transform:uppercase;color:var(--muted);letter-spacing:.055em}
.rr-study .st-tag{color:#803628;background:#faebe3;border:1px solid #ebcebf;display:inline-block;border-radius:5px;padding:4px 7px}
.rr-study .st-config{padding:16px 22px;gap:14px}
.rr-study .st-switch{display:flex;border-radius:9px;background:#e8e9eb;padding:3px;gap:2px;align-items:stretch}
.rr-study .st-switch button{color:#38424f;border-radius:7px;padding:7px 12px;flex:1;white-space:nowrap}
.rr-study .st-switch button:hover{background:#f6f7f9}
.rr-study .st-switch button[aria-pressed=true]{background:#1e2734;color:#fff}
.rr-study .st-filter{display:flex;align-items:center;gap:9px;font-size:13px;flex-wrap:wrap}
.rr-study .st-filter select{appearance:auto;background:white;min-height:38px;padding:6px 8px;border:1px solid #c4c8d1;border-radius:7px;font-weight:550;width:auto;cursor:pointer}
.rr-study .st-body{background:#fff;border-block:1px solid var(--hair);padding:18px 22px 14px}
.rr-study .st-prompt{letter-spacing:-.018em;font-size:17px;line-height:1.4;font-weight:550;margin-bottom:3px}
.rr-study .st-note{font-size:13px;line-height:1.5;color:var(--muted)}
.rr-study .st-values{display:grid;grid-template-columns:1.12fr 1fr 1fr;gap:12px;margin:20px 0;line-height:1}
.rr-study .st-measure{display:grid;align-content:start;gap:7px}
.rr-study .st-measure+.st-measure{padding-left:16px;border-left:1px solid var(--hair)}
.rr-study .st-count{font-weight:550;font-variant-numeric:tabular-nums;font-size:clamp(21px,4.8cqi,35px);letter-spacing:-.04em}
.rr-study .st-main{color:var(--cobalt)}
.rr-study .st-caption{font-size:12px;color:var(--muted);margin-left:4px}
.rr-study .st-chart{width:100%;cursor:pointer;touch-action:pan-y}
.rr-study .st-chart svg{display:block;width:100%;height:auto;overflow:visible;margin:0;padding:0;border:0}
.rr-study .st-months{display:flex;margin:0 6px 0 24px;position:relative;justify-content:space-between;gap:2px}
.rr-study .st-months button{color:var(--muted);font:500 12px var(--mono);padding:3px 0;border-radius:6px;flex:1}
.rr-study .st-months button:hover{background:#f0f3fc}
.rr-study .st-months button[aria-pressed=true]{background:#e8eeff;color:#173ea7;font-weight:650}
.rr-study .st-legend{margin-top:14px;justify-content:flex-start;column-gap:17px;color:var(--muted);font-size:12px}
.rr-study .st-legend span,.rr-study .st-legend label{display:flex;gap:6px;align-items:center}
.rr-study .st-legend i{display:block;width:16px;height:3px;background:var(--cobalt);border-radius:1px}
.rr-study .st-legend .st-area{height:11px;background:#dee8fd;border:1px solid #c1d0ed}
.rr-study .st-legend label{margin-left:auto;cursor:pointer}
.rr-study .st-legend input{display:inline-block;appearance:auto;width:15px;height:15px;accent-color:var(--cobalt);padding:0;cursor:pointer}
.rr-study .st-foot{padding:13px 22px;gap:10px}
.rr-study .st-foot .st-note{max-width:64ch;flex:1 1 260px}
.rr-study .st-foot button{border:1px solid #bbc0c8;border-radius:6px;padding:5px 10px;font-size:12px;white-space:nowrap}
.rr-study .st-foot button:hover{background:#eeece8}
.rr-study details{display:block;margin:0;padding:0 22px 14px;font-size:13px;color:var(--muted);background:none;border:none}
.rr-study summary{display:list-item;cursor:pointer;font-size:13px;color:var(--ink);font-weight:600;padding:3px 0;line-height:1.5}
.rr-study details div{padding-top:8px}
.rr-study table{margin:12px 0 0;border-collapse:collapse;width:100%;text-align:right;font:500 12px/1.4 var(--mono);color:var(--ink)}
.rr-study :is(th,td){text-align:right;padding:7px 5px;border-block:1px solid var(--hair);font-weight:inherit;background:none}
.rr-study :is(th,td):first-child{text-align:left}
.rr-study tr.st-selected{background:#e8eeff}
@container (max-width:590px){
.rr-study :is(.st-bar,.st-config,.st-body,.st-foot){padding:13px}
.rr-study details{padding:0 13px 13px}
.rr-study .st-config{gap:10px}
.rr-study .st-switch,.rr-study .st-filter{width:100%;justify-content:space-between}
.rr-study .st-filter select{flex:1}
.rr-study .st-switch button{min-height:36px;font-size:13px;padding:6px}
.rr-study .st-legend{gap:12px}
.rr-study .st-legend label{margin-left:0}
.rr-study .st-values{gap:6px;margin:14px 0}
.rr-study .st-label{font-size:10px;letter-spacing:.015em;line-height:1.4}
.rr-study .st-measure+.st-measure{padding-left:8px}
.rr-study .st-measure{display:flex;flex-direction:column;justify-content:space-between;gap:6px}
.rr-study .st-caption{display:none}
.rr-study .st-head{font-size:16px}
.rr-study .st-tag{font-size:10px}
.rr-study .st-prompt{font-size:16px}
.rr-study .st-months button{font-size:11px}
.rr-study table{font-size:11px}
.rr-study :is(th,td){padding:7px 3px}
}
</style>
<div class="rr-study" role="region" aria-label="Synthetic longitudinal study explorer">
  <div class="st-bar"><div class="st-head">Six monthly check-ins</div><span class="st-tag">Synthetic data</span></div>
  <div class="st-config">
    ${choices("metric",[[1,"Delegation"],[2,"Idea ownership"]],"Question to chart")}
    <label class="st-filter">Initial AI use
      <select aria-label="Filter by initial AI use">
        <option value="all">Everyone</option><option value="light">Less than daily</option><option value="daily">Daily</option>
      </select>
    </label>
  </div>
  <div class="st-body">
    <div data-field="prompt" class="st-prompt"></div>
    <div data-field="scale" class="st-note"></div>
    <div class="st-values" aria-live="polite" aria-atomic="true">
      <div class="st-measure">
        <div data-field="month" class="st-label"></div>
        <div><span class="st-count st-main" data-field="mean"></span><span class="st-caption">/ 10</span></div>
      </div>
      <div class="st-measure">
        <div class="st-label">From month 1</div>
        <div><span data-field="delta" class="st-count"></span><span class="st-caption">pts</span></div>
      </div>
      <div class="st-measure">
        <div class="st-label">Score range</div>
        <div><span class="st-count" data-field="range"></span><span data-field="n" class="st-caption"></span></div>
      </div>
    </div>
    <div class="st-chart" data-field="plot"></div>
    <div class="st-months" role="group" aria-label="Select a month">
      ${Array.from({length:6},(_,i)=>`<button type="button" data-choice="month" data-value="${i}" aria-label="Month ${i+1}" aria-pressed="false">M${i+1}</button>`).join("")}
    </div>
    <div class="st-legend">
      <span><i></i> Mean</span><span><i class="st-area"></i> Middle 50%</span>
      <label><input type="checkbox" checked> Individual paths</label>
    </div>
  </div>
  <div class="st-foot">
    <div class="st-note">The sign-up flow is built. All 12 profiles here are fictional. This is a dashboard prototype, with no participant data or study findings.</div>
    <button type="button" data-reset>Reset view</button>
  </div>
  <details>
    <summary>How to read this chart</summary>
    <div>The scores illustrate two possible self-report questions. Select a month on the chart or with the buttons to inspect its average, change from month 1 and lowest and highest scores. Each thin line connects one fictional person’s answers. The shaded band spans the 25th to 75th percentiles, using linear interpolation.</div>
    <div>Initial use groups refer to the first month only. Six profiles use AI daily and six less often. All profiles have six responses. These invented trajectories illustrate variation and cannot establish a causal effect of AI.</div>
    <table aria-label="Summary of synthetic scores">
      <thead><tr><th>Month</th><th>Mean</th><th>Low</th><th>High</th><th>n</th></tr></thead>
      <tbody data-field="rows"></tbody>
    </table>
  </details>
</div>`;
    const panel = root.querySelector(".rr-study");
    const field = k => panel.querySelector('[data-field="'+k+'"]');
    const select = panel.querySelector("select");
    const checkbox = panel.querySelector('input[type="checkbox"]');
    const plot = field("plot");
    const quantile = (sorted,p) => {
      const i=(sorted.length-1)*p, j=Math.floor(i);
      return sorted[j]+(sorted[Math.ceil(i)]-sorted[j])*(i-j);
    };
    const fmt = v => v.toFixed(1);
    const months = [0,1,2,3,4,5];
    function render(){
      select.value=state.group;
      checkbox.checked=state.lines;
      panel.querySelectorAll("[data-choice]").forEach(b=>b.setAttribute("aria-pressed",String(state[b.dataset.choice]===Number(b.dataset.value))));
      const group = data.filter(p=>state.group==="all"||p[0]===state.group).map(p=>p[state.metric]);
      const n=group.length;
      const cols=months.map(i=>{
        const values=group.map(person=>person[i]).sort((a,b)=>a-b);
        return {avg: values.reduce((s,v)=>s+v,0)/n, low:values[0], high:values[n-1], p25:quantile(values,.25), p75:quantile(values,.75)};
      });
      const [title,question,lowLabel,highLabel]=measures[state.metric];
      const k=state.month, c=cols[k], delta=c.avg-cols[0].avg;
      field("prompt").textContent=question;
      field("scale").textContent="0 = "+lowLabel+"   ·   10 = "+highLabel+"   ·   "+n+" fictional profiles";
      field("month").textContent="Month "+(k+1)+" mean";
      field("mean").textContent=fmt(c.avg);
      field("delta").textContent=(delta>0?"+":delta<0?"−":"")+fmt(Math.abs(delta));
      field("range").textContent=c.low+"–"+c.high;
      field("n").textContent="n = "+n;
      field("rows").innerHTML=cols.map((m,i)=>`<tr ${k===i?'class="st-selected"':""}><th scope="row">M${i+1}</th><td>${fmt(m.avg)}</td><td>${m.low}</td><td>${m.high}</td><td>${n}</td></tr>`).join("");
      const w=Math.max(220,plot.clientWidth||650), h=Math.round(Math.max(162,Math.min(228,w*.38)));
      const x=i=>24+(w-30)*(i+.5)/6;
      const y=v=>h-10-(h-22)*v/10;
      const d=values=>values.map((s,i)=>[x(i),y(s)].join(",")).join(" ");
      const coord=key=>cols.map(m=>m[key]);
      const polygon=d(coord("p75"))+" "+d(coord("p25")).split(" ").reverse().join(" ");
      const grid=[0,2,4,6,8,10].map(v=>`<path d="M24 ${y(v)}H${w-6}" stroke="#e4e6ec" stroke-width="1"/><text x="16" y="${y(v)+4}" fill="#5f6570" font-family="monospace" font-size="11" text-anchor="end">${v}</text>`).join("");
      const oneByOne=state.lines?group.map(person=>`<polyline points="${d(person)}" stroke="#667b9e" opacity=".35" fill="none" stroke-width="1.12" stroke-linejoin="round"/>`).join(""):"";
      const circles=cols.map((m,i)=>`<circle cx="${x(i)}" cy="${y(m.avg)}" r="${i===k?5.5:3.4}" stroke="${i===k?"#fff":"#234fcd"}" stroke-width="${i===k?2.5:2}" fill="${i===k?"#234fcd":"#fff"}"/>`).join("");
      plot.innerHTML=`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}. Synthetic mean scores over six months for ${n} profiles, ${coord("avg").map(fmt).join(", ")}.">
        ${grid}
        <polygon points="${polygon}" fill="#dfe8ff"/>
        ${oneByOne}
        <path d="M${x(k)} 7V${h-4}" stroke="#234fcd" stroke-width="1.4" stroke-dasharray="3 4" opacity=".73"/>
        <polyline points="${d(coord("avg"))}" fill="none" stroke="#234fcd" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
        <circle cx="${x(k)}" cy="${y(c.avg)}" r="10" fill="#234fcd" opacity=".14"/>
        ${circles}
      </svg>`;
    }
    panel.addEventListener("click",e=>{
      const b=e.target.closest("button");
      if(!b) return;
      if(b.hasAttribute("data-reset")){
        Object.assign(state,{metric:1,group:"all",month:5,lines:true});
        panel.querySelector("details").open=false;
      }else if(b.dataset.choice) state[b.dataset.choice]=Number(b.dataset.value);
      render();
    });
    select.addEventListener("change",()=>{state.group=select.value;render();});
    checkbox.addEventListener("change",()=>{state.lines=checkbox.checked;render();});
    plot.addEventListener("click",ev=>{
      const box=plot.getBoundingClientRect();
      state.month=Math.max(0,Math.min(5,Math.floor((ev.clientX-box.left-24)*6/(box.width-30))));
      render();
    });
    render();
    if (typeof ResizeObserver!=="undefined"){
      let lastWidth = plot.clientWidth;
      const obs=new ResizeObserver(()=>{
        if(!panel.isConnected){obs.disconnect();return;}
        if(plot.clientWidth!==lastWidth){lastWidth=plot.clientWidth;render();}
      });
      obs.observe(plot);
      return ()=>obs.disconnect();
    }
  };
})();
