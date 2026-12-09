// Seasonal Santa hat on the M of the MONARO.CO.UK wordmark.
// Shows 1 Dec to 6 Jan (UK date) and switches itself off after that.
// To remove for good: delete this file and its <script> tag in index.html and the teardown pages.
(function () {
  var d = new Date(), m = d.getMonth(), day = d.getDate();
  var on = m === 11 || (m === 0 && day <= 6) || /[?&]xmas=1/.test(location.search);
  if (!on || /[?&]xmas=0/.test(location.search)) return;
  var css = ".brand.xmas{position:relative;display:inline-block}" +
    ".brand.xmas .xmas-hat{position:absolute;left:-.24em;top:-.46em;width:1.05em;height:1.05em;" +
    "transform:rotate(-40deg);transform-origin:50% 80%;pointer-events:none;overflow:visible}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var svg = '<svg class="xmas-hat" viewBox="0 0 100 100" aria-hidden="true">' +
    // red body
    '<path d="M18 78 C24 52 32 26 50 12 C60 6 68 12 70 22 C74 38 76 58 80 78 Z" fill="#d62b20"/>' +
    // tip flopping over to the left
    '<path d="M52 11 C36 8 20 16 13 34 L23 37 C28 26 38 20 56 22 Z" fill="#b8231a"/>' +
    // white fur brim
    '<rect x="8" y="72" width="80" height="17" rx="8.5" fill="#f2f2ee"/>' +
    // pompom
    '<circle cx="16" cy="39" r="9" fill="#f2f2ee"/>' +
    '</svg>';
  function add() {
    var els = document.querySelectorAll("a.brand");
    for (var i = 0; i < els.length; i++) {
      if (els[i].classList.contains("xmas")) continue;
      els[i].classList.add("xmas");
      els[i].insertAdjacentHTML("afterbegin", svg);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add); else add();
})();
