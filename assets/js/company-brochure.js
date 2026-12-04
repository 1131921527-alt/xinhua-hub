(function(){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css=`
.hxe-document.hxe-company.bg-document{width:794px!important;color:#25384b!important;font-family:HubExportSans,"Microsoft YaHei",sans-serif!important;font-size:18px!important;line-height:1.48!important}
.hxe-document.hxe-company.bg-document .bg-page{width:794px!important;height:1123px!important;min-height:1123px!important;padding:30px 32px!important;margin:0!important;border:9px solid #173f6d!important;border-radius:0!important;background:#fffdf8!important;position:relative!important;overflow:visible!important}
.hxe-document.hxe-company.bg-document .bg-shell{height:100%!important;display:flex!important;flex-direction:column!important;gap:20px!important}
.hxe-document.hxe-company.bg-document .bg-header{padding:0 0 12px!important;margin:0!important;border-bottom:3px solid #ad8b50!important;background:none!important;flex:none!important}
.hxe-document.hxe-company.bg-document .bg-eyebrow{font-size:14px!important;line-height:1.4!important;letter-spacing:2px!important;color:#95733b!important;font-weight:700!important;margin:0 0 5px!important}
.hxe-document.hxe-company.bg-document h1{font-size:32px!important;line-height:1.25!important;color:#173f6d!important;margin:0!important}
.hxe-document.hxe-company.bg-document h2{font-size:22px!important;line-height:1.35!important;color:#173f6d!important;margin:0 0 10px!important;border-left:5px solid #ad8b50!important;padding-left:10px!important}
.hxe-document.hxe-company.bg-document h3{font-size:19px!important;line-height:1.4!important;color:#8a672d!important;margin:0 0 7px!important}
.hxe-document.hxe-company.bg-document p{font-size:18px!important;line-height:1.48!important;margin:0!important;padding:0!important}
.hxe-document.hxe-company.bg-document .bg-body{flex:1!important;min-height:0!important;display:flex!important;flex-direction:column!important;justify-content:space-between!important;gap:15px!important}
.hxe-document.hxe-company.bg-document :is(.bg-card,.bg-panel){margin:0!important;padding:14px 16px!important;border:1px solid #ded2ba!important;border-radius:8px!important;background:#fff!important;min-width:0!important}
.hxe-document.hxe-company.bg-document .bg-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important}
.hxe-document.hxe-company.bg-document .bg-metric{border-top:4px solid #b49760!important;min-height:155px!important}
.hxe-document.hxe-company.bg-document .bg-value{font-size:43px!important;line-height:1.12!important;font-weight:700!important;color:#a07a3d!important;display:block!important;margin:5px 0 7px!important;white-space:nowrap!important}
.hxe-document.hxe-company.bg-document .bg-value small{font-size:18px!important;color:#294b70!important;margin-left:3px!important}
.hxe-document.hxe-company.bg-document .bg-metric b{font-size:20px!important;color:#173f6d!important;display:block!important;margin-bottom:6px!important}
.hxe-document.hxe-company.bg-document .bg-metric p{font-size:17px!important;line-height:1.45!important;color:#526274!important}
.hxe-document.hxe-company.bg-document .bg-period{font-size:16px!important;color:#657383!important;margin-top:7px!important;display:block!important}
.hxe-document.hxe-company.bg-document .bg-summary p{font-size:19px!important;line-height:1.5!important}
.hxe-document.hxe-company.bg-document .bg-timeline{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important;margin-top:14px!important}
.hxe-document.hxe-company.bg-document .bg-time{padding:8px 10px!important;background:#f2eadb!important;border-left:3px solid #ad8b50!important;font-size:17px!important}
.hxe-document.hxe-company.bg-document .bg-time b{display:block!important;font-size:30px!important;color:#8a672d!important;line-height:1.15!important;margin-bottom:3px!important}
.hxe-document.hxe-company.bg-document .bg-equity-wrap{padding:10px 12px!important;background:#f2f6fa!important;border:1px solid #c8d5e2!important;border-radius:8px!important}
.hxe-document.hxe-company.bg-document .kt-equity-figure{padding:0!important;margin:0!important;background:none!important}
.hxe-document.hxe-company.bg-document .kt-equity-svg{display:block!important;width:100%!important;height:282px!important;max-height:none!important}
.hxe-document.hxe-company.bg-document figcaption{font-size:14px!important;line-height:1.4!important;color:#526274!important;margin-top:4px!important}
.hxe-document.hxe-company.bg-document .bg-profile-grid .bg-card{padding:11px 13px!important}
.hxe-document.hxe-company.bg-document .bg-profile-grid p{font-size:16.5px!important;line-height:1.4!important}
.hxe-document.hxe-company.bg-document .bg-profile-grid b{font-size:18px!important;color:#173f6d!important}
.hxe-document.hxe-company.bg-document .bg-inline{padding:11px 14px!important;border-left:4px solid #ad8b50!important;background:#f1eadc!important;font-size:16px!important;line-height:1.45!important;margin:0!important}
.hxe-document.hxe-company.bg-document .bg-inline strong{color:#173f6d!important}
.hxe-document.hxe-company.bg-document .bg-capital .bg-metric{min-height:115px!important;background:#f2f6fa!important;border-color:#c8d5e2!important}
.hxe-document.hxe-company.bg-document .bg-capital .bg-value{font-size:36px!important}
.hxe-document.hxe-company.bg-document .bg-history{padding:12px 16px!important;background:#fff!important;border:1px solid #ded2ba!important;border-radius:8px!important}
.hxe-document.hxe-company.bg-document .bg-history-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px 22px!important}
.hxe-document.hxe-company.bg-document .bg-history-row{display:flex!important;justify-content:space-between!important;gap:9px!important;border-bottom:1px solid #eee6d7!important;padding:5px 0!important;font-size:17px!important}
.hxe-document.hxe-company.bg-document .bg-history-row b{color:#173f6d!important;white-space:nowrap!important}
.hxe-document.hxe-company.bg-document .bg-three{grid-template-columns:repeat(3,minmax(0,1fr))!important}
.hxe-document.hxe-company.bg-document .bg-investment-top .bg-metric{min-height:112px!important;padding:12px!important}
.hxe-document.hxe-company.bg-document .bg-investment-top .bg-value{font-size:35px!important}
.hxe-document.hxe-company.bg-document .bg-investment-top .bg-metric b{font-size:17px!important}
.hxe-document.hxe-company.bg-document .bg-investment-top .bg-period{font-size:14px!important}
.hxe-document.hxe-company.bg-document .bg-allocation-body{display:grid!important;grid-template-columns:215px minmax(0,1fr)!important;gap:20px!important;align-items:center!important}
.hxe-document.hxe-company.bg-document .bg-ring{width:210px!important;height:210px!important;max-height:none!important}
.hxe-document.hxe-company.bg-document .bg-alloc-row{display:grid!important;grid-template-columns:120px 1fr 60px!important;gap:8px!important;align-items:center!important;font-size:16px!important;line-height:1.35!important;margin:1px 0!important}
.hxe-document.hxe-company.bg-document .bg-track{height:11px!important;background:#e5eaf0!important;border-radius:3px!important;overflow:hidden!important}
.hxe-document.hxe-company.bg-document .bg-fill{height:11px!important;background:#173f6d!important;display:block!important}
.hxe-document.hxe-company.bg-document .bg-longterm .bg-history-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:12px!important}
.hxe-document.hxe-company.bg-document .bg-longterm .bg-history-row{flex-direction:column!important;gap:3px!important;font-size:16px!important;line-height:1.35!important}
.hxe-document.hxe-company.bg-document [data-brochure-page="3"] .bg-body{gap:12px!important}
.hxe-document.hxe-company.bg-document .bg-cases .bg-card{padding:11px 13px!important}
.hxe-document.hxe-company.bg-document .bg-cases p{font-size:16.5px!important;line-height:1.4!important}
.hxe-document.hxe-company.bg-document .bg-flow{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important}
.hxe-document.hxe-company.bg-document .bg-step{background:#173f6d!important;color:#fff!important;padding:16px 13px!important;border-radius:8px!important;font-size:17px!important;line-height:1.45!important}
.hxe-document.hxe-company.bg-document .bg-step b{display:block!important;font-size:20px!important;color:#e5c995!important;margin-bottom:8px!important}
.hxe-document.hxe-company.bg-document .bg-comparison .bg-card{min-height:130px!important}
.hxe-document.hxe-company.bg-document .bg-comparison p{font-size:17px!important}
.hxe-document.hxe-company.bg-document table{width:100%!important;border-collapse:collapse!important;table-layout:fixed!important;margin:0!important}
.hxe-document.hxe-company.bg-document :is(th,td){font-size:18px!important;line-height:1.45!important;padding:12px 10px!important;border:1px solid #d7c9ad!important;text-align:left!important}
.hxe-document.hxe-company.bg-document th{background:#173f6d!important;color:#fff!important;font-weight:700!important}
.hxe-document.hxe-company.bg-document td:last-child{color:#926d32!important;font-size:23px!important;font-weight:700!important;text-align:center!important}
.hxe-document.hxe-company.bg-document tbody tr:nth-child(even){background:#f5f0e5!important}
.hxe-document.hxe-company.bg-document th:nth-child(2),.hxe-document.hxe-company.bg-document td:nth-child(2){width:104px!important;text-align:center!important}
.hxe-document.hxe-company.bg-document th:last-child{width:136px!important;text-align:center!important}
.hxe-document.hxe-company.bg-document .bg-example{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:18px!important;padding:18px!important;background:#f1eadc!important;border:1px solid #d8c4a0!important;border-radius:8px!important}
.hxe-document.hxe-company.bg-document .bg-example b{font-size:36px!important;color:#926d32!important;white-space:nowrap!important}
.hxe-document.hxe-company.bg-document .bg-example p{font-size:18px!important}
.hxe-document.hxe-company.bg-document.bg-ppt{width:1280px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-page{width:1280px!important;height:720px!important;min-height:720px!important;padding:24px 30px!important;border-width:8px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-shell{gap:12px!important}
.hxe-document.hxe-company.bg-document.bg-ppt h1{font-size:35px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-header{padding-bottom:8px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-body{display:grid!important;grid-template-columns:1fr 1fr!important;gap:12px 20px!important;align-content:space-between!important;align-items:start!important}
.hxe-document.hxe-company.bg-document.bg-ppt :is(p,.bg-profile-grid p,.bg-cases p){font-size:19px!important;line-height:1.4!important}
.hxe-document.hxe-company.bg-document.bg-ppt :is(.bg-profile-grid h3,.bg-cases h3){font-size:21px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-summary{grid-column:1/-1!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-timeline{margin-top:9px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .kt-equity-svg{height:275px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-profile-grid{gap:9px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-profile-grid .bg-card{padding:9px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-inline{grid-column:1/-1!important;font-size:17px!important;padding:8px 12px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-metric{min-height:125px!important;padding:12px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-metric p{font-size:17px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-metric .bg-value{font-size:38px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-capital .bg-grid{grid-template-columns:1fr 1fr!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-history{grid-column:2!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-operation-main{grid-column:1!important;grid-row:1/span 2!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-history-row{font-size:17px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-investment-top{grid-column:1/-1!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-investment-top .bg-metric{min-height:86px!important;padding:9px 14px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-investment-top .bg-value{font-size:36px!important;display:inline-block!important;margin:0 12px 0 0!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-investment-top .bg-metric b{display:inline!important;font-size:19px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-investment-top .bg-period{margin:2px 0 0!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-allocation-body{grid-template-columns:160px 1fr!important;gap:10px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-ring{width:155px!important;height:155px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-alloc-row{grid-template-columns:116px 1fr 55px!important;font-size:17px!important;margin:5px 0!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-longterm{grid-column:1/-1!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-longterm .bg-history-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-longterm .bg-history-row{flex-direction:column!important;gap:2px!important;font-size:16px!important;padding:0!important;border:0!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-cases{grid-column:2!important;grid-row:2!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-cases p{font-size:17px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-flow{grid-column:1/-1!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-step{padding:12px!important;font-size:18px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-rates{grid-column:2!important;grid-row:2/span 2!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-comparison{grid-column:1!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-example{grid-column:1!important;padding:13px!important}
.hxe-document.hxe-company.bg-document.bg-ppt :is(th,td){font-size:18px!important;padding:8px!important}
.hxe-document.hxe-company.bg-document.bg-ppt td:last-child{font-size:22px!important}
.hxe-document.hxe-company.bg-document.bg-ppt [data-brochure-page="1"] .bg-profile-grid p{font-size:17px!important;line-height:1.35!important}
.hxe-document.hxe-company.bg-document.bg-ppt [data-brochure-page="1"] .bg-profile-grid h3{font-size:20px!important;margin-bottom:5px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-alloc-row{font-size:16px!important;margin:1px 0!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-longterm{padding:8px 12px!important}
.hxe-document.hxe-company.bg-document.bg-ppt .bg-longterm h2{margin-bottom:5px!important}
.hxe-document.hxe-company.bg-annual .kt-yoy{font-size:16px!important;line-height:1.4!important;margin:6px 0 4px!important;color:#6c7680!important}
.hxe-document.hxe-company.bg-annual .kt-yoy b{font-size:18px!important;color:#8d6a32!important;display:inline!important}
.hxe-document.hxe-company.bg-annual .kt-compare{margin-top:4px!important}
.hxe-document.hxe-company.bg-annual .kt-compare-row{display:grid!important;grid-template-columns:35px minmax(0,1fr) 115px!important;gap:6px!important;align-items:center!important;margin:3px 0!important;font-size:14px!important;line-height:1.3!important}
.hxe-document.hxe-company.bg-annual .kt-compare-row b{font-size:14px!important;display:block!important;text-align:right!important;margin:0!important;white-space:nowrap!important}
.hxe-document.hxe-company.bg-annual .kt-compare-track,.hxe-document.hxe-company.bg-annual .kt-compare-track i{display:block!important;height:8px!important}
.hxe-document.hxe-company.bg-annual .bg-operation-main .bg-metric{padding:11px 13px!important;min-height:195px!important}
.hxe-document.hxe-company.bg-annual .bg-operation-main .bg-value{font-size:40px!important;margin:3px 0 5px!important}
.hxe-document.hxe-company.bg-annual .bg-operation-main .bg-metric b{font-size:18px!important;margin-bottom:4px!important}
.hxe-document.hxe-company.bg-annual .bg-operation-main .bg-metric p{font-size:16px!important;line-height:1.35!important}
.hxe-document.hxe-company.bg-annual .bg-operation-main .bg-period{font-size:14px!important;margin-top:4px!important}
.hxe-document.hxe-company.bg-annual .bg-nbv{display:flex!important;justify-content:space-between!important;align-items:center!important;gap:14px!important;padding:12px 16px!important;background:#f2eadb!important;border:1px solid #d6c4a4!important;border-radius:8px!important;font-size:17px!important}
.hxe-document.hxe-company.bg-annual .bg-nbv .bg-value{font-size:35px!important;margin:0 0 4px!important}
.hxe-document.hxe-company.bg-annual .kt-equity-svg{height:270px!important}
.hxe-document.hxe-company.bg-annual .kt-aggregate{padding:0!important;margin:0!important;border:0!important;background:none!important}
.hxe-document.hxe-company.bg-annual .kt-aggregate>span{font-size:16px!important;line-height:1.35!important}
.hxe-document.hxe-company.bg-annual .kt-aggregate-value{display:block!important;font-size:42px!important;line-height:1.1!important;color:#967138!important}
.hxe-document.hxe-company.bg-annual .kt-stacked{display:flex!important;height:13px!important;margin:8px 0!important}
.hxe-document.hxe-company.bg-annual .kt-stacked i{height:13px!important;display:block!important}
.hxe-document.hxe-company.bg-annual .kt-aggregate-legend{display:flex!important;flex-wrap:wrap!important;gap:3px 8px!important;font-size:13px!important;line-height:1.35!important}
.hxe-document.hxe-company.bg-annual .kt-aggregate-note{font-size:13px!important;line-height:1.4!important;margin-top:6px!important}
.hxe-document.hxe-company.bg-annual .bg-alloc-row{grid-template-columns:152px minmax(0,1fr) 60px!important;font-size:15.5px!important;line-height:1.25!important}
.hxe-document.hxe-company.bg-annual .bg-annual-strategy p{font-size:16px!important;line-height:1.4!important}
.hxe-document.hxe-company.bg-annual .bg-annual-strategy .bg-card{padding:10px 12px!important}
.hxe-document.hxe-company.bg-annual.bg-ppt .bg-nbv{grid-column:2!important}
.hxe-document.hxe-company.bg-annual.bg-ppt .bg-annual-strategy{grid-column:1/-1!important}
.hxe-document.hxe-company.bg-annual.bg-ppt .kt-equity-svg{height:275px!important}
.hxe-document.hxe-company.bg-annual.bg-ppt .kt-aggregate>span{font-size:15px!important}
.hxe-document.hxe-company.bg-annual.bg-ppt .kt-aggregate-value{font-size:36px!important}
.hxe-document.hxe-company.bg-annual [data-brochure-page="1"] .bg-body{gap:12px!important}
.hxe-document.hxe-company.bg-annual .bg-profile-grid .bg-card{padding:9px 13px!important}
.hxe-document.hxe-company.bg-annual .bg-profile-grid .kt-aggregate>span{display:none!important}
.hxe-document.hxe-company.bg-annual .kt-compare-row,.hxe-document.hxe-company.bg-annual .kt-compare-row b{font-size:15.5px!important}
.hxe-document.hxe-company.bg-annual.bg-ppt [data-brochure-page="1"] .bg-profile-grid .kt-aggregate-note{font-size:13px!important;line-height:1.4!important}
.hxe-document.hxe-company.bg-annual.bg-ppt .bg-alloc-row{grid-template-columns:142px minmax(0,1fr) 55px!important;font-size:15px!important;line-height:1.25!important;margin:0!important}
.hxe-document.hxe-company.bg-annual.bg-ppt [data-brochure-page="2"] .bg-operation-main{grid-row:1/span 3!important}
.hxe-document.hxe-company.bg-annual.bg-ppt [data-brochure-page="2"] .bg-inline{grid-column:2!important;grid-row:3!important}
.hxe-document.hxe-company.bg-upgraded [data-brochure-page="1"] .kt-equity-svg{height:230px!important}
.hxe-document.hxe-company.bg-upgraded .bg-rating{font-size:18px!important;line-height:1.4!important;padding:0!important;background:transparent!important;border:0!important}
.hxe-document.hxe-company.bg-upgraded .bg-client-caption{font-size:17px!important;line-height:1.5!important;margin:0!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .bg-rating{grid-column:2!important;grid-row:3!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .bg-client-caption{grid-column:2!important;grid-row:2!important;font-size:17px!important}
.hxe-document.hxe-company.bg-upgraded .bg-profile-grid h3{font-size:17px!important;line-height:1.35!important;margin-bottom:5px!important}
.hxe-document.hxe-company.bg-upgraded:not(.bg-ppt) .kt-aggregate-note,.hxe-document.hxe-company.bg-upgraded:not(.bg-ppt) .kt-aggregate-legend{font-size:16px!important;line-height:1.4!important}
.hxe-document.hxe-company.bg-upgraded .bg-profile-grid p{font-size:16px!important;line-height:1.35!important}
.hxe-document.hxe-company.bg-upgraded .bg-capital-arrangement{background:#f2f6fa!important;border-left:3px solid #ad8b50!important;padding:9px 12px!important;font-size:16px!important;line-height:1.35!important}
.hxe-document.hxe-company.bg-upgraded .bg-capital-arrangement p{font-size:16px!important;line-height:1.35!important;margin-top:3px!important}
.hxe-document.hxe-company.bg-upgraded .bg-owner-footer{display:flex!important;flex-direction:column!important;gap:8px!important}
.hxe-document.hxe-company.bg-upgraded .kt-rate-groups{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:16px!important}
.hxe-document.hxe-company.bg-upgraded .kt-rate-year{padding:13px!important;background:#f6f8fb!important;border:1px solid #ccd9e8!important;border-radius:8px!important;min-width:0!important}
.hxe-document.hxe-company.bg-upgraded .kt-rate-year h3{font-size:22px!important;margin:0 0 4px!important;color:#173f6d!important}
.hxe-document.hxe-company.bg-upgraded .kt-rate-kind{font-size:14px!important;line-height:1.4!important;margin:0 0 10px!important}
.hxe-document.hxe-company.bg-upgraded .kt-rate-product{margin:11px 0!important}
.hxe-document.hxe-company.bg-upgraded .kt-rate-label{display:flex!important;justify-content:space-between!important;gap:8px!important;align-items:start!important;font-size:16px!important;line-height:1.4!important}
.hxe-document.hxe-company.bg-upgraded .kt-rate-label strong{font-size:24px!important;line-height:1.3!important;color:#173f6d!important;white-space:nowrap!important}
.hxe-document.hxe-company.bg-upgraded .kt-rate-track,.hxe-document.hxe-company.bg-upgraded .kt-rate-track i{height:9px!important;display:block!important}
.hxe-document.hxe-company.bg-upgraded .kt-rate-track{position:relative!important;background:#e1e8f2!important;margin:5px 0!important}
.hxe-document.hxe-company.bg-upgraded .kt-rate-track i{background:#2d5897!important}
.hxe-document.hxe-company.bg-upgraded .kt-rate-source{display:none!important}
.hxe-document.hxe-company.bg-upgraded .kt-rate-scale{font-size:12px!important;line-height:1.3!important;color:#60738e!important}
.hxe-document.hxe-company.bg-upgraded .kt-rate-additional{font-size:14px!important;line-height:1.4!important;padding:8px 0 0!important}
.hxe-document.hxe-company.bg-upgraded .bg-rate-explanation{padding:12px 14px!important;background:#f1eadc!important;border-left:4px solid #ad8b50!important}
.hxe-document.hxe-company.bg-upgraded .bg-rate-explanation p{font-size:16px!important;line-height:1.45!important;margin:0 0 6px!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt [data-brochure-page="1"] .bg-profile-grid p{font-size:16px!important;line-height:1.35!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .bg-owner-footer{grid-column:1/-1!important;display:grid!important;grid-template-columns:2fr 1fr!important;gap:12px!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .bg-owner-footer .bg-inline{grid-column:auto!important;font-size:15px!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .bg-capital-arrangement p{font-size:15px!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt [data-brochure-page="4"] .bg-rates-upgrade{grid-column:1/-1!important;grid-row:3!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt [data-brochure-page="4"] .bg-rate-explanation{grid-column:2!important;grid-row:2!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt [data-brochure-page="4"] .bg-rate-explanation p{font-size:16px!important;line-height:1.35!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .kt-rate-product{margin:5px 0!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .kt-rate-label{font-size:16px!important;line-height:1.3!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .kt-rate-label strong{font-size:21px!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .kt-rate-year{padding:10px 13px!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .kt-rate-kind{margin-bottom:4px!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .kt-rate-year h3{font-size:20px!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .kt-rate-scale{display:none!important}
.hxe-document.hxe-company.bg-upgraded .kt-rate-product{padding:0!important;border:0!important;margin:8px 0!important}
.hxe-document.hxe-company.bg-upgraded .kt-rate-year{margin:0!important}
.hxe-document.hxe-company.bg-upgraded [data-brochure-page="1"] .bg-body{gap:8px!important}
.hxe-document.hxe-company.bg-upgraded .bg-owner-footer .bg-inline{padding:8px 12px!important}
.hxe-document.hxe-company.bg-upgraded .bg-capital-arrangement{padding:7px 12px!important}
.hxe-document.hxe-company.bg-upgraded .bg-rate-explanation p{font-size:16px!important;line-height:1.4!important}
.hxe-document.hxe-company.bg-upgraded [data-brochure-page="1"]{padding-top:24px!important;padding-bottom:24px!important}
.hxe-document.hxe-company.bg-upgraded .bg-profile-grid{gap:8px!important}
.hxe-document.hxe-company.bg-upgraded .bg-profile-grid p{font-size:15.5px!important;line-height:1.35!important}
.hxe-document.hxe-company.bg-upgraded .bg-capital-arrangement strong,.hxe-document.hxe-company.bg-upgraded .bg-capital-arrangement p{display:inline!important;font-size:15.5px!important;line-height:1.35!important}
.hxe-document.hxe-company.bg-upgraded .bg-equity-wrap h2{font-size:20px!important;margin-bottom:6px!important}
.hxe-document.hxe-company.bg-upgraded .bg-equity-wrap>.bg-period{font-size:14px!important}
.hxe-document.hxe-company.bg-upgraded [data-brochure-page="1"] .bg-body{gap:5px!important}
.hxe-document.hxe-company.bg-upgraded [data-brochure-page="1"] .bg-shell{gap:16px!important}
.hxe-document.hxe-company.bg-upgraded .bg-profile-grid .bg-card{padding:7px 13px!important}
.hxe-document.hxe-company.bg-upgraded .bg-owner-footer .bg-inline{font-size:15.5px!important;line-height:1.35!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt [data-brochure-page="1"] .bg-profile-grid p{font-size:15.5px!important;line-height:1.3!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .kt-rate-product{margin:3px 0!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .kt-rate-label{font-size:16px!important;line-height:1.2!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .kt-rate-label strong{font-size:20px!important;line-height:1.2!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .kt-rate-track,.hxe-document.hxe-company.bg-upgraded.bg-ppt .kt-rate-track i{height:7px!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .kt-rate-track{margin:3px 0!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .kt-rate-kind{display:none!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt .kt-rate-year{padding:8px 13px!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt [data-brochure-page="4"] .bg-comparison .bg-card{min-height:0!important;padding:10px!important}
.hxe-document.hxe-company.bg-upgraded.bg-ppt [data-brochure-page="4"] .bg-comparison p{font-size:17px!important;line-height:1.35!important}
.hxe-document.hxe-company.bg-upgraded:not(.bg-ppt) .kt-rate-additional,.hxe-document.hxe-company.bg-upgraded:not(.bg-ppt) .kt-rate-kind{font-size:16px!important}
.hxe-document.hxe-company.bg-upgraded:not(.bg-ppt) .bg-equity-wrap>.bg-period{font-size:15.5px!important}
`;
function ring(d){let offset=0;const colors=['#173f6d','#ad8b50','#4e7094','#d4bd91','#879db2','#b29a70','#b6c3d0','#cfbea2','#e0d6c3','#6c8197','#c8ad79','#9ba8b5'];const point=(r,p)=>{const a=(p/100*360-90)*Math.PI/180;return `${110+r*Math.cos(a)} ${110+r*Math.sin(a)}`;};return `<svg class="bg-ring" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="投资资产配置占比">${d.allocation.items.map(([label,value],i)=>{const start=offset;offset+=value;const large=value>50?1:0;return `<path data-allocation-pct="${value}" fill="${colors[i%colors.length]}" d="M${point(92,start)} A92 92 0 ${large} 1 ${point(92,offset)} L${point(64,offset)} A64 64 0 ${large} 0 ${point(64,start)} Z"><title>${esc(label)} ${value.toFixed(1)}%</title></path>`;}).join('')}<g font-family="HubExportSans,Microsoft YaHei,sans-serif" text-anchor="middle" fill="#173f6d"><text x="110" y="100" font-size="18">投资资产</text><text x="110" y="132" font-size="25" font-weight="700">${esc(d.metrics.find(m=>m.id==='invested').value)}</text><text x="110" y="153" font-size="16">万亿元</text></g></svg>`;}
function equityGraphic(o){return KnowledgeTopics.ownershipGraphic(o);}
function textSegments(root){const result=[];const w=root.ownerDocument.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.parentElement.closest('svg')||!n.parentElement.getClientRects().length)continue;const t=n.textContent.replace(/\s+/g,'');if(t)result.push(t);}const counts={};for(const t of result)counts[t]=(counts[t]||0)+1;return Object.entries(counts).map(([text,count])=>({text,count}));}
function cleanClientImage(root,d){
 root.classList.add('bg-clean-image');
 const style=root.ownerDocument.createElement('style');style.textContent=`
 .hxe-document.hxe-company.bg-document.bg-clean-image .bg-page{border:0!important;background:#fff!important;box-shadow:none!important}
 .hxe-document.hxe-company.bg-document.bg-clean-image .bg-header{border-bottom:1px solid #dce5ed!important}
 .hxe-document.hxe-company.bg-document.bg-clean-image :is(.bg-card,.bg-panel,.bg-equity-wrap,.bg-history,.bg-time,.bg-inline,.kt-aggregate){border-radius:0!important;box-shadow:none!important;background:#fff!important;border-color:#dce5ed!important}
 .hxe-document.hxe-company.bg-document.bg-clean-image :is(h2,.bg-inline,.bg-time){border-left:0!important;padding-left:0!important}
 .hxe-document.hxe-company.bg-document.bg-clean-image :is(h3,.bg-value,.bg-time b,.kt-aggregate-value){color:#173f6d!important}
 .hxe-document.hxe-company.bg-document.bg-clean-image .bg-metric{border-top:1px solid #dce5ed!important}
 .hxe-document.hxe-company.bg-document.bg-clean-image :is(.bg-nbv,.bg-step,.kt-rate-year,.bg-capital-arrangement){background:#fff!important;border:1px solid #dce5ed!important;border-radius:0!important;box-shadow:none!important;color:#173f6d!important}
 .hxe-document.hxe-company.bg-document.bg-clean-image .bg-step b{color:#173f6d!important}
 `;root.ownerDocument.head.append(style);
 const own=d.ownership.asOf==='2026-09-30'?'2026年三季报':'2026年中报';
 const titles=['中央汇金与中国宝武（'+own+'）',d.annualEdition?'经营实力（2025年度）':'经营实力（2026年上半年）',d.annualEdition?'投资布局（2025年度及年末）':'投资布局（2026年上半年）','分红机制与历史表现'];
 root.querySelectorAll('.bg-page').forEach((p,i)=>{p.querySelector('h1').textContent=titles[i];});
 root.querySelectorAll('.bg-eyebrow,.bg-period,.kt-source,.kt-kicker,figcaption,.hxe-page-footer,.kt-aggregate-note').forEach(n=>n.remove());
 root.querySelectorAll('.bg-header h1,.bg-body h2,.bg-body h3,.bg-step b').forEach(n=>{n.textContent=n.textContent.replace(/^[\s\u{1F300}-\u{1FAFF}\u2600-\u27BF]+/u,'').replace(/^\d+\s*[·.、]\s*/,'');});
 const walker=root.ownerDocument.createTreeWalker(root,4);let node;while(node=walker.nextNode())node.textContent=node.textContent.replace(/截至(?=\d{4}年)/g,'').replace(/原资料列示/g,'');
}
function build(stage,mode){
 const {doc,root,clone,companyData:d}=stage;if(!d)throw Error('正式公司数据未加载');const wide=mode==='pptx';root.classList.add('hxe-company','bg-document');if(wide)root.classList.add('bg-ppt');if(d.annualEdition)root.classList.add('bg-annual');if(d.companyUpgrade)root.classList.add('bg-upgraded');
 const node=html=>{const t=doc.createElement('template');t.innerHTML=html;return t.content.firstElementChild;};const clean=n=>{const c=n.cloneNode(true);c.querySelectorAll('.kt-source,.kt-note,figcaption').forEach(x=>x.remove());c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));return c;};
 const metric=(id,meaning=true)=>{const m=d.metrics.find(m=>m.id===id);if(!m||m.status!=='confirmed')throw Error('指标未确认：'+id);return `<article class="bg-card bg-metric" data-metric="${id}"><span class="bg-value">${esc(m.value)}<small>${esc(m.unit)}</small></span><b>${esc(m.name)}</b>${meaning?`<p>${esc(m.meaning)}</p>`:''}<span class="bg-period">${esc(m.period)}</span>${d.annualEdition&&meaning?KnowledgeTopics.comparison(m):''}</article>`;};
 const panel=(title,body,cls='')=>`<div class="bg-panel ${cls}"><h2>${title}</h2>${body}</div>`;const page=(title,kicker,content,index)=>node(`<section class="hxe-page bg-page" data-brochure-page="${index}"><div class="bg-shell"><header class="bg-header"><div class="bg-eyebrow">新华保险 · ${kicker}</div><h1>${title}</h1></header><div class="bg-body">${content}</div></div></section>`);
 const o=d.ownership,profile=(title,body)=>`<div class="bg-card"><h3>${title}</h3><p>${body}</p></div>`;
 const equity=node(`<figure class="kt-equity-figure">${equityGraphic(o)}</figure>`);
 const summary=`<div class="bg-summary"><p>${esc(clone.querySelector('[data-module="identity"] .kt-intro').textContent)}</p><div class="bg-timeline">${[...clone.querySelectorAll('.kt-timeline .kt-event')].map(n=>`<div class="bg-time"><b>${esc(n.querySelector('strong').textContent)}</b>${esc(n.querySelector('span').textContent)}</div>`).join('')}</div></div>`;
 const p1=page('主要股东：中央汇金与中国宝武','国有控股上市寿险公司',summary+`<div class="bg-equity-wrap"><h2>中央汇金与中国宝武，两大主要国资股东</h2>${equity.outerHTML}<span class="bg-period">${esc(o.period)}；直接持股与间接持股分别列示。</span></div><div class="bg-grid bg-profile-grid">`+profile('中央汇金 · 第一大股东',esc(d.clientCopy?.huijin||o.huijin.description))+profile('中国宝武 · 重要国资股东','大型中央企业集团，直接持股'+esc(o.baowu.directPct)+'%。')+profile('补充：中投公司',esc(d.clientCopy?.cic||o.cic.description))+(d.annualEdition?`<div class="bg-card"><h3>两大国资股东体系合计持股</h3>${KnowledgeTopics.ownershipTotal(o)}</div>`:profile('宝武合计权益',`${esc(o.baowu.directPct)}% 直接持股 + ${esc(o.baowu.subsidiaryPct)}% 通过全资子公司华宝投资间接持股 = <b>${esc(o.baowu.combinedPct)}% 合计权益</b>。`))+`</div>${d.companyUpgrade?`<div class="bg-owner-footer"><div class="bg-capital-arrangement"><strong>补充股权背景：</strong><p>中投公司100%持有中央汇金；中国宝武与中央汇金为独立国资股东体系。</p></div></div>`:`<div class="bg-inline">${esc(o.risk)}</div>`}`,1);
 const p2=d.annualEdition?page('经营实力 · 全年成绩单','2025年度 / 2025年12月31日',`<div class="bg-grid bg-operation-main">${['assets','premium','profit','embedded'].map(id=>metric(id)).join('')}</div>`+panel('资本覆盖：不是收益指标',`<div class="bg-grid">${['solvency','coreSolvency'].map(id=>metric(id,false)).join('')}</div>`,'bg-capital')+`<div class="bg-nbv" data-metric="nbv"><div><span class="bg-value">${esc(d.metrics.find(m=>m.id==='nbv').value)}<small>亿元</small></span><b>一年新业务价值</b></div><div>2025年度<br><strong>同比增长 +${esc(d.metrics.find(m=>m.id==='nbv').comparison.growthPct)}%</strong></div></div><div class="bg-rating"><strong>2025年财务实力评级 · 惠誉A、穆迪A2</strong><br>体现专业评级机构对公司财务实力的评价。<br><span class="bg-period">来源：新华保险2025年年度报告，第20页。</span></div>`,2):page('经营实力 · 规模与价值','2026年上半年 / 2026年6月30日',`<div class="bg-grid bg-operation-main">${['assets','premium','profit','embedded'].map(id=>metric(id)).join('')}</div>`+panel('资本覆盖：不是收益指标',`<div class="bg-grid">${['solvency','coreSolvency'].map(id=>metric(id,false)).join('')}</div>`,'bg-capital')+`<div class="bg-history"><h2>历史口径保留 · 2025年度 / 年末</h2><div class="bg-history-grid">${d.history.items.map(([name,value])=>`<div class="bg-history-row"><span>${esc(name)}</span><b>${esc(value)}</b></div>`).join('')}</div></div><div class="bg-inline"><strong>看懂四个角度：</strong>总资产看规模，保费看业务，净利润看当期经营成果，内含价值看长期业务价值。偿付能力反映资本覆盖，不是客户收益。报告披露的2026年一季度风险综合评级为BBB类，不能与机构信用评级混用。</div>`,2);
 const allocation=panel('资金投向 · 分散配置',`<div class="bg-allocation-body">${ring(d)}<div>${d.allocation.items.map(([name,value],i)=>`<div class="bg-alloc-row"><span>${esc(name)}</span><span class="bg-track"><span class="bg-fill" style="width:${value}%;${i%2?'background:#ad8b50!important':''}"></span></span><b>${value.toFixed(1)}%</b></div>`).join('')}</div></div><span class="bg-period">${esc(d.allocation.period)}，按投资对象分类。</span>`,'bg-allocation');
 const oldCases=clone.querySelector('.hxe-case-grid')||[...clone.querySelectorAll('[data-module="investment"] .kt-contract')].at(-1);const cases=`<div class="bg-cases"><h2>代表项目 · 长期投资方式</h2><div class="bg-grid">${[...oldCases.children].map(c=>profile(esc(c.querySelector('strong').textContent),esc(c.querySelector('p').textContent))).join('')}</div></div>`;
 const p3=page('投资布局 · 长期配置','公司投资指标不等于保单收益',`<div class="bg-grid bg-three bg-investment-top">${['invested','totalReturn','comprehensiveReturn'].map(id=>metric(id,false)).join('')}</div>`+allocation+cases+ (d.annualEdition?`<div class="bg-grid bg-annual-strategy">${d.investmentStrategy.items.map(([name,text])=>profile(esc(name),esc(text))).join('')}</div>`:`<div class="bg-history bg-longterm"><h2>${esc(d.longTerm.period)}</h2><div class="bg-history-grid">${d.longTerm.items.map(([name,value])=>`<div class="bg-history-row"><span>${esc(name)}</span><b>${esc(value)}</b></div>`).join('')}</div><span class="bg-period">历史组合口径不同，不代表保单收益或未来保证。</span></div>`),3);
 const rates=d.companyUpgrade?`<div class="bg-rates bg-rates-upgrade"><h2>2024—2025年 · 历史现金红利实现率</h2>${KnowledgeTopics.companyRateGroups(d)}${KnowledgeTopics.companyRateAdditional(d)}</div>`:`<div class="bg-rates"><h2>2025年度 · 部分产品现金红利实现率</h2><table><thead><tr><th>产品</th><th>分红年度</th><th>红利实现率</th></tr></thead><tbody>${d.rates.filter(r=>r.status==='confirmed').map(r=>`<tr><td>${esc(r.product)}</td><td>${r.year}</td><td>${r.rate}%</td></tr>`).join('')}</tbody></table></div>`;
 const flow=`<div class="bg-flow">${[...clone.querySelectorAll('[data-module="logic"] .kt-node')].map((n,i)=>`<div class="bg-step"><b>${i+1} · ${esc(n.querySelector('b').textContent)}</b>${esc(n.querySelector('span').textContent)}</div>`).join('')}</div>`;
 const concepts=`<div class="bg-grid bg-comparison">${[...clone.querySelectorAll('[data-module="logic"] .kt-contract>div')].map(n=>profile(esc(n.querySelector('strong').textContent),esc(n.querySelector('p').textContent))).join('')}</div>`;
 const p4=d.companyUpgrade?page('分红机制 · 历史派发','按产品、年度与红利类型分别理解',flow+concepts+rates+`<p class="bg-client-caption">${esc(d.clientCopy.definition)}<br>${esc(d.clientCopy.risk)}<br><span class="bg-period">来源：新华保险官网，2024、2025年现金红利实现率披露。</span></p>`,4):page('分红机制 · 看懂实际派发','保证利益与非保证红利分开理解',flow+concepts+rates+`<div class="bg-example"><p><strong>红利实现率</strong><br>实际公布红利 ÷ 演示红利<br>例如演示100元、实际公布118元</p><b>118%</b></div><div class="bg-inline"><strong>实现率不是本金收益率。</strong>以上为5项2025年度现金红利数据，不是全部产品清单。不同产品、年份与红利类型不能混用；118%不代表新华全部产品的红利实现率。投资能力是影响分红的基础之一，但不等于未来分红保证；保险不是银行存款。</div>`,4);
 const pages=[p1,p2,p3,p4];clone.remove();root.append(...pages);
 const metrics=d.metrics.filter(m=>m.status==='confirmed');for(const m of metrics){if(!root.querySelector(`[data-metric="${m.id}"]`)?.textContent.includes(m.value))throw Error('正式指标遗漏：'+m.id);}
 const requireText=(n,t,label)=>{if(!n.textContent.replace(/\s+/g,'').includes(String(t).replace(/\s+/g,'')))throw Error('正式内容核对失败：'+label);};
 for(const n of clone.querySelectorAll('.kt-timeline .kt-event'))requireText(p1,n.textContent,'公司时间线');
 for(const v of [o.huijin.directPct,o.huijin.assetPct,o.baowu.directPct,o.baowu.subsidiaryPct,o.baowu.combinedPct])requireText(p1,v+'%','股东比例');
 if(!d.annualEdition)for(const [name,value] of d.history.items){requireText(p2,name,'历史指标');requireText(p2,value,'历史数据');}
 if(!d.annualEdition)for(const [name,value] of d.longTerm.items){requireText(p3,name,'历史投资指标');requireText(p3,value,'历史投资数据');}
 for(const c of oldCases.children)requireText(p3,c.textContent,'投资项目正文');
 for(const [name,value] of d.allocation.items){requireText(p3,name,'资产分类');requireText(p3,value.toFixed(1)+'%','资产占比');}
 if(Math.abs(d.allocation.items.reduce((s,x)=>s+x[1],0)-100)>.01)throw Error('资产占比口径不完整');
 for(const n of clone.querySelectorAll('[data-module="logic"] .kt-node,[data-module="logic"] .kt-contract>div'))requireText(p4,n.textContent,'分红机制正文');
 for(const r of (d.companyRates?.rows||d.rates).filter(r=>r.status==='confirmed')){requireText(p4,r.product,'已核验产品');requireText(p4,r.rate+'%','红利实现率');}
 if(mode==='png'){cleanClientImage(root,d);window.HubContentExport.lastCleanImageText=root.textContent;}
 const expectedTextSegments=textSegments(root);const modules=stage.companyBaseline.modules.map(m=>({id:m.id,title:m.title,passed:true,disposition:m.id==='company-7'?'历史数据保留，原始来源索引按要求不附在图册内':'内容核对通过',pages:m.id==='company-0'?[1,2]:m.id==='identity'||m.id==='ownership'||m.id==='company-0'?[1]:m.id==='operation'||m.id==='company-7'?[2]:m.id==='investment'?[3]:[4]}));
 window.HubContentExport.lastBrochureLayout=pages.map(p=>({page:p.dataset.brochurePage,height:p.getBoundingClientRect().height,scrollHeight:p.scrollHeight,parts:[...p.querySelector('.bg-body').children].map(n=>({class:n.className,height:n.getBoundingClientRect().height,font:doc.defaultView.getComputedStyle(n).fontSize}))}));
 const details=[];for(const p of pages){const box=p.getBoundingClientRect(),content=p.querySelector('.bg-body').getBoundingClientRect();if(p.scrollHeight>box.height+1)throw Error('蓝金介绍页'+p.dataset.brochurePage+'内容超出A4版心（'+p.scrollHeight+'/'+box.height+'），已停止，未缩小字号');for(const n of p.querySelectorAll('*')){if(n.closest('svg'))continue;const r=n.getBoundingClientRect();if(r.width&&r.height&&(r.left<box.left+5||r.right>box.right-5||r.bottom>box.bottom-7))throw Error('蓝金介绍页元素越界：'+n.className+'，页'+p.dataset.brochurePage+'，位置'+JSON.stringify({left:r.left-box.left,right:r.right-box.left,bottom:r.bottom-box.top,width:box.width,height:box.height}));}details.push({footer:'',appendix:false,height:box.height,contentHeight:content.height,contentBottom:Math.max(...[...p.querySelectorAll('.bg-body>*')].map(n=>n.getBoundingClientRect().bottom))-box.top});}
 const audit={company:true,companyUpgrade:!!d.companyUpgrade,rateRows:d.companyRates?.rows,edition:d.edition||'2026-h1',brochure:true,layout:'blue-gold-four-page',mode,passed:true,pageCount:4,modules,metricIds:metrics.map(m=>m.id),sourceDataVersion:d.updatedAt,sourceReferences:d.sources,omitted:['逐模块原始文件编号与长来源备注','重复术语说明','自动导出元数据'],expectedTextSegments,footers:0,pages:details,headings:[...root.querySelectorAll('h1,h2')].map(n=>n.textContent),graphs:{svgs:root.querySelectorAll('svg').length,tables:root.querySelectorAll('table').length,bars:d.allocation.items.map(([label,value])=>({label,value})),timelines:1,chains:1}};
 audit.graphs.ringSlices=[...root.querySelectorAll('.bg-ring path[data-allocation-pct]')].map(n=>({value:Number(n.dataset.allocationPct),color:n.getAttribute('fill')}));
 if(audit.graphs.ringSlices.length!==d.allocation.items.length||audit.graphs.ringSlices.some((s,i)=>s.value!==d.allocation.items[i][1]||!/^#[0-9a-f]{6}$/i.test(s.color)))throw Error('资产配置环图与正式数据不一致');
 window.HubContentExport.lastCompanyAudit=audit;if(mode.includes('pdf'))window.HubContentExport.lastPDFLayout=audit;return pages;
}
window.HubCompanyBrochure={css,build};
})();
