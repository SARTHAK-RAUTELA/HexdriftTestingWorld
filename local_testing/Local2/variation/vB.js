(function () {
  try {
    var debug = 0;
    var variation_name = "cre-t-170";

    // TODO: replace with the Convert goal ID for "SWF170 - Clicks on Check Prices Button in Hero"
    var heroCtaGoalId = "SWF170_GOAL_ID";

    // Set by the hero form, read once on /quote to skip the "Where to?" step
    var skipKey = "cre-t-170-skip-destination";

    // Same lists the live funnel uses (popular first, then all countries)
    var popularCountries = ["Italy", "France", "Spain", "Greece", "Germany", "Canada", "Japan", "Mexico", "United Kingdom", "Portugal"];
    var allCountries = ["Afghanistan", "Aland Islands", "Albania", "Algeria", "American Samoa", "Andorra", "Angola", "Anguilla", "Antarctica", "Antigua and Barbuda", "Argentina", "Armenia", "Aruba", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bermuda", "Bhutan", "Bolivia", "Bonaire", "Bosnia and Herzegovina", "Botswana", "Bouvet Island", "Brazil", "British Indian Ocean Territory", "British Virgin Islands", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Cayman Islands", "Central African Republic", "Chad", "Chile", "China", "Christmas Island", "Cocos Islands", "Colombia", "Comoros", "Congo (Congo-Brazzaville)", "Cook Islands", "Costa Rica", "Cote d'Ivoire", "Croatia", "Cuba", "Curaçao", "Cyprus", "Czechia", "Democratic Republic of the Congo", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Falkland Islands", "Faroe Islands", "Fiji", "Finland", "France", "French Guiana", "French Polynesia", "French Southern Territories", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Gibraltar", "Greece", "Greenland", "Grenada", "Guadeloupe", "Guam", "Guatemala", "Guernsey", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Heard Island and McDonald Islands", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Isle of Man", "Israel", "Italy", "Jamaica", "Japan", "Jersey", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Macau", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Martinique", "Mauritania", "Mauritius", "Mayotte", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Montserrat", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "New Caledonia", "New Zealand", "Nicaragua", "Niger", "Nigeria", "Niue", "Norfolk Island", "North Korea", "North Macedonia", "Northern Mariana Islands", "Norway", "Oman", "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Pitcairn", "Poland", "Portugal", "Puerto Rico", "Qatar", "Reunion", "Romania", "Russia", "Rwanda", "Saint Barthelemy", "Saint Helena, Ascension and Tristan da Cunha", "Saint Kitts and Nevis", "Saint Lucia", "Saint Martin", "Saint Pierre and Miquelon", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Scotland", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Sint Maarten", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Georgia and the South Sandwich Islands", "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Svalbard and Jan Mayen", "Sweden", "Switzerland", "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tokelau", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Turks and Caicos Islands", "Tuvalu", "U.S. Virgin Islands", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "United States Minor Outlying Islands", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Wallis and Futuna", "Western Sahara", "Yemen", "Zambia", "Zimbabwe"];
    var unavailableCountries = ["Afghanistan", "Myanmar", "Burkina Faso", "Chad", "Congo (Congo-Brazzaville)", "Equatorial Guinea", "Eritrea", "Haiti", "Iran", "Laos", "Libya", "Mali", "Niger", "Sierra Leone", "Somalia", "South Sudan", "Sudan", "Syria", "Yemen", "Angola", "Antigua and Barbuda", "Benin", "Burundi", "Cote d'Ivoire", "Cuba", "Dominica", "Gabon", "Gambia", "Malawi", "Mauritania", "Nigeria", "Senegal", "Tanzania", "Togo", "Tonga", "Venezuela", "Zambia", "Zimbabwe"];

    var chevronIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

    /** Utility: Wait for element **/
    function waitForElement(selector, trigger, delayInterval = 50, delayTimeout = 15000) {
      const interval = setInterval(() => {
        if (document.querySelector(selector)) {
          clearInterval(interval);
          clearTimeout(timeout);
          trigger(document.querySelector(selector));
        }
      }, delayInterval);
      const timeout = setTimeout(() => clearInterval(interval), delayTimeout);
    }

    /** Utility: Live event binding (pass capture = true to run before the site's handlers) **/
    function live(selector, event, callback, context = document, capture = false) {
      function addEvent(el, type, handler) {
        el.addEventListener(type, handler, capture);
      }

      if (!Element.prototype.matches) {
        Element.prototype.matches =
          Element.prototype.webkitMatchesSelector ||
          Element.prototype.msMatchesSelector ||
          function (s) {
            const matches = (this.document || this.ownerDocument).querySelectorAll(s);
            let i = matches.length;
            while (--i >= 0 && matches.item(i) !== this) {}
            return i > -1;
          };
      }

      addEvent(context, event, function (e) {
        let el = e.target;
        while (el && el !== context && !el.matches(selector)) el = el.parentElement;
        if (el && el !== context && el.matches(selector)) callback.call(el, e);
      });
    }

    /** Utility: Debounce **/
    function debounce(func, timeout = 300) {
      let timer;
      return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          func.apply(this, args);
        }, timeout);
      };
    }

    /** Utility: Observe Selector (returns a function that disconnects the observer) **/
    function observeSelector(selector, callback, options = {}) {
      const document = options.document || window.document;
      const processed = new Map();
      let obs;
      let isDone = false;

      const done = () => {
        if (obs) obs.disconnect();
        isDone = true;
      };

      const processElement = (el) => {
        if (!processed.has(el)) {
          processed.set(el, true);
          callback(el);
          if (options.once) {
            done();
            return true;
          }
        }
        return false;
      };

      const lookForSelector = () => {
        const elParent = document.documentElement;
        if (elParent.matches(selector) || elParent.querySelector(selector)) {
          elParent.querySelectorAll(selector).forEach((el) => processElement(el));
        }
      };

      const debouncedLookForSelector = debounce(lookForSelector, 100);

      // Initial check for the selector on page load
      lookForSelector();

      if (!isDone) {
        obs = new MutationObserver(() => {
          debouncedLookForSelector();
        });
        obs.observe(document, { attributes: false, childList: true, subtree: true });
      }

      return done;
    }

    function waitFor(condition, trigger, delayInterval = 50, delayTimeout = 15000) {
      var interval = setInterval(function () {
        if (condition()) {
          clearInterval(interval);
          trigger();
        }
      }, delayInterval);
      setTimeout(function () {
        clearInterval(interval);
      }, delayTimeout);
    }

    // Next.js routes client-side, so re-run when the path changes
    function historyChangeListener(callback) {
      var lastPath = location.pathname;
      var notify = function () {
        if (location.pathname === lastPath) return;
        lastPath = location.pathname;
        callback();
      };
      ["pushState", "replaceState"].forEach(function (method) {
        var original = history[method];
        history[method] = function () {
          var result = original.apply(this, arguments);
          notify();
          return result;
        };
      });
      window.addEventListener("popstate", notify);
    }

    function trackHeroCta() {
      window._conv_q = window._conv_q || [];
      _conv_q.push(["triggerConversion", heroCtaGoalId]);
    }

    function countryOptions() {
      function option(country) {
        var unavailable = unavailableCountries.indexOf(country) > -1;
        return `<option value="${country}"${unavailable ? " disabled" : ""}>${country}${unavailable ? " — Coverage currently not available" : ""}</option>`;
      }
      return `<option value="" disabled selected>Select destination e.g. Italy, France…</option>
        <optgroup label="Popular destinations">${popularCountries.map(option).join("")}</optgroup>
        <optgroup label="All countries">${allCountries.filter((c) => popularCountries.indexOf(c) === -1).map(option).join("")}</optgroup>`;
    }

    function destinationHTML() {
      return `<div class="cre-t-170-dest">
  <label class="cre-t-170-dest__label" for="cre-t-170-dest-select">Choose your main travel destination to see prices</label>
  <form class="cre-t-170-dest__form" novalidate>
    <div class="cre-t-170-dest__field">
      <select id="cre-t-170-dest-select" name="destination" required aria-describedby="cre-t-170-dest-error">${countryOptions()}</select>
      <span class="cre-t-170-dest__chevron">${chevronIcon}</span>
    </div>
    <button type="submit" class="cre-t-170-dest__btn">Check Prices<img src="/arrow.svg" alt="" width="14" height="14"></button>
  </form>
  <p class="cre-t-170-dest__error" id="cre-t-170-dest-error" role="alert">Please select your main destination</p>
  <p class="cre-t-170-dest__note">No email or payment details needed to see prices.</p>
</div>`;
    }

    // Hero = the first page section that holds the funnel CTA (header CTAs are outside <section>)
    function getHero() {
      var heroForm = document.querySelector('main section form[action="/go/quote"]');
      return heroForm ? heroForm.closest("section") : null;
    }

    function addDestinationField() {
      var hero = getHero();
      var heading = hero && hero.querySelector("h1");
      if (!heading) {
        // Fallback: never leave the original CTA hidden without our field
        document.body.classList.remove(variation_name + "-ready");
        return;
      }
      hero.classList.add(variation_name + "-hero");
      if (!hero.querySelector(".cre-t-170-dest")) {
        heading.insertAdjacentHTML("afterend", destinationHTML());
      }
      document.body.classList.add(variation_name + "-ready");
    }

    var heroObserver;

    function initHome() {
      waitForElement('main section form[action="/go/quote"]', function () {
        addDestinationField();
        // React hydration can replace the hero markup, so re-add for the first few seconds
        if (heroObserver) heroObserver();
        heroObserver = observeSelector('main section form[action="/go/quote"]', function () {
          var hero = getHero();
          if (hero && !hero.querySelector(".cre-t-170-dest")) addDestinationField();
        });
        var currentObserver = heroObserver;
        setTimeout(currentObserver, 11000);
      });
    }

    // /quote: the destination is already prefilled from ?dest=, so advance past step 1 once
    function skipDestinationStep() {
      var destination = sessionStorage.getItem(skipKey);
      if (!destination) return;
      sessionStorage.removeItem(skipKey);
      if (new URLSearchParams(location.search).get("dest") !== destination) return;

      var skippingClass = variation_name + "-skipping";
      var reveal = function () {
        document.body.classList.remove(skippingClass);
      };
      var stepTitle = function () {
        var title = document.querySelector("main form") && document.querySelector("main h2");
        return title ? title.textContent.trim() : "";
      };
      var nextButton = function () {
        return Array.prototype.find.call(document.querySelectorAll("main form button"), function (button) {
          return button.textContent.trim() === "Next" && !button.disabled;
        });
      };

      document.body.classList.add(skippingClass);
      // Fallback: show the funnel as-is if the step can't be advanced
      setTimeout(reveal, 4000);

      waitFor(function () {
        return stepTitle() === "Where to?" && nextButton();
      }, function () {
        nextButton().click();
        waitFor(function () {
          return stepTitle() && stepTitle() !== "Where to?";
        }, reveal, 50, 4000);
      }, 50, 4000);
    }

    function eventHandler() {
      live(".cre-t-170-dest__btn", "click", function () {
        if (debug) console.log("hero Check Prices clicked");
        trackHeroCta();
      });

      live(".cre-t-170-dest__form", "submit", function (e) {
        e.preventDefault();
        var wrapper = this.closest(".cre-t-170-dest");
        var destination = this.querySelector("select").value;
        if (!destination) {
          wrapper.classList.add("is-invalid");
          return;
        }
        sessionStorage.setItem(skipKey, destination);
        window.location.href = "/quote?dest=" + encodeURIComponent(destination);
      });

      live(".cre-t-170-dest select", "change", function () {
        this.closest(".cre-t-170-dest").classList.remove("is-invalid");
      });

      historyChangeListener(function () {
        if (location.pathname === "/") initHome();
      });
    }

    function init() {
      document.body.classList.add(variation_name);

      if (location.pathname === "/") initHome();
      if (location.pathname === "/quote") skipDestinationStep();

      if (!window.cre_t_170_events) {
        eventHandler();
        window.cre_t_170_events = true;
      }
    }

    waitForElement("body", init);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();