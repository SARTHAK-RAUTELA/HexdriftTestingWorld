(function(){window.optimizely = window.optimizely || [];window.optimizely.push({type: "load", data: {"accountId": "5421506776268800", "namespace": "5421506776268800", "revision": "3064", "anonymizeIP": true, "enableForceParameters": false, "experimental": {"trimPages": false}, "projectId": "5421506776268800", "layers": [{"changes": null, "id": "4677274937589760", "name": "[QA] PAY26 - Sitewide - Getting Started Modal V3 (Mobile)", "commitId": null, "groupId": null, "holdback": 0, "activation": {}, "integrationSettings": {"google_analytics_4": {}, "contentsquare": {}, "4822291624755200": {"property_prefix": "[Optimizely]", "send_event": "y", "event_name": "User in Experiment", "instance_name": ""}}, "integrationStringVersion": 2, "experiments": [{"audienceIds": ["and", "5173035429265408", "5278072321081344", "4890433231257600"], "audienceName": "Prospective Customers (Exclude Recognised Existing Customers),CRE_qa,Mobile Users", "changes": null, "id": "4735830843981824", "integrationSettings": null, "variations": [{"id": "5602310364069888", "name": "Control: V2 from PAY19", "actions": [{"viewId": "4651278867890176", "changes": [{"id": "F61290BB-9C45-4C82-9C25-72C2EC841F32", "type": "custom_code", "value": function($){(function () {
  try {
    /* ==== Modal CONFIGURATION ==== */
    var variation_name = "cre-t-26-control";
    var cookie_name = "cre-t-26";
    var VARIATION_DELAY_SECONDS = 25; // Extra 25 seconds
    var debug = 1;

    var imageConfig = {
      crossIcon: "https://v2.crocdn.com/PAY/test8/cross.svg",
      icon1: `https://v2.crocdn.com/PAY/test26/icon-laptop.png`,
      icon2: `https://v2.crocdn.com/PAY/test26/tickets-airline-duotone.png`,
      icon3: `https://v2.crocdn.com/PAY/test26/icon-rocket-launch.png`,
    };

    // Cookie helpers 
    function getCookie(cname) {
      var name = cname + "=";
      var ca = document.cookie.split(";");
      for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == " ") c = c.substring(1);
        if (c.indexOf(name) != -1) return c.substring(name.length, c.length);
      }
      return "";
    }

    function setModalShownCookie() {
      document.cookie = cookie_name + "=modal-shown; path=/";
    }

    var group_key = "cre-t-26-group"; // "dismissed" | "cta"
    var memGroup = "";

    function getGroup() {
      var stored = "";
      try { stored = localStorage.getItem(group_key) || ""; } catch (e) { }
      return stored || memGroup;
    }

    // First action wins: sets one attribute only, never the other
    function setGroup(value) {
      if (getGroup()) return;
      memGroup = value;
      try { localStorage.setItem(group_key, value); } catch (e) { }
      window.optimizely = window.optimizely || [];
      window.optimizely.push({
        type: "user",
        attributes: value === "cta"
          ? { User_Modal_CTA_Clicked: "yes" }
          : { User_Modal_Dismissed: "yes" }
      });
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

    function insertAfter(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (typeof html === "string") {
        element.insertAdjacentHTML("afterbegin", html);
      } else if (html && html.nodeType === 1) {
        element.insertAdjacentElement("afterbegin", html);
      }
    }

    function addClass(selector, className) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (element.classList) element.classList.add(className);
      else if (!element.className.match(new RegExp("\b" + className + "\b"))) {
        element.className += " " + className;
      }
    }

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

    /* ==== MODAL HTML ==== */
    var modalHtml = `<div class="cre-t-26-modal-main">
  <div id="cre-t-26-modal-overlay" class="cre-t-26-overlay"></div>
  <div class="cre-t-26-modal-container">
    <div class="cre-t-26-modal-inner">
      <div class="cre-t-26-modal-cross-icon-wrapper">
        <img src="${imageConfig.crossIcon}" alt="cross_icon" class="cre-t-26-cross-icon">
      </div>
      
      <div class="cre-t-26-modal-content">
        <div class="cre-t-26-main-title">
           See <span class="cre-t-26-highlight">your</span> fees, points and rewards
        </div>
        <div class="cre-t-26-sub-title">
        You don't need to move all your payments to pay.com.au to get started. Many customers start with a single payment to see how it works.
        </div>

        <div class="cre-t-26-features-container">
    <div class="cre-t-26-feature-card card1">
        <div class="cre-t-26-icon-box">
            <div class="cre-t-26-icon-wrapper">
              <img src="${imageConfig.icon1}" alt="icon1" class="cre-t-26-icon">
            </div>
        </div>
        <div class="cre-t-26-card-info">
            <div class="cre-t-26-card-title">Create a Free Account</div>
            <div class="cre-t-26-card-subtitle">Get started in minutes. No credit card required.
            </div>
        </div>
    </div>
    <div class="cre-t-26-feature-card card2">
        <div class="cre-t-26-icon-box">
            <div class="cre-t-26-icon-wrapper">
              <img src="${imageConfig.icon2}" alt="icon2" class="cre-t-26-icon">
            </div>
        </div>
        <div class="cre-t-26-card-info">
            <div class="cre-t-26-card-title">See Your Numbers</div>
            <div class="cre-t-26-card-subtitle">See what you'd pay and earn based on your spend, card and rewards options.
            </div>
        </div>
    </div>
    <div class="cre-t-26-feature-card card3">
        <div class="cre-t-26-icon-box">
            <div class="cre-t-26-icon-wrapper">
              <img src="${imageConfig.icon3}" alt="icon3" class="cre-t-26-icon">
            </div>
        </div>
        <div class="cre-t-26-card-info">
            <div class="cre-t-26-card-title">Then Decide</div>
            <div class="cre-t-26-card-subtitle">If the numbers make sense, make your first payment and start earning.</div>
        </div>
    </div>
</div>

        <button class="cre-t-26-modal-cta">Create your free account</button>
      </div>
    </div>
  </div>
</div>`;

    /* ==== MODAL CORE LOGIC ==== */

    function hideModal() {
      var modalMain = document.querySelector(".cre-t-26-modal-main");
      if (modalMain) {
        modalMain.classList.remove("active");
        document.body.classList.remove("cre-t-26-freeze");
      }
    }

    function showModal() {
      var alreadyExists = document.querySelector(".cre-t-26-modal-main");
      if (!alreadyExists) {
        if (debug) console.log("inserting modal");
        insertAfter("body", modalHtml);
      }

      var modal = document.querySelector(".cre-t-26-modal-main");
      if (modal) {
        modal.classList.add("active");
        document.body.classList.add("cre-t-26-freeze");
      }
    }

    function setupCloseEvents() {
      live(".cre-t-26-modal-cross-icon-wrapper, .cre-t-26-overlay", "click", function () {
        setGroup("dismissed");
        hideModal();
      });

      live(".cre-t-26-modal-cta", "click", function () {
        window['optimizely'] = window['optimizely'] || [];
        window['optimizely'].push({
          type: "event",
          eventName: "pay26_-_clicks_on__create_your_free_account__button",
          tags: { revenue: 0, value: 0.00 }
        });

        setGroup("cta");

        var targetBtn = document.querySelector(".pay-header__compact-cta a");
        if (targetBtn) targetBtn.click();
        hideModal();
      });
    }


    function executeModalView() {
      if (getGroup()) return; // already in a group, never show again
      if (getCookie(cookie_name) === "modal-shown") return;

      window['optimizely'] = window['optimizely'] || [];
      window['optimizely'].push({
        type: "event",
        eventName: "pay26_-_modal_fires",
        tags: {
          revenue: 0, // Optional in cents as integer (500 == $5.00)
          value: 0.00 // Optional as float
        }
      });

      // Show modal and set cookie 
      showModal();
      setModalShownCookie();

      if (!window.CRE_EVENT_26) {
        window.CRE_EVENT_26 = true;
        setupCloseEvents();
      }
    }

    /* ==== VARIATION INITIALIZE ==== */
    function init() {
      addClass("body", variation_name);

      // Variation's internal 20s cross-page timer
      var sessionKeyVariation = cookie_name + "-variation-time";
      var sessionValue = sessionStorage.getItem(sessionKeyVariation);

      if (!sessionValue) {
        var triggerTime = new Date().getTime() + VARIATION_DELAY_SECONDS * 1000;
        sessionStorage.setItem(sessionKeyVariation, triggerTime);
      }

      var varInterval = setInterval(function () {
        var currentTime = new Date().getTime();
        var targetTime = parseInt(sessionStorage.getItem(sessionKeyVariation), 10);

        if (currentTime >= targetTime) {
          clearInterval(varInterval);
          executeModalView();
        }
      }, 750);

      if (debug) console.log(variation_name + " initialized - waiting for extra 25s");
    }

    /* Initialise variation */
    waitForElement("body", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}, "dependencies": []}, {"id": "284C020A-4664-4606-AF1C-B0F8EE2059B0", "type": "append", "selector": "head", "value": "<style>html body.cre-t-26-control .cre-t-26-modal-main {\n    display: none;\n}\n\nhtml body.cre-t-26-control .cre-t-26-modal-main.active {\n    display: block !important;\n}\n\nhtml body.cre-t-26-control.cre-t-26-freeze {\n    overflow: hidden\n}\n\n/* ===========================\n   MODAL OVERLAY\n=========================== */\nhtml body.cre-t-26-control .cre-t-26-overlay {\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    background: rgba(0, 0, 0, 0.20);\n    z-index: 101 !important;\n    backdrop-filter: blur(5px);\n    -webkit-backdrop-filter: blur(5px);\n    /* Safari */\n}\n\n/* ===========================\n   MODAL CONTENT CONTAINER\n=========================== */\nhtml body.cre-t-26-control .cre-t-26-modal-container {\n    position: fixed;\n    top: 50%;\n    left: 50%;\n    transform: translate(-50%, -50%);\n    transform-origin: center center;\n    padding: 75px;\n    background: #fff;\n    max-width: 994px;\n    width: calc(100% - 20px);\n    height: auto;\n    box-shadow: 0 3px 8px 0 rgba(19, 19, 20, 0.12);\n    z-index: 101 !important;\n    text-align: center;\n    border-radius: 8px;\n    overflow: hidden;\n}\n\n/* ===========================\n   CLOSE ICON (FIXED POSITION)\n=========================== */\nhtml body.cre-t-26-control .cre-t-26-modal-cross-icon-wrapper {\n    position: fixed;\n    /* Keep the cross icon fixed */\n    top: 20px;\n    right: 20px;\n    cursor: pointer;\n    z-index: 102;\n    /* Ensure the cross icon is above content */\n}\n\nhtml body.cre-t-26-control .cre-t-26-cross-icon {\n    width: 25px;\n    height: 25px;\n}\n\n/* ===========================\n   TEXT + ELEMENTS\n=========================== */\nhtml body.cre-t-26-control .cre-t-26-main-title {\n    color: #2B324D;\n    text-align: center;\n    font-family: 'Satoshi', sans-serif;\n    font-size: 40px;\n    font-style: normal;\n    font-weight: 700;\n    line-height: 43px;\n    max-width: 601px;\n    margin: auto auto 16px auto;\n}\n\nhtml body.cre-t-26-control .cre-t-26-sub-title {\n    color: #000;\n    font-family: 'Satoshi', sans-serif;\n    text-align: center;\n    font-size: 18px;\n    font-style: normal;\n    font-weight: 500;\n    line-height: 26px;\n    letter-spacing: 0.09px;\n    max-width: 666px;\n    margin: 0 auto;\n    display: none;\n}\n\nhtml body.cre-t-26-control .cre-t-26-features-container {\n    display: flex;\n    justify-content: space-between;\n    gap: 25px;\n    margin: 40px 0px 30px 0px;\n}\n\nhtml body.cre-t-26-control .cre-t-26-feature-card {\n    flex: 1;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 12px;\n}\n\nhtml body.cre-t-26-control .cre-t-26-card-title {\n    color: #000;\n    text-align: center;\n    font-size: 23px;\n    font-style: normal;\n    font-weight: 700;\n    line-height: 26px;\n    letter-spacing: 0.09px;\n    font-family: 'Satoshi', sans-serif;\n}\n\nhtml body.cre-t-26-control .cre-t-26-highlight {\n    font-style: italic;\n    position: relative;\n    left: -3px;\n}\n\nhtml body.cre-t-26-control .cre-t-26-card-subtitle {\n    color: #000;\n    font-family: 'Satoshi', sans-serif;\n    font-size: 18px;\n    font-style: normal;\n    font-weight: 500;\n    line-height: 26px;\n    letter-spacing: 0.09px;\n    padding: 0 30px;\n}\n\nhtml body.cre-t-26-control .cre-t-26-card-info {\n    display: flex;\n    flex-direction: column;\n    gap: 5px;\n    font-family: 'Satoshi', sans-serif;\n}\n\nhtml body.cre-t-26-control .cre-t-26-icon-box {\n    min-width: 60px;\n    min-height: 60px;\n    width: 60px;\n    aspect-ratio: 1;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    background: #EBF2FF;\n    border-radius: 8px;\n}\n\n.cre-t-26-icon-wrapper {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\nhtml body.cre-t-26-control .cre-t-26-icon-box img {\n    width: 100%;\n    height: 100%;\n}\n\n\n\nhtml body.cre-t-26-control .cre-t-26-modal-cta {\n    color: #FFFFFF;\n    border: none;\n    padding: 10px 35px;\n    font-weight: 800;\n    font-size: 19px;\n    border-radius: 8px;\n    cursor: pointer;\n    line-height: 30px;\n    background: #005AFF;\n    font-family: 'Satoshi', sans-serif;\n}\n\n\n\n/* Responsive */\n@media (max-width: 1023px) {\n    html body.cre-t-26-control .cre-t-26-modal-container {\n        width: calc(100% - 40px);\n    }\n}\n\n@media screen and (max-width: 767px) {\n    html body.cre-t-26-control .cre-t-26-features-container {\n        flex-direction: column;\n        align-items: center;\n        padding: 8px 0px;\n        margin-top: 0;\n    }\n\n    html body.cre-t-26-control .cre-t-26-modal-container {\n        transform: translate(-50%, -50%) scale(0.8);\n        padding: 40px 20px;\n        width: calc(100% - 0px);\n    }\n\n\n    html body.cre-t-26-control .cre-t-26-modal-inner {\n        /* max-height: 100vh; */\n        /* overflow-y: auto; */\n    }\n\n    html body.cre-t-26-control .cre-t-26-main-title {\n        font-size: 32px;\n        margin-bottom: 10px;\n        margin-top: 10px;\n        line-height: 38px;\n        text-wrap: pretty;\n    }\n\n    html body.cre-t-26-control .cre-t-26-modal-cta {\n        padding: 10px 45px;\n    }\n\n    html body.cre-t-26-control .cre-t-26-modal-cross-icon-wrapper .cre-t-26-cross-icon {\n        width: 100%;\n    }\n\n    html body.cre-t-26-control .cre-t-26-modal-cross-icon-wrapper {\n        max-width: 20px;\n    }\n\n    html body.cre-t-26-control .cre-t-26-modal-cta-text {\n        font-size: 14px;\n    }\n\n}\n\n@media screen and (max-width: 425px) {\n    html body.cre-t-26-control .cre-t-26-modal-container {\n        transform: translate(-50%, -50%) scale(0.79);\n        width: calc(100% + 80px);\n    }\n\n    /* html body.cre-t-26-control .cre-t-26-features-container {\n        max-height: 350px;\n    } */\n}</style>", "dependencies": []}]}]}, {"id": "6565418192601088", "name": "V1: 15 seconds", "actions": [{"viewId": "4651278867890176", "changes": [{"id": "A1342B48-C0C2-4AFE-B416-D70F8ABBE4BE", "type": "append", "selector": "head", "value": "<style>html body.cre-t-26-variation .cre-t-26-modal-main {\n    display: none;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-modal-main.active {\n    display: block !important;\n}\n\nhtml body.cre-t-26-variation.cre-t-26-freeze {\n    overflow: hidden\n}\n\n/* ===========================\n   MODAL OVERLAY\n=========================== */\nhtml body.cre-t-26-variation .cre-t-26-overlay {\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    background: rgba(0, 0, 0, 0.20);\n    z-index: 101 !important;\n    backdrop-filter: blur(5px);\n    -webkit-backdrop-filter: blur(5px);\n    /* Safari */\n}\n\n/* ===========================\n   MODAL CONTENT CONTAINER\n=========================== */\nhtml body.cre-t-26-variation .cre-t-26-modal-container {\n    position: fixed;\n    top: 50%;\n    left: 50%;\n    transform: translate(-50%, -50%);\n    transform-origin: center center;\n    padding: 75px;\n    background: #fff;\n    max-width: 994px;\n    width: calc(100% - 20px);\n    height: auto;\n    box-shadow: 0 3px 8px 0 rgba(19, 19, 20, 0.12);\n    z-index: 101 !important;\n    text-align: center;\n    border-radius: 8px;\n    overflow: hidden;\n}\n\n/* ===========================\n   CLOSE ICON (FIXED POSITION)\n=========================== */\nhtml body.cre-t-26-variation .cre-t-26-modal-cross-icon-wrapper {\n    position: fixed;\n    /* Keep the cross icon fixed */\n    top: 20px;\n    right: 20px;\n    cursor: pointer;\n    z-index: 102;\n    /* Ensure the cross icon is above content */\n}\n\nhtml body.cre-t-26-variation .cre-t-26-cross-icon {\n    width: 25px;\n    height: 25px;\n}\n\n/* ===========================\n   TEXT + ELEMENTS\n=========================== */\nhtml body.cre-t-26-variation .cre-t-26-main-title {\n    color: #2B324D;\n    text-align: center;\n    font-family: 'Satoshi', sans-serif;\n    font-size: 40px;\n    font-style: normal;\n    font-weight: 700;\n    line-height: 43px;\n    max-width: 601px;\n    margin: auto auto 16px auto;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-sub-title {\n    color: #000;\n    font-family: 'Satoshi', sans-serif;\n    text-align: center;\n    font-size: 18px;\n    font-style: normal;\n    font-weight: 500;\n    line-height: 26px;\n    letter-spacing: 0.09px;\n    max-width: 666px;\n    margin: 0 auto;\n    display: none;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-features-container {\n    display: flex;\n    justify-content: space-between;\n    gap: 25px;\n    margin: 40px 0px 30px 0px;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-feature-card {\n    flex: 1;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 12px;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-card-title {\n    color: #000;\n    text-align: center;\n    font-size: 23px;\n    font-style: normal;\n    font-weight: 700;\n    line-height: 26px;\n    letter-spacing: 0.09px;\n    font-family: 'Satoshi', sans-serif;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-highlight {\n    font-style: italic;\n    position: relative;\n    left: -3px;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-card-subtitle {\n    color: #000;\n    font-family: 'Satoshi', sans-serif;\n    font-size: 18px;\n    font-style: normal;\n    font-weight: 500;\n    line-height: 26px;\n    letter-spacing: 0.09px;\n    padding: 0 30px;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-card-info {\n    display: flex;\n    flex-direction: column;\n    gap: 5px;\n    font-family: 'Satoshi', sans-serif;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-icon-box {\n    min-width: 60px;\n    min-height: 60px;\n    width: 60px;\n    aspect-ratio: 1;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    background: #EBF2FF;\n    border-radius: 8px;\n}\n\n.cre-t-26-icon-wrapper {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-icon-box img {\n    width: 100%;\n    height: 100%;\n}\n\n\n\nhtml body.cre-t-26-variation .cre-t-26-modal-cta {\n    color: #FFFFFF;\n    border: none;\n    padding: 10px 35px;\n    font-weight: 800;\n    font-size: 19px;\n    border-radius: 8px;\n    cursor: pointer;\n    line-height: 30px;\n    background: #005AFF;\n    font-family: 'Satoshi', sans-serif;\n}\n\n\n\n/* Responsive */\n@media (max-width: 1023px) {\n    html body.cre-t-26-variation .cre-t-26-modal-container {\n        width: calc(100% - 40px);\n    }\n}\n\n@media screen and (max-width: 767px) {\n    html body.cre-t-26-variation .cre-t-26-features-container {\n        flex-direction: column;\n        align-items: center;\n        padding: 8px 0px;\n        margin-top: 0;\n    }\n\n    html body.cre-t-26-variation .cre-t-26-modal-container {\n        transform: translate(-50%, -50%) scale(0.8);\n        padding: 40px 20px;\n        width: calc(100% - 0px);\n    }\n\n\n    html body.cre-t-26-variation .cre-t-26-modal-inner {\n        /* max-height: 100vh; */\n        /* overflow-y: auto; */\n    }\n\n    html body.cre-t-26-variation .cre-t-26-main-title {\n        font-size: 32px;\n        margin-bottom: 10px;\n        margin-top: 10px;\n        line-height: 38px;\n        text-wrap: pretty;\n    }\n\n    html body.cre-t-26-variation .cre-t-26-modal-cta {\n        padding: 10px 45px;\n    }\n\n    html body.cre-t-26-variation .cre-t-26-modal-cross-icon-wrapper .cre-t-26-cross-icon {\n        width: 100%;\n    }\n\n    html body.cre-t-26-variation .cre-t-26-modal-cross-icon-wrapper {\n        max-width: 20px;\n    }\n\n    html body.cre-t-26-variation .cre-t-26-modal-cta-text {\n        font-size: 14px;\n    }\n\n}\n\n@media screen and (max-width: 425px) {\n    html body.cre-t-26-variation .cre-t-26-modal-container {\n        transform: translate(-50%, -50%) scale(0.79);\n        width: calc(100% + 80px);\n    }\n\n    /* html body.cre-t-26-variation .cre-t-26-features-container {\n        max-height: 350px;\n    } */\n}</style>", "dependencies": []}, {"id": "584E5C23-4962-4683-8BEE-43E984EC0042", "type": "custom_code", "value": function($){(function () {
  try {
    /* ==== Modal CONFIGURATION ==== */
    var variation_name = "cre-t-26-variation";
    var cookie_name = "cre-t-26";
    var debug = 1;

    var imageConfig = {
      crossIcon: "https://v2.crocdn.com/PAY/test8/cross.svg",
      icon1: `https://v2.crocdn.com/PAY/test26/icon-laptop.png`,
      icon2: `https://v2.crocdn.com/PAY/test26/tickets-airline-duotone.png`,
      icon3: `https://v2.crocdn.com/PAY/test26/icon-rocket-launch.png`,
    };

    // Cookie helpers 
    function getCookie(cname) {
      var name = cname + "=";
      var ca = document.cookie.split(";");
      for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == " ") c = c.substring(1);
        if (c.indexOf(name) != -1) return c.substring(name.length, c.length);
      }
      return "";
    }

    function setModalShownCookie() {
      document.cookie = cookie_name + "=modal-shown; path=/";
    }

    var group_key = "cre-t-26-group"; // "dismissed" | "cta"
    var memGroup = "";

    function getGroup() {
      var stored = "";
      try { stored = localStorage.getItem(group_key) || ""; } catch (e) { }
      return stored || memGroup;
    }

    // First action wins: sets one attribute only, never the other
    function setGroup(value) {
      if (getGroup()) return;
      memGroup = value;
      try { localStorage.setItem(group_key, value); } catch (e) { }
      window.optimizely = window.optimizely || [];
      window.optimizely.push({
        type: "user",
        attributes: value === "cta"
          ? { User_Modal_CTA_Clicked: "yes" }
          : { User_Modal_Dismissed: "yes" }
      });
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

    function insertAfter(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (typeof html === "string") {
        element.insertAdjacentHTML("afterbegin", html);
      } else if (html && html.nodeType === 1) {
        element.insertAdjacentElement("afterbegin", html);
      }
    }

    function addClass(selector, className) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (element.classList) element.classList.add(className);
      else if (!element.className.match(new RegExp("\b" + className + "\b"))) {
        element.className += " " + className;
      }
    }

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

    /* ==== MODAL HTML ==== */
    var modalHtml = `<div class="cre-t-26-modal-main">
  <div id="cre-t-26-modal-overlay" class="cre-t-26-overlay"></div>
  <div class="cre-t-26-modal-container">
    <div class="cre-t-26-modal-inner">
      <div class="cre-t-26-modal-cross-icon-wrapper">
        <img src="${imageConfig.crossIcon}" alt="cross_icon" class="cre-t-26-cross-icon">
      </div>
      
      <div class="cre-t-26-modal-content">
        <div class="cre-t-26-main-title">
           See <span class="cre-t-26-highlight">your</span> fees, points and rewards
        </div>
        <div class="cre-t-26-sub-title">
        You don't need to move all your payments to pay.com.au to get started. Many customers start with a single payment to see how it works.
        </div>

        <div class="cre-t-26-features-container">
    <div class="cre-t-26-feature-card card1">
        <div class="cre-t-26-icon-box">
            <div class="cre-t-26-icon-wrapper">
              <img src="${imageConfig.icon1}" alt="icon1" class="cre-t-26-icon">
            </div>
        </div>
        <div class="cre-t-26-card-info">
            <div class="cre-t-26-card-title">Create a Free Account</div>
            <div class="cre-t-26-card-subtitle">Get started in minutes. No credit card required.
            </div>
        </div>
    </div>
    <div class="cre-t-26-feature-card card2">
        <div class="cre-t-26-icon-box">
            <div class="cre-t-26-icon-wrapper">
              <img src="${imageConfig.icon2}" alt="icon2" class="cre-t-26-icon">
            </div>
        </div>
        <div class="cre-t-26-card-info">
            <div class="cre-t-26-card-title">See Your Numbers</div>
            <div class="cre-t-26-card-subtitle">See what you'd pay and earn based on your spend, card and rewards options.
            </div>
        </div>
    </div>
    <div class="cre-t-26-feature-card card3">
        <div class="cre-t-26-icon-box">
            <div class="cre-t-26-icon-wrapper">
              <img src="${imageConfig.icon3}" alt="icon3" class="cre-t-26-icon">
            </div>
        </div>
        <div class="cre-t-26-card-info">
            <div class="cre-t-26-card-title">Then Decide</div>
            <div class="cre-t-26-card-subtitle">If the numbers make sense, make your first payment and start earning.</div>
        </div>
    </div>
</div>

        <button class="cre-t-26-modal-cta">Create your free account</button>
      </div>
    </div>
  </div>
</div>`;

    /* ==== MODAL CORE LOGIC ==== */

    function hideModal() {
      var modalMain = document.querySelector(".cre-t-26-modal-main");
      if (modalMain) {
        modalMain.classList.remove("active");
        document.body.classList.remove("cre-t-26-freeze");
      }
    }

    function showModal() {
      var alreadyExists = document.querySelector(".cre-t-26-modal-main");
      if (!alreadyExists) {
        if (debug) console.log("inserting modal");
        insertAfter("body", modalHtml);
      }

      var modal = document.querySelector(".cre-t-26-modal-main");
      if (modal) {
        modal.classList.add("active");
        document.body.classList.add("cre-t-26-freeze");
      }
    }

    function setupCloseEvents() {
      live(".cre-t-26-modal-cross-icon-wrapper, .cre-t-26-overlay", "click", function () {
        setGroup("dismissed");
        hideModal();
      });

      live(".cre-t-26-modal-cta", "click", function () {
        window['optimizely'] = window['optimizely'] || [];
        window['optimizely'].push({
          type: "event",
          eventName: "pay26_-_clicks_on__create_your_free_account__button",
          tags: { revenue: 0, value: 0.00 }
        });

        setGroup("cta");

        var targetBtn = document.querySelector(".pay-header__compact-cta a");
        if (targetBtn) targetBtn.click();
        hideModal();
      });
    }


    function executeModalView() {
      if (getGroup()) return; // already in a group, never show again
      if (getCookie(cookie_name) === "modal-shown") return;

      window['optimizely'] = window['optimizely'] || [];
      window['optimizely'].push({
        type: "event",
        eventName: "pay26_-_modal_fires",
        tags: {
          revenue: 0, // Optional in cents as integer (500 == $5.00)
          value: 0.00 // Optional as float
        }
      });

      // Show modal and set cookie 
      showModal();
      setModalShownCookie();

      if (!window.CRE_EVENT_26) {
        window.CRE_EVENT_26 = true;
        setupCloseEvents();
      }
    }

    /* ==== VARIATION INITIALIZE ==== */
    function init() {
      addClass("body", variation_name);
      executeModalView();

      if (debug) console.log(variation_name + " initialized - waiting for extra 0s");
    }

    /* Initialise variation */
    waitForElement("body", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}, "dependencies": []}]}]}, {"id": "6194224033431552", "name": "V2: 65 seconds", "actions": [{"viewId": "4651278867890176", "changes": [{"id": "08B55306-3593-42A1-AF1A-B766607A86D9", "type": "append", "selector": "head", "value": "<style>html body.cre-t-26-variation .cre-t-26-modal-main {\n    display: none;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-modal-main.active {\n    display: block !important;\n}\n\nhtml body.cre-t-26-variation.cre-t-26-freeze {\n    overflow: hidden\n}\n\n/* ===========================\n   MODAL OVERLAY\n=========================== */\nhtml body.cre-t-26-variation .cre-t-26-overlay {\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    background: rgba(0, 0, 0, 0.20);\n    z-index: 101 !important;\n    backdrop-filter: blur(5px);\n    -webkit-backdrop-filter: blur(5px);\n    /* Safari */\n}\n\n/* ===========================\n   MODAL CONTENT CONTAINER\n=========================== */\nhtml body.cre-t-26-variation .cre-t-26-modal-container {\n    position: fixed;\n    top: 50%;\n    left: 50%;\n    transform: translate(-50%, -50%);\n    transform-origin: center center;\n    padding: 75px;\n    background: #fff;\n    max-width: 994px;\n    width: calc(100% - 20px);\n    height: auto;\n    box-shadow: 0 3px 8px 0 rgba(19, 19, 20, 0.12);\n    z-index: 101 !important;\n    text-align: center;\n    border-radius: 8px;\n    overflow: hidden;\n}\n\n/* ===========================\n   CLOSE ICON (FIXED POSITION)\n=========================== */\nhtml body.cre-t-26-variation .cre-t-26-modal-cross-icon-wrapper {\n    position: fixed;\n    /* Keep the cross icon fixed */\n    top: 20px;\n    right: 20px;\n    cursor: pointer;\n    z-index: 102;\n    /* Ensure the cross icon is above content */\n}\n\nhtml body.cre-t-26-variation .cre-t-26-cross-icon {\n    width: 25px;\n    height: 25px;\n}\n\n/* ===========================\n   TEXT + ELEMENTS\n=========================== */\nhtml body.cre-t-26-variation .cre-t-26-main-title {\n    color: #2B324D;\n    text-align: center;\n    font-family: 'Satoshi', sans-serif;\n    font-size: 40px;\n    font-style: normal;\n    font-weight: 700;\n    line-height: 43px;\n    max-width: 601px;\n    margin: auto auto 16px auto;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-sub-title {\n    color: #000;\n    font-family: 'Satoshi', sans-serif;\n    text-align: center;\n    font-size: 18px;\n    font-style: normal;\n    font-weight: 500;\n    line-height: 26px;\n    letter-spacing: 0.09px;\n    max-width: 666px;\n    margin: 0 auto;\n    display: none;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-features-container {\n    display: flex;\n    justify-content: space-between;\n    gap: 25px;\n    margin: 40px 0px 30px 0px;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-feature-card {\n    flex: 1;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 12px;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-card-title {\n    color: #000;\n    text-align: center;\n    font-size: 23px;\n    font-style: normal;\n    font-weight: 700;\n    line-height: 26px;\n    letter-spacing: 0.09px;\n    font-family: 'Satoshi', sans-serif;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-highlight {\n    font-style: italic;\n    position: relative;\n    left: -3px;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-card-subtitle {\n    color: #000;\n    font-family: 'Satoshi', sans-serif;\n    font-size: 18px;\n    font-style: normal;\n    font-weight: 500;\n    line-height: 26px;\n    letter-spacing: 0.09px;\n    padding: 0 30px;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-card-info {\n    display: flex;\n    flex-direction: column;\n    gap: 5px;\n    font-family: 'Satoshi', sans-serif;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-icon-box {\n    min-width: 60px;\n    min-height: 60px;\n    width: 60px;\n    aspect-ratio: 1;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    background: #EBF2FF;\n    border-radius: 8px;\n}\n\n.cre-t-26-icon-wrapper {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\nhtml body.cre-t-26-variation .cre-t-26-icon-box img {\n    width: 100%;\n    height: 100%;\n}\n\n\n\nhtml body.cre-t-26-variation .cre-t-26-modal-cta {\n    color: #FFFFFF;\n    border: none;\n    padding: 10px 35px;\n    font-weight: 800;\n    font-size: 19px;\n    border-radius: 8px;\n    cursor: pointer;\n    line-height: 30px;\n    background: #005AFF;\n    font-family: 'Satoshi', sans-serif;\n}\n\n\n\n/* Responsive */\n@media (max-width: 1023px) {\n    html body.cre-t-26-variation .cre-t-26-modal-container {\n        width: calc(100% - 40px);\n    }\n}\n\n@media screen and (max-width: 767px) {\n    html body.cre-t-26-variation .cre-t-26-features-container {\n        flex-direction: column;\n        align-items: center;\n        padding: 8px 0px;\n        margin-top: 0;\n    }\n\n    html body.cre-t-26-variation .cre-t-26-modal-container {\n        transform: translate(-50%, -50%) scale(0.8);\n        padding: 40px 20px;\n        width: calc(100% - 0px);\n    }\n\n\n    html body.cre-t-26-variation .cre-t-26-modal-inner {\n        /* max-height: 100vh; */\n        /* overflow-y: auto; */\n    }\n\n    html body.cre-t-26-variation .cre-t-26-main-title {\n        font-size: 32px;\n        margin-bottom: 10px;\n        margin-top: 10px;\n        line-height: 38px;\n        text-wrap: pretty;\n    }\n\n    html body.cre-t-26-variation .cre-t-26-modal-cta {\n        padding: 10px 45px;\n    }\n\n    html body.cre-t-26-variation .cre-t-26-modal-cross-icon-wrapper .cre-t-26-cross-icon {\n        width: 100%;\n    }\n\n    html body.cre-t-26-variation .cre-t-26-modal-cross-icon-wrapper {\n        max-width: 20px;\n    }\n\n    html body.cre-t-26-variation .cre-t-26-modal-cta-text {\n        font-size: 14px;\n    }\n\n}\n\n@media screen and (max-width: 425px) {\n    html body.cre-t-26-variation .cre-t-26-modal-container {\n        transform: translate(-50%, -50%) scale(0.79);\n        width: calc(100% + 80px);\n    }\n\n    /* html body.cre-t-26-variation .cre-t-26-features-container {\n        max-height: 350px;\n    } */\n}</style>", "dependencies": []}, {"id": "D3FDA5ED-85BE-4179-9312-160B67F8AC9C", "type": "custom_code", "value": function($){(function () {
  try {
    /* ==== Modal CONFIGURATION ==== */
    var variation_name = "cre-t-26-variation";
    var cookie_name = "cre-t-26";
    var VARIATION_DELAY_SECONDS = 50; // Extra 50 seconds
    var debug = 1;

    var imageConfig = {
      crossIcon: "https://v2.crocdn.com/PAY/test8/cross.svg",
      icon1: `https://v2.crocdn.com/PAY/test26/icon-laptop.png`,
      icon2: `https://v2.crocdn.com/PAY/test26/tickets-airline-duotone.png`,
      icon3: `https://v2.crocdn.com/PAY/test26/icon-rocket-launch.png`,
    };

    // Cookie helpers 
    function getCookie(cname) {
      var name = cname + "=";
      var ca = document.cookie.split(";");
      for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == " ") c = c.substring(1);
        if (c.indexOf(name) != -1) return c.substring(name.length, c.length);
      }
      return "";
    }

    function setModalShownCookie() {
      document.cookie = cookie_name + "=modal-shown; path=/";
    }

    var group_key = "cre-t-26-group"; // "dismissed" | "cta"
    var memGroup = "";

    function getGroup() {
      var stored = "";
      try { stored = localStorage.getItem(group_key) || ""; } catch (e) { }
      return stored || memGroup;
    }

    // First action wins: sets one attribute only, never the other
    function setGroup(value) {
      if (getGroup()) return;
      memGroup = value;
      try { localStorage.setItem(group_key, value); } catch (e) { }
      window.optimizely = window.optimizely || [];
      window.optimizely.push({
        type: "user",
        attributes: value === "cta"
          ? { User_Modal_CTA_Clicked: "yes" }
          : { User_Modal_Dismissed: "yes" }
      });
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

    function insertAfter(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (typeof html === "string") {
        element.insertAdjacentHTML("afterbegin", html);
      } else if (html && html.nodeType === 1) {
        element.insertAdjacentElement("afterbegin", html);
      }
    }

    function addClass(selector, className) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (element.classList) element.classList.add(className);
      else if (!element.className.match(new RegExp("\b" + className + "\b"))) {
        element.className += " " + className;
      }
    }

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

    /* ==== MODAL HTML ==== */
    var modalHtml = `<div class="cre-t-26-modal-main">
  <div id="cre-t-26-modal-overlay" class="cre-t-26-overlay"></div>
  <div class="cre-t-26-modal-container">
    <div class="cre-t-26-modal-inner">
      <div class="cre-t-26-modal-cross-icon-wrapper">
        <img src="${imageConfig.crossIcon}" alt="cross_icon" class="cre-t-26-cross-icon">
      </div>
      
      <div class="cre-t-26-modal-content">
        <div class="cre-t-26-main-title">
           See <span class="cre-t-26-highlight">your</span> fees, points and rewards
        </div>
        <div class="cre-t-26-sub-title">
        You don't need to move all your payments to pay.com.au to get started. Many customers start with a single payment to see how it works.
        </div>

        <div class="cre-t-26-features-container">
    <div class="cre-t-26-feature-card card1">
        <div class="cre-t-26-icon-box">
            <div class="cre-t-26-icon-wrapper">
              <img src="${imageConfig.icon1}" alt="icon1" class="cre-t-26-icon">
            </div>
        </div>
        <div class="cre-t-26-card-info">
            <div class="cre-t-26-card-title">Create a Free Account</div>
            <div class="cre-t-26-card-subtitle">Get started in minutes. No credit card required.
            </div>
        </div>
    </div>
    <div class="cre-t-26-feature-card card2">
        <div class="cre-t-26-icon-box">
            <div class="cre-t-26-icon-wrapper">
              <img src="${imageConfig.icon2}" alt="icon2" class="cre-t-26-icon">
            </div>
        </div>
        <div class="cre-t-26-card-info">
            <div class="cre-t-26-card-title">See Your Numbers</div>
            <div class="cre-t-26-card-subtitle">See what you'd pay and earn based on your spend, card and rewards options.
            </div>
        </div>
    </div>
    <div class="cre-t-26-feature-card card3">
        <div class="cre-t-26-icon-box">
            <div class="cre-t-26-icon-wrapper">
              <img src="${imageConfig.icon3}" alt="icon3" class="cre-t-26-icon">
            </div>
        </div>
        <div class="cre-t-26-card-info">
            <div class="cre-t-26-card-title">Then Decide</div>
            <div class="cre-t-26-card-subtitle">If the numbers make sense, make your first payment and start earning.</div>
        </div>
    </div>
</div>

        <button class="cre-t-26-modal-cta">Create your free account</button>
      </div>
    </div>
  </div>
</div>`;

    /* ==== MODAL CORE LOGIC ==== */

    function hideModal() {
      var modalMain = document.querySelector(".cre-t-26-modal-main");
      if (modalMain) {
        modalMain.classList.remove("active");
        document.body.classList.remove("cre-t-26-freeze");
      }
    }

    function showModal() {
      var alreadyExists = document.querySelector(".cre-t-26-modal-main");
      if (!alreadyExists) {
        if (debug) console.log("inserting modal");
        insertAfter("body", modalHtml);
      }

      var modal = document.querySelector(".cre-t-26-modal-main");
      if (modal) {
        modal.classList.add("active");
        document.body.classList.add("cre-t-26-freeze");
      }
    }

    function setupCloseEvents() {
      live(".cre-t-26-modal-cross-icon-wrapper, .cre-t-26-overlay", "click", function () {
        setGroup("dismissed");
        hideModal();
      });

      live(".cre-t-26-modal-cta", "click", function () {
        window['optimizely'] = window['optimizely'] || [];
        window['optimizely'].push({
          type: "event",
          eventName: "pay26_-_clicks_on__create_your_free_account__button",
          tags: { revenue: 0, value: 0.00 }
        });

        setGroup("cta");

        var targetBtn = document.querySelector(".pay-header__compact-cta a");
        if (targetBtn) targetBtn.click();
        hideModal();
      });
    }


    function executeModalView() {
      if (getGroup()) return; // already in a group, never show again
      if (getCookie(cookie_name) === "modal-shown") return;

      window['optimizely'] = window['optimizely'] || [];
      window['optimizely'].push({
        type: "event",
        eventName: "pay26_-_modal_fires",
        tags: {
          revenue: 0, // Optional in cents as integer (500 == $5.00)
          value: 0.00 // Optional as float
        }
      });

      // Show modal and set cookie 
      showModal();
      setModalShownCookie();

      if (!window.CRE_EVENT_26) {
        window.CRE_EVENT_26 = true;
        setupCloseEvents();
      }
    }

    /* ==== VARIATION INITIALIZE ==== */
    function init() {
      addClass("body", variation_name);

      // Variation's internal 20s cross-page timer
      var sessionKeyVariation = cookie_name + "-variation-time";
      var sessionValue = sessionStorage.getItem(sessionKeyVariation);

      if (!sessionValue) {
        var triggerTime = new Date().getTime() + VARIATION_DELAY_SECONDS * 1000;
        sessionStorage.setItem(sessionKeyVariation, triggerTime);
      }

      var varInterval = setInterval(function () {
        var currentTime = new Date().getTime();
        var targetTime = parseInt(sessionStorage.getItem(sessionKeyVariation), 10);

        if (currentTime >= targetTime) {
          clearInterval(varInterval);
          executeModalView();
        }
      }, 750);

      if (debug) console.log(variation_name + " initialized - waiting for extra 50s");
    }

    /* Initialise variation */
    waitForElement("body", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}, "dependencies": []}]}]}], "weightDistributions": [{"entityId": "5602310364069888", "endOfRange": 3334}, {"entityId": "6565418192601088", "endOfRange": 6667}, {"entityId": "6194224033431552", "endOfRange": 10000}], "name": "[QA] PAY26 - Sitewide - Getting Started Modal V3 (Mobile)", "bucketingStrategy": null, "experimentMetadata": {"allocationPolicy": "manual", "layerId": "4677274937589760"}, "deployed": false}], "policy": "single_experiment", "viewIds": ["4651278867890176"], "weightDistributions": null, "decisionMetadata": null, "concluded": false}], "groups": [], "audiences": [{"id": "4890433231257600", "name": "Mobile Users", "conditions": ["and", ["or", ["or", {"match": null, "name": null, "type": "device", "value": "iphone"}, {"match": null, "name": null, "type": "device", "value": "mobile"}]]]}, {"id": "5173035429265408", "name": "Prospective Customers (Exclude Recognised Existing Customers)", "conditions": ["and", ["or", ["not", ["or", {"match": "exists", "name": "ajs_user_id", "type": "cookies", "value": null}]]], ["or", ["not", ["or", {"match": "exists", "name": "ajs_group_id", "type": "cookies", "value": null}]]], ["or", ["not", ["or", {"match": "exists", "name": "_ga_J1TTM72DKF", "type": "cookies", "value": null}]]]]}, {"id": "5278072321081344", "name": "CRE_qa", "conditions": ["and", ["or", ["or", {"match": "substring", "name": "cre", "type": "query", "value": "qa"}], ["or", {"match": "exact", "name": null, "type": "ip", "value": "223.233.71.72"}], ["or", {"match": "exact", "name": null, "type": "ip", "value": "223.233.66.91"}], ["or", {"match": "exact", "name": null, "type": "ip", "value": "103.85.243.75"}], ["or", {"match": "exact", "name": "cre", "type": "cookies", "value": "qa"}], ["or", {"match": "substring", "name": null, "type": "campaign", "value": "cre_qa"}]]]}], "listTargetingKeys": [], "visitorAttributes": [], "visitorIdLocator": {"type": "cookie", "name": "MarketingGuid"}, "integrationSettings": [{"id": "contentsquare"}, {"id": "google_analytics_4", "global_is_use_gtm": "on"}], "views": [{"id": "4651278867890176", "category": "other", "apiName": "5421506776268800_pay26__sitewide__getting_started_modal_v3_mob_1", "name": "PAY26 - Sitewide - Getting Started Modal V3 (Mobile)", "staticConditions": ["and", ["or", {"match": "substring", "type": "url", "value": "https://pay.com.au"}], ["not", ["or", {"match": "substring", "type": "url", "value": "https://app.pay.com.au"}, {"match": "substring", "type": "url", "value": "https://id.pay.com.au"}]]], "deactivationEnabled": false, "undoOnDeactivation": false, "tags": [], "activationType": "url_changed"}], "events": [{"id": "4530611814137856", "viewId": null, "name": "PAY05 - How it Works Page > Scroll or Play any Video Testimonial", "category": "other", "apiName": "pay05_-_how_it_works_page___scroll_or_play_any_video_testimonial", "eventType": "custom", "eventFilter": null}, {"id": "4609798755319808", "viewId": null, "name": "Homepage Get Started Click", "category": "other", "apiName": "homepage_get_started_click", "eventType": "custom", "eventFilter": null}, {"id": "4633472159973376", "viewId": null, "name": "PAY19 - Modal fires", "category": "other", "apiName": "pay19_-_modal_fires", "eventType": "custom", "eventFilter": null}, {"id": "4673607958265856", "viewId": null, "name": "Exit Survey - Answered", "category": "other", "apiName": "exit_survey_answered", "eventType": "custom", "eventFilter": null}, {"id": "4686807695097856", "viewId": null, "name": "Make a payment", "category": "other", "apiName": "make_a_payment", "eventType": "custom", "eventFilter": null}, {"id": "4701392527425536", "viewId": null, "name": "Krisflyer Get Started", "category": "other", "apiName": "krisflyer_get_started", "eventType": "custom", "eventFilter": null}, {"id": "4784426436001792", "viewId": null, "name": "Exit Survey - No ABN", "category": "other", "apiName": "exit_survey_no_abn", "eventType": "custom", "eventFilter": null}, {"id": "4813180396896256", "viewId": null, "name": "PAY08 - Clicks on \u201cCreate your free account\u201d button", "category": "other", "apiName": "pay08_-_clicks_on__create_your_free_account__button", "eventType": "custom", "eventFilter": null}, {"id": "4876431681912832", "viewId": null, "name": "Exit Survey - Just Researching", "category": "other", "apiName": "exit_survey_researching", "eventType": "custom", "eventFilter": null}, {"id": "4941278635360256", "viewId": null, "name": "Account_Onboarding", "category": "other", "apiName": "account_onboarding", "eventType": "custom", "eventFilter": null}, {"id": "4985538732621824", "viewId": null, "name": "PAY19 - Clicks on \u201cCreate your free account\u201d button", "category": "other", "apiName": "pay19_-_clicks_on__create_your_free_account__button", "eventType": "custom", "eventFilter": null}, {"id": "4988519895007232", "viewId": null, "name": "GTM: Contact Sales Button Click", "category": "other", "apiName": "gtm__contact_sales_button_click", "eventType": "custom", "eventFilter": null}, {"id": "5279906448277504", "viewId": null, "name": "HIW Get Started", "category": "other", "apiName": "hiw_get_started", "eventType": "custom", "eventFilter": null}, {"id": "5441568857915392", "viewId": null, "name": "account_registration", "category": "other", "apiName": "account_registration", "eventType": "custom", "eventFilter": null}, {"id": "5464142820147200", "viewId": null, "name": "Account Signup", "category": "other", "apiName": "ABN_submit", "eventType": "custom", "eventFilter": null}, {"id": "5567482121945088", "viewId": null, "name": "Exit Survey - Fees Concern", "category": "other", "apiName": "exit_survey_fees", "eventType": "custom", "eventFilter": null}, {"id": "5840615594786816", "viewId": null, "name": "PAY08 - Modal fires", "category": "other", "apiName": "pay08_-_modal_fires", "eventType": "custom", "eventFilter": null}, {"id": "6251881721233408", "viewId": null, "name": "PAY16 - Clicks on any Primary CTA Button", "category": "other", "apiName": "pay16_-_clicks_on_any_primary_cta_button", "eventType": "custom", "eventFilter": null}, {"id": "6296244153221120", "viewId": null, "name": "PAY13 - Clicks on \u201cCreate your free account\u201d button", "category": "other", "apiName": "pay13_-_clicks_on__create_your_free_account__button", "eventType": "custom", "eventFilter": null}, {"id": "6302774980247552", "viewId": null, "name": "Exit Survey - Shown", "category": "other", "apiName": "exit_survey_shown", "eventType": "custom", "eventFilter": null}, {"id": "6428632342593536", "viewId": null, "name": "PAY26 - Clicks on \u201cCreate your free account\u201d button", "category": "other", "apiName": "pay26_-_clicks_on__create_your_free_account__button", "eventType": "custom", "eventFilter": null}, {"id": "6514112084049920", "viewId": null, "name": "AMEX Page Get Started Click", "category": "other", "apiName": "amex_cta_click", "eventType": "custom", "eventFilter": null}, {"id": "6528178091458560", "viewId": null, "name": "Exit Survey - Unclear Product", "category": "other", "apiName": "exit_survey_unclear_product", "eventType": "custom", "eventFilter": null}, {"id": "6530673524080640", "viewId": null, "name": "Signup Funnel Started", "category": "other", "apiName": "sign_up_funnel_entry", "eventType": "custom", "eventFilter": null}, {"id": "6540927039176704", "viewId": null, "name": "PAY26 - Modal fires", "category": "other", "apiName": "pay26_-_modal_fires", "eventType": "custom", "eventFilter": null}, {"id": "6565456260104192", "viewId": null, "name": "PAY13 - Modal fires", "category": "other", "apiName": "pay13_-_modal_fires", "eventType": "custom", "eventFilter": null}, {"id": "6695836334161920", "viewId": null, "name": "Exit Survey - Dismissed", "category": "other", "apiName": "exit_survey_dismissed", "eventType": "custom", "eventFilter": null}], "dimensions": [{"id": "4761514748411904", "name": "User \u2013 Modal Dismissed", "apiName": "User_Modal_Dismissed", "segmentId": null}, {"id": "5289631778865152", "name": "User \u2013 Modal CTA Clicked", "apiName": "User_Modal_CTA_Clicked", "segmentId": null}, {"id": "5709237477703680", "name": "Users who visited the \u201cHow it Works\u201d page", "apiName": "Users_who_visited_the_How_it_Works_page", "segmentId": null}], "projectJS": function(){/**
 * Project JavaScript — Optimizely project 5421506776268800
 * FULL replacement content for Settings → Implementation → Project JavaScript.
 * Companion to optimizely-warmup-skip-bo-v1.js (Warmup Skip BO experiment).
 *
 * Block 1: existing cross-origin visitor sync (pay.com.au ↔ id.pay.com.au).
 *          Already live before this change — keep first, unchanged.
 *
 * Block 2: Warmup Skip (BO) manual-activation trigger. The experiment's Page
 *          (api_name: register_r1_bo_selected) is set to MANUAL activation,
 *          so nobody is bucketed on page load. This block watches R1
 *          (#RegistrationRole) for a "Business owner" pill click and, in the
 *          CAPTURE phase of that click:
 *            1. sets window.__wskip_bo_click = Date.now() — handshake flag;
 *               the variant script reads it to distinguish a click-triggered
 *               activation (activate skip NOW, same tick) from QA
 *               preview/force (fall back to self-arming)
 *            2. pushes { type: 'page', pageName: 'register_r1_bo_selected' }
 *          The snippet processes the push synchronously, so variant code runs
 *          inside the same capture tick — before React's bubble-phase handler
 *          advances the screen. Both arms bucket at this moment: results
 *          denominator = users who selected Business owner, nothing else.
 *
 * 'Warmup Skip Armed' fires when R1 is found — for ALL R1 visitors (both
 * arms + unbucketed), since this runs pre-decision. It is the QA denominator:
 * if BO role clicks in the funnel data vastly exceed Optimizely activations,
 * this listener or the pill match has broken.
 *
 * Pill-match logic (pointer-cursor row walk + <p> label equality) is
 * duplicated in the variant script's watchR1 (rewind re-arm / QA fallback) —
 * update both together.
 *
 * Project JS ships snippet-wide, including pay.com.au marketing pages — the
 * hostname/path guard makes Block 2 a no-op everywhere but /register.
 */

window.optimizely = window.optimizely || [];
window.optimizely.push({
    "type": "waitForOriginSync",
    "canonicalOrigins": [
        "pay.com.au",
        "id.pay.com.au"
    ]
});

(function () {
  'use strict';
  if (window.location.hostname !== 'id.pay.com.au') return;
  if (window.location.pathname.indexOf('/register') !== 0) return;

  var R1_FORM_ID   = 'RegistrationRole';
  var TRIGGER_ROLE = 'Business owner';
  var PAGE_NAME    = 'register_r1_bo_selected';
  var TRIGGER_FLAG = '__wskip_bo_click';
  var LOG          = '[WSKIP-BO-TRIGGER]';

  function normaliseText(str) {
    return (str || '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  }

  // id.pay.com.au has NO window.amplitude (SDK bundled privately in the
  // app — verified 2026-07-21). The Analytics Connector bridge reaches the
  // bundled instance with the app's device_id/session. Global first, then
  // bridge.
  function ampTrack(name, props) {
    var att = 0;
    function attempt() {
      try {
        if (window.amplitude && typeof window.amplitude.track === 'function') {
          window.amplitude.track(name, props);
          return true;
        }
        var inst = window.analyticsConnectorInstances;
        var conn = inst && (inst['$default_instance'] || (inst.get && inst.get('$default_instance')));
        if (conn && conn.eventBridge && typeof conn.eventBridge.logEvent === 'function') {
          conn.eventBridge.logEvent({ eventType: name, eventProperties: props });
          return true;
        }
      } catch (e) { /* silent */ }
      return false;
    }
    if (attempt()) return;
    var iv = setInterval(function () {
      att++;
      if (attempt() || att >= 10) clearInterval(iv);
    }, 500);
  }

  var attempts = 0;
  var timer = setInterval(function () {
    attempts++;
    if (attempts > 300) { clearInterval(timer); return; } // ~30s cap — slow-network React bundles can exceed 10s
    var r1 = document.getElementById(R1_FORM_ID);
    if (!r1) return;
    clearInterval(timer);
    console.log(LOG, 'Armed — R1 found');
    ampTrack('Warmup Skip Armed', { trigger: 'project_js' });

    r1.addEventListener('click', function (e) {
      // Same walk as the variant's watchR1: outermost pointer-cursor
      // ancestor is the pill row; match on the pill's <p> label.
      var el = e.target;
      var row = null;
      while (el && el !== r1) {
        var cs;
        try { cs = window.getComputedStyle(el); } catch (err) { break; }
        if (cs.cursor === 'pointer') row = el;
        el = el.parentElement;
      }
      if (!row) return;

      var ps = row.querySelectorAll('p');
      for (var i = 0; i < ps.length; i++) {
        if (normaliseText(ps[i].textContent) === TRIGGER_ROLE) {
          window[TRIGGER_FLAG] = Date.now();
          window.optimizely = window.optimizely || [];
          window.optimizely.push({ type: 'page', pageName: PAGE_NAME });
          console.log(LOG, 'BO selected — pushed', PAGE_NAME);
          return;
        }
      }
    }, true); // capture phase — bucketing + variant code run before React's handler
  }, 100);
})();
}, "plugins": [function(PluginManager) {
  
  PluginManager.registerAnalyticsTracker('4822291624755200', {
      preRedirectPolicy: 'PERSIST_BEFORE_REDIRECT',
      postRedirectPolicy: 'TRACK_IMMEDIATELY',
      nonRedirectPolicy: 'TRACK_IMMEDIATELY',
      trackLayerDecision: function(decisionData) {
        var extension = decisionData.integrationSettings && decisionData.integrationSettings['4822291624755200'];
        if (!extension) {
          return;
        }
        var campaign = {
          id: decisionData.layerId,
          name: decisionData.layerName,
          policy: decisionData.layerPolicy,
          integrationStringVersion: decisionData.integrationStringVersion,
        };
        var campaignId = campaign.id;
        var experimentId = decisionData.experimentId;
        var variationId = decisionData.variationId;
        var isHoldback = decisionData.isLayerHoldback;
        extension.$fieldDefaults = [{"name":"property_prefix","default_value":"[Optimizely]"},{"name":"send_event","default_value":"y"},{"name":"event_name","default_value":"User in Experiment"},{"name":"instance_name","default_value":""}];
        (function(widg) {
  var i = 0;
  var field;
  for (; i < widg.$fieldDefaults.length; ++i) {
    field = widg.$fieldDefaults[i];
    if (!widg.hasOwnProperty(field.name)) {
      widg[field.name] = field.default_value;
    }
  }
  })(extension);
        // VERSION 1.2.0 - Optimizely Integration working with Amplitude Loader SDK
// Change from v1.1: compatible with both legacy amplitude-js and Amplitude Browser SDK 2.x
//   - Initialization check: accepts _isInitialized (legacy) OR logEvent function (Browser SDK 2.x)
//   - Identify constructor: falls back to instance.Identify when global amplitude.Identify unavailable
//   - Fixes: BAS LP experiment (6296988065464320) had 0% Amplitude tracking due to _isInitialized
//     being undefined on pages running the newer Amplitude Browser SDK

var dataSent = false;
var MAX_ATTEMPTS = 12;
var BASE_DELAY_MS = 500;

function getAmplitudeInstance() {
  if (typeof amplitudeInstance === "undefined") {
    return null;
  }
  return amplitudeInstance;
}

function getCampaignInfo() {
  if (!window.optimizely || !window.optimizely.get("state")) {
    return null;
  }

  var info = window.optimizely
    .get("state")
    .getDecisionObject({ campaignId: campaignId });

  return info || null;
}

function logEvent() {
  var campaignInfo = getCampaignInfo();
  var instance = getAmplitudeInstance();

  if (!campaignInfo || !instance) return false;

  var eventProperties = {
    "[Optimizely Campaign]": campaignInfo.campaign,
    "[Optimizely Experiment]": campaignInfo.experiment,
    "[Optimizely Variation]": campaignInfo.variation,
    "[Optimizely Holdback]": campaignInfo.holdback
  };

  instance.logEvent(extension.event_name, eventProperties);
  return true;
}

function identifyCall() {
  var campaignInfo = getCampaignInfo();
  var instance = getAmplitudeInstance();

  if (!campaignInfo || !instance) return false;

  var propertyName = extension.property_prefix + " " + campaignInfo.experiment;
  var propertyValue = campaignInfo.variation;

  var Ident = (instance && instance.Identify) || amplitude.Identify;
  var identify = new Ident().set(propertyName, propertyValue);
  instance.identify(identify);
  return true;
}

function sendData() {
  if (dataSent) return true;

  var identifyOk = identifyCall();
  if (!identifyOk) return false;

  var eventOk = true;
  if (extension.send_event === "y") {
    eventOk = logEvent();
  }

  if (identifyOk && eventOk) {
    dataSent = true;
  }

  return dataSent;
}

function sendToAmplitude(call) {
  if (dataSent) return;

  var instance = getAmplitudeInstance();

  if (instance && (instance._isInitialized || typeof instance.logEvent === "function")) {
    sendData();
    return;
  }

  if (call >= MAX_ATTEMPTS) {
    return;
  }

  // Exponential backoff: 500ms, 1s, 1.5s, 2s ... capped at 4s
  var delay = Math.min(BASE_DELAY_MS * (call + 1), 4000);
  setTimeout(function () { sendToAmplitude(call + 1); }, delay);
}

sendToAmplitude(0);

      },
      serializeSettings: JSON.stringify,
      deserializeSettings: JSON.parse,
    });
    
}
], "interestGroups": [], "tagGroups": []}});window.optimizelyDataApi.initializeOptimizelyPreview({"projectId": "5421506776268800"});})();