(function () {
  var stage = document.getElementById("uiStage");
  var scaler = document.getElementById("uiScaler");
  if (!stage || !scaler) return;

  function fit() {
    var w = stage.clientWidth || 1180;
    var s = Math.min(1, w / 1180);
    scaler.style.transform = "scale(" + s + ")";
    stage.style.height = Math.round(750 * s) + "px";
  }

  fit();
  window.addEventListener("resize", fit, { passive: true });
  if ("ResizeObserver" in window) {
    new ResizeObserver(fit).observe(stage);
  }
})();
