(function(){
'use strict';
// Presentation only: never reads or changes calculator inputs, formulas or results.
const key='xinhua-calculator-color',root=document.documentElement;
const palette=document.createElement('style');palette.id='calculator-theme-palette';palette.textContent=`
:root{--calc-main:#23516c;--calc-deep:#16354d;--calc-bright:#35778f;--calc-soft:#f1f6f7;--calc-mid:#deecef;--calc-border:#afcbd5}
:root[data-calc-theme="orange"]{--calc-main:#a64d22;--calc-deep:#773a1c;--calc-bright:#b66332;--calc-soft:#fcf5ef;--calc-mid:#f6e3d3;--calc-border:#dbb294}
.calc-color-picker{max-width:1200px;margin:10px auto 16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:10px 14px;background:white;border:1px solid #d9e1ec;border-radius:10px;color:#334155;font:600 14px/1.5 "Microsoft YaHei",sans-serif}
.calc-color-picker label{display:flex;align-items:center;gap:7px;cursor:pointer;min-height:36px;padding:4px 10px;border:1px solid #dbe3ee;border-radius:7px}.calc-color-picker input{width:18px!important;height:18px!important;margin:0!important;accent-color:var(--calc-main)}.calc-color-picker i{width:14px;height:14px;border-radius:50%}.calc-color-picker label:has(input:checked){outline:2px solid var(--calc-main);outline-offset:1px}.calc-color-picker small{font-weight:400;color:#64748b}@media print{.calc-color-picker{display:none!important}}
`;document.head.append(palette);
const soft=new Set(['239,246,255','219,234,254','191,219,254','147,197,253','224,231,255','238,242,255','230,239,255','234,241,251']);
function replaceColor(token){let rgb;if(token[0]==='#'){const h=token.slice(1);rgb=h.length===3?[...h].map(c=>parseInt(c+c,16)):[0,2,4].map(i=>parseInt(h.slice(i,i+2),16));}else rgb=token.match(/[\d.]+/g)?.slice(0,3).map(Number);if(!rgb)return token;const[r,g,b]=rgb;if(soft.has(rgb.join(',')))return r>230?'var(--calc-soft)':r>200?'var(--calc-mid)':'var(--calc-border)';if(b-r>48&&b-g>24){return b<150?'var(--calc-deep)':g>110?'var(--calc-bright)':'var(--calc-main)';}return token;}
const recolor=s=>s.replace(/#[\da-f]{6}\b|#[\da-f]{3}\b|rgba?\([^)]+\)/gi,replaceColor);
let css='';for(const sheet of [...document.styleSheets]){if(sheet.ownerNode===palette)continue;try{for(const rule of sheet.cssRules){const before=rule.cssText,after=recolor(before);if(before!==after)css+=after+'\n';}}catch{/* Cross-origin CSS is not accessed. */}}
const mapped=document.createElement('style');mapped.id='calculator-theme-mapped';mapped.textContent=css;if(location.pathname.endsWith('/calculator-yingmanxin.html'))mapped.textContent+='\nbody.capturing .main-table td{line-height:1.5!important;padding:10px 3px!important}body.capturing .main-table thead th{line-height:1.4!important;padding:10px 3px!important}body.capturing .info-table th,body.capturing .info-table td,body.capturing .dep-table td,body.capturing .combo-table td{line-height:1.6!important;padding:12px 5px!important}';document.head.append(mapped);
const skin=document.createElement('link');
skin.rel='stylesheet';skin.href='assets/css/studio.css?v=hub-1224f';document.head.append(skin);
function inline(node){if(node.nodeType!==1)return;if(node.hasAttribute('style')&&!node.closest('.calc-color-picker')){const old=node.getAttribute('style'),next=recolor(old);if(old!==next)node.setAttribute('style',next);}node.querySelectorAll?.('[style]').forEach(n=>{if(!n.closest('.calc-color-picker')){const old=n.getAttribute('style'),next=recolor(old);if(next!==old)n.setAttribute('style',next);}});}
const bar=document.createElement('div');bar.className='calc-color-picker no-export';bar.dataset.noExport='true';bar.setAttribute('role','group');bar.setAttribute('aria-label','计划书配色');bar.innerHTML='<strong>计划书配色</strong><label><input type="radio" name="calculator-color" value="blue"><i style="background:#23516c"></i>蓝色</label><label><input type="radio" name="calculator-color" value="orange"><i style="background:#a64d22"></i>橙色</label><small>网页与下载图片同步</small>';
const chooser=document.createElement('select');chooser.setAttribute('aria-label','选择在线测算产品');chooser.style.cssText='font:inherit;max-width:100%;padding:8px;border:1px solid #c8d5e6;border-radius:6px';const choices=[['盈满鑫','yingmanxin'],['宏御世家安悦版','hongyu-anyue'],['宏安世家安悦版','hongan-anyue'],['宏达人生锦泰版','hongda-jintai'],['宏泰世家','hongtai'],['宏安世家','hongan'],['宏御世家','hongyu'],['宏禧来','hongxilai'],['宏禧乐安悦版','hongxile'],['宏愿人生','hongyuan'],['宏达人生','hongda'],['宏坤人生','hongkun'],['福盛世家添翼版','fusheng'],['恒享人生','hengxiang'],['华彩鎏金','huacai']];const prompt=document.createElement('option');prompt.textContent='切换测算产品';prompt.value='';chooser.append(prompt);for(const[name,id]of choices){const o=document.createElement('option');o.value='calculator-'+id+'.html';o.textContent=name;chooser.append(o);}const file=location.pathname.split('/').pop();chooser.value=choices.some(c=>'calculator-'+c[1]+'.html'===file)?file:'';chooser.onchange=()=>{if(chooser.value)location.href=chooser.value;};bar.append(chooser);
document.body.prepend(bar);function set(value){root.dataset.calcTheme=value==='orange'?'orange':'blue';bar.querySelectorAll('input').forEach(n=>n.checked=n.value===root.dataset.calcTheme);try{localStorage.setItem(key,root.dataset.calcTheme);}catch{}}
let saved;try{saved=localStorage.getItem(key);}catch{}set(saved||'blue');bar.addEventListener('change',e=>{if(e.target.matches('input')){set(e.target.value);window.dispatchEvent(new Event('calculator-theme-change'));}});inline(document.body);
new MutationObserver(records=>{for(const r of records){if(r.type==='attributes')inline(r.target);else r.addedNodes.forEach(inline);}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style']});
// The older two-layout template has its own inline exporter. Mount the
// shared safety checks before enabling its save button, without editing the template.
if (!window.PlanView && location.pathname.endsWith('/calculator-yingmanxin.html')) {
  const button = document.querySelector('.dl-bar .btn-dl');
  button.disabled = true;
  const hint = document.querySelector('.dl-bar .tip');
  if (!window.html2canvas) {
    hint.textContent = '图片组件加载失败，请联网后刷新重试。';
    return;
  }
  hint.textContent = '正在准备高清导出…';
  const load = file => new Promise((ok, fail) => {
    const js = document.createElement('script');
    js.src = 'assets/js/'+file+'.js?v=hub-1224f';
    js.onload = ok;
    js.onerror = fail;
    document.head.append(js);
  });
  load('legacy-plan').then(()=>load('plan-view')).then(()=>{
    if (!window.PlanView || !window.legacyPlanMounted) throw Error('export');
    button.textContent = '下载高清图片';
    hint.textContent = '本页供学习交流，演示不代表实际收益，红利可能为零。';
    if (!window.currentParams) {
      const check = () => {
        if (!window.currentParams) hint.textContent = '尚未获得完整数据。请检查网络并重新生成，或刷新后重试。';
      };
      const timer = setTimeout(check, 8000);
      const first = new MutationObserver(()=>{
        if (window.currentParams) {
          clearTimeout(timer);
          hint.textContent = '本页供学习交流，演示不代表实际收益，红利可能为零。';
          first.disconnect();
        }
      });
      first.observe(document.getElementById('resultBody'),{childList:true});
    }
  }).catch(()=>{
    button.disabled = true;
    hint.textContent = '下载组件加载失败，请联网后刷新重试。';
  });
}
window.CalculatorTheme={set,get:()=>root.dataset.calcTheme};
})();
