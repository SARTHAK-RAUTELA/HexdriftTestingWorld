(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = 'AFP_52';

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

    function renameJoinLink() {
      var join = document.querySelector('.afp-nav__item ul.afp-nav__sub-nav [href="/membership/explore-membership/join"]');
      if (join) join.innerText = 'Explore AFP Membership';
    }

    function moveBenefitsLink() {
      var benefitsLink = document.querySelector('.afp-nav__item ul.afp-nav__sub-nav [href="/membership/explore-membership/benefits"]');
      var resourcesTitle = document.querySelector('.afp-nav__item .afp-nav__sub-nav [href="/membership/member-resources"]');
      if (!benefitsLink || !resourcesTitle) return;

      var memberbenefit = benefitsLink.closest('.afp-nav__item');
      var memberresources = resourcesTitle.closest('.afp-nav__item');
      var resourcesList = memberresources ? memberresources.querySelector('ul') : null;
      if (!memberbenefit || !resourcesList) return;

      benefitsLink.innerText = 'Member Benefits';
      resourcesList.insertAdjacentElement('afterbegin', memberbenefit);
    }
    function benefitsPageChanges() {
      waitForElement('.page-title.interior-hero-heading', function () {
        document.querySelector('.page-title.interior-hero-heading').innerText = 'Explore Your AFP Member Benefits';
      });

      waitForElement('.main-content>div:first-child p>span', function () {
        document.querySelector('.main-content>div:first-child p>span').innerText =
          'Make the most of your membership with access to professional learning, research, practical tools and a community of treasury and finance professionals.';
      });
    }
    /* Variation Init */
    function init() {
      if (!document.body || document.body.classList.contains(variation_name)) return;
      document.body.classList.add(variation_name);
      renameJoinLink();
      moveBenefitsLink();
      if (window.location.pathname == '/membership/explore-membership/benefits') {
        benefitsPageChanges();
      }
      if (debug) console.log(variation_name + ' initialized');
    }

    /* Initialise variation */
    waitForElement('.afp-nav__list', init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, 'error in Test ' + variation_name);
  }
})();
