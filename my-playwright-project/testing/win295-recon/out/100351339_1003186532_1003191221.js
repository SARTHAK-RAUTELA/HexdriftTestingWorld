function(convertContext){ 
(function () {
  try {
    var debug = 1;
    var variation_name = "cre-t-295-deployment";
    var ONE_HOUR_MS = 2 * 60 * 1000; // lower this while testing
    var MIN_ADD_AGE_MS = 10 * 1000;
    var ACTIVITY_THROTTLE_MS = 5000;
    var COOKIE_EXPIRY_DAYS = 30;

    function waitForElement(selector, trigger, delayInterval = 50, delayTimeout = 15000) {
      var interval = setInterval(function () {
        if (document && document.querySelector(selector) && document.querySelectorAll(selector).length > 0) {
          clearInterval(interval);
          trigger();
        }
      }, delayInterval);
      setTimeout(function () {
        clearInterval(interval);
      }, delayTimeout);
    }

    function setSessionCookie(name, value) {
      document.cookie = name + "=" + value + "; path=/;";
    }

    function setPersistentCookie(name, value, days) {
      var expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
      document.cookie = name + "=" + value + "; expires=" + expires + "; path=/;";
    }

    function clearCookie(name) {
      document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    }

    function getCookie(name) {
      var value = "; " + document.cookie;
      var parts = value.split("; " + name + "=");
      if (parts.length === 2) return parts.pop().split(";").shift();
    }

    function getNum(name) {
      var v = getCookie(name);
      return v ? parseInt(v, 10) : null;
    }

    function setNum(name, value) {
      setPersistentCookie(name, String(value), COOKIE_EXPIRY_DAYS);
    }

    function live(selector, event, callback, context) {
      if (typeof callback !== "function") return;
      context = context || document;
      context.addEventListener(event, function (e) {
        var el = e.target.closest(selector);
        if (el && context.contains(el)) {
          callback.call(el, e);
        }
      });
    }

    /* ---------- cart eligibility: exactly one WinkBed, quantity 1, no Frost Cooling Cover ---------- */

    async function cartMeetsMattressCondition() {
      try {
        var cart = await fetch("/cart.js").then(function (res) {
          return res.json();
        });
        if (!cart || !cart.items || !cart.items.length) return false;

        var winkbedItems = cart.items.filter(function (item) {
          return item.title.toLowerCase().includes("winkbed");
        });
        if (winkbedItems.length !== 1) return false;

        var item = winkbedItems[0];
        if (item.quantity !== 1) return false;

        return !/frost\s*cooling\s*cover/i.test(item.variant_title);
      } catch (e) {
        if (debug) console.log(e, "error checking cart in " + variation_name);
        return false;
      }
    }

    /* ---------- session: new after 1h+ without mouse, key or scroll ---------- */
    // Every rule below compares a timestamp with session_start, so there are no flags to clear.
    // The gap is checked before last_active is overwritten, in the same function.

    function touchSession() {
      var now = Date.now();
      var last = getNum("cre295_last_active");
      var start = getNum("cre295_session_start");
      if (!start || !last || now - last >= ONE_HOUR_MS) setNum("cre295_session_start", now);
      setNum("cre295_last_active", now);
    }

    function thisSession(ts) {
      return !!ts && ts >= (getNum("cre295_session_start") || 0);
    }

    function isArmed() {
      return !!(getNum("cre295_cart_added_ts") || getNum("cre295_checkout_ts"));
    }

    function startSessionTracking() {
      if (window.cre295SessionTracking) return;
      window.cre295SessionTracking = true;

      var lastTick = 0;
      function onActivity() {
        var now = Date.now();
        if (now - lastTick < ACTIVITY_THROTTLE_MS) return;
        lastTick = now;
        touchSession();
      }
      ["mousemove", "keydown", "scroll"].forEach(function (evt) {
        window.addEventListener(evt, onActivity, { passive: true });
      });
    }

    /* ---------- signals ---------- */

    // Checkout click, same method as WIN257
    function trackCheckoutClick() {
      live('a[href="/checkout"]', "mousedown", function () {
        setSessionCookie("cre_295_checkout_visited", "true");
        touchSession();
        setNum("cre295_checkout_ts", Date.now());
        startSessionTracking();
      });
    }

    // Eligible mattress added to cart. /cart/add only, so background cart syncs never count.
    function onCartAdd(data) {
      var items = (data && data.items) || (data ? [data] : []);
      var addedMattress = items.some(function (i) {
        return /winkbed/i.test((i && i.title) || "");
      });
      if (!addedMattress) return;

      touchSession();
      if (thisSession(getNum("cre295_cart_added_ts"))) return; // already stamped this session

      cartMeetsMattressCondition().then(function (ok) {
        if (!ok) return;
        setNum("cre295_cart_added_ts", Date.now());
        startSessionTracking();
      });
    }

    function trackCartAdd() {
      var origFetch = window.fetch;
      window.fetch = function () {
        var args = arguments;
        var first = args[0];
        var url = typeof first === "string" ? first : (first && first.url) || "";
        var promise = origFetch.apply(this, args);

        if (url.indexOf("/cart/add") !== -1 || url.indexOf("/update.js") !== -1) {
          promise
            .then(function (res) {
              if (!res || !res.ok) return;
              return res.clone().json().then(onCartAdd);
            })
            .catch(function () { });
        }
        return promise;
      };
    }

    /* ---------- shared helpers ---------- */

    function cameFromCheckout() {
      return getCookie("cre_295_checkout_visited") === "true";
    }

    function removeCheckoutCookie() {
      clearCookie("cre_295_checkout_visited");
    }

    function isDesktop() {
      return window.matchMedia("(hover: hover) and (pointer: fine)").matches && window.innerWidth >= 1024;
    }

    function markActivated() {
      setNum("cre295_activated_ts", Date.now());
    }

    function getActiveCohort() {
      return getCookie("cre295_active_cohort") || null;
    }

    function setActiveCohort(cohort) {
      setSessionCookie("cre295_active_cohort", String(cohort));
    }

    // Cohort 1: WIN257 audience (checkout click, came back, eligible cart), once per session
    async function qualifiesCohort1() {
      if (!cameFromCheckout()) return false;
      return await cartMeetsMattressCondition();
    }

    // Cohort 2: exit intent. Cheap checks first, cart fetch last.
    async function qualifiesCohort2() {
      if (!isDesktop()) return false;

      var added = getNum("cre295_cart_added_ts");
      if (!thisSession(added)) return false; // added this session
      if (Date.now() - added < MIN_ADD_AGE_MS) return false; // 60s since the add

      if (thisSession(getNum("cre295_checkout_ts"))) return false; // no checkout this session

      if (thisSession(getNum("cre295_activated_ts"))) return false; // once per session

      return await cartMeetsMattressCondition();
    }

    function init() {
      if (window.cre_295_deployment_event) return;
      window.cre_295_deployment_event = true;

      console.log("Deployment Code Started WIN295");

      trackCheckoutClick();
      trackCartAdd();

      // Only visitors who already added a mattress or clicked checkout get session tracking
      if (isArmed()) {
        touchSession();
        startSessionTracking();
      }

      window.CRE295_helpers = {
        cameFromCheckout: cameFromCheckout,
        removeCheckoutCookie: removeCheckoutCookie,
        cartMeetsMattressCondition: cartMeetsMattressCondition,
        isDesktop: isDesktop,
        markActivated: markActivated,
        getActiveCohort: getActiveCohort,
        setActiveCohort: setActiveCohort,
        qualifiesCohort1: qualifiesCohort1,
        qualifiesCohort2: qualifiesCohort2,
      };

      if (debug) console.log(variation_name + " initialized");
    }

    waitForElement("body", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}