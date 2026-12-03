/* Maison Vérone : l'étiquette « Une question ? » en bas à droite, et la bulle de l'assistant (Crisp) */
(function () {
  var pill = document.createElement("button");
  pill.className = "assistant-pill";
  pill.type = "button";
  pill.innerHTML = "<span>Une question ?</span> Notre assistant vous répond";
  document.body.appendChild(pill);
  setTimeout(function () { pill.classList.add("is-on"); }, 1800);
  setTimeout(function () { pill.classList.remove("is-on"); }, 12000);
  pill.addEventListener("click", function () {
    window.$crisp = window.$crisp || [];
    window.$crisp.push(["do", "chat:show"]);
    window.$crisp.push(["do", "chat:open"]);
    pill.classList.remove("is-on");
  });
  window.$crisp = window.$crisp || [];
  window.$crisp.push(["on", "chat:opened", function () { pill.classList.remove("is-on"); }]);
  window.CRISP_WEBSITE_ID = "3fbc3362-0b7b-43b9-88e4-2af8a119d3d2";
  // Sur une adresse partagée (*.pages.dev, *.github.io...), Crisp doit poser son cookie sur l'adresse exacte du site,
  // sinon le navigateur le refuse et la conversation ne s'ouvre jamais.
  if (location.hostname.indexOf(".") > -1) window.CRISP_COOKIE_DOMAIN = location.hostname;
  // QR code vitrine ou comptoir (Boutique connectée) : ?assistant=1&source=vitrine ouvre directement l'assistant
  // et note d'où vient la personne (segment Crisp « qr-vitrine » ou « qr-comptoir », compté dans le rapport).
  var q = new URLSearchParams(location.search);
  if (q.get("assistant") === "1") {
    var src = (q.get("source") || "qr").replace(/[^a-z0-9-]/gi, "").slice(0, 20);
    window.$crisp.push(["set", "session:segments", [["qr-" + src]]]);
    window.$crisp.push(["on", "session:loaded", function () { window.$crisp.push(["do", "chat:show"]); window.$crisp.push(["do", "chat:open"]); }]);
  }
  var s = document.createElement("script"); s.src = "https://client.crisp.chat/l.js"; s.async = 1;
  document.getElementsByTagName("head")[0].appendChild(s);
})();
