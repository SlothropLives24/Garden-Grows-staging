// O494 M1 (D-503): a crop in its reader's English on the site - loaded by frame.js for an English page in a British or
// Australian browser (its data-cc). The links to a plant page, and a plant page's own heading, read the name the
// reader's country uses (RHS's in Britain, ABC's in Australia): the app's table (web/src/regionalen.ts; web/test.mjs
// holds the two equal), each pair the corpus's first name and the regional one. Never a quoted source.
(function () {
  var doc = document, me = doc.currentScript, cc = me && me.getAttribute("data-cc");
  // REGIONAL-EN-START
  var RN = {"AU":{"allium-fistulosum":["scallion","spring onion"],"beta-vulgaris":["beet","beetroot"],"brassica-napus":["rutabaga","swede"],"capsicum-annuum":["pepper","capsicum"],"coriandrum-sativum":["cilantro","coriander"],"cucurbita-pepo":["summer squash","zucchini"],"eruca-sativa":["arugula","rocket"],"vicia-faba":["fava bean","broad bean"]},"GB":{"allium-fistulosum":["scallion","spring onion"],"beta-vulgaris":["beet","beetroot"],"brassica-napus":["rutabaga","swede"],"coriandrum-sativum":["cilantro","coriander"],"cucurbita-pepo":["summer squash","courgette"],"eruca-sativa":["arugula","rocket"],"solanum-melongena":["eggplant","aubergine"],"vicia-faba":["fava bean","broad bean"]}}; // REGIONAL-EN-END
  // the sources line (shell.py site_line_html, 2026-12-08): the reader's own country's publishers in place of three US
  // extension services, from the page's own attributes (built from the corpus); the counts beside them never change
  [].forEach.call(doc.querySelectorAll(".siteline .lineby"), function (el) {
    var by = cc && el.getAttribute("data-by-" + cc.toLowerCase());
    if (by) el.textContent = by;
  });
  if (cc !== "GB" && cc !== "AU") return;
  // O512 (M1b): the words a page wrote for a reader outside the US (data-en-abroad: "Your city or town", no US ZIP code)
  [].forEach.call(doc.querySelectorAll("[data-en-abroad]"), function (el) {
    el.textContent = el.getAttribute("data-en-abroad");
  });
  // D-511 point 2: a British or Australian reader's season word is autumn ("first fall frost", "First fall freeze"), in
  // the page's own words only - never inside a quoted source (blockquote, cite, q) or code
  (function () {
    var main = doc.querySelector("main"), w, n, re = /\b([Ff])all (frosts?|freezes?)\b/g;
    if (!main) return;
    w = doc.createTreeWalker(main, 4, { acceptNode: function (x) {
      return x.parentNode && x.parentNode.closest && x.parentNode.closest("blockquote, cite, q, code") ? 2 : 1;
    } });
    while ((n = w.nextNode())) {
      if (!re.test(n.nodeValue)) continue;
      re.lastIndex = 0;
      n.nodeValue = n.nodeValue.replace(re, function (x, f, what) { return (f === "F" ? "Autumn " : "autumn ") + what; });
    }
  })();
  var t = RN[cc];
  if (!t) return;
  function swap(el, slug) {
    var p = t[slug];
    if (!p) return;
    var re = new RegExp("\\b" + p[0] + "\\b", "i"), w = doc.createTreeWalker(el, 4), n;
    while ((n = w.nextNode())) {
      if (!re.test(n.nodeValue)) continue;
      n.nodeValue = n.nodeValue.replace(re, function (x) {
        return x.charAt(0) === x.charAt(0).toUpperCase() ? p[1].charAt(0).toUpperCase() + p[1].slice(1) : p[1];
      });
    }
  }
  [].forEach.call(doc.querySelectorAll("main a[href]"), function (a) {
    var m = /\/plants\/([a-z-]+)\/?$/.exec(a.pathname || "");
    if (m) swap(a, m[1]);
  });
  var here = /\/plants\/([a-z-]+)\/?$/.exec(location.pathname), h = doc.querySelector("main h1");
  if (here && h) swap(h, here[1]);
})();
