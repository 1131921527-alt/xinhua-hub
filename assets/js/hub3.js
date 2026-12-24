(async()=>{
const $=s=>document.querySelector(s),home=$('#hub3'),div=new URLSearchParams(location.search).get('topic')==='dividend'
const intro=['新华人寿保险股份有限公司成立于1996年，是在上海、香港两地上市的全国性国有控股寿险公司。中央汇金和中国宝武是重要股东。公司提供人寿、健康和养老保障服务。','分红险的保证利益按合同约定，红利取决于分红业务的实际经营情况。红利实现率比较实际红利和演示红利，不是保单收益率。分红不保证，可能为零。']
const titles=['新华保险公司介绍','新华保险分红专题汇报'],routes=['reader.html','reader.html?topic=dividend'],topics=['about-xinhua.html','hongli-realization.html']
const poster='files/reports/'+titles[1]+'.png'
document.addEventListener('click',async e=>{
const b=e.target.closest('[data-copy]');if(!b)return
const s=intro[b.dataset.copy];try{await navigator.clipboard.writeText(s);b.textContent='已复制';setTimeout(()=>b.textContent='复制介绍',1800)}catch{prompt('请长按复制',s)}
})
if(home){
 const field=$('#lookup3'),results=$('.matches')
 $('#save3').hidden=!/MicroMessenger/i.test(navigator.userAgent)
 const panels=$('#channel-panels')
 for(const [id,name,tip] of [['boc','中国银行','请核对网点准入、投保年龄、起投金额与交费期。'],['cmb','招商银行','请核对在售清单、产品版本及适用销售范围。']]){
   panels.insertAdjacentHTML('beforeend','<section hidden id="'+id+'"><h2>'+name+'渠道</h2><p>'+tip+'以下为公司通用资料，不代表该行准入。</p><a href="#plans">通用测算</a><a href="dividend.html">历史分红查询</a><a href="sales-qa.html">产品问答</a><button type="button">收起</button></section>')
   const trigger=home.querySelector('[href="#'+id+'"]')
   trigger.setAttribute('aria-controls',id)
   $('#'+id+' button').onclick=()=>{history.replaceState(null,'',location.pathname+location.search);sync();trigger.focus()}
 }
 function sync(){
   for(const id of ['boc','cmb']){
     const current=location.hash==='#'+id
     $('#'+id).hidden=!current
     home.querySelector('[href="#'+id+'"]').setAttribute('aria-expanded',String(current))
     if(current)$('#'+id).scrollIntoView({block:'nearest'})
   }
 }
 sync()
 window.addEventListener('hashchange',sync)
 function find(){
   const q=field.value.trim().toLowerCase()
   results.replaceChildren()
   if(!q)return
   const seen=new Set(),extra=[{id:'reports',name:'报告',items:titles.map((name,i)=>({name:i?'新华保险分红实力报告':name,url:routes[i],description:i?'新华保险分红专题汇报 历史分红':'新华保险公司介绍 主要股东'}))}]
   for(const cat of [...extra,...(DATA?.categories || [])])for(const item of cat.items){
     if(!item.url||seen.has(item.url)||cat.id==='company-intro')continue
     if(!q.split(/\s+/).every(k=>[item.name,item.description,cat.name].join(' ').toLowerCase().includes(k)))continue
     const url=new URL(item.url,location.href)
     if(url.origin!==location.origin||!url.pathname.startsWith(new URL('./',location.href).pathname))continue
     const a=document.createElement('a')
     a.href=url.href
     if(!/\.html?$/i.test(url.pathname)){
       if(!isSafeFile(item.url))continue
       a.href='preview.html?'+new URLSearchParams({file:item.url,title:item.name,type:item.type})
     }
     seen.add(item.url)
     const kind=document.createElement('small')
     kind.textContent=cat.id==='product-history'?'历史版本':cat.id==='product-calculators'?'测算':cat.name
     a.append(kind,item.name)
     results.append(a)
   }
   if(!DATA && !seen.size){
     if($('#pdGrid button.data-status')){
       const retry=document.createElement('button')
       retry.type='button'
       retry.className='data-status'
       retry.textContent='目录加载失败，点此重试'
       retry.onclick=loadData
       results.append(retry)
     }else results.textContent='正在加载目录…'
   }else if(!seen.size)results.textContent='未找到资料，请缩短关键词或检查产品版本。'
 }
 field.oninput=find
 window.addEventListener('hub-ready',find)
 home.querySelector('form').onsubmit=e=>{e.preventDefault();find();results.firstElementChild?.focus()}
 field.addEventListener('keydown',e=>{if(e.key==='Escape'){field.value='';find()}})
 return
}

const get=async f=>{const r=await fetch('assets/'+f+'.json?v=hub-1224f');if(!r.ok)throw Error(f);return r.json()}
const [d,more,rows]=await Promise.all(['data/company-2025','disclosures/issuer','data/history3'].map(get))
const o=d.ownership,m=Object.fromEntries(d.metrics.map(x=>[x.id,x]))
const {profile,returns,subscriptions,updates,urls}=more
const q3=updates['2026-09-30'],ytd=updates['2026-01/09'],mid=updates['2026-06-30']
const val=k=>m[k].value+m[k].unit
const title=(id,t,body)=>'<article id="'+id+'"><h2>'+t+'</h2>'+body+'</article>'
const box=(n,v,x)=>'<div class="measure"><span>'+n+'</span><strong>'+v+'</strong><p>'+x+'</p></div>'
const explain=(n,t)=>'<section><h3>'+n+'</h3><p>'+t+'</p></section>'
const metric=(k,x)=>box(m[k].name,val(k),x)
const group=(...parts)=>'<div class="pair">'+parts.join('')+'</div>'
const h=s=>'<h3>'+s+'</h3>',p=s=>'<p>'+s+'</p>',note=s=>'<p class="insight">'+s+'</p>'
const link=(url,name)=>'<a href="'+url+'" target="_blank" rel="noopener">'+name+'</a>'
const annualLink=(year)=>link(urls[year],year+' 年报')
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
const table=(head,data)=>'<div class="scroll" role="region" aria-label="'+head[0]+'对照表" tabindex="0"><table><thead><tr>'+head.map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+data.map(row=>'<tr>'+row.map(t=>'<td>'+t+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
const bars=(a,max)=>a.map(([k,v])=>'<div class="bar '+(k.length>11 && !k.includes('年')?'long':'')+'"><span>'+esc(k)+'</span><i><u style="width:'+100*v/max+'%"></u></i><b>'+v+'%</b></div>').join('')
const years=[2021,2022,2023,2024,2025]
const coverage=years.map(y=>{const a=rows.filter(r=>r[1]===y&&r[2]!=='终了');return [y,...['现金','增额'].map(k=>a.filter(r=>r[2]===k).length),new Set(a.map(r=>r[0])).size]})

const mix=d.allocation.items.slice(0,4);mix.push(['其他资产',+(100-mix.reduce((s,r)=>s+r[1],0)).toFixed(1)])
let off=0;const colors=['#18465d','#387c88','#91b8bc','#b58b4d','#d1dce3']
const ring='<div class="ring"><svg viewBox="0 0 120 120" role="img" aria-label="2025年末投资资产配置">'+mix.map(([,v],i)=>{const s='<circle cx="60" cy="60" r="46" fill="none" pathLength="100" stroke="'+colors[i]+'" stroke-width="20" stroke-dasharray="'+v+' '+(100-v)+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 60 60)"/>';off+=v;return s}).join('')+'<text x="60" y="64" text-anchor="middle" font-size="13" fill="#153a50">2025年末</text></svg><div>'+mix.map(([n,v],i)=>'<p><span style="color:'+colors[i]+'">■</span> '+n+'　<b>'+v+'%</b></p>').join('')+'</div></div>'
const owner=(company,sub)=>'<div class="owner"><h3>'+company.short+'</h3><p>'+sub+'</p><b>'+company.directPct+'%</b><span>直接持股</span></div>'
const company=[
 title('owners','谁持有新华保险的股份？',
 p('新华人寿保险股份有限公司是全国性国有控股寿险公司。1996 年在北京成立，2011 年在香港和上海上市，股票代码分别为 01336 和 601336。')+
 '<div class="ownership">'+group(owner(o.huijin,'控股股东、实际控制人'),owner(o.baowu,'重要国有股东'))+'<strong>新华人寿保险股份有限公司</strong></div>'+
 p('2025 年末与 2026 年 9 月末持股比例一致。股东不担保保单收益。')+
 explain(o.huijin.name,'中国投资有限责任公司（中投公司）全资持有中央汇金。汇金根据国务院授权，代表国家对重点金融企业行使股东权利。持有上图这部分新华保险股份的是中央汇金。')+
 explain(o.baowu.name,'中国宝武是中央管理的钢铁企业，由宝钢、武钢等联合重组发展而来。据世界钢铁协会统计，2025 年其粗钢产量约为 '+(more.baowuSteel2025.crudeSteelMillionTonnes/100).toFixed(2)+' 亿吨，居全球钢企首位。')+
 '<details><summary>直接持股与子公司持股有何区别？</summary>'+p('中央汇金旗下的汇金资管另持 '+o.huijin.assetPct+'%；中国宝武全资子公司华宝投资另持 '+o.baowu.subsidiaryPct+'% 的股份。图中数字未把子公司的股份算入母公司的直接持股。')+'</details>'),
 title('operations','2025 年，业务规模有多大？',
 p('年末服务个人客户 '+profile.customersAt2025End.individualsWan.toLocaleString('zh-CN')+' 万名、机构客户 '+profile.customersAt2025End.institutionsWan+' 万家。公司在 2026 年《财富》世界 500 强中列第 '+profile.fortuneGlobal500['2026']+' 位。')+
 group(metric('assets','年末拥有的各类资产合计。'),metric('premium','全年按原保险合同统计的保费，不是利润。'),
 metric('profit','全年归属于上市公司股东的利润。'),metric('embedded','按假设估算的现有业务价值和调整后净资产之和。'),
 metric('coreSolvency','核心资本与最低资本的比值。'),metric('solvency','实际资本与最低资本的比值，反映抵御风险的能力。'))+
 h('最新经营数据 · 2026 年')+
 p('9 月末总资产 '+(q3.assets/1e6).toFixed(4)+' 万亿元，综合偿付能力充足率 '+q3.solvencyPct+'%。前三季度原保险保费收入 '+(ytd.premium/100)+' 亿元，同比增长 '+ytd.premiumYoYPct+'%；归母净利润 '+(ytd.profit/100)+' 亿元，同比下降 '+Math.abs(ytd.profitYoYPct)+'%。')+
 p('另据中期报告，6 月末内含价值为 '+(mid.embedded/100)+' 亿元。')),
 title('allocation','保险资金主要投向哪里？',
 p('2025 年末投资资产 '+val('invested')+'。债券及债务、定期存款合计占 '+(mix[0][1]+mix[1][1]).toFixed(1)+'%，其余分布在股票、基金等资产中。')+
 ring+
 explain('为什么要同时持有多类资产？','年金给付和保险赔付发生在不同时间。利息、本金到期和可变现资产有助于安排给付；股票等投资也会带来价格波动。')+
 h('长期资金配置实例')+
 p('2025 年，新华保险先后签约认购鸿鹄志远二期、三期 1 号私募证券投资基金，合同认购出资分别为 '+subscriptions.map(x=>x.amount/100+' 亿元').join('、')+'。这是出资安排，不是投资收益。')),
 title('returns','用三项指标看投资表现',
 h('总投资收益率 · 各年全年')+bars(returns.map(r=>[r[0]+' 年',r[1]]),8)+
 table(['年度','总投资','综合投资','净投资'],returns.map(r=>[r[0],...r.slice(1,4).map(v=>v==null?'未单列':v.toFixed(1)+'%')]))+
 p('净投资收益率侧重利息、股息等收入；总投资收益率还受买卖和市场波动影响；综合投资收益率覆盖的价值变动更广。')+
 p('2023 年起会计口径变化，表中 2023 年为重述数，2025 年综合口径也有调整。未单列不表示零。')+
 note('2026 年前三季度，年化总投资收益率 '+ytd.annualizedTotalPct.toFixed(1)+'%，年化综合投资收益率 '+ytd.annualizedComprehensivePct.toFixed(1)+'%。公司投资收益不等于个人保单收益。'))
]











const dividend=[
 title('how','保单红利从哪里来？',
 '<ol class="flow"><li>分红业务经营</li><li>核算账户盈余</li><li>确定可分配部分</li><li>依合同分配</li></ol>'+
 p('投资表现、实际赔付和费用都会影响分红业务的经营结果。公司分账户核算，结合可分配盈余和特别储备安排红利。特别储备有助于平滑不同年度的分红水平。')+
 note('保证利益按保险合同约定。红利并不保证，可能为零。公司投资收益率不能直接套到个人保单上。')),
 title('methods','两种分红方式，三项披露指标',
 group(explain('现金红利','分配的是现金。按合同约定，可领取、累积生息或按其他允许的方式使用。'),explain('增额红利','分配的是增加的保险金额，不是当年可以直接拿走的钱。'))+
 explain('终了红利属于哪一类？','部分增额型合同在满期、身故、退保等约定情形下，还可能确定一笔终了红利。它不是每年固定发的一笔钱。')+
 p('两部分利益按合同分别确定。增额比较的是保额，终了比较的是金额，两项实现率不能相加。')+
 note('举例：演示现金红利 100 元，实际分配 118 元，实现率是 118%。这不是客户赚了 118%。')),
 title('annual','各年有红利记录的产品数量',
 p('下表按官网记录统计产品数量（单位：款）。各年产品可能不同，终了红利单独查询，不重复计数。')+
 table(['年度','现金','增额','合计'],coverage)+
 '<a class="action" href="dividend.html">查询 '+new Set(rows.map(r=>r[0])).size+' 款产品，下载单款记录</a>'),
 title('family','如何核对自己的产品？',
 explain('先看保险合同全称','以宏御世家为例，名称里带有“安悦版”等字样时，要按具体版本核对，不能直接沿用同系列的历史。')+
 explain('再看分红年度与类型','在下方按产品名筛选，选择合同约定的红利类型。未列示表示该年度查不到对应记录，不代表红利为零。')+
 note('历史披露不代表未来分红。个人保单实际分配金额，请查阅红利通知书。'))
]
const sources=div?
 [[urls.dividend,'新华保险 · 红利实现率逐款查询'],['https://static-cdn.newchinalife.com/ncl/pdf/20250627/e540a6a1-9930-48b8-869b-5b27562fa07a.pdf','新华保险 · 分红保险盈余计算方法'],['https://static-cdn.newchinalife.com/ncl/pdf/20230616/daf47cdf-5526-46da-a4aa-6e219088391c.pdf#page=3','增额及终了红利 · 产品说明书示例']]:
 [[urls.ownership,'股东股权'],[urls.cic23,'中投公司年报'],[urls.worldsteel,'世界钢铁协会'],[urls.fortune,'财富世界 500 强'],[urls['2026H1'],'2026 半年报'],[urls['2026Q3official'],'2026 三季报'],[urls['2026Q3solv'],'2026 三季度偿付能力报告']]
const i=Number(div)
const pictures=i?[[titles[i],titles[i]]]:[['company-owners','股东与经营'],['company-investment','投资管理']]
const pdf=i?'files/reports/'+titles[i]+'.pdf':'files/reports/xinhua-company-introduction-2026.pdf?v=1214'
document.title=div?'新华保险分红实力报告':titles[0]
const menu=$('#menu'), lookup=$('#lookup')
menu.innerHTML='<nav><a href="index.html">新华 Hub</a><a href="'+routes[1-i]+'">'+(i?'公司介绍':'分红解读')+'</a><button data-copy="'+i+'">复制介绍</button><button id="print">打印</button></nav><h1>'+document.title+'</h1>'
$('#print').onclick=()=>window.print()

menu.insertAdjacentHTML('beforeend','<div class="downloads"><a class="mainlink" href="'+pdf+'" download="'+titles[i]+'.pdf">下载高清 PDF</a>'+link(pdf,'预览 '+(i?3:4)+' 页 PDF')+'<a href="#images">高清图片</a></div><details id="images"><summary>查看与下载图片 · '+pictures.length+' 张</summary>'+pictures.map(([file,name])=>'<div class="picture">'+link('files/reports/'+file+'.png',name)+'<a href="files/reports/'+file+'.png" download="'+name+'.png">下载原图</a></div>').join('')+'<p>打开原图后，可长按保存。</p></details>')
if(div)menu.insertAdjacentHTML('beforeend','<p class="scope">三页专题沿用旧样本，部分法规名称与同业比较有待核对。请按产品全称查阅官网披露。</p>')
function showImages(){if(location.hash==='#images')$('#images').open=true}
showImages()
window.addEventListener('hashchange',showImages)
menu.querySelector('[href="#images"]').onclick=()=>{$('#images').open=true}
const contents=(div?['红利来源','三项指标','五年记录','版本核对']:['公司股东','经营概况','投资配置','历史表现'])
const ids=div?['how','methods','annual','family']:['owners','operations','allocation','returns']
$('#sheets').innerHTML='<nav class="contents">'+contents.map((v,j)=>'<a href="#'+ids[j]+'">'+v+'</a>').join('')+'</nav>'+(div?dividend:company).join('')
if(div){
 lookup.innerHTML='<details class="compare"><summary>逐年对照表 · 可按名称和红利类型筛选</summary><div class="filters"><input type="search" placeholder="输入产品名称" aria-label="产品名称"><select aria-label="红利类型"><option>现金</option><option>增额</option><option>终了</option></select></div><div id="grid"></div></details>'
 const render=()=>{
   const a=rows.filter(r=>r[2]===$('#lookup select').value&&r[0].includes($('#lookup input').value.trim()))
   const names=[...new Set(a.map(r=>r[0]))]
   $('#grid').innerHTML=names.length?table(['产品',...years],names.map(n=>['<a href="dividend.html?q='+encodeURIComponent(n)+'">'+esc(n)+'</a>',...years.map(y=>{
     const v=a.find(r=>r[0]===n&&r[1]===y)?.[3]
     return v==null?'未列示':v+'%'
   })])):'未找到记录，请核对合同名称或切换红利类型。'
 }
 $('#lookup input').oninput=$('#lookup select').onchange=render
 render()
}
lookup.insertAdjacentHTML('beforeend','<details id="sources"><summary>数据来源与口径</summary>'+p(div?'本页逐款统计官网查询记录，不按保费加权。已上架专题 PDF 采用另一组样本，两份资料的产品范围有差异，请分开阅读。':'经营规模以 2025 年年报为基准，更新数据见对应中期及季度披露。持股比例为占已发行总股份的比例。')+'<div class="sources">'+sources.map(([u,t])=>link(u,t)).join('')+(div?'':years.map(annualLink).join(''))+'</div></details><a class="action" href="'+topics[i]+'">更多资料与导出</a>')
if(ids.includes(location.hash.slice(1)))document.getElementById(location.hash.slice(1)).scrollIntoView()
})().catch(e=>{
 console.error(e)
 const target=document.querySelector('#sheets')
 if(target)target.innerHTML='加载失败。<a href="index.html">返回首页</a>'
})
