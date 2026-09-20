/* MultiExporter launch offer. Gumroad applies the discount automatically.
 * Poland is UTC+02 on 20 October 2026. END is the first instant without it.
 * Defaults in HTML are the regular price, so no-JS visitors never see a stale offer.
 */
(function (root) {
  "use strict";
  var START = Date.parse("2026-09-20T00:00:00+02:00");
  var END = Date.parse("2026-10-21T00:00:00+02:00");
  var PRODUCT_URL = "https://3designdk.gumroad.com/l/multiexporter";
  var PRICES = Object.freeze({ individual: 29, team: 99, studio: 249 });
  function getState(now, tier) {
    tier = tier || "individual";
    if (!Object.prototype.hasOwnProperty.call(PRICES, tier)) throw new RangeError("Unknown license tier: " + tier);
    var active = Number.isFinite(now) && now >= START && now < END;
    var seconds = active ? Math.ceil((END - now) / 1000) : 0;
    return {
      active: active, price: PRICES[tier] * (active ? 0.5 : 1),
      days: Math.floor(seconds / 86400),
      hours: Math.floor(seconds % 86400 / 3600),
      minutes: Math.floor(seconds % 3600 / 60), seconds: seconds % 60
    };
  }
  if (typeof module === "object" && module.exports) {
    module.exports = { getState: getState, start: START, end: END };
  }
  if (!root || !root.document) return;
  var doc = root.document;
  var bar = doc.getElementById("promoBar");
  function measure() {
    doc.documentElement.style.setProperty("--promo-h", bar && !bar.hidden ? bar.offsetHeight + "px" : "0px");
  }
  function update() {
    var now = Date.now();
    var state = getState(now);
    doc.querySelectorAll("[data-me-promo]").forEach(function (el) { el.hidden = !state.active; });
    doc.querySelectorAll("[data-me-price]").forEach(function (el) {
      var price = getState(now, el.dataset.mePrice).price;
      el.textContent = "$" + (Number.isInteger(price) ? price : price.toFixed(2));
    });
    doc.querySelectorAll('[data-product="multiexporter"]').forEach(function (link) {
      // Preserve a future verified Gumroad variant link instead of rewriting it.
      if (!link.getAttribute("href")) link.href = PRODUCT_URL;
      link.dataset.price = String(getState(now, link.dataset.licenseTier).price);
    });
    doc.querySelectorAll("[data-countdown]").forEach(function (el) {
      el.textContent = String(state[el.dataset.countdown]).padStart(2, "0");
    });
    doc.querySelectorAll("[data-me-days]").forEach(function (el) {
      el.textContent = state.days > 0 ? state.days + (state.days === 1 ? " day left" : " days left") : "Last day";
    });
    doc.body.classList.toggle("promo-active", !!bar && state.active);
    measure();
  }
  update();
  root.setInterval(update, 1000);
  doc.addEventListener("visibilitychange", update);
  root.addEventListener("pageshow", update);
  root.addEventListener("resize", measure);
  root.addEventListener("load", measure);
  if (bar && "ResizeObserver" in root) new root.ResizeObserver(measure).observe(bar);
})(typeof window !== "undefined" ? window : null);
