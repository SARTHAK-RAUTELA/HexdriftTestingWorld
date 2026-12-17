(function() {
if (typeof window.convert !== "undefined") return;
window.convert = window.convert || {};
const convertData = Object.assign({"device":{"mobile":false,"tablet":false,"desktop":true},"geo":{"country":"IN","city":"NEWDELHI","continent":"AS","state":"DL"}}, {
logLevel: 4,
useMutationObserver: true,
usePolling: false,
useSPAOptimizations: true,
visitorId: '',
variables: null,
version: '1.7.0',
generatedAt: '2026-12-09T15:39:03.685Z'
});
const convertConfig = {"account_id":"10007679","project":{"id":"10007905","name":"Project #10007905","type":"web","utc_offset":"0","domains":[{"tld":"auk.com","hosts":["auk.com","local.auk.com","se.auk.com"]},{"tld":"auk.no","hosts":["auk.no"]}],"global_javascript":function(convertContext){ 
// CRO Mode (QA Test cookie)
(function () {
  // Utility Functions
  function setCookie(cname, cvalue, exdays) {
    const d = new Date();
    d.setTime(d.getTime() + exdays * 24 * 60 * 60 * 1000); // Convert days to milliseconds
    let expires = "expires=" + d.toUTCString();
    document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
  }

  function getCookie(cname) {
    let name = cname + "=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let cookies = decodedCookie.split(";");
    for (let i = 0; i < cookies.length; i++) {
      let c = cookies[i].trim();
      if (c.indexOf(name) === 0) {
        return c.substring(name.length, c.length);
      }
    }
    return null;
  }

  // Enable or disable QA mode
  function enableQAMode(mode) {
    if (mode === "qa") {
      console.log(`CRO Mode enabled: ${mode}`);
      setCookie("cro_mode", mode, 1); // Set cookie for 1 day
    } else {
      console.log("CRO Mode disabled");
      setCookie("cro_mode", "", -1); // Clear cookie
    }
  }

  // Initialize CRO Mode
  function initCROMode() {
    const urlParams = new URLSearchParams(window.location.search);
    let mode = urlParams.get("cro_mode") || getCookie("cro_mode");
    if (mode === "qa") {
      enableQAMode(mode);
      // console.log("QA Mode Active");
      // Place any QA mode-specific logic here
    } else {
      console.log("QA Mode Inactive");
    }
  }

  // Run the initialization function
  initCROMode();
})();

// AUK17 - custom trigger: run the test only when the user scrolls to the reviews section
(function () {
  try {
    /* main variables */
    var debug = 0; /* set to 1 only while testing */
    var variation_name = "cre-t-17-auk";
    var experienceId = "100053207";
    var pagePath = "/products/auk-mini-2";
    var sectionSelector = "section.Reviews > section";

    /* all Pure helper functions */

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

    /* Activation functions */

    function activateExperiment() {
      if (window.cre_t_17_auk_activated) return;
      window.cre_t_17_auk_activated = true;
      window.test_AUK17_Experiment = 1; /* the JS variable the Convert activation condition checks (= 1) */

      window._conv_q = window._conv_q || [];
      window._conv_q.push(["executeExperiment", experienceId]);

      if (debug) console.log(variation_name + " activated for", experienceId);
    }

    /* the page has a second "section.Reviews" (In the news): pick the one that holds the Trustpilot rating */
    function getReviewsSection() {
      var sectionList = document.querySelectorAll(sectionSelector);
      var sectionIndex;

      for (sectionIndex = 0; sectionIndex < sectionList.length; sectionIndex++) {
        if (sectionList[sectionIndex].querySelector('[aria-label$="out of 5 stars"]')) {
          return sectionList[sectionIndex];
        }
      }
      return null;
    }

    function observeReviewsSection() {
      if (window.cre_t_17_auk_observer_added) return;

      var reviewsSection = getReviewsSection();
      if (!reviewsSection) return;
      window.cre_t_17_auk_observer_added = true;

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              activateExperiment();
              /* activate once, then stop watching */
              observer.disconnect();
            }
          });
        },
        {
          threshold: 0.1 /* fire when 10% of the section is visible */,
        },
      );

      observer.observe(reviewsSection);
    }

    /* Init: product page only, wait until the reviews rating has rendered */
    function init() {
      waitForElement(sectionSelector + ' [aria-label$="out of 5 stars"]', observeReviewsSection, 100, 20000);
    }

    if (window.location.pathname === pagePath) {
      init();
    }
  } catch (e) {
    if (debug) console.log(e, "error in Test" + variation_name);
  }
})();

// AUK15 - custom trigger: run the test only when the user scrolls to the FAQ section
(function () {
  try {
    /* main variables */
    var debug = 0; /* set to 0 before going live */
    var variation_name = "cre-t-15";
    var experienceId = "100053206";
    var pagePath = "/products/auk-mini-2";
    var sectionSelector = ".SenitFaq > section";
    var faqListSelector = 'ul[itemtype="https://schema.org/FAQPage"]';

    /* all Pure helper functions */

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

    /* Activation functions */

    function activateExperiment() {
      if (window.cre_t_15_activated) return;
      window.cre_t_15_activated = true;
      window.test_AUK15_Experiment = 1; /* the JS variable the Convert activation condition checks (= 1) */

      window._conv_q = window._conv_q || [];
      window._conv_q.push(["executeExperiment", experienceId]);

      if (debug) console.log(variation_name + " activated for", experienceId);
    }

    function observeFaqSection() {
      if (window.cre_t_15_observer_added) return;

      var faqSection = document.querySelector(sectionSelector);
      if (!faqSection) return;
      window.cre_t_15_observer_added = true;

      if (debug) console.log(variation_name + " activation: FAQ section found, waiting for scroll", faqSection);

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              if (debug) console.log(variation_name + " activation: FAQ section reached");
              activateExperiment();
              /* activate once, then stop watching */
              observer.disconnect();
            }
          });
        },
        {
          threshold: 0.1 /* fire when 10% of the section is visible */,
        },
      );

      observer.observe(faqSection);
    }

    /* Init: product page only, wait until the FAQ list has rendered */
    function init() {
      if (debug) console.log(variation_name + " activation: script loaded");
      waitForElement(sectionSelector + " " + faqListSelector, observeFaqSection, 100, 20000);
    }

    if (window.location.pathname === pagePath) {
      init();
    }
  } catch (e) {
    if (debug) console.log(e, "error in Test" + variation_name);
  }
})();

// AUK16 - custom trigger: run the test only when the user clicks on the menu button to open the nav menu
(function () {
  try {
    /* main variables */
    var debug = 0; /* set to 0 before going live */
    var variation_name = "cre-t-16";
    var experienceId = "100053212";

    /* all Pure helper functions */



    /* Activation functions */

    function activateExperiment() {
      if (window.cre_t_16_activated) return;
      window.cre_t_16_activated = true;
      window.test_AUK16_Experiment = 1; /* the JS variable the Convert activation condition checks (= 1) */

      window._conv_q = window._conv_q || [];
      window._conv_q.push(["executeExperiment", experienceId]);

      if (debug) console.log(variation_name + " activated for", experienceId);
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


    /* Init: product page only, wait until the FAQ list has rendered */
    function init() {
      if (debug) console.log(variation_name + " activation: script loaded");

      if (!window.cre_t_16_listener_added) {
        window.cre_t_16_listener_added = true;

        live('nav button', 'click', function () {
          activateExperiment();
        });

      }
    }

    init();
  } catch (e) {
    if (debug) console.log(e, "error in Test" + variation_name);
  }
})();



// AUK22 - custom trigger: run the test only when the user scrolls to the section where the buy box is added
// (the "Grow anything that sprouts!" section, the cloned buy box goes right above it)
(function () {
  try {
    /* main variables */
    var debug = 1; /* set to 0 before going live */
    var variation_name = "cre-t-22-auk";
    var experienceId = "100053237";
    var pagePath = "/";
    var sectionSelector = ".shopify-section.SeedsSlider > section";

    /* all Pure helper functions */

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

    /* Activation functions */

    function activateExperiment() {
      if (window.cre_t_22_auk_activated) return;
      window.cre_t_22_auk_activated = true;
      window.test_AUK22_Experiment = 1; /* the JS variable the Convert activation condition checks (= 1) */

      window._conv_q = window._conv_q || [];
      window._conv_q.push(["executeExperiment", experienceId]);

      if (debug) console.log(variation_name + " activated for", experienceId);
    }

    function observeSection() {
      if (window.cre_t_22_auk_observer_added) return;

      var section = document.querySelector(sectionSelector);
      if (!section) return;
      window.cre_t_22_auk_observer_added = true;

      if (debug) console.log(variation_name + " scroll trigger ready");
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              activateExperiment();
              /* activate once, then stop watching */
              observer.disconnect();
            }
          });
        },
        {
          rootMargin: "0px 0px 300px 0px" /* fire 300px before the section reaches the screen, so the top buy box is already in place when it arrives */,
          threshold: 0,
        },
      );

      observer.observe(section);
    }

    /* Init: home page only, wait until the target section has rendered */
    function init() {
      waitForElement(sectionSelector, observeSection, 100, 20000);
    }

    if (window.location.pathname === pagePath) {
      init();
    }
  } catch (e) {
    if (debug) console.log(e, "error in Test" + variation_name);
  }
})();

// auk test 23 

(function() {
  try {
    /* main variables */
    var debug=1;
    var variation_name="cre-t-23-auk";
    var experienceId="100053232";
    var pagePath="/";
    var sectionSelector='.PotSlider section:has(img[src*="Super"])';

    /* all Pure helper functions */

    function waitForElement(selector,trigger,delayInterval=50,delayTimeout=15000) {
      var interval=setInterval(function() {
        if(document&&document.querySelector(selector)&&document.querySelectorAll(selector).length>0) {
          clearInterval(interval);
          trigger();
        }
      },delayInterval);

      setTimeout(function() {
        clearInterval(interval);
      },delayTimeout);
    }

    /* Activation functions */

    function activateExperiment() {
      if(window.cre_t_23_auk_activated)
        return;
      window.cre_t_23_auk_activated=true;
      window.test_AUK23_Experiment=1;
      window._conv_q=window._conv_q||[];
      window._conv_q.push(["executeExperiment",experienceId]);

      if(debug)
        console.log(variation_name+" activated for",experienceId);
    }

    function observeSection() {
      if(window.cre_t_23_auk_observer_added)
        return;

      var section=document.querySelector(sectionSelector);
      if(!section)
        return;
      window.cre_t_23_auk_observer_added=true;

      if(debug)
        console.log(variation_name+" scroll trigger ready");
      var observer=new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          /* also fire if the page loads already scrolled past the section */
          if(entry.isIntersecting||entry.boundingClientRect.top<0) {
            activateExperiment();
            observer.disconnect();
          }
        });
      }
        ,{
          rootMargin: "0px 0px 0px 0px" /* fire only when the "Super easy to use" section actually enters the screen (client: only fire the test when users get to this section) */
          ,
          threshold: 0,
        },);

      observer.observe(section);
    }

    function init() {
      waitForElement(sectionSelector,observeSection,100,20000);
    }

    if(window.location.pathname===pagePath) {
      init();
    }
  } catch(e) {
    if(debug)
      console.log(e,"error in Test"+variation_name);
  }
}
)();
},"settings":{"include_jquery":true,"include_jquery_v1":false,"disable_spa_functionality":false,"do_not_track_referral":false,"allow_crossdomain_tracking":false,"data_anonymization":true,"do_not_track":"OFF","global_privacy_control":"OFF","min_order_value":0,"max_order_value":99999,"version":"2026-12-09T15:32:43+00:00-354","tracking_script":{"current_version":"1.7.0","latest_version":"1.7.0"},"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}},"placeholders":[],"global_javascript_placeholders":[],"integrations":{"google_analytics":{"enabled":false},"kissmetrics":{"enabled":false},"visitor_insights":{"tracking_id":null}}},"custom_domain":null},"experiences":[{"id":"100053111","name":"Test #100053111","type":"a\/b","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100012108"],"site_area":null,"audiences":["10008277"],"goals":["100038346","100038385","100038386","100038368","100038341"],"integrations":[],"variations":[{"id":"1000258000","name":"Var #1000258000","key":null,"status":"running","changes":[{"id":1000153981,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000153982,"type":"customCode","data":{"css":"html body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > legend,\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:not(:has([data-testid^=\"variant-group\"])) {\n  display: none;\n}","js":null}}],"traffic_allocation":25},{"id":"1000258001","name":"Var #1000258001","key":null,"status":"running","changes":[{"id":1000153984,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000153983,"type":"customCode","data":{"css":"html body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > legend,\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:not(:has([data-testid^=\"variant-group\"])) {\n  display: none;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div {\n  gap: 0;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]),\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > div,\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > div > div {\n  display: contents;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label {\n  border: 2px solid #338950;\n  border-bottom: 0;\n  border-radius: 12px 12px 0 0;\n  background: #EAF4EC;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > div > div > div {\n  margin-top: -8px;\n  padding: 0 14px 16px;\n  border: 2px solid #338950;\n  border-top: 0;\n  border-radius: 0 0 12px 12px;\n  background: #EAF4EC;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] [data-testid=\"variant-group-Color\"] {\n  padding: 12px;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.6);\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] [data-testid=\"volume-bonus\"] {\n  margin-top: 12px;\n}\n\n@media (min-width: 768px) {\n  html body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > div > div > div {\n    margin-top: 0;\n    padding: 0 18px 16px 48px;\n  }\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] [data-testid=\"volume-bonus\"] {\n  padding: 12px 16px;\n  border: 0;\n  border-radius: 14px;\n  background: #F8F8F8;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] [data-testid=\"volume-bonus\"] li {\n  background: transparent;\n}","js":null}}],"traffic_allocation":25},{"id":"1000258002","name":"Var #1000258002","key":null,"status":"running","changes":[{"id":1000153986,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000153985,"type":"customCode","data":{"css":"html body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > legend,\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:not(:has([data-testid^=\"variant-group\"])) {\n  display: none;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) {\n  display: grid;\n  grid-template-columns: auto auto auto 1fr;\n  align-items: baseline;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n  box-shadow: none;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label,\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label > span:not([aria-hidden]),\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label > span:not([aria-hidden]) > span,\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label > span:not([aria-hidden]) > span > span:first-child,\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label > span:not([aria-hidden]) > span > span:last-child,\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label > span:not([aria-hidden]) > span > span:first-child > span:first-child,\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label > span:not([aria-hidden]) > span > span:last-child > span:first-child,\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label > span:not([aria-hidden]) > span > span:last-child > span:last-child,\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > div,\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > div > div,\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > div > div > div,\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] [data-testid=\"variant-group-Color\"],\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] [data-testid=\"variant-group-Color\"] > div {\n  display: contents;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label > span[aria-hidden],\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label > span:not([aria-hidden]) > span > span:first-child > span:first-child > span:first-child,\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label > span:not([aria-hidden]) > span > span:first-child > span:last-child,\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label > span:not([aria-hidden]) > span > span:last-child > span:first-child > span {\n  display: none;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] [data-testid=\"variant-group-Color\"] > span {\n  grid-column: 1 \/ -1;\n  grid-row: 1;\n  padding: 0 0 10px;\n  font-size: 0;\n  line-height: 0;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] [data-testid=\"variant-group-Color\"] > span::before {\n  content: \"Choose color\";\n  font-size: 15px;\n  line-height: 21px;\n  font-weight: 600;\n  color: #222;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] [data-testid=\"variant-group-Color\"] > div > div:first-child {\n  grid-column: 1 \/ -1;\n  grid-row: 2;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] [data-testid=\"variant-group-Color\"] label {\n  width: 50px;\n  height: 50px;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] [data-testid=\"variant-group-Color\"] > div > div:last-child {\n  grid-column: 1;\n  grid-row: 3;\n  margin-top: 16px;\n  font-size: 16px;\n  line-height: 24px;\n  color: #222;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label > span:not([aria-hidden]) > span > span:last-child > span:first-child > strong {\n  grid-column: 2;\n  grid-row: 3;\n  margin-top: 16px;\n  padding-left: 6px;\n  color: #222;\n  font-size: 16px;\n  line-height: 24px;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label > span:not([aria-hidden]) > span > span:last-child > span:first-child > strong::before {\n  content: \"- \";\n  font-weight: 400;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label > span:not([aria-hidden]) > span > span:last-child > span:last-child > s {\n  grid-column: 3;\n  grid-row: 3;\n  margin: 16px 0 0 6px;\n  font-size: 14px;\n  line-height: 24px;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label > span:not([aria-hidden]) > span > span:first-child > span:first-child > span:last-child {\n  grid-column: 4;\n  grid-row: 3;\n  justify-self: start;\n  margin: 16px 0 0 10px;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > div > div > section[data-testid=\"volume-bonus\"] {\n  grid-column: 1 \/ -1;\n  grid-row: 5;\n  margin-top: 20px;\n}\n\n@media (max-width: 767px) {\n  html body#auk-mini-2 [data-testid=\"volume-offer\"] > fieldset > div > div:has([data-testid^=\"variant-group\"]) > label > span:not([aria-hidden]) > span > span:first-child > span:first-child > span:last-child {\n    grid-column: 1 \/ -1;\n    grid-row: 4;\n    margin: 10px 0 0;\n  }\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] [data-testid=\"volume-bonus\"] {\n  padding: 12px 16px;\n  border: 0;\n  border-radius: 14px;\n  background: #F8F8F8;\n}\n\nhtml body#auk-mini-2 [data-testid=\"volume-offer\"] [data-testid=\"volume-bonus\"] li {\n  background: transparent;\n}","js":null}}],"traffic_allocation":25},{"id":"1000258003","name":"Var #1000258003","key":null,"status":"running","changes":[],"traffic_allocation":25}]},{"id":"100053178","name":"Test #100053178","type":"a\/b","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100012161"],"site_area":null,"audiences":[],"goals":["100038346","100038340","100038341","100038342","100038368","100038386","100038385","100038349","100038348","100038483","100038369","100038411"],"integrations":[],"variations":[{"id":"1000258143","name":"Var #1000258143","key":null,"status":"running","changes":[],"traffic_allocation":33.3333},{"id":"1000258144","name":"Var #1000258144","key":null,"status":"running","changes":[{"id":1000154152,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000154151,"type":"customCode","data":{"css":"body.cre-t-8 .cre-t-8-module,\nbody.cre-t-8 .cre-t-8-dialog {\n  font-family: \"Arizona Sans\", sans-serif;\n  color: #3a3a3a;\n  box-sizing: border-box\n}\n\nbody.cre-t-8 .cre-t-8-module *,\nbody.cre-t-8 .cre-t-8-dialog * {\n  box-sizing: border-box\n}\n\nbody.cre-t-8 .cre-t-8-module {\n  display: block;\n  width: 100%;\n  flex: 0 0 auto;\n  margin: 16px 0;\n  padding: 20px;\n  border-radius: 12px;\n  background: #f6f8f5;\n  font-size: 15px;\n  line-height: 1.5;\n  text-align: left\n}\n\nbody.cre-t-8 .cre-t-8-module p {\n  margin: 0\n}\n\nbody.cre-t-8 .cre-t-8-module .cre-t-8-heading {\n  font-size: inherit;\n  line-height: inherit;\n  font-weight: 700;\n  margin: 0 0 6px\n}\n\nbody.cre-t-8 .cre-t-8-module .cre-t-8-review {\n  margin-top: 10px\n}\n\nbody.cre-t-8 .cre-t-8-module .cre-t-8-stars {\n  color: #338951;\n  white-space: nowrap;\n  letter-spacing: 0;\n  font-size: 15px\n}\n\nbody.cre-t-8 .cre-t-8-module .cre-t-8-author {\n  white-space: nowrap\n}\n\nbody.cre-t-8 .cre-t-8-module .cre-t-8-link {\n  appearance: none;\n  background: none;\n  border: 0;\n  border-radius: 0;\n  padding: 0;\n  margin: 10px 0 0;\n  color: #225d3a;\n  font: inherit;\n  line-height: inherit;\n  font-weight: 400;\n  text-decoration: underline;\n  text-underline-offset: 3px;\n  cursor: pointer;\n  text-align: left\n}\n\nbody.cre-t-8 .cre-t-8-module .cre-t-8-link:hover {\n  color: #338951\n}\n\nbody.cre-t-8 .cre-t-8-dialog {\n  position: fixed;\n  inset: 0;\n  margin: auto;\n  width: 620px;\n  max-width: calc(100vw - 32px);\n  max-height: calc(100dvh - 32px);\n  padding: 0;\n  border: 0;\n  border-radius: 12px;\n  background: #fff;\n  overflow: visible;\n  box-shadow: none;\n  font-size: 16px;\n  line-height: 1.5\n}\n\nbody.cre-t-8 .cre-t-8-dialog:not([open]) {\n  display: none\n}\n\nbody.cre-t-8 .cre-t-8-dialog::backdrop {\n  background: rgba(229, 231, 235, .70)\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-content {\n  padding: 32px 24px 24px;\n  max-height: calc(100dvh - 32px);\n  overflow: auto;\n  overscroll-behavior: contain;\n  border-radius: inherit\n}\n\nbody.cre-t-8 .cre-t-8-dialog h2 {\n  font-family: \"Arizona Flare\", serif;\n  font-size: 28px;\n  line-height: 1.1;\n  font-weight: 400;\n  letter-spacing: 0;\n  text-align: center;\n  margin: 0 16px 12px;\n  color: #3a3a3a\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-intro {\n  font-size: 15px;\n  line-height: 1.4;\n  text-align: center;\n  margin: 0 0 16px\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-photo {\n  display: block;\n  width: 100%;\n  height: clamp(88px, 16dvh, 128px);\n  object-fit: cover;\n  object-position: 50% 38%;\n  border-radius: 8px;\n  margin: 0 0 16px\n}\n\nbody.cre-t-8 .cre-t-8-dialog table {\n  width: 100%;\n  table-layout: fixed;\n  border-collapse: separate;\n  border-spacing: 0;\n  border: 1px solid #dce2d9;\n  border-radius: 8px;\n  overflow: hidden;\n  font-size: 13px;\n  line-height: 1.35;\n  color: #3a3a3a;\n  margin: 0\n}\n\nbody.cre-t-8 .cre-t-8-dialog th,\nbody.cre-t-8 .cre-t-8-dialog td {\n  padding: 10px 8px;\n  text-align: left;\n  vertical-align: middle;\n  border: 0;\n  border-bottom: 1px solid #dce2d9;\n  overflow-wrap: normal;\n  word-break: normal;\n  font-weight: 400\n}\n\nbody.cre-t-8 .cre-t-8-dialog thead th {\n  font-weight: 600;\n  background: #f5f5f2\n}\n\nbody.cre-t-8 .cre-t-8-dialog th:first-child {\n  width: 50%\n}\n\nbody.cre-t-8 .cre-t-8-dialog th.cre-t-8-hl,\nbody.cre-t-8 .cre-t-8-dialog td.cre-t-8-hl {\n  background: #edf3e9\n}\n\nbody.cre-t-8 .cre-t-8-dialog tbody tr:last-child th,\nbody.cre-t-8 .cre-t-8-dialog tbody tr:last-child td {\n  border-bottom: 0\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-note {\n  font-size: 12px;\n  line-height: 1.4;\n  margin: 12px 0 18px;\n  color: #60665f\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-dismiss {\n  display: block;\n  appearance: none;\n  min-height: 44px;\n  margin: 0 auto;\n  padding: 11px 28px;\n  border: 0;\n  border-radius: 9999px;\n  background: #338951;\n  color: #fff;\n  font-family: \"Arizona Sans\", sans-serif;\n  font-size: 15px;\n  line-height: 22px;\n  font-weight: 600;\n  cursor: pointer\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-dismiss:hover,\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-close:hover {\n  background: #287341\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-close {\n  position: absolute;\n  z-index: 2;\n  right: 0;\n  top: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  padding: 12px;\n  border: 0;\n  border-radius: 0 12px 0 6px;\n  background: #338951;\n  color: white;\n  cursor: pointer;\n  line-height: 1\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-close svg {\n  display: block;\n  width: 16px;\n  height: 16px;\n  fill: currentColor\n}\n\nbody.cre-t-8 .cre-t-8-module button:focus-visible,\nbody.cre-t-8 .cre-t-8-dialog button:focus-visible {\n  outline: 2px solid #225d3a;\n  outline-offset: 4px\n}\n\n@media(min-width:640px) {\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-content {\n    padding: 36px\n  }\n\n  body.cre-t-8 .cre-t-8-dialog h2 {\n    font-size: 36px;\n    margin-bottom: 14px\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-intro {\n    font-size: 16px\n  }\n\n  body.cre-t-8 .cre-t-8-dialog table {\n    font-size: 15px\n  }\n\n  body.cre-t-8 .cre-t-8-dialog th,\n  body.cre-t-8 .cre-t-8-dialog td {\n    padding: 13px 12px\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-note {\n    font-size: 13px\n  }\n}\n\n@media(min-width:1024px) {\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-close {\n    right: -20px;\n    top: -20px;\n    border-radius: 50%\n  }\n}\n\n\/* short phones (e.g. iPhone SE): tighter spacing, smaller photo and table so the modal fits *\/\n@media (max-height: 700px) and (max-width: 639px) {\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-content {\n    padding: 40px 18px 18px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog h2 {\n    font-size: 26px;\n    margin: 0 16px 8px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-intro {\n    font-size: 14px;\n    margin-bottom: 10px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-photo {\n    height: 64px;\n    margin-bottom: 10px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog table {\n    font-size: 12.5px;\n    line-height: 1.3;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog th,\n  body.cre-t-8 .cre-t-8-dialog td {\n    padding: 6px 6px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-note {\n    font-size: 11.5px;\n    margin: 8px 0 12px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-dismiss {\n    min-height: 40px;\n    padding: 8px 24px;\n  }\n}\n\n@media (max-height: 600px) and (max-width: 639px) {\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-content {\n    padding: 38px 16px 14px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog h2 {\n    font-size: 24px;\n    margin-bottom: 6px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-photo {\n    height: 48px;\n    margin-bottom: 8px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog th,\n  body.cre-t-8 .cre-t-8-dialog td {\n    padding: 5px 5px;\n  }\n}\n\nbody.cre-t-8 .cre-t-8-module--gapped {\n  margin: 0;\n}\n\nbody.cre-t-8 .cre-t-8-sr {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  overflow: hidden;\n  clip-path: inset(50%);\n}\n\n\/* scroll lock while the native modal is open (keeps the scrollbar gutter, so no layout shift) *\/\nhtml:has(body.cre-t-8 .cre-t-8-dialog[open]) {\n  overflow: hidden;\n  scrollbar-gutter: stable;\n}\n\n.cre-t-8-dialog table {\n  width: 100%;\n  table-layout: fixed;\n}\n\n.cre-t-8-dialog table th,\n.cre-t-8-dialog table td {\n  width: 50%;\n}","js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-8";
    var page_path = /\/products\/auk-mini-2\/?$/i;
    var anchorSelector = ".ProductBlock button[data-testid='add-to-cart']";

    var moduleHTML =
      '<section class="' + variation_name + '-module" aria-label="Fresh herbs, less waste">' +
      '<p class="' + variation_name + '-heading">Stop throwing out half-used herbs.</p>' +
      "<p>Cut just what you need. The rest stays fresh on the plant until next time.</p>" +
      '<p class="' + variation_name + '-review"><span class="' + variation_name + '-stars" aria-label="5 out of 5 stars">★★★★★</span> “No wasted money on supermarket herbs which are only briefly at their best.” <span class="' + variation_name + '-author">— Abbe, Trustpilot</span></p>' +
      '<button type="button" class="' + variation_name + '-link" aria-haspopup="dialog" aria-controls="' + variation_name + '-dialog">Compare with supermarket herbs</button>' +
      "</section>";

    var dialogHTML =
      '<dialog class="' + variation_name + '-dialog" id="' + variation_name + '-dialog" aria-labelledby="' + variation_name + '-title" aria-describedby="' + variation_name + '-intro">' +
      '<button type="button" class="' + variation_name + '-close" aria-label="Close comparison"><svg viewBox="0 0 16.8 16.8" aria-hidden="true"><path d="M16.8 1.5L15.4.1 8.4 7l-7-7L0 1.4l7 7-7 7 1.4 1.4 7-7 7 7 1.4-1.4-7-7z"/></svg></button>' +
      '<div class="' + variation_name + '-content">' +
      '<h2 id="' + variation_name + '-title">Enjoy months of fresh herbs</h2>' +
      '<p id="' + variation_name + '-intro" class="' + variation_name + '-intro">Pick a little for tonight. Leave the rest growing for another meal.</p>' +
      '<img class="' + variation_name + '-photo" src="https://cdn.shopify.com/s/files/1/0623/6694/1430/files/Gallery_always_within_reach.jpg?v=1785340637&amp;width=1400" alt="Picking fresh herbs from an Auk garden beside a prepared meal" loading="eager" decoding="async">' +
'<table aria-label="Auk Mini 2 compared with cut supermarket herbs">' +
'<thead><tr><th scope="col" class="' + variation_name + '-hl">Auk herbs</th><th scope="col">Supermarket herbs</th></tr></thead>' +
"<tbody>" +
'<tr><td class="' + variation_name + '-hl">Always fresh, always available</td><td>Wilting in the fridge</td></tr>' +
'<tr><td class="' + variation_name + '-hl">Unlimited selection</td><td>Only what\'s in stock</td></tr>' +
'<tr><td class="' + variation_name + '-hl">100% clean, home-grown</td><td>Mass-farmed, far away</td></tr>' +
'<tr><td class="' + variation_name + '-hl">Zero miles travelled</td><td>Shipped & stored for days</td></tr>' +
'<tr><td class="' + variation_name + '-hl">Zero waste</td><td>Packed in plastic</td></tr>' +
"</tbody></table>" +
      //'<p class="' + variation_name + '-note">&nbsp;</p>' +
      '<button type="button" class="' + variation_name + '-dismiss" style="margin-top: 24px;">Okay, got it</button>' +
      "</div></dialog>";

    var downOutside = false;

    /* all Pure helper functions */

    function waitForElement(selector, trigger, delayInterval = 50, delayTimeout = 15000) {
      var interval = setInterval(function () {
        if (document && document.querySelector(selector) && document.querySelectorAll(selector).length > 0) {
          clearInterval(interval);
          trigger(document.querySelector(selector));
        }
      }, delayInterval);

      setTimeout(function () {
        clearInterval(interval);
      }, delayTimeout);
    }

    function live(selector, event, callback, context = document) {
      const addEvent = (el, type, handler) => {
        el.addEventListener(type, handler);
      };

      const liveHandler = e => {
        const el = e.target && e.target.closest ? e.target.closest(selector) : null;

        if (el && el !== context) {
          callback.call(el, e);
        }
      };

      addEvent(context, event, liveHandler);
    }

    /* Variation functions */

    /* purchase container = nearest ancestor of the ATC button that also holds the order total */
    function findAnchor(button) {
      var root = document.querySelector(".ProductBlock");
      var node = button.parentElement;
      for (var depth = 0; node && depth < 5; depth++) {
        if (node.querySelector("[data-testid='order-total']")) return node;
        if (node === root) break;
        node = node.parentElement;
      }
      return null;
    }

    function addModule(button) {
      if (!page_path.test(window.location.pathname)) return;

      var anchor = findAnchor(button);
      if (!anchor) return;

      if (!document.querySelector("." + variation_name + "-module")) {
        anchor.insertAdjacentHTML("afterend", moduleHTML);
      }

      var module = document.querySelector("." + variation_name + "-module");
      var rowGap = parseFloat(window.getComputedStyle(module.parentElement).rowGap) || 0;
      module.classList.toggle(variation_name + "-module--gapped", rowGap >= 12);
    }

    function addDialog() {
      if (!document.querySelector("." + variation_name + "-dialog")) {
        document.body.insertAdjacentHTML("beforeend", dialogHTML);
      }
    }

    function isOutside(event, dialog) {
      var r = dialog.getBoundingClientRect();
      return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
    }

    function closeDialog() {
      var dialog = document.querySelector("." + variation_name + "-dialog");
      if (dialog && dialog.open) dialog.close();
      downOutside = false;
    }

    function eventHandler() {
      live("." + variation_name + "-link", "click", function () {
        var dialog = document.querySelector("." + variation_name + "-dialog");
        if (dialog && !dialog.open && typeof dialog.showModal === "function") dialog.showModal();
      });
      live("." + variation_name + "-close, ." + variation_name + "-dismiss", "click", closeDialog);
      live("." + variation_name + "-dialog", "pointerdown", function (e) {
        downOutside = e.target === this && isOutside(e, this);
      });
      live("." + variation_name + "-dialog", "click", function (e) {
        if (downOutside && e.target === this && isOutside(e, this)) closeDialog();
        downOutside = false;
      });
    }

    /* Variation Init */
    function init(button) {
      document.body.classList.add(variation_name);
      addDialog();
      addModule(button);

      if (!window.cre_t_8_events) {
        eventHandler();
        window.cre_t_8_events = true;
      }
    }

    /* Initialise variation */
    waitForElement(anchorSelector, init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":33.3333},{"id":"1000258145","name":"Var #1000258145","key":null,"status":"running","changes":[{"id":1000154154,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000154153,"type":"customCode","data":{"css":"body.cre-t-8 .cre-t-8-module,\nbody.cre-t-8 .cre-t-8-dialog {\n  font-family: \"Arizona Sans\", sans-serif;\n  color: #3a3a3a;\n  box-sizing: border-box;\n}\n\nbody.cre-t-8 .cre-t-8-module *,\nbody.cre-t-8 .cre-t-8-dialog * {\n  box-sizing: border-box;\n}\n\nbody.cre-t-8 .cre-t-8-module {\n  display: block;\n  width: 100%;\n  flex: 0 0 auto;\n  margin: 16px 0;\n  padding: 20px;\n  border-radius: 12px;\n  background: #f6f8f5;\n  font-size: 15px;\n  line-height: 1.5;\n  text-align: left;\n}\n\nbody.cre-t-8 .cre-t-8-module--gapped {\n  margin: 0;\n}\n\nbody.cre-t-8 .cre-t-8-module p {\n  margin: 0;\n}\n\nbody.cre-t-8 .cre-t-8-module .cre-t-8-heading {\n  font-size: inherit;\n  line-height: inherit;\n  font-weight: 700;\n  margin: 0 0 6px;\n}\n\nbody.cre-t-8 .cre-t-8-module .cre-t-8-review {\n  margin-top: 10px;\n}\n\nbody.cre-t-8 .cre-t-8-module .cre-t-8-stars {\n  color: #338951;\n  white-space: nowrap;\n  letter-spacing: 0;\n  font-size: 15px;\n}\n\nbody.cre-t-8 .cre-t-8-module .cre-t-8-author {\n  white-space: nowrap;\n}\n\nbody.cre-t-8 .cre-t-8-module .cre-t-8-link {\n  appearance: none;\n  background: none;\n  border: 0;\n  border-radius: 0;\n  padding: 0;\n  margin: 10px 0 0;\n  color: #225d3a;\n  font: inherit;\n  line-height: inherit;\n  font-weight: 400;\n  text-decoration: underline;\n  text-underline-offset: 3px;\n  cursor: pointer;\n  text-align: left;\n}\n\nbody.cre-t-8 .cre-t-8-module .cre-t-8-link:hover {\n  color: #338951;\n}\n\nbody.cre-t-8 .cre-t-8-dialog {\n  position: fixed;\n  inset: 0;\n  margin: auto;\n  width: 620px;\n  max-width: calc(100vw - 32px);\n  max-height: calc(100dvh - 32px);\n  padding: 0;\n  border: 0;\n  border-radius: 12px;\n  background: #fff;\n  overflow: visible;\n  box-shadow: none;\n  font-size: 16px;\n  line-height: 1.5;\n}\n\nbody.cre-t-8 .cre-t-8-dialog:not([open]) {\n  display: none;\n}\n\nbody.cre-t-8 .cre-t-8-dialog::backdrop {\n  background: rgba(229, 231, 235, 0.7);\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-content {\n  padding: 36px 24px 30px;\n  max-height: calc(100dvh - 32px);\n  overflow: auto;\n  overscroll-behavior: contain;\n  border-radius: inherit;\n}\n\nbody.cre-t-8 .cre-t-8-dialog h2 {\n  font-family: \"Arizona Flare\", serif;\n  font-size: 28px;\n  line-height: 1.1;\n  font-weight: 400;\n  letter-spacing: 0;\n  text-align: center;\n  margin: 0 16px 16px;\n  color: #3a3a3a;\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-images {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n  margin: 0 0 20px;\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-images img {\n  display: block;\n  width: 100%;\n  height: clamp(100px, 16dvh, 140px);\n  object-fit: cover;\n  border-radius: 8px;\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-img--interior {\n  object-position: 48% 65%;\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-img--finish {\n  object-position: 45% 60%;\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-points {\n  display: block;\n  margin: 0 0 24px;\n  text-align: center;\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-point {\n  position: relative;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-point + .cre-t-8-point {\n  margin-top: 20px;\n  padding-top: 21px;\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-point + .cre-t-8-point::before {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: 50%;\n  transform: translateX(-50%);\n  width: 32px;\n  height: 1px;\n  background: #a7c5af;\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-points h3 {\n  display: block;\n  font-family: \"Arizona Sans\", sans-serif;\n  font-size: 17px;\n  line-height: 1.35;\n  font-weight: 700;\n  letter-spacing: 0;\n  color: #3a3a3a;\n  margin: 0 0 8px;\n  text-align: center;\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-points p {\n  font-size: 15px;\n  line-height: 1.4;\n  margin: 0;\n  text-align: center;\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-dismiss {\n  display: block;\n  appearance: none;\n  min-height: 44px;\n  margin: 0 auto;\n  padding: 11px 28px;\n  border: 0;\n  border-radius: 9999px;\n  background: #338951;\n  color: #fff;\n  font-family: \"Arizona Sans\", sans-serif;\n  font-size: 15px;\n  line-height: 22px;\n  font-weight: 600;\n  cursor: pointer;\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-dismiss:hover,\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-close:hover {\n  background: #287341;\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-close {\n  position: absolute;\n  z-index: 2;\n  right: 0;\n  top: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  padding: 12px;\n  border: 0;\n  border-radius: 0 12px 0 6px;\n  background: #338951;\n  color: white;\n  cursor: pointer;\n  line-height: 1;\n}\n\nbody.cre-t-8 .cre-t-8-dialog .cre-t-8-close svg {\n  display: block;\n  width: 16px;\n  height: 16px;\n  fill: currentColor;\n}\n\nbody.cre-t-8 .cre-t-8-module button:focus-visible,\nbody.cre-t-8 .cre-t-8-dialog button:focus-visible {\n  outline: 2px solid #225d3a;\n  outline-offset: 4px;\n}\n\n@media (min-width: 640px) {\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-content {\n    padding: 40px 36px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog h2 {\n    font-size: 36px;\n  }\n}\n\n@media (min-width: 1024px) {\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-close {\n    right: -20px;\n    top: -20px;\n    border-radius: 50%;\n  }\n}\n\n\/* short phones (e.g. iPhone SE): tighter spacing and smaller images so the modal fits *\/\n@media (max-height: 700px) and (max-width: 639px) {\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-content {\n    padding: 42px 18px 18px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog h2 {\n    font-size: 26px;\n    margin: 0 16px 10px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-images {\n    margin-bottom: 12px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-images img {\n    height: 64px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-points {\n    margin-bottom: 14px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-point + .cre-t-8-point {\n    margin-top: 12px;\n    padding-top: 13px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-points h3 {\n    font-size: 16px;\n    margin-bottom: 4px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-points p {\n    font-size: 14px;\n    line-height: 1.35;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-dismiss {\n    min-height: 40px;\n    padding: 8px 24px;\n  }\n}\n\n@media (max-height: 600px) and (max-width: 639px) {\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-content {\n    padding: 40px 16px 12px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog h2 {\n    font-size: 24px;\n    margin-bottom: 6px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-images img {\n    height: 36px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-points {\n    margin-bottom: 10px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-point + .cre-t-8-point {\n    margin-top: 10px;\n    padding-top: 11px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-points h3 {\n    font-size: 15px;\n    margin-bottom: 3px;\n  }\n\n  body.cre-t-8 .cre-t-8-dialog .cre-t-8-points p {\n    font-size: 13px;\n  }\n}\n\n\/* scroll lock while the native modal is open (keeps the scrollbar gutter, so no layout shift) *\/\nhtml:has(body.cre-t-8 .cre-t-8-dialog[open]) {\n  overflow: hidden;\n  scrollbar-gutter: stable;\n}","js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-8";
    var page_path = /\/products\/auk-mini-2\/?$/i;
    var anchorSelector = ".ProductBlock button[data-testid='add-to-cart']";

    var moduleHTML =
      '<section class="' + variation_name + '-module" aria-label="Long-term ownership value">' +
      '<p class="' + variation_name + '-heading">Built for years of growing</p>' +
      "<p>FSD-certified European wood. Aluminium grow light. 3-year warranty. Grow any seeds, no subscription needed.</p>" +
      '<p class="' + variation_name + '-review"><span class="' + variation_name + '-stars" aria-label="5 out of 5 stars">★★★★★</span> “It’s worth every penny. The quality is excellent.” <span class="' + variation_name + '-author">— Lisa Dyson, Trustpilot</span></p>' +
      '<button type="button" class="' + variation_name + '-link" aria-haspopup="dialog" aria-controls="' + variation_name + '-dialog">Why it’s worth it</button>' +
      "</section>";

    var points = [
      ["quality", "Designed in Norway, made in Europe.", "Award-winning Scandinavian design with FSC-certified European wood, an aluminium grow light, flush-fitting supports and a braided power cable."],
      ["warranty", "Backed for 3 years", "3-year warranty against manufacturing defects. Try it at home for 100 days, with free returns if it’s not for you."],
      ["seeds", "Your seeds. Your choice.", "Grow with Auk seeds or ordinary seed packets. No proprietary pods. No subscription required."],
    ];

    function buildPoints() {
      return points
        .map(function (p) {
          return '<section class="' + variation_name + '-point" aria-labelledby="' + variation_name + "-" + p[0] + '"><h3 id="' + variation_name + "-" + p[0] + '">' + p[1] + "</h3><p>" + p[2] + "</p></section>";
        })
        .join("");
    }

    var dialogHTML =
      '<dialog class="' + variation_name + '-dialog" id="' + variation_name + '-dialog" aria-labelledby="' + variation_name + '-title">' +
      '<button type="button" class="' + variation_name + '-close" aria-label="Close value details"><svg viewBox="0 0 16.8 16.8" aria-hidden="true"><path d="M16.8 1.5L15.4.1 8.4 7l-7-7L0 1.4l7 7-7 7 1.4 1.4 7-7 7 7 1.4-1.4-7-7z"/></svg></button>' +
      '<div class="' + variation_name + '-content">' +
      '<h2 id="' + variation_name + '-title">Built to last a lifetime</h2>' +
      '<div class="' + variation_name + '-images">' +
      '<img class="' + variation_name + '-img--interior" src="https://cdn.shopify.com/s/files/1/0623/6694/1430/files/Gallery_walnut.jpg?v=1795376167&amp;width=1400" alt="Auk Mini 2 integrated into a kitchen interior" loading="eager" decoding="async">' +
      '<img class="' + variation_name + '-img--finish" src="https://cdn.shopify.com/s/files/1/0623/6694/1430/files/cream-3.jpg?v=1776700458&amp;width=1400" alt="Close-up of the oak finish, rounded base and wooden support" loading="eager" decoding="async">' +
      "</div>" +
      '<div class="' + variation_name + '-points">' + buildPoints() + "</div>" +
      '<button type="button" class="' + variation_name + '-dismiss">Okay, got it</button>' +
      "</div></dialog>";

    var downOutside = false;

    /* all Pure helper functions */

    function waitForElement(selector, trigger, delayInterval = 50, delayTimeout = 15000) {
      var interval = setInterval(function () {
        if (document && document.querySelector(selector) && document.querySelectorAll(selector).length > 0) {
          clearInterval(interval);
          trigger(document.querySelector(selector));
        }
      }, delayInterval);

      setTimeout(function () {
        clearInterval(interval);
      }, delayTimeout);
    }

    function live(selector, event, callback, context = document) {
      const addEvent = (el, type, handler) => {
        el.addEventListener(type, handler);
      };

      const liveHandler = e => {
        const el = e.target && e.target.closest ? e.target.closest(selector) : null;

        if (el && el !== context) {
          callback.call(el, e);
        }
      };

      addEvent(context, event, liveHandler);
    }

    /* Variation functions */

    /* purchase container = nearest ancestor of the ATC button that also holds the order total */
    function findAnchor(button) {
      var root = document.querySelector(".ProductBlock");
      var node = button.parentElement;
      for (var depth = 0; node && depth < 5; depth++) {
        if (node.querySelector("[data-testid='order-total']")) return node;
        if (node === root) break;
        node = node.parentElement;
      }
      return null;
    }

    function addModule(button) {
      if (!page_path.test(window.location.pathname)) return;

      var anchor = findAnchor(button);
      if (!anchor) return;

      if (!document.querySelector("." + variation_name + "-module")) {
        anchor.insertAdjacentHTML("afterend", moduleHTML);
      }

      var module = document.querySelector("." + variation_name + "-module");
      var rowGap = parseFloat(window.getComputedStyle(module.parentElement).rowGap) || 0;
      module.classList.toggle(variation_name + "-module--gapped", rowGap >= 12);
    }

    function addDialog() {
      if (!document.querySelector("." + variation_name + "-dialog")) {
        document.body.insertAdjacentHTML("beforeend", dialogHTML);
      }
    }

    function isOutside(event, dialog) {
      var r = dialog.getBoundingClientRect();
      return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
    }

    function closeDialog() {
      var dialog = document.querySelector("." + variation_name + "-dialog");
      if (dialog && dialog.open) dialog.close();
      downOutside = false;
    }

    function eventHandler() {
      live("." + variation_name + "-link", "click", function () {
        var dialog = document.querySelector("." + variation_name + "-dialog");
        if (dialog && !dialog.open && typeof dialog.showModal === "function") dialog.showModal();
      });
      live("." + variation_name + "-close, ." + variation_name + "-dismiss", "click", closeDialog);
      live("." + variation_name + "-dialog", "pointerdown", function (e) {
        downOutside = e.target === this && isOutside(e, this);
      });
      live("." + variation_name + "-dialog", "click", function (e) {
        if (downOutside && e.target === this && isOutside(e, this)) closeDialog();
        downOutside = false;
      });
    }

    /* Variation Init */
    function init(button) {
      document.body.classList.add(variation_name);
      addDialog();
      addModule(button);

      if (!window.cre_t_8_events) {
        eventHandler();
        window.cre_t_8_events = true;
      }
    }

    /* Initialise variation */
    waitForElement(anchorSelector, init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":33.3334}]},{"id":"100053206","name":"Test #100053206","type":"a\/b","status":"active","global_js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 0; /* set to 0 before going live */
    var variation_name = "cre-t-15";

    /* Convert goal IDs */
    var goalIds = {
      "AUK15 - Open any FAQ": "100038510",
      "AUK15 - Open What can I grow? FAQ": "100038513",
      "AUK15 - Open How easy is it to get started? FAQ": "100038514",
      "AUK15 - Open What's included with my Auk? FAQ": "100038515",
      "AUK15 - Open When can I start harvesting? FAQ": "100038516",
      "AUK15 - Open Where can I place my Auk? FAQ": "100038517",
      "AUK15 - Open Can I adjust the grow light? FAQ": "100038518",
      "AUK15 - Open How often do I need to refill the water? FAQ": "100038519",
      "AUK15 - Open How much maintenance does it need? FAQ": "100038520",
      "AUK15 - Open How do I keep my plants healthy? FAQ": "100038521",
      "AUK15 - Open Do I need to buy Auk seeds and supplies? FAQ": "100038522",
      "AUK15 - Open How is the Auk powered? FAQ": "100038523",
      "AUK15 - Open Shipping and delivery FAQ": "100038524",
      "AUK15 - Open What's the return policy? FAQ": "100038525",
      "AUK15 - Open Buying as a gift? FAQ": "100038526",
    };

    /* Goal functions */

    function trackGoal(goalName) {
      var goalId = goalIds[goalName];

      if (debug) console.log(variation_name + " goal fired:", goalName, goalId || "(no goal ID yet)");
      if (!goalId) return;

      window._conv_q = window._conv_q || [];
      window._conv_q.push(["triggerConversion", goalId]);
    }

    /* returns the variation FAQ name, or "" if it is not one of the FAQs (e.g. a Specifications item) */
    function getFaqGoalName(questionText) {
      var variationFaqNames = ["What can I grow?", "How easy is it to get started?", "What's included with my Auk?", "When can I start harvesting?", "Where can I place my Auk?", "Can I adjust the grow light?", "How often do I need to refill the water?", "How much maintenance does it need?", "How do I keep my plants healthy?", "Do I need to buy Auk seeds and supplies?", "How is the Auk powered?", "Shipping and delivery", "What's the return policy?", "Buying as a gift?"];

      /* control FAQs whose wording changed in the variation */
      var controlToVariationNames = {
        "When can I harvest?": "When can I start harvesting?",
        "How do I maintain it?": "How much maintenance does it need?",
        Returns: "What's the return policy?",
      };

      var faqName = questionText.trim();
      if (controlToVariationNames[faqName]) {
        faqName = controlToVariationNames[faqName];
      }

      if (variationFaqNames.indexOf(faqName) === -1) return "";
      return faqName;
    }

    function trackFaqOpen(questionText) {
      var faqName = getFaqGoalName(questionText);
      if (!faqName) return;

      trackGoal("AUK15 - Open any FAQ");
      trackGoal("AUK15 - Open " + faqName + " FAQ");
    }

    /* capture phase, so the state is read before the site toggles it: "false" means this click opens it */
    function handleFaqClick(event) {
      var button = event.target.closest(".SenitFaq button[aria-expanded]");
      if (!button) return;
      if (button.getAttribute("aria-expanded") !== "false") return;

      var nameElement = button.querySelector('[itemprop="name"], .cre-t-15-question-text');
      if (!nameElement) return;

      trackFaqOpen(nameElement.textContent);
    }

    /* works for control and variation FAQs */
    function bindGoalTracking() {
      if (window.cre_t_15_goals_bound) return;
      window.cre_t_15_goals_bound = true;

      document.addEventListener("click", handleFaqClick, true);
      if (debug) console.log(variation_name + " goals: tracking bound");
    }

    /* Initialise goals */
    bindGoalTracking();
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
},"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100012181"],"site_area":null,"audiences":[],"goals":["100038346","100038368","100038349","100038385","100038341","100038386","100038342","100038526","100038525","100038524","100038523","100038522","100038521","100038520","100038519","100038518","100038517","100038516","100038515","100038514","100038513","100038510"],"integrations":[],"variations":[{"id":"1000258200","name":"Var #1000258200","key":null,"status":"running","changes":[],"traffic_allocation":50},{"id":"1000258201","name":"Var #1000258201","key":null,"status":"running","changes":[{"id":1000154223,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000154222,"type":"customCode","data":{"css":"\/* swap: variation list shows only while the FAQ tab is active *\/\r\nhtml body .SenitFaq .cre-t-15-list {\r\n  display: none;\r\n}\r\n\r\n\/* collapsed, not display:none, so the control keeps its width and measures correctly *\/\r\nhtml body .SenitFaq.cre-t-15-active ul[itemtype=\"https:\/\/schema.org\/FAQPage\"]:not(.cre-t-15-list)\r\n{\r\n  height: 0;\r\n  margin: 0;\r\n  padding: 0;\r\n  overflow: hidden;\r\n  visibility: hidden;\r\n  pointer-events: none;\r\n}\r\n\r\nhtml body .SenitFaq.cre-t-15-active .cre-t-15-list {\r\n  display: grid;\r\n}\r\n\r\n\/* accordion answer: closed by default, height animated via custom property *\/\r\nhtml body .SenitFaq .cre-t-15-answer {\r\n  height: 0;\r\n  visibility: hidden;\r\n  pointer-events: none;\r\n  transition:\r\n    height 0.3s ease,\r\n    visibility 0s linear 0.3s;\r\n}\r\n\r\nhtml body .SenitFaq .cre-t-15-answer.cre-t-15-answer-open {\r\n  height: var(--cre-t-15-answer-height, auto);\r\n  visibility: visible;\r\n  pointer-events: auto;\r\n  transition:\r\n    height 0.3s ease,\r\n    visibility 0s linear 0s;\r\n}\r\n\r\nhtml body .SenitFaq .cre-t-15-answer.cre-t-15-answer-open.cre-t-15-answer-auto {\r\n  height: auto;\r\n}\r\n\r\n\/* arrow matched from control: 0.6em tall, flips when open *\/\r\nhtml body .SenitFaq .cre-t-15-arrow {\r\n  height: 0.6em;\r\n  transition: transform 0.3s ease;\r\n}\r\n\r\nhtml body .SenitFaq .cre-t-15-question[aria-expanded=\"true\"] .cre-t-15-arrow {\r\n  transform: rotate(180deg);\r\n}\r\n\r\n\/* answer content: lists and links *\/\r\nhtml body .SenitFaq .cre-t-15-answer-content ul {\r\n  list-style: disc;\r\n  padding-left: 20px;\r\n}\r\n\r\nhtml body .SenitFaq .cre-t-15-answer-content a {\r\n  color: #3f3e3e;\r\n  text-decoration: underline;\r\n}\r\n\r\n\/* show more \/ show less (mobile only) *\/\r\nhtml body .SenitFaq .cre-t-15-more-wrap {\r\n  --cre-t-15-green: #338951; \/* match to the active tab (bg-forest) *\/\r\n  display: none;\r\n}\r\n\r\nhtml body .SenitFaq .cre-t-15-more {\r\n  min-height: 46px;\r\n  padding: 10px 32px;\r\n  border: 1px solid var(--cre-t-15-green);\r\n  border-radius: 26px;\r\n  background-color: transparent;\r\n  color: var(--cre-t-15-green);\r\n  font-family: inherit;\r\n  font-size: 16px;\r\n  font-weight: 700;\r\n  cursor: pointer;\r\n}\r\n\r\n@media (max-width: 749px) {\r\n  html body .SenitFaq.cre-t-15-active .cre-t-15-more-wrap {\r\n    display: flex;\r\n    justify-content: center;\r\n    margin-top: 16px;\r\n  }\r\n\r\n  html body .SenitFaq .cre-t-15-list:not(.cre-t-15-list-expanded) .cre-t-15-item-extra {\r\n    display: none;\r\n  }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  html body .SenitFaq .cre-t-15-answer,\r\n  html body .SenitFaq .cre-t-15-answer.cre-t-15-answer-open,\r\n  html body .SenitFaq .cre-t-15-arrow {\r\n    transition: none;\r\n  }\r\n}","js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-15";

    /* all Pure helper functions */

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

    function debounce(func, delay = 100) {
      if (typeof func !== "function") return function () {};
      var timeout;

      return function () {
        var context = this;
        var args = arguments;

        clearTimeout(timeout);
        timeout = setTimeout(function () {
          func.apply(context, args);
        }, delay);
      };
    }

    function observeSelector(selector, callback, options) {
      options = options || {};

      var doc = options.document || window.document;
      var processed = new Map();
      var obs;
      var isDone = false;

      function done() {
        if (obs) obs.disconnect();
        isDone = true;
      }

      function processElement(el) {
        if (!processed.has(el)) {
          processed.set(el, true);
          callback(el);

          if (options.once) {
            done();
            return true;
          }
        }
        return false;
      }

      function lookForSelector() {
        var elParent = doc.documentElement;
        var elements;

        if (elParent.matches(selector) || elParent.querySelector(selector)) {
          elements = elParent.querySelectorAll(selector);
          elements.forEach(function (el) {
            processElement(el);
          });
        }
      }

      var debouncedLookForSelector = debounce(function () {
        lookForSelector();
      }, 100);

      lookForSelector();

      if (!isDone) {
        obs = new MutationObserver(function () {
          debouncedLookForSelector();
        });

        obs.observe(doc, {
          attributes: false,
          childList: true,
          subtree: true,
        });
      }

      return done;
    }

    function insertAfter(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;

      if (typeof html === "string") {
        element.insertAdjacentHTML("afterend", html);
      } else if (html && html.nodeType === 1) {
        element.insertAdjacentElement("afterend", html);
      }
    }

    function addClass(selector, className) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;

      if (element.classList) {
        element.classList.add(className);
      } else if (!element.className.match(new RegExp("\\b" + className + "\\b"))) {
        element.className += " " + className;
      }
    }

    function removeClass(selector, className) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;

      if (element.classList) {
        element.classList.remove(className);
      } else {
        element.className = element.className.replace(new RegExp("\\b" + className + "\\b", "g"), "");
      }
    }

    /* Variation functions */

    /* FAQ content from the client doc, in wireframe order */
    function getFaqItems() {
      return [
        {
          key: "what-can-i-grow",
          question: "What can I grow?",
          answerHtml: `<p>You can grow anything that sprouts: herbs, salads, flowers, chillies, tomatoes and more!</p>
            <p>Auk is an open growing system, so you can choose from <a href="https://www.auk.com/collections#seeds">our 30+ seed varieties</a> or use any seeds you like. You can even experiment with cuttings and seedlings.</p>
            <p>For larger plants, such as tomatoes and chilies, we recommend our larger plant pots and the appropriate growing mode.</p>`,
        },
        {
          key: "how-easy-is-it-to-get-started",
          question: "How easy is it to get started?",
          answerHtml: `<p>Very easy, even if you've never grown anything before!</p>
            <p>Simply add the coconut fiber to the pots, plant your seeds, fill the water tank, add nutrients and plug in your Auk.</p>
            <p>The built-in grow light gives your plants everything they need, no sunlight required. Auk runs the light on its own, so you don't have to do anything. If you want to adjust the mode or light cycle, you can use the buttons on the device or the app.</p>`,
        },
        {
          key: "whats-included-with-my-auk",
          question: "What's included with my Auk?",
          answerHtml: `<p>Your Auk Mini 2 starter kit comes with everything you need to start growing:</p>
            <ul>
              <li>Auk Mini 2 garden with adjustable LED grow light</li>
              <li>Plant pots and coconut fiber</li>
              <li>Plant nutrients for healthy growth</li>
              <li>Starter seeds, including basil and parsley</li>
              <li>Power adapter and growing instructions</li>
            </ul>
            <p>You can purchase additional seeds and growing supplies whenever you need them.</p>`,
        },
        {
          key: "when-can-i-start-harvesting",
          question: "When can I start harvesting?",
          answerHtml: `<p>Most herbs and salads are ready to harvest after <strong>4–6 weeks</strong>. Tomatoes and chillies typically take <strong>10–14 weeks</strong>.</p>
            <p>For the best results, harvest regularly, a little at a time. This encourages new leaves to develop so you can keep enjoying fresh herbs.</p>
            <p>Depending on the plant, a crop can last from 6 months to several years. Many herbs, like rosemary, thyme, oregano and sage, as well as chili peppers, can keep producing for 2+ years.</p>
            <p>Curious about a specific plant? <a href="https://www.auk.com/collections#seeds">Browse our seeds</a> to see how fast they germinate, when they can be harvested and how long each one typically lasts.</p>`,
        },
        {
          key: "where-can-i-place-my-auk",
          question: "Where can I place my Auk?",
          answerHtml: `<p>Anywhere indoors! Auk doesn't need sunlight, so it's ideal for a kitchen counter, island, shelf or dresser.</p>
            <p>For the best results, place it somewhere warm, ideally <strong>20–25°C (68–77°F)</strong>.</p>
            <p>Auk Mini 2 measures:</p>
            <ul>
              <li><strong>Width:</strong> 43 cm / 16.9 in</li>
              <li><strong>Depth:</strong> 19 cm / 7.5 in</li>
              <li><strong>Height:</strong> 37 cm / 14.6 in (50.5 cm / 20 in with the longer light rods)</li>
            </ul>
            <p>You'll just need a nearby electrical socket.</p>`,
        },
        {
          key: "can-i-adjust-the-grow-light",
          question: "Can I adjust the grow light?",
          answerHtml: `<p>Yes! Auk Mini 2 has three growing modes:</p>
            <ul>
              <li><strong>Herbs &amp; salads:</strong> Ideal for everyday herbs and leafy greens.</li>
              <li><strong>Slow mode:</strong> Slower growth and lower water consumption.</li>
              <li><strong>Fruit &amp; vegetables:</strong> More light for plants such as tomatoes and chillies.</li>
            </ul>
            <p>You can also adjust the light's height, change its schedule and dim or temporarily switch it off using the physical controls. The optional Auk app provides additional control.</p>
            <p>The LED's optical lens system focuses light towards your plants rather than spilling unnecessarily into the room.</p>`,
        },
        {
          key: "how-often-do-i-need-to-refill-the-water",
          question: "How often do I need to refill the water?",
          answerHtml: `<p>Typically every <strong>9–15 days</strong>, depending on plant size and temperature.</p>
            <p>The first tanks last longer while your plants are small. As they grow, they'll naturally use more water.</p>
            <p>Auk Mini 2 has an approximately 3-litre (about 3 quarts) water tank, and regular tap water is fine. You can also activate Slow mode to reduce plant growth and extend the time between refills.</p>`,
        },
        {
          key: "how-much-maintenance-does-it-need",
          question: "How much maintenance does it need?",
          answerHtml: `<p>Very little! You only need to:</p>
            <ul>
              <li>Refill the water and nutrients when needed, typically every 9-15 days</li>
              <li>Harvest your plants regularly.</li>
            </ul>
            <p>The automated grow light takes care of the lighting schedule, helping your plants grow with minimal attention. Whenever you want to start a new crop, you simply replace the coconut fiber, plant new seeds - and you’re good to go!</p>`,
        },
        {
          key: "how-do-i-keep-my-plants-healthy",
          question: "How do I keep my plants healthy?",
          answerHtml: `<p>Auk makes it easy to grow herbs, greens and more by providing the light, water and nutrients your plants need.</p>
            <p>For the best results:</p>
            <ul>
              <li>Keep your Auk somewhere warm, ideally 20–25°C (68–77°F).</li>
              <li>Refill water and nutrients when needed.</li>
              <li>Keep the grow light approximately 10–15 cm (3-6 in) above the leaves.</li>
              <li>Harvest regularly and trim larger plants so smaller ones receive enough light.</li>
            </ul>
            <p>The coconut growing medium is sterilised and helps keep roots oxygenated.</p>`,
        },
        {
          key: "do-i-need-to-buy-auk-seeds-and-supplies",
          question: "Do I need to buy Auk seeds and supplies?",
          answerHtml: `<p>No subscription is required, and you're welcome to use your own seeds, soil and nutrients!</p>
            <p>Auk's organic, non-GMO seeds are tested for indoor growing, but you're free to experiment with other varieties.</p>
            <p>We recommend coconut fibre instead of traditional soil because it absorbs water well, keeps roots oxygenated and provides excellent growing conditions. Auk also uses mineral-based nutrients containing the essential elements plants need.</p>
            <p>You can buy replacement growing supplies individually whenever you need them, or choose a subscription for convenience.</p>`,
        },
        {
          key: "how-is-the-auk-powered",
          question: "How is the Auk powered?",
          answerHtml: `<p>Auk Mini 2 plugs into a regular electrical socket using the included USB-C power supply and 1.8 m (6 foot) cable.</p>
            <p>There's no plumbing, charging or batteries required. Depending on the growing mode, the light uses approximately <strong>5–17 watts</strong>, so electricity consumption is low.</p>`,
        },
        {
          key: "shipping-and-delivery",
          question: "Shipping and delivery",
          useControlAnswer: true,
        },
        {
          key: "whats-the-return-policy",
          question: "What's the return policy?",
          answerHtml: `<p>Try your Auk at home for <strong>100 days</strong>. If it's not right for you, you can return it for free within 100 days of delivery - no questions asked.</p>
            <p>Your Auk Mini 2 also comes with a <strong>3-year warranty</strong>.</p>
            <p>Replacement parts, including the light bar, power cable, pots and wooden components, are available separately, even after the warranty expires.</p>`,
        },
        {
          key: "buying-as-a-gift",
          question: "Buying as a gift?",
          answerHtml: `<p><strong>Will it arrive in time for Christmas?</strong></p>
            <p>Yes, if you order by the Christmas delivery deadline for your country. See <strong>Shipping and delivery</strong> above for details.</p>
            <p><strong>Can I have it delivered directly to the recipient?</strong></p>
            <p>Yes, just enter their address at checkout. There's no receipt or price in the box, and your order details are emailed to you. If you're buying gifts for different addresses, you'll need to place separate orders.</p>
            <p><strong>Can I send it to someone in another country?</strong></p>
            <p>Yes, just select their country using the country selector and order through that store. Their country's Christmas delivery deadline applies.</p>
            <p><strong>What if it's not the right colour, or not for them?</strong></p>
            <p>Contact us and we'll help arrange a return or change of colour. Returns are free within 100 days of delivery.</p>
            <p><strong>What if they've never grown anything?</strong></p>
            <p>No problem! The majority of Auk growers have little or no prior growing experience. Setup takes about 10 minutes and the light runs automatically once it's set up. Most people start harvesting in 4–6 weeks.</p>
            <p><strong>Will they need to buy anything else?</strong></p>
            <p>No, everything they need to start growing is included. The starter kit includes supplies for their first growing cycle, and refills are optional. They can also use their own seeds.</p>`,
        },
      ];
    }

    /* reuses the control's live Shipping answer so it stays up to date */
    function getControlShippingAnswerHtml() {
      var controlItems = document.querySelectorAll('.SenitFaq ul[itemtype="https://schema.org/FAQPage"] > li');

      for (var index = 0; index < controlItems.length; index++) {
        var nameElement = controlItems[index].querySelector('[itemprop="name"]');
        var answerElement = controlItems[index].querySelector('[itemprop="text"]');
        if (!nameElement || !answerElement) continue;

        if (nameElement.textContent.trim().indexOf("Shipping") === 0) {
          return answerElement.innerHTML;
        }
      }

      return "";
    }

    function buildFaqItemHtml(faqItem, index) {
      var mobileVisibleCount = 8;
      var extraClass = "";
      if (index >= mobileVisibleCount) {
        extraClass = " cre-t-15-item-extra";
      }

      var answerHtml = faqItem.answerHtml;
      if (faqItem.useControlAnswer) {
        answerHtml = getControlShippingAnswerHtml();
      }

      return `<li class="cre-t-15-item max-w-full overflow-hidden${extraClass}" data-cre-t-15-faq="${faqItem.key}">
        <div class="cre-t-15-card overflow-hidden rounded-[15px] bg-[#fdfaf5]">
          <button type="button" aria-expanded="false" aria-controls="cre-t-15-answer-${index}" class="cre-t-15-question flex w-full items-center justify-between gap-3 px-4 py-4 text-left text-lg leading-[30px] text-[#2f3c33] md:px-6 md:py-3.5 md:text-22">
            <span class="cre-t-15-question-text">${faqItem.question}</span>
            <svg class="cre-t-15-arrow shrink-0" viewBox="0 0 7 5" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M0.5 1L3.5 4L6.5 1" stroke="#2f3c33"></path></svg>
          </button>
          <div class="cre-t-15-answer overflow-hidden" id="cre-t-15-answer-${index}">
            <div class="cre-t-15-answer-content px-4 pb-5 text-base leading-relaxed text-[#3F3E3E] md:px-6 md:pb-4 [&_p+p]:mt-3 md:[&_p+p]:mt-2">${answerHtml}</div>
          </div>
        </div>
      </li>`;
    }

    function buildFaqListHtml() {
      var faqItems = getFaqItems();
      var itemsHtml = "";

      faqItems.forEach(function (faqItem, index) {
        itemsHtml += buildFaqItemHtml(faqItem, index);
      });

      return `<ul class="cre-t-15-list grid gap-3 md:gap-2 md:grid-cols-2 md:gap-x-3">${itemsHtml}</ul>`;
    }

    function buildShowMoreHtml() {
      return `<div class="cre-t-15-more-wrap">
        <button type="button" class="cre-t-15-more" aria-expanded="false">Show more</button>
      </div>`;
    }

    /* adds the active class only while the FAQ tab (first tab) is selected */
    function syncActiveTab() {
      var section = document.querySelector(".SenitFaq");
      if (!section) return;

      var tabButtons = section.querySelectorAll("header button[aria-pressed]");
      if (tabButtons.length === 0) return;

      if (tabButtons[0].getAttribute("aria-pressed") === "true") {
        addClass(section, "cre-t-15-active");
      } else {
        removeClass(section, "cre-t-15-active");
      }
    }

    /* closes every variation FAQ at once, no animation needed as the list is hidden */
    function closeAllVariationFaqs() {
      var openButtons = document.querySelectorAll('.cre-t-15-question[aria-expanded="true"]');

      openButtons.forEach(function (button) {
        var answer = button.parentElement.querySelector(".cre-t-15-answer");
        if (!answer) return;

        removeClass(answer, "cre-t-15-answer-auto");
        removeClass(answer, "cre-t-15-answer-open");
        button.setAttribute("aria-expanded", "false");
      });
    }

    /* closes any control (Specifications) item left open */
    function closeControlFaqs() {
      var openButtons = document.querySelectorAll('.SenitFaq ul[itemtype="https://schema.org/FAQPage"]:not(.cre-t-15-list) button[aria-expanded="true"]');

      openButtons.forEach(function (button) {
        button.click();
      });
    }

    /* runs before the site's own tab handler, so the control list is never hidden while it re-renders */
    function syncActiveTabOnClick(event) {
      var clickedTab = event.target.closest(".SenitFaq header button[aria-pressed]");
      if (!clickedTab) return;

      /* clicking the tab that is already active changes nothing */
      if (clickedTab.getAttribute("aria-pressed") === "true") return;

      var section = clickedTab.closest(".SenitFaq");
      if (!section) return;

      var tabButtons = section.querySelectorAll("header button[aria-pressed]");
      if (tabButtons.length === 0) return;

      closeAllVariationFaqs();

      if (clickedTab === tabButtons[0]) {
        addClass(section, "cre-t-15-active");
      } else {
        removeClass(section, "cre-t-15-active");
        setTimeout(closeControlFaqs, 100);
      }
    }

    function injectFaqList() {
      if (document.querySelector(".cre-t-15-list")) return;

      var controlList = document.querySelector('.SenitFaq ul[itemtype="https://schema.org/FAQPage"]');
      if (!controlList) return;

      insertAfter(controlList, buildFaqListHtml());

      var variationList = document.querySelector(".cre-t-15-list");
      if (!variationList) return;

      insertAfter(variationList, buildShowMoreHtml());
      syncActiveTab();
    }

    function openFaq(button, answer) {
      var content = answer.querySelector(".cre-t-15-answer-content");
      if (!content) return;

      answer.style.setProperty("--cre-t-15-answer-height", `${content.scrollHeight}px`);
      addClass(answer, "cre-t-15-answer-open");
      button.setAttribute("aria-expanded", "true");
    }

    function closeFaq(button, answer) {
      var content = answer.querySelector(".cre-t-15-answer-content");
      if (!content) return;

      answer.style.setProperty("--cre-t-15-answer-height", `${content.scrollHeight}px`);
      removeClass(answer, "cre-t-15-answer-auto");

      /* force a reflow so the height change from px to 0 animates */
      answer.getBoundingClientRect();

      removeClass(answer, "cre-t-15-answer-open");
      button.setAttribute("aria-expanded", "false");
    }

    /* re-reads the control's Shipping answer so it always matches the client's live content */
    function refreshShippingAnswer(button) {
      var item = button.closest(".cre-t-15-item");
      if (!item) return;
      if (item.getAttribute("data-cre-t-15-faq") !== "shipping-and-delivery") return;

      var content = item.querySelector(".cre-t-15-answer-content");
      var controlAnswerHtml = getControlShippingAnswerHtml();
      if (!content || !controlAnswerHtml) return;

      if (content.innerHTML !== controlAnswerHtml) {
        content.innerHTML = controlAnswerHtml;
      }
    }

    function toggleFaq(button) {
      var answer = button.parentElement.querySelector(".cre-t-15-answer");
      if (!answer) return;

      if (button.getAttribute("aria-expanded") === "true") {
        closeFaq(button, answer);
      } else {
        refreshShippingAnswer(button);
        openFaq(button, answer);
      }
    }

    /* after opening, let the height be automatic so it follows resizes */
    function finishOpenAnimation(answer, event) {
      if (event.target !== answer) return;
      if (event.propertyName !== "height") return;

      if (answer.classList.contains("cre-t-15-answer-open")) {
        addClass(answer, "cre-t-15-answer-auto");
      }
    }

    function closeExtraFaqs() {
      var openButtons = document.querySelectorAll('.cre-t-15-item-extra .cre-t-15-question[aria-expanded="true"]');

      openButtons.forEach(function (button) {
        var answer = button.parentElement.querySelector(".cre-t-15-answer");
        if (answer) {
          closeFaq(button, answer);
        }
      });
    }

    /* after collapsing, the page gets shorter, so bring the button back if it ended up off screen */
    function keepShowMoreButtonInView(moreButton) {
      var buttonTop = moreButton.getBoundingClientRect().top;

      if (buttonTop < 0 || buttonTop > window.innerHeight) {
        moreButton.scrollIntoView({ block: "center", behavior: "instant" });
      }
    }

    function toggleShowMore(moreButton) {
      var variationList = document.querySelector(".cre-t-15-list");
      if (!variationList) return;

      if (variationList.classList.contains("cre-t-15-list-expanded")) {
        closeExtraFaqs();
        removeClass(variationList, "cre-t-15-list-expanded");
        moreButton.textContent = "Show more";
        moreButton.setAttribute("aria-expanded", "false");
        keepShowMoreButtonInView(moreButton);
      } else {
        addClass(variationList, "cre-t-15-list-expanded");
        moreButton.textContent = "Show less";
        moreButton.setAttribute("aria-expanded", "true");
      }
    }

    /* "More details" link and #shipping-and-delivery: open our Shipping and delivery FAQ */
    function openShippingFaqItem(shouldScroll) {
      var item = document.querySelector('.cre-t-15-item[data-cre-t-15-faq="shipping-and-delivery"]');
      if (!item) return;

      var button = item.querySelector(".cre-t-15-question");
      var answer = item.querySelector(".cre-t-15-answer");
      var variationList = document.querySelector(".cre-t-15-list");
      if (!button || !answer || !variationList) return;

      /* on mobile this item sits behind "Show more" */
      var moreButton = document.querySelector(".cre-t-15-more");
      if (window.innerWidth < 768 && item.classList.contains("cre-t-15-item-extra") && moreButton && !variationList.classList.contains("cre-t-15-list-expanded")) {
        toggleShowMore(moreButton);
      }

      /* never close it if it is already open */
      if (button.getAttribute("aria-expanded") !== "true") {
        refreshShippingAnswer(button);
        openFaq(button, answer);
      }

      /* wait for "Show more" / tab layout to settle, then put the question near the top */
      if (shouldScroll) {
        setTimeout(function () {
          var top = item.getBoundingClientRect().top + window.pageYOffset - 80;
          window.scrollTo({ top: top, behavior: "smooth" });
        }, 100);
      }
    }

    function goToShippingFaq(shouldScroll) {
      var section = document.querySelector(".SenitFaq");
      if (!section) return;

      var tabButtons = section.querySelectorAll("header button[aria-pressed]");

      /* user is on the Specifications tab, so switch to the FAQ tab first */
      if (tabButtons.length > 0 && tabButtons[0].getAttribute("aria-pressed") !== "true") {
        tabButtons[0].click();
        addClass(section, "cre-t-15-active");

        setTimeout(function () {
          openShippingFaqItem(shouldScroll);
        }, 150);
        return;
      }

      openShippingFaqItem(shouldScroll);
    }

    function handleMoreDetailsClick(event) {
      var link = event.target.closest('a[href$="#shipping-and-delivery"]');
      if (!link) return;
      if (!document.querySelector(".cre-t-15-list")) return;

      /* stop the site's own handler, it targets the hidden control item */
      event.preventDefault();
    //   event.stopImmediatePropagation();

      /* preventDefault also stops the browser adding the hash, so add it back (no jump, same as the control) */
      if (window.location.hash !== "#shipping-and-delivery") {
        history.pushState(null, "", window.location.pathname + window.location.search + "#shipping-and-delivery");
      }

      goToShippingFaq(true);
    }

    function bindEvents() {
      if (window.cre_t_15_events_bound) return;
      window.cre_t_15_events_bound = true;

      live(".cre-t-15-question", "click", function () {
        toggleFaq(this);
      });

      live(".cre-t-15-more", "click", function () {
        toggleShowMore(this);
      });

      live(".cre-t-15-answer", "transitionend", function (event) {
        finishOpenAnimation(this, event);
      });

      document.addEventListener("click", syncActiveTabOnClick, true);
      document.addEventListener("click", handleMoreDetailsClick, true);

      /* safety re-check after the site has updated the tab state */
      live(".SenitFaq header button[aria-pressed]", "click", function () {
        setTimeout(syncActiveTab, 50);
      });
    }

    /* re-inject if the control re-renders its section */
    function watchForRerender() {
      if (window.cre_t_15_observer_bound) return;
      window.cre_t_15_observer_bound = true;

      observeSelector('.SenitFaq ul[itemtype="https://schema.org/FAQPage"]', function () {
        injectFaqList();
      });
    }

    /* Variation Init */
    function init() {
      if (document.body.classList.contains(variation_name)) return;
      document.body.classList.add(variation_name);

      injectFaqList();
      bindEvents();
      watchForRerender();

      /* page opened with the shipping hash, so open that FAQ by default */
      if (window.location.hash.includes("shipping-and-delivery")) {
        goToShippingFaq(false);
      }
    }

    /* Initialise variation */
    waitForElement('.SenitFaq ul[itemtype="https://schema.org/FAQPage"] li', init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":50}]},{"id":"100053207","name":"Test #100053207","type":"a\/b","status":"active","global_js":function(convertContext){ 
// AUK17 goals (go in Convert Global JavaScript, control and variation):
//   1) user moves the slider under the Trustpilot header  -> 100038511
//   2) user clicks the link to Trustpilot ("1,814 reviews") -> 100038512
(function () {
  try {
    /* main variables */
    var debug = 1; /* set to 0 before going live */
    var variation_name = "cre-t-17-auk";
    var sliderGoalId = "100038511";
    var trustpilotLinkGoalId = "100038512";
    /* control link is the site's own link, the variation link is ours (the control one is hidden there) */
    var trustpilotLinkSelector = 'section.Reviews a[href*="trustpilot.com/review"], .cre-t-17-auk-link';
    var sliderSectionSelector = 'section.Reviews:has([aria-label$="out of 5 stars"]) + section.PotSlider';
    var dotSelector = sliderSectionSelector + ' button[aria-label^="Go to slide"]';
    var settleDelay = 1500; /* ms to wait before taking the starting state, the slider settles after load */
    var startingActiveDots = []; /* dots that are already aria-current="true" when the page is idle */
    var isReady = false;

    /* helper functions */

    function waitForElement(selector, trigger, delayInterval, delayTimeout) {
      delayInterval = delayInterval || 50;
      delayTimeout = delayTimeout || 15000;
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

    /* goals */

    function fireGoal(goalId, reason) {
      window._conv_q = window._conv_q || [];
      window._conv_q.push(["triggerConversion", goalId]);
      if (debug) console.log(variation_name + " goal " + goalId + " fired: " + reason);
    }

    function fireTrustpilotLinkGoal() {
      fireGoal(trustpilotLinkGoalId, "click on the Trustpilot link");
    }

    function getDotLabelList() {
      var dotList = document.querySelectorAll(dotSelector);
      var labelList = [];
      var dotIndex;

      for (dotIndex = 0; dotIndex < dotList.length; dotIndex++) {
        if (dotList[dotIndex].getAttribute("aria-current") === "true") {
          labelList.push(dotList[dotIndex].getAttribute("aria-label"));
        }
      }
      return labelList;
    }

    /* a dot that was not active at the start is now aria-current="true": the slider has moved */
    function checkDots() {
      if (!isReady) return;
      if (window.cre_t_17_auk_sliderGoalFired) return;

      var activeNow = getDotLabelList();
      var newDot = "";
      var dotIndex;

      for (dotIndex = 0; dotIndex < activeNow.length; dotIndex++) {
        if (startingActiveDots.indexOf(activeNow[dotIndex]) === -1) {
          newDot = activeNow[dotIndex];
          break;
        }
      }
      if (newDot === "") return;

      window.cre_t_17_auk_sliderGoalFired = true;
      fireGoal(sliderGoalId, newDot + " became active");
    }

    /* init */

    function init() {
      if (window.cre_t_17_auk_goalBound) return;
      window.cre_t_17_auk_goalBound = true;

      var sliderSection = document.querySelector(sliderSectionSelector);
      if (!sliderSection) return;

      /* the dots change their aria-current while the slider settles, take the starting state after a short wait */
      setTimeout(function () {
        startingActiveDots = getDotLabelList();
        isReady = true;
        if (debug) console.log(variation_name + " ready, dots active at the start: " + startingActiveDots.join(", "));
      }, settleDelay);

      var observer = new MutationObserver(checkDots);
      observer.observe(sliderSection, { attributes: true, attributeFilter: ["aria-current"], subtree: true });
    }

    function bindTrustpilotLinkGoal() {
      if (window.cre_t_17_auk_linkGoalBound) return;
      window.cre_t_17_auk_linkGoalBound = true;

      /* delegated on the document, so it also works after the site or the variation re-renders the link */
      live(trustpilotLinkSelector, "click", fireTrustpilotLinkGoal);
      live(trustpilotLinkSelector, "auxclick", fireTrustpilotLinkGoal);
    }

    if (debug) console.log(variation_name + " test code loaded, url: " + window.location.href);
    bindTrustpilotLinkGoal();
    waitForElement(dotSelector, init, 100, 20000);
  } catch (e) {
    if (debug) console.log(e, "error in " + variation_name);
  }
})();
},"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100012182"],"site_area":null,"audiences":[],"goals":["100038346","100038368","100038349","100038385","100038341","100038340","100038386","100038342","100038411","100038511","100038512"],"integrations":[],"variations":[{"id":"1000258202","name":"Var #1000258202","key":null,"status":"running","changes":[],"traffic_allocation":50},{"id":"1000258203","name":"Var #1000258203","key":null,"status":"running","changes":[{"id":1000154225,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000154224,"type":"customCode","data":{"css":"\/* hide the control's pill and rating row (only when our markup is present) *\/\r\nhtml body.cre-t-17-auk section.Reviews > section .cre-t-17-auk-original-hidden {\r\n  display: none;\r\n}\r\n\r\n\/* rating row above the heading *\/\r\nhtml body.cre-t-17-auk .cre-t-17-auk-rating-main {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  justify-content: center;\r\n  column-gap: 12px;\r\n  row-gap: 8px;\r\n}\r\n\r\n\/* logo + stars wrapper: flex row, centred on the same line *\/\r\nhtml body.cre-t-17-auk .cre-t-17-auk-brand {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 17px;\r\n}\r\n\r\nhtml body.cre-t-17-auk .cre-t-17-auk-logo,\r\nhtml body.cre-t-17-auk .cre-t-17-auk-stars {\r\n  display: flex;\r\n  align-items: center;\r\n}\r\n\r\n\/* logo = green star (svg) + \"Trustpilot\" as real text *\/\r\nhtml body.cre-t-17-auk .cre-t-17-auk-logo {\r\n  gap: 4px;\r\n}\r\n\r\nhtml body.cre-t-17-auk .cre-t-17-auk-logo-icon {\r\n  display: flex;\r\n  align-items: center;\r\n}\r\n\r\nhtml body.cre-t-17-auk .cre-t-17-auk-logo-svg {\r\n  display: block;\r\n  width: auto;\r\n  height: clamp(21px, 1.8vw, 26px);\r\n}\r\n\r\nhtml body.cre-t-17-auk .cre-t-17-auk-stars-svg {\r\n  display: block;\r\n  width: auto;\r\n  height: 24px;\r\n}\r\n\r\nhtml body.cre-t-17-auk .cre-t-17-auk-logo-text {\r\n  margin: 0;\r\n  \/* font-family: \"Arizona Sans\", sans-serif; *\/\r\n  font-size: 21px;\r\n  line-height: 26px;\r\n  font-weight: 600;\r\n  letter-spacing: -0.3px;\r\n  white-space: nowrap;\r\n  flex: none;\r\n  color: #191919;\r\n  \/* optical centring: the \"p\" descender makes the word look low, lift it so the ink is centred on the star *\/\r\n  position: relative;\r\n  \/* top: -2px; *\/\r\n}\r\n\r\nhtml body.cre-t-17-auk .cre-t-17-auk-score {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 4px;\r\n  margin: 0;\r\n  \/* font-family: \"Arizona Sans\", sans-serif; *\/\r\n  font-size: 17px;\r\n  line-height: 24px;\r\n  color: #333333;\r\n  font-weight: 600;\r\n}\r\n\r\nhtml body.cre-t-17-auk .cre-t-17-auk-score-dot {\r\n  color: #999999;\r\n}\r\n\r\nhtml body.cre-t-17-auk .cre-t-17-auk-link {\r\n    color: #333333;\r\n    border-bottom: 1px #333333 solid;\r\n\r\n}\r\n\r\n\/* summary and AI note under the heading *\/\r\nhtml body.cre-t-17-auk .cre-t-17-auk-summary-main {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  gap: 14px;\r\n  max-width: 812px;\r\n  margin: 0 auto;\r\n  padding: 2px 16px 0;\r\n}\r\n\r\nhtml body.cre-t-17-auk .cre-t-17-auk-summary-text {\r\n  margin: 0;\r\n  \/* font-family: \"Arizona Sans\", sans-serif; *\/\r\n  font-size: 16px;\r\n  line-height: 26px;\r\n  color: #373737;\r\n}\r\n\r\nhtml body.cre-t-17-auk .cre-t-17-auk-bold {\r\n  font-weight: 700;\r\n}\r\n\r\nhtml body.cre-t-17-auk .cre-t-17-auk-ai-note {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 8px;\r\n  margin: 0;\r\n  \/* font-family: \"Arizona Sans\", sans-serif; *\/\r\n  font-size: 15px;\r\n  line-height: 20px;\r\n  font-weight: 600;\r\n  color: #276448;\r\n}\r\n\r\nhtml body.cre-t-17-auk .cre-t-17-auk-ai-icon-container {\r\n  display: flex;\r\n  align-items: center;\r\n}\r\n\r\nhtml body.cre-t-17-auk .cre-t-17-auk-ai-icon {\r\n  display: block;\r\n  width: 18px;\r\n  height: 18px;\r\n  color: #276448;\r\n}\r\n\r\n\/* phones and small tablets (Figma mobile 360 \/ 375 \/ 390: plain centred text, 373px column) *\/\r\n@media (max-width: 767px) {\r\n  html body.cre-t-17-auk .cre-t-17-auk-rating-main {\r\n    row-gap: 6px;\r\n  }\r\n\r\n  html body.cre-t-17-auk .cre-t-17-auk-brand {\r\n    gap: 17px;\r\n  }\r\n\r\n  \/* html body.cre-t-17-auk .cre-t-17-auk-logo-svg {\r\n    height: 19px;\r\n  } *\/\r\n\r\n  html body.cre-t-17-auk .cre-t-17-auk-logo-text {\r\n    font-size: 18px;\r\n    line-height: 24px;\r\n  }\r\n\r\n    \/* html body.cre-t-17-auk .cre-t-17-auk-score {\r\n    font-size: 15px;\r\n    line-height: 20px;\r\n  } *\/\r\n\r\n  html body.cre-t-17-auk section.Reviews > section > header h2 {\r\n    font-size: clamp(24px, 8vw, 30px);\r\n    line-height: 34px;\r\n  }\r\n\r\n  html body.cre-t-17-auk .cre-t-17-auk-heading-top {\r\n    display: block;\r\n    font-size: 32px;\r\n    line-height: 1.1;\r\n  }\r\n\r\n  html body.cre-t-17-auk .cre-t-17-auk-heading-bottom {\r\n    white-space: nowrap;\r\n    font-size: 32px;\r\n    line-height: 1.1;\r\n  }\r\n\r\n  html body.cre-t-17-auk .cre-t-17-auk-summary-main {\r\n    gap: 14px;\r\n    max-width: 373px;\r\n    margin: -4px auto 0;\r\n    padding: 0;\r\n  }\r\n\r\n  html body.cre-t-17-auk .cre-t-17-auk-summary-text {\r\n    color: #3A3A3A;\r\n    text-align: center;\r\n    font-size: 14px;\r\n    font-style: normal;\r\n    font-weight: 400;\r\n    line-height: 22px; \/* 157.143% *\/\r\n  }\r\n\r\n  html body.cre-t-17-auk .cre-t-17-auk-ai-note {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    gap: 6px;\r\n    font-size: 12.5px;\r\n    line-height: 18px;\r\n    font-weight: 700;\r\n    text-align: center;\r\n  }\r\n\r\n  html body.cre-t-17-auk .cre-t-17-auk-ai-icon-container {\r\n    display: flex;\r\n    margin: 0;\r\n  }\r\n\r\n  html body.cre-t-17-auk .cre-t-17-auk-ai-icon {\r\n    width: 16px;\r\n    height: 16px;\r\n  }\r\n\r\n  html body.cre-t-17-auk .cre-t-17-auk-ai-text {\r\n    display: block;\r\n    white-space: nowrap;\r\n    font-size: 14px;\r\n  }\r\n\r\n  html body .cre-t-17-auk-summary-container {\r\n    margin-top:12px !important;\r\n  }\r\n}\r\n\r\n@media (max-width: 390px) {\r\n  html body.cre-t-17-auk .cre-t-17-auk-ai-text {\r\n    font-size: 12.5px;\r\n  }\r\n}\r\n\r\n\/* narrow phones: one line no longer fits, stack title and date next to the icon *\/\r\n@media (max-width: 374px) {\r\n  html body.cre-t-17-auk .cre-t-17-auk-ai-note {\r\n    font-size: 13px;\r\n    text-align: left;\r\n  }\r\n\r\n  html body.cre-t-17-auk .cre-t-17-auk-ai-text {\r\n    display: flex;\r\n    flex-direction: column;\r\n  }\r\n\r\n  html body.cre-t-17-auk .cre-t-17-auk-ai-separator {\r\n    display: none;\r\n  }\r\n}\r\n\r\n\r\n\r\n\/* dont update these css *\/\r\n\r\n\r\nhtml body .space-y-6:has(.cre-t-17-auk-rating-wrapper) {\r\n  padding-top:28px;\r\n}\r\n\r\nhtml body .cre-t-17-auk-rating-container {\r\n  margin-top: 0px !important;\r\n}","js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-17-auk";
    var sectionSelector = "section.Reviews > section";
    var headingSelector = "section.Reviews > section > header h2";
    var ratingContainerSelector = ".cre-t-17-auk-rating-container";
    var summaryContainerSelector = ".cre-t-17-auk-summary-container";
    var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    /* all Pure helper functions */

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

    function debounce(func, delay = 100) {
      if (typeof func !== "function") return function () {};
      var timeout;

      return function () {
        var context = this;
        var args = arguments;

        clearTimeout(timeout);
        timeout = setTimeout(function () {
          func.apply(context, args);
        }, delay);
      };
    }

    function insertBefore(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;

      if (typeof html === "string") {
        element.insertAdjacentHTML("beforebegin", html);
      }
    }

    function insertAfter(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;

      if (typeof html === "string") {
        element.insertAdjacentHTML("afterend", html);
      }
    }

    /* Variation functions */

    /* the control's own rating row (the one we hide and read from) */
    function getOriginalRatingRow() {
      var rowList = document.querySelectorAll(sectionSelector + " > div");
      var rowIndex;

      for (rowIndex = 0; rowIndex < rowList.length; rowIndex++) {
        if (rowList[rowIndex].querySelector('[aria-label$="out of 5 stars"]')) {
          return rowList[rowIndex];
        }
      }
      return null;
    }

    /* the heading that sits in the same section as the rating row (not the press section) */
    function getReviewsHeading() {
      var row = getOriginalRatingRow();
      if (!row) return null;

      return row.parentElement.querySelector("header h2");
    }

    /* the single Trustpilot star (client svg) */
    function getLogoStarHtml() {
      return `<svg class="cre-t-17-auk-logo-svg" xmlns="http://www.w3.org/2000/svg" width="20" height="19" viewBox="0 0 20 19" fill="none" aria-hidden="true"><path d="M10 0L12.9 6.82812L20 7.42188L14.6 12.0729L16.3 19L10 15.1406L3.7 19L5.4 12.0729L0 7.42188L7.1 6.82812L10 0Z" fill="#00B67A"/><path d="M10 15L14.5 12L15 14L10 15Z" fill="#134233"/></svg>`;
    }

    /* the five green stars (client svg) */
    function getStarsHtml() {
      return `<svg class="cre-t-17-auk-stars-svg" xmlns="http://www.w3.org/2000/svg" width="130" height="24" viewBox="0 0 130 24" fill="none" aria-hidden="true"><path d="M24 0H0V24H24V0Z" fill="#00B67A"/><path d="M50.3999 0H26.3999V24H50.3999V0Z" fill="#00B67A"/><path d="M76.7998 0H52.7998V24H76.7998V0Z" fill="#00B67A"/><path d="M103.2 0H79.2002V24H103.2V0Z" fill="#00B67A"/><path d="M129.6 0H105.6V24H129.6V0Z" fill="#00B67A"/><path d="M11.995 4.99921L14.0239 9.82645L18.991 10.2462L15.2132 13.5343L16.4025 18.4315L11.995 15.7031L7.58754 18.4315L8.77686 13.5343L4.99902 10.2462L9.96618 9.82645L11.995 4.99921Z" fill="white"/><path d="M38.3949 4.99921L40.4238 9.82645L45.3909 10.2462L41.6131 13.5343L42.8024 18.4315L38.3949 15.7031L33.9874 18.4315L35.1768 13.5343L31.3989 10.2462L36.3661 9.82645L38.3949 4.99921Z" fill="white"/><path d="M64.7948 4.99921L66.8237 9.82645L71.7908 10.2462L68.013 13.5343L69.2023 18.4315L64.7948 15.7031L60.3873 18.4315L61.5767 13.5343L57.7988 10.2462L62.766 9.82645L64.7948 4.99921Z" fill="white"/><path d="M91.1952 4.99921L93.2241 9.82645L98.1912 10.2462L94.4134 13.5343L95.6027 18.4315L91.1952 15.7031L86.7877 18.4315L87.9771 13.5343L84.1992 10.2462L89.1664 9.82645L91.1952 4.99921Z" fill="white"/><path d="M117.595 4.99921L119.624 9.82645L124.591 10.2462L120.813 13.5343L122.003 18.4315L117.595 15.7031L113.188 18.4315L114.377 13.5343L110.599 10.2462L115.566 9.82645L117.595 4.99921Z" fill="white"/></svg>`;
    }

    /* read every Trustpilot value from the control's DOM */
    function readReviewData() {
      var row = getOriginalRatingRow();
      if (!row) return null;

      var logo = row.querySelector('svg[aria-label="Trustpilot"]');
      var stars = row.querySelector('[aria-label$="out of 5 stars"]');
      var link = row.querySelector("a");
      var labelElement = row.querySelector("span");
      var ratingMatch = stars.getAttribute("aria-label").match(/[\d.]+/);

      if (!logo || !link || !labelElement || !ratingMatch) return null;

      return {
        label: labelElement.textContent.trim(),
        rating: ratingMatch[0],
        reviewsText: link.textContent.replace(/ /g, " ").trim(),
        reviewsUrl: link.getAttribute("href"),
        logoName: logo.getAttribute("aria-label"),
      };
    }

    function getMonthAndYear() {
      var today = new Date();
      return `${monthNames[today.getMonth()]} ${today.getFullYear()}`;
    }

    function getRatingHtml(data) {
      return `
        <div class="cre-t-17-auk-rating-container">
          <div class="cre-t-17-auk-rating-wrapper">
            <div class="cre-t-17-auk-rating-main">
              <div class="cre-t-17-auk-brand">
                <div class="cre-t-17-auk-logo">
                  <div class="cre-t-17-auk-logo-icon">${getLogoStarHtml()}</div>
                  <div class="cre-t-17-auk-logo-text">${data.logoName}</div>
                </div>
                <div class="cre-t-17-auk-stars" role="img" aria-label="${data.rating} out of 5 stars">${getStarsHtml()}</div>
              </div>
              <p class="cre-t-17-auk-score">
                <span class="cre-t-17-auk-score-label">${data.label}</span>
                <span class="cre-t-17-auk-score-dot">·</span>
                <span class="cre-t-17-auk-score-value">${data.rating}/5</span>
                <span class="cre-t-17-auk-score-dot">·</span>
                <span class="cre-t-17-auk-link-container"><a class="cre-t-17-auk-link" href="${data.reviewsUrl}" target="_blank" rel="noopener noreferrer">${data.reviewsText}</a></span>
              </p>
            </div>
          </div>
        </div>`;
    }

    function getSummaryHtml() {
      return `
        <div class="cre-t-17-auk-summary-container">
          <div class="cre-t-17-auk-summary-wrapper">
            <div class="cre-t-17-auk-summary-main">
              <p class="cre-t-17-auk-summary-text">“Customers love using the Auk Mini 2 to grow fresh herbs like basil and parsley, praising its <strong class="cre-t-17-auk-bold">remarkably sleek design</strong>, <strong class="cre-t-17-auk-bold">high quality materials</strong>, and <strong class="cre-t-17-auk-bold">exceptionally simple setup</strong>. People find the included instructions very clear and truly enjoy having a <strong class="cre-t-17-auk-bold">continuous supply of fresh, flavorful produce</strong> readily available right on their kitchen counters."</p>
              <p class="cre-t-17-auk-ai-note">
                <span class="cre-t-17-auk-ai-icon-container"><svg class="cre-t-17-auk-ai-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3l1.8 5.2L17 10l-5.2 1.8L10 17l-1.8-5.2L3 10l5.2-1.8L10 3zM18 14l.9 2.6L21.5 17.5l-2.6.9L18 21l-.9-2.6-2.6-.9 2.6-.9L18 14z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></span>
                <span class="cre-t-17-auk-ai-text"><span class="cre-t-17-auk-ai-title">Trustpilot AI review summary</span><span class="cre-t-17-auk-ai-separator"> · </span><span class="cre-t-17-auk-ai-date">Updated ${getMonthAndYear()}</span></span>
              </p>
            </div>
          </div>
        </div>`;
    }

    /* new headline: two spans so phones can break after "Loved by" */
    function updateHeading() {
      var heading = getReviewsHeading();
      if (!heading) return;

      if (heading.querySelector(".cre-t-17-auk-heading-top")) return;

      heading.innerHTML = `<span class="cre-t-17-auk-heading-top">Loved by</span> <span class="cre-t-17-auk-heading-bottom">250,000+ Auk gardeners</span>`;
    }

    /* hide the control's pill and rating row with a class, nothing is deleted */
    function markOriginalElements() {
      var badge = document.querySelector("section.Reviews > section > header .badge");
      var row = getOriginalRatingRow();

      if (badge) {
        badge.classList.add("cre-t-17-auk-original-hidden");
      }
      if (row) {
        row.classList.add("cre-t-17-auk-original-hidden");
      }
    }

    function injectVariation() {
      var heading = getReviewsHeading();
      var data = readReviewData();
      if (!heading || !data) return;

      if (!document.querySelector(ratingContainerSelector)) {
        insertBefore(heading, getRatingHtml(data));
      }
      if (!document.querySelector(summaryContainerSelector)) {
        insertAfter(heading, getSummaryHtml());
      }
      updateHeading();
      markOriginalElements();
      document.body.classList.add("cre-t-17-auk");
    }

    /* the site re-renders on SPA changes: put our markup back if it was removed */
    function watchForRerender() {
      if (window.cre_t_17_auk_observer_added) return;
      window.cre_t_17_auk_observer_added = true;

      var observer = new MutationObserver(debounce(injectVariation, 150));
      observer.observe(document.body, { childList: true, subtree: true });
    }

    /* Variation Init */
    function init() {
      injectVariation();
      watchForRerender();
    }

    /* Initialise variation */
    waitForElement(headingSelector, init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test" + variation_name);
  }
})();
}}}],"traffic_allocation":50}]},{"id":"100053212","name":"Test #100053212","type":"a\/b","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100012186"],"site_area":null,"audiences":[],"goals":["100038346","100038368","100038369","100038349","100038385","100038341","100038340","100038386","100038342","100038411","100038348","100038530","100038531","100038532","100038533","100038534","100038535","100038536","100038537","100038538","100038539","100038540","100038541","100038542","100038543","100038544","100038552"],"integrations":[],"variations":[{"id":"1000258214","name":"Var #1000258214","key":null,"status":"running","changes":[],"traffic_allocation":50},{"id":"1000258215","name":"Var #1000258215","key":null,"status":"running","changes":[{"id":1000154239,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000154238,"type":"customCode","data":{"css":"\/* hide original nav columns (p, ul, li inside them) *\/\r\nhtml body.cre-t-16 [data-testid=\"nav-links\"]>div:not(.cre-t-16-column) {\r\n  display: none;\r\n}\r\n\r\n\/* new columns - matched from control site's nav *\/\r\nhtml body.cre-t-16 .cre-t-16-column {\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n\r\nhtml body.cre-t-16 .cre-t-16-heading {\r\n  margin: 0 0 8px;\r\n  font-size: 15px;\r\n  color: #7d7b7b;\r\n}\r\n\r\nhtml body.cre-t-16 .cre-t-16-list {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 16px;\r\n  margin: 0;\r\n  padding: 0;\r\n  list-style: none;\r\n}\r\n\r\n\/* slide up + fade in, measured from the control's spring trail (each link follows the one above it) *\/\r\n@keyframes cret16Fade {\r\n  from {\r\n    opacity: 0;\r\n  }\r\n\r\n  to {\r\n    opacity: 1;\r\n  }\r\n}\r\n\r\n@keyframes cret16Rise {\r\n  from {\r\n    transform: translateY(var(--cre-t-16-travel));\r\n  }\r\n\r\n  to {\r\n    transform: translateY(0%);\r\n  }\r\n}\r\n\r\nhtml body.cre-t-16 .cre-t-16-item {\r\n  margin: 0;\r\n  padding: 0;\r\n  --cre-t-16-travel: 100%;\r\n  \/* distance knob: control uses 100% of the link height *\/\r\n  animation-name: cret16Fade, cret16Rise;\r\n  animation-duration: 0.9s;\r\n  \/* speed knob: higher = slower *\/\r\n  animation-fill-mode: backwards;\r\n  animation-delay: var(--cre-t-16-skip, 0ms);\r\n  \/* start mid-way, in sync with the control *\/\r\n  animation-timing-function: ease-out;\r\n  \/* fallback for older browsers *\/\r\n  will-change: transform, opacity;\r\n}\r\n\r\nhtml body.cre-t-16 .cre-t-16-item.cre-t-16-item-1 {\r\n  animation-timing-function: linear(0, 0.022, 0.078, 0.158, 0.251, 0.35, 0.45, 0.547, 0.637, 0.718, 0.79, 0.851, 0.903, 0.945, 0.978, 1.004, 1.023, 1.036, 1.044, 1.048, 1.049, 1.048, 1.045, 1.041, 1.037, 1.032, 1.027, 1.022, 1.018, 1.014, 1.01, 1.007, 1.005, 1.003, 1.001, 1, 0.999, 0.998, 0.998, 0.998, 0.998, 0.998, 0.998, 0.998, 0.998, 0.998, 0.999, 0.999, 0.999, 0.999, 0.999, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1), linear(0, 0.022, 0.078, 0.158, 0.251, 0.35, 0.45, 0.547, 0.637, 0.718, 0.79, 0.851, 0.903, 0.945, 0.978, 1.004, 1.023, 1.036, 1.044, 1.048, 1.049, 1.048, 1.045, 1.041, 1.037, 1.032, 1.027, 1.022, 1.018, 1.014, 1.01, 1.007, 1.005, 1.003, 1.001, 1, 0.999, 0.998, 0.998, 0.998, 0.998, 0.998, 0.998, 0.998, 0.998, 0.998, 0.999, 0.999, 0.999, 0.999, 0.999, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1);\r\n}\r\n\r\nhtml body.cre-t-16 .cre-t-16-item.cre-t-16-item-2 {\r\n  animation-timing-function: linear(0.002, 0.003, 0.003, 0.014, 0.03, 0.056, 0.096, 0.14, 0.201, 0.262, 0.336, 0.41, 0.487, 0.565, 0.637, 0.707, 0.771, 0.83, 0.884, 0.929, 0.97, 0.999, 1.027, 1.042, 1.058, 1.064, 1.069, 1.07, 1.068, 1.064, 1.059, 1.053, 1.046, 1.039, 1.032, 1.025, 1.02, 1.015, 1.011, 1.007, 1.004, 1.002, 1, 0.999, 0.998, 0.997, 0.997, 0.997, 0.997, 0.997, 0.997, 0.998, 0.998, 0.998, 0.999, 0.999, 0.999, 0.999, 1, 1, 1), linear(0.003, 0.004, 0.005, 0.023, 0.053, 0.093, 0.149, 0.208, 0.278, 0.348, 0.42, 0.491, 0.556, 0.621, 0.676, 0.727, 0.773, 0.814, 0.85, 0.879, 0.907, 0.926, 0.946, 0.958, 0.97, 0.978, 0.984, 0.989, 0.993, 0.995, 0.997, 0.998, 0.999, 0.999, 0.999, 0.999, 0.999, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1);\r\n}\r\n\r\nhtml body.cre-t-16 .cre-t-16-item.cre-t-16-item-3 {\r\n  animation-timing-function: linear(0, 0, 0, 0.001, 0.003, 0.008, 0.015, 0.025, 0.044, 0.063, 0.095, 0.127, 0.173, 0.219, 0.273, 0.33, 0.392, 0.458, 0.524, 0.591, 0.657, 0.719, 0.781, 0.833, 0.886, 0.927, 0.966, 0.998, 1.025, 1.047, 1.062, 1.075, 1.08, 1.085, 1.084, 1.082, 1.076, 1.071, 1.063, 1.055, 1.048, 1.04, 1.032, 1.025, 1.019, 1.014, 1.008, 1.005, 1.001, 0.999, 0.997, 0.996, 0.995, 0.994, 0.994, 0.994, 0.994, 0.995, 0.995, 0.996, 1), linear(0, 0, 0, 0.004, 0.011, 0.024, 0.046, 0.071, 0.109, 0.147, 0.195, 0.244, 0.297, 0.351, 0.404, 0.456, 0.507, 0.557, 0.605, 0.649, 0.691, 0.728, 0.764, 0.793, 0.822, 0.845, 0.867, 0.885, 0.902, 0.917, 0.929, 0.94, 0.949, 0.957, 0.963, 0.969, 0.974, 0.978, 0.981, 0.984, 0.986, 0.988, 0.99, 0.992, 0.993, 0.994, 0.995, 0.996, 0.996, 0.997, 0.997, 0.998, 0.998, 0.998, 0.999, 0.999, 0.999, 0.999, 0.999, 0.999, 1);\r\n}\r\n\r\nhtml body.cre-t-16 .cre-t-16-item.cre-t-16-item-4 {\r\n  animation-timing-function: linear(0, 0, 0, 0, 0, 0.001, 0.002, 0.004, 0.008, 0.012, 0.021, 0.03, 0.046, 0.064, 0.087, 0.114, 0.147, 0.185, 0.228, 0.277, 0.328, 0.385, 0.442, 0.503, 0.564, 0.623, 0.681, 0.738, 0.793, 0.844, 0.891, 0.935, 0.971, 1.007, 1.031, 1.055, 1.07, 1.083, 1.09, 1.095, 1.096, 1.094, 1.09, 1.084, 1.077, 1.069, 1.06, 1.051, 1.043, 1.035, 1.027, 1.02, 1.014, 1.009, 1.004, 1, 0.997, 0.995, 0.993, 0.992, 1), linear(0, 0, 0, 0.001, 0.002, 0.006, 0.014, 0.023, 0.04, 0.057, 0.083, 0.11, 0.144, 0.179, 0.217, 0.256, 0.298, 0.342, 0.386, 0.43, 0.474, 0.515, 0.557, 0.595, 0.633, 0.665, 0.697, 0.727, 0.755, 0.781, 0.805, 0.827, 0.846, 0.865, 0.88, 0.895, 0.907, 0.918, 0.928, 0.937, 0.945, 0.951, 0.958, 0.963, 0.968, 0.972, 0.976, 0.979, 0.981, 0.984, 0.986, 0.988, 0.989, 0.991, 0.992, 0.993, 0.994, 0.995, 0.995, 0.996, 1);\r\n}\r\n\r\nhtml body.cre-t-16 .cre-t-16-item.cre-t-16-item-5 {\r\n  animation-timing-function: linear(0, 0, 0, 0, 0, 0.001, 0.002, 0.004, 0.008, 0.012, 0.021, 0.03, 0.046, 0.064, 0.087, 0.114, 0.147, 0.185, 0.228, 0.277, 0.328, 0.385, 0.442, 0.503, 0.564, 0.623, 0.681, 0.738, 0.793, 0.844, 0.891, 0.935, 0.971, 1.007, 1.031, 1.055, 1.07, 1.083, 1.09, 1.095, 1.096, 1.094, 1.09, 1.084, 1.077, 1.069, 1.06, 1.051, 1.043, 1.035, 1.027, 1.02, 1.014, 1.009, 1.004, 1, 0.997, 0.995, 0.993, 0.992, 1), linear(0, 0, 0, 0.001, 0.002, 0.006, 0.014, 0.023, 0.04, 0.057, 0.083, 0.11, 0.144, 0.179, 0.217, 0.256, 0.298, 0.342, 0.386, 0.43, 0.474, 0.515, 0.557, 0.595, 0.633, 0.665, 0.697, 0.727, 0.755, 0.781, 0.805, 0.827, 0.846, 0.865, 0.88, 0.895, 0.907, 0.918, 0.928, 0.937, 0.945, 0.951, 0.958, 0.963, 0.968, 0.972, 0.976, 0.979, 0.981, 0.984, 0.986, 0.988, 0.989, 0.991, 0.992, 0.993, 0.994, 0.995, 0.995, 0.996, 1);\r\n  animation-delay: calc(var(--cre-t-16-skip, 0ms) + 80ms);\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  html body.cre-t-16 .cre-t-16-item {\r\n    animation: none;\r\n  }\r\n}\r\n\r\nhtml body.cre-t-16 .cre-t-16-column .cre-t-16-link {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  font-size: 20px;\r\n  font-weight: 500;\r\n  line-height: 1;\r\n  color: #1b1b1b;\r\n  text-decoration: none;\r\n}\r\n\r\nhtml body.cre-t-16 .cre-t-16-column .cre-t-16-link:hover {\r\n  opacity: 0.7;\r\n  \/* matched from control site's link hover *\/\r\n}\r\n\r\n\/* most popular tag *\/\r\nhtml body.cre-t-16 .cre-t-16-tag {\r\n  display: inline-block;\r\n  padding: 6px 10px;\r\n  border-radius: 999px;\r\n  background-color: #e8f3ec;\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  line-height: 1;\r\n  letter-spacing: 0.02em;\r\n  text-transform: uppercase;\r\n  color: #1d5c33;\r\n}\r\n\r\n\/* desktop - matched from control site's md breakpoint *\/\r\n@media (min-width: 768px) {\r\n  html body.cre-t-16 .cre-t-16-heading {\r\n    font-size: 18px;\r\n  }\r\n\r\n  html body.cre-t-16 .cre-t-16-list {\r\n    gap: 24px;\r\n  }\r\n\r\n  html body.cre-t-16 .cre-t-16-column .cre-t-16-link {\r\n    font-size: 26px;\r\n  }\r\n\r\n  html body.cre-t-16 .cre-t-16-tag {\r\n    font-size: 14px;\r\n  }\r\n}\r\n\r\n@media screen and (min-width:750px) and (max-width:947px) {\r\n  html body.cre-t-16 .cre-t-16-tag {\r\n    font-size: 10px;\r\n  }\r\n\r\n  html body.cre-t-16 .cre-t-16-column .cre-t-16-link {\r\n    gap: 6px;\r\n  }\r\n\r\n  html body.cre-t-16 .cre-t-16-column .cre-t-16-link {\r\n    font-size: 20px;\r\n  }\r\n}","js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-16";

    /* all Pure helper functions */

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

    function debounce(func, delay = 100) {
      if (typeof func !== "function") return function () { };
      var timeout;

      return function () {
        var context = this;
        var args = arguments;

        clearTimeout(timeout);
        timeout = setTimeout(function () {
          func.apply(context, args);
        }, delay);
      };
    }

    function observeSelector(selector, callback, options) {
      options = options || {};

      if (options.timeout || options.onTimeout) {
        throw new Error("observeSelector options `timeout` and `onTimeout` are not yet implemented.");
      }

      var doc = options.document || window.document;
      var processed = new Map();
      var obs;
      var isDone = false;

      function done() {
        if (obs) obs.disconnect();
        isDone = true;
      }

      function processElement(el) {
        if (!processed.has(el)) {
          processed.set(el, true);
          callback(el);

          if (options.once) {
            done();
            return true;
          }
        }
        return false;
      }

      function lookForSelector() {
        var elParent = doc.documentElement;
        var elements;

        if (elParent.matches(selector) || elParent.querySelector(selector)) {
          elements = elParent.querySelectorAll(selector);
          elements.forEach(function (el) {
            processElement(el);
          });
        }
      }

      var debouncedLookForSelector = debounce(function () {
        lookForSelector();
      }, 100);

      lookForSelector();

      if (!isDone) {
        obs = new MutationObserver(function () {
          debouncedLookForSelector();
        });

        obs.observe(doc, {
          attributes: false,
          childList: true,
          subtree: true
        });
      }

      return done;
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

    /* Variation functions */

    /* Builds the three new nav columns (Shop, Learn, About & Support) */
    function getNavColumnsHtml() {
      return `<div class="cre-t-16-column">
        <p class="cre-t-16-heading">Shop</p>
        <ul class="cre-t-16-list">
          <li class="cre-t-16-item cre-t-16-item-1">
            <a href="/products/auk-mini-2" class="cre-t-16-link font-header">Auk Mini 2<span class="cre-t-16-tag">Most popular</span></a>
          </li>
          <li class="cre-t-16-item cre-t-16-item-2">
            <a href="/products/auk-mini" class="cre-t-16-link font-header">Auk Mini 1</a>
          </li>
          <li class="cre-t-16-item cre-t-16-item-3">
            <a href="/collections" class="cre-t-16-link font-header">Accessories &amp; Seeds</a>
          </li>
        </ul>
      </div>
      <div class="cre-t-16-column">
        <p class="cre-t-16-heading">Learn</p>
        <ul class="cre-t-16-list">
          <li class="cre-t-16-item cre-t-16-item-1">
            <a href="/pages/what-can-i-grow-1" class="cre-t-16-link font-header">What can I grow?</a>
          </li>
          <li class="cre-t-16-item cre-t-16-item-2">
            <a href="/pages/how-it-works-1" class="cre-t-16-link font-header">How it works</a>
          </li>
          <li class="cre-t-16-item cre-t-16-item-3">
            <a href="/pages/reviews" class="cre-t-16-link font-header">Customer reviews</a>
          </li>
          <li class="cre-t-16-item cre-t-16-item-4">
            <a href="/pages/faqs-specifications" class="cre-t-16-link font-header">FAQ &amp; Specifications</a>
          </li>
          <li class="cre-t-16-item cre-t-16-item-5">
            <a href="/pages/auk-mini-1-vs-2" class="cre-t-16-link font-header">Auk Mini 1 vs 2</a>
          </li>
        </ul>
      </div>
      <div class="cre-t-16-column">
        <p class="cre-t-16-heading">About &amp; Support</p>
        <ul class="cre-t-16-list">
          <li class="cre-t-16-item cre-t-16-item-1">
            <a href="/pages/our-story" class="cre-t-16-link font-header">Our story</a>
          </li>
          <li class="cre-t-16-item cre-t-16-item-2">
            <a href="https://support.auk.com" class="cre-t-16-link font-header">Help &amp; planting tips</a>
          </li>
          <li class="cre-t-16-item cre-t-16-item-3">
            <a href="/pages/contact" class="cre-t-16-link font-header">Contact us</a>
          </li>
        </ul>
      </div>`;
    }

    /* Adds our columns as soon as the menu exists, checking every 10ms */
    function addNavColumnsWhenReady() {
      waitForElement('[data-testid="nav-links"]', function () {
        var navContainer = document.querySelector('[data-testid="nav-links"]');
        if (navContainer) {
          addNavColumns(navContainer);
        }
      }, 10, 2000);
    }

    /* On menu button click: remember the time and add our columns right away, bound only once */
    function trackMenuClick() {
      if (window.cre_t_16_click_bound) return;
      window.cre_t_16_click_bound = true;

      live("header nav button", "click", function () {
        window.cre_t_16_click_time = performance.now();
        addNavColumnsWhenReady();
      });
    }

    /* Milliseconds of the animation already "used up" while our links were being added */
    function getAnimationSkip() {
      if (!window.cre_t_16_click_time) return 0;

      var elapsed = performance.now() - window.cre_t_16_click_time;
      var controlStartLag = 50; /* control starts its animation shortly after the click */
      var skip = elapsed - controlStartLag;

      if (skip < 0 || skip > 500) return 0;
      return Math.round(skip);
    }

    /* Adds the new columns to one nav container, only once */
    function addNavColumns(navContainer) {
      if (navContainer.querySelector(".cre-t-16-column")) return;

      navContainer.style.setProperty("--cre-t-16-skip", "-" + getAnimationSkip() + "ms");
      navContainer.insertAdjacentHTML("beforeend", getNavColumnsHtml());
    }

    /* Variation Init */
    function init() {
      /* hide the control's own links from the start so they never flash before ours */
      document.body.classList.add(variation_name);

      trackMenuClick();

      if (!window.cre_t_16_nav_observer_added) {
        window.cre_t_16_nav_observer_added = true;
        /* fallback for menus opened without a click, and for re-renders */
        observeSelector('[data-testid="nav-links"]', addNavColumns);
      }
    }

    /* Initialise variation */
    waitForElement("body", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":50}]},{"id":"100053232","name":"Test #100053232","type":"a\/b","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100012205"],"site_area":null,"audiences":["10008278"],"goals":["100038346","100038368","100038369","100038349","100038385","100038341","100038340","100038386","100038342","100038411","100038348","100038573","100038574"],"integrations":[],"variations":[{"id":"1000258251","name":"Var #1000258251","key":null,"status":"stopped","changes":[],"traffic_allocation":0},{"id":"1000258252","name":"Var #1000258252","key":null,"status":"running","changes":[{"id":1000154282,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000154281,"type":"customCode","data":{"css":"html body.cre-t-23 .cre-t-23-cta {\r\n  position: fixed;\r\n  right: 0;\r\n  bottom: 0;\r\n  left: 0;\r\n  z-index: 99;\r\n  padding: 12px 16px;\r\n  background: transparent;\r\n  animation: creT23SlideUp 0.5s ease-out forwards;\r\n}\r\n\r\n@keyframes creT23SlideUp {\r\n  from {\r\n    opacity: 0;\r\n    transform: translateY(15px);\r\n  }\r\n\r\n  to {\r\n    opacity: 1;\r\n    transform: translateY(0);\r\n  }\r\n}\r\n\r\nhtml body.cre-t-23 .cre-t-23-cta button {\r\n  display: block;\r\n  width: 100%;\r\n  min-height: 48px;\r\n  padding: 14px 20px;\r\n  border: 0;\r\n  border-radius: 9999px;\r\n  background: #2e8b4e;\r\n  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);\r\n  color: #fff;\r\n  font-family: inherit;\r\n  font-size: 15px;\r\n  font-weight: 700;\r\n  line-height: 1;\r\n  letter-spacing: 1.5px;\r\n  text-transform: uppercase;\r\n  white-space: nowrap;\r\n  cursor: pointer;\r\n}\r\n\r\nhtml body.cre-t-23 .cre-t-23-cta-strike {\r\n  margin-right: 4px;\r\n  font-size: 13px;\r\n  font-weight: 400;\r\n  letter-spacing: 0.5px;\r\n}\r\n\r\nhtml body.cre-t-23 .cre-t-23-cta-price {\r\n  font-weight: 700;\r\n  letter-spacing: 0.5px;\r\n}\r\n\r\n\/* hide: slide down + fade out, then stay invisible and unclickable *\/\r\nhtml body.cre-t-23 .cre-t-23-cta.cre-t-23-cta--hide {\r\n  pointer-events: none;\r\n  animation: creT23SlideDown 0.5s ease-in forwards;\r\n}\r\n\r\n@keyframes creT23SlideDown {\r\n  from {\r\n    opacity: 1;\r\n    transform: translateY(0);\r\n  }\r\n\r\n  to {\r\n    opacity: 0;\r\n    transform: translateY(15px);\r\n    visibility: hidden;\r\n  }\r\n}\r\n\r\n\/* before the CTA has been shown once: no slide-down on page load *\/\r\nhtml body.cre-t-23 .cre-t-23-cta.cre-t-23-cta--initial {\r\n  display: none;\r\n}\r\n\r\n@media (max-width: 374px) {\r\n  html body.cre-t-23 .cre-t-23-cta button {\r\n    padding: 14px 12px;\r\n    font-size: 13px;\r\n    letter-spacing: 1px;\r\n  }\r\n}\r\n\r\n@media (orientation: landscape) and (max-height: 500px) {\r\n  html body.cre-t-23 .cre-t-23-cta {\r\n    padding: 8px max(16px, env(safe-area-inset-right)) 8px max(16px, env(safe-area-inset-left));\r\n  }\r\n\r\n  html body.cre-t-23 .cre-t-23-cta button {\r\n    max-width: 420px;\r\n    min-height: 42px;\r\n    margin: 0 auto;\r\n    padding: 12px 20px;\r\n  }\r\n}\r\n\r\n@media (min-width: 1023px) {\r\n  html body.cre-t-23 .cre-t-23-cta {\r\n    display: none;\r\n  }\r\n}","js":function(convertContext){ 
(function() {
  try {
    /* main variables */
    var debug=1;
    var variation_name="cre-t-23";

    /* all Pure helper functions */

    function waitForElement(selector,trigger,delayInterval=50,delayTimeout=15000) {
      var interval=setInterval(function() {
        if(document&&document.querySelector(selector)&&document.querySelectorAll(selector).length>0) {
          clearInterval(interval);
          trigger();
        }
      },delayInterval);
      setTimeout(function() {
        clearInterval(interval);
      },delayTimeout);
    }


    function addClass(selector,className) {
      var element=typeof selector==="string"? document.querySelector(selector):selector;
      if(!element) return;
      if(element.classList) element.classList.add(className);
      else if(!element.className.match(new RegExp("\b"+className+"\b"))) {
        element.className+=" "+className;
      }
    }


    function live(selector,event,callback,context) {
      if(typeof callback!=="function") return;
      context=context||document;

      context.addEventListener(event,function(e) {
        var el=e.target.closest(selector);
        if(el&&context.contains(el)) {
          callback.call(el,e);
        }
      });
    }

    function fnc_scrollto(element) {
      if(!element) return;

      element.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }

    function debounce(func,delay=20) {
      let timeout;
      return function(...args) {
        const context=this;
        clearTimeout(timeout);
        timeout=setTimeout(() => func.apply(context,args),delay);
      };
    }

    function observeSelector(selector,callback,options={}) {
      const document=options.document||window.document;
      const processed=new Map();

      if(options.timeout||options.onTimeout) {
        throw `observeSelector options \`timeout\` and \`onTimeout\` are not yet implemented.`;
      }

      let obs;
      let isDone=false;

      const done=() => {
        if(obs) obs.disconnect();
        isDone=true;
      };

      const processElement=el => {
        if(!processed.has(el)) {
          processed.set(el,true);
          callback(el);
          if(options.once) {
            done();
            return true;
          }
        }
        return false;
      };

      const lookForSelector=() => {
        const elParent=document.documentElement;
        if(elParent.matches(selector)||elParent.querySelector(selector)) {
          const elements=elParent.querySelectorAll(selector);
          elements.forEach(el => processElement(el));
        }
      };

      const debouncedLookForSelector=debounce(() => {
        lookForSelector();
      },100);

      // Initial check for the selector on page load
      lookForSelector();

      if(!isDone) {
        obs=new MutationObserver(() => {
          debouncedLookForSelector();
        });

        obs.observe(document,{
          attributes: false,
          childList: true,
          subtree: true,
        });
      }

      return done;
    }

    /* Variation functions */
    function updatePrice() {
      var price=document.querySelector('.main-content .bg-main-bg [data-testid="order-total"] span.text-right .whitespace-nowrap.text-green');
      var strike=document.querySelector('.main-content .bg-main-bg [data-testid="order-total"] span.text-right s');
      var ctaPrice=document.querySelector(".cre-t-23-cta-price");
      var ctaStrike=document.querySelector(".cre-t-23-cta-strike");
      if(price&&ctaPrice) ctaPrice.textContent=price.textContent;
      if(ctaStrike) ctaStrike.textContent=strike? strike.textContent:"";
    }

    function addCta() {
      if(document.querySelector(".cre-t-23-cta")) return;
      document.querySelector(".main-content__wrapper").insertAdjacentHTML("beforeend",'<div class="cre-t-23-cta cre-t-23-cta--hide cre-t-23-cta--initial"><button type="button">Choose your color · <s class="cre-t-23-cta-strike"></s> <span class="cre-t-23-cta-price"></span></button></div>');
      updatePrice();
    }

    function eventHandler() {
      if(window.cre_t_23_events) return;
      window.cre_t_23_events=true;

      live(".cre-t-23-cta button","click",function() {
        fnc_scrollto(document.querySelector('.main-content .bg-main-bg [data-testid="add-to-cart"]'));
      });
      live('[data-testid="variant-group-Color"] label',"click",function() {
        var intervalKeepChanging=setInterval(function() {
          updatePrice();
        },10);
        setTimeout(function() {
          clearInterval(intervalKeepChanging);
        },200);

      });



      window.addEventListener("scroll",debounce(toggleCta));
    }

    function isInViewport(el) {
      if(!el) return false;
      var rect=el.getBoundingClientRect();
      return rect.top<window.innerHeight&&rect.bottom>0;
    }

    function toggleCta() {
      var cta=document.querySelector(".cre-t-23-cta");
      if(!cta) return;
      var atc=document.querySelector('.main-content .bg-main-bg [data-testid="add-to-cart"]');
      var hero=document.querySelector('.senit-hero>div[class*="hero"]');
      var shouldHide=!isSectionReached()||isInViewport(atc)||isInViewport(hero);
      if(!shouldHide) cta.classList.remove("cre-t-23-cta--initial");
      cta.classList.toggle("cre-t-23-cta--hide",shouldHide);
    }

    function isSectionReached() {
      var section=document.querySelector('.PotSlider section:has(img[src*="Super"])');
      if(!section) return false;
      return section.getBoundingClientRect().top<window.innerHeight;
    }

    /* Variation Init */
    function init() {
      addClass('body',variation_name)
      addCta();
      eventHandler();
      toggleCta();
      if(debug) console.log(variation_name+" initialized");
    }

    /* Initialise variation */
    waitForElement('.main-content .bg-main-bg [data-testid="add-to-cart"]',init,50,15000);
  } catch(e) {
    if(debug) console.log(e,"error in Test "+variation_name);
  }
})();
}}}],"traffic_allocation":100}]},{"id":"100053234","name":"Test #100053234","type":"a\/b","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100012196"],"site_area":null,"audiences":[],"goals":["100038346","100038340","100038341","100038342","100038368","100038349","100038385","100038386","100038348"],"integrations":[],"variations":[{"id":"1000258256","name":"Var #1000258256","key":null,"status":"running","changes":[{"id":1000154287,"type":"customCode","data":{"css":"\/* Hide four newly added content sections and their associated carousels *\/\n\nbody#auk-mini-2 #MainContent > #shopify-section-template--21523075432694__senit_seeds_bdVHmg,\nbody#auk-mini-2 #MainContent > #shopify-section-template--21523075432694__senit_comparison_split_Kh4KyB,\nbody#auk-mini-2 #MainContent > #shopify-section-template--21523075432694__infographics_7Njz89,\nbody#auk-mini-2 #MainContent > #shopify-section-template--21523075432694__senit_pot_slider_a9aP8H,\nbody#auk-mini-2 #MainContent > #shopify-section-template--21523075432694__senit_feature_row_Vhpfx7,\nbody#auk-mini-2 #MainContent > #shopify-section-template--21523075432694__senit_pot_slider_RRMMeb {\n  display: none !important;\n}","js":null}},{"id":1000154288,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}}],"traffic_allocation":50},{"id":"1000258257","name":"Var #1000258257","key":null,"status":"running","changes":[],"traffic_allocation":50}]},{"id":"100053237","name":"Test #100053237","type":"a\/b","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100012200"],"site_area":null,"audiences":["10008277"],"goals":["100038346","100038340","100038341","100038342","100038368","100038349","100038385","100038386","100038369","100038411","100038348","100038580","100038581","100038582"],"integrations":[],"variations":[{"id":"1000258262","name":"Var #1000258262","key":null,"status":"running","changes":[],"traffic_allocation":50},{"id":"1000258263","name":"Var #1000258263","key":null,"status":"running","changes":[{"id":1000154302,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000154301,"type":"customCode","data":{"css":"\/* marker keeps the section's home place and takes no space *\/\nhtml body.cre-t-22-auk .cre-t-22-auk-home-marker {\n  display: none;\n}","js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-22-auk";
    var productSectionSelector = ".shopify-section.ProductBlock";
    var targetSectionSelector = ".shopify-section.SeedsSlider";
    var targetContentSelector = ".shopify-section.SeedsSlider > section";
    var productBlockSelector = "#auk-mini-2";
    var homeMarkerSelector = ".cre-t-22-auk-home-marker";
    var atTopClass = "cre-t-22-auk-at-top";

    /* all Pure helper functions */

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

    function debounce(func, delay = 100) {
      if (typeof func !== "function") return function () {};
      var timeout;

      return function () {
        var context = this;
        var args = arguments;

        clearTimeout(timeout);
        timeout = setTimeout(function () {
          func.apply(context, args);
        }, delay);
      };
    }

    /* Variation functions */

    /* an empty marker keeps the section's original place, so it can go back there */
    function addHomeMarker() {
      if (document.querySelector(homeMarkerSelector)) return;

      var productSection = document.querySelector(productSectionSelector);
      if (!productSection) return;
      productSection.insertAdjacentHTML("beforebegin", `<div class="cre-t-22-auk-home-marker"></div>`);
    }

    function isSectionAtTarget() {
      var productSection = document.querySelector(productSectionSelector);
      var targetSection = document.querySelector(targetSectionSelector);
      if (!productSection || !targetSection) return false;
      return productSection.nextElementSibling === targetSection;
    }

    /* the section wrapper has no box of its own, so its inner section is used */
    function getTargetTop() {
      var targetContent = document.querySelector(targetContentSelector);
      if (!targetContent) return null;
      return targetContent.getBoundingClientRect().top;
    }

    /* height of the product block with its margins, about */
    function getBlockHeight() {
      var productBlock = document.querySelector(productBlockSelector);
      if (!productBlock) return 0;
      return productBlock.getBoundingClientRect().height + 100;
    }

    function moveSectionToTarget() {
      var productSection = document.querySelector(productSectionSelector);
      var targetSection = document.querySelector(targetSectionSelector);
      targetSection.parentNode.insertBefore(productSection, targetSection);
      productSection.classList.add(atTopClass);
    }

    function moveSectionHome() {
      var productSection = document.querySelector(productSectionSelector);
      var homeMarker = document.querySelector(homeMarkerSelector);
      if (!homeMarker) return;
      homeMarker.insertAdjacentElement("afterend", productSection);
      productSection.classList.remove(atTopClass);
    }

    /* moves the section; when the place is above the screen the page is scrolled by the same amount, so nothing visible jumps */
    function moveKeepingView(moveFunction, placeIsAboveScreen) {
      var topBefore = getTargetTop();
      moveFunction();
      if (!placeIsAboveScreen) return;

      var topAfter = getTargetTop();
      if (topAfter !== topBefore) {
        window.scrollBy({ top: topAfter - topBefore, left: 0, behavior: "instant" });
      }
    }

    /* the block is brought only while its place is off screen: just below the screen, or just above it */
    function checkPosition() {
      var targetTop = getTargetTop();
      if (targetTop === null) return;

      var screenHeight = window.innerHeight;
      var blockHeight = getBlockHeight();

      if (!isSectionAtTarget()) {
        var placeIsBelowScreen = targetTop >= screenHeight && targetTop <= screenHeight * 2.5;
        var placeIsAboveScreen = targetTop <= -blockHeight && targetTop >= -blockHeight - screenHeight * 1.5;
        if (placeIsBelowScreen) moveKeepingView(moveSectionToTarget, false);
        if (placeIsAboveScreen) moveKeepingView(moveSectionToTarget, true);
        return;
      }

      var blockIsFarAbove = targetTop < -blockHeight - screenHeight * 2.5;
      var blockIsFarBelow = targetTop > blockHeight + screenHeight * 3.5;
      if (blockIsFarAbove) moveKeepingView(moveSectionHome, true);
      if (blockIsFarBelow) moveKeepingView(moveSectionHome, false);
    }

    /* the trigger fires when the user reaches the target, so the section must show right away, not only after they scroll past it and back */
    function placeSectionNow() {
      if (isSectionAtTarget()) return;

      var targetTop = getTargetTop();
      if (targetTop === null) return;

      /* target in view or below: the section takes its place on screen; target above the screen: keep the view still */
      moveKeepingView(moveSectionToTarget, targetTop < 0);
    }

    /* one scroll and one resize listener for the page */
    function bindOnce() {
      if (window.cre_t_22_auk_bound) return;
      window.cre_t_22_auk_bound = true;

      var checkPositionLater = debounce(checkPosition, 60);
      window.addEventListener("scroll", checkPositionLater, { passive: true });
      window.addEventListener("resize", checkPositionLater);
    }

    /* Variation Init */
    function init() {
      addHomeMarker();
      placeSectionNow();
      checkPosition();
      bindOnce();
      document.body.classList.add(variation_name);
    }

    /* Initialise variation */
    waitForElement(productSectionSelector, function () {
      waitForElement(targetContentSelector, init, 50, 15000);
    }, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test" + variation_name);
  }
})();
}}}],"traffic_allocation":50}]}],"audiences":[{"id":"10008277","name":"Audience #10008277","key":null,"rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((new URLSearchParams(location.search).get('cro_mode')==='qa'));
}},{"rule_type":"cookie","matching":{"match_type":"matches","negated":false},"value":"qa","key":"cro_mode"}]}]}]},"type":"permanent"},{"id":"10008278","name":"Audience #10008278","key":null,"rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((new URLSearchParams(location.search).get('cro_mode')==='qa'));
}},{"rule_type":"cookie","matching":{"match_type":"matches","negated":false},"value":"qa","key":"cro_mode"}]},{"OR_WHEN":[{"rule_type":"is_mobile","matching":{"match_type":"equals","negated":false},"value":true}]}]}]},"type":"permanent"}],"segments":[],"goals":[{"id":"100038332","name":"Goal #100038332","key":"decrease-bouncerate","type":"advanced","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"pages_visited_count","matching":{"match_type":"lessEqual","negated":true},"value":1},{"rule_type":"visit_duration","matching":{"match_type":"lessEqual","negated":true},"value":10}]}]}]}},{"id":"100038333","name":"Goal #100038333","key":"increase-engagement","type":"dom_interaction","rules":[],"settings":{"tracked_items":[{"event":"click","selector":"a"},{"event":"submit","selector":"form"}]}},{"id":"100038340","name":"Goal #100038340","key":null,"type":"code_trigger","rules":[]},{"id":"100038341","name":"Goal #100038341","key":null,"type":"code_trigger","rules":[]},{"id":"100038342","name":"Goal #100038342","key":null,"type":"code_trigger","rules":[]},{"id":"100038346","name":"Goal #100038346","key":null,"type":"revenue","rules":[],"settings":{"triggering_type":"manual"}},{"id":"100038348","name":"Goal #100038348","key":null,"type":"code_trigger","rules":[]},{"id":"100038349","name":"Goal #100038349","key":null,"type":"code_trigger","rules":[]},{"id":"100038368","name":"Goal #100038368","key":null,"type":"revenue","rules":[],"settings":{"triggering_type":"manual"}},{"id":"100038369","name":"Goal #100038369","key":null,"type":"revenue","rules":[],"settings":{"triggering_type":"manual"}},{"id":"100038379","name":"Goal #100038379","key":null,"type":"revenue","rules":[],"settings":{"triggering_type":"manual"}},{"id":"100038384","name":"Goal #100038384","key":null,"type":"clicks_element","rules":[],"settings":{"selector":".cre-t-auk05-sticky-cta"}},{"id":"100038385","name":"Goal #100038385","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"cart-checkout\"], [data-testid=\"cart-drawer\"] a[href*=\"\/cart\/c\/\"], [data-testid=\"cart-drawer\"] a[href*=\"\/checkout\"]"}},{"id":"100038386","name":"Goal #100038386","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"#auk-mini-2 [data-testid=\"add-to-cart\"],.cre-t-auk05-sticky-cta_v1>button"}},{"id":"100038410","name":"Goal #100038410","key":null,"type":"clicks_element","rules":[],"settings":{"selector":".px-\\[25px\\]"}},{"id":"100038411","name":"Goal #100038411","key":null,"type":"visits_page","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url_with_query","matching":{"match_type":"regexMatches","negated":false},"value":"^https:\/\/www\\.auk\\.com\/(collections\/[^\/?#]+\/)?products\/auk-mini-2\/?([?#].*)?$"}]}]}]}},{"id":"100038483","name":"Goal #100038483","key":null,"type":"clicks_element","rules":[],"settings":{"selector":".cre-t-8-link","only_where_experience_runs":true}},{"id":"100038484","name":"Goal #100038484","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"volume-kit\"] input[type=\"checkbox\"]","only_where_experience_runs":true}},{"id":"100038510","name":"Goal #100038510","key":null,"type":"code_trigger","rules":[]},{"id":"100038511","name":"Goal #100038511","key":null,"type":"code_trigger","rules":[]},{"id":"100038512","name":"Goal #100038512","key":null,"type":"code_trigger","rules":[]},{"id":"100038513","name":"Goal #100038513","key":null,"type":"code_trigger","rules":[]},{"id":"100038514","name":"Goal #100038514","key":null,"type":"code_trigger","rules":[]},{"id":"100038515","name":"Goal #100038515","key":null,"type":"code_trigger","rules":[]},{"id":"100038516","name":"Goal #100038516","key":null,"type":"code_trigger","rules":[]},{"id":"100038517","name":"Goal #100038517","key":null,"type":"code_trigger","rules":[]},{"id":"100038518","name":"Goal #100038518","key":null,"type":"code_trigger","rules":[]},{"id":"100038519","name":"Goal #100038519","key":null,"type":"code_trigger","rules":[]},{"id":"100038520","name":"Goal #100038520","key":null,"type":"code_trigger","rules":[]},{"id":"100038521","name":"Goal #100038521","key":null,"type":"code_trigger","rules":[]},{"id":"100038522","name":"Goal #100038522","key":null,"type":"code_trigger","rules":[]},{"id":"100038523","name":"Goal #100038523","key":null,"type":"code_trigger","rules":[]},{"id":"100038524","name":"Goal #100038524","key":null,"type":"code_trigger","rules":[]},{"id":"100038525","name":"Goal #100038525","key":null,"type":"code_trigger","rules":[]},{"id":"100038526","name":"Goal #100038526","key":null,"type":"code_trigger","rules":[]},{"id":"100038530","name":"Goal #100038530","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"nav-links\"] ul li a"}},{"id":"100038531","name":"Goal #100038531","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"nav-links\"] a[href=\"\/products\/auk-mini-2\"]"}},{"id":"100038532","name":"Goal #100038532","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"nav-links\"] a[href=\"\/products\/auk-mini\"]"}},{"id":"100038533","name":"Goal #100038533","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"nav-links\"] a[href=\"\/collections\"]"}},{"id":"100038534","name":"Goal #100038534","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"nav-links\"] a[href=\"\/pages\/auk-mini-1-vs-2\"]"}},{"id":"100038535","name":"Goal #100038535","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"nav-links\"] a[href=\"\/pages\/technical-specifications\"]"}},{"id":"100038536","name":"Goal #100038536","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"nav-links\"] a[href=\"\/pages\/our-story\"]"}},{"id":"100038537","name":"Goal #100038537","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"nav-links\"] a[href=\"https:\/\/support.auk.com\"]"}},{"id":"100038538","name":"Goal #100038538","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"nav-links\"] a[href=\"\/policies\/terms-of-service\"]"}},{"id":"100038539","name":"Goal #100038539","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"nav-links\"] a[href=\"\/pages\/accessibility-statement\"]"}},{"id":"100038540","name":"Goal #100038540","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"nav-links\"] a[href=\"\/pages\/contact\"]"}},{"id":"100038541","name":"Goal #100038541","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"nav-links\"] a[href=\"\/pages\/what-can-i-grow-1\"]"}},{"id":"100038542","name":"Goal #100038542","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"nav-links\"] a[href=\"\/pages\/how-it-works-1\"]"}},{"id":"100038543","name":"Goal #100038543","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"nav-links\"] a[href=\"\/pages\/reviews\"]"}},{"id":"100038544","name":"Goal #100038544","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"nav-links\"] a[href=\"\/pages\/faqs-specifications\"]"}},{"id":"100038552","name":"Goal #100038552","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"[data-testid=\"nav-links\"] a[href=\"\/collections\/gift-cards\"]"}},{"id":"100038573","name":"Goal #100038573","key":null,"type":"clicks_element","rules":[],"settings":{"selector":".cre-t-23-cta"}},{"id":"100038574","name":"Goal #100038574","key":null,"type":"clicks_element","rules":[],"settings":{"selector":"#auk-mini-2 [data-testid=\"add-to-cart\"]"}},{"id":"100038580","name":"Goal #100038580","key":null,"type":"clicks_element","rules":[],"settings":{"selector":".shopify-section.ProductBlock:not(.cre-t-22-auk-at-top) [data-testid=\"add-to-cart\"]"}},{"id":"100038581","name":"Goal #100038581","key":null,"type":"clicks_element","rules":[],"settings":{"selector":".shopify-section.ProductBlock.cre-t-22-auk-at-top [data-testid=\"add-to-cart\"]"}},{"id":"100038582","name":"Goal #100038582","key":null,"type":"clicks_element","rules":[],"settings":{"selector":".shopify-section.ProductBlock [data-testid=\"add-to-cart\"]"}}],"locations":[{"id":"100012108","key":null,"name":"Location #100012108","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.auk.com\/products\/auk-mini-2"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.auk.com\/products\/auk-mini-2"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.auk.com\/products\/auk-mini-2\/"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.auk.com\/products\/auk-mini-2\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100012161","key":null,"name":"Location #100012161","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.auk.com\/products\/auk-mini-2"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100012181","key":null,"name":"Location #100012181","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_AUK15_Experiment == 1));
}}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.auk.com\/products\/auk-mini-2"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100012182","key":null,"name":"Location #100012182","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.auk.com\/products\/auk-mini-2"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.auk.com\/products\/auk-mini-2"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return (( window.test_AUK17_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100012186","key":null,"name":"Location #100012186","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_AUK16_Experiment == 1));
}}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.auk.com\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100012196","key":null,"name":"Location #100012196","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.auk.com\/products\/auk-mini-2"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100012200","key":null,"name":"Location #100012200","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_AUK22_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100012205","key":null,"name":"Location #100012205","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_AUK23_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}}],"archived_experiences":[],"features":[],"_s_t":"2026-12-09 15:38:06Z","is_debug":false};!function(){var e;!function(){"use strict";var t={679:function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0}),t.isV3EditorControl=t.getV3IframeContainer=t.domRootId=t.VE_PARAMS=t.log=void 0;const o=r(355);t.log=function(e){console.log(`%cConvert VE: ${e}`,"border: 1px solid #40b040; border-radius: 10px; padding: 3px 8px 2px 8px; background: #00ff0030; color: #008000")},t.VE_PARAMS=["visualEditor","_conv_eignore","_conv_eforce","_conv_limited","convert_action","convert_e","convert_v"],t.domRootId="convert_root",t.getV3IframeContainer=function(){return document.getElementById(o.V3_IFRAME_ID)},t.isV3EditorControl=function(e){const t=document.getElementById(o.V3_IFRAME_CONTAINER_ID),r=document.getElementById(o.V3_IFRAME_TOGGLE_ID);return t&&([t,r].includes(e)||t.contains(e)||r.contains(e))}},295:function(e,t,r){var o;Object.defineProperty(t,"__esModule",{value:!0}),t.capitalizeString=void 0;const n=r(679),l=r(339);class i{static getNodeFromSelector(e){var t;return null!==(t=document.querySelector(e))&&void 0!==t?t:null}}t.default=i,o=i,i.convertStylesheetId="__convert_styles",i.getBodyChildNodes=(e=!0)=>{const t=e?document.querySelector("body").cloneNode(!0):document.querySelector("body");return e&&([...t.querySelectorAll("body *")].filter((e=>e.onclick||e.onmousedown||e.onmouseup)).forEach((e=>["onclick","onmousedown","onmouseup"].forEach((t=>{e[t]&&(e.setAttribute("conv_"+t,e.getAttribute(t)),e.removeAttribute(t))})))),[...t.querySelectorAll("body a")].filter((e=>e.getAttribute("href"))).forEach((e=>{e.setAttribute("conv_href",e.getAttribute("href")),e.removeAttribute("href")})),[...t.querySelectorAll("body *")].forEach((e=>e.addEventListener("click",(e=>{e.stopPropagation(),e.preventDefault()}),{capture:!0})))),[...t.children].filter((e=>"SCRIPT"!==e.tagName&&e.id!==n.domRootId))},i.removeCustomCss=()=>{document.querySelectorAll("#"+o.convertStylesheetId).forEach((e=>e.remove()))},i.applyCustomCss=e=>{const t=document.createElement("style");t.id=o.convertStylesheetId,t.innerHTML=e,document.head.appendChild(t)},i.setBodyChildren=(e,t=!1)=>{const r=document.querySelector("body");Array.from(r.children).forEach((e=>{var t;"SCRIPT"!==e.tagName&&e.id!==n.domRootId&&(null===(t=e.parentNode)||void 0===t||t.removeChild(e))})),e.forEach((e=>{r.appendChild(t?e:e.cloneNode(!0))}))},i.escapeCssSelector=(e,t=!1)=>null==e?void 0:e.replaceAll(/([^\\]?)\\+(\d+)/g,t?"$1\\\\$2":"$1\\$2"),i.selectorToStorageForm=l.selectorToStorageForm,i.selectorForDisplay=l.selectorForDisplay,i.selectorToQueryForm=l.selectorToQueryForm,t.capitalizeString=function(e){var t;return String(null!==(t=null==e?void 0:e[0])&&void 0!==t?t:"").toUpperCase()+String(null!=e?e:"").slice(1)}},964:function(e,t){Object.defineProperty(t,"__esModule",{value:!0})},339:function(e,t,r){var o;Object.defineProperty(t,"__esModule",{value:!0}),t.selectorToQueryForm=t.selectorForDisplay=t.selectorToStorageForm=t.STRUCTURAL_PSEUDO_NAMES=void 0;const n=r(679),l=r(355),i=r(305);var c=r(305);Object.defineProperty(t,"STRUCTURAL_PSEUDO_NAMES",{enumerable:!0,get:function(){return c.STRUCTURAL_PSEUDO_NAMES}}),Object.defineProperty(t,"selectorToStorageForm",{enumerable:!0,get:function(){return c.selectorToStorageForm}}),Object.defineProperty(t,"selectorForDisplay",{enumerable:!0,get:function(){return c.selectorForDisplay}}),Object.defineProperty(t,"selectorToQueryForm",{enumerable:!0,get:function(){return c.selectorToQueryForm}});class a{static getNodeFromSelector(e){var t;return null!==(t=document.querySelector(e))&&void 0!==t?t:null}}t.default=a,o=a,a.convertStylesheetId="__convert_styles",a.removeCustomCss=()=>{document.querySelectorAll("#"+o.convertStylesheetId).forEach((e=>e.remove()))},a.applyCustomCss=e=>{const t=document.createElement("style");t.id=o.convertStylesheetId,t.innerHTML=e,document.head.appendChild(t)},a.escapeCssSelector=(e,t=!1)=>null==e?void 0:e.replaceAll(/([^\\]?)\\+(\d+)/g,t?"$1\\\\$2":"$1\\$2"),a.selectorToStorageForm=i.selectorToStorageForm,a.selectorForDisplay=i.selectorForDisplay,a.selectorToQueryForm=i.selectorToQueryForm,a.kebabiseCamelCase=e=>e.replace(/([A-Z])/g,"-$1").toLowerCase(),a.capitalise=e=>e&&e[0].toUpperCase()+e.slice(1),a.queryByChangeId=e=>document.querySelectorAll(`[data-convert-change-id="${e}"]`),a.queryExtendedSelector=e=>{const t=document.querySelectorAll(a.selectorToQueryForm(e.value)),r=a.queryByChangeId(e.changeId),o=[...r.length>0?r:t],i=e.changeId?o.filter((t=>{var r;return!(null===(r=t.parentElement)||void 0===r?void 0:r.closest(`[data-convert-change-id="${e.changeId}"]`))})):o;return document.getElementById(l.V3_IFRAME_ID)?i.filter((e=>!(0,n.isV3EditorControl)(e))):i}},305:function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.selectorToQueryForm=t.getCleanedPageHtml=t.getElementsHtmlBySelector=t.selectorForDisplay=t.selectorToStorageForm=t.STRUCTURAL_PSEUDO_NAMES=void 0,t.STRUCTURAL_PSEUDO_NAMES=new Set(["active","after","any-link","before","blank","checked","current","default","defined","dir","disabled","drop","empty","enabled","first","first-child","first-of-type","fullscreen","future","focus","focus-visible","focus-within","has","host","host-context","hover","indeterminate","in-range","invalid","is","lang","last-child","last-of-type","left","link","local-link","marker","not","nth-child","nth-col","nth-last-child","nth-last-col","nth-last-of-type","nth-of-type","only-child","only-of-type","optional","out-of-range","past","placeholder","placeholder-shown","read-only","read-write","required","right","root","scope","selection","target","target-within","user-invalid","valid","visited","where"]);const r=/^:?([a-zA-Z][a-zA-Z0-9-]*)(?:\(|$|[^a-zA-Z0-9-])/;function o(e,o){const n=r.exec(e.slice(o+1));return!(!n||!t.STRUCTURAL_PSEUDO_NAMES.has(n[1]))}function n(e,t){let r=t+1;const o=e.length;for(;r<o&&"]"!==e[r];)if("\\"===e[r])r+=2;else if('"'===e[r]||"'"===e[r]){const t=e[r];for(r++;r<o&&e[r]!==t;)"\\"===e[r]&&r++,r++;r++}else r++;return r<o?r+1:r}t.selectorToStorageForm=function(e){return null==e?void 0:e.replaceAll(/\\([:|])/g,"$1")},t.selectorForDisplay=function(e){return null==e?void 0:e.replaceAll(/\\([^[\]0-9a-fA-F\s])/g,"$1")};const l=["script:not([src])","style",'link[rel="stylesheet"]',"#convert_root","[data-convert]",'[id^="convert-"]',"noscript",'iframe[style*="display: none"]','iframe[style*="display:none"]'].join(", ");t.getElementsHtmlBySelector=function(e){const t=document.querySelectorAll(e);let r="";return t.forEach((e=>{r+=e.outerHTML})),r.length>2e4&&(r=r.substring(0,2e4)+"\x3c!-- truncated --\x3e"),r||(r=`\x3c!-- no elements matched "${e}" --\x3e`),r},t.getCleanedPageHtml=function(){const e=document.body.cloneNode(!0);e.querySelectorAll(l).forEach((e=>e.remove())),e.querySelectorAll("script[src]").forEach((e=>{e.textContent=""})),e.querySelectorAll("svg").forEach((e=>{for(;e.firstChild;)e.removeChild(e.firstChild)}));let t=e.outerHTML.replace(/[^\S\n]+/g," ").replace(/\n[^\S\n]*/g,"\n").replace(/\n{2,}/g,"\n");return t.length>8e4&&(t=t.substring(0,8e4)+"\x3c!-- truncated --\x3e"),t},t.selectorToQueryForm=function(e){if(!e)return e;let t="",r=0;const l=e.length;for(;r<l;){const l=e[r];if("["!==l)"\\"!==l?":"!==l?"|"!==l?(t+=l,r++):(t+=String.raw`\|`,r++):(t+=o(e,r)?":":String.raw`\:`,r++):(t+=e.slice(r,r+2),r+=2);else{const o=n(e,r);t+=e.slice(r,o),r=o}}return t}},355:function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.OPACITY_TIMEOUT=t.V3_OVERLAY_HEADER_ID=t.V3_IFRAME_TOGGLE_ID=t.V3_IFRAME_CONTAINER_ID=t.V3_IFRAME_ID=void 0,t.V3_IFRAME_ID="convert-visual-editor-iframe",t.V3_IFRAME_CONTAINER_ID="convert-visual-editor-iframe-container",t.V3_IFRAME_TOGGLE_ID="convert-visual-editor-toggle-button",t.V3_OVERLAY_HEADER_ID="convert-visual-editor-overlay-header",t.OPACITY_TIMEOUT="0.4s"}},r={};function o(e){var n=r[e];if(void 0!==n)return n.exports;var l=r[e]={exports:{}};return t[e](l,l.exports,o),l.exports}var n={};!function(){var e=n;Object.defineProperty(e,"__esModule",{value:!0});const t=o(295);o(964);const r=o(679),l={rearrange(e,t){var r;const o=null==e?void 0:e.parentElement,n=t>[...o.children].findIndex((t=>t.id===e.id))?t+1:t;null===(r=null==e?void 0:e.setAttribute)||void 0===r||r.call(e,"data-convert",""),t<o.children.length-1?null==o||o.insertBefore(e,null==o?void 0:o.children.item(n)):null==o||o.appendChild(e)},safeSetAttribute(e,t,r){if(e){const o=document.querySelector(e);o&&(o[t]=r)}},replaceCustomVariables(e){return this.variables&&"object"==typeof this.variables?e.replaceAll(/{{(\w+)}}/g,((e,t)=>t in this.variables?this.variables[t]:e)):e},applyStyles(e,t,r,o){var n;if(r=JSON.parse(r),e){let l="";Object.keys(r).forEach((n=>{const i=n.replaceAll(/([A-Z])/g,(e=>"-"+e.toLowerCase()));if("backgroundImage"===n)if(o)l+="position: relative; overflow: hidden; ",this.insertAdjacentHTML(e,"beforeend",`<img data-selector="${t}" src="${r[n]}" alt="" style="position: absolute; left: 0; top: 0; width: 100%; z-index: 9999;" />`);else{l+=`${i}: `,l+=["none","unset"].includes(r[n])?`${r[n]}; `:`url('${r[n]}'); `}else{const e=r[n],t=["left","top","width","height","bottom","right"].includes(n)&&String(parseInt(e))===String(e)?"px":"";l+=`${i}: ${e}${t} ${["left","top","bottom","right"].includes(n)?"!important":""}; `}})),e.style.cssText+=l,null===(n=null==e?void 0:e.setAttribute)||void 0===n||n.call(e,"data-convert","")}return this},insertAdjacentHTML(e,t,r,o,n="html"){if(this.skipInsertedElements)return;const l=this._getExistingInsertedElement(e,o,t,n),i=this._addMarker(this.replaceCustomVariables(r),t,o,n);switch(l?l.outerHTML=i:null==e||e.insertAdjacentHTML(t,i),t){case"beforebegin":return null==e?void 0:e.previousElementSibling;case"afterbegin":return null==e?void 0:e.firstElementChild;case"beforeend":return null==e?void 0:e.lastElementChild;case"afterend":return null==e?void 0:e.nextElementSibling}},_getExistingInsertedElement(e,t,r,o){var n,l,i;if(!t||!r)return;const c=`[data-convert-insert-${r}-${o}="${(null!=t?t:"").replaceAll(/([\\"\]])/g,"\\$1")}"]`;switch(r){case"beforebegin":case"afterend":return null!==(l=null===(n=null==e?void 0:e.parentElement)||void 0===n?void 0:n.querySelector(c))&&void 0!==l?l:void 0;case"afterbegin":case"beforeend":return null!==(i=null==e?void 0:e.querySelector(c))&&void 0!==i?i:void 0}},_addMarker(e,t,r,o){if(!e)return"";const n=document.createElement("div");n.innerHTML=(null!=e?e:"").trim();const l=1===n.childElementCount?n.firstElementChild:n;return l.dataset[`convertInsert${this._capitalise(t)}${this._capitalise(o)}`]=r,l.dataset.convert="",l.outerHTML},_capitalise(e){return e&&e[0].toUpperCase()+e.slice(1)},matchUrl(e,t){const r=e.substring(0,e.indexOf("?")<0?e.length:e.indexOf("?"));if(r===t||e===t)return!0;try{if(t.startsWith("http://www.")||t.startsWith("https://www.")?(t.startsWith("http://www.")&&(t=t.replace("http://www.","http://(www.)?")),t.startsWith("https://www.")&&(t=t.replace("https://www.","https://(www.)?"))):t.startsWith("http://")?t=t.replace("http://","http://(www.)?"):t.startsWith("https://")&&(t=t.replace("https://","https://(www.)?")),t.endsWith("/")||(t+="/"),r.match(t+"?$"))return!0}catch(e){return!1}return!1},about(){return"I am T:v1"},applyChange(e,o,n,l){var i,c,a,s,d,u;const h=new URLSearchParams(location.search);r.VE_PARAMS.forEach((e=>h.delete(e)));const v=h.size?"?"+h.toString():"";if(n&&!this.matchUrl(window.location.origin+window.location.pathname+v+window.location.hash,n))return!0;if(o.lockToDevice&&((null!==(i=o.lockToDevice.minWidth)&&void 0!==i?i:0)>=window.innerWidth||(null!==(c=o.lockToDevice.maxWidth)&&void 0!==c?c:9e4)<window.innerWidth))return(0,r.log)(`change to <${e}> is ignored for the current device screen width (${window.innerWidth}px). Locked to ${JSON.stringify(o.lockToDevice)}`),!0;const p=o.originalSelector!==e&&o.originalSelector?o.originalSelector:e,m=[...null!==(a=document.querySelectorAll(p))&&void 0!==a?a:[]],f=l?m.filter((e=>{var t;return!(null===(t=e.parentElement)||void 0===t?void 0:t.closest(`[data-convert-change-id="${l}"]`))})):m;if(!window.__convertVisualEditorAppLoaded)switch(null===(s=o.popupTrigger)||void 0===s?void 0:s.type){case"click":case"load":f.forEach((e=>{var t;!function(e,t,r){var o;const n=String(null!==(o=e.getAttribute(t))&&void 0!==o?o:"").trim().replaceAll(new RegExp(String.raw`\s*(window\.)?convertPopups.open\('[^']+'\);?\s*`,"g"),"");e.setAttribute(t,`window.convertPopups.open('${r}'); ${n.trim()}`)}(e,"on"+(null===(t=o.popupTrigger)||void 0===t?void 0:t.type),o.popupTrigger.id)}));break;case"scroll":window.convertPopups.registerScrollTrigger(p,o.popupTrigger.id)}if(!f.length)return null;o.elementId&&(f[0].id=o.elementId,null===(u=null===(d=f[0])||void 0===d?void 0:d.setAttribute)||void 0===u||u.call(d,"data-convert","")),l&&f.forEach((e=>{e.dataset.convertChangeId!==String(l)&&(e.dataset.convertChangeId=String(l))})),o.outerHtml&&f.forEach(((e,t)=>{var r,n,i,c;if(!(null==e?void 0:e.parentNode))return;const a=e.parentNode,s=Array.from(a.children).indexOf(e),d=document.createElement("div"),u=this.replaceCustomVariables(o.outerHtml);d.innerHTML="<"===u.trim().slice(0,1)&&">"===u.trim().slice(-1)?u:`<div>${u}</div>`,(null!==(r=o.assignedElementId)&&void 0!==r?r:e.id)&&(d.children[0].id=null!==(n=o.assignedElementId)&&void 0!==n?n:e.id),null===(c=null===(i=d.childNodes[0])||void 0===i?void 0:i.setAttribute)||void 0===c||c.call(i,"data-convert",""),a.replaceChild(d.childNodes[0],e);const h=a.children[s];f[t]=h,l&&h&&(h.dataset.convertChangeId=String(l))})),o.innerText&&f.forEach((e=>{var t;const r=document.createElement("textarea");r.innerHTML=this.replaceCustomVariables(o.innerText),e.innerText=r.value,null===(t=null==e?void 0:e.setAttribute)||void 0===t||t.call(e,"data-convert",""),r.remove()}));const g=[];return o.insertHtml&&f.forEach((r=>{Object.keys(o.insertHtml).forEach((n=>{if(o.insertHtml[n]){const i=this.insertAdjacentHTML(r,n,o.insertHtml[n],e);if(!(i instanceof HTMLElement))return;i.dataset[`convertInsert${(0,t.capitalizeString)(n)}Html`]=e,l&&i.dataset.convertChangeId!==String(l)&&(i.dataset.convertChangeId=String(l)),g.push(i)}}))})),o.insertImage&&f.forEach((e=>{const t=this.insertAdjacentHTML(e,"afterbegin",o.insertImage);g.push(t)})),o.imageSourceSet&&f.forEach((e=>{const t=this.insertAdjacentHTML(e,"afterbegin",o.imageSourceSet);g.push(t)})),o.styles&&f.forEach((t=>{this.applyStyles(t,e,o.styles,o.setImageAsBadge)})),o.rearrange>=0&&this.rearrange(f[0],o.rearrange),{elements:f,insertedElements:g}}};e.default=l}(),e=n}(),window.convert_temp=window.convert_temp||{},convert_temp.toolkit=e.default}();
		
			
			window.convert = window.convert || {};
			if (window.convert_temp) {
				if (convert_temp.jQuery) convert.$ = convert_temp.jQuery;
				convert.T = window.convert_temp.toolkit;
				delete window.convert_temp;
			}
			
		
		const convertMap={"fire":"S","args":"D","err":"M","removeListeners":"C","experience":"L","variation":"N","match_type":"Wt","matching":"Qt","tld":"Zt","hosts":"Yt","splitTests":"Ae","enableVariation":"Ne","triggerExperimentVariation":"Te","triggerExperienceVariation":"Pe","variationId":"qe","assignVariation":"Ve","executeMissingDataExperiences":"Be","visitorId":"ze","triggerIntegrations":"Ge","checkExperiments":"He","checkExperiences":"We","doNotRunExperiences":"Qe","disableExperience":"Je","enableExperience":"Ke","disableVariation":"Ze","executeExperiment":"Ye","executeExperience":"Xe","executeExperienceLooped":"ii","experiences":"ni","breakExecution":"ai","isPreview":"ui","splitTest":"gi","debugData":"fi","global_js":"ki","variations":"Si","changes":"$i","placeholders":"Ci","settings":"Ei","project":"ji","putData":"Pi","bucketing":"qi","eventType":"Vi","runVariation":"Qi","locations":"Ki","trigger":"Zi","firstTime":"Yi","isQAOverlay":"Xi","previewExperience":"ts","isAudienceAgnostic":"es","decidedVariation":"ss","forcedExperience":"rs","selectVariationById":"us","visitorProperties":"gs","enableTracking":"ws","environment":"Is","experience_id":"xs","variation_id":"ks","experienceName":"Ss","experience_name":"$s","variationName":"Ds","global_css":"Es","split_original":"Ts","consentRequired":"Vs","traffic_allocation":"Bs","secure":"zs","forceCookieSecure":"Js","experiencesGoals":"Dr","goals":"Mr","currentData":"Er","domains":"Fr","geo":"Gr","weather":"Hr","sessionHash":"sn","archived_experiences":"cn","durable_visitor_id":"ln","returning":"un","activatedFirstTime":"Mn","activated_first_time":"Cn","isPreviewURL":"jn","segmentId":"Nn","selectCustomSegmentsByIds":"Tn","goalId":"Vn","goal_id":"Un","triggerConversion":"wo","customDimensions":"yo","triggerConversions":"Io","sendRevenue":"bo","fromAutoPickRevenue":"ko","forceMultiple":"So","pushRevenue":"$o","recheck_goals":"Do","recheckGoals":"Mo","processDone":"jo","tracked_items":"To","triggering_type":"zo","only_where_experience_runs":"Jo","ga_event":"th","bucketingData":"oh","goalData":"hh","min_order_value":"ah","max_order_value":"dh","account_id":"xh","contentSecurityPolicyNonce":"kh","setClientLevel":"Oh","customDomain":"Nh","isTrackingEnabled":"qh","getVisitorSegments":"Vh","pluginId":"Bh","releaseQueue":"zh","placeVisitorIntoSegment":"Kh","checkSegments":"Zh","checkSegmentLooped":"Xh","putSegments":"da","screenWidth":"ma","screenHeight":"_a","isRuleMatched":"La","OR":"Na","negated":"qa","AND":"Va","OR_WHEN":"Ba","rule_type":"Ga","utc_offset":"Ka","getUrl":"ec","getUrlWithQuery":"rc","getQueryString":"nc","getPageTagPageType":"hc","getPageTagCategoryId":"ac","getPageTagCategoryName":"lc","getPageTagProductSku":"dc","getPageTagProductName":"uc","getPageTagProductPrice":"gc","getPageTagCustomerId":"fc","getPageTagCustom1":"vc","getPageTagCustom2":"mc","getPageTagCustom3":"_c","getPageTagCustom4":"wc","getWeatherCondition":"yc","getJsCondition":"Ic","useSignals":"bc","getIsDesktop":"xc","getIsMobile":"kc","getIsTablet":"Sc","getUserAgent":"$c","getOs":"Dc","getBrowserVersion":"Mc","getBrowserName":"Cc","getProjectTimeMinuteOfHour":"Ec","getProjectTimeHourOfDay":"Oc","getProjectTimeDayOfWeek":"jc","getLocalTimeMinuteOfHour":"Ac","getLocalTimeHourOfDay":"Rc","getLocalTimeDayOfWeek":"Lc","getBucketedIntoSegment":"Nc","getBucketedIntoExperience":"Tc","getVisitsCount":"Pc","getVisitorType":"qc","getVisitorId":"Vc","getVisitorDataExists":"Uc","getCookie":"Bc","getVisitDuration":"Fc","getGoalTriggered":"zc","getPagesVisitedCount":"Gc","getLanguage":"Hc","getDaysSinceLastVisit":"Wc","getRegion":"Qc","getCountry":"Jc","getCity":"Kc","getAvgTimePage":"Zc","getSourceName":"Yc","getMedium":"Xc","getKeyword":"el","getCampaign":"il","redistribute":"gl","batchSize":"Il","releaseInterval":"bl","sdkKey":"Ol","enrichData":"Ll","visitors":"Nl","tracking":"Pl","disableTracking":"Wl","matchRulesByField":"ud","locationProperties":"gd","selectLocations":"yd","identityField":"Id","site_area":"bd","audiences":"xd","matching_options":"Sd","throttleChanges":"Cu","useMutationObserver":"Eu","showBody":"Ru","currentExperiences":"Wu","changeId":"Ju","renderComplete":"eg","usePolling":"og","useSPAOptimizations":"bg","currentUrl":"Sg","isRedirect":"$g","isEditor":"Dg","multipage_pages":"Bg","percentage":"Zg","allow_crossdomain_tracking":"ff","integrations":"Sf","google_analytics":"Cf","integration":"Lf","integrationVariables":"Tf","data_anonymization":"qf","isIntercepting":"rp","auto_revenue_tracking":"op","quantity":"hp","no_wait_pageview":"lp","measurementId":"fp","user_id":"wp","user_properties":"yp","_elevar_internal":"Ip","cookie_expires":"bp","getSegments":"Dp","identify":"sv","preventBodyAutoshow":"rv","resetData":"nv","fromApi":"ov","consentGiven":"hv","setIntegrationVariable":"av","triggerLocation":"cv","enablePreview":"lv","disablePreview":"dv","onAdditionalData":"uv","getAllVisitorData":"fv","getCurrentVisitorData":"vv","getUserData":"mv","getUrlParameter":"_v","crazyegg":"Fv","clicktale":"zv","hotjar":"Gv","baidu":"Hv","clicky":"Wv","cnzz":"Qv","econda":"Jv","eulerian":"Kv","gosquared":"Zv","heapanalytics":"Yv","mouseflow":"Xv","piwik":"tm","segmentio":"im","sitecatalyst":"sm","ysance":"rm","custom_domain":"am","preview":"lm","isLocationAgnostic":"dm","editor":"um","delayRun":"pm","do_not_track":"Mm","global_privacy_control":"Cm","runExperiences":"Rm","variables":"Tm","global_javascript":"qm","global_javascript_placeholders":"Hm","locationAgnostic":"Jm","audienceAgnostic":"Km","visitor_insights":"e_","sampling_rate":"i_","tracking_id":"s_","customDomainVersion":"r_","visitorInsightsId":"n_","nonCollectingExperiences":"o_","signals_enabled":"h_","delayContinuousActivation":"a_","interceptEventsEarly":"c_","customVariable":"l_","browsing":"u_","thisRun":"f_","kissmetrics":"dC","mixpanel":"kR","luckyorange":"Xk","googletagmanager":"Uf","microsoft_clarity":"We","twipla":"mr","woopra":"De","yandex":"ao"};const convertPlaceholders = {};(()=>{var t,e,i,s,r,n,o,h,a,c=Object.create,l=Object.defineProperty,d=Object.getOwnPropertyDescriptor,u=Object.getOwnPropertyNames,g=Object.getPrototypeOf,f=Object.prototype.hasOwnProperty,p=(t=function(t){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+t+'" is not supported')},typeof require<"u"?require:typeof Proxy<"u"?new Proxy(t,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):t),v=(e={o(t,e){!function(){let t=this,i=t=>(new TextEncoder).encode(t);function s(t,e){let s,r,n,o,h,a,c,l;for("string"==typeof t&&(t=i(t)),s=3&t.length,r=t.length-s,n=e,h=3432918353,a=461845907,l=0;l<r;)c=255&t[l]|(255&t[++l])<<8|(255&t[++l])<<16|(255&t[++l])<<24,++l,c=(65535&c)*h+(((c>>>16)*h&65535)<<16)&4294967295,c=c<<15|c>>>17,c=(65535&c)*a+(((c>>>16)*a&65535)<<16)&4294967295,n^=c,n=n<<13|n>>>19,o=5*(65535&n)+((5*(n>>>16)&65535)<<16)&4294967295,n=27492+(65535&o)+(((o>>>16)+58964&65535)<<16);switch(c=0,s){case 3:c^=(255&t[l+2])<<16;case 2:c^=(255&t[l+1])<<8;case 1:c^=255&t[l],c=(65535&c)*h+(((c>>>16)*h&65535)<<16)&4294967295,c=c<<15|c>>>17,c=(65535&c)*a+(((c>>>16)*a&65535)<<16)&4294967295,n^=c}return n^=t.length,n^=n>>>16,n=2246822507*(65535&n)+((2246822507*(n>>>16)&65535)<<16)&4294967295,n^=n>>>13,n=3266489909*(65535&n)+((3266489909*(n>>>16)&65535)<<16)&4294967295,n^=n>>>16,n>>>0}let r=s;if(r.v2=function(t,e){"string"==typeof t&&(t=i(t));let s,r=t.length,n=e^r,o=0;for(;r>=4;)s=255&t[o]|(255&t[++o])<<8|(255&t[++o])<<16|(255&t[++o])<<24,s=1540483477*(65535&s)+((1540483477*(s>>>16)&65535)<<16),s^=s>>>24,s=1540483477*(65535&s)+((1540483477*(s>>>16)&65535)<<16),n=1540483477*(65535&n)+((1540483477*(n>>>16)&65535)<<16)^s,r-=4,++o;switch(r){case 3:n^=(255&t[o+2])<<16;case 2:n^=(255&t[o+1])<<8;case 1:n^=255&t[o],n=1540483477*(65535&n)+((1540483477*(n>>>16)&65535)<<16)}return n^=n>>>13,n=1540483477*(65535&n)+((1540483477*(n>>>16)&65535)<<16),n^=n>>>15,n>>>0},r.v3=s,typeof e<"u")e.exports=r;else{let e=t.murmur;r.noConflict=function(){return t.murmur=e,r},t.murmur=r}}()}},function(){return i||(0,e[u(e)[0]])((i={exports:{}}).exports,i),i.exports}),m=class{constructor(t,{h:e}={}){this.u={},this.p={},this._=e,this.I=t?.k||(t=>t)}on(t,e){(this.u[t]=this.u[t]||[]).push(e),Object.hasOwnProperty.call(this.p,t)&&this.S(t,this.p[t].D,this.p[t].M)}C(t){Object.hasOwnProperty.call(this.u,t)&&delete this.u[t],Object.hasOwnProperty.call(this.p,t)&&delete this.p[t]}S(t,e=null,i=null,s=!1){for(let s of this.u[t]||[])if(Object.hasOwnProperty.call(this.u,t)&&"function"==typeof s)try{s.apply(null,[this.I(e),i])}catch{}s&&!Object.hasOwnProperty.call(this.p,t)&&(this.p[t]={D:e,M:i})}},_=((s=_||{}).O="convert.com_variation_not_decided",s),w=["events","Mr","xd","Ki","segments","ni","cn","experiences.variations","features","features.variables"],y={j:"Mr",A:"xd",location:"Ki",R:"segments",L:"ni",N:"experiences.variations",T:"features"},I="Unsupported response type",b=((r=b||{})[r.P=0]="TRACE",r[r.V=1]="DEBUG",r[r.U=2]="INFO",r[r.B=3]="WARN",r[r.ERROR=4]="ERROR",r[r.F=5]="SILENT",r),x=((n=x||{}).G="log",n.P="trace",n.V="debug",n.U="info",n.B="warn",n.ERROR="error",n),k=((o=k||{}).H="convert.com_no_data_found",o.W="convert.com_need_more_data",o),S=((h=S||{}).J="country",h.K="browser",h.Z="devices",h.Y="source",h.X="campaign",h.tt="visitorType",h.et="customSegments",h),$="data-convert",D="convert-hide-body",M="convert-css",C=["trace","debug","info","warn","error","log"],E=[{s:"google.",q:"q"},{s:"search.yahoo.",q:"p"},{s:"bing.com/search",q:"q"},{s:"search.about.com",q:"q"},{s:"alexa.com/search",q:"q"},{s:"ask.com",q:"q"},{s:"aol/search",q:"q"},{s:"yandsearch",q:"text"}],O={it:1,st:1,rt:1,nt:1,ot:1,ht:1,ct:1,lt:1,dt:1,ut:1,gt:1,ft:1,vt:1,_t:1,wt:1,yt:1,It:1,bt:1,xt:1,kt:1,St:1,$t:1,Dt:1,Mt:1,Ct:1,Et:1,Ot:1,jt:1},j={At:1,Rt:1,Lt:1},A=new Error("Aborting execution."),R=((a=R||{}).Nt="g",a.Tt="v",a);function L(t){return Array.isArray(t)&&t.length>0}function N(t,e,i,s=!1){try{if("object"==typeof t){let i=e.split(".").reduce((t,e)=>t[e],t);if(i||s&&(!1===i||0===i))return i}}catch{}return typeof i<"u"?i:null}function T(...t){let e=t=>t&&"object"==typeof t;return t.reduce((t,i)=>(Object.keys(i).forEach(s=>{let r=t[s],n=i[s];t[s]=Array.isArray(r)&&Array.isArray(n)?[...new Set([...n,...r])]:e(r)&&e(n)?T(r,n):n}),t),{})}function P(t){return"object"==typeof t&&null!==t&&Object.keys(t).length>0}var q=(t,e)=>{if(t===e)return!0;if("object"!=typeof t||"object"!=typeof e||null==t||null==e)return!1;let i=Object.keys(t),s=Object.keys(e);if(i.length!=s.length)return!1;for(let r of i){if(!s.includes(r))return!1;if("function"==typeof t[r]||"function"==typeof e[r]){if(t[r].toString()!=e[r].toString())return!1}else if(!q(t[r],e[r]))return!1}return!0},V=((t,e,i)=>(i=null!=t?c(g(t)):{},((t,e,i,s)=>{if(e&&"object"==typeof e||"function"==typeof e)for(let i of u(e))!f.call(t,i)&&void 0!==i&&l(t,i,{get:()=>e[i],enumerable:!(s=d(e,i))||s.enumerable});return t})(t&&t.Pt?i:l(i,"default",{value:t,enumerable:!0}),t)))(v());function U(t){return t.replace(/(?:^\w|[A-Z]|\b\w)/g,function(t,e){return 0===e?t.toLowerCase():t.toUpperCase()}).replace(/\s+/g,"")}function B(t,e=9999){return V.default.v3(String(t),e)}function F(t){if("number"==typeof t)return Number.isFinite(t);if("string"!=typeof t||!/^-?(?:(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?|\.\d+)$/.test(t))return!1;let e=parseFloat(t.replace(/,/g,""));return Number.isFinite(e)}function z(t){if("number"==typeof t)return t;let e=String(t).split(",");return parseFloat("0"==e[0]?String(t).replace(/,/g,"."):String(t).replace(/,/g,""))}var G=class{static equals(t,e,i){return Array.isArray(t)?this.qt(-1!==t.indexOf(e),i):P(t)?this.qt(-1!==Object.keys(t).indexOf(String(e)),i):(t=String(t),e=String(e),t=t.valueOf().toLowerCase(),e=e.valueOf().toLowerCase(),this.qt(t===e,i))}static less(t,e,i){return typeof(t=F(t)?z(t):t)==typeof(e=F(e)?z(e):e)&&this.qt(t<e,i)}static lessEqual(t,e,i){return typeof(t=F(t)?z(t):t)==typeof(e=F(e)?z(e):e)&&this.qt(t<=e,i)}static contains(t,e,i){return t=String(t),e=String(e),t=t.valueOf().toLowerCase(),0===(e=e.valueOf().toLowerCase()).replace(/^([\s]*)|([\s]*)$/g,"").length?this.qt(!0,i):this.qt(-1!==t.indexOf(e),i)}static isIn(t,e,i=!1,s="|"){let r=String(t).split(s).map(t=>String(t));"string"==typeof e&&(e=e.split(s)),Array.isArray(e)||(e=[]),e=e.map(t=>String(t).valueOf().toLowerCase());for(let t=0;t<r.length;t++)if(-1!==e.indexOf(r[t]))return this.qt(!0,i);return this.qt(!1,i)}static startsWith(t,e,i){return t=String(t).valueOf().toLowerCase(),e=String(e).valueOf().toLowerCase(),this.qt(0===t.indexOf(e),i)}static endsWith(t,e,i){return t=String(t).valueOf().toLowerCase(),e=String(e).valueOf().toLowerCase(),this.qt(-1!==t.indexOf(e,t.length-e.length),i)}static regexMatches(t,e,i){t=String(t).valueOf().toLowerCase(),e=String(e).valueOf();let s=new RegExp(e,"i");return this.qt(s.test(t),i)}static exists(t,e,i){return this.qt(null!=t&&""!==t,i)}static Vt(t,e,i){return this.qt(null==t||""===t,i)}static qt(t,e=!1){return e?!t:t}};G.equalsNumber=G.equals,G.matches=G.equals,G.doesNotExist=G.Vt;var H=G,W="ConvertAgent/1.0",Q=t=>!["GET","HEAD","DELETE","TRACE","OPTIONS"].includes(t.toUpperCase()),J=(t,e,i)=>{let s="";return P(t)&&!Q(e)&&(s="old-nodejs"!==i.runtime?Object.keys(t).map(e=>`${encodeURIComponent(e)}=${encodeURIComponent(t[e])}`).join("&"):i.Ut.stringify(t)),s&&`?${s}`},K={request(t){let e=t?.method?.toUpperCase()||"GET",i=t?.path?t.path.startsWith("/")?t.path:`/${t.path}`:"",s=t.Bt.endsWith("/")?t.Bt.slice(0,-1):t.Bt,r=t?.responseType||"json",n=(()=>{if(typeof window<"u")return{runtime:"browser"};if(typeof self<"u"&&"function"==typeof self?.importScripts)return{runtime:"browser"};if("function"==typeof fetch)return{runtime:"server-with-fetch"};try{return{runtime:"old-nodejs",url:p("url"),Ft:p("http"),zt:p("https"),Ut:p("querystring")}}catch{}return{runtime:"unknown"}})();return new Promise((o,h)=>{if("browser"===n.runtime||"server-with-fetch"===n.runtime){let a={method:e,keepalive:!0};t?.headers&&(a.headers=t.headers),"browser"!==n.runtime&&(a.headers||(a.headers={}),a.headers["Gt"]=W),t?.data&&Q(e)&&(a.body=JSON.stringify(t.data));let c=`${s}${i}${J(t?.data,e,n)}`;"post"===e.toLowerCase()&&typeof navigator<"u"&&navigator?.sendBeacon?navigator.sendBeacon(c,a.body)?o({data:!0,status:200,statusText:"The user agent successfully queued the data for transfer"}):h({message:I}):fetch(c,a).then(async t=>{if(200===t.status){let e={status:t.status,statusText:t.statusText,headers:t.headers,data:null};switch(r){case"json":e.data=await t.json();break;case"arraybuffer":e.data=await t.arrayBuffer();break;case"text":e.data=t;break;default:return void h({message:I})}o(e)}else h({message:t.statusText,status:t.status})}).catch(t=>{h({message:t?.message,status:t?.status,statusText:t?.statusText})})}else if("old-nodejs"===n.runtime){let a=n.url.parse(s);a.port||(a.port="https:"===a.protocol?"443":"80");let c=a.path.endsWith("/")?a.path.slice(0,-1):a.path,l="https:"===a.protocol?n.zt:n.Ft,d=[],u={hostname:a.hostname,path:`${c}${i}${J(t?.data,e,n)}`,port:a.port,method:e},g=t?.data&&Q(e)?JSON.stringify(t.data):null;t?.headers&&(u.headers=t.headers),u.headers||(u.headers={}),u.headers["Gt"]=W,g&&(u.headers["Ht"]=Buffer.byteLength(g));let f=l.request(u,t=>{t.on("data",t=>d.push(t)),t.on("end",()=>{if(200===t.statusCode){let e=Buffer.concat(d),i=e.toString(),s={status:t.statusCode,statusText:t.statusMessage,headers:t.headers,data:null};switch(r){case"json":s.data=i?JSON.parse(i):"";break;case"arraybuffer":s.data=e?.buffer;break;case"text":s.data=t;break;default:return void h({message:I})}o(s)}else h({message:t.statusMessage,status:t.statusCode})})});f.on("error",t=>{let e=t;h({message:e?.message,status:e?.code,statusText:e?.statusText})}),g&&f.write(g),f.end()}else h({message:"Unable to perform network request"})})}},Z=(t,e,i=!1)=>{if("regexMatches"===e?.Qt?.Wt){let e=new URL(t);return i||(e.search=""),e.toString()}let s=String(e?.value??""),r=new URL(t);if(!(t=>{if(t.startsWith("http"))return!1;try{return new RegExp(t,"i"),!0}catch{return!1}})(s)&&s)try{let t=new URL(s,r.origin),e=t.pathname.endsWith("/");if(e&&!r.pathname.endsWith("/")?r.pathname=`${r.pathname}/`:!e&&r.pathname.length>1&&r.pathname.endsWith("/")&&(r.pathname=r.pathname.slice(0,-1)),i){let e=t.pathname.endsWith("/")&&""!==t.search,i=!t.pathname.endsWith("/")&&""!==t.search;e&&!r.pathname.endsWith("/")?r.pathname+="/":i&&r.pathname.endsWith("/")&&(r.pathname=r.pathname.slice(0,-1))}else r.search=""}catch{i||(r.search="")}else i||(r.search="");return r.toString()},Y=(t,e=new WeakMap)=>{if("object"!=typeof t||null===t)return"function"==typeof t?t.toString():t;if(e.has(t))return e.get(t);if(Array.isArray(t)){let i=t.map(t=>Y(t,e));return e.set(t,i),i}if(P(t)){let i={};e.set(t,i);for(let s of Object.keys(t))Object.defineProperty(i,s,{get:()=>Y(t[s],e),set:e=>t[s]="function"==typeof t?e.toString():e,enumerable:!0,configurable:!0});try{return JSON.parse(JSON.stringify(i))}catch({}){}}return t},X=(t,e=!1)=>{if(typeof convertMap>"u")return t;if(e){for(let e in convertMap)if(convertMap[e]===t)return e;return t}return convertMap[t]||t},tt=(t,e=!1,i=new WeakMap)=>{if(typeof convertMap>"u"||"object"!=typeof t||null===t)return t;if(i.has(t))return i.get(t);if(Array.isArray(t)){let s=t.map(t=>tt(t,e,i));return i.set(t,s),s}if(P(t)){let s={};i.set(t,s);for(let r of Object.keys(t)){let n=X(r,e);Object.defineProperty(s,n,{get:()=>tt(t[r],e,i),set:e=>t[r]=e,enumerable:!0,configurable:!0})}return s}return t},et=(t,e)=>{if(t){for(let e in t)delete t[e],delete t[X(e)];for(let i in e)t[X(i)]=tt(e[i])}else typeof console<"u"&&console.error&&console.error("Object in scope must have a predefined value!")},it=t=>{if((t=>{if("object"!=typeof t||null===t)return!1;if(Array.isArray(t)){for(let e of t)if("function"==typeof e)return!1;return!0}let e=Object.getPrototypeOf(t);if(null!==e&&e!==Object.prototype)return!1;let i=Object.getOwnPropertyDescriptors(t);for(let t in i){let e=i[t];if(e.get||e.set||"function"==typeof e.value)return!1}return!0})(t))try{return structuredClone(t)}catch{}return"object"==typeof t&&null!==t?Array.isArray(t)?t.map(t=>it(t)):P(t)?Object.keys(t).reduce((e,i)=>(e[i]=it(t[i]),e),{}):Object.assign(Object.create(Object.getPrototypeOf(t)),t):t},st=(t,{Jt:e=!1,Kt:i}={})=>{if(e){if(!t||"object"!=typeof t||"function"==typeof t.then)return t;let e=it(t),i=t=>{if(Array.isArray(t))t.forEach(i);else if(t&&"object"==typeof t){void 0!==t.id&&void 0!==t.key&&delete t.key;for(let e of Object.keys(t))i(t[e])}};return i(e),e}return"string"==typeof t&&void 0!==i?t.replace(/[^a-zA-Z\-_.\s0-9]/g,"").slice(0,i):t},rt=(t,e)=>t.reduce((t,i,s)=>{let r;return r=P(i)?i[e]||s:i,t[r]=i||"",t},{}),nt=t=>t.filter((e,i)=>t.findIndex(t=>q(t,e))===i),ot=t=>{if("boolean"==typeof t)return t;switch(String(t).toLowerCase()){case"true":case"1":return!0}return!1};function ht(t,e=500){let i,s;return(...r)=>{let n=Date.now();i&&n<i+e?(s&&clearTimeout(s),s=setTimeout(()=>{i=Date.now(),t.apply(this,Array.prototype.slice.apply(r))},e-(n-i))):(i=n,t.apply(this,Array.prototype.slice.apply(r)))}}function at(t,e=100,i=!1){let s;return(...r)=>{let n=i&&!s;clearTimeout(s),s=setTimeout(()=>{s=null,i||t.apply(this,Array.prototype.slice.apply(r))},e),n&&t.apply(this,Array.prototype.slice.apply(r))}}var ct=(t,e)=>{let i=`www.${t}`,s=new RegExp(`^${e.replace(/\./g,"\\.").replace(/\?/g,"\\?").split("*").join(".*?")}$`);return s.test(i)||s.test(t)},lt=(t,e)=>{let i;if(t.find(({Zt:t})=>t===e))return`.${e}`;for(let{Zt:s,Yt:r}of t)if(r.find(t=>t.includes(e)||ct(e,t))){i=`.${s}`;break}return i||!1},dt=t=>JSON.stringify(t).replace(/,/g,"-").replace(/:/g,".").replace(/"/g,""),ut=t=>{if("string"!=typeof t)return{};try{return JSON.parse(t.replace(/-/g,",").replace(/\./g,":").replace(/([A-Za-z0-9]+):/g,'"$1":'))}catch({stack:e,message:i}){return typeof console<"u"&&console.error&&(console.error("Convert:",e||i),console.error("Convert:",t.replace(/-/g,",").replace(/\./g,":").replace(/([A-Za-z0-9]+):/g,'"$1":'))),{}}},gt=t=>{if(!t)return t;try{return decodeURIComponent(t.replace(/%(?![0-9a-fA-F]{2})/g,"%25"))}catch{return decodeURIComponent(t.replace(/%[0-9a-fA-F]{2}/g,"%20"))}},ft=t=>{try{return t!==decodeURIComponent(t)}catch{return!1}},pt=({url:t,attributes:e={}})=>new Promise((i,s)=>{let r=document.createElement("script");r.src=t;for(let t in e)r.setAttribute(t,e[t]);r.onload=()=>i(),r.onerror=t=>s(t);let n=document.getElementsByTagName("script")[0];n?n.parentNode.insertBefore(r,n):typeof console<"u"&&console.warn&&console.warn("Unable to find any script element in this document!")}),vt=t=>"function"==typeof t[Symbol.iterator],mt=(t,e)=>{"loading"!==document.readyState?setTimeout(()=>t(),1):document.addEventListener("DOMContentLoaded",()=>t(),{signal:e})},_t=(t,{scope:e=window,Xt:i=20,interval:s=300}={})=>{let r=0,n=async o=>{let h;h="function"==typeof t?await t():e?.[t],h?o(h):r<i?(r++,setTimeout(()=>n(o),s)):o()};return new Promise(t=>n(t))},wt=t=>{if(!t||"string"!=typeof t)return t;let e="",i=0,s=t.length,r=r=>{for(e+=r,i++;i<s&&t[i]!==r;)"\\"===t[i]&&i+1<s?(e+=t[i]+t[i+1],i+=2):(e+=t[i],i++);i<s&&(e+=t[i],i++)};for(;i<s;){let n=t[i],o=t[i+1];if("'"!==n&&'"'!==n&&"`"!==n)if("/"!==n||"/"!==o)if("/"!==n||"*"!==o)e+=n,i++;else for(i+=2;i<s-1;){if("*"===t[i]&&"/"===t[i+1]){i+=2;break}i++}else for(;i<s&&"\n"!==t[i]&&"\r"!==t[i];)i++;else r(n)}return e},yt=t=>"1"===String(t),It=["convert_action","reed_action","convert_e","convert_v","reed_a","_conv_eignore","_conv_eforce","conveforce","convert_disable","convert_log_level","convert_render","_conv_disable_spa_optimizations","convert_optout","convert_canceloptout","_conv_domtimeout","_conv_codecheck","reedge_codecheck","_conv_domain_id","visa_h","visa_d"],bt={v0:["REED_page_type","_conv_page_type"],v1:["REED_category_id","_conv_category_id"],v2:["REED_category_name","_conv_category_name"],v3:["REED_product_sku","_conv_product_sku"],v4:["REED_product_name","_conv_product_name"],v41:["REED_product_price","_conv_product_price"],v5:["REED_customer_id","_conv_customer_id"],cv1:["REED_custom_v1","_conv_custom_v1"],cv2:["REED_custom_v2","_conv_custom_v2"],cv3:["REED_custom_v3","_conv_custom_v3"],cv4:["REED_custom_v4","_conv_custom_v4"]},xt=class{constructor(t,e){this.te=e,this.href=t||document.location.href,e||(this.href=this.href.toLowerCase()),this.object=this.parse(t),this.query=this.getQuery(this.object?.query),this.hash=this.ee(this.object?.hash)}ie(){return`${this.object.protocol}//${this.object.host}${this.object.pathname}`}parse(t){if(t){let e=t.startsWith("http")?t:`${location.protocol}//${location.host}${t.startsWith("/")?t:`/${t}`}`,i=new URL(this.te?e:e.toLowerCase());return{hash:i.hash.slice(1),host:i.host,hostname:i.hostname,pathname:i.pathname,protocol:i.protocol,query:i.search.slice(1)}}return{hash:document.location.hash.slice(1),host:document.location.host,hostname:document.location.hostname,pathname:document.location.pathname,protocol:document.location.protocol,query:document.location.search.slice(1)}}create(t=[],{se:e=!1}={}){let i=this.ie(),s=Object.keys(this.query).filter(e=>!t.includes(e));s.length&&(i+=`?${s.map(t=>{let i=this.query[t];if(e){let e=this.re?.[t];if(void 0!==e&&this.ne(e)===i)return`${t}=${e}`}return`${t}=${ft(i)?i:encodeURIComponent(i)}`}).join("&")}`);let r=Object.keys(this.hash).filter(e=>!t.includes(e));return r.length&&(i+=`#${r.map(t=>{let e=this.hash[t];return`${t}${e?`=${ft(e)?e:encodeURIComponent(e)}`:""}`}).join("&")}`),i}ne(t){try{return gt((t??"").replace(/\+/g,"%20"))}catch{return String(t).replace(/\+/g," ")}}getQuery(t){if(this.query&&!t)return this.query;t||(t=this.object?.query);let e,i,s,r={},n={},o=t?.split("&")||[];for(i=0,s=o.length;i<s;i++){if(!o[i].trim())continue;e=o[i].split("=");let t=e.shift(),s=e.join("=");t.trim()&&(n[t]=s??"",r[t]=this.ne(s))}return this.query=r,this.re=n,r}ee(t){if(this.hash&&!t)return this.hash;if(!t)return{};let e,i,s,r={},n=(t||this.object?.hash||"").split("&");for(i=0,s=n.length;i<s;i++){e=n[i].split("=");let t=e.shift(),s=e.join("=");if(t.trim())try{r[t]=s?gt(s.replace(/\+/g,"%20")):""}catch{r[t]=s?String(s).replace(/\+/g," "):""}}return this.hash=r,r}},kt=class{constructor({config:t,data:e,state:i,oe:s,request:r,remote:n,he:o,ae:h,h:a,ce:c,le:l,de:d,ue:u,segments:g,visitor:f}){this.ge=t,this.fe=e,this.pe=i,this.ve=r,this.me=n,this._e=o,this._=a,this.we=s,this.ye=h,this.Ie=c,this.be=l,this.xe=d,this.ke=u,this.Se=g,this.$e=f,this.De=[],this.Me=!1,this.Ce=new Set,this.Ee=[],this.Oe={},this.je={},this.pe.Ae={},this.Re=2400,this.Le=!1,this.ye.on("convert.com_no_data_found",t=>{let{experienceId:e}=tt(t);this.De.push(e)}),this.ye.on("convert.com_need_more_data",t=>{let{experienceId:e}=tt(t);this.Ee.push(e)}),this.ye.on("enable_variation",(...t)=>this.Ne(tt(t,!0))),this._e.Te=this._e.Pe=(...t)=>{let[e]=t;if(P(e))this.Pe(e);else{let[e,i]=t;this.Pe({experienceId:e,qe:i})}},this._e.Ve=(...t)=>{let[e]=t;if(P(e))this.Ue({...e,force:!0});else{let[e,i]=t;this.Ue({experienceId:e,qe:i,force:!0})}},this._e.Be=(...t)=>{let[e]=t;if(P(e))this.Fe(e);else{let[e,i]=t;this.Fe({ze:i,Ge:e})}},this._e.He=this._e.We=(...t)=>{let[e]=t;if(P(e))this.Fe(e);else{let[e,i]=t;this.Fe({ze:i,Ge:e})}},this._e.Qe=()=>{this.Le=!0},this._e.Je=(...t)=>{let[e]=t;if(P(e))this.Je(e);else{let[e]=t;this.Je({experienceId:e})}},this._e.Ke=(...t)=>{let[e]=t;if(P(e))this.Ke(e);else{let[e]=t;this.Ke({experienceId:e})}},this._e.Ze=(...t)=>{let[e]=t;if(P(e))this.Ze(e);else{let[e,i]=t;this.Ze({experienceId:e,qe:i})}},this._e.Ne=(...t)=>{let[e]=t;if(P(e))this.Ne(e);else{let[e,i]=t;this.Ne({experienceId:e,qe:i})}},this._e.Ye=this._e.Xe=(...t)=>{let[e]=t;if(P(e))this.ti({...e,ei:!0});else{let[e,i,s,r]=t;this.ti({experienceId:e,ze:s,Ge:i,logLevel:r,ei:!0})}},this._e.ii=this._e.ii=(...t)=>{let[e]=t;if(P(e))this.ri(e);else{let[e,i,s]=t;this.ri({experienceId:e,ze:s,Ge:i})}},window.convert[X("executeExperiment",!0)]=window.convert[X("executeExperience",!0)]=this._e.Xe,window.convert[X("executeExperimentLooped",!0)]=window.convert[X("executeExperienceLooped",!0)]=this._e.ii}process({ni:t,Ge:e=!0}){if(this.Le)return void this.ye.S("process_experiences_complete",{ze:this.$e.id,oi:!0,Ge:e});let i=this.ve.url.query?._conv_eignore?.split?.(",")||[],s=!(!i.length||"all"!==i[0].toLowerCase());for(let{id:e,type:r,version:n}of t)i.includes(e)||s||(Number(n)<6||"split_url"===r)&&this.pe.Ae[e]||(this.hi({experienceId:e,ze:this.$e.id}),this.pe?.ai&&this.ai());this.De.length&&this.ye.S("get_additional_data",{ze:this.$e.id,Ge:e})}ci(){if(P(this.pe.Ae))return this.pe.Ae;this.pe.Ae=this.$e.cookies.getData("_conv_sptest")||{},P(this.pe.Ae)||(this.pe.Ae=this.we.get("conv_split_variation")||{});let t=!1;if(P(this.pe.Ae)||(this.pe.Ae=this.$e.li()||{},t=!!Object.keys(this.pe.Ae).length),P(this.pe.Ae)){for(let e in this.pe.Ae){String(this.ge.ni[e]?.type||"Split URL").toUpperCase();let i,s=new xt(this.ve.url.href).create(It);if("object"==typeof this.pe.Ae[e]){let{value:t,time:r=0,di:n}=this.pe.Ae[e]||{};if(r>=Date.now()&&(i=String(t)),n===B(s)){delete this.pe.Ae[e];continue}}else{let t=String(this.pe.Ae[e]);if(t.includes("+")){let[r,n]=t.split("+");if(F(n)&&Number(n)===B(s)){delete this.pe.Ae[e];continue}i=r}else i=t}if(i)if(i.includes("preview"))this.pe.ui=!0;else{if(this.fe?.fi?.ni?.gi===e&&this.me.log({v:i},{cookies:this.$e.cookies,request:this.ve,from:"splitTestCookie",visitor:this.$e}),this.pi(e,i)){delete this.pe.Ae[e];continue}this.mi({experienceId:e,qe:i,_i:t}),this.$e.wi({experienceId:e,qe:i})}else delete this.pe.Ae[e]}this.$e.cookies.deleteData("_conv_sptest"),this.we.delete("conv_split_variation"),this.$e.yi()}return this.pe.Ae}ai({force:t}={}){if(t||this.$e.cookies.enabled){for(let t in this.je)if(this.je[t])try{clearTimeout(this.je[t]),this.je[t]=null}catch({}){}throw this.ye.S("save_referrer",{}),A}}Ii({experienceId:t}){if(this.$e.bi||!1===this.pe.xi[t])return!1;let{ki:e,Si:i}=this.ge.ni[t],s=t=>t.replace(/[\r\n\s]/g,"").replace(/'/g,'"').includes('what:"identify"');return s(String(e))||!!Object.values(i).map(({$i:t})=>tt(t,!0)).flat().filter(({data:t})=>s(String(t?.custom_js))||s(String(t?.js))).length}Di({experienceId:t,Mi:e=!1}){let{Ci:i=[]}=this.ge.ni[t].Ei,s=this.ke.Oi().reduce((t,e)=>(t.push(e.key),t),[]);return(this.ge.ji.Ei?.Ci||[]).some(t=>i.includes(t)&&(e&&s.includes(t)||!e))}Ai(t){for(let e of t)!1!==this.pe.xi[e]&&(this.pe.xi[e]=!0)}Ri(){if(P(this.pe.xi))for(let t in this.pe.xi)!1!==this.pe.xi[t]&&(this.Di({experienceId:t,Mi:!0})&&(this.pe.xi[t]=!1),this.hi({experienceId:t}))}Li({ze:t,Ge:e=!0}){if(!this.Me&&this.De.length){this.Me=!0;for(let e=0,i=this.De.length;e<i;e++)this.hi({experienceId:this.De[e],ze:t}),this.pe?.ai&&this.ai();this.ye.S("process_locations",{Ge:e}),this.De=[],this.ye.S("process_experiences_complete",{ze:t,Ge:e})}}Ni({experienceId:t,qe:e,Ti:i}){let s={eData:{k1:"viewExp",k2:[t],k3:[e],...isNaN(i)?{}:{n1:i}}};this.me.log(s,{cookies:this.$e.cookies,request:this.ve,from:"trackRequest",visitor:this.$e})}mi({experienceId:t,qe:e,_i:i}){if(this.pe?.ui||!i&&this.$e.ni?.[t])return;this.be.Pi(this.$e.id,{qi:{[t]:String(e)}});let s={experienceId:String(t),qe:String(e)};this.me.track({Vi:"bucketing",data:s},{visitor:this.$e});let r=this.we.get("conv_traffic_allocation")||{},n=Number(r[this.$e.id]?.[t]);this.Ni({experienceId:t,qe:e,Ti:n}),this.Ui()}Je({experienceId:t}){let e=Array.isArray(t)?t:[t];if(!e.length)return;let i=Object.fromEntries(e.map(t=>[t,1]));for(let t of e)this.$e.Bi[t]&&delete this.$e.Bi[t],this.$e.Fi[t]&&delete this.$e.Fi[t],this.$e.zi({experienceId:t});P(this.$e.Bi)?this.we.set("enabled_experiences",this.$e.Bi):this.we.delete("enabled_experiences"),P(this.$e.Fi)?this.we.set("enabled_variations",this.$e.Fi):this.we.delete("enabled_variations"),this.$e.Gi=T(this.$e.Gi,i),this.we.set("disabled_experiences",this.$e.Gi),this.$e.cookies.save(),this.$e.process(),this.ye.S("process_experience_disabled",{ni:e})}Ke({experienceId:t}){let e=Array.isArray(t)?t:[t];if(e.length){for(let t of e)this.$e.Gi[t]&&delete this.$e.Gi[t],this.$e.Hi[t]&&delete this.$e.Hi[t];P(this.$e.Gi)?this.we.set("disabled_experiences",this.$e.Gi):this.we.delete("disabled_experiences"),P(this.$e.Hi)?this.we.set("disabled_variations",this.$e.Hi):this.we.delete("disabled_variations"),this.$e.Bi=T(this.$e.Bi,Object.fromEntries(e.map(t=>[t,1]))),this.we.set("enabled_experiences",this.$e.Bi),this.ye.S("process_experience_enabled",{ni:e});for(let t of e)this.ti({experienceId:t})}}Ze({experienceId:t,qe:e}){!t||!e||(this.$e.Fi[t]&&delete this.$e.Fi[t],P(this.$e.Fi[t])||delete this.$e.Fi[t],this.$e.Wi({experienceId:t,qe:e}),P(this.$e.Fi)?this.we.set("enabled_variations",this.$e.Fi):this.we.delete("enabled_variations"),this.$e.Hi[t]=e,this.we.set("disabled_variations",this.$e.Hi),this.$e.cookies.save(),this.$e.process(),this.ye.S("process_variation_disabled",{experienceId:t,qe:e}))}Ne({experienceId:t,qe:e,Qi:i=!0}){if(t&&e&&(this.$e.Gi[t]&&delete this.$e.Gi[t],this.$e.Hi[t]&&delete this.$e.Hi[t],P(this.$e.Gi)?this.we.set("disabled_experiences",this.$e.Gi):this.we.delete("disabled_experiences"),P(this.$e.Hi)?this.we.set("disabled_variations",this.$e.Hi):this.we.delete("disabled_variations"),this.$e.Fi[t]=e,this.we.set("enabled_variations",this.$e.Fi),this.ye.S("process_variation_enabled",{experienceId:t,qe:e}),i)){let i=this.Ji({experienceId:t});if(i)if("boolean"==typeof i)this.Pe({experienceId:t,qe:e});else if(Array.isArray(i))for(let t of i)this.ye.S("process_locations",{locationId:t})}}Ji({experienceId:t}){let e=!1,i=[];for(let s of this.ge.ni[t].Ki)this.ge.Ki[s]?.Zi&&"upon_run"!==this.ge.Ki[s]?.Zi?.type?"callback"===this.ge.Ki[s]?.Zi?.type&&i.push(s):e=!0;return e||!!i.length&&i}Ui(){Object.entries(this.$e.data.ni).filter(([t,{Yi:e}])=>e&&!this.Ce.has(t)).length===Object.keys(this.$e.ni).length&&(this.me.track({Vi:"testVisitor"},{visitor:this.$e}),this.me.log({eData:{k1:"tv"}},{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRequest"}))}hi({experienceId:t,ze:e}){if(!this.ge.ni[t]||this.pe.xi[t]||this.pe.Xi&&(this.$e.Gi[t]||this.$e.Hi[t]||!this.pe.ts?.[t])||yt(this.$e.ni[t]?.v)||this.$e.Gi[t])return;let i,s,r=this.Ie.getData({segments:this.Se,visitor:this.$e,experienceId:t});if(this.pe.ts[t]&&this.pe?.es)i=this.pe.ts[t];else if(this.pe.ts[t]||!this.pe.Xi)if(this.pe.ss[t])i=this.pe.ss[t],this.mi({experienceId:t,qe:i});else if(this.pe.rs[t]||this.ns(t)){let e=this.ke.hs({experienceId:t});this.pe.rs[t]||(s=this.ls({experienceId:t,ds:e}));let n=!("deploy"===this.ge.ni[t].type||"split_url"===this.ge.ni[t].type||"completed"===this.ge.ni[t].status||e),o=this.xe.us(this.$e.id,t,{gs:r,vs:!1,_s:this.pe.rs[t]||s,ws:n,ys:!0,Is:this.fe?.Is});if(o){if(Object.values(k).includes(o))return"convert.com_need_more_data"===o?this.De.push(t):"convert.com_no_data_found"===o&&this.Ee.push(t),!1;if(Object.values(_).includes(o))"convert.com_variation_not_decided"===o||(i=1);else{let s=o;if(!this.pi(t,s?.id)&&s){i=s.id,e&&!e.includes(i)?this.mi({experienceId:t,qe:i}):e&&!this.$e.ni?.[t]&&(this.pe.bs[t]=!0);let r=this.we.get("conv_traffic_allocation")||{};r[this.$e.id]||(r[this.$e.id]={}),!r[this.$e.id][t]&&s?.Ti&&(r[this.$e.id][t]=s.Ti,this.we.set("conv_traffic_allocation",r)),n&&!this.$e.ni?.[t]&&(this.Ni({experienceId:t,qe:i,Ti:s?.Ti}),this.Ui())}}}}if(!i||Number(i),i){if(this.je[t])try{clearTimeout(this.je[t]),this.je[t]=null}catch({}){}try{let e=this.ge.ni[t].name,s=1!==Number(i)&&i.toString(),r=this.ge.ni[t].Si[i]?.name;this.ye.S("experience.variation_decided",{data:{experienceId:String(t),xs:String(t),qe:s,ks:s,Ss:e,$s:e,Ds:r,variation_name:r}})}catch({}){}if(1!==Number(i)){if(this.ge.ni[t]?.ki&&(this.ke.Ms({code:this.ge.ni[t].ki}),this.$e.Cs&&!this.$e.bi))return void(this.pe.xi[t]=!0);this.ge.ni[t]?.Es&&this.ke.Os({As:this.ge.ni[t].Es});let r=Number(this.ge.ni[t]?.version),n=this.Qi({experienceId:t,Rs:r,qe:i,ze:e});if(n||this.pe.ai)this.ai({force:n});else{let e=!!s&&String(i)===String(s);e&&this.Ce.add(String(t)),this.$e.wi({experienceId:t,qe:i,Ls:e})}return!0}this.$e.Ns({experienceId:t}),this.$e.cookies.save()}return!1}Qi({experienceId:t,Rs:e,qe:i}){if(!this.pe.Xi||!this.$e.Gi[t]&&!this.$e.Hi[t]&&this.pe.ts?.[t]){if("split_url"===this.ge.ni[t]?.type){if(!this.pe.Ae[t])if(String(this.ge.ni[t].Ts?.id)!==String(i))try{return this.ke.Ps({experienceId:t,qe:i,Rs:e}),!0}catch({message:e}){this.me.log({msg:`${e} e: ${t} v: ${i}`},{cookies:this.$e.cookies,request:this.ve,from:"splitRunError",visitor:this.$e})}else try{return this.ke.Ps({experienceId:t,qe:i,Rs:e,qs:!0,Vs:!this.$e.cookies.enabled}),!1}catch({}){}}else try{this.ke.Ps({experienceId:t,qe:i,Rs:e})}catch({message:e}){this.me.log({msg:`${e} e: ${t} v: ${i}`},{cookies:this.$e.cookies,request:this.ve,from:"generalError",visitor:this.$e})}return this.pe.ai}}Ue({experienceId:t,qe:e,force:i}){this.pe.isDisabled||(i?(this.pe?.ss||(this.pe.ss={}),this.pe.ss[t]=e):(this.pe?.ts||(this.pe.ts={}),this.pe.ts[t]=e))}Fe({ze:t,Ge:e=!0}){if(this.pe.isDisabled)return;let i=[];for(let t=0,e=this.Ee.length;t<e;t++)i.push(this.Ee[t]);this.Ee=[];for(let e=0,s=i.length;e<s;e++)this.hi({experienceId:i[e],ze:t}),this.pe?.ai&&this.ai();this.ye.S("process_experiences_complete",{ze:t,Ge:e})}ti({experienceId:t,Ge:e=!0,ei:i=!1}){this.pe.isDisabled||this.pe.Xi&&!this.pe.ts?.[t]||!t||!this.ge.ni[t]||this.ye.S("process_locations",{experienceId:t,Ge:e,Us:i})}ns(t){for(let e in this.ge.ni[t]?.Si){let{status:i}=this.ge.ni[t].Si[e];if(!i||"running"===i)return!0}return!1}pi(t,e){return!!e&&"completed"===this.ge.ni[t]?.status&&!this.pe.rs[t]&&"stopped"===this.ge.ni[t]?.Si?.[e]?.status}ls({experienceId:t,ds:e}){let i=this.ge.ni[t];if("completed"!==i.status||"split_url"===i.type)return;let s=this.$e.ni[t]?.v;if("stopped"===i.Si[s]?.status)for(let t in i.Si){let s=i.Si[t];if(!(s.status&&"running"!==s.status||!(s.Bs>0||isNaN(s.Bs))||e?.includes(t)||tt(s?.$i,!0)?.some(({type:t})=>"defaultRedirect"===t)))return t}}ri({locationId:t,experienceId:e,ze:i,Ge:s=!0}={}){if(this.pe.isDisabled||!e&&!t||e&&!this.ns(e))return;let r=e?`exp-${e}`:`loc-${t}`;if(this.Oe[r]||(this.Oe[r]=0),this.je[r])try{clearTimeout(this.je[r]),this.je[r]=null}catch({}){}if(this.Oe[r]<this.Re){this.Oe[r]++;let n=this.Oe[r]%40==1;this.je[r]=setTimeout(()=>{e?this.ti({experienceId:e,ze:i,Ge:s,logLevel:n?5:this.fe?.logLevel||4}):this.ye.S("process_locations",{locationId:t,Ge:s})},50)}else this.Oe[r]=0}Pe({experienceId:t,qe:e}){if(this.pe.isDisabled||this.pe.Xi&&!this.pe.ts?.[t]||!t||!e||!this.ge.ni[t]||!this.ge.ni[t]?.Si?.[e])return;this.pe.ui=!0;let i=Number(this.ge.ni[t]?.version),s=this.Qi({experienceId:t,Rs:i,qe:e});this.pe.ai?this.ai({force:s}):this.$e.wi({experienceId:t,qe:e}),this.ke.start()}},St=["sc","pv"],$t=class t{constructor({request:t,state:e,domain:i,Fs:s,path:r,zs:n,enabled:o,ae:h,h:a,remote:c,he:l}){this.data={},this.enabled=o,this.ve=t,this.pe=e,this.Gs=i||"",this.Hs=s||15768e4,this.Ws=r||"/",this.Qs=n||!1,this.ye=h,this._=a,this.me=c,this._e=l,this.load(),this._e.Js=t=>this.Ks(t),window.convert[X("getCookie",!0)]=t=>this.get(t),window.convert[X("setCookie",!0)]=(t,e,i)=>this.set(t,e,i)}Zs(){return this.Gs}Ys(t){this.Gs=t}Xs(){return this.Hs}tr(t){this.Hs=t}er(){return this.Ws}ir(t){this.Ws=t}sr(){return this.Qs}Ks(t){this.pe.isDisabled||(this.Qs=t)}get(t){if(this.pe.isDisabled)return;let e=new URLSearchParams(String(document.cookie).replace(/; */g,"&")),i=Object.fromEntries(e.entries());if(i[t])try{return gt(i[t])}catch({message:e}){this.me.log({cname:t,cval:i[t],error:e},{cookies:this,from:"cookieDecodeError"})}return null}set(t,e,i){if(this.pe.isDisabled)return;let s=new Date,r=new Date;r.setTime(s.getTime()+1e3*(i||this.Hs));let n=this.Ws?`;path=${this.Ws}`:"",o=this.Gs?`;domain=${this.Gs}`:"",h=this.Qs?`;secure=${this.Qs}`:"";document.cookie=`${t}=${encodeURIComponent(e)};expires=${r.toUTCString()}${n}${o};SameSite=lax${h}`}delete(t){this.pe.isDisabled||this.set(t,"deleted",-1)}getData(t,e){return!!this.data[t]&&(e?this.data[t][e]:this.data[t])}rr(t){return(!this.data[t]||"object"!=typeof this.data[t])&&(this.data[t]={}),this.data[t]}setData(t,e,i){i?this.rr(t)[i]=e:this.data[t]=e}save(){this.saveData("_conv_sptest",15),this.enabled&&(this.saveData("_conv_v",15768e3),this.saveData("_conv_s",1200),this.saveData("_conv_r",15552e3),this.saveData("_conv_t",86400),this.ye.S("cookies.saved"))}saveData(t,e){if(this.data[t]){let i=this.nr(this.data[t]);this.set(t,i,e)}else this.data[t]&&delete this.data[t],this.set(t,"Deleted",-16e4)}nr(t={}){let e=[];if("string"==typeof t)return t;for(let i in t){let s=`${i}:${String(t[i]).replace(/:/g,"").replace(/\*/g," ").replace(/\|/g,"-")}`;e.push(s)}return e.join("*")}hr(t,e){if(e){let i=this.rr(t);i[e]?i[e]++:i[e]=1}else this.data[t]?this.data[t]++:this.data[t]=1}ar(t,e){if(e){let i=this.rr(t);i[e]?i[e]--:i[e]=0}else this.data[t]?this.data[t]--:this.data[t]=0}deleteData(t,e){e?this.data[t]&&"object"==typeof this.data[t]&&delete this.data[t][e]:delete this.data[t]}setEnabled(t){this.enabled=t}verify(){return!(!this.enabled||!this.get("_conv_v"))}test(){this.set("_conv_check_cookies",1);let t=!!this.get("_conv_check_cookies");return this.delete("_conv_check_cookies"),t}static cr(t){return"string"==typeof t&&""!==t&&"null"!==t&&"undefined"!==t}lr(e){let i=[t.cr(e)?gt(e):null,this.get("_conv_sptest")];for(let t of i)if(t&&(this.parse("_conv_sptest",t),P(this.data._conv_sptest)))return;delete this.data._conv_sptest}ur(){let e,{query:i,hash:s}=this.ve.url,r=[];for(let n of[i??{},s??{}]){let i=n._conv_ts,s=Date.now()-(/^\d+$/.test(i)?Number(i):NaN);Math.abs(s)<=12e4?r.push(n):(r.push({}),t.gr.some(e=>"_conv_ts"!==e&&t.cr(n[e]))&&!e&&(e={msg:"no timestamp"},Number.isFinite(s)&&(e.msg=s>0?"stale":"future",e.n1=Math.trunc(s/1e3))))}return{segments:r,pr:e}}vr(e,[i,s]){return t.cr(i[e])?i[e]:s[e]}load(){let{segments:e,pr:i}=this.ur(),s=this.vr("_conv_v",e),r=this.vr("_conv_s",e),n=this.vr("_conv_sptest",e),o=this.vr("_conv_r",e);if(t.cr(s)&&t.cr(r)?(this.parse("_conv_v",gt(s)),this.parse("_conv_s",gt(r)),t.cr(o)&&this.parse("_conv_r",gt(o))):(this.read("_conv_v"),this.read("_conv_s"),this.read("_conv_r"),this.read("_conv_t")),this.lr(n),this.read("_conv_prevent_tracking"),this.mr(),i){let t="crossDomainHandoffRejected";this.me.log({k1:t,...i},{cookies:this,from:t})}}static _r(e){if(!e)return null;let i=e.split("&"),s=[],r=i.filter(e=>{let i=e.indexOf("="),r=-1===i?e:e.slice(0,i),n=t.gr.includes(r);return n&&s.push(e),!n});return s.length?{wr:r.join("&"),yr:s}:null}static Ir(t,e){let i=[...e];return t.split("&").filter(t=>{let e=i.indexOf(t);return-1===e||(i.splice(e,1),!1)}).join("&")}static br(e){return e.every(e=>{let i=e.indexOf("="),s=-1===i?e:e.slice(0,i);return t.gr.includes(s)})}mr(){try{if(typeof window>"u"||!window.history?.replaceState)return;let{href:e,pathname:i,search:s,hash:r}=window.location,n=s.slice(1),o=r.slice(1),h=t._r(n),a=t._r(o);if(!h&&!a)return;let c=h?h.wr?`?${h.wr}`:"":s,l=a?a.wr?`#${a.wr}`:"":r,d=(!h||t.Ir(n,h.yr)===h.wr&&t.br(h.yr))&&(!a||t.Ir(o,a.yr)===a.wr&&t.br(a.yr)),u=new URL(e);if(u.search=c,u.hash=l,!d||u.href!==`${u.origin}${i}${c}${l}`)return void this.me.log({msg:"URL scrub declined: rebuild mismatch"},{from:"urlScrubDeclined"});window.history.replaceState(window.history.state,"",u.href)}catch{}}parse(t,e){this.data[t]={};let i="*";-1!=e.indexOf("|")&&(i="|");let s=e.split(i);for(let e=0,i=s.length;e<i;e++){let i=s[e].split(":");typeof i[1]<"u"?this.rr(t)[i[0]]=St.includes(i[0])?Number(i[1]):i[1]:this.data[t]=St.includes(t)?Number(i[0]):i[0]}}read(t){let e=this.get(t);e&&this.parse(t,e)}};$t.gr=["_conv_v","_conv_s","_conv_sptest","_conv_r","_conv_ts"];var Dt=$t,Mt=Object.values(R);function Ct(t,e){return/^[A-Za-z0-9]+$/.test(t)&&("boolean"==typeof e||"number"==typeof e&&Number.isInteger(e)&&e>=0)}var Et,Ot,jt,At=class{constructor({cookies:t}){this.kr=t,this.Se=ut(t.getData("_conv_v","seg"))||{}}Sr(){return this.kr}$r(){return ut(this.kr.getData("_conv_v","exp"))||{}}get(){let t={},e={},i={},s={},r=this.$r();for(let n in r){let o,h=r[n];t[n]=h.v;for(let t in h.g||{})e[n]||(e[n]={}),e[n][t]=!0,i[t]=!0;for(let t in h)Mt.includes(t)||Object.prototype.hasOwnProperty.call(h,t)&&Ct(t,h[t])&&(o=o||{},o[t]=h[t]);o&&(s[n]=o)}return{qi:t,Dr:e,Mr:i,Cr:s}}set(t,e){let i=this.visitor(e);this.kr.setData("_conv_v",dt(i),"exp");let{segments:s}=e||{};if(s){let t={},e=e=>t[e]=1;(s[X("customSegments")]||[]).forEach(e),this.kr.setData("_conv_v",dt({...this.Se,...t}),"seg")}}visitor(t={}){let{qi:e={},Dr:i,Cr:s={}}=this.get(),r={},n=(t,e,i={})=>{r[t]={...s[t]||{},v:e,g:i}},{qi:o}=t;return Object.keys(e).forEach(t=>{if(P(i[t])){let s=Object.keys(i[t]).reduce((t,e)=>(t[e]=1,t),{});n(t,e[t],s)}else n(t,e[t])}),o&&Object.keys(o).forEach(t=>{n(t,o[t],r[t]?r[t].g:{})}),r}},Rt=[/(^|\.)chatgpt\.com$/i,/(^|\.)claude\.ai$/i,/(^|\.)perplexity\.ai$/i,/(^|\.)poe\.com$/i,/(^|\.)gemini\.google\.com$/i,/(^|\.)bard\.google\.com$/i,/(^|\.)copilot\.microsoft\.com$/i],Lt=class{constructor({config:t,data:e,state:i,Er:s,Or:r,request:n,jr:o,remote:h,he:a,oe:c,ae:l,Ar:d,le:u,h:g}){this.Rr=!1,this.Lr=!1,this.Nr=!1,this.Tr=!1,this.Cs=!1,this.Pr={},this.ge=t,this.fe=e,this.qr={},this.Vr={},this.pe=i,this.Er=s,this.data=r,this.ve=n,this.Ur=o,this.me=h,this._e=a,this.we=c,this.ye=l,this.Br=d,this.be=u,this._=g}process(t){let e=!this.id,i=!t,s=this.ve.url.object.host.replace(/^www\./,"").replace(/:\d+$/,"");this.domain=lt(this.ge.ji.Fr,s)||"",this.cookies=t||new Dt({request:this.ve,state:this.pe,domain:this.domain,enabled:this.Ur,ae:this.ye,h:this._,remote:this.me,he:this._e}),this.device=this.device||tt(this.fe?.device||{},!0),"ipad"===this.ve.zr.os&&!0===this.device?.[X("desktop")]&&(this.device[X("desktop")]=!1,this.device[X("tablet")]=!0),this.Gr=this.Gr||tt(this.fe?.Gr||{},!0),this.Hr=this.Hr||tt(this.fe?.Hr||{},!0),this.source=this.source||"",this.Wr=this.Wr||"",this.Qr=this.Qr||"",this.campaign=this.campaign||"",this.content=this.content||"",this.Jr=this.cookies.getData("_conv_v","fs"),this.Kr=this.cookies.getData("_conv_v","cs"),this.Zr=this.cookies.getData("_conv_v","ps")||0,this.Yr=parseInt(this.cookies.getData("_conv_v","sc")||"0"),this.Xr=parseInt(this.cookies.getData("_conv_v","pv")||"1"),i&&this.Xr++,this.tn=parseInt(this.cookies.getData("_conv_s","pv")||"1"),i&&this.tn++,this.en=this.cookies.getData("_conv_s","si"),this.sn=this.cookies.getData("_conv_s","sh"),this.sn||(this.sn=this.rn(),this.cookies.setData("_conv_s",this.sn,"sh")),this.nn(e),this.segments=this.hn(ut(this.cookies.getData("_conv_v","seg")),"seg"),this.ni=this.hn(ut(this.cookies.getData("_conv_v","exp")),"exp"),"object"!=typeof this.ni&&(this.ni={});for(let t in this.ni)if(P(this.ni[t].g)){this.qr[t]||(this.qr[t]={});for(let e in this.ni[t].g)this.qr[t][e]=!1}this.an();let{cn:r=[]}=this.ge;if(r.length){let t=[];r.forEach(e=>{this.ni[e]&&(delete this.ni[e],t.push(e))})}this.Mr={};for(let t in this.ni)for(let e in this.ni[t].g)this.Mr[e]||(this.Mr[e]=1);let{ze:n}=this.fe;if(n)this.id=n;else{let t=this.cookies.getData("_conv_v","vi"),e=!1!==this.ge.ji?.Ei?.ln;this.id=!t||e&&"1"===t?e?this.rn():"1":t}if(i){if(this.dn=!1,!this.en){this.en=this.Yr?this.Yr+1:1,this.cookies.setData("_conv_s",this.en,"si"),this.cookies.hr("_conv_v","sc"),this.Yr++,this.Yr>1&&(this.Zr=this.Kr,this.cookies.setData("_conv_v",this.Zr,"ps"));let t=new Date;this.Kr=Math.round(t.getTime()/1e3),this.cookies.setData("_conv_v",this.Kr,"cs"),1===this.Yr&&!this.Jr&&typeof this.Jr<"u"&&(this.Jr=this.Kr,this.cookies.setData("_conv_v",this.Jr,"fs"))}this.un=1!==this.Yr}}gn(){this.Xr=parseInt(this.cookies.getData("_conv_v","pv")||"1",10),this.tn=parseInt(this.cookies.getData("_conv_s","pv")||"1",10)}get id(){return"1"===this.fn?this.sn:this.fn}set id(t){t&&(this.fn=t,this.cookies.setData("_conv_v",this.fn,"vi"))}an(){this.pe?.ui||this.we.pn(sessionStorage),this.Gi=this.we.get("disabled_experiences")||{},P(this.Gi)&&this.ye.S("process_experience_disabled",{ni:Object.keys(this.Gi),vn:!1}),this.Bi=this.we.get("enabled_experiences")||{},P(this.Bi)&&this.ye.S("process_experience_enabled",{ni:Object.keys(this.Bi),vn:!1}),this.Hi=this.we.get("disabled_variations")||{},P(this.Hi)&&Object.keys(this.Hi).forEach(t=>{this.ye.S("process_variation_disabled",{experienceId:t,qe:this.Hi[t],vn:!1})}),this.Fi=this.we.get("enabled_variations")||{},P(this.Fi)&&Object.keys(this.Fi).forEach(t=>{this.ye.S("process_variation_enabled",{experienceId:t,qe:this.Fi[t],vn:!1})});let{convert_e:t,convert_v:e}=this.ve.url.query,i=this.we.mn("convert_debug_token"),s=this.we.mn("convert_config"),r=(i||s)&&t&&e;P(this.Gi)||P(this.Bi)||P(this.Fi)||P(this.Hi)||r?(this.pe.Xi=!0,this.ye.S("enable_preview_mode",this.we.get("conv_qa_setting")||{}),r&&!this.Hi[t]?.[e]&&this.ye.S("enable_variation",{experienceId:t,qe:e,Qi:!1})):this.pe?.ui||this.we.pn(localStorage)}nn(t){let e=!!this.source,i=!!this.Wr,s=!!this.Qr,r=!!this.campaign,n=!!this.content,o=!!(e||i||s||r||n);if(o)return;if(this.en){let t=this.cookies.getData("_conv_r","s"),o=this.cookies.getData("_conv_r","m"),h=this.cookies.getData("_conv_r","t"),a=this.cookies.getData("_conv_r","c"),c=this.cookies.getData("_conv_r","cc");t&&(this.source=t,e=!0),o&&(this.Wr=o,i=!0),h&&(this.Qr=h,s=!0),a&&(this.campaign=a,r=!0),c&&(this.content=c,n=!0)}else this.ve._n?(this.source=this.ve.wn.object.host,this.Wr="organic",this.Qr=this.ve.yn,e=!0,i=!0,r=!0,""!=this.Qr&&(s=!0)):this.ve.In&&this.ve.wn.object.host!==this.ve.url.object.host&&(this.source=this.ve.wn.object.host,this.Wr="referral",this.Qr="",e=!0,i=!0,s=!0,r=!0);let{gclid:h,utm_source:a,utm_medium:c,utm_campaign:l,utm_term:d,utm_content:u}=this.ve.url.query;h?(this.source="google",this.Wr="cpc google"):(t=>{let e=[t.source||"",t.bn||""].filter(Boolean).map(t=>t.toLowerCase());for(let t of e)for(let e of Rt)if(e.test(t))return!0;return!1})({source:this.source,bn:this.ve.wn.object.host,userAgent:this.ve.userAgent})&&(this.Wr="ai tool"),o=!!(e||i||s||r||n),(!this.en||!o&&P(this.pe.rs))&&this.ve.xn&&(a&&(this.source=a,e=!0),c&&(this.Wr=c,i=!0),l&&(this.campaign=l,r=!0),d&&(this.Qr=d,s=!0),u&&(this.content=u,n=!0)),o=!!(e||i||s||r||n),o&&(this.cookies.setData("_conv_r",String(this.source).slice(0,64),"s"),this.cookies.setData("_conv_r",String(this.Wr).slice(0,64),"m"),this.cookies.setData("_conv_r",String(this.Qr).slice(0,64),"t"),this.cookies.setData("_conv_r",String(this.campaign).slice(0,64),"c"),this.cookies.setData("_conv_r",String(this.content).slice(0,64),"cc"))}hn(t,e){let i=it(t);switch(e){case"seg":for(let e in t)this.ge.segments[e]||delete i[e];break;case"exp":for(let e in t)if(this.ge.ni[e]){for(let s in t[e])if(!Object.values(R).includes(s)){delete i[e][s];continue}}else delete i[e]}return i}static kn(){return{ni:{},Dr:{},Mr:{}}}rn(){return`${Date.now()}-${Math.random()}`}Sn({experienceId:t,$n:e}){this.ni[t]=e,this.cookies.setData("_conv_v",dt(this.ni),"exp")}Dn({data:t}){let e=this.hn(ut(this.cookies.getData("_conv_v","exp")),"exp");"object"!=typeof e&&(e={});let i=t.exp;for(let t in e)i[t]||(i[t]=e[t]);this.cookies.setData("_conv_v",dt(i),"exp"),this.cookies.setData("_conv_v",t.vi,"vi"),this.cookies.save()}wi({experienceId:t,qe:e,Ls:i=!1}){if(!this.ge.ni[t]||this.Gi[t]||this.Hi[t]?.[e])return;let s=()=>{try{let i=this.ge.ni[t].name,s=this.ge.ni[t].Si[e]?.name,r=String(this.ni[t]?.v)!==String(e);this.ye.S("experience.activated",{data:{experienceId:String(t),xs:String(t),qe:String(e),ks:String(e),Ss:i,$s:i,Ds:s,variation_name:s,Mn:r,Cn:r}})}catch({}){}};if(this.data.ni[t]={Yi:String(this.ni[t]?.v)!==String(e),N:this.ge.ni[t].Si[e]},this.data.ni[t].N.$i.length||this.data.ni[t].N.$i.push({name:this.data.ni[t].N.name}),!this.data.ni[t].Yi)return this.Er.ni[t]=it(this.data.ni[t]),void s();"deploy"!==this.ge.ni[t].type&&(this.dn=!0),this.Er.ni[t]=it(this.data.ni[t]),s(),this.ni[t]={v:e,g:i&&this.ni[t]?.g||{}},this.cookies.setData("_conv_v",dt(this.ni),"exp"),this.cookies.save()}li(){return{...this.Pr}}En({experienceId:t,qe:e}){this.Pr[t]=e}yi(){this.Pr={}}On({experienceId:t,qe:e}){return this.cookies.nr({[String(t)]:`${e}${this.pe?.jn?"preview":""}`})}An({experienceId:t,qe:e,Rn:i}){if(!t||!e)return;let s=new xt(this.ve.url.href).create(It),r=((t,e)=>{let i;try{i=new xt(t).create(It)}catch{i=t}return t!==e&&i!==e})(i,s)?B(s):null;this.cookies.setData("_conv_sptest",`${e}${this.pe?.jn?"preview":""}${r?`+${r}`:""}`,String(t)),(t=>{try{return document.location.hostname===new URL(t).hostname}catch{return!1}})(i)&&(this.we.set("conv_split_variation",{[t]:{value:e,time:Date.now()+7e3,di:r}}),setTimeout(()=>this.we.delete("conv_split_variation"),7e3)),this.cookies.ar("_conv_s","pv"),this.cookies.ar("_conv_v","pv"),(!this.ni[t]||this.pe?.bs?.[t])&&(delete this.ni[t],this.zi({experienceId:t}),this.be.reset()),this.cookies.save()}zi({experienceId:t}){let e=this.hn(ut(this.cookies.getData("_conv_v","exp")),"exp");"object"!=typeof e&&(e={}),delete e[t],delete this.Er.ni[t],delete this.Er.Dr[t],delete this.data.ni[t],delete this.data.Dr[t],this.cookies.setData("_conv_v",dt(e),"exp")}Wi({experienceId:t,qe:e}){let i=this.hn(ut(this.cookies.getData("_conv_v","exp")),"exp");"object"!=typeof i&&(i={}),String(i[t]?.v)===String(e)&&delete i[t].v,delete this.Er.ni[t],delete this.Er.Dr[t],delete this.data.ni[t],delete this.data.Dr[t],this.cookies.setData("_conv_v",dt(i),"exp")}Ns({experienceId:t}){this.ni[t]={v:"1",g:{}},this.cookies.setData("_conv_v",dt(this.ni),"exp")}Ln({Nn:t}){this.segments[t]=1,this.Br.Tn(this.id,[t]),this.cookies.setData("_conv_v",dt(this.segments),"seg")}Pn({Nn:t}){return!!this.segments[t]}qn({Vn:t,experienceId:e}){if(!this.Gi[e]&&"deploy"!==this.ge.ni[e]?.type){this.fe?.fi?.projectId===this.ge.ji.id&&this.me.log({g:t},{cookies:this.cookies,request:this.ve,from:"userDidGoal",visitor:this});for(let i in this.ni){let s=e||i,r=this.ni[s].v;if(this.Hi[s]?.[r])continue;let n=String(e)===String(i);if(this.ni[s]&&this.ge.ni[s]&&"deploy"!==this.ge.ni[s]?.type&&!yt(this.ni[s].v)){if(this.qr[s]||(this.qr[s]={}),this.ni[s].g[t])this.qr[s][t]=!1;else{this.ni[s].g[t]=1,this.Mr[t]||(this.Mr[t]=1),this.qr[s][t]=!0,this.data.Dr[s]||(this.data.Dr[s]={}),this.data.Dr[s][t]||(this.data.Dr[s][t]=Date.now()),this.Er.Dr[s]||(this.Er.Dr[s]={}),this.Er.Dr[s][t]=this.data.Dr[s][t],this.data.Mr[t]=1,this.Er.Mr[t]=this.data.Mr[t];try{this.ye.S("goal.triggered",{data:{xs:String(s),ks:String(r),Un:String(t),$s:this.ge.ni[s].name,variation_name:this.ge.ni[s].Si[r].name}})}catch({}){}}if(n)break}else if(n)break}this.cookies.setData("_conv_v",dt(this.ni),"exp")}}},Nt=((jt=Nt||{}).Bn="experience_impression",jt),Tt=((Ot=Tt||{}).Fn="gtm.js",Ot.zn="gtm.dom",Ot.Gn="gtm.load",Ot.Hn="gtm.timer",Ot),Pt=((Et=Pt||{}).Wn="convert-trigger-experience",Et),qt={Qn:"advanced",Jn:"dom_interaction",Kn:"scroll_percentage",Zn:"code_trigger",Yn:"revenue",Xn:"ga_import",eo:"clicks_link",io:"clicks_element",so:"submits_form",ro:"visits_page"},Vt=class{constructor(){this.no=[]}get clone(){return[].concat(this.no)}get size(){return this.no.length}get oo(){return 0===this.no.length}get ho(){return this.no[0]}enqueue(t,e){(-1===this.no.findIndex(e=>q(e,t))||e)&&this.no.push(t)}ao(){return this.no.shift()}remove(t){let e=this.no.findIndex(e=>q(e,t));if(-1!==e)return this.no.splice(e,1)}},Ut=class{constructor({config:t,data:e,state:i,request:s,remote:r,he:n,ae:o,h:h,ce:a,ue:c,segments:l,visitor:d}){this.ge=t,this.fe=e,this.pe=i,this.ve=s,this.me=r,this._e=n,this._=h,this.ye=o,this.Ie=a,this.ke=c,this.Se=l,this.$e=d,this.co=new Vt,this.lo=!1,this.De=[],this.Me=!1,this.do=[],this.uo=[],this.fo={},this.po=!1,this.vo={},this.mo=[],this._o=!1,this.ye.on("convert.com_no_data_found",t=>{let{Vn:e}=tt(t);this.De.push(e)}),this._e.wo=(...t)=>{let[e]=t;if(P(e))this.Zi(e);else{let[e,i,s,r,n,o,h]=t;this.Zi({Vn:e,experienceId:i,yo:[s,r,n,o,h]})}},this._e.Io=(...t)=>{let[e]=t;if(P(e))this.Zi(e);else{let[e,i,s,r,n,o,h]=t;this.Zi({Vn:e,experienceId:i,yo:[s,r,n,o,h]})}},this._e.bo=(...t)=>{let[e]=t;if(P(e))this.xo({...e,ko:"sendRevApi"});else{let[e,i,s,r,n=!1,o,h,a,c,l]=t;this.xo({Vn:r,transactionId:e,amount:i,productsCount:s,ko:"sendRevApi",So:n,yo:[o,h,a,c,l]})}},this._e.$o=(...t)=>{let[e]=t;if(P(e))this.xo({...e,ko:"sendRevApi"});else{let[e,i,s,r=!1,n,o,h,a,c,l]=t;this.xo({Vn:s,transactionId:n,amount:e,productsCount:i,ko:"sendRevApi",So:r,yo:[o,h,a,c,l]})}},this._e.Do=()=>{this.pe.isDisabled||(this.ve.process(),this.process())},this._e.Mo=()=>{this.pe.isDisabled||(this.ve.process(),this.process())}}process({Ge:t=!0}={}){this.co.enqueue(()=>this.Co({Ge:t})),this.Eo()}Eo(){this.lo||0===this.co.size||(this.lo=!0,this.co.ao()(),this.lo=!1,this.co.size&&setTimeout(()=>this.Eo(),0))}Co({Ge:t=!0}={}){for(let t in this.ge.Mr)this.Oo({Vn:t,ze:this.$e.id});this.De.length?this.ye.S("get_additional_data",{ze:this.$e.id,Ge:t}):(this.ye.S("process_goals_complete",{ze:this.$e.id,Ge:t}),this.pe?.jo||(this.pe.jo={}),this.pe.jo.Mr=!0),this.Ao(),this.Ro(),this.Lo()}Ao({No:t}={}){if(!t)try{let t=nt(this.do);for(let e of t){let{To:t}=this.ge.Mr[e]?.Ei||{},{href:i}=this.ge.Mr[e]?.Ei||{},{selector:s}=this.ge.Mr[e]?.Ei||{},{action:r}=this.ge.Mr[e]?.Ei||{};if(Array.isArray(t))for(let{selector:i,event:s}of t)this.ke.Po({selector:i,event:s,Vn:e,qo:()=>this.Zi({Vn:e})});else{let t=r?"submit":"click";this.ke.Po({selector:s||this.ke.Vo({action:r,href:i}),event:t,Vn:e,qo:()=>this.Zi({Vn:e})})}}}catch({}){}}Ro(){this.ke.Uo({Mr:this.uo,qo:({Vn:t})=>this.Zi({Vn:t})})}Bo(t="purchase"){try{let e=nt(this.fo[t]||[]),[i,...s]=e;if(i)return this.$e.qn({Vn:i}),this.$e.cookies.save(),i}catch({}){}}Fo(t){let e=[];try{for(let i in this.$e.Er.Mr){let s=this.ge.Mr[i];s&&s.type===qt.Yn&&s?.Ei?.zo===t&&e.push(i)}}catch({}){}return e}Go(t){try{if(this.fo[t]){let e=nt(this.fo[t]);return this.Zi({Vn:e})}t&&!Object.values(Nt).includes(t)&&!Object.values(Tt).includes(t)&&Object.values(Pt).some(e=>String(t).includes(e))}catch({}){}return!1}Ho(t){return!!this.$e.Er.ni[t]}Wo(t){return!!this.Ho(t)||this._o&&!!this.$e.Vr?.[t]}Qo(t){let e=!0;if(this.ge.Mr[t]?.Ei?.Jo){e=!1;for(let i in this.ge.ni)if(this.Wo(i)&&this.ge.ni[i].Mr.includes(t)){e=!0;break}}return e}Ko(t){let e=this.ge.Mr[t]?.type;return e===qt.Jn||e===qt.io||e===qt.eo||e===qt.so||e===qt.Kn}Zo(t){if(!this.ge.Mr[t]?.Ei?.Jo)return!1;for(let e in this.ge.ni){let i=this.ge.ni[e];if(i?.Mr?.includes(t)&&!this.Ho(e))for(let t of i.Ki||[]){let e=this.ge.Ki[t]?.Zi?.type;if("callback"===e||"dom_element"===e)return!0}}return!1}Yo(t){let e=`${t.Vn}|${t.experienceId??""}`,i=this.mo.find(t=>`${t.Vn}|${t.experienceId??""}`===e);if(i){if(t.yo?.length){i.yo=i.yo??[];for(let e=0;e<t.yo.length;e++){let s=t.yo[e];if(!Array.isArray(s)||!s.length)continue;let r=i.yo[e];i.yo[e]=Array.isArray(r)?r.concat(s):s}}}else this.mo.push(t)}Lo(){if(!this.mo.length)return;let t=this.mo.splice(0);this._o=!0;try{for(let e of t)this.Zi(e)}finally{this._o=!1}}Oo({Vn:t}){let e;for(let i in this.$e.ni)if(!yt(this.$e.ni[i].v)&&!this.$e.ni[i].g[t]&&this.ge.ni[i]){e=!0;break}let i,s=this.ge.ji.Fr.reduce((t,{Yt:e})=>t+e.length,0);if(e||!(s<2)){if(P(this.ge.Mr[t].rules)){if(i=this.Ie.process({Xo:`Goal #${t}`,rules:this.ge.Mr[t].rules,segments:this.Se,visitor:this.$e}),Object.values(k).includes(i))return"convert.com_need_more_data"===i&&this.De.push(t),!1}else i=!0;if(this.Ko(t)||this.Qo(t))switch(this.ge.Mr[t].type){case qt.Zn:break;case qt.Jn:case qt.io:case qt.eo:case qt.so:case qt.Kn:i&&Object.values(qt).includes(this.ge.Mr[t].type)&&(this.ge.Mr[t].type===qt.Jn||this.ge.Mr[t].type===qt.io||this.ge.Mr[t].type===qt.eo||this.ge.Mr[t].type===qt.so?this.do.push(t):this.ge.Mr[t].type===qt.Kn&&this.uo.push(t));break;case qt.Xn:if(this.ge.Mr[t]?.Ei?.th){let{th:e}=this.ge.Mr[t].Ei;this.fo[e]||(this.fo[e]=[]),this.fo[e].push(t)}break;default:i&&(this.ge.Mr[t].type===qt.Yn&&"manual"===this.ge.Mr[t]?.Ei?.zo||this.$e.qn({Vn:t}))}}}Li({ze:t,Ge:e=!0}){if(!this.Me&&this.De.length){this.Me=!0;for(let e=0,i=this.De.length;e<i;e++)this.Oo({Vn:this.De[e],ze:t});this.Ao({No:!0}),this.De=[],this.ye.S("process_goals_complete",{ze:t,Ge:e}),this.pe?.jo||(this.pe.jo={}),this.pe.jo.Mr=!0}}Zi({Vn:t,experienceId:e,yo:i,ze:s}){if(this.pe.isDisabled||Array.isArray(t)&&!t.length)return!1;let r=Array.isArray(t)?t:[t],n=[];for(let t of r)this.Qo(t)?n.push(t):this.Zo(t)&&this.Yo({Vn:t,experienceId:e,yo:i,ze:s});if(!n.length)return!1;for(let t of n)this.$e.qn({Vn:t,experienceId:e});return this.eh({yo:i})}ih({index:t,rh:e}){return Array.isArray(e)?(e=e.slice(0,0===t?20:5)).filter(t=>"string"==typeof t).map(t=>t.slice(0,32)):null}nh({yo:t}){let e=["customDimension1","customDimension2","customDimension3","customDimension4","customDimension5"],i=[];if(t.length)for(let s=0;s<t.length;s++){let r=this.ih({index:s,rh:t[s]});r&&e[s]&&i.push({key:e[s],value:r})}return i}eh({yo:t=[]}={}){this.$e.cookies.save();let e=!1,i=P(this.$e.data.ni),s=P(this.$e.data.Mr);if((i||s)&&(this.$e.dn||s)){let i=[],s=0,r=0;for(let t in this.$e.ni){if(!this.ge.ni[t]||"deploy"===this.ge.ni[t].type)continue;let e={experienceId:t,qe:this.$e.ni[t].v,Mr:[]};if(this.$e.ni[t].g)for(let i in this.$e.ni[t].g)this.$e.data.Dr?.[t]?.[i]||e.Mr.push(i);this.$e.data.ni?.[t]?.Yi?(i.unshift(e),s++):i.push(e)}for(let i in this.$e.Mr)if(this.$e.data.Mr[i]){r++;let s={Vn:String(i),oh:{}},n=this.nh({yo:t});n.length&&(s.hh=n);for(let t in this.$e.data.Dr)this.$e.data.Dr[t][i]&&(s.oh[t]=String(this.$e.ni[t].v));P(s.oh)&&(this.me.track({Vi:"conversion",data:s},{visitor:this.$e}),e=!0,this.me.log({eData:{k1:"hitGoal",k2:Object.keys(s.oh),k3:Object.values(s.oh),k4:[s.Vn],k8:s.hh}},{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRequest"}))}}return this.$e.data=Lt.kn(),e}xo({Vn:t,yo:e=[],transactionId:i,amount:s,productsCount:r,ko:n,So:o}){if(this.pe.isDisabled||t&&!this.ge.Mr[t])return;let h="number"==typeof s?s:z(s);if(o&&(t?this.vo[t]=!1:this.po=!1),this.vo[t]||this.po)return;let a={apr:n,td:this.po},c=t=>{try{let e=this.ge.ni[t]?.Ei?.ah||this.ge.ji?.Ei?.ah||0,i=this.ge.ni[t]?.Ei?.dh||this.ge.ji?.Ei?.dh||0;if(h<e||h>i)return this.me.log({...a,oMin:e,oMax:i},{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRevenueOutlier"}),!0}catch({}){}return!1},l=!1,d={},u=!1;for(let t in this.$e.ni)this.ge.ni[t]&&"deploy"!==this.ge.ni[t].type&&(c(t)?u=!0:d[t]=String(this.$e.ni[t].v));if(!P(d))return;if(t&&(this.$e.qn({Vn:t}),1===this.$e.data.Mr[t])){let i={Vn:String(t),oh:{}},s=this.nh({yo:e});s.length&&(i.hh=s);for(let e in this.$e.data.Dr)this.$e.data.Dr[e][t]&&(i.oh[e]=String(this.$e.ni[e].v));P(i.oh)||delete i.oh,this.me.track({Vi:"conversion",data:i},{visitor:this.$e}),this.me.log({eData:{k1:"hitGoal",k2:Object.keys(i.oh),k3:Object.values(i.oh),k4:[i.Vn],k8:i.hh}},{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRequest"}),this.$e.data=Lt.kn()}let g=[];if(t)(this.$e.Er.Mr[t]||i&&this.$e.Mr[t])&&g.push(t);else for(let t in this.$e.Mr)this.$e.Er.Mr[t]&&!g.includes(t)&&g.push(t);if(t&&o&&(g=[t]),0!==g.length){{this.$e.cookies.save(),t?this.vo[t]=!0:this.po=!0;let e=[],s=t=>{let s={Vn:String(t),hh:[{key:"amount",value:h},{key:"productsCount",value:F(r)?Number(r):0},{key:"transactionId",value:i}],oh:d},n={Vi:"conversion",data:s};e.push(n),this.me.track(n,{visitor:this.$e}),l=!0,this.me.log({eData:{k1:"tr",k2:Object.keys(s.oh),k3:Object.values(s.oh),k4:[s.Vn],k5:s.hh[0].transactionId,n1:s.hh[0].amount,n2:s.hh[0].productsCount}},{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRequest"})};for(let t of g)s(t)}return l}this.me.log(a,{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRevenueIgnored"})}},Bt=class{constructor({key:t,uh:e,enabled:i=!0}={}){this.fe={},!(typeof localStorage>"u")&&(this.gh=t||"convert.com",this.fh=e||localStorage,this.ph=i)}getData(){return JSON.parse(this.fh.getItem(this.gh)||"{}")}pn(t){this.fh=t}setEnabled(t){this.ph=t}mn(t){return this.fh.getItem(t)}get(t){let e=this.getData();return t?e[t]||this.fe[t]:e}set(t,e){if(this.ph)if(t&&e){let i=this.getData();i[t]=e,this.fh.setItem(this.gh,JSON.stringify(i))}else P(this.fe)&&this.fh.setItem(this.gh,JSON.stringify(this.fe));else t&&e&&(this.fe[t]=e)}delete(t){delete this.fe[t];let e=this.getData();if(e[t]){if(delete e[t],!this.ph)return;P(e)?this.fh.setItem(this.gh,JSON.stringify(e)):this.fh.removeItem(this.gh)}}destroy(){this.fe={},this.fh.removeItem(this.gh)}},Ft=class{constructor({config:t,data:e,state:i,h:s}){this.ge=t,this.fe=e,this.pe=i,this._=s,this.mh=new AbortController;try{if(this._h=window===window?.parent,window?._conv_editor)return;window.addEventListener("message",this.onMessage.bind(this),{signal:this.mh.signal}),window?.parent?.postMessage?.(JSON.stringify({type:"helloWebsite",msg:{}}),"*")}catch({stack:t,message:e}){typeof console<"u"&&console.error&&console.error("Convert:",t||e)}}wh(){this.mh.abort()}onMessage({origin:t,data:e}){try{if("string"==typeof e&&e.startsWith("!_{"))return;if(this.yh&&Date.now(),/^https{0,1}:\/\/.*?\.convert\.com(:[0-9]+){0,1}$/.test(t)){let{type:t,msg:i}=P(e)?e:JSON.parse(e||"{}"),{env:s=null,experienceId:r=null,version:n=null}=i||{};switch(t){case"ackEdFilesLoad":this.Ih({Is:s,version:n});break;case"ackEdFilesLoadV2":this.bh({Is:s});break;case"loadVisualEditor":if(!r||!this._h)return;{let t=new Bt({key:"convertLoadVisualEditor",uh:sessionStorage});for(let e in i)t.set(e,i[e]);t.set("accountId",this.ge.xh),t.set("projectId",this.ge.ji.id)}this.bh({Is:s,force:!0})}}else this.yh||(this.yh=Date.now())}catch({}){}}Ih({Is:t,version:e}={Is:"app",version:Math.random()}){if(!this._h)try{pt({url:"//editor.[env].convert.com/sys/[version]/js/neweditor/bundle-editor-iframe.js".replace("[env]",t).replace("[version]",String(e)),attributes:{nonce:this.pe?.kh,"data-cfasync":"false",async:"true"}})}catch({}){}}bh({Is:t,force:e=!1}){if(!this._h||e)try{pt({url:"https://[env].convert.com/static/_editor_frame_files/bundle.js".replace("[env]",t),attributes:{nonce:this.pe?.kh,"data-cfasync":"false",async:"true"}})}catch({}){}}},zt=class{constructor(t=console,e=0,i){this.Sh={log:"log",debug:"debug",info:"info",warn:"warn",error:"error",trace:"trace"},this.$h=[],this.Dh(t,e,i)}Mh(t){return Object.values(b).includes(t)}Ch(t){return Object.values(x).includes(t)}Eh(t,e,...i){this.$h.forEach(s=>{if(e>=s.level&&5!==e){let e=s.uh[s.k[t]];e?e.call(s.uh,...i):(console.log(`Info: Unable to find method "${t}()" in client sdk:`,s.uh?.constructor?.name),console[t](...i))}})}log(t,...e){this.Mh(t)?this.Eh("log",t,...e):console.error("Invalid Log Level")}trace(...t){this.Eh("trace",0,...t)}debug(...t){this.Eh("debug",1,...t)}info(...t){this.Eh("info",2,...t)}warn(...t){this.Eh("warn",3,...t)}error(...t){this.Eh("error",4,...t)}Dh(t=console,e=0,i){if(!t)return void console.error("Invalid Client SDK");if(!this.Mh(e))return void console.error("Invalid Log Level");let s={...this.Sh};i&&Object.keys(i).filter(this.Ch).forEach(t=>{s[t]=i[t]}),this.$h.push({uh:t,level:e,k:s})}Oh(t,e){if(this.Mh(t))if(e){let i=this.$h.findIndex(({uh:t})=>t===e);if(-1===i)return void console.error("Client SDK not found");this.$h[i].level=t}else for(let e=0,i=this.$h.length;e<i;e++)this.$h[e].level=t;else console.error("Invalid Log Level")}},Gt=class{constructor({config:t,state:e,jh:i,h:s}={}){this.ge=t||{},this.pe=e||{},i&&(this.Ah=i),s&&(this._=s),this.Rh=[],this.Lh=[];let{domain:r,version:n="v0"}=this.pe?.Nh||{};this.Th=r&&"v0"!==n?`https://${r}/metrics/v1/log`:"https://logs.convertexperiments.com/v1/log",window.convert[X("sendLog",!0)]=(t,e)=>this.log(t,{from:e})}Ph(t){this.Se=t}log(t,{from:e,cookies:i,request:s,visitor:r}){if(this.pe?.isDisabled||this.pe?.ui)return;if(!(r&&r.cookies.enabled||i&&i.enabled||!r&&!i)||!this.pe?.qh)return void this.Lh.push(t);let n=this.pe?this.Se?.Vh()??{}:{};if("cookieSave"===e&&"SF"!==n.browser)return;let o=tt(it(t),!0);if(o.tmsp=Date.now(),o.from=e,o.s="v1",o.runHash=this.pe?.runHash,o.cid=this.ge?.xh,o.pid=this.ge?.ji?.id,o[X("seg",!0)]=n,r&&(o.vData=this.Uh(r.ni),o.vid=r.id,r.sn&&(o.sh=r.sn),this.pe?.Bh&&1===r.Yr&&(o.plgn=this.pe.Bh)),i&&(o.vcookie=i.get("_conv_v"),o.scookie=i.get("_conv_s")),s){o.dl=s.url.href,o.dr=s.wn.href,o.ua=s.userAgent;for(let t in s.Fh)s.Fh[t]&&(o[`t_${t}`]=s.Fh[t])}this.Ah?this.Rh.push(o):this.sendBeacon(this.Th,o),10===this.Rh.length?this.zh("size"):1===this.Rh.length&&this.Gh()}track(t,{visitor:e}){this.pe?.ui||this.Ah.enqueue(e.id,t,this.Se?.Vh()??{})}zh(t){this.Rh.length&&(this.Hh(),this.sendBeacon(this.Th,this.Rh.slice()),this.Rh=[])}Hh(){clearTimeout(this.Wh)}Gh(){this.Wh=setTimeout(()=>{this.zh("timeout")},500)}Uh(t){return Object.fromEntries(Object.entries(t).map(([t,e],i)=>[`exp${i+1}`,{i:t,v:e.v,g:Object.keys(e.g)}]))}sendBeacon(t,e){navigator.sendBeacon(t,JSON.stringify(it(e)))||this.Qh(t,{...e,error:1})}Qh(t,e){let i=document.createElement("img");i.width=1,i.height=1;try{i.src=`${t}?plain=${encodeURIComponent(JSON.stringify(e))}`}catch(s){i.src=`${t}?plain=${encodeURIComponent(`{"senderror":"${e?.from||""}-${s}"}`)}`}}},Ht=class{constructor({config:t,data:e,state:i,request:s,remote:r,he:n,ae:o,Ar:h,h:a,ce:c,visitor:l}){this.ge=t,this.fe=e,this.pe=i,this.ve=s,this.me=r,this._e=n,this._=a,this.ye=o,this.Br=h,this.Ie=c,this.$e=l,this.Jh={},this.De=[],this.Me=!1,this.Ee=[],this.Oe={},this.Re=2400,this.ye.on("convert.com_no_data_found",t=>{let{Nn:e}=tt(t);this.De.push(e)}),this.ye.on("convert.com_need_more_data",t=>{let{Nn:e}=tt(t);this.Ee.push(e)}),this._e.Kh=(...t)=>{let[e]=t;if(P(e))this.Kh(e);else{let[e,i]=t;this.Kh({Nn:e,ze:i})}},this._e.Zh=(...t)=>{let[e]=t;if(P(e))this.Yh(e);else{let[e]=t;this.Yh({ze:e})}},this._e.Xh=(...t)=>{let[e]=t;if(P(e))this.Xh(e);else{let[e,i]=t;this.Xh({Nn:e,ze:i})}},window.convert[X("getDefaultSegments",!0)]=()=>Y(this.ta()),window.convert[X("getVisitorSegments",!0)]=()=>Y(this.Vh())}ta(){if(!this.pe.isDisabled){try{this.ea(),this.ia(),this.sa(),this.ra(),this.na(),this.oa(),this.ha(),this.aa()}catch({}){}return this.Jh}}Vh(){if(this.pe.isDisabled)return;let t=P(this.Jh)?this.Jh:this.ta();t.customSegments=[];for(let e in this.$e.segments)t.customSegments.push(e);return t}process(){for(let t in this.ge.segments)this.ca({Nn:t,ze:this.$e.id});this.ye.S(this.De.length?"get_additional_data":"snippet.segments_evaluated",{ze:this.$e.id})}la({ze:t}){if(!this.Me&&this.De.length){this.Me=!0;for(let e=0,i=this.De.length;e<i;e++)if(this.ca({Nn:this.De[e],ze:t}),this.pe?.ai)throw this.ye.S("save_referrer",{}),A;this.De=[],this.ye.S("snippet.segments_evaluated",{ze:t})}}ca({Nn:t}){if(this.$e.Pn({Nn:t})||!this.ge.segments[t])return;let e=this.Ie.process({Xo:`Segments #${t}`,rules:this.ge.segments[t].rules,segments:this,visitor:this.$e});if(Object.values(k).includes(e))return"convert.com_need_more_data"===e?this.De.push(t):"convert.com_no_data_found"===e&&this.Ee.push(t),!1;e&&(this.$e.Ln({Nn:t}),this.$e.cookies.save()),this.Br.da(this.$e.id,this.Vh())}Kh({Nn:t}){this.pe.isDisabled||this.ge.segments[t]&&(this.$e.Ln({Nn:t}),this.$e.cookies.save(),this.Br.da(this.$e.id,this.Vh()))}Yh({ze:t}){if(this.pe.isDisabled)return;let e=[];for(let t=0,i=this.Ee.length;t<i;t++)e.push(this.Ee[t]);this.Ee=[];for(let i=0,s=e.length;i<s;i++)this.ca({Nn:e[i],ze:t});this.ye.S("snippet.segments_evaluated")}Xh({Nn:t,ze:e}){this.pe.isDisabled||(this.Oe[t]||(this.Oe[t]=0),this.Oe[t]<this.Re?(this.Oe[t]++,setTimeout(()=>{this.ca({Nn:t,ze:e})},50)):this.Oe[t]=0)}ea(){switch(this.ve.zr.browser){case"EDG":this.Jh.browser="EDG";break;case"IE":this.Jh.browser="IE";break;case"CH":this.Jh.browser="CH";break;case"FF":this.Jh.browser="FF";break;case"OP":this.Jh.browser="OP";break;case"SF":this.Jh.browser="SF";break;default:this.Jh.browser="OTH"}}ia(){this.Jh.devices=[],this.$e.device?.[X("mobile")]&&!this.$e.device?.[X("tablet")]&&this.Jh.devices.push("ALLPH"),this.$e.device?.[X("mobile")]&&/iPhone/.test(navigator.userAgent)&&!window.MSStream&&this.Jh.devices.push("IPH"),this.$e.device?.[X("mobile")]&&!this.$e.device?.[X("tablet")]&&!(/iPhone/.test(navigator.userAgent)&&!window.MSStream)&&this.Jh.devices.push("OTHPH"),this.$e.device?.[X("tablet")]&&this.Jh.devices.push("ALLTAB"),this.$e.device?.[X("tablet")]&&"ipad"===this.ve.zr.os&&this.Jh.devices.push("IPAD"),this.$e.device?.[X("tablet")]&&"ipad"!==this.ve.zr.os&&this.Jh.devices.push("OTHTAB"),this.$e.device?.[X("desktop")]&&this.Jh.devices.push("DESK"),!this.$e.device?.[X("desktop")]&&!this.$e.device?.[X("mobile")]&&!this.$e.device?.[X("tablet")]&&this.Jh.devices.push("OTHDEV")}sa(){this.Jh.source="cpc google"==this.$e.Wr||""!==this.$e.campaign?"campaign":"organic"==this.$e.Wr?"search":"referral"==this.$e.Wr?"referral":"ai tool"==this.$e.Wr?"ai_tool":"direct"}ra(){this.Jh.campaign=this.$e.campaign}na(){this.Jh.content=this.$e.content}ha(){this.Jh.visitorType=this.$e.un?"returning":"new"}aa(){this.Jh.country=this.$e.Gr?.[X("country")]}oa(){}},Wt=[{string:navigator?.userAgent,fa:"Trident/",identity:"IE",pa:"rv",va:"Internet Explorer"},{string:navigator?.userAgent,fa:"Edge/",identity:"EDG",pa:"Edge",va:"Microsoft Edge"},{string:navigator.userAgent,fa:"Edg/",identity:"EDG",pa:"Edg",va:"Microsoft Edge"},{string:navigator.userAgent,fa:"EdgiOS/",identity:"EDG",pa:"EdgiOS",va:"Microsoft Edge"},{string:navigator.userAgent,fa:"EdgA/",identity:"EDG",pa:"EdgA",va:"Microsoft Edge"},{string:navigator?.userAgent,fa:"Chrome",identity:"CH",va:"Google Chrome",pa:"Chrome"},{string:navigator?.userAgent,fa:"OmniWeb",pa:"OmniWeb/",identity:"OW",va:"OmniWeb"},{string:navigator?.userAgent,fa:"CriOS",pa:"CriOS/",identity:"CH",va:"Chrome"},{string:navigator?.vendor,fa:"Apple",identity:"SF",pa:"Version/",va:"Safari"},{prop:window?.opera,identity:"OP",pa:"Version",va:"Opera"},{string:navigator?.vendor,fa:"iCab",identity:"IB",pa:"iCab",va:"iCab"},{string:navigator?.vendor,fa:"KDE",identity:"KO",pa:"Konqueror",va:"Konqueror"},{string:navigator?.userAgent,fa:"Firefox",identity:"FF",va:"Firefox",pa:"Firefox"},{string:navigator?.vendor,fa:"Camino",identity:"CO",pa:"Camino",va:"Camino"},{string:navigator?.userAgent,fa:"Netscape",identity:"NS",pa:"Netscape",va:"Netscape"},{string:navigator?.userAgent,fa:"MSIE",identity:"IE",pa:"MSIE",va:"Internet Explorer"},{string:navigator?.userAgent,fa:"Gecko",identity:"MO",pa:"rv",va:"Gecko Browsers"},{string:navigator?.userAgent,fa:"Mozilla",identity:"NS",pa:"Mozilla",va:"Netscape"}],Qt=[{string:navigator?.userAgent,fa:"Android",identity:"Va",va:"Android"},{string:navigator?.platform,fa:"Win",identity:"WIN",va:"Microsoft Windows"},{string:navigator?.userAgent,fa:"iPhone",identity:"IPH",va:"IPhone"},{string:navigator?.userAgent,fa:"iPad",identity:"IPA",va:"IPad"},{string:navigator?.userAgent,fa:"iPod",identity:"IPO",va:"IPod"},{string:navigator?.platform,fa:"Mac",identity:"MAC",va:"MacOS"},{string:navigator?.platform,fa:"Linux",identity:"LIN",va:"Linux OS"}],Jt=class{getInfo(){let{name:t,browser:e,version:i,os:s}=this.detect(),{screen:{width:r,height:n}}=window,o={name:t,browser:e,version:i,os:s,ma:r,_a:n};return typeof navigator<"u"&&(o.lang=navigator?.language??navigator?.userLanguage,"string"==typeof o.lang&&(o.lang=o.lang.split("-")[0])),o}detect(){let t=this.wa(Wt)||"An unknown browser",e=this.ya(t),i=this.Ia(navigator?.appVersion)||this.Ia(navigator?.userAgent)||"an unknown version",s=this.ba(this.wa(Qt));return"macos"===s&&navigator.maxTouchPoints>0&&(s="ipad"),{name:e,browser:t,version:i,os:s}}ya(t){switch(t){case"EDG":return"microsoft_edge";case"IE":return"microsoft_ie";case"CH":return"chrome";case"FF":return"firefox";case"OP":return"opera";case"SF":return"safari";case"MO":case"NS":return"mozilla";default:return"other"}}ba(t){switch(t){case"WIN":return"windows";case"MAC":return"macos";case"Va":return"android";case"IPH":return"iphone";case"IPA":return"ipad";case"IPO":return"ipod";case"LIN":return"linux";default:return"other"}}wa(t){for(let e=0;e<t.length;e++){let i=t[e].string,s=t[e].prop;if(this.xa=t[e].pa||t[e].identity,i){if(-1!=i.indexOf(t[e].fa))return t[e].identity}else if(s)return t[e].identity}}Ia(t){try{if(!t)return;let e=t.indexOf(this.xa);if(-1==e)return;let i=parseFloat(t.substring(e+this.xa.length+1)).toString();return-1==i.indexOf(".")&&(i+=".0"),i}catch({stack:t,message:e}){typeof console<"u"&&console.error&&console.error("Convert:",t||e)}}},Kt=class{process({ka:t}={}){this.Wr="",this.Sa=document?.referrer??"",this.In=!!this.Sa,this.zr=(new Jt).getInfo(),this.url=new xt(null,t),this.requestTime=Math.round(Date.now()/1e3),this.xn=!!(this.url.query?.utm_source||this.url.query?.utm_medium||this.url.query?.utm_campaign||this.url.query?.utm_content||this.url.query?.utm_term),this.wn=new xt(this.Sa),this.userAgent=navigator?.userAgent;for(let t=0,e=E.length;t<e;t++)if(-1!==this.Sa.indexOf(E[t]?.s)){this._n=!0,this.wn.query[E[t]?.q]&&(this.yn=this.wn.query[E[t]?.q]);break}this._n&&(this.Wr="organic"),this.Fh={v0:this.$a(bt.v0),v1:this.$a(bt.v1),v2:this.$a(bt.v2),v3:this.$a(bt.v3),v4:this.$a(bt.v4),v41:this.$a(bt.v41),v5:this.$a(bt.v5),cv1:this.$a(bt.cv1),cv2:this.$a(bt.cv2),cv3:this.$a(bt.cv3),cv4:this.$a(bt.cv4)}}Da(t){let e=this.$a(bt[t]);return this.Fh[t]=e,e}$a(t=[]){let e;for(let i=t.length-1;i>=0;i--)if(typeof window[t[i]]<"u"){e=window[t[i]];break}return e}},Zt=!0,Yt=class{constructor(t,{h:e}={}){this.Ma=H,this.Ca="!",this.Ea=Zt,this._=e,this.Ma=t?.rules?.Oa||H,this.Ca=String(t?.rules?.ja||"!"),this.Ea=t?.rules?.Aa||Zt,this.I=t?.k||(t=>t)}set Oa(t){this.Ma=t}get Oa(){return this.Ma}Ra(){return Object.getOwnPropertyNames(this.Ma).filter(t=>"function"==typeof this.Ma[t])}La(t,e,i){let s;if(Object.prototype.hasOwnProperty.call(e,"Na")&&L(e?.Na)){for(let i=0,r=e.Na.length;i<r;i++){if(s=this.Ta(t,e.Na[i]),!0===s)return s;Object.values(k).includes(s)}if(!1!==s)return s}return!1}Pa(t){if(!(Object.prototype.hasOwnProperty.call(t,"Qt")&&"object"==typeof t.Qt&&Object.prototype.hasOwnProperty.call(t.Qt,"Wt")&&"string"==typeof t.Qt.Wt&&Object.prototype.hasOwnProperty.call(t.Qt,"qa")&&"boolean"==typeof t.Qt.qa))return!1;let e=t.Qt.Wt;return"exists"===e||"doesNotExist"===e||Object.prototype.hasOwnProperty.call(t,"value")}Ta(t,e){let i;if(Object.prototype.hasOwnProperty.call(e,"Va")&&L(e?.Va)){for(let s=0,r=e.Va.length;s<r;s++)if(i=this.Ua(t,e.Va[s]),!0!==i)return i;return!0}return!1}Ua(t,e){let i;if(Object.prototype.hasOwnProperty.call(e,"Ba")&&L(e?.Ba)){for(let s=0,r=e.Ba.length;s<r;s++)if(i=this.Fa(t,e.Ba[s]),!0===i)return i;if(!1!==i)return i}return!1}Fa(t,e){if(this.Pa(e))try{let i=e.Qt.qa||!1,s=e.Qt.Wt;if(-1!==this.Ra().indexOf(s)&&t&&"object"==typeof t){if(this.za(t)){if(e?.Ga)for(let r of Object.getOwnPropertyNames(t.constructor.prototype)){if("constructor"===r)continue;let n=U(`get ${e.Ga.replace(/_/g," ")}`);if(r===n||t?.k?.(r)===n){let n=t[r](e);return Object.values(k).includes(n)||"js_condition"===e.Ga?n:this.Ma[s](n,e.value,i)}}}else if(P(t))for(let r of Object.keys(t))if((this.Ea?r:r.toLowerCase())===(this.Ea?e.key:String(e.key).toLowerCase()))return this.Ma[s](t[r],e.value,i);if("exists"===s||"doesNotExist"===s)return this.Ma[s](void 0,e.value,i);!P(t)&&this.za(t)}}catch{}return!1}za(t){return P(t)&&Object.prototype.hasOwnProperty.call(t,"name")&&"RuleData"===t.name}},Xt="convert";function te(){return new Promise((t,e)=>{try{let i=indexedDB.open(Xt,1);i.onupgradeneeded=t=>{let e=t.target.result;e.objectStoreNames.contains("config")||e.createObjectStore("config",{keyPath:"id",autoIncrement:!0}),e.objectStoreNames.contains("signals")||e.createObjectStore("signals",{keyPath:"id",autoIncrement:!0})},i.onsuccess=e=>t(e.target.result),i.onerror=t=>e(t.target.error)}catch(t){e(t)}})}var ee=({key:t,data:e,store:i="signals"})=>te().then(s=>new Promise((r,n)=>{try{let o=s.transaction([i],"readwrite").objectStore(i).add(t?{...e,id:t}:e);o.onsuccess=()=>r(o.result),o.onerror=t=>n(t.target.error)}catch(t){n(t)}})),ie=({key:t,store:e="signals"}={})=>te().then(i=>new Promise((s,r)=>{try{let n=i.transaction([e],"readonly").objectStore(e),o=t?n.get(t):n.getAll();o.onsuccess=t=>s(t.target.result),o.onerror=t=>r(t.target.error)}catch(t){r(t)}})),se=({key:t,data:e,store:i="signals"})=>te().then(s=>new Promise((r,n)=>{try{let o=s.transaction([i],"readwrite").objectStore(i).put({...e,id:t});o.onsuccess=t=>r(t.target.result),o.onerror=t=>n(t.target.error)}catch(t){n(t)}})),re=class{constructor({config:t,data:e,request:i,segments:s,visitor:r,experienceId:n,locationId:o,ae:h,h:a}){this.name="RuleData",this.ge=t,this.fe=e,this.ve=i,this.Se=s,this.$e=r,this.ye=h,this._=a,this.Ha=n,this.Wa=o,this.Qa=new Date,this.Ja=this.Qa.getDay(),0===this.Ja&&(this.Ja=7);let c=this.Qa.getTime()+6e4*this.Qa.getTimezoneOffset()+1e3*t.ji.Ka;(t=>{let e=new Date,i=new Date(e.getFullYear(),0,1),s=new Date(e.getFullYear(),6,1),r=Math.max(i.getTimezoneOffset(),s.getTimezoneOffset());return t.getTimezoneOffset()<r})(this.Qa)&&(c+=36e5),this.Za=new Date(c),this.Xa=this.Za.getDay(),0===this.Xa&&(this.Xa=7),this.k=t=>X(t,!0)}tc(t){let e=t?.Qt?.Wt;return"exists"===e||"doesNotExist"===e}get(){return this.Se.Vh()}ec(t){let e=Z(this.ve.url.href,t,!1);return new xt(e).ie()}rc(t){return Z(this.ve.url.href,t,!0)}nc(t){return this.ve.url.object.query}oc(t){U(`get ${t.replace(/_/g," ")}`)}hc(t){let e=this.ve.Da("v0");return typeof e>"u"?(this.oc("page_tag_page_type"),"convert.com_no_data_found"):e}ac(t){let e=this.ve.Da("v1");return typeof e>"u"?(this.oc("page_tag_category_id"),"convert.com_no_data_found"):e}lc(t){let e=this.ve.Da("v2");return typeof e>"u"?(this.oc("page_tag_category_name"),"convert.com_no_data_found"):e}dc(t){let e=this.ve.Da("v3");return typeof e>"u"?(this.oc("page_tag_product_sku"),"convert.com_no_data_found"):e}uc(t){let e=this.ve.Da("v4");return typeof e>"u"?(this.oc("page_tag_product_name"),"convert.com_no_data_found"):e}gc(t){let e=this.ve.Da("v41");return typeof e>"u"?(this.oc("page_tag_product_price"),"convert.com_no_data_found"):e}fc(t){let e=this.ve.Da("v5");return typeof e>"u"?(this.oc("page_tag_customer_id"),"convert.com_no_data_found"):e}vc(t){let e=this.ve.Da("cv1");return typeof e>"u"?(this.oc("page_tag_custom_1"),"convert.com_no_data_found"):e}mc(t){let e=this.ve.Da("cv2");return typeof e>"u"?(this.oc("page_tag_custom_2"),"convert.com_no_data_found"):e}_c(t){let e=this.ve.Da("cv3");return typeof e>"u"?(this.oc("page_tag_custom_3"),"convert.com_no_data_found"):e}wc(t){let e=this.ve.Da("cv4");return typeof e>"u"?(this.oc("page_tag_custom_4"),"convert.com_no_data_found"):e}yc(t){let e=this.$e.Hr?.[X("current")]?.[X("condition")]?.[X("text")];return e||"convert.com_need_more_data"}Ic(t){let e;try{let i=t?.value,convertContext={experienceId:this.Ha,locationId:this.Wa};switch(typeof i){case"string":i=this.Ha||this.Wa?i.replace(/convert_recheck_(experiment|experience)[\s]*\([\s]*\)/g,`convert.executeExperienceLooped(${this.Ha?`{experienceId: '${this.Ha}'}`:`{locationId: '${this.Wa}'}`})`).replace(/convert_trigger_(experiment|experience)[\s]*\([\s]*\)/g,`convert.executeExperience(${this.Ha?`{experienceId: '${this.Ha}'}`:`{locationId: '${this.Wa}'}`})`):i.replace(/convert_recheck_(experiment|experience)[\s]*\([\s]*\).*[;]?/g,"").replace(/convert_trigger_(experiment|experience)[\s]*\([\s]*\).*[;]?/g,""),e=Function(`return ${i}`)(),"function"==typeof e&&(e=e(convertContext));break;case"function":e=i(convertContext)}}catch({stack:i,message:s}){if(e=!1,this.fe?.bc){let e={data:{type:0,experienceId:this.Ha,locationId:this.Wa,code:String(t?.value),stack:i,message:s}};ee(e),this.ye.S("signal.detected",e)}}return e}xc(t){return this.$e.device?.[X("desktop")]}kc(t){return this.$e.device?.[X("mobile")]}Sc(t){return this.$e.device?.[X("tablet")]}$c(t){return this.ve.userAgent}Dc(t){return this.ve.zr.os}Mc(t){return this.ve.zr.version}Cc(t){return this.ve.zr.name}Ec(t){return this.Za.getMinutes()}Oc(t){return this.Za.getHours()}jc(t){return this.Xa}Ac(t){return this.Qa.getMinutes()}Rc(t){return this.Qa.getHours()}Lc(t){return this.Ja}Nc(t){return this.$e.segments}Tc(t){let e=!1;for(let t in this.$e.ni)if(this.$e.ni[t]&&!yt(this.$e.ni[t].v)&&"deploy"!==this.ge.ni[t]?.type&&t!==this.Ha&&this.ge.ni[t]){e=!0;break}return e}Pc(t){return this.$e.Yr}qc(t){return this.$e.un?"returning":"new"}Vc(t){let e=t?.value,i=String(e).trim().toLowerCase();return(""===i||"0"===i)&&(e=!1),["true","false"].includes(i)&&(e="true"===i),"boolean"==typeof e?this.$e.Rr:this.$e.id}Uc(t){return this.$e.bi}Bc(t){return this.$e.cookies.get(t.key)}Fc(t){return Math.round((new Date).getTime()/1e3)-this.$e.Kr}zc(t){return this.$e.Mr}Gc(t){return this.$e.Xr}Hc(t){return this.ve.zr.lang}Wc(t){return this.$e.Zr?(this.ve.requestTime-this.$e.Zr)/86400:0}Qc(t){return"string"==typeof this.$e.Gr?.[X("state")]?this.$e.Gr?.[X("state")]:"convert.com_need_more_data"}Jc(t){return"string"==typeof this.$e.Gr?.[X("country")]?this.$e.Gr?.[X("country")]:"convert.com_need_more_data"}Kc(t){return"string"==typeof this.$e.Gr?.[X("city")]?this.$e.Gr?.[X("city")]:"convert.com_need_more_data"}Zc(t){return Math.round((this.ve.requestTime-this.$e.Jr)/this.$e.Xr)}Yc(t){return this.$e.source}Xc(t){return this.$e.Wr}el(t){return this.$e.Qr}il(t){return this.$e.campaign}},ne=class{constructor({config:t,data:e,request:i,sl:s,ae:r,h:n}){this.ge=t,this.fe=e,this.ve=i,this.rl=s,this.ye=r,this._=n}getData({segments:t,visitor:e,experienceId:i,locationId:s}){return new re({config:this.ge,data:this.fe,request:this.ve,segments:t,visitor:e,experienceId:i,locationId:s,ae:this.ye,h:this._})}process({rules:t,segments:e,visitor:i,experienceId:s,locationId:r,Xo:n}){if(!t)return!1;let o=this.getData({segments:e,visitor:i,experienceId:s,locationId:r}),h=Array.isArray(t)?t:[t];for(let t of h){let e=this.rl.La(o,t,n);if(!1!==e)return e}return!1}},oe=1e4,he=class{constructor(t,{h:e}={}){this.nl=oe,this.ol=9999,this._=e,this.nl=t?.qi?.hl||oe,this.ol=t?.qi?.al||9999}cl(t,e,i=0){let s=null,r=0;return Object.keys(t).some(n=>(r+=100*t[n]+i,e<r&&(s=n,!0))),s||null}ll(t,e){let{seed:i=this.ol,experienceId:s=""}=e||{},r=B(s+String(t),i)/4294967296*this.nl;return parseInt(String(r),10)}ul(t,e,i){let s=this.ll(e,i),r=this.cl(t,s,i?.gl);return r?{qe:r,Ti:s}:null}fl(t){let e=t.reduce((t,{pl:e})=>t+e,0),i=[];if(e<=0)return i;let s=0;return t.forEach(({id:t,pl:r,active:n})=>{i.push({id:t,anchor:s/e*oe,width:n?100*r:0}),s+=r}),i}vl(t,e){let i=null;return t.some(({id:t,anchor:s,width:r})=>e>=s&&e<s+r&&(i=t,!0)),i}ml(t,e,i){let s=this.ll(e,i),r=this.vl(this.fl(t),s);return r?{qe:r,Ti:s}:null}},ae={"Content-Type":"application/json"},ce="https://cdn-4.convertexperiments.com/api/v1/config-js",le="https://[project_id].metrics.convertexperiments.com/v1",de=new Map,ue=class{constructor(t,{ae:e,h:i}={}){this._l=ce,this.wl=le,this.yl=ae,this.Il=10,this.bl=1e4,this._=i,this.ye=e,this._l=t?.xl?.endpoint?.config||ce,this.wl=t?.xl?.endpoint?.track||le,this.fe=N(t,"data"),this.kl=!N(t,"dataStore"),this.Sl=t?.Is,this.I=t?.k||(t=>t),this.Il=Number(t?.events?.$l)||10,this.bl=Number(t?.events?.Dl)||1e4,this.Ml=this.fe?.xh,this.Cl=this.fe?.ji?.id,this.El=t?.Ol||`${this.Ml}/${this.Cl}`,t?.jl&&(this.yl.Al=`Bearer ${t?.jl}`),this.Rl={Ll:this.kl,accountId:this.Ml,projectId:this.Cl,Nl:[]},this.Tl=t?.ql?.Pl,this.Vl=t?.ql?.source||"js-sdk",this.Ul=t?.ql?.Bl,this.Fl=t?.zl,this.Rh={length:0,items:[],push(t,e,i){let s=this.items.findIndex(e=>e.ze===t);if(-1!==s)this.items[s].events.push(e);else{let s={ze:t,events:[e]};i&&(s.segments=i),this.items.push(s)}this.length++},reset(){this.items=[],this.length=0}}}async request(t,e,i={},s={}){let r={...this.yl,...s};return K.request({method:t,path:e.Gl,Bt:e.Hl,headers:r,data:i,responseType:"json"})}enqueue(t,e,i){this.Rh.push(t,e,i),this.Tl&&(1===this.Rh.length?this.Gh():this.Rh.length===this.Il&&this.zh("size").then())}zh(t){if(!this.Rh.length)return;this.Hh();let e=this.Rl;return e.Nl=this.Rh.items.slice(),e.source=this.Vl,this.request("post",{Hl:this.wl.replace("[project_id]",this.Cl.toString()),Gl:`/track/${this.El}`},this.I(e)).then(i=>{this.Rh.reset(),this.ye?.S?.("api.queue.released",{reason:t,result:i,Nl:e.Nl})}).catch(e=>{this.Gh(),this.ye?.S?.("api.queue.released",{reason:t},e)})}Hh(){clearTimeout(this.Wh)}Gh(){this.Wh=setTimeout(()=>{this.zh("timeout")},this.bl)}ws(){this.Tl=!0,this.zh("trackingEnabled")}Wl(){this.Tl=!1}setData(t){this.fe=t,this.Ml=t?.xh,this.Cl=t?.ji?.id,this.Rl.accountId=this.Ml,this.Rl.projectId=this.Cl}Ql(){let t=[];this.Sl&&t.push(`environment=${encodeURIComponent(this.Sl)}`),("low"===this.Ul||this.Fl)&&t.push("_conv_low_cache=1"),this.Fl&&t.push(`debug_token=${encodeURIComponent(this.Fl)}`);let e=t.length?`?${t.join("&")}`:"";return new Promise((t,i)=>{this.request("get",{Hl:this._l,Gl:`/config/${this.El}${e}`}).then(({data:e})=>t(e)).catch(i)})}Jl(t){let e=`${this.El}:${t}`,i=de.get(e);if(i&&Date.now()<i.Kl)return i.promise;let s=[];this.Sl&&s.push(`environment=${encodeURIComponent(this.Sl)}`),s.push(`exp=${encodeURIComponent(t)}`),s.push("_conv_low_cache=1"),this.Fl&&s.push(`debug_token=${encodeURIComponent(this.Fl)}`);let r=`?${s.join("&")}`,n=new Promise((t,e)=>{this.request("get",{Hl:this._l,Gl:`/config/${this.El}${r}`}).then(({data:e})=>t(e)).catch(e)}),o=Date.now();for(let[t,e]of de)o>=e.Kl&&de.delete(t);return de.set(e,{promise:n,Kl:o+6e4}),n.catch(()=>{de.get(e)?.promise===n&&de.delete(e)}),n}},ge=class{constructor(t,{oe:e,ae:i,h:s}={}){this.Il=1,this.bl=5e3,this._=s,this.ye=i,this.Il=Number(t?.events?.$l)||1,this.bl=Number(t?.events?.Dl)||5e3,this.oe=e,this.I=t?.k||(t=>t),this.Rh={}}set(t,e){try{this.oe?.set?.(t,e)}catch{}}get(t){try{return this.oe?.get?.(t)}catch{}return null}enqueue(t,e){let i={};i[t]=e,this.Rh=T(this.Rh,i),Object.keys(this.Rh).length>=this.Il?this.zh("size"):1===Object.keys(this.Rh).length&&this.Gh()}zh(t){this.Hh();for(let t in this.Rh)this.set(t,this.Rh[t]);this.ye?.S?.("datastore.queue.released",{reason:t||""})}Hh(){clearTimeout(this.Wh)}Gh(){this.Wh=setTimeout(()=>{this.zh("timeout")},this.bl)}set oe(t){t&&this.Zl(t)&&(this.we=t)}get oe(){return this.we}Zl(t){return"object"==typeof t&&"function"==typeof t.get&&"function"==typeof t.set}},fe=class{constructor(t,{Yl:e,sl:i,ae:s,jh:r,h:n},{Xl:o=!0}={}){this.ed=w,this.sd=1e4,this.rd=new Map,this.Sl=t?.Is,this.Ah=r,this.nd=e,this.rl=i,this._=n,this.ye=s,this.ge=t,this.I=t?.k||(t=>t),this.od=o,this.fe=N(t,"data"),this.Ml=this.fe?.xh,this.Cl=this.fe?.ji?.id,this.hd=t?.oe}set data(t){this.ad(t)&&(this.fe=t,this.Ml=t?.xh,this.Cl=t?.ji?.id)}get data(){return this.fe}set hd(t){this.ld=null,t&&(this.ld=new ge(this.ge,{oe:t,ae:this.ye,h:this._}))}get hd(){return this.ld}dd(t){this.ld=null,t&&(this.ld=new ge(this.ge,{oe:t,ae:this.ye,h:this._}))}ud(t,e,i="key",s){let{gs:r,gd:n,ys:o,fd:h=!0,Is:a=this.Sl,pd:c=!1}=s,l=this.vd(e,"ni",i);if(!l||this.md("cn").find(t=>String(l?.id)===String(t))||l?.Is&&l.Is!==a)return null;let d=[],{qi:u}=this.getData(t)||{},{[l.id.toString()]:g}=u||{},f=!1;g&&this._d(l.id,String(g))&&(f=!0);let p=!0===o;if(!p&&n)if(Array.isArray(l?.Ki)&&l.Ki.length){let e=[],s=this.wd(l.Ki,"Ki");if(s.length&&(e=this.yd(t,s,{gd:n,Id:i,fd:h,pd:c}),d=e.filter(t=>Object.values(k).includes(t)),d.length))return d[0];p=!!e.length}else if(l?.bd){if(p=this.rl.La(n,l.bd,"SiteArea"),Object.values(k).includes(p))return p}else p=!0;if(!p)return null;let v=[],m=[],_=[],w=[],y=[],I=!1,b=!1;if(r)if(Array.isArray(l?.xd)&&l.xd.length)if(v=this.wd(l.xd,"xd"),y=v.filter(t=>!(f&&"permanent"===t.type)),y.length){if(_=this.kd(y,r,"audience",i,t),d=_.filter(t=>Object.values(k).includes(t)),d.length)return d[0];if(_.length)for(let t of _);I="all"===l.Ei.Sd.xd?_.length===y.length:!!_.length}else I=!0;else I=!0;if(m=this.wd(l.xd,"segments"),m.length){if(w=this.$d(m,t),w.length)for(let t of w);b=!!w.length}else b=!0;return I&&b&&l?.Si&&l?.Si?.length?l:null}Dd(t,e,i="key",s){let{gs:r,gd:n,vs:o,_s:h,ws:a=!0,fd:c=!0,ys:l,Is:d=this.Sl,pd:u=!1}=s,g=this.ud(t,e,i,{gs:r,gd:n,ys:l,fd:c,Is:d,pd:u});return g?Object.values(k).includes(g)?g:this.Md(t,r,o,g,h,a,c):null}Cd(t){return t.filter(t=>!t?.status||"running"===t.status).filter(t=>t?.Bs>0||isNaN(t?.Bs)).reduce((t,e)=>(e?.id&&(t[e.id]=e?.Bs||100),t),{})}Ed(t){return t.reduce((t,e)=>{if(!e?.id)return t;let i=e.Bs;return t.push({id:e.id,pl:isNaN(i)?100:Number(i),active:(!e.status||"running"===e.status)&&(i>0||isNaN(i))}),t},[])}Md(t,e,i,s,r,n=!0,o=!0){if(!t||!s||!s?.id)return null;let h,a,c=null,l=null;this.Od(t),r&&(c=this._d(s.id,String(r)))&&(h=r);let{qi:d,segments:u}=this.getData(t)||{},{[s.id.toString()]:g}=d||{};if(!g||h&&String(h)!==String(g)||!(c=this._d(s.id,String(g)))){let r,l,d=Number(s.version)>11,g=this.ge?.qi?.jd?null:{experienceId:s.id.toString()};if(d?(r=this.Ed(s.Si),l=this.nd.ml(r,t,g)):(r=this.Cd(s.Si),l=this.nd.ul(r,t,g)),h=h||l?.qe,a=l?.Ti,!h)return"convert.com_variation_not_decided";if(o&&this.Pi(t,i?{qi:{[s.id.toString()]:h},...e?{segments:e}:{}}:{qi:{[s.id.toString()]:h}}),n){let i={Vi:"bucketing",data:{experienceId:s.id.toString(),qe:h.toString()}},r=this.rl.za(e)?e?.get?.()||{}:u;this.Ah.enqueue(t,i,r)}c=this._d(s.id,String(h))}else h=g;return c&&(l={experienceId:s?.id,Ss:s?.name,Ad:s?.key,Ti:a,...c}),l}_d(t,e){return this.Rd("ni",t,"Si",e,"id","id")}reset(){this.rd=new Map}Pi(t,e={}){let i=this.Od(t),s=this.getData(t)||{};if(!q(s,e)){let t=T(s,e);if(this.rd.set(i,t),this.rd.size>this.sd)for(let[t]of this.rd){this.rd.delete(t);break}if(this.hd){let{segments:r={},...n}=s,{segments:o={}}=this.Ld(r),{segments:h}=this.Ld(e?.segments||{});h?this.od?this.hd.enqueue(i,T(n,{segments:{...o,...h}})):this.hd.set(i,T(n,{segments:{...o,...h}})):this.od?this.hd.enqueue(i,t):this.hd.set(i,t)}}}getData(t){let e=this.Od(t),i=this.rd.get(e)||null;if(this.hd){let t=this.hd.get(e)||null;return i||t?T(i||{},t||{}):null}return i}Od(t){return`${this.Ml}-${this.Cl}-${t}`}yd(t,e,i){let s,{gd:r,Id:n="key",Nd:o,fd:h=!0,pd:a=!1}=i,{Ki:c=[]}=this.getData(t)||{},l=h?c:[...c],d=[];if(L(e))for(let i=0,h=e.length;i<h;i++){if(!e?.[i]?.rules)continue;s=this.rl.La(r,e[i].rules,`ConfigLocation #${e[i][n]}`);let h=e?.[i]?.[n]?.toString?.();if(!0===s)(!l.includes(h)||o)&&(a||this.ye.S("location.activated",{ze:t,location:{id:e?.[i]?.id,key:e?.[i]?.key,name:e?.[i]?.name}},null,!0)),l.includes(h)||l.push(h),d.push(e[i]);else if(!1!==s)d.push(s);else if(!1===s&&l.includes(h)){a||this.ye.S("location.deactivated",{ze:t,location:{id:e?.[i]?.id,key:e?.[i]?.key,name:e?.[i]?.name}},null,!0);let s=l.findIndex(t=>t===h);l.splice(s,1)}}return h&&this.Pi(t,{Ki:l}),d}Td(t,e,i){return this.Dd(t,e,"key",i)}Pd(t,e,i){return this.Dd(t,e,"id",i)}qd(t,e){let i=t?.Si?.find(t=>String(t?.id)===String(e));return i?{experienceId:t?.id,Ss:t?.name,Ad:t?.key,...i}:null}convert(t,e,i,s,r,n){let o="string"==typeof e?this.Vd(e,"Mr"):this.Ud(e,"Mr");if(!o?.id)return;if(i){if(!o?.rules)return;let t=this.rl.La(i,o.rules,`ConfigGoal #${e}`);if(Object.values(k).includes(t))return t;if(!t)return}let h=n?.forceMultipleTransactions,{qi:a,Mr:{[e.toString()]:c}={}}=this.getData(t)||{};return!c||h?(this.Pi(t,{Mr:{[e.toString()]:!0}}),c||function(){let e={Vn:o.id};a&&(e.oh=a),this.Ah.enqueue(t,{Vi:"conversion",data:e},r)}.call(this),s&&(!c||h)&&function(){let e={Vn:o.id,hh:s};a&&(e.oh=a),this.Ah.enqueue(t,{Vi:"conversion",data:e},r)}.call(this),!0):void 0}Bd(t){if(!L(t?.Na))return null;for(let e of t.Na)if(L(e?.Va))for(let t of e.Va)if(L(t?.Ba))for(let e of t.Ba)if("bucketed_into_experience_key"===e?.Ga)return e;return null}Fd(t,e){let i=this.Vd(t.value,"ni"),s=!1;if(i){let{qi:t}=this.getData(e)||{};s=!!(t||{})[String(i.id)]}return t.Qt?.qa?!s:s}kd(t,e,i,s="id",r){let n,o=[];if(L(t))for(let h=0,a=t.length;h<a;h++){if(!t?.[h]?.rules)continue;let a=this.Bd(t[h].rules);n=a?this.Fd(a,r):this.rl.La(e,t[h].rules,`${U(i)} #${t[h][s]}`),!0===n?o.push(t[h]):!1!==n&&o.push(n)}return o}$d(t,e){let{segments:{customSegments:i=[]}={}}=this.getData(e)||{},s=[];if(L(t))for(let e=0,r=t.length;e<r;e++)t?.[e]?.id&&i.includes(t[e].id)&&s.push(t[e]);return s}Ld(t){let e=Object.values(S).map(t=>t),i={},s={};for(let r in t)e.includes(r)?i[r]=t[r]:s[r]=t[r];return{properties:Object.keys(s).length?s:null,segments:Object.keys(i).length?i:null}}md(t){let e=[],i=y[t]||t;return-1!==this.ed.indexOf(i)&&(e=N(this.fe,i)||[]),e}zd(t,e="id"){return this.md(t).reduce((t,i)=>(t[i[e]]=i,t),{})}vd(t,e,i="key"){let s=this.md(y[e]||e);if(L(s))for(let e=0,r=s.length;e<r;e++)if(s[e]&&String(s[e]?.[i])===String(t))return s[e];return null}Vd(t,e){return this.vd(t,e,"key")}Gd(t,e){return this.Hd(t,e)}Ud(t,e){return this.vd(t,e,"id")}Wd(t,e){return this.wd(t,e)}Hd(t,e){let i=this.md(e),s=[];if(L(i))for(let e=0,r=i.length;e<r;e++)-1!==t.indexOf(i[e]?.key)&&s.push(i[e]);return s}wd(t,e){let i=[];if(L(t)){let s=this.md(e);if(L(s))for(let e=0,r=s.length;e<r;e++)-1!==t.indexOf(s[e]?.id)&&i.push(s[e])}return i}Rd(t,e,i,s,r,n){let o=this.vd(e,t,r);for(let t of o[i])if(t[n]===s)return t;return null}ad(t){return P(t)&&(!!t?.xh&&!!t?.ji?.id||!!t.error)}},pe=class{constructor(t,{le:e,h:i}){this.be=e,this._=i}Qd(){return this.be.md("ni")}Jd(t){return this.be.Vd(t,"ni")}Kd(t){return this.be.Ud(t,"ni")}Zd(t){return this.be.Hd(t,"ni")}Yd(t,e,i){return this.be.Td(t,e,i)}us(t,e,i){return this.be.Pd(t,e,i)}Xd(t,e){return this.Qd().map(i=>this.Yd(t,i?.key,e)).filter(t=>t&&!Object.values(k).includes(t)&&!Object.values(_).includes(t))}tu(t,e){return this.be.Rd("ni",t,"Si",e,"key","key")}eu(t,e){return this.be.Rd("ni",t,"Si",e,"id","id")}},ve={get(t=0){return this.element?(Array.isArray(this.element)&&(this.element=this.element[t]),this):this},find(t){let e=P(this)?document:this;if("object"==typeof t)this.element=t;else{t.startsWith(">")&&(t=`* ${t}`);try{this.element=Array.prototype.slice.apply(e.querySelectorAll(t))}catch({message:e}){typeof console<"u"&&console.warn&&console.warn("Convert:",`jQueryLight.find(): Invalid selector "${t}": ${e}`),this.element=[]}}return Array.isArray(this.element)&&(this.element=1===this.element.length?this.element[0]:this.element),this},filter(t){return this.element?"function"==typeof t?(this.element=Array.prototype.filter.call(this,t),this):this.find(t):this},after(t){return this.element?(Array.isArray(this.element)||this.element.insertAdjacentHTML("afterend",t),this):this},before(t){return Array.isArray(this.element)||this.element.insertAdjacentHTML("beforebegin",t),this},clone(){return this.element?(Array.isArray(this.element)||(this.element=this.element?.cloneNode?.(!0),this.element?.getAttribute?.("id")&&this.element.setAttribute("id",`${this.element.getAttribute("id")}-${performance.now()}`),this.element?.getAttribute?.("name")&&this.element.setAttribute("name",`${this.element.getAttribute("name")}-${performance.now()}`)),this):this},empty(){if(!this.element)return this;if(Array.isArray(this.element))return this;for(;this.element.firstChild;)this.element.removeChild(this.element.firstChild);return this},each(t,e){if(!this.element)return this;if(Array.isArray(t))t.forEach((t,i)=>e(i,t));else{if(Array.isArray(this.element))return this;Array.prototype.forEach.call(this.element,(e,i)=>t(i,e))}return this},next(){return this.element?(Array.isArray(this.element)||(this.element=this.element.nextElementSibling),this):this},prev(){return this.element?(Array.isArray(this.element)||(this.element=this.element.previousElementSibling),this):this},parent(){return this.element?(this.element=this.element.parentNode,this):this},append(t){return this.element?(Array.isArray(this.element)||("string"==typeof t?this.element.insertAdjacentHTML("beforeend",t):this.element.appendChild(t)),this):this},prepend(t){return this.element?(Array.isArray(this.element)||("string"==typeof t?this.element.insertAdjacentHTML("afterbegin",t):this.element.insertBefore(t,this.element.firstChild)),this):this},iu(t){if(!this.element)return this;if(Array.isArray(this.element))return this;let e=this.find("string"==typeof t?t:t?.element);return e?(Array.isArray(e)||("string"==typeof t?e.insertAdjacentHTML("afterbegin",t):e.insertBefore(this.element,e.firstChild)),this):this},remove(){return this.element?(Array.isArray(this.element)||this.element.parentNode?.removeChild?.(this),this):this},html(t){return this.element?Array.isArray(this.element)?this:t?(this.element.innerHTML=t,this):this.element.innerHTML:this},text(t){return this.element?Array.isArray(this.element)?this:t?(this.element.textContent=t,this):this.element.textContent:this},val(t){return this.element?Array.isArray(this.element)?this:t?(this.element.value=t,this):this.element.value:this},addClass(t){return this.element?(Array.isArray(this.element)||this.element.classList.add(t),this):this},removeClass(t){return this.element?(Array.isArray(this.element)||this.element.classList.remove(t),this):this},hasClass(t){return this.element?Array.isArray(this.element)?this:this.element.classList.contains(t):this},toggleClass(t){return this.element?(Array.isArray(this.element)||this.element.classList.toggle(t),this):this},replaceWith(t){return this.element?(Array.isArray(this.element)||(this.element.outerHTML=t),this):this},show(){return this.element?(Array.isArray(this.element)||(this.element.style.display="initial"),this):this},hide(){return this.element?(Array.isArray(this.element)||(this.element.style.display="none"),this):this},prop(t,e){return this.element?Array.isArray(this.element)?this:e?(this.element[t]=e,this):this.element[t]:this},attr(t,e){return this.element?Array.isArray(this.element)?this:e?(this.element.setAttribute(t,e),this):this.element.getAttribute(t):this},removeAttr(t){return this.element?(Array.isArray(this.element)||this.element.removeAttribute(t),this):this},css(t,e){if(!this.element)return this;if(Array.isArray(this.element))return this;if(e){if("cssText"===t){let t=Object.fromEntries(e.split(";").map(t=>t.split(":").map(t=>t.trim())).filter(t=>2===t.length)),i=this.element.getAttribute("style")||"";i.endsWith(";")&&(i=i.slice(0,-1));for(let e in t)new RegExp(`${e}:(\\s+|\\s)?${t[e]}`,"i").test(i)||this.element.setAttribute("style",`${i?`${i};`:""}${e}: ${t[e]}`)}else this.element.style[U(t)]=e;return this}return getComputedStyle(this.element)[t]},height(t){return this.element?Array.isArray(this.element)?this:t?("function"==typeof t?t():this.element.style.height="string"==typeof t?t:`${t}px`,this):parseFloat(getComputedStyle(this.element,null).height.replace(/(px|em|rem)/g,"")):this},width(t){return this.element?Array.isArray(this.element)?this:t?("function"==typeof t?t():this.element.style.width="string"==typeof t?t:`${t}px`,this):parseFloat(getComputedStyle(this.element,null).width.replace(/(px|em|rem)/g,"")):this},outerHeight(t){if(!this.element)return this;if(Array.isArray(this.element))return this;if(t){let t=this.element.offsetHeight,e=getComputedStyle(this.element);return t+=parseInt(e.marginTop)+parseInt(e.marginBottom),t}return this.element.offsetHeight},outerWidth(t){if(!this.element)return this;if(Array.isArray(this.element))return this;if(t){let t=this.element.offsetWidth,e=getComputedStyle(this.element);return t+=parseInt(e.marginLeft)+parseInt(e.marginRight),t}return this.element.offsetWidth},ready(t){return"loading"!==document.readyState?t():document.addEventListener("DOMContentLoaded",t),this}};function me(t){return"function"==typeof t?(ve.ready(t),this):ve.find(t)}Object.assign(me,ve);var _e,we=((_e=we||{}).su="in_view",_e.CHANGE="change",_e),ye=.15,Ie={attributes:!0,childList:!0,subtree:!0,characterData:!0},be=class{constructor({config:t,data:e,state:i,oe:s,request:r,visitor:n,Er:o,ru:h,remote:a,he:c,ae:l,h:d}){this.nu=new Map,this.ou=new Map,this.hu=[],this.ge=t,this.fe=e,this.we=s,this.pe=i,this.ve=r,this.$e=n,this.au=o,this.cu=h,this.me=a,this._e=c,this.ye=l,this._=d,this.reset(),this.lu=!0,this.du=null,this.uu=0,this.gu=!1,this.fu=!1,this.pu=Date.now(),this.vu=0,this.mu={_u:[],wu:[]},this.yu=[],this.Iu=!1,this.bu=1,this.xu={},this.ku={},this.Su={};let{_conv_domtimeout:u=2500}=this.ve.url.query;this.$u=Number(u),this.Du=[],this.mh=new AbortController,this.Mu=this.fe?.Cu||50,this.fe?.Eu&&!this.pe.isDisabled&&(this.Ou=!1,this.ju=new MutationObserver(t=>this.Au(t))),window.convert?.$||(window.convert.$=window?.jQuery||me),window.convert._$=this.query.bind(this),this._e.Ru=()=>this.Ru({force:!0}),this._e.redirect=(t,e)=>this.redirect({url:t,ka:e}),this._e.refresh=t=>this.refresh({Vs:t}),window.convert[X("redirect",!0)]=this._e.redirect,window.convert[X("refresh",!0)]=this._e.refresh}query(t){!window.convert.$?.fn&&!this.Iu&&(this.Iu=!0,this.me.log({sel:t},{from:"legacyChangesWithoutjQuery"}));let e,i=window.convert.$;if(!t)return i;if(t.startsWith("none_"))e=i;else try{e=i(t)}catch({}){}return e}Lu(t,e,{label:i="Invalid selector"}){try{return t()}catch({}){return e}}Nu(t){let[,e]=/convert\.T\.applyChange\(\s*['"]([^'"]+)['"]/.exec(t)||[],[,i]=/"originalSelector"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(t)||[];return i!==e&&i?i:e}Tu(t){return JSON.parse(`"${t}"`)}reset({Pu:t}={}){if(this.qu)for(let{node:t}of this.qu)t?.remove?.();if(this.hu=[],this.qu=[],this.Vu={},this.Uu={},this.Bu={},this.mu={_u:[],wu:[]},this.yu=[],this.Fu=new Vt,this.zu=new Vt,this.Gu=new Vt,this.Hu=new Vt,!t)try{if(P(this.pe.Wu)){this.stop();let t=Array.from(document?.querySelectorAll?.(`head style[${$}]`)||[]);for(let e of t){let t=e.getAttribute($);if(this.Qu({Ju:t}))try{e?.remove?.()}catch{}}this.Ku()&&this.start()}}catch{}}Zu(){this.du=!0;let t=document.querySelector(`style#${D}`);if(this.Yu=setTimeout(()=>this.Ru({force:!0}),this.$u),!window?._conv_prevent_bodyhide&&!t){let e=document.querySelectorAll("script")?.[0];if(e){e.insertAdjacentHTML("afterend",`<style id="${D}" type="text/css" media="all" ${$} ${this.pe?.kh?`nonce="${this.pe.kh}"`:""}>body{position:relative;overflow:hidden}body::after{position:absolute;top:0;bottom:0;left:0;right:0;content:"";background:#fff;z-index:2147483647}</style>`);let i=new AbortController;this.Du.push(i),mt(()=>{if(t){let e=getComputedStyle(document.body).getPropertyValue("background-color");t.textContent+=`body::after{background:${e}}`}},i.signal)}}}Ru({force:t,delay:e}={}){if((t||!P(this.pe.xi))&&(this.Yu&&(clearTimeout(this.Yu),this.Yu=null),t||this.lu)&&(!this.Ku()||t)){(this.Fu.size||this.zu.size||this.Gu.size||this.Hu.size)&&(i.call(this),this.Xu());let t=[];for(let e in this.Vu)for(let i in this.Vu[e])for(let s of this.Vu[e][i]){let{selector:e,tg:i}=s;i||t.push(e)}if(t.length)for(let e of t);i.call(this),this.pe.eg(),this.ye.S("render.complete");try{if(!this.ig){this.ig=!0;let t=Array.from(this.ou.values()).filter(({end:t})=>t>0).reduce((t,{start:e,end:i})=>t+i-e,0);if(t&&this.fe?.bc){let e={data:{type:13,element:{id:document?.body?.id,cls:document?.body?.classList?.value,tgn:document?.body?.tagName,rnd:t}}};ee(e),this.ye.S("signal.detected",e)}}}catch({}){}}function i(){if(document.querySelector(`style#${D}`)&&!this.sg){e?(this.sg=!0,setTimeout(()=>{document.querySelector(`style#${D}`)?.remove?.()},e)):document.querySelector(`style#${D}`)?.remove?.();try{if(this.du){let t=Date.now()-this.pu;if(t&&this.fe?.bc){let e={data:{type:14,element:{id:document?.body?.id,cls:document?.body?.classList?.value,tgn:document?.body?.tagName,shw:t}}};ee(e),this.ye.S("signal.detected",e)}}}catch({}){}this.du=!1}}}Ku(){return!this.du}rg(){let t=0,e=()=>{if("complete"===document.readyState||t>=3e3||this.gu)return this.gu=!0,clearTimeout(this.ng),void(this.ng=null);this.process(),t+=50,this.ng=setTimeout(e,50)};e()}restart(){this.stop(),this.start()}start(){if(!this.fu){if(this.fu=!0,this.fe?.Eu&&(void 0===this.ng&&!this.gu&&this.rg(),!this.Ku()&&!this.Ou)){this.ju.observe(document,Ie),this.Ou=!0;let t=new AbortController;this.Du.push(t),mt(()=>this.process(),t.signal)}this.process()}}stop(){if(this.fu){this.fu=!1,this.uu=0,this.pu=Date.now(),this.fe?.og&&this.hg&&(clearTimeout(this.hg),this.hg=null);for(let t in this.Uu)for(let e in this.Uu[t])for(let i of this.Uu[t][e]){let{event:e,qo:s}=i;this.ag({selector:t,event:e,qo:s})}}}destroy(){try{this.stop(),this.fe?.Eu&&this.ju.disconnect(),this.reset();for(let t of this.Du)t.abort();this.mh.abort()}catch({}){}}cg({selector:t,event:e,qo:i}){"submit"===e?document.removeEventListener(e,e=>this.lg({selector:t,event:e,qo:i}),!0):document.removeEventListener(e,e=>this.lg({selector:t,event:e,qo:i}))}dg({selector:t,event:e,qo:i,ug:s}){let r=`${t}-${e}`;this.nu.has(r)||this.nu.set(r,new Set),!this.nu.get(r).has(i)&&(this.nu.get(r).add(i),document.addEventListener(e,e=>this.lg({selector:t,event:e,qo:i,ug:s}),!!this.gg))}lg({selector:t,event:e,qo:i,ug:s="Delegated event listener"}){let r=e.target;r.nodeType===Node.TEXT_NODE&&(r=r.parentElement);let n=[];if("function"==typeof e.composedPath)n=e.composedPath();else{let t=r;for(;t;)n.push(t),t=t.parentElement}let o=!1,h=(t,e)=>{try{return t()}catch({}){return o||(o=!0),e}};for(let e of n)if(e instanceof HTMLElement){if(h(()=>!(!e.matches||!e.matches(t)),!1))return void i();if(e.shadowRoot&&h(()=>Array.from(e.shadowRoot.querySelectorAll(t)),[]).length>0)return void i()}}ag({selector:t,event:e,qo:i}){Object.values(we).includes(e)?this.fg({selector:t,event:e,qo:i}):this.cg({selector:t,event:e,qo:i})}pg({selector:t,event:e,qo:i,ug:s}){Object.values(we).includes(e)?this.vg({selector:t,event:e,qo:i,ug:s}):this.dg({selector:t,event:e,qo:i,ug:s})}mg(){this._g&&(document.removeEventListener("scroll",this._g),document.addEventListener("scroll",this._g,{passive:!0,signal:this.mh.signal}))}wg(t){if(!t)return!1;let e=t.getBoundingClientRect();if(0===e.width||0===e.height)return!1;let i=window.innerHeight||document.documentElement.clientHeight,s=window.innerWidth||document.documentElement.clientWidth;if(e.top>=i||e.left>=s)return!1;if(e.bottom<=0)return!0;let r=Math.min(e.bottom,i)-Math.max(e.top,0),n=Math.min(e.right,s)-Math.max(e.left,0),o=Math.max(0,r)*Math.max(0,n),h=e.width*e.height;return h>0&&o/h>=ye}vg({selector:t,event:e,qo:i,ug:s="Custom event listener"}){let r=this.Lu(()=>document.querySelector(t),null,{tag:`${this.name}.addCustomEventListeners()`,selector:t,label:`${s}: Invalid selector`});if(r)switch(e){case"in_view":if(this.xu[t]instanceof IntersectionObserver&&this.Su[t]===r){this.ku[t]=this.ku[t]||[],this.ku[t].includes(i)||this.ku[t].push(i);break}this.xu[t]?.disconnect?.(),this.ku[t]=[i],this.xu[t]=new IntersectionObserver(e=>{e.forEach(e=>{"loading"===document.readyState||this.du||e.intersectionRatio<ye||this.ku[t]?.forEach(t=>t())})},{threshold:ye}),this.wg(r)&&i(),this.xu[t].observe(r),this.Su[t]=r;break;case"change":if(this.xu[t]instanceof MutationObserver&&this.Su[t]===r)break;this.xu[t]?.disconnect?.(),this.xu[t]=new MutationObserver(()=>{"complete"!==document.readyState||this.du||i()}),this.xu[t].observe(r,Ie),this.Su[t]=r}}fg({selector:t,event:e}){switch(e){case"in_view":case"change":this.xu[t]?.disconnect?.(),delete this.xu[t],delete this.Su[t],delete this.ku[t]}}yg({Ju:t,selector:e,element:i}){let s=`${t}-${e}`;if(this.ou.has(s)||this.ou.set(s,{start:performance.now(),end:0}),this.ou.get(s).end)return;let r=i;if(void 0===i&&(r=this.Lu(()=>document.querySelector(e),null,{tag:`${this.name}.measureTime()`,selector:e})),!r)return;this.ou.get(s).end=performance.now();let{start:n,end:o}=this.ou.get(s),h=o-n;if(h)try{if(this.fe?.bc){let e={data:{type:12,element:{id:r.id,cls:r.classList.value,tgn:r.tagName,Ju:t,rnd:h}}};ee(e),this.ye.S("signal.detected",e)}}catch({}){}}Ig(){let{_u:t,wu:e}=this.mu,i=!1;for(let t of this.yu){if(!i&&(t?.querySelector?.("body")||document.body===t)){i=!0,this.mg();for(let t in this.Uu)for(let e in this.Uu[t])for(let i of this.Uu[t][e]){let{event:e,qo:s}=i;this.pg({selector:t,event:e,qo:s,ug:"DOM Goals Tracking"})}for(let t in this.Bu)for(let e in this.Bu[t])for(let i of this.Bu[t][e]){let{event:e,qo:s}=i;"change"===e&&("complete"===document.readyState||!this.du)&&s(),this.pg({selector:t,event:e,qo:s,ug:"DOM Location Trigger"})}}for(let e in this.Vu)for(let i in this.Vu[e])for(let s of this.Vu[e][i]){let{selector:e}=s,i=this.Lu(()=>document.querySelector(e),null,{tag:`${this.name}.processChanges()`,selector:e}),r=this.Lu(()=>t?.querySelector?.(e),null,{tag:`${this.name}.processChanges()`,selector:e}),n=this.Lu(()=>t?.parentNode?.querySelector?.(e),null,{tag:`${this.name}.processChanges()`,selector:e}),o=!!(r||i===t||n||t?.nodeType===Node.TEXT_NODE&&i===t?.parentNode);"loading"!==document.readyState&&i&&o&&(!i?.hasAttribute($)||i===t||r)&&i&&s.update?.()}}for(let{Ju:e,experienceId:i,qe:s,code:r}of t)this.Ms({Ju:e,experienceId:i,qe:s,code:r});for(let t of e)document.head.insertAdjacentHTML("beforeend",t);this.mu={_u:[],wu:[]},this.yu=[]}Qu({Ju:t}){for(let e in this.pe.Wu){let{Si:i}=this.ge.ni[e];for(let e in i)for(let{id:s}of i[e].$i)if(String(s)===String(t))return!0}return!1}Au(t){if(this.fe?.bg&&this.xg(),this.fu&&!this.pe.isDisabled){let e=Date.now();if(this.fe?.bg){for(let e of t)"childList"===e.type&&(e.removedNodes.length&&e.removedNodes.forEach(t=>{let e="STYLE"===t.nodeName?t:null;if(e?.id===D&&!this.du)return;if(e?.hasAttribute?.($)){let t=e.getAttribute($);if(this.Qu({Ju:t}))return void this.mu.wu.push(e.outerHTML)}let i=this.qu.filter(({html:e})=>String(t?.outerHTML||"").includes(e));if(i.length)this.mu._u.push(...i);else{if(t?.hasAttribute?.($))return;this.yu.push(t)}}),e.addedNodes.length&&e.addedNodes.forEach(t=>{t?.hasAttribute?.($)||this.yu.push(t)})),"attributes"===e.type&&!e.target?.hasAttribute?.($)&&this.yu.push(e.target);this.yu.length||(this.gu=!0)}e-this.vu>=this.Mu&&(this.kg?at(()=>this.Ig(),this.kg):this.Ig(),this.process(),this.vu=e)}}xg(){location.href.toLowerCase()!==String(this.pe.Sg).toLowerCase()&&!this.pe?.$g&&!this.pe?.Dg&&this.ye.S("url.changed",{to:location.href,from:this.pe.Sg})}process(){this.pe?.jo?.ni&&0===this.Fu.size&&0===this.zu.size&&this.Ru(),(0!==this.Fu.size||0!==this.zu.size||0!==this.Gu.size||0!==this.Hu.size)&&(this.fe?.og&&(this.hg&&(clearTimeout(this.hg),this.hg=null),this.uu++),this.Xu(),this.zu.size>0||this.Fu.size>0||this.Gu.size>0||this.Hu.size>0?this.fe?.Eu?"loading"!==document.readyState&&this.du&&this.Ru({delay:500}):this.fe?.og?"loading"!==document.readyState?(this.uu++,this.Xu()):(Date.now()-this.pu>this.$u&&this.Ru(),this.hg=setTimeout(()=>this.process(),50)):this.Ru():this.Ru())}Xu(){let t=this.zu.clone,e=this.Fu.clone,i=[];for(let{experienceId:e,qe:s,code:r,url:n}of t)i.push(...this.Mg({experienceId:e,qe:s,code:r,url:n,version:"legacy"}));for(let{Ju:t,experienceId:s,qe:r,code:n,selector:o,Cg:h,url:a}of e)i.push(...this.Mg({Ju:t,experienceId:s,qe:r,selector:o,Cg:h,code:n,url:a}));let s=[];for(let{experienceId:e,qe:r,code:n,url:o}of t)this.Eg({Og:i,experienceId:e,code:n,url:o})&&s.push({experienceId:e,qe:r,code:n,url:o});if(s.length)for(let{experienceId:t,qe:e,code:i,url:r}of s)this.Ms({experienceId:t,qe:e,code:i,url:r})&&this.zu.remove({experienceId:t,qe:e,code:i,url:r});let r=[];for(let{Ju:t,experienceId:s,qe:n,code:o,selector:h,Cg:a,url:c}of e)this.Eg({Og:i,experienceId:s,code:o,selector:h,Cg:a,url:c})&&r.push({Ju:t,experienceId:s,qe:n,code:o,selector:h,Cg:a,url:c});if(r.length)for(let t of r){let{Ju:e,experienceId:i,qe:s,code:r,Cg:n,url:o}=t;this.Ms({Ju:e,experienceId:i,qe:s,code:r,url:o})&&(this.yg({Ju:e,selector:n}),this.Fu.remove(t))}let n=[];for(let t of this.Gu.clone){let{selector:e,event:i,Vn:s,qo:r}=t;try{n.push({selector:e,event:i,Vn:s});let o=this.jg({selector:e,event:i,Vn:s,qo:r});this.pg({selector:e,event:i,qo:o,ug:"DOM Goals Tracking"}),this.Gu.remove(t)}catch{this.Gu.remove(t)}}if(n.length)for(let{}of n);let o=[];for(let t of this.Hu.clone){let{selector:e,event:i,locationId:s,qo:r}=t;if(this.Lu(()=>document.querySelector(e),null,{tag:`${this.name}.processQueue()`,selector:e,label:"DOM Location Trigger: Invalid selector"})){o.push({selector:e,event:i,locationId:s});let n=this.Ag({selector:e,event:i,locationId:s,qo:r});this.pg({selector:e,event:i,qo:n,ug:"DOM Location Trigger"}),this.Hu.remove(t)}}if(o.length)for(let{}of o);}Eg({Og:t,experienceId:e,code:i,selector:s,Cg:r,url:n}){if(t.some(({experienceId:t,code:s,url:r})=>e===t&&i.toString()===s.toString()&&n===r))return!0;if((r||s)&&this.Rg(i)){let t=this.Nu(String(i));if(t&&this.Lu(()=>document.querySelector(this.Tu(t)),null,{tag:`${this.name}.isElementReady()`,selector:t}))return!0}return!1}Lg({Ju:t,experienceId:e,qe:i,code:s,selector:r,url:n,version:o,Ng:h=!1}){let a={ue:this,Ju:t,experienceId:e,qe:i,selector:r,code:s,url:n,version:o,tg:!1};return h||(a.update=function(){this.ue.Ms({Ju:this.Ju,experienceId:this.experienceId,qe:this.qe,code:this.code,url:this.url})}),a}Tg({selector:t,experienceId:e,Ju:i,qe:s,code:r,url:n,version:o,Ng:h=!1}){this.Vu[t]||(this.Vu[t]={}),this.Vu[t][e]||(this.Vu[t][e]=[]);let a=this.Vu[t][e].find(({selector:e,code:i,url:s})=>t===e&&r.toString()===i.toString()&&n===s);return a||(a=this.Lg({Ju:i,experienceId:e,qe:s,selector:t,code:r,url:n,version:o,Ng:h}),this.Vu[t][e].push(a)),a}Pg({selector:t,Cg:e,experienceId:i,code:s,url:r}){!t||t===e||!this.Vu[t]?.[i]||(this.Vu[t][i]=this.Vu[t][i].filter(t=>!(!t.update&&s.toString()===t.code.toString()&&r===t.url)),this.Vu[t][i].length||delete this.Vu[t][i])}Mg({Ju:t,experienceId:e,qe:i,code:s,selector:r,Cg:n,url:o,version:h="latest"}){if(!s)return[];if(!this.ge.ni[e])for(let t in this.Vu)this.Vu[t][e]&&delete this.Vu[t][e];if(this.Rg(s)&&(n||r)){if(n){let a=this.Lu(()=>document.querySelector(n),null,{tag:`${this.name}.recordChanges()`,selector:n});this.yg({Ju:t,selector:n,element:a});let c=this.Tg({selector:n,experienceId:e,Ju:t,qe:i,code:s,url:o,version:h});if(a)return c.tg=!0,this.Pg({selector:r,Cg:n,experienceId:e,code:s,url:o}),[{element:a,experienceId:e,code:s,url:o}]}return r&&this.Tg({selector:r,experienceId:e,Ju:t,qe:i,code:s,url:o,version:h,Ng:!0}),[]}if(r){let n=this.Lu(()=>document.querySelector(r),null,{tag:`${this.name}.recordChanges()`,selector:r});this.yg({Ju:t,selector:r,element:n});let a=this.Tg({selector:r,experienceId:e,Ju:t,qe:i,code:s,url:o,version:h});if(n)return a.tg=!0,[{element:n,experienceId:e,code:s,url:o}]}else{let t=this.qg(s.toString());if(t.length){let r=[];for(let n of t){let t=this.Tg({selector:n,experienceId:e,qe:i,code:s,url:o,version:h}),a=this.Lu(()=>document.querySelector(n),null,{tag:`${this.name}.recordChanges()`,selector:n});a&&(t.tg=!0,r.push({element:a,experienceId:e,code:s,url:o}))}return r}}return[]}jg({selector:t,event:e,Vn:i,qo:s}){this.Uu[t]||(this.Uu[t]={}),this.Uu[t][i]||(this.Uu[t][i]=[]);let r=this.Uu[t][i].find(({event:t,qo:i})=>e===t&&s.toString()===i.toString());return r||(r={event:e,qo:()=>{s(i)}},this.Uu[t][i].push(r)),r.qo}Ag({selector:t,event:e,locationId:i,qo:s}){this.Bu[t]||(this.Bu[t]={}),this.Bu[t][i]||(this.Bu[t][i]=[]);let r=this.Bu[t][i].find(({event:t,qo:i})=>e===t&&s.toString()===i.toString());return r||(r={event:e,qo:()=>{s(i)}},this.Bu[t][i].push(r)),r.qo}hs({experienceId:t}){let e=[];for(let i in this.ge.ni[t].Si){let s=tt(this.ge.ni[t].Si[i].$i,!0),r=!1;for(let{data:t}of s)if(t){for(let e of["js","custom_js"]){let i=t[e];if(!i)continue;let s=wt(String(i));(s.includes("convert.redirect")||s.includes("convert.refresh"))&&(r=!0)}if(r)break}r&&e.push(i)}return e.length?e:null}Ps({experienceId:t,qe:e,Rs:i=1,qs:s,Vs:r}){if(this.Vg={experienceId:t,qe:e},this.bu=i,s){if(String(e)===String(this.$e.ni[t]?.v))return;return void this.Ug({Vs:r})}let n=tt(this.ge.ni[t].Si[e].$i,!0);for(let{id:i,data:s,type:r}of n)if(s){if(Object.keys(s).includes("css")&&this.Os({experienceId:t,qe:e,Ju:i,As:s.css,url:this.ge.ni[t].Bg[s.page_id]?.url}),"defaultRedirect"===r)this.Ug({Fg:s.original_pattern,N:s.variation_pattern,ka:s.case_sensitive});else if((Object.keys(s).includes("custom_js")||"customCode"===r)&&(this.Ms({Ju:i,experienceId:t,qe:e,code:s.custom_js||s.js,url:this.ge.ni[t].Bg[s.page_id]?.url}),this.$e.Cs&&!this.$e.bi))return void(this.pe.xi[t]=!0);if(Object.keys(s).includes("js")&&"customCode"!==r){let n=s.selector,o=s.js,h=this.ge.ni[t].Bg[s.page_id]?.url;if(!o)continue;let a=this.Rg(o),c=a?this.Nu(String(o)):n,l=c;c&&a&&(l=this.Lu(()=>this.Tu(c),null,{tag:`${this.name}.runChanges()`,selector:c})),l&&this.Lu(()=>document.querySelector(l),null,{tag:`${this.name}.runChanges()`,selector:l})&&"richStructure"===r?(this.Mg({Ju:i,experienceId:t,qe:e,selector:n,Cg:l,code:o,url:h}),this.Ms({Ju:i,experienceId:t,qe:e,code:o,url:h}),this.yg({Ju:i,selector:l})):this.zg({Ju:i,experienceId:t,qe:e,type:r,code:o,selector:n,Cg:l,url:h})}}}zg({Ju:t,experienceId:e,qe:i,type:s,code:r,selector:n,Cg:o,url:h}){if(r&&r?.toString?.()){if("richStructure"===s)this.Fu.enqueue({Ju:t,experienceId:e,qe:i,code:r,selector:n,Cg:o,url:h});else if(this.Ku()||!this.fe?.og&&!this.fe?.Eu){let t=new AbortController;this.Du.push(t),mt(()=>this.Ms({experienceId:e,qe:i,code:r,url:h}),t.signal)}else this.zu.enqueue({experienceId:e,qe:i,code:r,url:h});this.du||this.Xu()}}Ug({Fg:t,N:e,Vs:i,ka:s}){try{if(t||e){this.ve.process({ka:s});let i=new xt(this.ve.url.href,s).create(It,{se:!0}),r=new RegExp(t,"i");i=r.test(i)?i.replace(r,e):e;let n=i.indexOf("#"),o=n>=0?i.slice(0,n):i,h=n>=0?i.slice(n):"",a=o.indexOf("?");if(a<0)i=o+h;else{let t=o.slice(0,a),e=o.slice(a+1),s=e.indexOf("?"),r=(s>=0?e.slice(0,s):e).split("&").filter(Boolean).join("&");i=t+(r?`?${r}`:"")+h}i.match(new RegExp("http|https"))||(i=`${this.ve.url.object.protocol}${i}`),this.redirect({url:i,ka:s})}else this.refresh({Vs:i})}catch({stack:t,message:e}){typeof console<"u"&&console.error&&console.error("Convert:",t||e)}}redirect({url:t,ka:e}){if(this.pe.isDisabled)return;let{experienceId:i,qe:s}=this.Vg||{};if(this.pe.Ae[i])return;let r=this.we.get("conv_traffic_allocation")||{},n=Number(r[this.$e.id]?.[i]);this.ve.process({ka:e});let o=new xt(this.ve.url.href,e).create(It,{se:!0}),h=this.cu.Gg({url:new xt(t,e).create(It,{se:!0}),Hg:!0,Wg:this.$e.On(this.Vg)});if(o!==h){if(this.pe.ai=!0,this.pe.$g=!0,!(this.pe?.Dg||window?.convertcom_insideApp||window?.Reed_designer)){this.$e.An({...this.Vg,Rn:h}),setTimeout(()=>{this.me.log({msg:`failed to redirect to: ${t}`,eData:{k2:[i],k3:[s],...isNaN(n)?{}:{n1:n}}},{request:this.ve,from:"redirectFailed"})},5e3);try{window.stop()}catch{}document.head.insertAdjacentHTML("afterbegin",`<meta http-equiv="refresh" content="0;URL='${h}'">`),location.replace(h)}}else this.pe.ai&&(this.pe.ai=!1);o===h&&this.me.log({msg:"failed to redirect destination URL same as current URL",eData:{k2:[i],k3:[s],...isNaN(n)?{}:{n1:n}}},{request:this.ve,from:"redirectFailed"})}refresh({Vs:t}={}){if(this.pe.isDisabled||this.pe?.ui)return;let{experienceId:e,qe:i}=this.Vg||{};if(this.pe.Ae[e])return;let s=this.we.get("conv_traffic_allocation")||{},r=Number(s[this.$e.id]?.[e]);if(!(this.pe?.Dg||window?.convertcom_insideApp||window?.Reed_designer)){let s=new xt(this.ve.url.href).create(It);if(t)return void this.$e.En(this.Vg);this.$e.An({...this.Vg,Rn:s}),this.pe.ai=!0,setTimeout(()=>{this.me.log({msg:"failed to refresh page",eData:{k2:[e],k3:[i],...isNaN(r)?{}:{n1:r}}},{request:this.ve,from:"refreshFailed"})},5e3);try{window.stop()}catch{}location.reload()}}Qg(t){try{let e=new xt(this.ve.url.href).create(It),i=new xt(e),s=i.ie(),r=new xt(t).create(It),n=new xt(r);if(i.href===n.href)return!0;let o=n.ie();if(o.startsWith("http://www.")||o.startsWith("https://www.")?(o.startsWith("http://www.")&&(o=o.replace("http://www.","http://(www.)?")),o.startsWith("https://www.")&&(o=o.replace("https://www.","https://(www.)?"))):o.startsWith("http://")?o=o.replace("http://","http://(www.)?"):o.startsWith("https://")&&(o=o.replace("https://","https://(www.)?")),o.endsWith("/")||(o+="/"),s.match(o+"?$"))return!0}catch{return!1}return!1}Ms({code:t,url:e,Ju:i,experienceId:s,qe:r,qo:n,Jg:o}){try{if(!t||!t?.toString?.())return;if(e&&!this.Qg(e)||this.bu>10&&String(t).includes("convert._$"))return!0;this.Rg(t);let h=!1;this.qu.some(t=>String(t.Ju)===String(i))&&(h=!!document.querySelectorAll(`[${$}="${i}"]`).length);let a,c=t=>`function(){Object.assign(convert.T,{skipInsertedElements:${h},variables:${JSON.stringify(convertPlaceholders)}});return ${t}}`;if("function"==typeof t)a=t({[X("skipInsertedElements",!0)]:h,[X("Tm",!0)]:convertPlaceholders,[X("experienceId",!0)]:s,[X("variationId",!0)]:r});else if(t){let e=t.trim().replace(/;+\s*$/,""),i=/^(?:async\s+)?function\b/.test(e)||/^(?:async\s*)?\(\s*[^)]*\)\s*=>/.test(e)||/^(?:async\s*)?[A-Za-z_$][\w$]*\s*=>/.test(e),s=null;if(i)try{let t=Function(`return (${e})`)();"function"==typeof t&&(s=t)}catch{}if(s)a=s;else{let e=this.Rg(t)?c(t):`function(activate, options){\n              ${t}\n            }`;a=Function(`return ${e}`)()}}if("function"==typeof a&&(a=a(n||tt({experienceId:s,qe:r},!0),tt(o,!0))),void 0===a)return!0;if(a){let{insertedElements:e=[]}=a;for(let s of e)s&&(i&&s.setAttribute($,i),this.qu.push({code:t,Ju:String(i),html:s?.outerHTML||"",node:s}))}return a}catch({stack:n,message:o}){if(this.fe?.bc){let h={data:{type:0,experienceId:s,qe:r,Ju:i,code:String(t),url:e,stack:n,message:o}};ee(h),this.ye.S("signal.detected",h)}typeof console<"u"&&console.error&&console.error("Convert:",n||o)}return!1}Os({As:t,url:e,experienceId:i,qe:s,Ju:r}){try{if(!t||!t?.toString?.()||e&&!this.Qg(e))return;if("function"==typeof t)return t();{let e=i?` class="${M} ${M}-${i}"`:"",s=this.pe?.kh?` nonce="${this.pe.kh}"`:"";t=this.Kg(t);let n="";n=t.includes('<style type="text/css" media="screen"')?t.replace('<style type="text/css" media="screen"',`<style type="text/css" media="screen"${e}${s}`):`<style type="text/css" media="screen" ${$}="${r}" ${e}${s}>${t}</style>`,document.head.insertAdjacentHTML("beforeend",n)}}catch({stack:r,message:n}){if(this.fe?.bc){let o={data:{type:0,experienceId:i,qe:s,sty:String(t),url:e,stack:r,message:n}};ee(o),this.ye.S("signal.detected",o)}typeof console<"u"&&console.error&&console.error("Convert:",r||n)}}Kg(t){return convertPlaceholders&&"object"==typeof convertPlaceholders?t.replaceAll(/{{(\w+)}}/g,(t,e)=>e in convertPlaceholders?convertPlaceholders[e]:t):t}Po({selector:t,event:e,Vn:i,qo:s}){this.Gu.enqueue({selector:t,event:e,Vn:i,qo:s}),setTimeout(()=>{this.Xu()},0)}Uo({Mr:t,qo:e}){let i=[];(()=>{this.mh.abort(),this.mh=new AbortController})(),this._g=ht(()=>{let s=Math.ceil(100*Math.abs(window.scrollY/(document.body.scrollHeight-window.innerHeight)));try{let r=nt(t);for(let t of r){let{Zg:e}=this.ge.Mr[t]?.Ei||{};(s>=e||document.body.scrollHeight<=window.innerHeight&&e<=100)&&!i.includes(t)&&i.push(t)}e({Vn:i})}catch({}){}},200),this.mg()}Yg({selector:t,event:e,locationId:i,qo:s}){this.Hu.enqueue({selector:t,event:this.Xg(e),locationId:i,qo:s}),this.Xu()}Xg(t){switch(t){case"hover":return"mouseover";case"change":return"change";case"in_view":return"in_view";default:return t}}Vo({action:t,href:e}){return t?`form[action="${t.replace(/"/g,'\\"')}"]`:e?`a[href*="${e.replace(/"/g,'\\"')}"]`:void 0}qg(t){let e,i=/_\$\(['|"](.*?)['|"]\)/gm,s=[];for(;null!==(e=i.exec(t));){e.index===i.lastIndex&&i.lastIndex++;let[,t]=e;s.push(t)}return nt(s)}Rg(t){return String(t).includes("convert.T.applyChange")}Oi(){return this.hu}tf(t){this.hu=t}},xe=class t{constructor(t){this.ef=!1,this.if=new WeakMap,this.sf=new WeakSet,this.rf=new WeakMap,this.nf=t=>{if("auxclick"===t.type&&1!==t.button)return;let e=t.composedPath().find(t=>"a"===t.localName&&t.hasAttribute("href"));if(!e)return;if(!this.hf)return void this.restore(e,"href");let i=this.af(e,"href");!i||!this.cf(i)||this.lf(e,"href",i)},this.Du=new AbortController,this.df(t)}df({config:t,state:e,uf:i,cookies:s,request:r,ae:n,h:o,remote:h,he:a}){this.ge=t,this.pe=e,this.Tl=i,this.ve=r,this.ye=n,this._=o,this.me=h,this._e=a,this.gf=this.ve.url.object.host.replace(/^www\./,""),this.kr=s,window.convert[X("cookieUrl",!0)]=t=>this.Gg({url:t})}get hf(){return!(!this.ge.ji?.Ei?.ff||this.pe.isDisabled)}static byteLength(t){return(new TextEncoder).encode(t).length}pf(t){let e=window.location.origin;return t.startsWith(e)?t.replace(e,""):t}vf(t,e={}){return t.map(t=>[t,e[t]||this.kr.get(t)]).filter(([,t])=>Dt.cr(t))}cf(t){if("string"==typeof t){if(this.ge.ji.Fr.reduce((t,{Yt:e})=>t+e.length,0)>1){if(t.startsWith("#"))return!1;let{object:e}=new xt(t),i=e.host.replace(/^www\./,""),s=this.ge.ji.Fr.find(({Yt:t})=>t.includes(this.gf)),r=this.ge.ji.Fr.find(({Yt:t})=>t.includes(i));return!(!r||!s||r.Zt===s.Zt||this.gf===i)}return!1}}mf(t){if("string"!=typeof t||t.startsWith("#"))return!1;let{object:e}=new xt(t),i=e.host.replace(/^www\./,"");if(i===this.gf)return!1;let s=this.ge.ji.Fr.reduce((t,{Yt:e})=>t.concat(e),[]),r=t=>s.some(e=>e===t||ct(t,e));return r(this.gf)&&r(i)}_f(t){return lt(this.ge.ji.Fr,t.replace(/^www\./,"").replace(/:\d+$/,""))}wf(t){let e=new xt(t).object.host,i=this._f(this.ve.url.object.host);return!!i&&i===this._f(e)}lf(t,e,i){let s=t.getAttribute(e),r=this.if.get(t),n=this.Gg({url:i});return"string"==typeof n&&""!==n?(this.if.set(t,{Fg:void 0!==r&&s===r.yf?r.Fg:s,yf:n}),t.setAttribute(e,n),!0):(this.restore(t,e),!1)}restore(t,e){let i=this.if.get(t);i&&(t.getAttribute(e)===i.yf&&t.setAttribute(e,i.Fg),this.if.delete(t))}af(t,e){let i=t.getAttribute(e),s=this.if.get(t);return s&&i===s.yf?s.Fg:i}If(t){for(let e of this.rf.get(t)??[])e.remove();this.rf.delete(t)}bf(t){this.If(t);let e=this.vf(["_conv_v","_conv_s","_conv_r"]).map(([t,e])=>[t,encodeURI(e)]);if(!e.length)return;e.push(["_conv_ts",String(Date.now())]);let i=e.map(([e,i])=>{let s=t.ownerDocument.createElement("input");return s.type="hidden",s.name=e,s.value=i,t.appendChild(s),s});this.rf.set(t,i),setTimeout(()=>this.If(t),0)}xf(t,e){let i=e?.hasAttribute("formmethod")?e.getAttribute("formmethod"):t.method,s="string"==typeof i?i.toLowerCase():"";return"post"===s||"dialog"===s?"POST":"GET"}kf(t,e){let i=e.submitter??null,[s,r]=i?.hasAttribute("formaction")?[i,"formaction"]:[t,"action"];if(!this.hf)return this.restore(t,"action"),i&&this.restore(i,"formaction"),void this.If(t);let n=this.af(s,r),o=!!n&&this.cf(n);if("GET"===this.xf(t,i))return this.restore(s,r),void(o?this.bf(t):this.If(t));o&&this.lf(s,r,n)}process(){if(this.ge.ji?.Ei?.ff&&!this.ef){this.ef=!0;for(let t of["click","auxclick"])document.addEventListener(t,this.nf,!0)}this.Du.signal.aborted&&(this.Du=new AbortController),mt(()=>at(()=>{if(!this.ge.ji?.Ei?.ff)return;let t=Array.prototype.slice.apply(document.querySelectorAll("form"));for(let e of t)this.sf.has(e)||(e.addEventListener("submit",t=>this.kf(e,t)),this.sf.add(e))},200)(),this.Du.signal)}Gg({url:e,Wg:i,Hg:s}){if(this.pe.isDisabled||"string"!=typeof e)return;let r=e.indexOf("#"),n=-1===r?"":e.slice(r+1),o=-1===r?e:e.slice(0,r);s||(o=this.pf(o));let h=this.cf(e),a=!h&&!!i&&this.mf(e);if(h||a){let s=o.indexOf("?"),r=-1===s?null:Dt._r(o.slice(s+1));r&&(o=`${o.slice(0,s)}${r.wr?`?${r.wr}`:""}`),n=Dt._r(n)?.wr??n;let h=["_conv_v","_conv_s","_conv_r","_conv_sptest"],c=a&&this.wf(e)?["_conv_sptest"]:h,l=this.vf(c,{_conv_sptest:i}).map(([t,e])=>`${t}=${encodeURI(e)}`).join("&"),d=l?`${l}&_conv_ts=${Date.now()}`:"";if(d){let e=`${o}${o.includes("?")?"&":"?"}${d}`,i=`${e}#${n?`${n}&${d}`:d}`;return t.byteLength(i)>2e3?(this.me.log({msg:"Decorated URL exceeds 2000 bytes; emitting query only"},{from:"decoratedUrlByteFloor"}),`${e}${n?`#${n}`:""}`):i}}return`${o}${n?`#${n}`:""}`}wh(){this.Du.abort()}},ke=class{constructor({config:t,state:e,Sf:i,h:s}){this.ge=t,this.pe=e,this.$f=i,this._=s,this.Df=new AbortController}static isEnabled(t){return!!P(t)&&(void 0===t.enabled||!0===t.enabled)}Zi({experienceId:t}={}){if(!this.pe?.ui&&!this.Df.signal.aborted){try{let e=this.$f.googletagmanager;e?.Mf(t),e?.process()}catch(t){t instanceof Error||String(t)}mt(()=>{let e;this.$f.Cf.Mf(t);for(let t in this.ge.ni)if(e=this.$f.Cf.Ef({experienceId:t}),e)break;if(e)try{this.$f.Cf.process()}catch(t){t instanceof Error||String(t)}let i=this.$f.Cf,s=this.$f.googletagmanager;for(let e of Object.keys(this.$f)){let r=this.$f[e];if(r&&r!==i&&r!==s)try{r.Mf(t),r.process()}catch(t){t instanceof Error||String(t)}}},this.Df.signal)}}wh(){this.Df.abort()}},Se=class{constructor({config:t,data:e,Er:i,state:s,request:r,remote:n,visitor:o,ni:h,ae:a,h:c}){this.ge=t,this.au=i,this.pe=s,e&&(this.fe=e),r&&(this.ve=r),n&&(this.me=n),o&&(this.$e=o),h&&(this.Of=h),a&&(this.ye=a),this._=c,this.jf=new Set,this.Af=""}Rf({Lf:t,Nf:e}){let i=this.pe?.Tf?.[X(t)];if(i){if(e)return String(i);switch(typeof i){case"string":return window[i];case"object":return i;case"function":return i();default:return}}}Pf(t,e){return t?this.ge.ji?.Ei?.qf?e:st(t,{Kt:40}):""}Mf(t){this.Vf=t}Uf({Lf:t,experienceId:e,qe:i}){return`${t}:${e}:${i}`}Bf({Lf:t,Ff:e,zf:i,Gf:s,force:r}){if(this.pe?.ui)return;let n=typeof window<"u"&&window.location?.href||this.ve?.url?.href||"";n!==this.Af&&(this.jf.clear(),this.Af=n),e&&e();for(let e in this.au.ni){if(this.Vf&&e!==this.Vf||this.$e.Gi[e])continue;let n="kissmetrics"===t;if(n&&!r&&!ke.isEnabled(this.ge.ji?.Ei?.Sf?.[X(t)])||!n&&!r&&!ke.isEnabled(this.ge.ni[e].Sf[X(t)]))continue;let o=this.au.ni[e].N.id;if(this.$e.Hi[e]?.[o])continue;let h=this.Pf(this.ge.ni[e]?.name||"unknown experience name",e),a=this.Pf(this.au.ni[e].N.name||"unknown variation name",o),c=`Convert: ${h} - ${a}`,l=this.Uf({Lf:t,experienceId:e,qe:o});if(this.jf.has(l)){if(s)return}else if(i&&i({experienceId:e,Ss:h.replace("Test #","Test "),qe:o,Ds:a.replace("Var #","ExperienceVariationConfig "),Hf:c}),this.jf.add(l),s)return}}},$e=class extends Se{constructor({config:t,Er:e,ni:i,visitor:s,h:r}){super({config:t,Er:e,ni:i,visitor:s,h:r})}process(){(async()=>{await _t("ClickTaleEvent",{Xt:35}),await _t("ClickTaleField",{Xt:35}),"function"==typeof window?.ClickTaleEvent&&"function"==typeof window?.ClickTaleField&&this.Bf({Lf:"clicktale",zf:({experienceId:t,qe:e,Hf:i})=>{let s=`${t}_${e}`;try{window.ClickTaleEvent(i),window.ClickTaleField("convert_e",s)}catch({}){}},Gf:!0})})()}Wf(){(async()=>{await _t("ClickTaleIsPlayback",{Xt:35}),await _t("ClickTaleContext",{Xt:35}),"function"==typeof window?.ClickTaleIsPlayback&&window?.ClickTaleIsPlayback()&&("object"==typeof window?.ClickTaleContext||"function"==typeof window?.ClickTaleContext?.getRecordingContextAsync)&&window?.ClickTaleContext?.getRecordingContextAsync("1.1",t=>{if(typeof t?.Qf?.convert_e<"u"){let[e,i]=t.Qf.convert_e.split("_");return void this.Of.Pe({experienceId:e,qe:i})}})})()}},De=class extends Se{constructor({config:t,data:e,Er:i,state:s,remote:r,visitor:n,ae:o,h:h}){if(super({config:t,data:e,Er:i,state:s,remote:r,visitor:n,ae:o,h:h}),this.transactions={},this.customEvents={},this.Jf={},this.Kf={},this.Zf=[],this.configure(),this.Yf(),!(typeof performance>"u"))try{this.ju=new PerformanceObserver(t=>{for(let e of t.getEntries())e.name.includes("/collect")&&this.Xf({request:e.name})}),this.ju.observe({type:"resource",buffered:!0})}catch{}}configure(){this.tp=this.Rf({Lf:"google_analytics",Nf:!0})||"dataLayer",window[this.tp]=window[this.tp]||[],this.gtag=function(){window[this.tp].push(arguments)}}intercept({enable:t}){if(!(typeof Proxy>"u"&&typeof Reflect>"u")){if(this.ep=t,this.configure(),window[this.tp]){for(let t of window[this.tp])this.ip(t,"GA");window[this.tp].push=new Proxy(window[this.tp].push,{apply:(t,e,i)=>{try{let t=i?.[0];t&&this.ip(t,"GA")}catch({}){}return Reflect.apply(t,e,i)}}),_t("google_tag_manager").then(t=>{t&&_t(()=>{return t=window.google_tag_manager,new Promise(e=>{let i=0,s=[{sp:t,path:[]}],r=()=>{let t=0;for(;s.length>0&&t<100;){let{sp:r,path:n}=s.shift();if(t++,i++,i>=1e3)return void e("");if(r&&("object"==typeof r||Array.isArray(r))){if(r.messageContext)return void e(n.join("."));if(Array.isArray(r)){let t=n.length>0?n[n.length-1]:"";for(let e=0;e<r.length;e++){let i=[...n];i.length>0?i[i.length-1]=`${t}[${e}]`:i.push(`[${e}]`),s.push({sp:r[e],path:i})}}else for(let t in r){let e=[...n,t];s.push({sp:r[t],path:e})}}}s.length>0?setTimeout(r,0):e("")};r()});var t},{Xt:35}).then(t=>{if(t){let[e,i]=t.replace(/\[\d+\]/g,"").split(".");e&&i&&_t(e,{scope:window.google_tag_manager}).then(()=>{_t(i,{scope:window.google_tag_manager[e]}).then(()=>{for(let{message:t}of window.google_tag_manager[e][i])"object"==typeof t&&"event"===t[0]&&this.ip(t,"GTM");window.google_tag_manager[e][i].push=new Proxy(window.google_tag_manager[e][i].push,{apply:(t,e,i)=>{try{let{message:t}=i[0];"object"==typeof t&&"event"===t[0]&&this.ip(t,"GTM")}catch({}){}return Reflect.apply(t,e,i)}})})})}})})}this.pe.rp=!0}}ip(t,e){if(this.ep)try{let e,s=t=>!t||Object.values(Nt).includes(t)||Object.values(Tt).includes(t)||Object.values(Pt).some(e=>String(t).includes(e)),r=(t,i,s,r,n)=>{(n&&this.np(n)||!n)&&(i&&F(s)&&parseFloat(String(s))>0?this.ge.ji?.Ei?.Sf?.Cf?.op&&(e=t,this.transactions[i]={amount:s,productsCount:r}):"purchase"===t||(this.customEvents[t]=t))},n=(t=[])=>t.reduce((t,e)=>t+("hp"in e?Number(e.hp):1),0);if(vt(i=t)&&"[object Arguments]"===Object.prototype.toString.call(i)){let[e,i,o]=t;if("consent"===e&&"update"===i)tt(o);else if("event"===e){let{transaction_id:t,value:e,items:h=[],send_to:a=""}=tt(o)||{},c=z(e);if(s(i))return;r(i,t,c,n(h),a)}}else if(P(t)){let{event:e=null,ecommerce:i=null,ap:o}=tt(t)||{},{transaction_id:h,value:a,items:c=[],send_to:l=""}=i||{},d=z(a||o);if(s(e))return;r(e,h,d,n(c),l)}P(this.transactions)&&e&&this.ye.S("goal.revenue_intercepted",{transactions:it(this.transactions),event:e}),P(this.customEvents)&&this.ye.S("goal.custom_event_intercepted",{customEvents:it(this.customEvents)})}catch({}){}var i}Yf(){this.cp=[];for(let t in this.ge.ni){let e=this.Ef({experienceId:t});e&&(this.cp.includes(e)||this.cp.push(e))}}np(t=""){let[e=""]=String(t).toUpperCase().match(/G-/)||[];return Array.isArray(t)?!!e&&t.some(t=>this.cp.includes(t)):!!e&&this.cp.includes(String(t))}Xf({request:t}){if(!t||this.ge.ji.Ei.Sf.Cf?.lp||this.dp)return;let e=new xt(t).query,i=String(e[X("tid")]).toUpperCase(),s=String(e[X("en")]).toLowerCase();this.np(i)&&!this.Kf[i]&&"page_view"===s&&(this.dp=!0,this.Kf[i]=!0,this.ep&&this.up(i))}up(t){if(!this.Zf.length)return;let e=nt(this.Zf).filter(({gp:t})=>!t);if(e.length)for(let{experienceId:i,qe:s,fp:r}of e)(r===t||!t)&&this.pp({experienceId:i,qe:s,fp:r})}pp({experienceId:t,qe:e,fp:i}){let s=this.Zf.find(s=>s.fp===i&&s.experienceId===t&&s.qe===e);if(s?.gp)return;if(this.vp()&&this.mp(t))return void(s&&(s.gp=!0));if(this.gtag("event","experience_impression",i?{send_to:i,exp_variant_string:`CONV-${t}-${e}`}:{exp_variant_string:`CONV-${t}-${e}`}),s&&(s.gp=!0),this.vp()&&this._p(t),this.fe?.fi?.projectId!==this.ge.ji.id)return;let r=window[this.tp]||[],n=tt(r.find(t=>"config"===t[0]&&t[1]===i)?.[2])?.wp||tt(r.find(t=>"Ip"in tt(t)))?.yp?.wp||tt(r.find(t=>"wp"in tt(t)))?.wp,o=tt(r.find(t=>"config"===t[0]&&t[1]===i)?.[2])?.bp;this.me.log({eData:{k1:"ga",k2:[t],k3:[e],k4:[i],k5:this.$e.cookies.get("_ga"),k6:n,k7:o}},{cookies:this.$e.cookies,request:this.ve,from:"trackIntegration",visitor:this.$e})}vp(){return!!this.ge.ji?.Ei?.Sf?.Cf?.[X("track_first_exposure_only")]}xp(){let t=this.$e?.cookies?.getData("_conv_v","gai");return t?String(t).split(".").filter(Boolean):[]}mp(t){return this.xp().includes(String(t))}_p(t){let e=this.xp();e.includes(String(t))||(e.push(String(t)),this.$e?.cookies?.setData("_conv_v",e.join("."),"gai"),this.$e?.cookies?.save())}Ef({experienceId:t}={}){let e,i,s=t=>{let s=this.ge.ni[t]?.Sf?.[X("google_analytics")];e=s?.enabled,e&&(i=s?.fp)};if(t)s(t);else for(let t in this.ge.ni)if(s(t),i)break;return i?String(i).toUpperCase():null}process(){for(let t in this.ge.ni){if(this.Vf&&t!==this.Vf)continue;let e=this.Ef({experienceId:t});if(!e||!this.au.ni[t])continue;let{N:{id:i}}=this.au.ni[t];try{this.ge.ji.Ei.Sf.Cf?.lp||this.Kf[String(e).toUpperCase()]&&this.ep?(this.up(e),this.pp({experienceId:t,qe:i,fp:e})):this.Zf.some(s=>s.fp===e&&s.experienceId===t&&s.qe===i)||this.Zf.push({fp:e,experienceId:t,qe:i,gp:!1})}catch({}){}}}stop(){this.ju?.disconnect?.()}},Me=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window._kmq=window._kmq||[]}process(){this.Bf({Lf:"kissmetrics",zf:({experienceId:t,Ds:e})=>{window._kmq.push(["set",{[`CONVERT-${t}`]:e}])},Gf:!0})}},Ce=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{await _t("mixpanel",{Xt:35}),await _t("track",{Xt:35,scope:window?.mixpanel}),"function"==typeof window?.mixpanel?.track&&this.Bf({Lf:"mixpanel",zf:({Ss:t,Ds:e})=>{try{window.mixpanel.track("View_Convert_Experience",{[`CONVERT - ${t}`]:e})}catch({}){}}})})()}},Ee=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){this.Bf({Lf:"crazyegg",zf:({Hf:t})=>{window.CE_SNAPSHOT_NAME=t},Gf:!0})}},Oe=class extends Se{constructor({config:t,Er:e,request:i,visitor:s,h:r}){super({config:t,Er:e,request:i,visitor:s,h:r})}process(){this.Bf({Lf:"luckyorange",zf:({experienceId:t})=>{try{let e=`${this.ve.url.ie()}${J({...this.ve.url.query,convert_action:"convert_vpreview",convert_e:t,convert_v:this.au.ni[t].N.id},"get",{runtime:"browser"})}`;window.__wtw_lucky_override_save_url=e}catch({}){}},Gf:!0})}},je=class extends Se{constructor({config:t,Er:e,state:i,visitor:s,h:r}){super({config:t,Er:e,state:i,visitor:s,h:r})}process(){let t=this.Rf({Lf:"googletagmanager"}),e=window;!t&&!e.dataLayer&&(e.dataLayer=[]);let i=t||e.dataLayer;this.Bf({force:!0,Lf:"googletagmanager",zf:({experienceId:t,Ds:e})=>{i.push({event:`convert-trigger-experience-${t}`,experienceId:t,experiment_id:t,Ds:e,variation_name:e})}})}},Ae=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window.hj=window.hj||function(){(window.hj.q=window.hj.q||[]).push(arguments)}}process(){(async()=>{if(await _t("hj",{Xt:35}),await _t("eventStream",{Xt:35,scope:window?.hj}),window?.hj?.eventStream){let t=[];this.Bf({Lf:"hotjar",zf:({experienceId:e,qe:i,Hf:s})=>{let r=s.replace(e,`****${e.slice(4)}`).replace(i,`****${i.slice(4)}`);t.push(r)}});try{for(let e of t)window.hj("event",e)}catch({}){}}})()}},Re=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{await _t("clarity",{Xt:35}),"function"==typeof window?.clarity&&this.Bf({Lf:"microsoft_clarity",zf:({experienceId:t,Ss:e,qe:i,Ds:s})=>{let r=`Convert ${t} ${e}`.slice(0,255),n=`${i} ${s}`.slice(0,255);try{window.clarity("set",r,n)}catch({}){}}})})()}},Le=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window._hmt=window._hmt||[]}process(){let t=!1;this.Bf({Lf:"baidu",zf:({experienceId:e,Ss:i,Ds:s})=>{let r=this.ge.ni[e].Sf[X("baidu")]?.kp;window._hmt.push(["_setCustomVar",r,i,s,1]),t=!0}})}},Ne=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window?.clicky_custom&&(window.clicky_custom.visitor={},window.clicky_custom.visitor_keys_cookie=[])}process(){this.Bf({Lf:"clicky",zf:({Ss:t,Ds:e})=>{window?.clicky_custom&&(window.clicky_custom.visitor[`test${t}`]=t,window.clicky_custom.visitor[`variation${e}`]=e,window.clicky_custom.visitor_keys_cookie.push(`test${t}`),window.clicky_custom.visitor_keys_cookie.push(`variation${e}`))}})}},Te=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window._czc=window._czc||[]}process(){let t=!1;this.Bf({Lf:"cnzz",zf:({experienceId:e,Ss:i,Ds:s})=>{let r=this.ge.ni[e].Sf[X("cnzz")]?.kp;window._czc.push(["_setCustomVar",r,i,s,1]),t=!0}})}},Pe=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window?.emosGlobalProperties||(window.emosGlobalProperties={}),window?.emosGlobalProperties?.abtest||(window.emosGlobalProperties.abtest=[])}process(){this.Bf({Lf:"econda",zf:({Ss:t,Ds:e})=>{window.emosGlobalProperties.abtest.push([t,e,1])}}),window.emosGlobalProperties.abtest.length&&"function"==typeof window?.emosPropertiesEvent&&window.emosPropertiesEvent({})}},qe=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{await _t("_oEa"),"function"==typeof window?._oEa?.uparam&&this.Bf({Lf:"eulerian",zf:({experienceId:t,Ds:e})=>{window._oEa.uparam({[t]:e})}})})()}},Ve=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{if(await _t("_gs"),"function"==typeof window?._gs){let t={};this.Bf({Lf:"gosquared",zf:({experienceId:e,Ds:i})=>{t[`Test${e}`]=i}}),P(t)&&window._gs("set","visitor",t)}})()}},Ue=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{if(await _t("heap"),"function"==typeof window?.heap?.track){let t={};this.Bf({Lf:"heapanalytics",zf:({experienceId:e,Ds:i})=>{t[`Test${e}`]=i}}),P(t)&&window.heap.track("Convert Event",t)}})()}},Be=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{await _t("_mfq"),"function"==typeof window?._mfq?.push&&this.Bf({Lf:"mouseflow",zf:({experienceId:t,Ds:e})=>{window._mfq.push(["setVariable",`Test${t}`,e])}})})()}},Fe=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window._paq=window._paq||[]}process(){let t=!1;this.Bf({Lf:"piwik",zf:({experienceId:e,Ss:i,Ds:s})=>{let r=this.ge.ni[e].Sf[X("piwik")]?.kp;window._paq.push(["setCustomVariable",r,i,s,"visit"]),t=!0}}),t&&window._paq.push(["trackPageView"])}},ze=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{if(await _t("analytics"),"function"==typeof window?.analytics?.track){let t={};this.Bf({Lf:"segmentio",zf:({experienceId:e,Ds:i})=>{t[`Test${e}`]=i}}),P(t)&&window.analytics.track("Convert Event",t)}})()}},Ge=class extends Se{constructor({config:t,Er:e,state:i,visitor:s,h:r}){super({config:t,Er:e,state:i,visitor:s,h:r})}process(){(async()=>{let t=this.Rf({Lf:"sitecatalyst"})||await _t("s",{Xt:35});if("function"==typeof t?.tl){let e=!1;this.Bf({Lf:"sitecatalyst",zf:({experienceId:i,Ss:s,Ds:r})=>{let n=this.ge.ni[i].Sf[X("sitecatalyst")]?.Sp;t[`eVar${n}`]=`Convert - ${s} - ${r}`,e=!0}}),e&&t?.tl()}})()}},He=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{if(await _t("woopra"),"function"==typeof window?.woopra?.track){let t={};this.Bf({Lf:"woopra",zf:({experienceId:e,Ds:i})=>{t[`Test${e}`]=i}}),P(t)&&window.woopra.track("Convert Event",t)}})()}},We=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window._wt1Q=window._wt1Q||[]}process(){this.Bf({Lf:"ysance",zf:({experienceId:t,Ss:e,Ds:i})=>{let s=this.ge.ni[t].Sf[X("ysance")]?.kp;window._wt1Q.push(["setCustomData",s,`${e}-${i}`])}})}},Qe=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window.yaParams=window.yaParams||{},window.ym=window.ym||function(){(window.ym.a=window.ym.a||[]).push(arguments)}}process(){let t="",e=[];this.Bf({Lf:"yandex",zf:({experienceId:i,Ss:s,qe:r,Ds:n})=>{t+=`${t?", ":""}[${i}] ${s} - [${r}] ${n}`,e.push(`CONV-${i}-${r}`)}}),window.yaParams.convert_experiences=t,(async()=>{if(await _t("Ya",{Xt:35}),window?.Ya){let t=this.$p();if(t)for(let i of e)window.ym(t,"params",{exp_variant_string:i})}})()}$p(){for(let t in window)if(t.startsWith("yaCounter"))return t.replace("yaCounter","")}},Je=class{constructor(t,{le:e,sl:i,h:s}){this.be=e,this.rl=i,this._=s,this.fe=N(t,"data")}Dp(t){let e=this.be.getData(t)||{},{segments:i}=this.be.Ld(e?.segments);return i}da(t,e,i=!0){let{segments:s}=this.be.Ld(e);s&&i&&this.be.Pi(t,{segments:s})}Mp(t,e,i,s=!0){let r,n=this.be.getData(t)||{},{segments:{customSegments:o=[]}={}}=n,h=[],a=!1;for(let t of e){if(i&&!a&&(a=this.rl.La(i,t?.rules,`ConfigSegment #${t?.id}`),Object.values(k).includes(a)))return a;if(!i||a){let e=t?.id?.toString();o.includes(e)||h.push(e)}}return h.length&&(r={...n.segments||{},customSegments:[...o,...h]},this.da(t,r,s)),r}Cp(t,e,i,s=!0){let r=this.be.Gd(e,"segments");return this.Mp(t,r,i,s)}Tn(t,e,i){let s=this.be.Wd(e,"segments");return this.Mp(t,s,i)}},Ke={level:2,Ep:C,Op(t){if(Object.values(b).includes(t))this.level=t;else switch(t){case"debug":this.level=1;break;case"info":this.level=2;break;case"warn":this.level=3;break;case"error":this.level=4;break;default:this.level=0}switch(this.level){case 1:this.Ep=["debug","info","warn","error","log"];break;case 2:this.Ep=["info","warn","error","log"];break;case 3:this.Ep=["warn","error"];break;case 4:this.Ep=["error"];break;default:this.Ep=["trace","debug","info","warn","error","log"]}},label:"Convert",jp(t){t&&(this.label=t)},Ap:{Rp:{Lp:"#da275a",background:"rgba(218,39,90,0.2)"},Np:{Lp:"#788797"}},Tp({Lp:t,background:e}={}){t&&(this.Ap.Rp.Lp=t),e&&(this.Ap.Rp.background=e)},Pp(){return[`color: ${this.Ap.Rp.Lp}`,`background: ${this.Ap.Rp.background}`,`border: 1px solid ${this.Ap.Rp.Lp}`,"border-radius: 4px","padding: 2px 4px","margin-right: 4px"].join(";")},qp(){return[`color: ${this.Ap.Np.Lp}`,`border: 1px solid ${this.Ap.Np.Lp}`,"border-radius: 4px","padding: 2px 4px","margin-right: 4px"].join(";")},Vp(){return[`color: ${this.Ap.Np.Lp}`].join(";")}},Ze=performance.now();typeof window<"u"&&!window.convert?.console&&(()=>{if(typeof window>"u")return;let t=[],e=!0;window.convert.console={};for(let i of C)String(console[i])===`function ${i}() { [native code] }`?window.convert.console[i]=console[i]:(e=!1,window.convert.console[i]=(...e)=>t.push({method:i,D:e}));e||mt(()=>{let e=document.createElement("iframe");if(e.setAttribute($,""),e.style.display="none",document.body.appendChild(e),window.convert.console=e.contentWindow.console,t.length)for(let{method:e,D:i}of t)window.convert.console[e](...i);t=null})})();for(let t of Object.getOwnPropertyNames(typeof window<"u"?window.convert.console:console))Ke[t]=(e,...i)=>{if(Ke.Ep.includes(t)){let s=e?.toString?.()||"",r=s.endsWith("()"),n=Number((performance.now()-Ze)/1e3).toFixed(3).toString().padStart(2,"0"),o=[];for(let t of[...i])o.push("object"==typeof t?Y(t):t);typeof window<"u"&&window?.isEmulator?(typeof window<"u"?window.convert.console:console)[t](`${Ke.label} [${n} sec]`,`${s}${P(o)?":":""}`,...o):Ke.level<=1?(typeof window<"u"?window.convert.console:console)[t](`%c${Ke.label}%c[${n} sec] ${r?`%c${s}`:s}`,Ke.Pp(),Ke.Vp(),...r?[Ke.qp()]:[],...o):(typeof window<"u"?window.convert.console:console)[t](`%c${Ke.label}%c[${n} sec]${r||!s?"":` ${s}`}`,Ke.Pp(),Ke.Vp(),...o)}};var Ye=class t{constructor({config:e,data:i}){if(this.Up="1.7.0",this.Bp=null,this.Fp=!0,this.zp=!0,!e)return void console.error("Missing Convert Configuration!");if(!i)return void console.error("Missing Convert Data!");this.we=new Bt,this.ve=new Kt,this.ve.process(),this.fe=i?tt(it(i)):{},this.fe?.logLevel&&Ke.Op(this.fe.logLevel);let{convert_log_level:s}=this.ve.url.query;s&&Ke.Op(s),this.Gp=Ke.level,this._=new zt(Ke,this.Gp),this.co=new Vt,this._e={},this.Sl=this.fe?.Is,this.Hp=!this.fe?.Hr,this.ge={},this.Wp={};let r=this.Qp(e);if(this.Jp(r),this.au=Lt.kn(),this.Kp=Lt.kn(),this.Zp={},this.Yp=new AbortController,this.Xp=new AbortController,!this.initialize())return;this.pe.isDisabled||this.ke.Zu(),this.fe?.og||this.fe?.Eu?this.ke.start():this.ke.Ru(),document.addEventListener("visibilitychange",()=>{"hidden"===document.visibilityState&&!this.pe?.ui&&!this.pe?.$g&&!this.pe?.ai&&this.ge.ql.Pl&&this.Ah.zh("beforeunload")}),this.tv("activeLocations",new Promise(t=>this.ev=t)),this.tv("historicalData",this.iv.bind(this)),this.tv("data",this.ge?.data),this.tv("currentData",()=>this.au),this.tv("isRedirect",()=>this.pe.$g),this.tv("version",()=>this.Up),this._e.sv=({ze:t})=>this.sv({ze:t}),this._e.rv=()=>{this.pe.isDisabled||this.ke&&(this.ke.lu=!1)},this._e.run=ht(({config:t,nv:e}={})=>this.run({config:t,nv:e,ov:!0}),500),this._e.Vs=this.Vs.bind(this),this._e.hv=this.hv.bind(this),this._e.setParameters=this.setParameters.bind(this),this._e.av=this.av.bind(this),this._e.cv=(t={})=>this.cv({...t,ei:!0}),this._e.lv=this.lv.bind(this),this._e.dv=this.dv.bind(this),this._e.destroy=this.destroy.bind(this),this._e.disable=this.disable.bind(this),window.convert[X("runPreview",!0)]=()=>{},window.convert[X("ready",!0)]=this.ready.bind(this),window.convert[X("onAditionalDataReturn",!0)]=window.convert[X("onAdditionalData",!0)]=this.uv.bind(this),window.convert[X("getCspNonce",!0)]=()=>this.gv(),window.convert[X("getAllVisitorData",!0)]=()=>Y(this.fv()),window.convert[X("getCurrentVisitorData",!0)]=()=>Y(this.vv()),window.convert[X("getUserData",!0)]=()=>Y(this.mv()),window.convert[X("getUrlParameter",!0)]=t=>this._v(t);let{"convert-token":n,"multi-domain":o}=this.ve.url.query;if(n)throw"true"===o&&(this.$e.cookies.setData("_conv_t",n),this.$e.cookies.save()),this.wv(),A;if(!t.yv()){let t=this.$e.cookies.getData("_conv_t");if(t){let e=new URL(location.href);throw e.searchParams.set("convert-token",t),e.searchParams.set("navigation","crossdomain"),location.replace(e.toString()),A}}if(window._conv_q&&Array.isArray(window._conv_q)){let t=["sendRevenue","pushRevenue","triggerConversion","recheckGoals","consentGiven","recheck_goals"];for(let e of window._conv_q)this.Iv(e,{bv:t})}window[X("_conv_q",!0)]={push:(...t)=>{if(vt(t))for(let e of t)this.Iv(e)}}}initialize(){let{_conv_disable_signals:t}=this.ve.url.query;this.fe.bc=!(ot(t)||!1===this.fe?.bc||window.self!==window.top),this.zp=this.fe.bc;let{convert_render:e}=this.ve.url.query;e&&(this.fe.og=!0,this.fe.Eu=!1),this.fe?.og&&!this.fe?.Eu&&(this.fe.og=!(!this.fe?.og&&"IE"===this.ve.zr.browser&&!window?._conv_notag),this.fe.og||(this.fe.Eu=!0)),this.xv(),this.kv=new Promise(t=>this.pe.eg=t),this.ye=new m(this.ge,{h:this._}),this.rl=new Yt(this.ge,{h:this._}),this.Ie=new ne({config:this.Wp,data:this.fe,request:this.ve,sl:this.rl,ae:this.ye,h:this._}),this.nd=new he(this.ge,{h:this._}),this.Ah=new ue(this.ge,{ae:this.ye,h:this._}),this.be=new fe(this.ge,{Yl:this.nd,sl:this.rl,ae:this.ye,jh:this.Ah,h:this._},{Xl:!1}),this.xe=new pe(this.ge,{le:this.be,h:this._}),this.Br=new Je(this.ge,{le:this.be,sl:this.rl,h:this._}),this.Sv=new Ft({config:this.Wp,data:this.fe,state:this.pe,h:this._}),this.me=new Gt({config:this.Wp,state:this.pe,jh:this.Ah,h:this._}),this.$e=new Lt({config:this.Wp,data:this.fe,state:this.pe,oe:this.we,Or:this.Kp,Er:this.au,request:this.ve,jr:this.ge.ql.Pl||this.pe?.ui,ae:this.ye,Ar:this.Br,le:this.be,h:this._,remote:this.me,he:this._e}),this.$e.process(),this.$v||(this.$v=this.$e.cookies.getData("_conv_prevent_tracking"),this.$v&&(this.ge.ql.Pl=!1)),this.Dv=new At({cookies:this.$e.cookies}),this.be.dd(this.Dv);let i={config:this.Wp,state:this.pe,uf:this.ge.ql.Pl,cookies:this.$e.cookies,request:this.ve,ae:this.ye,h:this._,remote:this.me,he:this._e};if(this.cu?this.cu.df(i):this.cu=new xe(i),this.ke||(this.ke=new be({config:this.Wp,data:this.fe,state:this.pe,oe:this.we,request:this.ve,visitor:this.$e,Er:this.au,ru:this.cu,remote:this.me,he:this._e,ae:this.ye,h:this._})),this.check({Mv:!1}))return this.ye.on("get_additional_data",this.Cv.bind(this)),this.ye.on("save_referrer",this.Ev.bind(this)),this.ye.on("process_locations",this.Ov.bind(this)),this.ye.on("process_experiences_complete",this.jv.bind(this)),this.ye.on("enable_preview_mode",this.lv.bind(this)),this.ye.on("process_experience_disabled",this.Av.bind(this)),this.ye.on("process_experience_enabled",this.Rv.bind(this)),this.ye.on("process_variation_disabled",this.Lv.bind(this)),this.ye.on("process_variation_enabled",this.Nv.bind(this)),this.ye.on("process_goals_complete",this.Tv.bind(this)),this.ye.on("goal.revenue_intercepted",this.Pv.bind(this)),this.ye.on("goal.custom_event_intercepted",this.qv.bind(this)),this.ye.on("url.changed",this.Vv.bind(this)),this.ye.on("api.queue.released",this.Uv.bind(this)),this.Se=new Ht({config:this.Wp,data:this.fe,state:this.pe,request:this.ve,remote:this.me,he:this._e,ae:this.ye,Ar:this.Br,h:this._,ce:this.Ie,visitor:this.$e}),this.me.Ph(this.Se),this.Of=new kt({config:this.Wp,data:this.fe,state:this.pe,oe:this.we,request:this.ve,remote:this.me,he:this._e,ae:this.ye,h:this._,ce:this.Ie,le:this.be,de:this.xe,ue:this.ke,segments:this.Se,visitor:this.$e}),this.Bv=new Ut({config:this.Wp,data:this.fe,state:this.pe,request:this.ve,remote:this.me,he:this._e,ae:this.ye,h:this._,ce:this.Ie,ue:this.ke,segments:this.Se,visitor:this.$e}),this.$f={Cf:new De({config:this.Wp,data:this.fe,Er:this.au,state:this.pe,remote:this.me,visitor:this.$e,ae:this.ye,h:this._}),kissmetrics:new Me({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),mixpanel:new Ce({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Fv:new Ee({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),luckyorange:new Oe({config:this.Wp,Er:this.au,request:this.ve,visitor:this.$e,h:this._}),zv:new $e({config:this.Wp,Er:this.au,ni:this.Of,visitor:this.$e,h:this._}),googletagmanager:new je({config:this.Wp,Er:this.au,state:this.pe,visitor:this.$e,h:this._}),Gv:new Ae({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),microsoft_clarity:new Re({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Hv:new Le({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Wv:new Ne({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Qv:new Te({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Jv:new Pe({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Kv:new qe({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Zv:new Ve({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Yv:new Ue({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Xv:new Be({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),tm:new Fe({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),im:new ze({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),sm:new Ge({config:this.Wp,Er:this.au,state:this.pe,visitor:this.$e,h:this._}),woopra:new He({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),rm:new We({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),yandex:new Qe({config:this.Wp,Er:this.au,visitor:this.$e,h:this._})},this.nm=new ke({config:this.Wp,state:this.pe,Sf:this.$f,h:this._}),!0}Qp(t){let e=[],i=tt(t);for(let t=0,s=i.ni.length;t<s;t++){let s=i.ni[t];if(s?.Is&&!this.Sl&&delete s.Is,!s.Ki.length&&s?.bd){let r=`site-area-${s.id}`,n={id:r,name:`Site Area ${s.id}`,key:r,Zi:{type:"upon_run"},rules:s?.bd};e.push(n),i.Ki.push(n),i.ni[t].Ki=[r],delete i.ni[t].bd}}return i}Jp(t){let{domain:e,version:i="v0"}=this.om(t)||{},s=e?`https://${e}${"v0"===i?"":"/metrics"}/v1`:"https://[project_id].metrics.convertexperiments.com/v1";et(this.ge,{Is:this.Sl,data:it(t),xl:{endpoint:{track:s}},ql:{Pl:!("Pl"in this.fe)||this.fe.Pl,source:"v1"},events:{$l:this.fe?.Il||1,Dl:this.fe?.bl||1},k:t=>tt(t,!0)}),et(this.Wp,this.hm(this.ge.data))}hm(t){let e=it(t);function i(t){if("split_url"===t.type)return t.Si.find(({$i:t})=>{let{data:e={}}=t.find(({type:t})=>"defaultRedirect"===t)||{};return e.original_pattern===e.variation_pattern})}return t.xd&&(e.xd=rt(t.xd,"id")),t.Ki&&(e.Ki=rt(t.Ki,"id")),t.segments&&(e.segments=rt(t.segments,"id")),t.Mr&&(e.Mr=rt(t.Mr,"id")),t.features&&(e.features=rt(t.features,"id")),t.ni&&(e.ni=rt(t.ni.map(t=>({...t,Ts:i(t),Si:rt(t.Si.map(({$i:t,...e})=>({$i:t.sort((t,e)=>t.id-e.id),...e})),"id"),Sf:rt(t.Sf,"provider"),Bg:t[X("multipage_pages")]?rt(t[X("multipage_pages")],"id"):{}})),"id")),e}om(t){let e="string"==typeof t.ji?.am?t.ji?.am:t.ji?.am?.domain,i=t.ji?.am?.version;return{domain:e,version:i}}xv(){let{convert_action:t,reed_action:e}=this.ve.url.query,{convert_disable:i}=this.ve.url.query,{_conv_eignore:s}=this.ve.url.query,{_conv_disable_spa_optimizations:r}=this.ve.url.query;if(!this.$v){let{_conv_prevent_tracking:t}=this.ve.url.query;this.$v=t,this.$v&&(this.ge.ql.Pl=!1)}this.fe.bg=!ot(r)&&this.fe?.bg,this.pe||(this.pe={});let n=this.pe?.jn||"convert_vpreview"===t||"reed_apreview"===e,o=this.pe?.ui||this.fe?.lm||n;o&&(this.ge.ql.Pl=!1),et(this.pe,{Sg:this.ve.url.href,eg:this.pe?.eg,isDisabled:this.fe?.disabled||!!i,ui:o,jn:n,Xi:this.pe?.Xi,dm:n||this.pe?.dm,es:n||this.pe?.es,$g:!1,Dg:this.fe?.um||!!s,qh:this.ge.ql.Pl,runHash:Math.random(),kh:this.gv(),ai:!1,jo:{},ts:this.pe?.ts||this.gm()||{},rs:this.pe?.rs||this.fm(),ss:this.pe?.ss||{},rp:this.pe?.rp,pm:this.pe?.pm,Bh:this.pe?.Bh||this.vm(),Ae:this.pe?.Ae||{},Tf:this.pe?.Tf||{},Wu:{},xi:{},bs:this.pe?.bs||{},Nh:this.pe?.Nh||this.om(this.ge.data)})}static yv(){try{return JSON.parse(sessionStorage.getItem("convert_config")||"false")}catch{return}}wv(){try{let t=document.createElement("script");t.id="convert-ts-qa-overlay-loader",t.setAttribute("tokens",JSON.stringify([Number(this.Wp.ji.id)])),t.src="https://app.convert.com/static/_editor_frame_files/qaOverlayLoader.bundle.js",document.head.append(t)}catch({message:t,stack:e}){console.trace("Convert:",e||t)}}gv(){if(!this.pe.isDisabled)try{let t=document.querySelector("[nonce]");if(t)return t.nonce||t.getAttribute("nonce")}catch({}){}}gm(){let{convert_v:t,reed_a:e,convert_e:i}=this.ve.url.query,{convert_v:s,reed_a:r,convert_e:n}=this.ve.url.hash,o=i||n,h=t||e||s||r;if(o&&h)return{[String(o)]:String(h)}}fm(){let t=(this.ve.url.query?._conv_eforce||this.ve.url.query?.conveforce)?.split?.(",")||[],e={};for(let i of t){let[t,s]=i?.split?.(".")||[];t&&s&&(e[t]=s)}return e}vm(){return window._conv_plugin_id||window.REED_plugin_id}Cv(t){let{ze:e,Ge:i=!0}=tt(t);if(this._m&&this.uv({...this._m,ze:e,Ge:i}),!this.wm){this.wm=!0;try{let{domain:t,version:e="v0"}=this.pe?.Nh||{};pt({url:`${t&&"v0"!==e?`https://${t}`:"https://cdn-3.convertexperiments.com"}/getjs/extra/data.js?vid=${this.$e.id}${this.Hp?"&iw=1":""}`,attributes:{nonce:this.pe?.kh}})}catch({}){}}}uv(t){if(this.pe.isDisabled)return;let e=tt(t),i=e?.ze,s=!1!==e?.Ge;this._m={Gr:tt(e?.Gr||{},!0),Hr:tt(e?.Hr||{},!0)},this.Hp&&(this.Hp=!e?.Hr),this.wm=!1;for(let t in this._m.Gr)this.$e.Gr[t]=this._m.Gr[t];for(let t in this._m.Hr)this.$e.Hr[t]=this._m.Hr[t];this.Se.la({ze:i}),this.Of.Li({ze:i,Ge:s}),this.Bv.Li({ze:i,Ge:s}),this.$e.cookies.save()}Ev(){try{this.we.set("conv_split_referrer",{timestamp:Date.now()+1e4,data:document.referrer})}catch({}){}}Im({bm:t,locationId:e,experienceId:i,Ge:s=!0,ei:r}){if(t?.Zi?.js){let n={locationId:e,isActive:!!this.Zp[e]};this.ke.Ms({code:t.Zi.js,qo:()=>{this.xm({bm:t,locationId:e,experienceId:i,Jg:n,Ge:s,ei:r}),this.Bv.process({Ge:s})},Jg:n})}else this.xm({bm:t,locationId:e,experienceId:i,Ge:s,ei:r})}Ov(t={}){let{locationId:e,experienceId:i,Ge:s=!0,Us:r=!1}=tt(t),n=[];if(e)n=[this.Wp.Ki[e]];else if(i)n=this.ge.data.Ki.filter(t=>this.Wp.ni[i]?.Ki?.includes?.(t.id)).filter(t=>!t?.Zi||"callback"===t?.Zi?.type||"upon_run"===t?.Zi?.type);else{let t=this.ge.data.Ki.filter(t=>"dom_element"===t?.Zi?.type);for(let{id:e,Zi:i}of t){let t=i?.events||[];for(let s of t)this.ke.Yg({locationId:e,selector:i.selector,event:s,qo:()=>this.cv({locationId:e,ei:!0})})}n=this.ge.data.Ki.filter(t=>!t?.Zi||"callback"===t?.Zi?.type||"upon_run"===t?.Zi?.type)}if(n.length){for(let t=0,e=n.length;t<e;t++){let e=n[t].id,s=this.Wp.Ki[e];!s&&!this.pe?.ui||(this.pe?.jn?(Object.keys(this.pe.ts).some(t=>this.Wp.ni[t]?.Ki?.includes?.(e))||r)&&this.Im({bm:s,locationId:e,experienceId:i}):this.Im({bm:s,locationId:e,experienceId:i}))}i?r?this.Bv.process({Ge:s}):this.$e.cookies.enabled&&s&&this.nm.Zi({experienceId:i}):e&&!this.Zp[e]||(this.km(),this.ye.S("process_experiences_complete",{ze:this.$e.id,Ge:s}))}else!i&&!e&&(this.km(),this.ye.S("process_experiences_complete",{ze:this.$e.id,Ge:s}))}km(){this.ev(Object.values(this.Zp).map(t=>({id:t?.id,name:t?.name})))}jv(t={}){let{oi:e,Ge:i=!0}=tt(t);e||this.ye.S("snippet.experiences_evaluated",{ze:this.$e.id}),this.$e.cookies.save(),this.pe?.jo||(this.pe.jo={}),this.pe.jo.ni=!0,this.Bv.process({Ge:i})}Av(t){let{ni:e,vn:i=!0}=tt(t);for(let t of e){let e=this.ge.data.ni.find(({id:e})=>String(e)===String(t));if(e)for(let{id:i}of e.Si)this.Lv({experienceId:t,qe:i,vn:!1})}i&&(this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize())}Rv(t){let{ni:e,vn:i=!0}=tt(t);for(let t of e){let e=this.ge.data.ni.find(({id:e})=>String(e)===String(t));if(e)for(let{id:i}of e.Si)this.Nv({experienceId:t,qe:i,vn:!1})}i&&(this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize())}Lv(t){let{experienceId:e,qe:i,vn:s=!0}=tt(t);if(!this.Wp.ni[e])return;let r=this.ge.data.ni.findIndex(({id:t})=>String(t)===String(e));if(-1===r)return;this.pe?.ts?.[e]===i&&delete this.pe.ts[e];let n=this.ge.data.ni[r].Si.findIndex(({id:t})=>String(t)===String(i));-1!==n&&(this.ge.data.ni[r].Si[n].status="stopped",s&&(this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize()))}Nv(t){let{experienceId:e,qe:i,vn:s=!0}=tt(t);if(!this.Wp.ni[e])return;let r=this.ge.data.ni.findIndex(({id:t})=>String(t)===String(e));if(-1===r)return;this.Of.Ue({experienceId:e,qe:i});let n=this.ge.data.ni[r].Si.findIndex(({id:t})=>String(t)===String(i));-1!==n&&(this.ge.data.ni[r].Si[n].status="running",s&&(this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize()))}Tv(t={}){let{oi:e,Ge:i=!0}=tt(t);e||this.ye.S("snippet.goals_evaluated",{ze:this.$e.id}),this.Bv.eh(),this.Xu(),this.$e.cookies.enabled&&i&&this.nm.Zi(),this.intercept({enable:this.$e.cookies.enabled&&i})}Pv(t){let{transactions:e,event:i}=tt(t);if(!this.pe.isDisabled&&P(e)){let t=[],s=this.Bv.Bo(i);s&&t.push(s);let r=this.Bv.Fo("ga");for(let e of r)t.includes(e)||t.push(e);if(t.length)for(let i in e){let{amount:s,productsCount:r,version:n}=e[i];Array.isArray(this.$f.Cf.transactions[i].Mr)||(this.$f.Cf.transactions[i].Mr=[]);for(let e of t)this.$f.Cf.transactions[i].Mr.includes(String(e))||this.Bv.xo({Vn:e,transactionId:i,amount:s,productsCount:r,ko:`ga_v${n}`})&&this.$f.Cf.transactions[i].Mr.push(String(e))}}}qv(t){let{customEvents:e}=tt(t);if(!this.pe.isDisabled)for(let t in e)this.Bv.Go(t)&&delete this.$f.Cf.customEvents[t]}Sm(){let t={};for(let e in this.au.ni){let i=this.Wp.ni[e]?.Ki||[];i.length&&i.every(t=>{let e=this.Wp.Ki[t]?.Zi?.type;return"callback"===e||"dom_element"===e})&&(t[e]=!0)}return t}Vv(t){let{to:e}=tt(t);this.pe.Sg=e,this.pe.isDisabled||(this.$m=!1,this.run())}Uv(t,e){e&&this.ye.S("tracking.blocked",{reason:"network_error",details:e?.message||"Unknown network error"})}Dm({doNotTrack:t,globalPrivacyControl:e}){return t&&1===Number(navigator?.doNotTrack)||1===Number(navigator?.msDoNotTrack)||1===Number(window?.doNotTrack)?this.Wp.ji?.Ei?.Mm:e&&navigator?.globalPrivacyControl?this.Wp.ji?.Ei?.Cm:void 0}check({Mv:t}={Mv:!0}){if(this.pe.isDisabled&&t)return;let e=this.Dm({doNotTrack:!0})||this.Dm({globalPrivacyControl:!0});if(e&&("Worldwide"===e||"EEA ONLY"===e&&(O[this.fe?.Gr?.[X("country")]]||j[this.fe?.Gr?.[X("country")]])||"EU ONLY"===e&&O[this.fe?.Gr?.[X("country")]]))return;let{reedge_codecheck:i,reedge_domain_id:s,_conv_codecheck:r,_conv_domain_id:n}=this.ve.url.query;if(i||r)return void(window.parent[`codefound_${s||n}`]=!0);let{convert_canceloptout:o,noconfirm:h}=this.ve.url.query;o&&(this.$e.cookies.delete("convert_optout"),"1"!==String(h)&&t&&alert(`Congratulations, you are not anymore opt-out for any tracking initiated by Convert.com scripts on ${this.ve.url.object.host} domain.`));let{convert_optout:a,noconfirm:c}=this.ve.url.query;if(a)return this.$e.cookies.set("convert_optout",1,15768e4),void("1"!==String(c)&&t&&alert(`You've been opted out for any tracking initiated by Convert.com scripts on ${this.ve.url.object.host} domain.\nIf you want to cancel the opt-out, just clear your browser's cookies or follow the instructions at http://www.convert.com/opt-out`));let l=this.$e.cookies.get("convert_optout");if("1"!==String(l))return!(!this.$e.domain||window.convertcom_insideApp)||void 0;this.$e.cookies.set("convert_optout",1,15768e4)}Em(){this.ev?.([]),this.ke.Ru()}async run({config:t,nv:e,ov:i}={}){if(P(t)){let e=this.Qp(t);if(e?.xh!==this.Wp.xh||e?.ji?.id!==this.Wp.ji.id)return this.pe.isDisabled=!0,this.Em(),void this.me.log({error:{accountId:t?.xh,projectId:t?.ji?.id}},{from:"hijackedConfig"});this.Jp(e),this.tv("data",this.ge.data)}if(!this.check())return this.pe.isDisabled=!0,void this.Em();if(this.fe?.bc&&!this.Fp&&this.Om(),this.ke.reset({Pu:this.Fp}),i&&this.jm)return void(this.jm=!1);if(this.Fp=!1,this.ve.process(),!this.pe?.ui||e){let t=e?{}:this.Sm();et(this.au,Lt.kn()),et(this.Kp,Lt.kn()),this.$e.Vr=t,this.$e.qr={}}if(e?(this.$e.cookies.deleteData("_conv_s"),this.$e.cookies.deleteData("_conv_v"),this.$e.cookies.save(),this.$e.process()):this.$e.process(this.Dv.Sr()),!this.$e?.id)return void this.Em();if(this.xv(),this.pe?.ui&&this.pe?.jn&&!this.Am){let t=this.gm();if(!t)return;{let[[e,i]]=Object.entries(t);if(!F(e)||!F(i))return;if(!this.Wp.ni?.[e]){let{domain:t,version:i="v0"}=this.pe?.Nh||{},s="https://cdn-4.convertexperiments.com/api/v1/config-js";t&&"v0"!==i&&(s=s.replace("cdn-4.convertexperiments.com",t));let r=`${s}/${this.Wp.xh}/${this.Wp.ji.id}?exp=${e}&_conv_low_cache=true`;try{let t=await fetch(r).then(t=>t.text()),i=tt(Function(`${t} return convertConfig;`)()),s=i?.ni?.find(t=>String(t.id)===String(e));if(s){this.ge.data.ni.push(s);for(let t of i?.Ki||[])this.ge.data.Ki.some(e=>String(e.id)===String(t.id))||this.ge.data.Ki.push(t);for(let t of i?.xd||[])this.ge.data.xd.some(e=>String(e.id)===String(t.id))||this.ge.data.xd.push(t);for(let t of i?.Mr||[])this.ge.data.Mr.some(e=>String(e.id)===String(t.id))||this.ge.data.Mr.push(t);this.Jp(this.Qp(this.ge.data))}}catch{}}this.Am=!0}}(this.ke.Ku()||e)&&this.ke.restart(),this.fe?.ze&&(this.$e.id=this.fe.ze,this.$e.Rr=!0,this.$e.Lr=!0);let{_conv_vid:s}=this.ve.url.query;s&&(this.$e.id=s,this.$e.Rr=!0,this.$e.Nr=!0),!this.$e.cookies.test()&&!this.$e.Rr&&(this.ye.S("tracking.blocked",{reason:"cookies_blocked"}),this.Vs({Rm:!1},{Lm:!0})),e||(this.$e.cookies.hr("_conv_v","pv"),this.$e.cookies.hr("_conv_s","pv"),this.$e.gn()),this.Nm(),P(this.fe?.Tm)&&this.Pm(this.fe.Tm),this.Wp.ji.qm&&this.Vm(),this.$e.Cs&&(this.$e.Cs=!1,this.$e.Tr=!0),this.$e.Nr&&this.Um(),this.$e.cookies.save(),this.$e.cookies.verify()||this.$e.cookies.setEnabled(!1),this.setSignals(),this.pe.pm?this.ev?.([]):(this.Se.ta(),this.Br.da(this.$e.id,this.Se.Vh()),this.Se.process(),this.Bm(),this.Zp={},this.Ov(),this.$e.cookies.save(),this.Wp.ji?.Ei?.ff&&this.cu.process(),(()=>{this.Xp.abort(),this.Xp=new AbortController})(),mt(()=>{try{this.$f.zv.Wf()}catch({}){}setTimeout(()=>{let t=this.ge.data.Mr.find(t=>"decrease-bouncerate"===t?.key);t&&this.Bv.Zi({Vn:t.id})},1e4)},this.Xp.signal))}Vm(){this.jm=!0,this.ke.Ms({code:this.Wp.ji.qm})}Fm(){let t=this.Wp.ji.Ei?.Ci||[];return!(this.pe?.Dg||this.fe?.ze||P(this.fe?.Tm)||!t.length)}Nm(){if(!this.Fm())return;let t=this.ge.data.ni.filter(({id:t})=>this.Of.Di({experienceId:t})&&(this.$e.Nr||this.$e.Tr||!this.Of.Ii({experienceId:t}))).map(({id:t})=>t);t.length&&this.Of.Ai(t)}Um(){this.Fm()&&this.zm()}zm(){this.Gm&&this.Gm.abort(),this.Gm=new AbortController;let{domain:t,version:e="v0"}=this.pe?.Nh||{},i="https://cdn-4.convertexperiments.com/api/v1/visitor-data";t&&"v0"!==e&&(i=i.replace("cdn-4.convertexperiments.com",t)),fetch(`${i}/${this.Wp.xh}/${this.Wp.ji.id}/${this.$e.id}`,{signal:this.Gm.signal}).then(t=>t.json()).then((t={})=>this.Pm(t)).catch(({})=>{})}Pm(t){this.$e.bi=P(t?.data||{});let e={...t?.default||{},...t?.data||{}};et(convertPlaceholders,e);let i=Object.entries(e).map(([t,e])=>({key:t,value:String(e)}));if(!i.length)return;this.ke.tf(i),this.Of.Ri();let{Hm:s=[]}=this.Wp.ji.Ei;s.length&&!this.$m&&(this.Vm(),this.$m=!0)}Bm({Wm:t}={}){let e=this.Of.ci();if(P(e)){let i=Object.keys(e).map(t=>this.Wp.ni[t]).filter(t=>!!t);this.Of.process({ni:i}),t||this.Qm()}}Qm(){try{let t=this.we.get("conv_split_referrer");t?.timestamp>Date.now()&&t?.data&&(window?.gtag?window.gtag("set","page_referrer",t.data):this.$f.Cf.gtag("set","page_referrer",t.data))}catch({}){}}lv(t={}){if(this.pe.ui)return;this.pe.ui=!0;let{ws:e,Jm:i,Km:s=!0}=tt(t);if(this.pe.dm=i,this.pe.es=s,this.we.pn(sessionStorage),this.fe.Pl=!!e,this.we.set("conv_qa_setting",{ws:e,Jm:i,Km:s}),s){this.Zm=this.Zm||it(this.ge.data);for(let t of this.ge.data.ni)t.xd=[];this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize()}}dv(){this.pe.ui&&(this.pe.ui=!1,this.pe.dm=this.pe?.jn,this.pe.es=this.pe?.jn,this.we.delete("disabled_experiences"),this.we.delete("enabled_experiences"),this.we.delete("disabled_variations"),this.we.delete("enabled_variations"),this.we.pn(localStorage),this.fe.Pl=!this.$v,this.Zm&&(this.ge.data=it(this.Zm),this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize(),this.Zm=null))}Ym(){return parseFloat(String(this.Up||"").split("_")[0].replace("v",""))}iv({Xm:t}={}){let e={ni:{}};for(let t in this.$e.ni){if(yt(this.$e.ni[t].v))continue;let i=String(this.$e.ni[t].v),s=this.Wp.ni[t]?.Si?.[i]?.name;e.ni[t]={variation_name:s,Ds:s,ks:i,qe:i,Mr:this.$e.ni[t].g||{}}}return t?e:Y(e)}Iv(t,{bv:e}={bv:[]}){let i;if(P(t),Array.isArray(t)){let[e,...s]=t;e&&(this.co.enqueue({what:e,params:s}),i=e)}else if(t){let e="what"in t?t.what:null;e&&(this.co.enqueue(t),i=e)}e.includes(i)||this.Xu({bv:e})}Xu({bv:t}={bv:[]}){if(!this.pe?.ai)for(let e of this.co.clone){let{what:i,params:s,logLevel:r=2}=e;try{if(t.includes(String(i)))continue;if(this.co.remove(e),"function"==typeof i)i();else if("string"==typeof i)if("addListener"===i){if(!P(s))continue;let{event:t,handler:e}=s||{};if("string"!=typeof t||"function"!=typeof e)continue;this.ye.on(t,e)}else"function"!=typeof this.t_(i)||(Array.isArray(s)?this.t_(i).apply(this,tt(s)):this.t_(i)(tt(s)))}catch({message:t,stack:e}){if(this.pe?.ai)continue;if(this.fe?.bc){let r={data:{type:0,what:String(i),params:s,stack:e,message:t}};ee(r),this.ye.S("signal.detected",r)}this.me.log({error:{message:t,stack:e,what:String(i),params:s}},{from:"queueError"})}}}tv(t,e){let i=()=>this.Wp?.ji?.Ei?.qf;Object.defineProperty(window.convert,X(t,!0),{get:()=>Y(tt(st("function"==typeof e?e():e,{Jt:i()}),!0)),configurable:!0,enumerable:!0})}t_(t){return this._e[X(t)]}intercept({enable:t}){if(!this.pe?.ui&&this.$f.Cf.Ef())try{this.pe.rp?(this.$f.Cf.ep=t,t&&this.$f.Cf.up()):this.$f.Cf.intercept({enable:t})}catch({}){}}async setSignals(){if(!this.fe?.bc)return;let t="convert-signals";if(!document.getElementById(t))try{let e=(()=>{let t=document.currentScript.src,e=document.createElement("a");return e.href=t,e.host})(),i=((t={})=>{let{query:e={},hash:i={}}=t||{};return!(!e?.visa_h&&!i?.visa_h||!e?.visa_d&&!i?.visa_d)})(this.ve.url),{domain:s,version:r="v0"}=this.pe?.Nh||{},n="https://cdn-4.convertexperiments.com/api/v1/project-optional-settings";s&&"v0"!==r&&(n=n.replace("cdn-4.convertexperiments.com",s));let{e_:{enabled:o,i_:h,s_:a}={}}=await fetch(`${n}/${this.Wp.xh}/${this.Wp.ji.id}`).then(t=>t.json()).then(tt);if(!o)return;if(!(i&&a||this.nd.ul({1:h},this.$e.id)?.qe))return;await this.Om();let c=/^\d+\.\d+\.\d+$/.test(String(this.Up))?`/v-${this.Up}`:"";await pt({url:`//${e}/static/v1${c}/signals.observer.min.js`,attributes:{id:t}})}catch({}){}}async Om(){return this.Bp||(this.Bp=(async()=>{let t=await ie({key:1,store:"config"}),e={sn:this.$e.sn,ze:this.$e.id,accountId:this.Wp.xh,projectId:this.Wp.ji.id,Nh:this.pe.Nh?.domain,r_:this.pe.Nh?.version,n_:this.Wp.ji.Ei.Sf?.e_?.s_,browser:this.ve.zr.browser,Ki:Object.keys(this.Zp),url:this.ve.url.href,o_:(i=this.Wp.ni,Object.keys(i||{}).filter(t=>!(t=>{let e=t?.e_;return!e||"object"!=typeof e||!1!==e.h_})(i[t])))};var i;t?await se({key:1,data:e,store:"config"}):await ee({key:1,data:e,store:"config"}),this.Bp=null})()),this.Bp}Vs(t={},{Lm:e}={}){if(this.pe.isDisabled)return;let i=!("Rm"in t)||"boolean"!=typeof t.Rm||t.Rm;this.pe.pm=!i,this.fe.bc=!(!i||!this.zp),this.ge.ql.Pl=!1,this.pe.qh=!1,this.$e.cookies.setEnabled(!1),this.we.setEnabled(!1),this.Ah.Wl(),this.pe.pm&&this.ke.Ru(),e||this.ye.S("tracking.blocked",{reason:"cookies_consent"})}hv(){if(!this.pe.isDisabled){this.Bm({Wm:!0}),this.ge.ql.Pl=!this.$v,this.pe.qh=!this.$v,this.$e.cookies.setEnabled(!0),this.$e.cookies.save(),this.we.setEnabled(!0),this.we.set(),this.Ah.ws();for(let t of this.me.Lh)this.me.log(t,{cookies:this.$e.cookies,request:this.ve,from:"trackRequest",visitor:this.$e});this.me.Lh=[],this.pe.pm?(this.pe.pm=!1,this.fe.bc=this.zp,this.run()):(this.nm.Zi(),this.intercept({enable:!0}))}}setParameters(t){P(t)&&(et(this.fe,{...this.fe,...t}),"Cu"in t&&(this.ke.Mu=t.Cu),"a_"in t&&(this.ke.kg=t.a_),"c_"in t&&(this.ke.gg=t.c_),"Is"in t&&(this.Sl=this.ge.Is=t.Is),"logLevel"in t&&(Ke.Op(t.logLevel),this.Gp=Ke.level,this._=new zt(Ke,this.Gp)),this.ge.ql.Pl=!("Pl"in this.fe)||this.fe.Pl)}av({Lf:t,l_:e}){this.pe.Tf[X(t)]=X(e)}cv(t){let{locationId:e,Ge:i=!0,ei:s}=tt(t),r=this.ge.data.Ki.find(({id:t})=>String(t)===String(e));r&&this.Im({bm:r,locationId:e,Ge:i,ei:s})}xm({bm:t,locationId:e,experienceId:i,Jg:s,Ge:r=!0,ei:n}){if(!e)return;if(this.Zp[e])P(s)&&(s.isActive=!0);else if(!this.pe?.dm){let[r]=this.be.yd(this.$e.id.toString(),[t],{gd:this.Ie.getData({segments:this.Se,visitor:this.$e,experienceId:i,locationId:e}),Id:"id",Nd:!0});if(!r||Object.values(k).includes(r))return;this.Zp[e]=r,this.fe?.bc&&this.Om(),P(s)&&(s.isActive=!0)}let o=this.d_([this.Wp.Ki[e]]).filter(({id:t})=>String(t)===String(i)||!this.pe.Wu[t]);if(o.length){for(let{id:t}of o)this.pe.Wu[t]=!0,n&&this.$e.cookies.enabled&&r&&this.nm.Zi({experienceId:t});this.Of.process({ni:o,Ge:r})}}d_(t){return this.ge.data.ni.filter(({Ki:i})=>e.call(this,t,i));function e(t,e){let i=new Set(t.map(t=>t.id));for(let t of e)if(i.has(t))return!0;return!1}}isDisabled(){return this.pe.isDisabled}disable(){this.pe.isDisabled=!0,this.destroy()}destroy(){document.querySelector("head .convertcomcss")?.remove(),this.ke?.destroy?.(),this.$f?.Cf?.stop?.(),this.nm?.wh?.(),this.cu?.wh?.(),this.Sv?.wh?.(),this.ye?.C?.("get_additional_data"),this.ye?.C?.("save_referrer"),this.ye?.C?.("process_experiences_complete"),this.ye?.C?.("process_goals_complete"),this.ye?.C?.("convert.com_need_more_data"),this.ye?.C?.("convert.com_no_data_found"),this.ye?.C?.("goal.revenue_intercepted"),this.ye?.C?.("goal.custom_event_intercepted"),this.ye?.C?.("url.changed"),this.ye?.C?.("api.queue.released"),this.kv=null}async ready(){return await this.kv,new Promise(t=>t())}sv({ze:t}){this.pe.isDisabled||t&&(this.$e.Nr||(this.$e.id=t,this.$e.Rr=!0,this.$e.Cs=!0,this.Um(),this.$e.cookies.save()))}mv(){if(!this.pe.isDisabled)return tt({Gr:this.$e.Gr,system:this.ve.zr,u_:{un:this.$e.un}},!0)}g_({experienceId:t}){if(!this.$e.qr[t])return[];let e=[];for(let i in this.$e.qr[t])e.push({Vn:i,f_:this.$e.qr[t][i],timestamp:this.au.Dr[t]?.[i]});return e.sort((t,e)=>t.timestamp-e.timestamp)}fv(){if(this.pe.isDisabled)return;let t=[],e=this.iv({Xm:!0});for(let i in e.ni)t.push({experienceId:i,qe:e.ni[i].qe,Yi:!1,Mr:Object.keys(e.ni[i].Mr).map(t=>({Vn:t,f_:!1}))});let i=this.vv({Xm:!0});return i.qi=T(i.qi,t),tt({qi:t,segments:this.Se.Vh(),ze:this.$e.id},!0)}vv({Xm:t}={}){if(this.pe.isDisabled)return;let e=[];for(let t in this.au.ni)e.push({experienceId:t,qe:this.au.ni[t].N.id,Yi:this.au.ni[t].Yi,Mr:this.g_({experienceId:t})});let i={qi:e,segments:this.Se.Vh(),ze:this.$e.id};return t?i:tt(i,!0)}_v(t){if(!this.pe.isDisabled)return this.ve.url.query[t]}};(async()=>{if(typeof convertError<"u")console.error("Convert Error:",convertError);else try{let t=Ye.yv(),e=t||convertConfig,i=new Ye({config:e,data:convertData});(async()=>{await i.run()})(),t&&i.wv()}catch({message:t,stack:e}){String(t).toLowerCase().includes("aborting execution")?console.warn("Convert:",t):console.error("Convert:",e||t),document.querySelector(`style#${D}`)?.remove?.();try{(new Gt).log({error:{message:t,stack:e}},{from:"generalError"})}catch({message:t,stack:e}){console.trace("Convert:",e||t)}document.querySelector(`style#${D}`)?.remove?.();try{(new Gt).log({error:{message:t,stack:e}},{from:"generalError"})}catch({message:t,stack:e}){console.trace("Convert:",e||t)}}})()})();
})();
