/* AXF agent simulator. Plays one agent run through the eight narrative stages
   (Define goal, Plan created, Execution started, In progress, Output available,
   Human decision, Final output reviewed, Complete) inside an .ax-panel.
   No dependencies. Replace the simulated steps with real calls when you wire a backend:
   each step may have an async run(ctx) that returns {ok, note}.

   Usage:
     AXFSim.mount(document.querySelector('#agent'), window.AXF_SCENARIO, {onOutput, onCommit});
*/
(function () {
  const STAGES = ['Define goal', 'Plan created', 'Execution started', 'In progress', 'Output available', 'Human decision', 'Final output reviewed', 'Complete'];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  function conf(level) {
    const n = { low: 1, medium: 2, high: 3 }[level] || 0;
    return `<span class="ax-conf" title="Confidence ${esc(level)}"><i>${[1, 2, 3].map(i => `<b class="${i <= n ? 'on' : ''}"></b>`).join('')}</i>${esc(level || '')} confidence</span>`;
  }

  function mount(root, S, hooks = {}) {
    const st = { stage: 0, paused: false, stopped: false, fail: false, log: [], files: [] };
    const agent = S.agent || { name: 'Agent' };
    root.innerHTML = `
      <div class="ax-agent-head"><span class="ax-ai">AI</span><b>${esc(agent.name)}</b><span class="ax-sp"></span><span class="ax-stage" id="axs-stage"></span></div>
      <div class="ax-stream" id="axs-stream" aria-live="polite"></div>
      <div class="ax-composer">
        <div class="ax-attach" id="axs-files"></div>
        <div class="row">
          <textarea id="axs-in" rows="1" aria-label="Tell the agent what you need">${esc(S.goal || '')}</textarea>
          <button class="ax-btn ax-mic" id="axs-mic" aria-pressed="false" title="Voice input" aria-label="Voice input">Mic</button>
          <button class="ax-btn" id="axs-file" title="Attach a file or image" aria-label="Attach">+</button>
          <button class="ax-btn primary" id="axs-go">Start</button>
        </div>
        <input type="file" id="axs-pick" multiple hidden>
      </div>
      <div class="ax-scope">${esc(agent.scope || 'I can read and draft. A person approves anything that changes a record or reaches someone outside.')}</div>`;
    const $ = id => root.querySelector('#' + id);
    const stream = $('axs-stream');
    const say = (html, cls) => { const d = document.createElement('div'); d.className = cls === undefined ? 'ax-msg' : cls; d.innerHTML = html; stream.appendChild(d); stream.scrollTop = stream.scrollHeight; return d; };
    const log = t => st.log.push(`${now()}  ${t}`);
    const stage = i => { st.stage = i; $('axs-stage').textContent = `${i + 1}/8 ${STAGES[i]}`; log('stage: ' + STAGES[i]); };
    stage(0);
    if (S.intro) say(`${esc(S.intro)}`);
    // I1 capability hints: starting tasks the person can pick
    if (S.hints && S.hints.length) {
      const h = say(`<div class="ax-hints" role="group" aria-label="Things I can do">${S.hints.map(t => `<button type="button">${esc(t)}</button>`).join('')}</div>`, '');
      h.querySelectorAll('button').forEach(b => b.onclick = () => { $('axs-in').value = b.textContent; $('axs-in').focus(); });
    }

    // multimodal input: files, images, voice
    $('axs-file').onclick = () => $('axs-pick').click();
    $('axs-pick').onchange = e => { [...e.target.files].forEach(f => st.files.push(f.name)); renderFiles(); };
    root.addEventListener('dragover', e => { e.preventDefault(); });
    root.addEventListener('drop', e => { e.preventDefault(); [...e.dataTransfer.files].forEach(f => st.files.push(f.name)); renderFiles(); });
    function renderFiles() { $('axs-files').innerHTML = st.files.map(n => `<span class="ax-tag">${esc(n)}</span>`).join(''); }
    $('axs-mic').onclick = () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition, b = $('axs-mic');
      if (!SR) { b.title = 'Voice input is not available in this browser'; say('Voice input is not available in this browser. Type instead.'); return; }
      const r = new SR(); r.lang = S.lang || 'en'; b.setAttribute('aria-pressed', 'true');
      r.onresult = ev => { $('axs-in').value = ev.results[0][0].transcript; }; r.onend = () => b.setAttribute('aria-pressed', 'false'); r.start();
    };

    $('axs-go').onclick = () => start($('axs-in').value.trim());

    async function start(goal) {
      if (!goal) { $('axs-in').focus(); return; }
      $('axs-go').disabled = true;
      say(esc(goal) + (st.files.length ? `<br><small>${st.files.map(esc).join(', ')}</small>` : ''), 'ax-msg me');
      log('goal: ' + goal);
      // 2 plan
      stage(1);
      const plan = S.plan || [];
      const card = say(`<div class="ax-plan"><span class="ax-ai">AI</span> <b>Here is my plan</b><ol>${plan.map((p, i) => `<li data-i="${i}">${esc(p)}</li>`).join('')}</ol>
        ${(S.context || []).length ? `<div class="ax-ctx" aria-label="Context I will use">${S.context.map(c => `<span class="ax-chip">${esc(c)}<button type="button" aria-label="Remove ${esc(c)}">×</button></span>`).join('')}</div>` : ''}<div class="ax-tools">${(S.tools || []).map(t => `<span class="ax-tool">${esc(t)}</span>`).join('')}</div>${S.eta ? `<p class="ax-eta" style="margin:6px 0 0">${esc(S.eta)}</p>` : ''}
        <p style="margin:8px 0 0"><button class="ax-btn primary sm" data-a="ok">Go ahead</button> <button class="ax-btn sm" data-a="edit">Change the plan</button></p></div>`, 'ax-card');
      card.querySelectorAll('.ax-chip button').forEach(b => b.onclick = () => { log('context removed: ' + b.parentNode.firstChild.textContent); b.parentNode.remove(); });
      const ok = await new Promise(res => card.querySelectorAll('button[data-a]').forEach(b => b.onclick = () => res(b.dataset.a)));
      card.querySelectorAll('button').forEach(b => b.disabled = true);
      if (ok === 'edit') { say('Tell me what to change, then press Start again.'); $('axs-go').disabled = false; stage(0); return; }
      log('plan approved');
      // 3 and 4 execution and progress
      stage(2);
      const act = say(`<div style="display:flex;gap:6px;align-items:center"><b style="flex:1">Working</b> <button class="ax-btn sm" id="axs-pause" aria-pressed="false">Pause</button> <button class="ax-btn sm ghost" id="axs-stop">Stop</button></div><ul class="ax-activity" id="axs-act"></ul>`, 'ax-card');
      act.querySelector('#axs-pause').onclick = e => { st.paused = !st.paused; e.target.setAttribute('aria-pressed', st.paused); e.target.textContent = st.paused ? 'Resume' : 'Pause'; log(st.paused ? 'paused' : 'resumed'); };
      act.querySelector('#axs-stop').onclick = () => { st.stopped = true; log('stopped by person'); };
      const steps = S.steps || plan.map(p => ({ label: p }));
      for (let i = 0; i < steps.length; i++) {
        if (i === 1) stage(3);
        while (st.paused) await wait(200);
        if (st.stopped) { say('Stopped. Nothing was changed. Your work so far is kept.'); return finish(false); }
        const s = steps[i], li = document.createElement('li'); li.className = 'run'; li.textContent = s.label + (s.tool ? `  (${s.tool})` : '');
        act.querySelector('#axs-act').appendChild(li);
        const pi = card.querySelector(`li[data-i="${i}"]`); if (pi) pi.dataset.s = 'run';
        let res = { ok: true };
        if (s.run) { try { res = await s.run({ files: st.files, goal }); } catch (err) { res = { ok: false, note: err.message }; } } else await wait(s.ms || 700);
        if (st.fail && s.failable) res = { ok: false, note: s.failure || 'A system did not respond.' };
        if (!res.ok) {
          li.className = 'fail'; log('failed: ' + s.label);
          const f = (S.failures || []).find(x => x.step === i) || {};
          const ec = say(`<div class="ax-error"><b>I could not ${esc(s.label.toLowerCase())}.</b><p style="margin:4px 0">${esc(f.reason || res.note || 'Something went wrong.')}</p><p style="margin:4px 0">Try: ${esc(f.fix || 'retry, or continue without this step.')}</p><button class="ax-btn sm" data-a="retry">Retry</button> <button class="ax-btn sm ghost" data-a="skip">Continue without it</button></div>`, 'ax-card');
          const a = await new Promise(r => ec.querySelectorAll('button').forEach(b => b.onclick = () => r(b.dataset.a)));
          ec.querySelectorAll('button').forEach(b => b.disabled = true);
          if (a === 'retry') { st.fail = false; i--; li.remove(); continue; }
        } else { li.className = 'done'; log('done: ' + s.label + (s.tool ? ' via ' + s.tool : '')); }
        if (pi) pi.dataset.s = 'done';
        if (s.handoff) say(`<span class="ax-handoff"><span class="ax-ai">${esc(agent.name)}</span> handed to <span class="ax-ai">${esc(s.handoff)}</span></span>`, '');
      }
      // 5 output
      stage(4);
      const outs = S.outputs || [];
      if (S.outputSummary) say(esc(S.outputSummary), 'ax-summary');
      outs.forEach(o => {
        const el = say(`<div class="ax-output" data-state="draft"><span class="ax-ai">AI draft</span> <b>${esc(o.title)}</b><p>${esc(o.body)}</p>
          <footer>${conf(o.confidence)}<span class="ax-sources">${(o.sources || []).map(s => `<span class="ax-tag">${esc(s)}</span>`).join('')}</span></footer>
          ${o.why ? `<details><summary class="ax-muted">Why</summary><p>${esc(o.why)}</p></details>` : ''}</div>`, '');
        hooks.onOutput && hooks.onOutput(o, el);
      });
      // 6 human decision
      stage(5);
      const d = S.decision || { question: 'Approve this?', options: ['Approve', 'Edit', 'Reject'] };
      const dc = say(`<div class="ax-decision"><b>${esc(d.question)}</b>${d.context ? `<p>${esc(d.context)}</p>` : ''}<p style="margin:8px 0 0">${d.options.map((o, i) => `<button class="ax-btn sm ${i === 0 ? 'primary' : ''}" data-a="${esc(o)}">${esc(o)}</button>`).join(' ')}</p></div>`, '');
      const choice = await new Promise(r => dc.querySelectorAll('button').forEach(b => b.onclick = () => r(b.dataset.a)));
      dc.querySelectorAll('button').forEach(b => b.disabled = true);
      log('person chose: ' + choice);
      // 7 review
      stage(6);
      if (/reject/i.test(choice)) { say('Rejected. Nothing was changed. I noted why for next time.'); return finish(false); }
      say(`${esc(S.review || 'Review the final version. You can still edit it before it is committed.')}`);
      const rv = say(`<button class="ax-btn primary sm" data-a="commit">${esc(S.commitLabel || 'Commit')}</button>`, '');
      await new Promise(r => rv.querySelector('button').onclick = r); rv.querySelector('button').disabled = true;
      hooks.onCommit && hooks.onCommit(choice);
      log('committed');
      toast(S.committed || 'Done.', () => { log('undone by person'); say('Undone. Everything is back as it was.'); hooks.onUndo && hooks.onUndo(); });
      finish(true);
    }
    function finish(ok) {
      stage(7);
      say(`<b>${ok ? 'Complete' : 'Ended'}</b><p>${esc(ok ? (S.summary || 'Summary of what I did is below.') : 'Nothing was committed.')}</p><details><summary class="ax-muted">Audit trail</summary><div class="ax-audit">${st.log.map(esc).join('<br>')}</div></details>`, 'ax-card');
      $('axs-go').disabled = false; st.stopped = false;
    }
    function toast(msg, undo) {
      const t = document.createElement('div'); t.className = 'ax-toast'; t.setAttribute('role', 'status');
      t.innerHTML = `<span>${esc(msg)}</span><button>Undo</button>`; document.body.appendChild(t);
      t.querySelector('button').onclick = () => { undo(); t.remove(); }; setTimeout(() => t.remove(), 8000);
    }
    return { failNext() { st.fail = true; }, log: () => st.log.slice() };
  }
  window.AXFSim = { mount, STAGES };
})();
