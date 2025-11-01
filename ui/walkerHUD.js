/* walkerHUD.js  ––  live overlay for walker + SmartSync stats */
(function () {
  try {
    if (window.__PRELOAD__?.walkerHUD === false) return;   // user disabled
  } catch (e) { /* ignore */ }

  const root = document.createElement('div');
  root.id = 'walker-hud';
  root.innerHTML = `
    <style>
      #walker-hud{position:fixed;bottom:10px;right:10px;width:220px;background:#000c;color:#0f0;font:11px/1.2 monospace;padding:6px;border-radius:4px;z-index:9999}
      #walker-hud .stat{display:flex;justify-content:space-between;margin:2px 0}
      #walker-hud button{margin-top:6px;width:100%;font:inherit}
    </style>
    <div class="stat"><span>Files</span><span id="hud-files">0</span></div>
    <div class="stat"><span>Skipped</span><span id="hud-skipped">0</span></div>
    <div class="stat"><span>Sync Q</span><span id="hud-queue">0</span></div>
    <button id="hud-toggle">Toggle HUD</button>
  `;
  document.addEventListener('DOMContentLoaded', () => document.body.appendChild(root));

  function ensure() { if (!document.body.contains(root)) document.body.appendChild(root); }

  const filesEl  = root.querySelector('#hud-files');
  const skipEl   = root.querySelector('#hud-skipped');
  const queueEl  = root.querySelector('#hud-queue');
  const toggleBtn = root.querySelector('#hud-toggle');

  let visible = true;
  toggleBtn.onclick = () => {
    visible = !visible;
    root.style.display = visible ? 'block' : 'none';
  };

  window.walkerHUD = {
    incFiles()  { ensure(); filesEl.textContent = String(Number(filesEl.textContent) + 1); },
    incSkipped(){ ensure(); skipEl.textContent  = String(Number(skipEl.textContent) + 1); },
    setQueue(n) { ensure(); queueEl.textContent = String(n); },
    clear()     { filesEl.textContent = skipEl.textContent = queueEl.textContent = '0'; }
  };

})();


