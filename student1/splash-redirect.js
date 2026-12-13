(function splashOnReload() {
  var timing = window.performance;
  var entries = timing && typeof timing.getEntriesByType === "function"
    ? timing.getEntriesByType("navigation")
    : [];
  var isReload = entries.length
    ? entries[0].type === "reload"
    : !!(timing && timing.navigation && timing.navigation.type === 1);

  if (!isReload) return;

  var script = document.currentScript;
  if (script) {
    window.location.replace(new URL("splash.html", script.src).href);
  }
})();
