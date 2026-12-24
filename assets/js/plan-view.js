// Keep display choices independent of pricing and contract calculations.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const fields = 'age term period premium payMode pensionAccount dividendMode dividendRate drawMode rate annuityAge annuityMode ge'.split(' ');
  const buttons = '.gender-btn,.rate-btn,.bonus-btn';
  const inputs = () => JSON.stringify([
    ...fields.map(id => byId(id)?.value),
    ...Array.from(document.querySelectorAll(buttons),b=>b.classList.contains('active'))
  ]);
  let rendered, pending = false;
  let revision = 0, exporting = false;
  function invalidateExport() { revision++; }
  for (const type of ['input','change']) document.addEventListener(type, invalidateExport, true);
  document.addEventListener('click', e => {
    if (e.target.closest(buttons+',#viewModeBtn,.cc-list button,.cc-toolbar button,.col-toggles button')) invalidateExport();
  }, true);
  window.addEventListener('calculator-theme-change',invalidateExport);
  // Keep the call synchronous until the native save dialog has opened.
  async function exportImage(save) {
    if (exporting || !reconcile()) return;
    const start = revision, snapshot = inputs();
    const valid = () => revision === start && !pending && rendered === snapshot && snapshot === inputs();
    exporting = true;
    reconcile();
    try { await save(valid); }
    finally {
      exporting = false;
      const ready = reconcile();
      if (ready && !valid()) byId('plan-state').textContent = '方案已变更，已取消旧图。请按当前方案重新下载。';
    }
  }
  async function writeImage(handle, blob, valid) {
    if (!valid()) return false;
    const stream = await handle.createWritable();
    try {
      if (valid()) await stream.write(blob);
      if (!valid()) { await stream.abort(); return false; }
      await stream.close();
      return true;
    } catch (e) {
      try { await stream.abort(); } catch {}
      throw e;
    }
  }
  function reconcile() {
    const ready = !pending && rendered === inputs() && !!byId('resultBody')?.querySelector('tr td:nth-child(2)');
    document.body.classList.toggle('needs-plan', !ready);
    document.querySelectorAll('[onclick^="downloadImage"],[onclick^="copyTable"]').forEach(b => b.disabled = !ready || exporting);
    const note = byId('plan-state');
    if (note) note.textContent = ready ? '' : '请按当前参数生成利益演示，再查看或保存。';
    return ready;
  }
  window.PlanView = {
    exportImage, writeImage,
    start() { invalidateExport(); pending = true; rendered = null; reconcile(); return inputs(); },
    finish(snapshot) { rendered = snapshot; pending = false; reconcile(); },
    ready: reconcile
  };
  document.addEventListener('input', e => { if(fields.includes(e.target.id))reconcile(); }, true);
  document.addEventListener('change', e => { if(fields.includes(e.target.id))reconcile(); }, true);
  document.addEventListener('click', e => { if(e.target.closest(buttons))reconcile(); });
  window.addEventListener('pageshow',reconcile);
  function attach() {
    const note = document.createElement('p');
    note.id = 'plan-state';
    note.setAttribute('role','status');
    byId('planArea').before(note);
    reconcile();
    if (window.mountLegacyPlan) window.mountLegacyPlan();
    setupYears();
  }

  // A distinct mode: no years before the chosen year-end age; always keep maturity.
  function setAges(first, last) {
    const control = byId('from-age');
    if(!control || !Number.isInteger(last) || !Number.isInteger(first) || first>last || last>130 || first<0)return;
    const use = Math.min(last, Math.max(first, Number(control.value) || 50));
    if(+control.options[0]?.value===first && +control.options[control.length-1]?.value===last)return;
    control.replaceChildren();
    for(let a=first;a<=last;a++)control.add(new Option(a,a,false,a===use));
  }
  function match(age, index, total) {
    const start = Number(byId('from-age').value);
    return index === total - 1 || (age >= start && (age - start) % 5 === 0);
  }
  PlanView.compact = rows => {
    setAges(rows[0]?.ageEnd,rows.at(-1)?.ageEnd);
    return byId('years-select')?.value === 'age-only'
      ? rows.filter((r,i) => match(r.ageEnd,i,rows.length)) : null;
  };
  PlanView.filter = mode => {
    const body = byId('resultBody');
    if (!body) return;
    const rows = Array.from(body.rows);
    // A vertical label belongs to a group, not a fixed row. Keep the original
    // range so filters can be changed repeatedly, including back to "all".
    const spans = Array.from(body.querySelectorAll('td.side-label,td.reserve-cell[rowspan]'));
    for(const cell of spans){
      if(!cell.dataset.first) {
        cell.dataset.first = String(cell.parentElement.sectionRowIndex);
        cell.dataset.count = String(cell.rowSpan);
      }
    }
    const ageAt = row => Number.parseInt(row?.dataset.age || row?.cells[1]?.textContent,10);
    setAges(ageAt(rows[0]),ageAt(rows.at(-1)));
    const base = Number(mode.slice(2)) || 60;
    rows.forEach((row,i) => {
      const age = Number.parseInt(row.dataset.age || row.cells[1]?.textContent,10);
      const visible = mode==='age-only' ? match(age,i,rows.length)
        : mode==='all' || !Number.isFinite(age) || i===rows.length-1 || age<base || (age-base)%5===0;
      row.style.display=visible?'':'none';
    });
    for(const cell of spans) {
      const start = Number(cell.dataset.first);
      const shown = rows.slice(start,start+Number(cell.dataset.count)).filter(r=>!r.style.display);
      const target = shown[0] || rows[start];
      if(cell.classList.contains('side-label')) target.prepend(cell); else target.append(cell);
      cell.rowSpan = shown.length || 1;
    }
  };
  function setupYears(){
    const original = byId('displayMode'), cycle = byId('viewModeBtn');
    if(!original && !cycle)return;
    const select = original || document.createElement('select');
    const start = document.createElement('select');
    start.id='from-age';
    const wrap = document.createElement('label');
    wrap.className='age-choice no-export';
    wrap.append('表内年龄从',start,'岁起，每 5 年及最后一年');
    for(let age=1;age<=106;age++)start.add(new Option(age,age,false,age===50));
    if(cycle){
      select.id='years-select';
      select.className='years-select no-export';
      select.setAttribute('aria-label','显示年度');
      const modes = Object.entries(VIEW_MODE_LABELS).filter(([key])=>!['60','70','75'].includes(key));
      for(const [key,label] of modes)select.add(new Option(label,key));
      cycle.hidden = true;
      cycle.after(select);
      const refresh = () => {
        const label = cycle.textContent.split('：').pop();
        const found = modes.find(pair => pair[1]===label);
        if(found && select.value!=='age-only')select.value=found[0];
      };
      refresh();
      new MutationObserver(refresh).observe(cycle,{childList:true});
    }
    select.add(new Option('仅从指定年龄起每 5 年','age-only'));
    select.after(wrap);
    function apply(){
      const custom = select.value==='age-only';
      wrap.hidden=!custom;
      if(original)select.dispatchEvent(new Event('change'));
      else window.changePlanYears(custom ? 'all' : select.value);
    }
    wrap.hidden=true;
    select.addEventListener('change',()=>{
      wrap.hidden=select.value!=='age-only';
      if(cycle)apply();
    });
    start.addEventListener('change',apply);
    if(original)apply();
    else if(byId("resultBody").rows.length)apply();
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',attach,{once:true});
  else attach();
})();
