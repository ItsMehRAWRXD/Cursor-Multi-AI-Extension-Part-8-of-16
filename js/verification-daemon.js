/* verification-daemon.js  (long-lived) */
(function () {
  let intervalId;

  function start() {
    intervalId = setInterval(() => {
      console.log('[daemon] verifying…');
      // placeholder for actual verification logic
    }, 30000);
    console.log('[daemon] started');
  }

  async function stop() {
    clearInterval(intervalId);
    intervalId = null;
    console.log('[daemon] stopped');
  }

  /* register graceful hook */
  if (window.registerShutdown) {
    window.registerShutdown('verification-daemon', async () => stop());
  }

  window.VERIFICATION_DAEMON = { start, stop };

  // auto-start if autostart manager is present and wants eager modules
  if(window.AutostartManager){
    AutostartManager.register('VERIFICATION_DAEMON', ()=>window.VERIFICATION_DAEMON, { eager: true });
  } else {
    start();
  }
})();


