(function () {
  var card = document.getElementById("steamCard");
  if (!card) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  card.addEventListener("mousemove", function (e) {
    var rect = card.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;
    var centerX = rect.width / 2;
    var centerY = rect.height / 2;
    var rotateX = (y - centerY) / 25;
    var rotateY = (centerX - x) / 25;

    card.style.transform =
      "rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) scale(1.02)";

    var shine = card.querySelector(".card-shine");
    if (shine) {
      var shineX = (x / rect.width) * 100;
      var shineY = (y / rect.height) * 100;
      shine.style.background =
        "radial-gradient(circle at " + shineX + "% " + shineY + "%, rgba(255,255,255,0.25) 0%, transparent 50%)";
    }
  });

  card.addEventListener("mouseleave", function () {
    card.style.transform = "rotateX(0) rotateY(0) scale(1)";
    var shine = card.querySelector(".card-shine");
    if (shine) shine.style.background = "";
  });
})();
