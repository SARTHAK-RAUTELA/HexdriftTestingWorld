(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-44";

    /* fallback copy from Figma, used only if the live table can't be read */
    var fallbackPrices = [
      ["$985", "$1,185", "$985", "$1,385"],
      ["$1,185", "$1,385", "$1,185", "$1,585"],
      ["$1,385", "$1,585", "$1,385", "$1,785"],
    ];
    var fallbackRegisterHref =
      "https://eweb.afponline.org/eWeb/DynamicPage.aspx?REg_evt_key=1ae0ca38-2181-4561-9722-958a1b915527&RegPath=EventRegFees&evt_bundled_flag_ext=0&ObjectKeyFrom=1a83491a-9853-4c87-86a4-f7d95601c2e2&WebCode=FPAForumMbrRedirector&action=add&site=afp";
    var fallbackTeamHref =
      "https://powerforms.docusign.net/db0e2785-885e-4a7f-bfe2-533772304274?env=na2&acct=1a432a83-9313-4683-9e1f-72f3f903013f&accountId=1a432a83-9313-4683-9e1f-72f3f903013f";
    var affirmLogo = "/images/default-source/default-album/affirm_black_logo-white_bg.png?sfvrsn=c66ce46b_0";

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

    /* Variation functions */

    /* wrapper div (direct child of the content container) holding a live content block */
    function getBlockWrapper(el) {
      var block = el && el.closest(".sfContentBlock");
      return block ? block.parentElement : null;
    }

    /* tag the control blocks the new section replaces, so CSS can hide them */
    function markControlBlocks() {
      var blocks = {
        intro: document.querySelector(".sfContentBlock h1#REGISTER"),
        table: document.querySelector(".sfContentBlock table"),
        ctas: document.querySelector(".sfContentBlock a.afp-button-pill[href*='eweb.afponline.org']"),
        affirm: document.querySelector(".sfContentBlock img[alt='Pay with Affirm']"),
      };

      Object.keys(blocks).forEach(function (key) {
        var wrapper = getBlockWrapper(blocks[key]);
        if (wrapper) wrapper.classList.add("cre-t-44-hide", "cre-t-44-hide-" + key);
      });

      /* centered "Pricing" heading block sits between intro and table */
      document.querySelectorAll(".sfContentBlock h3").forEach(function (heading) {
        if (heading.textContent.trim() === "Pricing") {
          var wrapper = getBlockWrapper(heading);
          if (wrapper) wrapper.classList.add("cre-t-44-hide", "cre-t-44-hide-heading");
        }
      });
    }

    /* read prices from the live table so the variation stays in sync with control */
    function getPrices() {
      var rows = document.querySelectorAll(".cre-t-44-hide-table table tr");
      var prices = [];
      for (var r = 1; r <= 3; r++) {
        var cells = rows[r] ? rows[r].querySelectorAll("td") : [];
        if (cells.length < 5) return fallbackPrices;
        var rowPrices = [];
        for (var c = 1; c <= 4; c++) {
          var value = cells[c].textContent.trim();
          if (value.indexOf("$") !== 0) return fallbackPrices;
          rowPrices.push(value);
        }
        prices.push(rowPrices);
      }
      return prices;
    }

    function getHref(selector, fallback) {
      var link = document.querySelector(selector);
      return link && link.getAttribute("href") ? link.getAttribute("href") : fallback;
    }

    function getRowHTML(label, rowPrices, rowClass, badge) {
      var cells = rowPrices
        .map(function (price) {
          return `<td>${price}</td>`;
        })
        .join("");
      return `<tr class="${rowClass}"><th scope="row"><span>${label}</span>${badge || ""}</th>${cells}</tr>`;
    }

    function getSectionHTML() {
      var prices = getPrices();
      var registerHref = getHref(".cre-t-44-hide-ctas a[href*='eweb.afponline.org']", fallbackRegisterHref);
      var teamHref = getHref(".cre-t-44-hide-ctas a[href*='powerforms.docusign.net']", fallbackTeamHref);

      return `
        <section class="cre-t-44-pricing" aria-labelledby="cre-t-44-title">
          <h1 class="cre-t-44-title" id="cre-t-44-title">Register for the FP&amp;A Forum</h1>
          <p class="cre-t-44-meta">March 22–24, 2027 · Hyatt Regency, 601 Loyola Avenue, New Orleans, LA</p>
          <p class="cre-t-44-intro">Join 500+ finance professionals for three days of learning and networking, with sessions, hands-on workshops, keynotes and meals included in full-event registration.</p>

          <h2 class="cre-t-44-subtitle">Pricing</h2>
          <div class="cre-t-44-callout"><strong>Register by December 11 to save $400</strong> on full-event registration.</div>

          <div class="cre-t-44-table-wrap">
            <table class="cre-t-44-table">
              <thead>
                <tr>
                  <th scope="col">Registration Deadline</th>
                  <th scope="col">Insider<span>Attended the Forum in 2025 or 2026</span></th>
                  <th scope="col">Member or FPAC<span>AFP member or FPAC credential holder</span></th>
                  <th scope="col">Team<span>2+ attendees from the same company</span></th>
                  <th scope="col">Non-Member</th>
                </tr>
              </thead>
              <tbody>
                ${getRowHTML("Register by December 11", prices[0], "cre-t-44-row-early", `<span class="cre-t-44-badge">Save $400</span>`)}
                ${getRowHTML("Register by February 19", prices[1], "cre-t-44-row")}
                ${getRowHTML("Register after February 19 and onsite", prices[2], "cre-t-44-row")}
              </tbody>
            </table>
          </div>
          <p class="cre-t-44-footnote">Full-event registration. All prices are per person.</p>

          <div class="cre-t-44-actions">
            <a class="cre-t-44-cta cre-t-44-cta-register" id="cre-t-44-cta-register" href="${registerHref}">Register Now &amp; Save $400</a>
            <a class="cre-t-44-cta cre-t-44-cta-team" id="cre-t-44-cta-team" href="${teamHref}">Register Your Team</a>
            <div class="cre-t-44-affirm">
              <img src="${affirmLogo}" alt="Pay with Affirm" width="64">
              <p>U.S. customers can select Affirm at checkout to pay over time.</p>
            </div>
          </div>

          <div class="cre-t-44-notes">
            <p>This is a corporate practitioner-focused event and may require registration review based on your job function. <a href="/afp-fp-a--forum/general-information/Eligibility">View eligibility details</a>.</p>
            <p><strong>Registering a team?</strong> Complete your team’s information in DocuSign. AFP reviews eligibility and processes registration.</p>
          </div>
        </section>`;
    }

    function addPricingSection() {
      if (document.querySelector(".cre-t-44-pricing")) return;
      var anchor = document.querySelector(".cre-t-44-hide-intro");
      if (!anchor) return;
      anchor.insertAdjacentHTML("beforebegin", getSectionHTML());
      document.body.classList.add(variation_name + "-ready");
    }

    /* Variation Init */
    function init() {
      document.body.classList.add(variation_name);
      markControlBlocks();
      addPricingSection();
    }

    /* Initialise variation */
    waitForElement(".sfContentBlock img[alt='Pay with Affirm']", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test" + variation_name);
  }
})();
