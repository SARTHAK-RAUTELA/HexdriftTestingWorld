(function () {
  try {
    var debug = 0;
    var variation_name = "cre-t-177";

    /* ===== CONFIG: set per variation ===== */
    var RANK1_PARTNER = "Lemonade"; // V1 and V3: "Spot", V2: "Lemonade"

    var RANK_2_TO_10 = [
      { slug: "ASPCA", total: "8.7", classification: "Excellent" },
      { slug: "Fetch", total: "8.4", classification: "Excellent" },
      { slug: "Embrace", total: "8.5", classification: "Excellent" },
      { slug: "Pumpkin", total: "8.1", classification: "Very Good" },
      { slug: "Figo", total: "7.4", classification: "Very Good" },
      { slug: "Trupanion", total: "6.9", classification: "Good" },
      { slug: "LibertyMutual", total: "5.1", classification: "Average" },
      { slug: "Odie", total: "4.8", classification: "Average" },
      { slug: "AKC", total: "4.3", classification: "Average" }
    ];

    var RANK1_DATA = { slug: RANK1_PARTNER, total: "9.6", classification: "Exceptional" };
    var partnerRatingData = [RANK1_DATA].concat(RANK_2_TO_10);
    var EXPECTED_CARDS = partnerRatingData.length;

    var PARTNER_STATIC = {
      spot: {
        logoSrc: "https://petinsurancegurus.com/wp-content/uploads/2026/11/spot-logo.png",
        logoSrcset: "",
        logoAlt: "Spot logo",
        href: "https://go.petinsurancegurus.com/9W598/548B3D/",
        priceOriginal: "$28.79/mo",
        priceDiscounted: "$24.90/mo",
        dataUnique: "outbound-partner-clicks-Spot-Listing-Only",
        firstBullet: "Spot insures more than 1 million pets and offers plans from less than $1/day",
        descriptionHtml: "<ul><li>Spot insures more than 1 million pets and offers plans from less than $1/day</li><li>They include 24/7 vet telehealth with every policy and offer up to 10% off for eligible discounts</li><li>Founded in 2019 and underwritten by Independence American Insurance Company</li></ul>",
        ratingBarHtml: '<img width="166" height="30" alt="" class="ct-image rating-stars" src="https://petinsurancegurus.com/wp-content/uploads/2025/01/5-stars.png"><div class="ct-text-block rating-text"><span class="ct-span"><p><strong>Bonus!</strong> You\'re Eligible for a $25 Visa Gift Card*</p></span></div><img width="750" height="471" alt="" class="ct-image rating-logo" src="https://petinsurancegurus.com/wp-content/uploads/2026/11/visa.svg">'
      },
      lemonade: {
        logoSrc: "https://petinsurancegurus.com/wp-content/uploads/2025/01/lemonade-logo.png",
        logoSrcset: "https://petinsurancegurus.com/wp-content/uploads/2025/01/lemonade-logo.png 600w, https://petinsurancegurus.com/wp-content/uploads/2025/01/lemonade-logo-400x85.png 400w",
        logoAlt: "Lemonade Logo",
        href: "https://go.petinsurancegurus.com/9W598/GTSC3/?sub1=Guru",
        priceOriginal: "$23.44/mo",
        priceDiscounted: "$20.28/mo",
        dataUnique: "outbound-partner-clicks-Lemonade-Listing-Only",
        firstBullet: "Lemonade has the best all-around pet insurance policy at the most affordable rates. Bundle with renters insurance and save 10%",
        descriptionHtml: '<div class="ct-span"><ul class="cre-t-04-unOrderedList"><li class="cre-t-04-listItem">Lemonade has the best all-around pet insurance policy at the most affordable rates. Bundle with renters insurance and save 10%</li><li class="cre-t-04-listItem">Their user experience is world-class and it\u2019s easy to get support from their award-winning customer service team</li><li class="cre-t-04-listItem">Founded in 2015 as a certified B Corp, Lemonade donates unclaimed premium dollars to nonprofit organizations selected by policyholders</li></ul></div>',
        ratingBarHtml: '<img width="166" height="30" alt="" class="ct-image rating-stars" src="https://petinsurancegurus.com/wp-content/uploads/2025/01/5-stars.png"><div class="ct-text-block rating-text"><span class="ct-span"><p><strong>84,492</strong> people ranked Lemonade as <strong>4.9</strong> on</p></span></div><img width="121" height="36" alt="" class="ct-image rating-logo" src="https://petinsurancegurus.com/wp-content/uploads/2025/01/apple-app-store.svg">'
      }
    };

    /* ===== helpers ===== */
    function waitForElement(selector, trigger, delayInterval, delayTimeout) {
      delayInterval = delayInterval || 50;
      delayTimeout = delayTimeout || 15000;
      var interval = setInterval(function () {
        if (document.querySelector(selector)) {
          clearInterval(interval);
          trigger();
        }
      }, delayInterval);
      setTimeout(function () { clearInterval(interval); }, delayTimeout);
    }

    function live(selector, event, callback) {
      document.addEventListener(event, function (e) {
        var el = e.target.closest(selector);
        if (el) callback.call(el, e);
      });
    }

    function insertHtmlBefore(el, html) { if (el) el.insertAdjacentHTML("beforebegin", html); }
    function insertHtmlAfter(el, html) { if (el) el.insertAdjacentHTML("afterend", html); }

    function normalizeSlug(raw) {
      return (raw || "")
        .replace(/^outbound-partner-clicks-/, "")
        .replace(/-Listing-Only$/, "")
        .replace(/[^a-zA-Z]/g, "")
        .toLowerCase();
    }

    function dataUniqueFor(node) {
      return node.getAttribute && node.getAttribute("data-unique");
    }

    /* ===== state ===== */
    var defaultClass = "cre-t-177-default";
    var listenerInterval = null;
    var autoExpanded = false;
    var autoCollapsed = false;
    var lastExpandClick = 0;
    var stableTicks = 0;

    function getReadMoreLink() {
      return document.querySelector(".oxy-read-more-link");
    }

    /* ===== containers / cards ===== */
    function getContainers() {
      return Array.prototype.slice.call(
        document.querySelectorAll('.plan-repeater[data-unique="comparison-table"]')
      );
    }

    function isReorderableCard(node) {
      if (!node || node.nodeType !== 1) return false;
      var du = dataUniqueFor(node);
      if (!du || du.indexOf("outbound-partner-clicks-") !== 0) return false;
      if (node.classList.contains("best-overall-container")) return false;
      if (node.querySelector(".best-overall-bubble")) return false;
      return true;
    }

    function getSlotCards() {
      var cards = [];
      getContainers().forEach(function (container) {
        Array.prototype.forEach.call(container.children, function (node) {
          if (isReorderableCard(node)) cards.push(node);
        });
      });
      return cards;
    }

    function getCardsBySlug() {
      var map = {};
      getSlotCards().forEach(function (node) {
        var slug = normalizeSlug(dataUniqueFor(node));
        if (slug) map[slug] = node;
      });
      return map;
    }

    function getPartnerCard(slug) {
      return getCardsBySlug()[normalizeSlug(slug)] || null;
    }

    /* sort inside each container only, never across containers */
    function reorderWithinContainers(order) {
      var cardsBySlug = getCardsBySlug();
      getContainers().forEach(function (container) {
        var here = Array.prototype.filter.call(container.children, isReorderableCard)
          .map(function (c) { return normalizeSlug(dataUniqueFor(c)); });
        var desiredHere = order.filter(function (s) { return here.indexOf(s) !== -1; })
          .map(function (s) { return cardsBySlug[s]; })
          .filter(Boolean);

        var live_ = Array.prototype.filter.call(container.children, isReorderableCard);
        for (var i = 0; i < desiredHere.length; i++) {
          if (live_[i] === desiredHere[i]) continue;
          container.insertBefore(desiredHere[i], live_[i] || null);
          live_ = Array.prototype.filter.call(container.children, isReorderableCard);
        }
      });
    }

    function desiredSlugOrder() {
      return partnerRatingData.map(function (d) { return normalizeSlug(d.slug); });
    }

    function applyRankOrder() {
      reorderWithinContainers(desiredSlugOrder());
    }

    /* ===== rating text ===== */
    function applyScorecardText(card, total, classification) {
      var ratingEl = card.querySelector(".scorecard .rating, .score:not(.cre-t-177-score-mobile):not(.cre-t-177-score-desktop) .rating");
      if (!ratingEl) return;

      var totalSpan = ratingEl.querySelector(":first-child span");
      var classSpan = ratingEl.querySelector(":last-child span");
      if (totalSpan && classSpan) {
        if (totalSpan.textContent !== total) totalSpan.textContent = total;
        if (classSpan.textContent !== classification) classSpan.textContent = classification;
        return;
      }

      var first = ratingEl.firstChild;
      var last = ratingEl.lastChild;
      if (first && first.nodeType === 3 && first.nodeValue !== total + " ") first.nodeValue = total + " ";
      if (last && last.nodeType === 3 && last.nodeValue !== "  " + classification) last.nodeValue = "  " + classification;
    }

    function applyAllScorecardText() {
      var map = getCardsBySlug();
      partnerRatingData.forEach(function (d) {
        var card = map[normalizeSlug(d.slug)];
        if (card) applyScorecardText(card, d.total, d.classification);
      });
    }

    /* ===== score clones (mobile after native score, desktop before CTA) ===== */
    var SCORE_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="17" height="16" viewBox="0 0 17 16" fill="none"><path d="M3.25125 16L4.6325 10.0842L0 6.10526L6.12 5.57895L8.5 0L10.88 5.57895L17 6.10526L12.3675 10.0842L13.7487 16L8.5 12.8632L3.25125 16Z" fill="#00C481"></path></svg>';

    function buildScoreCloneHtml(total, classification, cls) {
      return '<div class="score ' + cls + '"><div class="rating">' + total + ' ' + SCORE_SVG + '  ' + classification + '</div><div class="tag">Pet Insurance Gurus Score</div></div>';
    }

    function updateScoreCloneText(clone, total, classification) {
      var r = clone.querySelector(".rating");
      if (!r) return;
      if (r.firstChild && r.firstChild.nodeType === 3 && r.firstChild.nodeValue !== total + " ") r.firstChild.nodeValue = total + " ";
      if (r.lastChild && r.lastChild.nodeType === 3 && r.lastChild.nodeValue !== "  " + classification) r.lastChild.nodeValue = "  " + classification;
    }

    function ensureScoreClones(card, total, classification) {
      var original = card.querySelector(".scorecard, .score:not(.cre-t-177-score-mobile):not(.cre-t-177-score-desktop)");
      if (!original) return;

      var mobile = card.querySelector(".cre-t-177-score-mobile");
      if (!mobile) insertHtmlAfter(original, buildScoreCloneHtml(total, classification, "cre-t-177-score-mobile"));
      else updateScoreCloneText(mobile, total, classification);

      var cta = card.querySelector(".see-plans-button");
      if (!cta) return;
      var desktop = card.querySelector(".cre-t-177-score-desktop");
      if (!desktop) insertHtmlBefore(cta, buildScoreCloneHtml(total, classification, "cre-t-177-score-desktop"));
      else updateScoreCloneText(desktop, total, classification);
    }

    /* ===== first bullet (mobile only, before CTA) ===== */
    function getFirstBulletText(card, slug) {
      var li = card.querySelector(".plan-description-container ul li:first-child");
      if (li && li.textContent.trim()) return li.textContent.trim();
      var s = PARTNER_STATIC[normalizeSlug(slug)];
      return s ? s.firstBullet : "";
    }

    function ensureFirstBulletElement(card, slug) {
      var cta = card.querySelector(".see-plans-button");
      if (!cta) return;
      var text = getFirstBulletText(card, slug);
      if (!text) return;

      var el = card.querySelector(".cre-t-177-first-bullet");
      if (!el) insertHtmlBefore(cta, '<div class="cre-t-177-first-bullet">' + text + "</div>");
      else if (el.textContent !== text) el.textContent = text;
    }

    /* ===== Best Overall ===== */
    function getBestOverallCard() {
      return document.querySelector('[data-unique="best-overall"] > [data-unique^="outbound-partner-clicks-"]')
        || document.querySelector('.plan-repeater[data-unique="comparison-table"] > [data-unique^="outbound-partner-clicks-"]:has(.best-overall-bubble)');
    }

    function syncBestOverall() {
      var best = getBestOverallCard();
      if (!best) return;
      var source = getPartnerCard(partnerRatingData[0].slug);
      if (!source) return;

      ["plan-col-1", "plan-col-2"].forEach(function (cls) {
        var dst = best.querySelector("." + cls);
        var src = source.querySelector("." + cls);
        if (dst && src && dst.innerHTML !== src.innerHTML) dst.innerHTML = src.innerHTML;
      });

      // rating bar sits outside the columns
      var dstBar = best.querySelector(".rating-bar");
      var srcBar = source.querySelector(".rating-bar");
      if (dstBar && srcBar && dstBar.innerHTML !== srcBar.innerHTML) dstBar.innerHTML = srcBar.innerHTML;

      var du = dataUniqueFor(source);
      if (du && dataUniqueFor(best) !== du) best.setAttribute("data-unique", du);

      applyScorecardText(best, partnerRatingData[0].total, partnerRatingData[0].classification);
    }

    /* ===== Spot override: rewrites native Lemonade card. Safe to repeat. ===== */
    function applyPartnerOverride() {
      var targetKey = normalizeSlug(RANK1_PARTNER);
      var map = getCardsBySlug();
      if (map[targetKey]) return; // target already native or already applied

      var donorKey = targetKey === "spot" ? "lemonade" : "spot";
      var card = map[donorKey];
      if (!card) return;

      var d = PARTNER_STATIC[targetKey];

      var logo = card.querySelector(".provider-logo");
      if (logo) {
        logo.setAttribute("src", d.logoSrc);
        logo.setAttribute("alt", d.logoAlt);
        if (d.logoSrcset) logo.setAttribute("srcset", d.logoSrcset);
        else logo.removeAttribute("srcset");
        logo.removeAttribute("data-lazy-srcset");
      }

      var link = card.querySelector(".provider-link");
      if (link) link.setAttribute("href", d.href);

      var cta = card.querySelector(".see-plans-button");
      if (cta) cta.setAttribute("href", d.href);

      var po = card.querySelector(".cre-t-143-price-original-hidden");
      var pd = card.querySelector(".cre-t-143-discounted-price");
      if (po) po.textContent = d.priceOriginal;
      if (pd) pd.textContent = d.priceDiscounted;

      var swf = card.querySelector(".SWF173-price");
      if (swf) {
        swf.setAttribute("data-price", d.priceDiscounted);
        var amt = swf.querySelector(".SWF173-amount");
        if (amt && amt.firstChild && amt.firstChild.nodeType === 3) {
          amt.firstChild.nodeValue = d.priceDiscounted.replace("/mo", "");
        }
      }

      var desc = card.querySelector(".plan-description-container .ct-text-block");
      if (desc) desc.innerHTML = d.descriptionHtml;

      var bar = card.querySelector(".rating-bar");
      if (bar) bar.innerHTML = d.ratingBarHtml;

      // remove stale clones/bullet so they rebuild from the new partner's content
      Array.prototype.forEach.call(
        card.querySelectorAll(".cre-t-177-score-mobile, .cre-t-177-score-desktop, .cre-t-177-first-bullet"),
        function (n) { n.remove(); }
      );

      card.setAttribute("data-unique", d.dataUnique);
    }

    /* ===== plan numbers ===== */
    function updatePlanNumbers() {
      getSlotCards().forEach(function (card, i) {
        var el = card.querySelector(".plan-number");
        if (el && el.textContent.trim() !== String(i + 1)) el.textContent = String(i + 1);
      });
    }

    function collapseBack() {
      var link = getReadMoreLink();
      if (autoExpanded && !autoCollapsed && link && link.textContent.trim() === "Show Less") {
        autoCollapsed = true;
        link.click();
        scheduleVerify();
      }
    }

    /* ===== main pass ===== */
    function runFullPass(isInitial) {
      document.body.classList.add(defaultClass);
      if (!getContainers().length) return false;

      // initial phase: re-expand every time the count is short (a re-render may have reset it)
      if (isInitial && getSlotCards().length < EXPECTED_CARDS) {
        stableTicks = 0;
        var link = getReadMoreLink();
        if (link && link.textContent.trim() === "Show More" && Date.now() - lastExpandClick > 800) {
          lastExpandClick = Date.now();
          autoExpanded = true;
          link.click(); // no return: process whatever cards exist right now
        }
      }

      applyPartnerOverride();
      applyRankOrder();
      applyAllScorecardText();

      partnerRatingData.forEach(function (d) {
        var card = getPartnerCard(d.slug);
        if (card) {
          ensureScoreClones(card, d.total, d.classification);
          ensureFirstBulletElement(card, d.slug);
        }
      });

      updatePlanNumbers();
      syncBestOverall();

      var complete = getSlotCards().length >= EXPECTED_CARDS;
      if (isInitial) stableTicks = complete ? stableTicks + 1 : 0;
      return complete;
    }

    /* ===== verify / repair (tolerates partial card counts) ===== */
    function isEverythingCorrect() {
      var slots = getSlotCards();
      if (!slots.length) return false;

      var present = slots.map(function (c) { return normalizeSlug(dataUniqueFor(c)); });
      var desired = desiredSlugOrder().filter(function (s) { return present.indexOf(s) !== -1; });
      for (var i = 0; i < present.length; i++) {
        if (present[i] !== desired[i]) return false;
      }

      if (present.indexOf(normalizeSlug(RANK1_PARTNER)) === -1) return false;

      for (var j = 0; j < slots.length; j++) {
        if (!slots[j].querySelector(".cre-t-177-score-mobile")) return false;
        if (!slots[j].querySelector(".cre-t-177-score-desktop")) return false;
        if (!slots[j].querySelector(".cre-t-177-first-bullet")) return false;
        var n = slots[j].querySelector(".plan-number");
        if (n && n.textContent.trim() !== String(j + 1)) return false;
      }

      var best = getBestOverallCard();
      if (best) {
        if (!best.querySelector(".cre-t-177-score-desktop")) return false;
        if (normalizeSlug(dataUniqueFor(best)) !== desiredSlugOrder()[0]) return false;
      }
      return true;
    }

    function verifyAndRepair() {
      if (!isEverythingCorrect()) runFullPass(false); // never auto-clicks
    }

    function scheduleVerify() {
      setTimeout(verifyAndRepair, 400);
      setTimeout(verifyAndRepair, 1000);
      setTimeout(verifyAndRepair, 1800);
    }

    function initNativeToggleListener() {
      live(".oxy-read-more-link", "click", function (e) {
        if (!e.isTrusted) return; // ignore our own auto-click
        scheduleVerify();
      });
    }

    /* ===== init ===== */
    function init() {
      if (document.body.classList.contains(variation_name)) return;
      document.body.classList.add(variation_name);

      if (!window.cre_177_listenerAdded) {
        window.cre_177_listenerAdded = true;


        initNativeToggleListener();

        var tries = 0;
        listenerInterval = setInterval(function () {
          tries++;
          runFullPass(true);
          // done only after 10 cards held for ~1.5s (6 ticks), or after the 15s cap
          if (stableTicks >= 6 || tries > 60) {
            clearInterval(listenerInterval);
            collapseBack();
          }
        }, 250);
      }

    }

    waitForElement('.plan-repeater[data-unique="comparison-table"]', init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();