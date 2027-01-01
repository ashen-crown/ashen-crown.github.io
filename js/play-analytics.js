/* Ashen Crown /play/ 방문 측정. 홈페이지(/js/site.js)에서 이미 "허용"한 방문자만 집계한다.
   동의 배너는 게임 화면을 가리므로 여기서는 띄우지 않는다. 주소의 utm_* 는 GA가 직접 읽는다. */
(function () {
  var GA_ID = "G-RY5YRW8T6X";
  var ok = false;
  try { ok = localStorage.getItem("ac-analytics") === "granted"; } catch (e) {}
  if (!ok || window.gtag) return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { anonymize_ip: true });
  // 게임 화면이 실제로 그려진 시점을 한 번 기록한다.
  var t = setInterval(function () {
    var root = document.getElementById("root");
    if (root && root.firstElementChild) { clearInterval(t); window.gtag("event", "game_boot_ready"); }
  }, 500);
})();
