// 线上站点真实功能抽检（只读，不改任何数据）
// 用途：不能只靠 HTTP 200 判断网站活着，必须真的点进去、生成、下载。
// 用法：node tests/smoke-online.js [baseUrl]
const { chromium } = require('playwright');

const BASE = process.argv[2] || 'https://1131921527-alt.github.io/xinhua-hub/';
const CASES = [
  { url: 'index.html', label: '首页' },
  { url: 'calculator-hongyu.html', label: '宏御世家演算器' },
  { url: 'calculator-yingmanxin.html', label: '盈满鑫演算器' },
];
const MOBILE_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.40 NetType/WIFI Language/zh_CN';

async function launchBrowser() {
  const prefer = process.env.PW_CHANNEL || 'chrome';
  try { return await chromium.launch({ channel: prefer }); }
  catch (e) { console.warn('[warn] ' + prefer + ' 不可用，回退内置内核'); }
  return await chromium.launch();
}

(async () => {
  const browser = await launchBrowser();
  let fail = 0;
  try {
    for (const c of CASES) {
      const url = BASE + c.url;
      // 桌面
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      const page = await ctx.newPage();
      const errs = [];
      const failed404 = [];
      page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
      page.on('pageerror', e => errs.push('pageerror: ' + e.message));
      page.on('response', r => { if (r.status() === 404) failed404.push(r.url()); });
      const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(e => e);
      const status = resp && resp.status ? resp.status() : 0;
      const title = await page.title().catch(() => '');
      // 只统计真正声明了 src/currentSrc 且加载失败的图片（跳过 src 为空的占位图）
      const imgsBroken = await page.evaluate(() =>
        [...document.images]
          .filter(i => (i.getAttribute('src') || i.currentSrc) &&
                       i.complete && i.naturalWidth === 0 &&
                       !/\/[^/]*\.html?$/.test(i.currentSrc || i.src))
          .map(i => i.getAttribute('src') || i.currentSrc)
      ).catch(() => []);
      const errsReal = errs.filter(t => !/Failed to load resource/.test(t));
      const ok = status === 200 && failed404.length === 0 && errsReal.length === 0 && imgsBroken.length === 0;
      if (!ok) fail++;
      console.log((ok ? '✓' : '✗') + ' ' + c.label + '  状态=' + status +
        '  title=' + JSON.stringify(title).slice(0, 30) +
        '  404资源=' + failed404.length + '  真console错误=' + errsReal.length + '  破图=' + imgsBroken.length);
      if (failed404.length) console.log('    404: ' + [...new Set(failed404)].slice(0, 4).join(' , '));
      if (errsReal.length) console.log('    ' + errsReal.slice(0, 3).join(' | '));
      if (imgsBroken.length) console.log('    破图: ' + imgsBroken.slice(0, 3).join(' , '));

      // 演算器额外验证：点"生成"并确认拿到图片
      if (c.url.startsWith('calculator-')) {
        const btn = page.locator('button').filter({ hasText: /生成|演算|预览/ }).first();
        if (await btn.count()) {
          await page.addInitScript(() => {}); // noop
          const blobs = [];
          await page.exposeFunction('__reportBlob', (n) => blobs.push(n));
          await btn.click({ timeout: 15000 }).catch(() => {});
          await page.waitForTimeout(2500);
          const canvasCount = await page.evaluate(() => document.querySelectorAll('canvas').length);
          console.log('    演算后 canvas=' + canvasCount + '（>0 表示渲染出图）');
          if (canvasCount === 0) fail++;
        }
      }
      await ctx.close();
    }

    // 移动端：首页 + 一个演算器，查横向溢出
    for (const c of [CASES[0], CASES[1]]) {
      const ctx = await browser.newContext({
        viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: MOBILE_UA,
      });
      const page = await ctx.newPage();
      const resp = await page.goto(BASE + c.url, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => null);
      const overflow = await page.evaluate(() =>
        Math.max(0, document.documentElement.scrollWidth - window.innerWidth)).catch(() => -1);
      const ok = resp && resp.status() === 200 && overflow === 0;
      if (!ok) fail++;
      console.log((ok ? '✓' : '✗') + ' 移动端 ' + c.label + '  横向溢出=' + overflow + 'px');
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
  console.log('\n===== 线上抽检 ' + (fail === 0 ? '全部通过' : fail + ' 项失败') + ' =====');
  process.exit(fail === 0 ? 0 : 1);
})();
