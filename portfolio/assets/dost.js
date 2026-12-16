// A deterministic conversation simulator. No network, persistence or message transport.
(function () {
  "use strict";
  const demos = window.PortfolioDemos = window.PortfolioDemos || {};
  demos.dost = function (root) {
    const defaultPlace = "the courtyard at Birch Café";
    const fresh = () => ({
      mode: "draft", role: "ari", ask: "recall", ari: true, sam: true,
      place: defaultPlace, approved: false
    });
    let state = fresh();
    const icon = (path, size = 16) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
    const undo = icon('<path d="M3 5v6h6M3 11a9 9 0 1 1 2 7"/>');
    const chat = icon('<path d="M19 12a8 8 0 1 0-15 3l-1 5 5-1a8 8 0 0 0 11-7Z"/><path d="M8 12h0m3 0h0m3 0h0" stroke-width="2.5"/>', 21);
    const pin = icon('<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>');
    const privacy = icon('<path d="M12 2 4 5v6c0 5 3 9 8 11 5-2 8-6 8-11V5L12 2Z"/><path d="m8 12 3 3 5-6"/>', 15);
    const select = (key, items, label) => `<div class="dt-select" role="group" aria-label="${label}">${items.map(([value,name]) => `<button type="button" data-set="${key}" data-value="${value}" aria-pressed="false">${name}</button>`).join("")}</div>`;
    root.innerHTML = `
<style>
.rr-dost{
  --ink:#24221f;--paper:#faf9f6;--faint:#69635c;--key:#a63a22;--line:#d9d6cf;--wash:#fae9df;
  --mono:ui-monospace,"SFMono-Regular",Consolas,monospace;
  color-scheme:light;container-type:inline-size;width:100%;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:16px;overflow:hidden;
  font:400 15px/1.44 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:normal;text-align:left;
}
.rr-dost,.rr-dost *{box-sizing:border-box}
.rr-dost [hidden]{display:none!important}
.rr-dost :is(button,label,input){font:inherit;letter-spacing:normal;color:inherit;line-height:1.25;margin:0;text-transform:none}
.rr-dost button{
  border:0;min-height:34px;height:auto;display:inline-flex;background:transparent;box-shadow:none;position:static;
  align-items:center;justify-content:center;gap:6px;padding:5px 8px;width:auto;font-weight:600;font-size:13px;cursor:pointer;border-radius:6px;transition:background-color .15s;
}
.rr-dost button:hover{background:#ece9e3}
.rr-dost :is(button,input):focus-visible{outline:3px solid #155cbe;outline-offset:2px}
.rr-dost svg{display:inline-block;flex:none;margin:0;vertical-align:middle}
.rr-dost .dt-top,.rr-dost .dt-flex{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.rr-dost .dt-top{padding:12px 20px;background:#fff;border-bottom:1px solid var(--line)}
.rr-dost .dt-title{font-size:17px;display:flex;gap:9px;align-items:center;font-weight:650;letter-spacing:-.03em}
.rr-dost .dt-title svg{color:var(--key)}
.rr-dost .dt-mono{font:500 11px/1.4 var(--mono);letter-spacing:.055em;text-transform:uppercase;color:var(--faint)}
.rr-dost .dt-tabs{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:15px 20px;border-bottom:1px solid var(--line)}
.rr-dost .dt-tabs .dt-select{flex:1}
.rr-dost .dt-select{display:flex;align-items:stretch;border:1px solid var(--line);border-radius:9px;background:#eeede8;padding:3px;gap:2px}
.rr-dost .dt-select button{flex:1;min-height:32px;white-space:nowrap;color:#57514c}
.rr-dost .dt-select button:hover{background:#e4e0d9}
.rr-dost .dt-select button[aria-pressed=true]{background:#fff;color:var(--ink);box-shadow:0 1px 3px #34241f23}
.rr-dost .dt-mode button[aria-pressed=true]{background:var(--ink);color:#fff}
.rr-dost .dt-grid{display:grid;grid-template-columns:minmax(0,1.13fr) minmax(0,1fr)}
.rr-dost .dt-grid>div{padding:19px 20px;min-width:0}
.rr-dost .dt-chat{background:#f3f0ea;display:flex;flex-direction:column;gap:11px;border-right:1px solid var(--line)}
.rr-dost .dt-chat .dt-select button{min-width:53px}
.rr-dost .dt-stamp{align-self:center;font:500 11px/1.35 var(--mono);letter-spacing:.01em;color:var(--faint);margin:2px 0 -3px}
.rr-dost .dt-msg{align-self:flex-start;width:fit-content;max-width:89%;font-size:14px;line-height:1.4;padding:10px 13px;background:white;
  border-radius:15px 15px 15px 3px;box-shadow:0 1px 1px #1111;overflow-wrap:anywhere}
.rr-dost .dt-msg.dt-mine{background:var(--ink);color:white;align-self:flex-end;border-radius:15px 15px 3px 15px}
.rr-dost .dt-msg .dt-by{font-size:11px;display:block;font-weight:650;color:#72412d;line-height:1.3;margin-bottom:2px}
.rr-dost .dt-msg.dt-mine .dt-by{color:#e4ded5}
.rr-dost .dt-msg.dt-active{background:var(--wash);color:#582517}
.rr-dost .dt-msg.dt-active .dt-by{color:var(--key)}
.rr-dost .dt-msg.dt-unsent{border:1px dashed #bc674b;box-shadow:none}
.rr-dost .dt-empty{font-size:13px;color:var(--faint);align-self:center;padding:8px;text-align:center}
.rr-dost .dt-primary{background:var(--key);color:white;min-height:35px;padding:7px 12px}
.rr-dost .dt-primary:hover{background:#812b18}
.rr-dost .dt-approve{align-self:flex-end}
.rr-dost .dt-controls{display:flex;flex-direction:column;gap:15px}
.rr-dost .dt-group{display:grid;gap:8px}
.rr-dost .dt-group+.dt-group{padding-top:14px;border-top:1px solid var(--line)}
.rr-dost .dt-note{font-size:13px;line-height:1.4;color:var(--faint);overflow-wrap:anywhere}
.rr-dost .dt-toggle{display:flex;align-items:center;gap:10px;cursor:pointer;font-size:14px;min-height:25px;justify-content:space-between}
.rr-dost .dt-toggle input{display:block;appearance:none;flex:none;width:35px;height:21px;cursor:pointer;border-radius:30px;background:#8b8880;border:1px solid transparent;padding:2px}
.rr-dost .dt-toggle input::after{content:"";display:block;height:15px;width:15px;background:#fff;border-radius:50%}
.rr-dost .dt-toggle input:checked{background:var(--key)}
.rr-dost .dt-toggle input:checked::after{transform:translateX(14px)}
.rr-dost .dt-location{display:flex;align-items:center;gap:6px;font-size:14px;font-weight:600;overflow-wrap:anywhere}
.rr-dost .dt-location svg{color:var(--key)}
.rr-dost .dt-actions{display:flex;flex-wrap:wrap;gap:3px}
.rr-dost .dt-actions button{border:1px solid var(--line);min-height:30px}
.rr-dost .dt-actions .dt-primary{border-color:transparent}
.rr-dost .dt-editor{display:grid;gap:7px}
.rr-dost .dt-editor input{display:block;max-width:100%;width:100%;background:white;border:1px solid #90867f;padding:8px;font-size:16px;border-radius:7px}
.rr-dost .dt-bottom{border-top:1px solid var(--line);display:flex;gap:12px;align-items:flex-start;padding:15px 20px;background:#fff}
.rr-dost .dt-bottom svg{color:var(--key);margin-top:3px}
.rr-dost .dt-status{font-weight:650;font-size:14px;margin-bottom:2px}
.rr-dost .dt-foot{font-size:12px;background:var(--paper);color:var(--faint);border-top:1px solid var(--line);padding:10px 20px}
@container (max-width:680px){
.rr-dost .dt-grid{grid-template-columns:minmax(0,1fr)}
.rr-dost .dt-chat{border-right:0;border-bottom:1px solid var(--line)}
.rr-dost .dt-grid>div,.rr-dost .dt-top,.rr-dost .dt-tabs,.rr-dost .dt-bottom,.rr-dost .dt-foot{padding:13px 14px}
.rr-dost .dt-chat{gap:9px}
.rr-dost .dt-msg{padding:8px 11px}
.rr-dost .dt-select button{min-height:36px}
.rr-dost .dt-toggle{min-height:32px}
.rr-dost .dt-tabs .dt-select{flex-basis:100%}
.rr-dost .dt-mode{order:-1}
}
@container (max-width:380px){
.rr-dost .dt-select button{padding:5px 4px;font-size:12px}
.rr-dost .dt-title{font-size:15px}
.rr-dost .dt-mono{font-size:10px}
}
</style>
<div class="rr-dost" role="region" aria-label="Döst fictional conversation simulator">
  <div class="dt-top">
    <div class="dt-title">${chat} Döst <span class="dt-mono">/ Sandbox</span></div>
    <button type="button" data-act="reset">${undo} Reset</button>
  </div>
  <div class="dt-tabs"><span class="dt-mono">Incoming text</span>${select("ask",[["recall","Confirm a plan"],["change","Change the day"]],"Incoming text")}</div>
  <div class="dt-grid">
    <div class="dt-chat">
      <div class="dt-flex"><span class="dt-mono">View as</span>${select("role",[["ari","Ari"],["sam","Sam"]],"View as")}</div>
      <div class="dt-stamp">Thursday</div>
      <div class="dt-msg" data-from="sam"><span class="dt-by">Sam</span>Coffee on Saturday at 10?</div>
      <div class="dt-msg" data-from="ari"><span class="dt-by">Ari</span>Definitely! Our usual spot.</div>
      <div class="dt-stamp">Friday</div>
      <div class="dt-msg" data-from="sam"><span class="dt-by">Sam</span><span data-out="question"></span></div>
      <div class="dt-msg dt-active" data-out="bubble"><span class="dt-by" data-out="by"></span><span data-out="answer"></span></div>
      <button type="button" data-act="approve" class="dt-primary dt-approve">Preview approval</button>
      <div class="dt-empty" data-out="empty">No reply yet.</div>
    </div>
    <div class="dt-controls">
      <div class="dt-group dt-mode">
        <div class="dt-mono">Ari’s assistant</div>
        ${select("mode",[["remember","Remember"],["draft","Draft"],["auto","Auto-reply"]],"Ari’s autonomy setting")}
        <div class="dt-note" data-out="description"></div>
      </div>
      <div class="dt-group">
        <div class="dt-mono">Consent to assistance</div>
        ${["Ari","Sam"].map(name=>`<label class="dt-toggle">${name} <input type="checkbox" role="switch" data-permit="${name.toLowerCase()}" aria-label="${name} allows assistance" checked></label>`).join("")}
      </div>
      <div class="dt-group">
        <div class="dt-mono">Ari’s memory of Sam</div>
        <div class="dt-note" data-out="locked"></div>
        <div class="dt-location" data-out="placeRow">${pin} <span data-out="place"></span></div>
        <div class="dt-actions" data-out="tools">
          <button type="button" data-act="edit">Edit</button>
          <button type="button" data-act="remove">Remove</button>
        </div>
        <div class="dt-editor" hidden data-out="editor">
          <input type="text" maxlength="54" aria-label="Fictional meeting place" placeholder="e.g. the picnic tables" autocomplete="off" data-out="input">
          <div class="dt-actions">
            <button type="button" class="dt-primary" data-act="save">Save place</button>
            <button type="button" data-act="cancel">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="dt-bottom">${privacy}<div aria-live="polite" aria-atomic="true"><div class="dt-status" data-out="status"></div><div class="dt-note" data-out="reason"></div></div></div>
  <div class="dt-foot">Fictional example. This sandbox uses scripted rules. No messages leave this page. Switch views to see what each person can read.</div>
</div>`;
    const panel = root.querySelector(".rr-dost");
    const out = key => panel.querySelector('[data-out="'+key+'"]');
    const act = key => panel.querySelector('[data-act="'+key+'"]');
    const states = {
      remember:"Use the shared context to remember details. Ari writes the reply.",
      draft:"Ari sees a draft first and decides whether Sam gets it.",
      auto:"Answer settled details automatically. Leave new commitments to Ari."
    };
    const refresh = () => {
      const {ask,role,mode,place,ari,sam,approved} = state;
      const consent = ari && sam;
      const owner = role === "ari";
      const canReply = consent && ask === "recall" && !!place && mode !== "remember";
      const finalReply = canReply && (mode === "auto" || approved);
      const privateDraft = canReply && !finalReply && owner;
      panel.querySelectorAll("[data-set]").forEach(b=>b.setAttribute("aria-pressed",String(state[b.dataset.set]===b.dataset.value)));
      panel.querySelectorAll("[data-permit]").forEach(i=>i.checked=state[i.dataset.permit]);
      panel.querySelectorAll("[data-from]").forEach(msg=>msg.classList.toggle("dt-mine",msg.dataset.from===role));
      out("question").textContent = ask === "recall" ? "Just checking, where are we meeting tomorrow?" : "Something came up. Can we do Sunday instead?";
      out("description").textContent = states[mode];
      out("bubble").hidden = !privateDraft && !finalReply;
      out("bubble").classList.toggle("dt-mine",owner);
      out("bubble").classList.toggle("dt-unsent", privateDraft);
      out("by").textContent = privateDraft ? "Döst draft · Only Ari can see this" : approved ? "Ari · Approved draft" : "Döst · Auto-reply for Ari";
      out("answer").textContent = privateDraft || finalReply ? "Let’s meet at " + place.replace(/[.!?]+$/,"") + " at 10!" : "";
      out("empty").hidden=!!(privateDraft||finalReply);
      act("approve").hidden=!privateDraft;
      out("editor").hidden=true;
      out("input").value="";
      out("locked").hidden = owner && consent;
      out("locked").textContent = !consent ? "Access paused by consent settings." : "Private to Ari. Switch to Ari’s view to inspect it.";
      out("placeRow").hidden = out("tools").hidden = !owner || !consent;
      out("place").textContent = owner && consent ? place || "No usual spot saved" : "";
      act("edit").textContent=place ? "Edit" : "Add place";
      act("remove").hidden=!place;
      let summary, reason;
      if(!consent){
        summary="Assistance paused";
        reason="Both people need to opt in. The memory is unavailable and there’s no automated reply.";
      }else if(mode==="remember"){
        summary="Remember only";
        reason="Döst stays out of the conversation. Ari is responsible for the answer.";
      }else if(ask==="change"){
        summary="Waiting for Ari";
        reason="Saturday was agreed. Sunday would be a new commitment. In this example only Ari can make that decision.";
      }else if(!place){
        summary="Missing detail";
        reason="The exchange gives a time, but the meeting place is missing. Döst leaves the question for Ari.";
      }else if(!finalReply){
        summary=owner?"Draft ready for review":"Sam has no reply yet";
        reason=owner?"Ari agreed to 10. The place comes from memory. Try editing the place, then preview the reply.":"The draft stays private until Ari approves it. Switch to Ari’s view to do that.";
      }else{
        summary=approved?"Preview after Ari’s approval":"Automatic reply preview";
        reason=approved?"Both people now see the approved reply. Change a setting to start a new preview.":"The time was agreed and the place was saved. A visible label tells Sam who replied. Try changing the day.";
      }
      out("status").textContent=summary;
      out("reason").textContent=reason;
    };
    panel.addEventListener("click", e=>{
      const b=e.target.closest("button");
      if(!b) return;
      let focus;
      if(b.dataset.set){
        const {set,value}=b.dataset;
        if(state[set]===value) return;
        state[set]=value;
        if(set!=="role") state.approved=false;
      }else if(b.dataset.act==="edit"){
        out("tools").hidden=true;
        out("editor").hidden=false;
        out("input").value=state.place;
        out("input").select();
        return;
      }else if(b.dataset.act==="save"||b.dataset.act==="remove"){
        const val=out("input").value.trim();
        if(b.dataset.act==="save" && !val.replace(/[.!?]+$/,"")){
          out("input").setCustomValidity("Enter a fictional place or cancel.");
          out("input").reportValidity();return;
        }
        state.place=b.dataset.act==="save"?val:"";
        state.approved=false;
        focus=act("edit");
      }else if(b.dataset.act==="cancel") focus=act("edit");
      else if(b.dataset.act==="approve"){
        state.approved=true;
        focus=panel.querySelector('[data-set="role"][data-value="sam"]');
      }else if(b.dataset.act==="reset") state=fresh();
      refresh();
      out("input").setCustomValidity("");
      if(focus)focus.focus({preventScroll:true});
    });
    panel.addEventListener("change",e=>{
      const key=e.target.dataset.permit;
      if(!key) return;
      state[key]=e.target.checked;
      state.approved=false;
      refresh();
    });
    out("input").addEventListener("input",e=>e.target.setCustomValidity(""));
    out("input").addEventListener("keydown",e=>{
      if(e.key==="Enter"||e.key==="Escape"){
        e.preventDefault();act(e.key==="Enter"?"save":"cancel").click();
      }
    });
    refresh();
  };
})();
