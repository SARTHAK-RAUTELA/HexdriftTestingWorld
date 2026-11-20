(function () {
  try {
    var debug = 0;
    var variation_name = "cre-t-170";

    // TODO: replace with the Convert goal ID for "SWF170 - Clicks on Check Prices Button in Hero"
    var heroCtaGoalId = "SWF170_GOAL_ID";

    var maxTravelers = 10;

    // Same lists the live funnel uses (popular first, then all countries)
    var popularCountries = ["Italy", "France", "Spain", "Greece", "Germany", "Canada", "Japan", "Mexico", "United Kingdom", "Portugal"];
    var allCountries = ["Afghanistan", "Aland Islands", "Albania", "Algeria", "American Samoa", "Andorra", "Angola", "Anguilla", "Antarctica", "Antigua and Barbuda", "Argentina", "Armenia", "Aruba", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bermuda", "Bhutan", "Bolivia", "Bonaire", "Bosnia and Herzegovina", "Botswana", "Bouvet Island", "Brazil", "British Indian Ocean Territory", "British Virgin Islands", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Cayman Islands", "Central African Republic", "Chad", "Chile", "China", "Christmas Island", "Cocos Islands", "Colombia", "Comoros", "Congo (Congo-Brazzaville)", "Cook Islands", "Costa Rica", "Cote d'Ivoire", "Croatia", "Cuba", "Curaçao", "Cyprus", "Czechia", "Democratic Republic of the Congo", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Falkland Islands", "Faroe Islands", "Fiji", "Finland", "France", "French Guiana", "French Polynesia", "French Southern Territories", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Gibraltar", "Greece", "Greenland", "Grenada", "Guadeloupe", "Guam", "Guatemala", "Guernsey", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Heard Island and McDonald Islands", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Isle of Man", "Israel", "Italy", "Jamaica", "Japan", "Jersey", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Macau", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Martinique", "Mauritania", "Mauritius", "Mayotte", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Montserrat", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "New Caledonia", "New Zealand", "Nicaragua", "Niger", "Nigeria", "Niue", "Norfolk Island", "North Korea", "North Macedonia", "Northern Mariana Islands", "Norway", "Oman", "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Pitcairn", "Poland", "Portugal", "Puerto Rico", "Qatar", "Reunion", "Romania", "Russia", "Rwanda", "Saint Barthelemy", "Saint Helena, Ascension and Tristan da Cunha", "Saint Kitts and Nevis", "Saint Lucia", "Saint Martin", "Saint Pierre and Miquelon", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Scotland", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Sint Maarten", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Georgia and the South Sandwich Islands", "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Svalbard and Jan Mayen", "Sweden", "Switzerland", "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tokelau", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Turks and Caicos Islands", "Tuvalu", "U.S. Virgin Islands", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "United States Minor Outlying Islands", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Wallis and Futuna", "Western Sahara", "Yemen", "Zambia", "Zimbabwe"];
    var unavailableCountries = ["Afghanistan", "Myanmar", "Burkina Faso", "Chad", "Congo (Congo-Brazzaville)", "Equatorial Guinea", "Eritrea", "Haiti", "Iran", "Laos", "Libya", "Mali", "Niger", "Sierra Leone", "Somalia", "South Sudan", "Sudan", "Syria", "Yemen", "Angola", "Antigua and Barbuda", "Benin", "Burundi", "Cote d'Ivoire", "Cuba", "Dominica", "Gabon", "Gambia", "Malawi", "Mauritania", "Nigeria", "Senegal", "Tanzania", "Togo", "Tonga", "Venezuela", "Zambia", "Zimbabwe"];
    var states = [["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"], ["CA", "California"], ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"], ["FL", "Florida"], ["GA", "Georgia"], ["HI", "Hawaii"], ["ID", "Idaho"], ["IL", "Illinois"], ["IN", "Indiana"], ["IA", "Iowa"], ["KS", "Kansas"], ["KY", "Kentucky"], ["LA", "Louisiana"], ["ME", "Maine"], ["MD", "Maryland"], ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"], ["MS", "Mississippi"], ["MO", "Missouri"], ["MT", "Montana"], ["NE", "Nebraska"], ["NV", "Nevada"], ["NH", "New Hampshire"], ["NJ", "New Jersey"], ["NM", "New Mexico"], ["NY", "New York"], ["NC", "North Carolina"], ["ND", "North Dakota"], ["OH", "Ohio"], ["OK", "Oklahoma"], ["OR", "Oregon"], ["PA", "Pennsylvania"], ["RI", "Rhode Island"], ["SC", "South Carolina"], ["SD", "South Dakota"], ["TN", "Tennessee"], ["TX", "Texas"], ["UT", "Utah"], ["VT", "Vermont"], ["VA", "Virginia"], ["WA", "Washington"], ["WV", "West Virginia"], ["WI", "Wisconsin"], ["WY", "Wyoming"], ["DC", "District of Columbia"]];

    // Copied from the funnel's tooltips (quoteStepTooltips in the CMS); ages uses the funnel's step description
    var tooltips = {
      destination: "Select the country where you’ll spend the most time during your trip.",
      departureDate: "Enter the date you leave home to start your trip.",
      returnDate: "Enter the date you expect to return home from your trip.",
      residenceState: "Select your primary state of residence. Available plans and coverage may vary by state.",
      ages: "Add the age of everyone in your group.",
      tripCost: "Enter the total prepaid, non-refundable trip cost for all travelers you want to insure.",
      tripPurchaseDate: "Enter the date you made your first payment or deposit toward this trip. This may affect eligibility for certain benefits.",
    };

    var infoIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>';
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

    function scrollToEl(el) {
      if (!el) return;
      var top = el.getBoundingClientRect().top + window.pageYOffset - 120;
      window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
    }

    function trackHeroCta() {
      window._conv_q = window._conv_q || [];
      _conv_q.push(["triggerConversion", heroCtaGoalId]);
    }

    // Local yyyy-mm-dd (the funnel's URL date format)
    function toISODate(date) {
      var month = String(date.getMonth() + 1).padStart(2, "0");
      var day = String(date.getDate()).padStart(2, "0");
      return date.getFullYear() + "-" + month + "-" + day;
    }

    function today() {
      return toISODate(new Date());
    }

    function oneYearAgo() {
      var date = new Date();
      date.setFullYear(date.getFullYear() - 1);
      return toISODate(date);
    }

    /* ===== Markup ===== */

    function tooltipHTML(key, label) {
      return `<span class="cre-t-170-tip" tabindex="0" role="button" aria-label="More info: ${label}">${infoIcon}<span class="cre-t-170-tip__bubble" role="tooltip">${tooltips[key]}</span></span>`;
    }

    function labelHTML(key, label, forId) {
      var text = forId ? `<label for="${forId}">${label}</label>` : `<span>${label}</span>`;
      return `<div class="cre-t-170-label">${text}${tooltipHTML(key, label)}</div>`;
    }

    function fieldHTML(key, label, forId, control, extraClass) {
      return `<div class="cre-t-170-field${extraClass ? " " + extraClass : ""}" data-field="${key}">
        ${labelHTML(key, label, forId)}
        ${control}
        <p class="cre-t-170-error" role="alert"></p>
      </div>`;
    }

    function countryOptions() {
      function option(country) {
        var unavailable = unavailableCountries.indexOf(country) > -1;
        return `<option value="${country}"${unavailable ? " disabled" : ""}>${country}${unavailable ? " — Coverage currently not available" : ""}</option>`;
      }
      return `<option value="" disabled selected>Select a country</option>
        <optgroup label="Popular destinations">${popularCountries.map(option).join("")}</optgroup>
        <optgroup label="All countries">${allCountries.filter((c) => popularCountries.indexOf(c) === -1).map(option).join("")}</optgroup>`;
    }

    function stateOptions() {
      return `<option value="" disabled selected></option>` + states.map((s) => `<option value="${s[0]}">${s[1]}</option>`).join("");
    }

    function ageInputHTML(index) {
      var remove = index > 0 ? `<button type="button" class="cre-t-170-age__remove" aria-label="Remove traveler ${index + 1}">×</button>` : "";
      return `<span class="cre-t-170-age"><input type="number" name="age" min="1" max="120" inputmode="numeric" aria-label="Traveler ${index + 1} age">${remove}</span>`;
    }

    function cardHTML() {
      return `<div class="cre-t-170-card" id="cre-t-170-quote">
  <h2 class="cre-t-170-card__title">Compare travel insurance quotes now</h2>
  <form class="cre-t-170-card__form" novalidate>
    ${fieldHTML("destination", "Main destination", "cre-t-170-dest",
      `<div class="cre-t-170-control cre-t-170-control--select"><select id="cre-t-170-dest" name="destination" required>${countryOptions()}</select>${chevronIcon}</div>`, "cre-t-170-field--full")}
    <div class="cre-t-170-row">
      ${fieldHTML("departureDate", "Departure", "cre-t-170-dep",
        `<div class="cre-t-170-control"><input type="date" id="cre-t-170-dep" name="departureDate" min="${today()}" required></div>`)}
      ${fieldHTML("returnDate", "Return", "cre-t-170-ret",
        `<div class="cre-t-170-control"><input type="date" id="cre-t-170-ret" name="returnDate" min="${today()}" required></div>`)}
    </div>
    <div class="cre-t-170-row">
      ${fieldHTML("residenceState", "State of residence", "cre-t-170-state",
        `<div class="cre-t-170-control cre-t-170-control--select"><select id="cre-t-170-state" name="residenceState" required>${stateOptions()}</select>${chevronIcon}</div>`)}
      ${fieldHTML("ages", "Traveler(s) ages", "",
        `<div class="cre-t-170-ages">${ageInputHTML(0)}<button type="button" class="cre-t-170-ages__add">+ add</button></div>`)}
    </div>
    <div class="cre-t-170-row">
      ${fieldHTML("tripCost", "Total trip cost", "cre-t-170-cost",
        `<div class="cre-t-170-control cre-t-170-control--cost"><span aria-hidden="true">$</span><input type="number" id="cre-t-170-cost" name="tripCost" min="1" step="0.01" inputmode="decimal"></div>`)}
      ${fieldHTML("tripPurchaseDate", "First payment date", "cre-t-170-paid",
        `<div class="cre-t-170-control"><input type="date" id="cre-t-170-paid" name="tripPurchaseDate" min="${oneYearAgo()}" max="${today()}" required></div>`)}
    </div>
    <button type="submit" class="cre-t-170-card__btn">Get quotes now<img src="/arrow.svg" alt="" width="14" height="14"></button>
    <p class="cre-t-170-card__note">No email or payment details required</p>
  </form>
</div>`;
    }

    /* ===== Form logic ===== */

    function setError(form, key, message) {
      var field = form.querySelector(`.cre-t-170-field[data-field="${key}"]`);
      if (!field) return;
      field.classList.toggle("is-invalid", !!message);
      field.querySelector(".cre-t-170-error").textContent = message || "";
    }

    // Messages match the funnel's own validation copy
    function validate(form) {
      var values = {
        destination: form.querySelector('[name="destination"]').value,
        departureDate: form.querySelector('[name="departureDate"]').value,
        returnDate: form.querySelector('[name="returnDate"]').value,
        residenceState: form.querySelector('[name="residenceState"]').value,
        ages: Array.prototype.map.call(form.querySelectorAll('[name="age"]'), (input) => input.value),
        tripCost: form.querySelector('[name="tripCost"]').value,
        tripPurchaseDate: form.querySelector('[name="tripPurchaseDate"]').value,
      };
      var errors = {};

      if (!values.destination) errors.destination = "Destination is required";

      if (!values.departureDate) errors.departureDate = "Departure date is required";
      else if (values.departureDate < today()) errors.departureDate = "Departure date must be today or in the future";

      if (!values.returnDate) errors.returnDate = "Return date is required";
      else if (values.departureDate && values.returnDate < values.departureDate) errors.returnDate = "Return date must be after departure date";

      if (!values.residenceState) errors.residenceState = "Residence state is required";

      values.ages.forEach(function (age) {
        var number = Number(age);
        if (!age || number < 1) errors.ages = "Minimum age: 1 year";
        else if (number > 120) errors.ages = "Maximum age is 120 years";
      });

      var cost = Number(values.tripCost);
      if (!values.tripCost || cost < 1) errors.tripCost = "Trip cost must be at least $1";
      else if (cost > 1000000) errors.tripCost = "Trip cost seems too high";

      if (!values.tripPurchaseDate) errors.tripPurchaseDate = "First payment date is required";
      else if (values.tripPurchaseDate > today() || values.tripPurchaseDate < oneYearAgo()) errors.tripPurchaseDate = "First payment date must be within the last year";

      Object.keys(tooltips).forEach(function (key) {
        setError(form, key, errors[key]);
      });

      return Object.keys(errors).length ? null : values;
    }

    // Same URL the blog sidebar form builds: /quote?step=select loads the results page directly
    function quoteUrl(values) {
      var year = new Date().getFullYear();
      var params = new URLSearchParams({
        step: "select",
        dest: values.destination,
        dep: values.departureDate,
        ret: values.returnDate,
        state: values.residenceState.toUpperCase(),
        cost: String(Math.round(Number(values.tripCost) * 100) / 100),
        type: "FLIGHT",
        paid: values.tripPurchaseDate,
        dob: values.ages.map((age) => year - Number(age) + "-01-01").join(","),
      });
      return "/quote?" + params.toString();
    }

    // Mobile: the hero background stops halfway down the card so it overlaps both sections
    function updateCardOffset() {
      var card = document.querySelector(".cre-t-170-card");
      if (!card) return;
      document.body.style.setProperty("--cre-t-170-card-half", Math.round(card.offsetHeight / 2) + "px");
    }

    /* ===== Hero ===== */

    // Hero = the first page section that holds the funnel CTA (header CTAs are outside <section>)
    function getHero() {
      var heroForm = document.querySelector('main section form[action="/go/quote"]');
      return heroForm ? heroForm.closest("section") : null;
    }

    function addQuoteForm() {
      var hero = getHero();
      var heading = hero && hero.querySelector("h1");
      if (!heading) {
        // Fallback: never leave the original CTA hidden without our form
        document.body.classList.remove(variation_name + "-ready");
        return;
      }
      var inner = heading.parentElement;
      var rating = hero.querySelector('img[alt="A+ Rating"]');
      var background = hero.querySelector('img[data-nimg="fill"]');

      hero.classList.add(variation_name + "-hero");
      inner.classList.add(variation_name + "-hero-inner");
      if (rating) rating.parentElement.classList.add(variation_name + "-rating");
      if (background) background.parentElement.classList.add(variation_name + "-hero-bg");
      if (heading.nextElementSibling && heading.nextElementSibling.tagName === "P") {
        heading.nextElementSibling.classList.add(variation_name + "-subheading");
      }

      if (!inner.querySelector(".cre-t-170-card")) {
        inner.insertAdjacentHTML("beforeend", cardHTML());
      }
      document.body.classList.add(variation_name + "-ready");
      updateCardOffset();
    }

    var heroObserver;

    function initHome() {
      document.body.classList.add(variation_name + "-home");
      waitForElement('main section form[action="/go/quote"]', function () {
        addQuoteForm();
        // React hydration can replace the hero markup, so re-add for the first few seconds
        if (heroObserver) heroObserver();
        heroObserver = observeSelector('main section form[action="/go/quote"]', function () {
          var hero = getHero();
          if (hero && !hero.querySelector(".cre-t-170-card")) addQuoteForm();
        });
        var currentObserver = heroObserver;
        setTimeout(currentObserver, 11000);
      });
      // Fallback: if the form never got injected, show the original header CTA again
      setTimeout(function () {
        if (!document.querySelector(".cre-t-170-card")) document.body.classList.remove(variation_name + "-home");
      }, 15000);
    }

    function eventHandler() {
      live(".cre-t-170-card__btn", "click", function () {
        if (debug) console.log("hero Get quotes now clicked");
        trackHeroCta();
      });

      live(".cre-t-170-card__form", "submit", function (e) {
        e.preventDefault();
        var values = validate(this);
        updateCardOffset();
        if (!values) {
          var firstError = this.querySelector(".cre-t-170-field.is-invalid input, .cre-t-170-field.is-invalid select");
          if (firstError) firstError.focus();
          return;
        }
        window.location.href = quoteUrl(values);
      });

      // Clear a field's error as soon as it is edited
      live(".cre-t-170-card__form input, .cre-t-170-card__form select", "change", function () {
        var field = this.closest(".cre-t-170-field");
        if (field && field.classList.contains("is-invalid")) {
          setError(this.form, field.getAttribute("data-field"), "");
          updateCardOffset();
        }
        // Return can't be before departure
        if (this.name === "departureDate") {
          var returnInput = this.form.querySelector('[name="returnDate"]');
          returnInput.min = this.value || today();
          if (returnInput.value && this.value && returnInput.value < this.value) returnInput.value = "";
        }
      });

      live(".cre-t-170-ages__add", "click", function () {
        var ages = this.closest(".cre-t-170-ages");
        var count = ages.querySelectorAll(".cre-t-170-age").length;
        if (count >= maxTravelers) return;
        this.insertAdjacentHTML("beforebegin", ageInputHTML(count));
        ages.classList.toggle("is-full", count + 1 >= maxTravelers);
        this.previousElementSibling.querySelector("input").focus();
        updateCardOffset();
      });

      live(".cre-t-170-age__remove", "click", function () {
        var ages = this.closest(".cre-t-170-ages");
        this.closest(".cre-t-170-age").remove();
        ages.classList.remove("is-full");
        ages.querySelectorAll(".cre-t-170-age input").forEach(function (input, index) {
          input.setAttribute("aria-label", "Traveler " + (index + 1) + " age");
        });
        updateCardOffset();
      });

      // Tap-to-open tooltips for touch devices (hover/focus is handled in CSS)
      live(".cre-t-170-tip", "click", function (e) {
        e.preventDefault();
        var isOpen = this.classList.contains("is-open");
        document.querySelectorAll(".cre-t-170-tip.is-open").forEach((tip) => tip.classList.remove("is-open"));
        if (!isOpen) this.classList.add("is-open");
      });
      live("body", "click", function (e) {
        if (!e.target.closest(".cre-t-170-tip")) {
          document.querySelectorAll(".cre-t-170-tip.is-open").forEach((tip) => tip.classList.remove("is-open"));
        }
      });

      // Body/footer CTAs scroll back to the hero form instead of opening the funnel.
      // Capture phase so the click is stopped before the site's form submit / Next.js link.
      live(
        'form[action="/go/quote"] button, a[href="/quote"], a[href="/go/quote"]',
        "click",
        function (e) {
          if (!document.body.classList.contains(variation_name + "-home")) return;
          var card = document.querySelector(".cre-t-170-card");
          if (!card) return;
          e.preventDefault();
          e.stopPropagation();
          scrollToEl(card);
          card.querySelector("select").focus({ preventScroll: true });
        },
        document,
        true,
      );

      window.addEventListener("resize", debounce(updateCardOffset, 150));

      historyChangeListener(function () {
        document.body.classList.remove(variation_name + "-home");
        if (heroObserver) heroObserver();
        if (location.pathname === "/") initHome();
      });
    }

    function init() {
      document.body.classList.add(variation_name);

      if (location.pathname === "/") initHome();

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