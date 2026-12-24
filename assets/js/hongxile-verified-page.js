'use strict';
const $=id=>document.getElementById(id);
let data=null, currentResult=null, revision=0, busy=false;
const number=v=>Number(v).toLocaleString('zh-CN',{maximumFractionDigits:1});
const controls=$('year-filter'), from=$('from-age'), rule=$('years-select');
const download=$('download'), state=$('error');
function clear(){
  revision++;
  currentResult=window.currentHongxileResult=null;
  download.disabled=controls.disabled=true;
  $('rows').replaceChildren();
  $('head').replaceChildren();
  $('modeNotice').textContent='';
  $('parameters').textContent='输入已变更，请重新生成演示。';
  $('plan').hidden=true;
  state.textContent='请按当前参数重新生成利益演示。';
}
function setAges(){
  const {age,period}=currentResult.input;
  const previous=Number(from.value);
  from.replaceChildren();
  for(let i=1;i<=period;i++)from.add(new Option((age+i)+' 岁',age+i));
  from.value=previous>age&&previous<=age+period ? previous : age+1;
}
function render(){
  if(!currentResult)return;
  revision++;
  const r=currentResult, paid=r.input.dividendMode==='paidup';
  const columns=CalculatorColumns.configure('hongxile-anyue-'+r.input.dividendMode,[
    ['year','保单年度'],['ageEnd','年龄（年末）',false],['premium','当年保费'],['totalPremium','累计保费'],
    ['maturityBenefit','满期生存保险金'],['death','保证身故保险金'],
    [paid?'deathTotal':'annualDividend',paid?'预期身故保险金':'年度红利'],
    ['dividendValue',paid?'红利现价':'累积红利'],['cv','现金价值保证部分'],
    ['survivalTotal','预期生存总利益'],['simpleAnnual','预期年化单利']
  ],render);
  controls.disabled=false;
  const custom=rule.value==='age-only';
  from.parentElement.hidden=!custom;
  if(custom&&!columns.some(c=>c.key==='ageEnd'))columns.splice(1,0,{key:'ageEnd',label:'年龄（年末）',width:90});
  $('plan').hidden=false;
  $('parameters').textContent=[(r.input.sex?'女':'男')+r.input.age+'周岁','趸交'+number(r.input.premium)+'元',r.input.period+'年',paid?'购买交清增额保险':'累积生息','基本保额'+number(r.basicSumAssured)+'元'].join(' / ');
  $('modeNotice').textContent=paid?'红利先购买交清增额保额，再按当年现价因子换算；非保证利益单列。':'红利按照 2.50% 演示累积生息，实际利率可能调整。';
  const reserveEnd=CalculatorReserve.end(r.rows,{benefit:x=>x.totalBenefit,principal:r.input.premium,rate:x=>x.annualSimpleRate});
  // Always calculate the reserve from the full original series, before filtering.
  const rows=r.rows.filter(x=>{
    if(rule.value==='all'||x.year===r.input.period)return true;
    if(!custom)return x.year%5===0;
    const diff=r.input.age+x.year-Number(from.value);
    return diff>=0&&diff%5===0;
  });
  const table=$('resultTable');
  const valuesFor=row=>({...row,ageEnd:r.input.age+row.year,death:row.deathBenefit,deathTotal:row.dividendValue,annualDividend:row.dividendValue,dividendValue:row.dividendCashValue,cv:row.guaranteedCashValue,survivalTotal:row.totalBenefit});
  const values=rows.map(valuesFor);
  const widths=columns.map(c=>{
    const short=c.key==='ageEnd'||c.key==='year';
    const longest=c.key==='simpleAnnual'?7:Math.max(...values.map(x=>number(x[c.key]).length));
    // Leave room for tabular digits, decimal point and thousands separators in the 16px export.
    return Math.max(short?80:105,c.width,longest*10+22);
  });
  const total=widths.reduce((a,b)=>a+b,0);
  table.style.minWidth=total+'px';
  $('head').replaceChildren();
  const tr=$('head').insertRow();
  columns.forEach((c,i)=>{
    const th=document.createElement('th');
    th.textContent=c.label;
    th.style.width=widths[i]/total*100+'%';
    tr.append(th);
  });
  $('rows').innerHTML=rows.map(row=>{
    const values=valuesFor(row);
    return '<tr>'+columns.map(c=>{
      if(c.key!=='simpleAnnual')return '<td>'+number(values[c.key])+'</td>';
      return row.year<=reserveEnd?'<td data-reserve-column="simple">储备期</td>':'<td>'+(row.annualSimpleRate===null?'':(row.annualSimpleRate*100).toFixed(2)+'%')+'</td>';
    }).join('')+'</tr>';
  }).join('');
  CalculatorReserve.merge($('rows'));
  download.disabled=busy;
}

$('form').onsubmit=e=>{
  e.preventDefault();
  state.textContent='';
  try{
    currentResult=HongxileAnyueEngine.calculate(data,{sex:Number($('sex').value),age:Number($('age').value),period:Number($('period').value),premium:Number($('premium').value),dividendMode:$('dividendMode').value});
    window.currentHongxileResult=currentResult;
    setAges();
    render();
  }catch(err){clear();state.textContent=err.message}
};
$('form').addEventListener('input',clear);
$('form').addEventListener('change',clear);
$('sex').addEventListener('change',()=>{$('age').max=$('sex').value==='0'?'80':'82'});
controls.addEventListener('change',render);
window.addEventListener('calculator-theme-change',()=>{revision++});
download.onclick=async()=>{
  if(!currentResult||busy)return;
  const snapshot=currentResult, seq=revision;
  const valid=()=>snapshot===currentResult&&seq===revision;
  busy=download.disabled=true;
  download.textContent='正在生成…';
  state.textContent='';
  let host;
  try{
    await document.fonts.ready;
    if(!valid())return;
    host=document.createElement('div');
    host.style.cssText='position:absolute;left:-20000px;top:0';
    const clone=$('plan').cloneNode(true);
    clone.classList.add('export-plan');
    const width=Math.max(1240,parseFloat($('resultTable').style.minWidth)+72);
    clone.style.setProperty('width',width+'px','important');
    host.append(clone);
    document.body.append(host);
    const canvas=await html2canvas(clone,{scale:Math.max(1,Math.min(2,5500/width)),backgroundColor:'#fff',windowWidth:width+48});
    if(!valid())return;
    CalculatorReserve.paint(canvas,clone);
    const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));
    if(!valid())return;
    if(!blob)throw Error('无法生成 PNG');
    const url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;
    a.download='宏禧乐安悦版-'+snapshot.input.period+'年-'+snapshot.input.dividendMode+'.png';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(url),30000);

  }catch(e){if(valid())state.textContent='导出失败：'+e.message}
  finally{
    host?.remove();
    if(!valid()&&currentResult)state.textContent='方案已变更，已取消旧图。请重新下载。';
    busy=false;
    download.disabled=!currentResult;
    download.textContent='下载高清图片';
  }
};
(async()=>{try{const r=await fetch('assets/data/hongxile-anyue.json');if(!r.ok)throw Error('资料加载失败');data=await r.json();$('generate').disabled=false;$('generate').textContent='生成利益演示';$('form').requestSubmit()}catch(e){$('error').textContent=e.message}})();
