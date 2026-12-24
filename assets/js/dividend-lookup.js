'use strict';
(async()=>{
 const $=id=>document.getElementById(id), site='https://www.newchinalife.com/node/2360'
 const q=$('q'),kind=$('kind'),year=$('year'),list=$('list'),cnt=$('cnt')
 const response=await fetch('assets/data/history3.json?v=2412a')
 if(!response.ok)throw Error('资料加载失败')
 const rows=await response.json(), names=new Set(rows.map(r=>r[0]))
 for(const y of [...new Set(rows.map(r=>r[1]))].sort().reverse())year.add(new Option(y+'年',y))
 q.value=new URLSearchParams(location.search).get('q')||''
 const make=(name,str)=>{let node=document.createElement(name);node.textContent=str;return node}
 function draw(){
   const term=q.value.replace(/\s/g,''), groups=new Map()
   for(const [name,y,k,value] of rows){
     if(!name.replace(/\s/g,'').includes(term)||kind.value&&k!==kind.value||year.value&&+year.value!==y)continue
     if(!groups.has(name))groups.set(name,new Map())
     const byKind=groups.get(name)
     if(!byKind.has(k))byKind.set(k,[])
     byKind.get(k).push([y,value])
   }
   cnt.textContent=groups.size===names.size?'近五年有记录 '+names.size+' 款':'匹配 '+groups.size+' / '+names.size+' 款'
   list.replaceChildren()
   if(!groups.size)list.append(make('p','未找到对应记录。请缩短关键词或切换年度和红利类型。'))
   for(const [name,group] of [...groups].sort((a,b)=>Number(b[0].startsWith('宏'))-Number(a[0].startsWith('宏'))||a[0].localeCompare(b[0],'zh-CN'))){
     const card=document.createElement('details'),summary=document.createElement('summary')
     summary.append(make('strong',name))
     const latest=[]
     for(const [k,data] of group){
       data.sort((a,b)=>a[0]-b[0])
       const [y,v]=data.at(-1)
       latest.push(y+' '+k+' '+v+'%')
       const section=document.createElement('section')
       section.append(make('h3',k+'红利实现率'))
       const strip=document.createElement('div')
       strip.className='strip'
       for(const [y,v] of data){
         const column=document.createElement('div')
         column.append(make('span',y+'年'),make('b',v+'%'))
         strip.append(column)
       }
       section.append(strip)
       card.append(section)
     }
     summary.append(make('span',latest.join('　')))
     card.prepend(summary)
     const link=make('a','去官网核对 ↗')
     link.href=site+'?productName='+encodeURIComponent(name)
     link.target='_blank';link.rel='noopener'
     const button=make('button','保存历史记录图片')
     button.onclick=()=>exportRecord(name,rows.filter(r=>r[0]===name),button)
     card.append(link,button)
     card.open=groups.size===1
     list.append(card)
   }
 }
 q.oninput=kind.onchange=year.onchange=draw
 $('clear').onclick=()=>{q.value=kind.value=year.value='';draw();q.focus()}
 draw()
})().catch(()=>{document.getElementById('cnt').textContent='加载失败，请刷新或前往官网核对。'})

function exportRecord(name,rows,btn){
 const canvas=document.createElement('canvas')
 canvas.width=2480;canvas.height=3508
 const c=canvas.getContext('2d')
 c.scale(3.875,3.875)
 const ink='#152f45',gold='#866537'
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function line(s,x,y,size,color=ink,weight=400,max=570){
   c.font=weight+' '+size+'px "Microsoft YaHei", sans-serif';c.fillStyle=color;c.fillText(s,x,y,max)
 }
 rect(0,0,640,906,'#fffefa');rect(0,0,640,194,ink)
 line('新华保险    /    历史红利实现率',32,48,19,'#e2c999')
 const parts=name.split(/\s+(?=（适用)/)
 line(parts[0],32,108,28,'white',700)
 if(parts.length>1)line(parts.slice(1).join(' '),32,151,21,'#e3edef')
 const kinds=[...new Set(rows.map(r=>r[2]))]
 line('分红年度',32,254,18)
 kinds.forEach((k,j)=>line(k+'红利实现率',178+j*222,254,18,gold,600))
 for(let year=2021;year<=2025;year++){
   const y=282+(year-2021)*75
   rect(30,y,580,74,year%2?'#ebf1f3':'#fffefa')
   line(year+' 年',44,y+46,21)
   kinds.forEach((k,j)=>{
     let r=rows.find(row=>row[1]===year&&row[2]===k)
     line(r?r[3]+'%':'未列示',183+j*222,y+47,r?29:18,ink,600)
   })
 }
 rect(32,695,574,1,'#b69960')
 line('实现率反映实际红利相对演示红利的完成情况。',32,745,19)
 line('未列示不代表零。不同类型的实现率不可相加。',32,781,19)
 line('不是保单收益率，未来红利不保证，可能为零。',32,817,19,ink,600)
 line('新华人寿保险股份有限公司公开披露 · 仅适用于所列产品',32,870,16,gold)
 canvas.toBlob(blob=>{
   if(!blob){btn.textContent='图片生成失败，请重试';return}
   const a=document.createElement('a')
   a.href=URL.createObjectURL(blob);a.download=name+'-历史红利实现率.png';a.textContent='下载原图'
   const preview=document.createElement('a')
   preview.href=a.href;preview.target='_blank';preview.rel='noopener';preview.textContent='查看或长按保存'
   btn.replaceWith(a,preview);a.click()
   const obs=new MutationObserver(()=>{if(!a.isConnected){URL.revokeObjectURL(a.href);obs.disconnect()}})
   obs.observe(document.getElementById('list'),{childList:true})
 },'image/png')
}
