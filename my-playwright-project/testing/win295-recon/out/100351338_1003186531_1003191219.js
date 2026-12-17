function(convertContext){ 
// win 295 experiment trigger
(function () {
  try {
    var debug = 1;
    var variation_name = "creT295Activation";
    var EXPERIMENT_ID = "100351337"; // WIN295 experiment ID change it later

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

    function waitForHelpers(trigger, delayInterval = 50, delayTimeout = 10000) {
      var interval = setInterval(function () {
        if (window.CRE295_helpers) {
          clearInterval(interval);
          trigger();
        }
      }, delayInterval);
      setTimeout(function () {
        clearInterval(interval);
      }, delayTimeout);
    }

    // The flag is set before anything async, so two checks can never both activate
    function activate(cohort) {
      if (window.experiment295AlreadyActivated) return;
      window.experiment295AlreadyActivated = true;
      window.test_295_Experiment = 1;

      window.CRE295_helpers.setActiveCohort(cohort);
      if (cohort === 2) window.CRE295_helpers.markActivated(); // once per session applies to cohort 2 only

      window._conv_q = window._conv_q || [];
      window._conv_q.push(["executeExperiment", EXPERIMENT_ID]);

      if (debug) console.log("Test " + variation_name + " Activated, cohort " + cohort);
    }

    // Cohort 1: on load (3s wait) and on back/forward restore
    async function checkCohort1() {
      if (window.experiment295AlreadyActivated) return;
      if (await window.CRE295_helpers.qualifiesCohort1()) activate(1);
    }

    // Cohort 2: cursor leaves through the top edge, desktop only
    var checkingExit = false;
    async function checkCohort2() {
      console.log("Activation checkCohort2 Started WIN295");
      if (window.experiment295AlreadyActivated || checkingExit) return;
      console.log("Activation checkCohort2 Qualifying WIN295");
      checkingExit = true;
      try {
        if (await window.CRE295_helpers.qualifiesCohort2()) activate(2);
      } finally {
        checkingExit = false;
      }
    }

    function watchExitIntent() {
      console.log("Activation watchExitIntent Started WIN295");

      if (window.cre295ExitIntentAttached) return;
      window.cre295ExitIntentAttached = true;

      // Safari can report the exit point a few px inside the page, so a strict clientY <= 0 never matches.
      // Instead: cursor left the window, was near the top and moving up. Same 50ms cancel-on-mouseover as WIN179.
      var TOP_ZONE_PX = 50;
      var EXIT_DELAY_MS = 50;
      var lastY = null;
      var prevY = null;
      var exitTimer = null;

      document.addEventListener(
        "mousemove",
        function (e) {
          prevY = lastY;
          lastY = e.clientY;
        },
        { passive: true },
      );

      document.addEventListener("mouseout", function (e) {
        if (e.relatedTarget || e.toElement) return; // still inside the page
        var y = lastY === null ? e.clientY : Math.min(lastY, e.clientY);
        var movingUp = prevY === null || lastY === null || lastY <= prevY;
        if (y > TOP_ZONE_PX || !movingUp) return; // not leaving through the top
        if (exitTimer) clearTimeout(exitTimer);
        exitTimer = setTimeout(checkCohort2, EXIT_DELAY_MS);
        console.log("Activation watchExitIntent checkCohort2 Started WIN295");
      });

      document.addEventListener("mouseover", function () {
        if (exitTimer) clearTimeout(exitTimer); // cursor came back or entered an iframe, not a real exit
      });
    }

    function init() {
      console.log("Activation Code Started WIN295");

      waitForHelpers(function () {
        setTimeout(checkCohort1, 3000);
        if (window.CRE295_helpers.isDesktop()) watchExitIntent();
      });

      if (!window.testcreT295_event) {
        window.testcreT295_event = true;
        window.addEventListener("pageshow", function (event) {
          if (event.persisted) {
            waitForElement(".pop-cart__close", function () {
              document.querySelector(".pop-cart__close").click();
            });
            waitForHelpers(function () {
              setTimeout(checkCohort1, 3000);
            });
          }
        });
      }
    }

    waitForElement("body", init, 25, 10000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}