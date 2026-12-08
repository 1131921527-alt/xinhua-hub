// 复核 2026-11-12 问题单里的 6 项是否仍然存在（真浏览器，非 HTTP 200）
// 用法：node tests/verify-qa-20261112.js
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const ROOT = path.resolve(__dirname, '..');
const CH = process.env.PW_CHANNEL || 'chrome';

(async () => {
  const browser = await chromium.launch({ channel: CH });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const out = [];

  async function open(file) {
    // 必须走 HTTP：file:// 下 fetch(products.json) 会被跨域策略拦截，
    // 导致「Failed to fetch」的假故障（2026-12-08 实测踩过）。
    const base = process.env.HUB_BASE || 'http://127.0.0.1:8899/';
    const url = base + file;
    const errs = [];
    page.removeAllListeners('console');
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('pageerror', e => errs.push('pageerror: ' + e.message));
    await page.goto(url, { waitUntil: 'load', timeout: 30000 });
    return errs;
  }

  // ---- QA-001 + 002 宏安安悦 ----
  {
    const errs = await open('calculator-hongan-anyue.html');
    await page.waitForTimeout(1200);
    await page.click('#generate').catch(() => {});
    await page.waitForTimeout(2500);

    const hasA4 = await page.evaluate(() =>
      [...document.querySelectorAll('button,a')].some(b => /A4\s*PDF/i.test(b.textContent || '')));
    const bodyText = await page.textContent('body');
    const hasRisk = /红利不保证|不保证，可能为零/.test(bodyText);
    const errText = (await page.textContent('#error').catch(() => '')) || '';
    const status = (await page.textContent('#status').catch(() => '')) || '';

    // 点下载，看是否真的出文件
    let downloaded = false;
    try {
      const [dl] = await Promise.all([
        page.waitForEvent('download', { timeout: 25000 }),
        page.click('#download'),
      ]);
      downloaded = !!(dl && dl.suggestedFilename());
    } catch (e) { downloaded = false; }
    await page.waitForTimeout(800);
    const links = await page.evaluate(() =>
      [...document.querySelectorAll('#files a')].map(a => a.textContent.trim()).slice(0, 5));

    out.push({ id: 'QA-001', 标题: 'A4 PDF 导出必定失败',
      现状: hasA4 ? '仍有 A4 PDF 按钮（需复测）' : '页面已无 A4 PDF 按钮，该导出形式不存在',
      console错误: errs.length, 页面报错: errText.slice(0, 80) });
    out.push({ id: 'QA-002', 标题: '客户版无风险提示',
      现状: hasRisk ? '页面正文已含「红利不保证」提示' : '仍未见风险提示',
      下载成功: downloaded, 产物: links });
  }

  // ---- QA-003 默认列数 ----
  {
    await open('calculator-hongan-anyue.html');
    await page.waitForTimeout(1200);
    await page.click('#generate').catch(() => {});
    await page.waitForTimeout(2500);
    const cols = await page.evaluate(() => {
      const th = document.querySelectorAll('#head th');
      return [...th].map(t => (t.textContent || '').trim());
    });
    const spec = (await page.textContent('.mc-spec').catch(() => '')) || '';
    out.push({ id: 'QA-003', 标题: '默认列数与任务书不符',
      实际列数: cols.length, 列名: cols, 页面说明: spec.match(/默认展示\s*\d+\s*列/)?.[0] || '(未写明)' });
  }

  // ---- QA-005 公司介绍页文案 ----
  {
    const exists = fs.existsSync(path.join(ROOT, 'company-intro.html'));
    if (exists) {
      await open('company-intro.html');
      const t = await page.textContent('body');
      out.push({ id: 'QA-005', 标题: '公司介绍页写「2026年最新版·中投直管」',
        命中2026最新版: /2026\s*年?\s*最新版/.test(t),
        命中中投直管: /中投直管/.test(t) });
    } else {
      out.push({ id: 'QA-005', 标题: '公司介绍页', 现状: 'company-intro.html 不存在' });
    }
  }

  await browser.close();
  console.log(JSON.stringify(out, null, 1));
})().catch(e => { console.error('FAILED:', e.message); process.exit(1); });
