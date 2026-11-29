/* Native same-origin download remains usable without JavaScript. */
(() => {
  const links = document.querySelectorAll('.report-library .report-download');
  const help = document.getElementById('reportSaveHelp');
  if (!links.length || !help) return;
  if (/MicroMessenger/i.test(navigator.userAgent)) {
    help.textContent = '微信内如无法下载，请点右上角“…”选择在浏览器打开，再下载；也可点“在线预览”查看完整PDF。';
    links.forEach(link => link.addEventListener('click', () => {
      help.setAttribute('role', 'status');
      help.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }));
  }
})();
