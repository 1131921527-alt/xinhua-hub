(async()=>{
const $=s=>document.querySelector(s),home=$('#hub3'),div=new URLSearchParams(location.search).get('topic')==='dividend'
const intro=['新华人寿保险股份有限公司成立于1996年，是在上海、香港两地上市的全国性国有控股寿险公司。中央汇金和中国宝武是重要股东。公司提供人寿、健康和养老保障服务。','分红险的保证利益按合同约定，红利取决于分红业务的实际经营情况。红利实现率比较实际红利和演示红利，不是保单收益率。分红不保证，可能为零。']
const titles=['新华保险介绍','新华保险分红实力报告'],routes=['reader.html','reader.html?topic=dividend'],topics=['about-xinhua.html','hongli-realization.html']
document.addEventListener('click',async e=>{
const b=e.target.closest('[data-copy]');if(!b)return
const s=intro[b.dataset.copy];try{await navigator.clipboard.writeText(s);b.textContent='已复制';setTimeout(()=>b.textContent='复制介绍',1800)}catch{prompt('请长按复制',s)}
})
if(home){
home.innerHTML='<div class="line"><b class="brand">新华Hub</b>银保资料与工具 · 个人学习使用</div><nav><a href="#plans">在线演算</a><a href="#search">查找资料</a><a href="sales-qa.html">常见问题</a><a href="#banks">银行渠道</a><a href="#trainingZone">业务工具</a></nav><div class="reports">'+[0,1].map(i=>{
const a=document.getElementById(i?'dividendReportDownload':'companyReportDownload'),img=a.closest('article').querySelector('img')
return '<article class="report"><img alt="" src="'+img.src+'"><h2>'+titles[i]+'</h2><p>'+(i?'红利分配与历年产品表现':'国资股东、经营规模与投资布局')+'</p><div class="line"><a class="mainlink" href="'+routes[i]+'">在线阅读</a><a href="'+a.href+'" download="'+a.download+'">下载高清PDF</a><a href="'+routes[i]+'#images">高清图片</a><button data-copy="'+i+'">复制介绍</button></div></article>'}).join('')+'</div><details id="banks"><summary>中国银行与招商银行渠道</summary><p>中国银行：请向网点确认适用交费期及年龄范围。</p><p>招商银行：请以该行正式在售清单为准。本站通用演示不代表渠道准入。</p></details>'
$('.pd-section').id='plans'
const nav=home.querySelector('nav')
nav.innerHTML='<a href="#plans">在线演算</a><a href="#lookup3">资料查询</a><a href="sales-qa.html">常见问题</a><a href="#boc">中国银行</a><a href="#cmb">招商银行</a><a href="#trainingZone">业务工具</a>'
$('#banks').remove()
nav.insertAdjacentHTML('afterend','<form class="quick"><input id="lookup3" type="search" aria-label="查找产品和资料" placeholder="输入产品名、条款或关键词"><button class="mainlink">查找</button></form><div class="matches" aria-live="polite"></div>')
home.insertAdjacentHTML('beforeend','<p id="save3">微信内如无法保存，请在右上角菜单中选择浏览器打开。可点报告封面预览原PDF。</p>')
home.querySelectorAll('.report').forEach((el,i)=>{const img=el.querySelector('img'),a=document.createElement('a');a.href=el.querySelector('[download]').href;a.target='_blank';a.rel='noopener';a.style='padding:0;border:none';a.setAttribute('aria-label','预览'+titles[i]);img.replaceWith(a);a.append(img)})
for(const [id,name,tip] of [['boc','中国银行','请核对网点准入、投保年龄、起投金额与交费期。'],['cmb','招商银行','请核对在售清单、产品版本及适用销售范围。']]){
home.insertAdjacentHTML('beforeend','<details id="'+id+'"><summary>'+name+'产品专区</summary><div class="bank"><p>'+tip+'暂未收到可公开确认的在售清单。以下为公司通用资料，不代表该行准入。</p><a href="#plans">通用演算</a><a href="reader.html?topic=dividend">历史分红查询</a><a href="sales-qa.html">产品问答</a></div></details>')
nav.querySelector('[href="#'+id+'"]').onclick=()=>$('#'+id).open=true
}
const field=$('#lookup3'),result=$('.matches')
let data
async function find(){
const q=field.value.trim().toLowerCase();result.replaceChildren();if(!q)return
try{data??=await fetch('data.json').then(r=>r.json());if(q!==field.value.trim().toLowerCase())return
const seen=new Set()
for(const cat of data.categories)for(const item of cat.items){
if(!item.url||seen.has(item.url)||!item.name.toLowerCase().includes(q)||!/^https?:$/.test(new URL(item.url,location.href).protocol))continue
seen.add(item.url);const a=document.createElement('a');a.href=item.url;a.textContent=(cat.id==='product-history'?'历史版本 · ':'')+item.name;result.append(a)}
if(!seen.size)result.textContent='没有匹配资料，请尝试更短的产品名。'
}catch{result.textContent='暂时无法加载，请重试。'}}
field.oninput=find;home.querySelector('form').onsubmit=e=>{e.preventDefault();find()}
return}
const get=async f=>{const r=await fetch('assets/data/'+f+'.json');if(!r.ok)throw Error(f);return r.json()}
const d=await get('company-2025'),o=d.ownership,rows=await get('history3'),m=Object.fromEntries(d.metrics.map(x=>[x.id,x]))
const box=(a,b)=>'<div class="box"><strong>'+a+'</strong>'+b+'</div>',pair=(a,b)=>'<div class="pair"><div>'+a+'</div><div>'+b+'</div></div>',metric=k=>box(m[k].value+m[k].unit,m[k].name+' · '+(m[k].period.includes('12月')?'年末':'全年')),h=s=>'<h2>'+s+'</h2>',p=s=>'<p>'+s+'</p>',note=s=>'<p class="note">'+s+'</p>',page=(t,s,b)=>'<article class="sheet"><h1>'+t+'</h1><p class="lead">'+s+'</p>'+b+'</article>'
const bars=(a,max)=>a.map(([k,v])=>'<div class="bar '+(k.length>8?'long':'')+'"><span>'+k+'</span><i><u style="width:'+100*v/max+'%"></u></i><b>'+v+'%</b></div>').join('')
const years=[2021,2022,2023,2024,2025],filter=(y,k)=>rows.filter(r=>r[1]===y&&(k?r[2]===k:r[2]!=='终了')),stat=a=>[a.filter(r=>r[3]>=100).length,a.length],pct=([n,t])=>+(100*n/t).toFixed(1)
const annual=years.map(y=>{let s=stat(filter(y));return [y+'年　'+s.join('/'),pct(s)]})
const cash=filter(2025,'现金'),family=cash.filter(r=>/^宏.+世家终身寿险/.test(r[0])).sort((a,b)=>b[3]-a[3]),products=family.map(r=>[r[0],r[3]])
const mix=d.allocation.items.slice(0,4);mix.push(['其他资产',+(100-mix.reduce((s,r)=>s+r[1],0)).toFixed(1)])
let off=0;const colors=['#18465d','#387c88','#91b8bc','#b58b4d','#d1dce3']
const ring='<div class="ring"><svg viewBox="0 0 120 120" role="img" aria-label="2025年末投资资产配置">'+mix.map(([,v],i)=>{const s='<circle cx="60" cy="60" r="46" fill="none" pathLength="100" stroke="'+colors[i]+'" stroke-width="20" stroke-dasharray="'+v+' '+(100-v)+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 60 60)"/>';off+=v;return s}).join('')+'<text x="60" y="64" text-anchor="middle" font-size="13" fill="#153a50">2025年末</text></svg><div>'+mix.map(([n,v],i)=>'<p><span style="color:'+colors[i]+'">■</span> '+n+'　<b>'+v+'%</b></p>').join('')+'</div></div>'
const risk=note('历史红利实现率不是保单收益率，也不保证未来分红。红利可能为零。')
const company=[
page(titles[0],'从两家重要国资股东，看新华保险的股权结构',p(intro[0])+h('1996年成立　·　2011年A股、H股上市')+p('2025年报显示，新华保险为3,062.1万名个人客户及7.8万家机构客户提供服务。')+h('两条独立持股关系｜2025年末')+pair(box(o.huijin.directPct+'%','中央汇金直接持股')+p('中投公司全资持有中央汇金。中央汇金根据国务院授权，代表国家对重点金融企业履行股东职责，不参与日常经营。')+p('全资子公司汇金资管另持 '+o.huijin.assetPct+'%。'),box(o.baowu.directPct+'%','中国宝武直接持股')+p('中国宝武钢铁集团有限公司是以钢铁为主业的中央企业，由宝钢、武钢等联合重组发展而来。')+p('通过华宝投资另持 '+o.baowu.subsidiaryPct+'%，直接与间接合计 '+o.baowu.combinedPct+'%。'))+note('股东持股不构成对保单利益的担保。')),
page('新华保险的经营规模','2025年，原保险保费收入同比增长 '+m.premium.comparison.growthPct+'%。',pair(metric('assets'),metric('premium'))+pair(metric('profit'),metric('embedded'))+p('总资产反映公司规模，保费收入反映保险业务量。内含价值是在特定精算假设下，对现有业务长期价值的估计。')+h('2025年末，资本能覆盖多少最低要求？')+pair(metric('solvency'),metric('coreSolvency'))+p('综合指标看实际资本，核心指标看其中的核心资本。两者都以监管最低资本为比较基础。')+note('2025年报披露的财务实力评级：惠誉 A、穆迪 A2。')),
page('保险资金投向哪里？','2025年末，债券及债务、定期存款合计占投资资产的65.6%。',metric('invested')+ring+h('为什么要兼顾期限和流动性？')+p('保险公司既要应对近期赔付，也要为多年后的年金给付准备资金。债券利息、存款到期和本金回收的时间，需要与未来给付安排相匹配。')+h('为什么还会配置股票和基金？')+p('不同资产对市场变化的反应不同。分散配置可以减少对单一资产的依赖，但不能消除市场波动。')+note('其他资产为其余八类投资合计。')),
page('五年投资表现','2025年总投资收益率为6.6%，综合投资收益率为5.0%。',h('总投资收益率')+p('看公司当年的投资收益表现，包括利息、股息和相关市场价值变动。')+bars(years.map((y,i)=>[y+'年',[5.9,4.3,1.8,5.8,6.6][i]]),10)+h('综合投资收益率')+p('进一步计入按财报口径纳入其他综合收益的相关变动。')+bars([['2024年',8.5],['2025年',5]],10)+note('2023年起金融工具会计准则变化，跨年比较需留意。综合指标仅列已核实年度。公司投资收益率不等于保单收益率。'))]
const compare=['宏禧来','宏裕来','宏悦来','稳得盈'].map(n=>cash.find(r=>r[0].startsWith(n+'两全保险'))).filter(Boolean)
const dividend=[
page('分红险的红利从哪里来？','保证利益看合同，红利看分红业务的实际经营结果。',box('保险与投资经营','保险公司收取保费、配置资产，并承担赔付和经营费用。')+box('分红账户核算','实际投资、赔付和费用与定价假设存在差异，可能形成盈余。')+box('确定可分配盈余','按规定核算后，每一会计年度实际向保单持有人分配的盈余，不低于当年可分配盈余的70%。')+box('按合同参与分配','分红特别储备可平滑不同年度的分红水平。具体保单能否分红、分多少，要看年度方案和合同约定。')+note('70%针对可分配盈余，不是保费或公司利润的70%，也不是个人保证收益。')),
page('现金分红和增额分红','先看合同怎么分，再看红利怎么用。',h('现金红利｜常称美式分红')+p('红利以现金金额确定。按合同可以领取、累积生息，或购买交清增额保险。用现金红利增加保障，不会改变原产品的分红方式。')+h('增额红利｜常称英式分红的年度部分')+p('年度红利主要体现为保险金额增加，不是每年直接领到一笔现金。')+h('终了红利｜部分增额型产品另有约定')+p('满期、身故或退保等符合合同条件时，可能另行分配。增额和终了红利的实现率各有比较基准，不能相加。')+h('怎样读懂红利实现率？')+pair(box('100元','演示现金红利'),box('118元','实际现金红利'))+p('示意：实际派发是演示金额的118%，不是本金赚了118%。')+risk),
page('近五年历史分红表现','2025年，'+annual[4][0].split('　')[1]+' 款年度红利实现率达到或超过100%。',h('各年达到演示水平的产品数 / 披露数')+bars(annual,100)+h('2025年按红利类型分别看')+['现金','增额','终了'].map(k=>{let s=stat(filter(2025,k));return box(s.join(' / ')+' 款　'+pct(s)+'%',k+'红利实现率达到或超过100%')}).join('')+note('年度统计按现金或增额红利计算，终了红利单列。每年披露产品可能不同，不能视为同一批产品的变化。')+risk),
page('重点产品历史对照','2025年现金红利实现率｜宏×世家终身寿险',bars(products,125)+h('两全保险｜现金红利实现率')+p('按2024年、2025年顺序列示')+compare.map(r=>p(r[0]+'　'+(filter(2024,'现金').find(a=>a[0]===r[0])?.[3]+'%').replace('undefined%','未披露')+' / '+r[3]+'%')).join('')+note('短期记录不足以判断长期表现。以上历史仅对应所列名称，不适用于安悦版等其他版本或盈满鑫。')+risk)]
const i=+div;document.title=titles[i];$('#menu').innerHTML='<nav><a href="index.html">新华Hub 首页</a><a href="'+routes[1-i]+'">'+titles[1-i]+'</a><button data-copy="'+i+'">复制介绍</button><a href="'+topics[i]+'">更多资料与导出</a></nav>'
const pictures=i?[['dividend-mechanism','分红机制'],['dividend-history','历史表现'],['dividend-products','重点产品']]:[['company-owners','股东与经营'],['company-investment','投资管理']]
const pdf='files/reports/xinhua-'+(i?'dividend-report':'company-introduction')+'-2026.pdf?v=1214'
$('#menu').insertAdjacentHTML('beforeend','<nav><a class="mainlink" href="'+pdf+'" download="'+titles[i]+'.pdf">下载高清PDF</a><a target="_blank" rel="noopener" href="'+pdf+'">预览PDF</a></nav><details id="images"><summary>高清图片 · '+pictures.length+' 张</summary>'+pictures.map(([file,name])=>'<div class="line"><a target="_blank" rel="noopener" href="files/reports/'+file+'.png">查看'+name+'</a><a class="mainlink" href="files/reports/'+file+'.png" download="'+name+'.png">下载原图</a></div>').join('')+'<p>微信内可打开原图后长按保存。</p></details>')
function showImages(){if(location.hash==='#images')$('#images').open=true}
showImages();window.addEventListener('hashchange',showImages)
$('#sheets').innerHTML=(div?dividend:company).join('')
$('#lookup').innerHTML=(div?'<h2>按产品查历史</h2><input type="search" placeholder="输入产品名称" aria-label="产品名称"><select aria-label="红利类型"><option>现金</option><option>增额</option><option>终了</option></select><div class="scroll"></div>':'')+'<details><summary>资料说明与来源</summary><a href="'+d.sources['FY-2025'].url+'">新华保险2025年年报</a><a href="https://www.newchinalife.com/node/2360">官网红利查询</a><a href="https://jrj.wuhan.gov.cn/ztzl_57/xyrd/yxy/202310/t20231012_2277817.shtml">四大行增持公告报道</a><a href="https://worldsteel.org/data/world-steel-in-figures/world-steel-in-figures-2026/">世界钢铁协会年度统计</a><a href="https://static-cdn.newchinalife.com/ncl/pdf/20230330/37764e32-e753-4390-832f-6cd36720cdd9.pdf">2022年年报</a><a href="https://static-cdn.newchinalife.com/ncl/pdf/20250627/e540a6a1-9930-48b8-869b-5b27562fa07a.pdf">分红保险盈余计算方法</a></details>'
const lookup=$('#lookup')
if(!div){
lookup.insertAdjacentHTML('afterbegin','<section class="panel3"><h2>股东与保险公司，各自做什么？</h2><h3>中央汇金投资有限责任公司</h3><p>中央汇金成立于2003年，代表国家对重点金融企业履行股东职责。中投公司是它的全资母公司。出资和行使股东权利，不等于直接经营保险业务。2023年10月，工商银行、农业银行、中国银行和建设银行分别公告中央汇金增持其A股。这是股东投资关系，不是银行为保单提供担保。</p><h3>中国宝武钢铁集团有限公司</h3><p>中国宝武由宝钢、武钢联合重组而来，2022年正式转为国有资本投资公司。世界钢铁协会统计显示，中国宝武2025年粗钢产量为1.2476亿吨，居当年全球钢铁企业首位。它与中央汇金分属不同的持股体系。</p><a href="about-xinhua.html#module-ownership">查看股权关系图及报告期</a></section>')
}else{
const stats=['现金','增额','终了'].map(k=>{
const group=filter(2025,k),counts=new Map()
rows.filter(r=>r[2]===k).forEach(r=>counts.set(r[0],(counts.get(r[0])||0)+1))
const full=group.filter(r=>counts.get(r[0])===5)
const stable=full.filter(r=>rows.filter(a=>a[0]===r[0]&&a[2]===k).every(a=>a[3]>=100))
const bands=[['低于100%',v=>v<100],['100%至不足120%',v=>v>=100&&v<120],['120%及以上',v=>v>=120]]
return '<div><b>'+k+'红利</b><p>2025年 '+group.length+' 款</p>'+bands.map(([label,test])=>{const n=group.filter(r=>test(r[3])).length;return '<span>'+label+' · '+n+' 款</span><meter max="'+group.length+'" value="'+n+'"></meter>'}).join('')+'<p>五年都有记录 '+full.length+' 款，其中连续达到演示水平 '+stable.length+' 款。</p></div>'
}).join('')
lookup.insertAdjacentHTML('afterbegin','<section class="panel3"><h2>同类红利，分开看分布和连续性</h2><p>2021—2025年按相同产品名称和红利类型追踪。终了红利单列，不与年度红利相加。</p><div class="series3">'+stats+'</div></section>')
const filters=document.createElement('div');filters.className='filters';lookup.querySelector('input').before(filters);filters.append(lookup.querySelector('input'),lookup.querySelector('select'))
const render=()=>{const a=rows.filter(r=>r[2]===$('select').value&&r[0].includes($('input').value.trim()));const names=[...new Set(a.map(r=>r[0]))];$('.scroll').innerHTML=names.length?'<table><tr><th>产品</th>'+years.map(y=>'<th>'+y+'</th>').join('')+'</tr>'+names.map(n=>'<tr><td><a href="https://www.newchinalife.com/node/2360?productName='+encodeURIComponent(n)+'">'+n.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</a></td>'+years.map(y=>{const v=a.find(r=>r[0]===n&&r[1]===y)?.[3];return '<td>'+(v==null?'未披露':v+'%')+'</td>'}).join('')+'</tr>').join('')+'</table>':'未找到记录，请检查产品全称或切换红利类型。'};$('input').oninput=$('select').onchange=render;render()}
})().catch(e=>{console.error(e);if(document.querySelector('#sheets'))document.querySelector('#sheets').textContent='资料加载失败，请刷新或返回首页。'})
