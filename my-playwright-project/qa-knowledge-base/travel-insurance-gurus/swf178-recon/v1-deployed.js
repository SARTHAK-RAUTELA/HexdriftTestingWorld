var variation_name = "cre-t-178";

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

    /* Variation functions */

    function isDefaultSortActive() {
      var sortValue = document.querySelector('button[data-slot="select-trigger"] > span[data-slot="select-value"]');
      if (!sortValue) return false;

      var sortText = sortValue.textContent.trim().toLowerCase();
      if (sortText.includes("low to high") || sortText.includes("lowest price")) return true;

      return false;
    }

    /* adds the class on every check, then moves the Faye item to the top if needed */
    function moveFayeToFirst(listContainer) {
      if (!isDefaultSortActive()) return;

      var fayeItem = listContainer.querySelector('[data-unique="outbound-partner-clicks-Faye-Listing-Only"]');
      if (!fayeItem) return;

      fayeItem.classList.add("cre-t-178-faye-first");

      if (listContainer.firstElementChild === fayeItem) return;
      listContainer.insertBefore(fayeItem, listContainer.firstElementChild);
    }

    /* runs for every new list container, child changes and shuffles re-run the check */
    function watchListContainer(listContainer) {
      if (listContainer.classList.contains("cre-t-178-list-watched")) return;
      listContainer.classList.add("cre-t-178-list-watched");

      moveFayeToFirst(listContainer);

      var listObserver = new MutationObserver(
        debounce(function () {
          moveFayeToFirst(listContainer);
        }, 100)
      );
      listObserver.observe(listContainer, { childList: true });
    }

    /* Variation Init */
    function init() {
      if (window.cre_178_observers_started) return;
      window.cre_178_observers_started = true;

      observeSelector('div:has(>[data-unique*="Listing-Only"])', watchListContainer);
    }

    /* Initialise variation */
    waitForElement("body", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
