function(convertContext){ 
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
}