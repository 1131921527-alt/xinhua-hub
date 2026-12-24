// Compatibility layer for the two-layout plan. Original calculations and rules stay in the page.
window.mountLegacyPlan = function mountLegacyPlan() {
  'use strict';
  const id = key => document.getElementById(key);
  const status = message => { id('plan-state').textContent = message; };
  const original = window.generate;
  const display = window.filterDisplayRows;
  window.filterDisplayRows = (rows,mode) => PlanView.compact(rows) || display(rows,mode);
  window.changePlanYears = mode => { viewMode = mode; if(DATA) window.generate(); };
  window.syncViewModeByAge = () => {
    viewMode = id('years-select')?.value || 'all';
    id('viewModeBtn').textContent = '显示模式：'+(VIEW_MODE_LABELS[viewMode] || '指定年龄');
  };
  window.generate = function() {
    const snapshot = PlanView.start();
    if (!DATA) return original();
    if (!['premium','age'].every(k=>id(k).value.trim() && Number.isInteger(+id(k).value))) {
      status('请填写完整的周岁和整元保费，再生成演示。');
      return;
    }
    const old = currentParams;
    if (currentBonusMode === 'add' && !ADDATA) {
      status('交清增额数据尚未载入，请联网刷新后再试。');
      return;
    }
    original();
    if (currentParams && old !== currentParams && !id('errorMsg').classList.contains('show')) {
      PlanView.finish(snapshot);
    }
  };
  const webview = /MicroMessenger/i.test(navigator.userAgent);
  const mobile = () => webview || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || window.innerWidth < 768;
  let lastURI;
  async function save(valid) {
    const one = id('exportStyle').value === 'onepage';
    const title = one ? '盈满鑫一页通.png' : '盈满鑫理财计划书.png';
    let handle;
    if (!mobile() && window.showSaveFilePicker) {
      try {
        handle = await window.showSaveFilePicker({suggestedName:title,types:[{description:'PNG 图片',accept:{'image/png':['.png']}}]});
      } catch (e) { if (e.name==='AbortError') return; }
    }
    if (!valid()) return;
    await document.fonts.ready;
    if (!valid()) return;
    const node = (one ? buildOnePageExport() : id('planArea')).cloneNode(true);
    // Render a detached copy at print width so resizing the actual form cannot affect the result.
    const holder = document.createElement('div');
    holder.className = 'wrap';
    const width = one ? 1000 : 1200;
    holder.style.cssText = 'position:absolute;top:0;left:-18000px;margin:0;padding:0;width:'+width+'px';
    node.style.cssText = 'display:block;position:relative;left:0;top:0;transform:none;width:100%;box-sizing:border-box';
    if (one) {
      node.classList.remove('is-preview');
      node.classList.add('is-exporting');
      const risk = document.createElement('div');
      risk.className = 'one-risk';
      risk.textContent = '仅供学习交流。演示不代表实际收益，红利不保证，可能为零。各项利益以保险合同为准。';
      node.append(risk);
    }
    holder.append(node);
    document.body.append(holder);
    if (!one) document.body.classList.add('capturing');
    let canvas;
    try {
      const reserve = node.querySelector('.reserve-cell');
      if (reserve) {
        const span = document.createElement('span');
        span.style.display='inline-block';
        span.textContent=reserve.textContent;
        reserve.replaceChildren(span);
      }
      const height = node.scrollHeight;
      // Bound the raster memory, but let the print-width clone set the final height.
      const megapixels = webview ? 12 : mobile() ? 15.8 : 23;
      const limit = megapixels * 1e6;
      const scale = Math.min(one ? 3.6 : 2.4,Math.floor(Math.sqrt(limit/(width*height))*10)/10);
      canvas = await html2canvas(node,{width,windowWidth:width,windowHeight:height+100,backgroundColor:'#fff',
        scale,scrollX:0,scrollY:0,logging:false,useCORS:true});
    } finally {
      holder.remove();
      if(!one) document.body.classList.remove('capturing');
    }
    if(!valid())return;
    const blob = await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
    if(!valid())return;
    if(!blob)throw Error('PNG');
    if(handle){
      try { await PlanView.writeImage(handle,blob,valid); return; }
      catch { if(!valid())return; }
    }
    const uri=URL.createObjectURL(blob);
    if (mobile()) {
      if (lastURI) URL.revokeObjectURL(lastURI);
      lastURI = uri;
      showImagePreview(uri,title);
    } else {
      const a=document.createElement('a');
      a.href=uri;
      a.download=title;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(()=>URL.revokeObjectURL(uri),30000);
    }
  }
  window.downloadImage = () => PlanView.exportImage(save).catch(()=>status('图片未保存，请检查浏览器权限后重试。'));
  window.legacyPlanMounted = true;
  document.body.classList.add('legacy-export-mounted');
  if (DATA && currentParams) window.generate();
};
