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
generatedAt: '2026-12-01T11:35:01.170Z'
});
const convertConfig = {"account_id":"10007679","project":{"id":"10007714","name":"Project #10007714","type":"web","utc_offset":"-18000","domains":[{"tld":"petinsurancegurus.com","hosts":["petinsurancegurus.com"]},{"tld":"kinsta.cloud","hosts":["stg-petinsurancerebuild-staging.kinsta.cloud","petinsurancepluginupdate.kinsta.cloud"]}],"global_javascript":function(convertContext){ 
// Cro Mode (QA Test cookie)
(function() {
    // Utility Functions
    function setCookie(name, value, options = {}) {
        let {
            duration,
            domain,
            sameSite = "Lax"
        } = options;
        domain = domain || window.location.hostname.split(".").slice(-2).join(".");
        let expires = "";
        if (duration) {
            let date = new Date();
            date.setTime(date.getTime() + duration * 60 * 60 * 1000);
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = `${name}=${value}; Path=/; Domain=${domain}; SameSite=${sameSite}${expires}`;
    }

    function getCookie(name) {
        let nameEQ = name + "=";
        let ca = document.cookie.split(";");
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) == " ") c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    }
    // Extract QA mode logic
    function enableQAMode(mode) {
        if (mode === "qa") {
            console.log(`CRO Mode enabled: ${mode}`);
            setCookie("cro_mode", mode, {
                duration: 1,
            });
        } else {
            //console.log('CRO Mode disabled');
            setCookie("cro_mode", "", {
                duration: -1,
            });
        }
    }
    // Initialize CRO Mode
    function initCROMode() {
        const urlParams = new URLSearchParams(window.location.search);
        let mode = urlParams.get("cro_mode") || getCookie("cro_mode");
        if (mode === "qa") {
            enableQAMode(mode);
            //console.log("QA Mode Active");
            // Place any QA mode specific logic here
        } else {
            enableQAMode("");
        }
    }
    initCROMode();
})();

//The following code has been added to the site for custom activities of the test, setting data attributes on the page body for developer events and A/B testing
(function() {
    try {
        var debug = 1;

        /**
         * setup Team
         */
        // LIBRARY FUNCTIONS
        var lib = {
            waitForElement(selector, trigger, delayInterval, delayTimeout) {
                var interval = setInterval(function() {
                    if (document && document.querySelector(selector) && document.querySelectorAll(selector).length > 0) {
                        clearInterval(interval);
                        trigger();
                    }
                }, delayInterval);
                setTimeout(function() {
                    clearInterval(interval);
                }, delayTimeout);
            },
        };

        lib.waitForElement(
            "body",
            function() {
                // The following code will help in developing the test.
                if (document && document.querySelector && document.querySelector("body")) {
                    document.querySelector("body").dataset.path = window.location.pathname;
                }
            },
            50,
            15000
        );
    } catch (e) {
        if (debug) console.log(e, "Error in Global JavaScript");
    }
})();

(function() {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "swiftGoals";

        function live(selector, event, callback, context) {
            /****Helper Functions****/
            // helper for enabling IE 8 event bindings
            function addEvent(el, type, handler) {
                if (el.attachEvent) el.attachEvent("on" + type, handler);
                else el.addEventListener(type, handler);
            }
            // matches polyfill
            this &&
                this.Element &&
                (function(ElementPrototype) {
                    ElementPrototype.matches =
                        ElementPrototype.matches ||
                        ElementPrototype.matchesSelector ||
                        ElementPrototype.webkitMatchesSelector ||
                        ElementPrototype.msMatchesSelector ||
                        function(selector) {
                            var node = this,
                                nodes = (node.parentNode || node.document).querySelectorAll(selector),
                                i = -1;
                            while (nodes[++i] && nodes[i] != node);
                            return !!nodes[i];
                        };
                })(Element.prototype);
            // live binding helper using matchesSelector
            function live(selector, event, callback, context) {
                addEvent(context || document, event, function(e) {
                    var found,
                        el = e.target || e.srcElement;
                    while (el && el.matches && el !== context && !(found = el.matches(selector))) el = el.parentElement;
                    if (found) callback.call(el, e);
                });
            }
            live(selector, event, callback, context);
        }

        function waitForElement(selector, trigger) {
            var interval = setInterval(function() {
                if (document && document.querySelector(selector) && document.querySelectorAll(selector).length > 0) {
                    clearInterval(interval);
                    trigger();
                }
            }, 50);
            setTimeout(function() {
                clearInterval(interval);
            }, 15000);
        }

        function pushConvertGoal(goalId) {
            window._conv_q = window._conv_q || [];
            _conv_q.push(["triggerConversion", goalId]);
        }

        function CustomGoals() {
            // Outbound Partner Clicks - All Sources
            live("body .rt-aff-link", "mousedown", function() {
                console.log("Outbound Partner Clicks - All Sources click");
                pushConvertGoal("100034508");
            });

            // Outbound Partner Clicks - All “Visit Site” Buttons
            live('.rt-aff-link[data-unique="outbound-partner-see-plans-button"]', "mousedown", function() {
                console.log("Outbound Partner Clicks - All “Visit Site” Buttons click");
                pushConvertGoal("100034509");
            });

            // Outbound Partner Clicks - All Partner Logos
            live('.rt-aff-link[data-unique="outbound-partner-clicks-all-partner-logos"]', "mousedown", function() {
                console.log("Outbound Partner Clicks - All Partner Logos click");
                pushConvertGoal("100034510");
            });

            // Outbound Partner Clicks - All Body Text Links
            live(".gb-container .gb-inside-container p a:not(.shortcode-tooltip)", "mousedown", function() {
                console.log("Outbound Partner Clicks - All Body Text Links");
                pushConvertGoal("100034511");
            });

            // Outbound Partner Clicks - All Lemonade
            live('[data-unique="outbound-partner-clicks-Lemonade-Listing-Only"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - All Lemonade");
                pushConvertGoal("100034512");
            });

            // Outbound Partner Clicks - Lemonade Top Listing Only
            live('[data-unique="comparison-table"] [data-unique="outbound-partner-clicks-Lemonade-Listing-Only"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - Lemonade Top Listing Only");
                pushConvertGoal("100034513");
            });

            // Outbound Partner Clicks - Lemonade Bottom Listing Only
            live('[data-unique="best-overall"] [data-unique="outbound-partner-clicks-Lemonade-Listing-Only"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - Lemonade Bottom Listing Only");
                pushConvertGoal("100034514");
            });

            // Outbound Partner Clicks - All Fetch
            live('[data-unique="outbound-partner-clicks-Fetch-Listing-Only"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - All Fetch");
                pushConvertGoal("100034515");
            });

            // Outbound Partner Clicks - All ASPCA
            live('[data-unique="outbound-partner-clicks-ASPCA-Listing-Only"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - All ASPCA");
                pushConvertGoal("100034516");
            });

            // Outbound Partner Clicks - Pumpkin
            live('[data-unique="outbound-partner-clicks-Pumpkin-Listing-Only"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - Pumpkin");
                pushConvertGoal("100034517");
            });

            // Outbound Partner Clicks - All Embrace
            live('[data-unique="outbound-partner-clicks-Embrace-Listing-Only"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - All Embrace");
                pushConvertGoal("100034518");
            });

            // Outbound Partner Clicks - All Figo
            live('[data-unique="outbound-partner-clicks-Figo-Listing-Only"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - All Figo");
                pushConvertGoal("100034519");
            });

            // Outbound Partner Clicks - All Odie
            live('[data-unique="outbound-partner-clicks-Odie-Listing-Only"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - All Odie");
                pushConvertGoal("100034520");
            });

            // Outbound Partner Clicks - All Trupanion
            live('[data-unique="outbound-partner-clicks-Trupanion-Listing-Only"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - All Trupanion");
                pushConvertGoal("100034521");
            });

             // Outbound Partner Clicks - All liberty Mutual
            live('[data-unique*="Liberty"][data-unique*="Mutual"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - All Liberty Mutual");
                pushConvertGoal("100037587");
            });
             // Outbound Partner Clicks - All AKC
            live('[data-unique="outbound-partner-clicks-AKC-Listing-Only"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - All AKC");
                pushConvertGoal("100037588");
            });

            // Outbound Partner Clicks - All Pet Secure
            live('[data-unique="outbound-partner-clicks-Pet-Secure-Listing-Only"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - Pet Secure");
                pushConvertGoal("100035145");
            });

            // Outbound Partner Clicks - All Pets Plus Us
            live('[data-unique="outbound-partner-clicks-Pets-Plus-Us-Listing-Only"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - Pet Plus us");
                pushConvertGoal("100035146");
            });

            // Outbound Partner Clicks - All Furkin
            live('[data-unique="outbound-partner-clicks-Furkin-Listing-Only"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - All Furkin");
                pushConvertGoal("100035147");
            });

            // Outbound Partner Clicks - Fetch Top Listing Only
            live('[data-unique="comparison-table"] [data-unique="outbound-partner-clicks-Fetch-Listing-Only"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - Fetch Top Listing Only");
                pushConvertGoal("100035148");
            });

            // Outbound Partner Clicks - Fetch bottom Listing Only
            live('[data-unique="best-overall"] [data-unique="outbound-partner-clicks-Fetch-Listing-Only"] .rt-aff-link', "mousedown", function() {
                console.log("Outbound Partner Clicks - Fetch bottom Listing Only");
                pushConvertGoal("100035149");
            });
        }

        waitForElement("body", function() {
            console.log("body found goals added");
            if (!window.TheSwiftestGoalsAdded) {
                CustomGoals();
                window.TheSwiftestGoalsAdded = true;
            }
        });
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();

(function() {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "swf47CustomActivation";

        let options = {
            isActive: false, // Initial state
        };

        function initTest() {
            if (options.isActive) return;

            // Wait for element helper
            function waitForElement(selector, callback, delayInterval = 50, delayTimeout = 15000) {
                const startTime = Date.now();
                const interval = setInterval(() => {
                    const el = document.querySelector(selector);
                    if (el) {
                        clearInterval(interval);
                        callback(el);
                    } else if (Date.now() - startTime > delayTimeout) {
                        clearInterval(interval);
                        console.warn(`${selector} not found after waiting ${delayTimeout}ms`);
                    }
                }, delayInterval);
            }

            function activate() {
                if (!window.experiment47AlreadyActivated) {
                    window.experiment47AlreadyActivated = true;
                    window.test_47_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100049081"]);
                }
            }

            // Define your callback activation function
            function activateTest() {
                if (observer) observer.disconnect();
                options.isActive = true;
                activate();
            }

            let observer = null;
            waitForElement("#content-section", function(target) {
                observer = new IntersectionObserver(
                    function(entries) {
                        entries.forEach(function(entry) {
                            if (entry.isIntersecting) {
                                activateTest();
                            }
                        });
                    }, {
                        root: null,
                        threshold: 0.1,
                    }
                );

                observer.observe(target);
            });
        }

        initTest();
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();

(function() {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "swf44CustomActivation";

        let options = {
            isActive: false, // Initial state
        };

        function createExitIntent(userOptions = {}) {
            // --- 1. CONFIGURATION & VALIDATION ---
            // Default settings provide a baseline for behavior.
            const DEFAULT_CONFIG = {
                scrollSensitivity: 0.3,
                scrollVelocityThreshold: 1.5,
                veolocityFeature: true,
                inactivityTimeout: 15000,
                fireOnce: true,
                callback: () => {},
                conditions: {
                    mouseLeave: window.innerWidth < 768 ? false : true,
                    scrollUp: window.innerWidth < 768 ? true : false,
                    inactivity: window.innerWidth < 768 ? true : false,
                },
            };

            // Validation rules ensure that the configuration values are within a reasonable range.
            const VALIDATION_RULES = {
                scrollSensitivity: {
                    min: 0.1,
                    max: 1.0,
                },
                scrollVelocityThreshold: {
                    min: 0.1,
                    max: 10.0,
                },
                inactivityTimeout: {
                    min: 1000,
                    max: 300000,
                },
            };

            // Merge user options with defaults
            const config = {
                ...DEFAULT_CONFIG,
                ...userOptions,
                conditions: {
                    ...DEFAULT_CONFIG.conditions,
                    ...(userOptions.conditions || {}),
                },
            };

            // Validate config values
            Object.entries(VALIDATION_RULES).forEach(([key, {
                min,
                max
            }]) => {
                const value = config[key];
                if (value < min || value > max) {
                    throw new Error(`${key} must be between ${min} and ${max}.`);
                }
            });
            if (typeof config.callback !== "function") {
                throw new Error("Callback must be a function.");
            }

            // --- 2. STATE MANAGEMENT ---
            // State is managed within this closure, avoiding `this`.
            let state = {
                isTriggered: false,
                lastScrollTop: window.scrollY || document.documentElement.scrollTop,
                lastScrollTime: Date.now(),
                inactivityTimer: null,
            };

            const throttle = (func, wait) => {
                let inThrottle;
                return function(...args) {
                    if (!inThrottle) {
                        func.apply(this, args);
                        inThrottle = true;
                        setTimeout(() => (inThrottle = false), wait);
                    }
                };
            };

            const debounce = (func, wait) => {
                let timeout;
                return function(...args) {
                    clearTimeout(timeout);
                    timeout = setTimeout(() => func.apply(this, args), wait);
                };
            };

            // --- 4. CORE LOGIC & EVENT HANDLERS ---

            const triggerExitIntent = (triggerType) => {
                if (config.fireOnce && state.isTriggered) {
                    return;
                }
                state.isTriggered = true;

                try {
                    config.callback();
                } catch (error) {
                    console.error("ExitIntent callback error:", error);
                }

                console.log(`Exit Intent Triggered: ${triggerType}`);

                if (config.fireOnce) {
                    destroy(); // Automatically clean up if set to fire once.
                }
            };

            // --- Specific Event Handlers ---

            const handleMouseLeave = (event) => {
                // Check if the mouse is near the top of the page (e.g., 50px from the top)
                if (event.clientY <= 50) {
                    triggerExitIntent("Mouse Leave");
                }
            };

            const handleScroll = () => {
                const currentScrollTop = window.scrollY || document.documentElement.scrollTop;
                const now = Date.now();

                // We only care about upward scrolls.
                if (currentScrollTop >= state.lastScrollTop) {
                    state.lastScrollTop = Math.max(0, currentScrollTop);
                    state.lastScrollTime = now;
                    return;
                }

                const scrollDistance = state.lastScrollTop - currentScrollTop;
                const timeDiff = now - state.lastScrollTime;
                const distanceThreshold = document.documentElement.clientHeight * config.scrollSensitivity;

                if (scrollDistance >= distanceThreshold) {
                    if (config.veolocityFeature) {
                        const velocity = timeDiff > 0 ? scrollDistance / timeDiff : 0;
                        if (velocity >= config.scrollVelocityThreshold) {
                            triggerExitIntent(`Rapid Scroll Up (${velocity.toFixed(2)} px/ms)`);
                        }
                    } else {
                        triggerExitIntent("Scroll Up threshold");
                    }
                }

                state.lastScrollTop = Math.max(0, currentScrollTop);
                state.lastScrollTime = now;
            };

            const resetInactivityTimer = () => {
                if (state.inactivityTimer) clearTimeout(state.inactivityTimer);
                state.inactivityTimer = setTimeout(() => {
                    triggerExitIntent("Inactivity");
                }, config.inactivityTimeout);
            };

            // Create performance-optimized versions of handlers.
            const throttledScrollHandler = throttle(handleScroll, 200);
            const debouncedInactivityHandler = debounce(resetInactivityTimer, 150);

            const debouncedMouseLeaveHandler = debounce(handleMouseLeave, 200);

            // --- 5. LIFECYCLE MANAGEMENT (SETUP & TEARDOWN) ---
            const activeListeners = [];

            const addListener = (el, evt, fn, opts) => {
                el.addEventListener(evt, fn, opts);
                activeListeners.push([el, evt, fn, opts]);
            };

            const attachEventListeners = () => {
                if (config.conditions.mouseLeave) addListener(document, "mousemove", debouncedMouseLeaveHandler);
                if (config.conditions.scrollUp)
                    addListener(window, "scroll", throttledScrollHandler, {
                        passive: true,
                    });
                if (config.conditions.inactivity) {
                    resetInactivityTimer();
                    ["mousemove", "keydown", "touchstart", "scroll"].forEach((e) =>
                        addListener(window, e, debouncedInactivityHandler, {
                            passive: true,
                        })
                    );
                }
            };

            /**
             * Public method to clean up all timers and event listeners.
             */
            const destroy = () => {
                console.log("Disabling ExitIntent listeners...");
                activeListeners.forEach(([element, event, handler, options]) => {
                    element.removeEventListener(event, handler, options);
                });
                activeListeners.length = 0; // Clear the array.

                if (state.inactivityTimer) {
                    clearTimeout(state.inactivityTimer);
                    state.inactivityTimer = null;
                }
                console.log("ExitIntent instance destroyed.");
            };

            // --- 6. INITIALIZATION & PUBLIC API ---
            attachEventListeners();

            // Return the public API, which includes the destroy method.
            return {
                destroy,
            };
        }

        function initTest() {
            if (options.isActive) return;

            // Wait for element helper
            function waitForElement(selector, callback, delayInterval = 50, delayTimeout = 15000) {
                const startTime = Date.now();
                const interval = setInterval(() => {
                    const el = document.querySelector(selector);
                    if (el) {
                        clearInterval(interval);
                        callback(el);
                    } else if (Date.now() - startTime > delayTimeout) {
                        clearInterval(interval);
                        console.warn(`${selector} not found after waiting ${delayTimeout}ms`);
                    }
                }, delayInterval);
            }

            function activate() {
                if (!window.experiment44AlreadyActivated) {
                    window.experiment44AlreadyActivated = true;
                    window.test_44_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100049448"]);
                }
            }

            // Define your callback activation function
            function activateTest() {
                options.isActive = true;
                activate();
            }

            waitForElement(
                "html body",
                function() {
                    createExitIntent({
                        scrollSensitivity: 0.3,
                        scrollVelocityThreshold: 1.5,
                        inactivityTimeout: 15000,
                        fireOnce: true,
                        callback: function() {
                            //console.log("Exit Intent Detected! This will fire every time.");
                            activateTest();
                        },
                    });
                },
                25,
                25000
            );
        }

        initTest();
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();




(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "Variation Name";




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

    function init() {
     if(sessionStorage.getItem('swf-first-visit')){
        // window.cre_t_81_activated = 0;
        return;
     }
       sessionStorage.setItem('swf-first-visit', 'true');

     if(window.cre_t_81_activated) return;
        // window.cre_t_81_activated = 1;
        // window._conv_q = window._conv_q || [];
        // window._conv_q.push(["executeExperiment", "100051126"]);
    }


    waitForElement("body", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();





(function () {
  try {
    /* main variables */
    var debug = 1;
    var variation_name = "swift100customActivation";


   

    /* all Pure helper functions */

    function setCookie(name, value, days) {
  let expires = "";
  if (days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    expires = "; expires=" + date.toUTCString();
  }
  document.cookie = name + "=" + value + expires + "; path=/";
}

function getCookie(name) {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? match[2] : null;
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


    function init() {
        if (document.body.classList.contains('swf-landing-first-visit')) return;
        setTimeout(() => {
       
        const path = window.location.href; 
             const isFirstVisit = getCookie('ifso_visit_counts');
        if (parseInt(isFirstVisit) === 1  &&  path.includes('breed') && path.includes('home') && document.referrer.includes('google')) {
           document.body.classList.add('swf-landing-first-visit');
           setCookie('swf-landing-first-visit', 'true', 30);
        }
        },1000)
    }

     function debounce(func, timeout = 1000) {
      let timer;
      return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          func.apply(this, args);
        }, timeout);
      };
    }

   function observeTextChange(target, callback, delay = 250) {
      const element = typeof target === "string" ? document.querySelector(target) : target;

      if (!element) {
        return null;
      }

      let lastText = element.textContent;
      let debounceTimer = null;

      const observer = new MutationObserver(() => {
        const newText = element.textContent;

        if (newText === lastText) return;

        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          callback(newText, lastText);
          lastText = newText;
        }, delay);
      });

      observer.observe(element, {
        childList: true,
        characterData: true,
        subtree: true,
      });

      return observer;
    }


    waitForElement('#breed-select',function(){
         if(!window.cre_t_100_global){
        window.cre_t_100_global = true;
        observeTextChange("#breed-select", function(){
            console.log('test 100 activated');
           if(getCookie('swf-landing-first-visit') !== 'true'){
             if(document.querySelector('#breed-select').textContent.includes('All Breeds​')){
                return;
               }
               if(document.querySelector('.cre-t-81')) return;
               if(window.cre_t_100_activated) return;
                window.cre_t_100_activated = 1;
                window._conv_q = window._conv_q || [];
                window._conv_q.push(["executeExperiment", "100051236"]);
           }
        });
    }
    },50,15000);

   

    
    /* Initialise variation */
    waitForElement("body", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();


(function () {
  try {
    /* main variables */
    var debug = 1;
    var variation_name = "swf101CustomActivation";

    let options = {
      isActive: false, // Initial state
    };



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

   function debounce(func, timeout = 300) {
  let timer;
  return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
          func.apply(this, args);
      }, timeout);
  };
}

function observeSelector(selector, callback, options = {}) {
  const document = options.document || window.document;
  const processed = new Map();

  if (options.timeout || options.onTimeout) {
      throw `observeSelector options \`timeout\` and \`onTimeout\` are not yet implemented.`;
  }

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
          const elements = elParent.querySelectorAll(selector);
          elements.forEach((el) => processElement(el));
      }
  };

  const debouncedLookForSelector = debounce(() => {
      lookForSelector();
  }, 100);

  // Initial check for the selector on page load
  lookForSelector();

  if (!isDone) {
      obs = new MutationObserver(() => {
          debouncedLookForSelector();
      });

      obs.observe(document, {
          attributes: false,
          childList: true,
          subtree: true,
      });
  }

  return done;
}

    function initTest() {
      if (options.isActive) return;

      // Wait for element helper

      function activate() {
        if (!window.experiment101AlreadyActivated) {
          window.experiment101AlreadyActivated = true;
          window.test_101_Experiment = 1;
          window._conv_q = window._conv_q || [];
          window._conv_q.push(["executeExperiment", "100051265"]);
          console.log("Test swf-101 Activated");
        }
      }

      // Define your callback activation function
      function activateTest() {
        if (observer) observer.disconnect();
        options.isActive = true;
        activate();
      }

      let observer = null;
      waitForElement(".best-overall-bubble", function (target) {
        observer = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                activateTest();
              }
            });
          },
          {
            root: null,
            threshold: 0.1,
          },
        );

        observer.observe(target);
      });
    }

    if (!window.testswf101_observer) {
      window.testswf101_observer = true;
      observeSelector(".best-overall-bubble", function(){
        initTest();
      });
      
    }
  } catch (e) {
    if (debug) console.log(e, "error in Test" + variation_name);
  }
})();



(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-115-trigger";

    /* all Pure helper functions */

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

    function goalHandler() {

    
      live('.filter-options .oxy-tabs .oxy-tab', 'mousedown', function (e) {
                   if(!window.test_115_ExperimentFired){
                    window.test_115_ExperimentFired = true;
                    window.test_115_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100051954"]);
                   }
                   
      });

     
      live('.filter-options .oxy-tabs .oxy-tab:nth-child(2)', 'mousedown', function (e) {
                    if(!window.test_115_ExperimentFired){
                    window.test_115_ExperimentFired = true;
                    window.test_115_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100051954"]);
                    }
                   
      });

      
      live('.filter-options .oxy-tabs .oxy-tab:nth-child(3)', 'mousedown', function (e) {
                     if(!window.test_115_ExperimentFired){
                    window.test_115_ExperimentFired = true;
                    window.test_115_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100051954"]);
                    }
                   
      });

     
      live('#breed-select', 'mousedown', function (e) {
        var catsTab = document.querySelector('.filter-options .oxy-tabs .oxy-tab:nth-child(2)');
        var dogsTab = document.querySelector('.filter-options .oxy-tabs .oxy-tab:nth-child(3)');
        var catsActive = catsTab && catsTab.className.includes('tab-active');
        var dogsActive = dogsTab && dogsTab.className.includes('tab-active');

        if (!catsActive && !dogsActive) return;

                    if(!window.test_115_ExperimentFired){
                    window.test_115_ExperimentFired = true;
                    window.test_115_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100051954"]);
                    }
                   
      });

      
      live('[placeholder="Enter Zip Code"]', 'mousedown', function (e) {
                 if(!window.test_115_ExperimentFired) {
                    window.test_115_ExperimentFired = true; 
                    window.test_115_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100051954"]);
                 }
                   
      });

    }

    /* Variation Init */
    function init() {
      if (!window.cre_t_115_event) {
        window.cre_t_115_event = true;
        goalHandler();
      }
    }

    /* Initialise variation */
    waitForElement("body", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();


// Swift test 111 Custom Activation
(function () {
  try {
    var debug = 1;
    var variation_name = "swf111CustomActivation";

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

    function checkAndFireTest() {
      var breedEl = document.querySelector("#breed-select");
      var zipInput = document.querySelector(".zip-textinput input.MuiInputBase-input");

      var breedValue = breedEl ? breedEl.textContent.trim() : "";
      var zipValue = zipInput ? zipInput.value.trim() : "";

      var isBreedApplied = breedValue && breedValue.toLowerCase() !== "all breeds";
      var isZipApplied = zipValue.length >= 5;

      if (isBreedApplied || isZipApplied) {
        if (!window.SWF_111_TestActivated) {
          window.SWF_111_TestActivated = true;
          // conv trigger here
           window.test_111_Experiment = 1;
           window._conv_q = window._conv_q || [];
           window._conv_q.push(["executeExperiment", "100052170"]);
          if (debug) {
            console.log("SWF111: ACTIVATED>>>>>>>>>> ");
          }
        }
      }
    }

    function eventHandler() {
       live('[role="listbox"] li', "click", function () {
                setTimeout(checkAndFireTest, 100);
            });
      live(".zip-textinput input.MuiInputBase-input", "input", checkAndFireTest);
      live(".zip-textinput input.MuiInputBase-input", "change", checkAndFireTest);
    }

    function init() {
   
if(!window.eventHandler111){
    window.eventHandler111=true;
    eventHandler();
}
     

      if (debug) {
        console.log(variation_name + " global initialized");
      }
    }

    waitForElement("#breed-select", init, 50, 15000);
  } catch (e) {
    console.log(e, "error in global.js cre-t-111");
  }
})();
},"settings":{"include_jquery":true,"include_jquery_v1":false,"disable_spa_functionality":false,"do_not_track_referral":false,"allow_crossdomain_tracking":false,"data_anonymization":true,"do_not_track":"OFF","global_privacy_control":"OFF","min_order_value":0,"max_order_value":99999,"version":"2026-12-01T10:26:21+00:00-4150","tracking_script":{"current_version":"1.7.0","latest_version":"1.7.0"},"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}},"placeholders":[],"global_javascript_placeholders":[],"integrations":{"google_analytics":{"enabled":false},"kissmetrics":{"enabled":false},"visitor_insights":{"tracking_id":null}}},"custom_domain":null},"experiences":[{"id":"100051495","name":"Test #100051495","type":"deploy","status":"active","global_js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 1;
    var variation_name = "cre-input-goal";

    /* helper library */
    var _$;
    !(function (factory) {
      _$ = factory();
    })(function () {
      var bm = function (s) {
        if (typeof s === "string") {
          this.value = Array.prototype.slice.call(document.querySelectorAll(s));
        }
        if (typeof s === "object") {
          this.value = [s];
        }
      };
      bm.prototype = {
        eq: function (n) {
          this.value = [this.value[n]];
          return this;
        },
        each: function (fn) {
          [].forEach.call(this.value, fn);
          return this;
        },
        log: function () {
          var items = [];
          for (let index = 0; index < arguments.length; index++) {
            items.push(arguments[index]);
          }
          console && console.log(variation_name, items);
        },
        addClass: function (v) {
          var a = v.split(" ");
          return this.each(function (i) {
            for (var x = 0; x < a.length; x++) {
              if (i.classList) {
                i.classList.add(a[x]);
              } else {
                i.className += " " + a[x];
              }
            }
          });
        },
        waitForElement: function (selector, trigger, delayInterval, delayTimeout) {
          var interval = setInterval(function () {
            if (_$(selector).value.length) {
              clearInterval(interval);
              trigger();
            }
          }, delayInterval);
          setTimeout(function () {
            clearInterval(interval);
          }, delayTimeout);
        },
      };
      return function (selector) {
        return new bm(selector);
      };
    });

    var helper = _$();

    /* Variation Init */
    function init() {
      _$("body").addClass(variation_name);

      setTimeout(function () {
        document.querySelector('.additional-filters [placeholder="Enter Zip Code"]').addEventListener("input", function () {
          setTimeout(function () {
            if (document.querySelector('.additional-filters [placeholder="Enter Zip Code"]').value.length >= 5) {
              window._conv_q = window._conv_q || [];
              _conv_q.push(["triggerConversion", "100037212"]);
            }
          }, 250);
        });
      }, 5000);
    }

    /* Initialise variation */
    helper.waitForElement("body", init, 50, 5000);
  } catch (e) {
    if (debug) console.log(e, "error in Test" + variation_name);
  }
})();
},"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":11,"locations":["100010975"],"site_area":null,"audiences":[],"goals":[],"integrations":[],"variations":[{"id":"1000253942","name":"Var #1000253942","key":null,"status":"running","changes":[{"id":1000148413,"type":"customCode","data":{"css":"h1.ct-headline.home-heading {\n    display: none;\n}","js":function(convertContext){ 
(function() {
  const script = document.createElement('script');
// script.src = "https://v2.crocdn.com/renters_insurance_gurus/SWF68/v1.js";
script.src = "https://v2.crocdn.com/SwiftTest/swf-85-v1.js";
// script.src = "https://d27c6j8064skg9.cloudfront.net/ConversionRateExpert/swiftest/swiftest-68/v1.js";
script.type = "text/javascript";
document.head.appendChild(script);
})();
}}},{"id":1000148414,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}}],"traffic_allocation":100}]},{"id":"100052548","name":"Test #100052548","type":"deploy","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100011659"],"site_area":null,"audiences":["10008178"],"goals":[],"integrations":[],"variations":[{"id":"1000256647","name":"Var #1000256647","key":null,"status":"running","changes":[{"id":1000152317,"type":"customCode","data":{"css":"html body.cre-t-123 .page-description ul {\r\n    opacity: 0;\r\n    visibility: hidden;\r\n}\r\n\r\nhtml body .cre-t-123-container {\r\n    opacity: 0;\r\n    visibility: hidden;\r\n}\r\n\r\nhtml body .cre-t-123-container {\r\n    display: block !important;\r\n    visibility: visible;\r\n    animation: cre-t-123-fade-in 0.4s ease forwards;\r\n    margin-top: 30px;\r\n}\r\n\r\nhtml body.cre-t-123 .page-description ul {\r\n    display: none;\r\n}\r\n\r\n@keyframes cre-t-123-fade-in {\r\n    from {\r\n        opacity: 0;\r\n    }\r\n\r\n    to {\r\n        opacity: 1;\r\n    }\r\n}\r\n\r\nhtml body .cre-t-123-wrapper {\r\n    border-radius: 10px;\r\n    background: #fef3d1;\r\n    width: 100%;\r\n    padding: 25px 33px;\r\n    display: flex;\r\n    gap: 9px;\r\n    position: relative;\r\n}\r\n\r\nhtml body .cre-t-123-hero-title {\r\n    color: #000;\r\n    font-family: inherit;\r\n    font-size: 18px;\r\n    font-style: normal;\r\n    font-weight: 600;\r\n    line-height: 24px;\r\n}\r\n\r\nhtml body .cre-t-123-subheader-title {\r\n    color: #000;\r\n    font-family: inherit;\r\n    font-size: 16px;\r\n    font-style: normal;\r\n    font-weight: 400;\r\n    line-height: 24px;\r\n    padding-right: 40px;\r\n    margin-top: 7.41px;\r\n}\r\n\r\nhtml body .cre-t-123-subheader-title span {\r\n    font-weight: 600;\r\n}\r\n\r\nhtml body .cre-t-123-icon {\r\n    width: 19px;\r\n    height: 19px;\r\n    margin-top: 2px;\r\n}\r\n\r\nhtml body .cre-t-123-close-icon {\r\n    position: absolute;\r\n    right: 19px;\r\n    top: 18px;\r\n    cursor: pointer;\r\n}\r\n\r\nhtml body .cre-t-123-subheader-title span {\r\n    font-weight: 600;\r\n}\r\n\r\n@media screen and (max-width: 767px) {\r\n    html body .cre-t-123-wrapper {\r\n        padding: 25px 20px;\r\n    }\r\n\r\n    html body .cre-t-123-icon {\r\n        margin-top: 2px;\r\n        width: 17px;\r\n        height: 17px;\r\n    }\r\n\r\n    html body .cre-t-123-hero-title {\r\n        font-size: 16px;\r\n    }\r\n\r\n    html body .cre-t-123-subheader-title {\r\n        padding-right: 10px;\r\n    }\r\n}\r\n\r\nhtml body .cre-t-123-icon svg {\r\n    overflow: visible;\r\n}\r\n\r\n@media screen and (max-width: 767px) {\r\n    html body .cre-t-123-close-icon {\r\n        right: 10px;\r\n        top: 10px;\r\n        display: flex;\r\n    }\r\n}\r\n\r\n@media screen and (max-width: 500px) {\r\n\r\n    html body .cre-t-123-close-icon svg {\r\n        width: 12px;\r\n        height: 12px;\r\n    }\r\n}\r\n\r\nhtml body.cre-t-123 .plan-repeater div.rating-bar{\r\n    display: flex !important;\r\n}","js":function(convertContext){ 
(function() {
  try {
    /* main variables */
    var debug=1;
    var variation_name="cre-t-123";
    var cookie_name="cre-t-123-cookie";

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

    function getCookie(cname) {
      var name=cname+"=";
      var ca=document.cookie.split(";");
      for(var i=0;i<ca.length;i++) {
        var c=ca[i];
        while(c.charAt(0)==" ") c=c.substring(1);
        if(c.indexOf(name)!=-1) return c.substring(name.length,c.length);
      }
      return "";
    }

    function setBmCookie() {
      document.cookie=cookie_name+"=cre-t-123-variation; path=/";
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

    function getQueryVariable(name) {
      var query=window.location.search.substring(1);
      var vars=query.split("&");

      for(var i=0;i<vars.length;i++) {
        var pair=vars[i].split("=");

        if(decodeURIComponent(pair[0])===name) {
          return pair[1]? decodeURIComponent(pair[1].replace(/\+/g," ")):"";
        }
      }

      return "";
    }

    function addElement() {
      var updateName=getQueryVariable("insurer")||"Colonial Penn";

      var html=`<div class="cre-t-123-container" style="display: none;">
        <div class="cre-t-123-wrapper">
          <div class="cre-t-123-close-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1.4 14L0 12.6L5.6 7L0 1.4L1.4 0L7 5.6L12.6 0L14 1.4L8.4 7L14 12.6L12.6 14L7 8.4L1.4 14Z" fill="#8C8EA0" />
            </svg>
          </div>
          <div class="cre-t-123-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19" fill="none">
              <path d="M8.75 14.25H10.25V8.5H8.75V14.25ZM10.073 6.55625C10.2295 6.40142 10.3077 6.20958 10.3077 5.98075C10.3077 5.75192 10.2303 5.56008 10.0755 5.40525C9.92067 5.25058 9.72883 5.17325 9.5 5.17325C9.27117 5.17325 9.07933 5.25058 8.9245 5.40525C8.76967 5.56008 8.69225 5.75192 8.69225 5.98075C8.69225 6.20958 8.7705 6.40142 8.927 6.55625C9.08333 6.71108 9.27433 6.7885 9.5 6.7885C9.72567 6.7885 9.91667 6.71108 10.073 6.55625ZM9.50175 19C8.18775 19 6.95267 18.7507 5.7965 18.252C4.64033 17.7533 3.63467 17.0766 2.7795 16.2218C1.92433 15.3669 1.24725 14.3617 0.74825 13.206C0.249417 12.0503 0 10.8156 0 9.50175C0 8.18775 0.249333 6.95267 0.748 5.7965C1.24667 4.64033 1.92342 3.63467 2.77825 2.7795C3.63308 1.92433 4.63833 1.24725 5.794 0.74825C6.94967 0.249417 8.18442 0 9.49825 0C10.8123 0 12.0473 0.249333 13.2035 0.748C14.3597 1.24667 15.3653 1.92342 16.2205 2.77825C17.0757 3.63308 17.7528 4.63833 18.2518 5.794C18.7506 6.94967 19 8.18442 19 9.49825C19 10.8123 18.7507 12.0473 18.252 13.2035C17.7533 14.3597 17.0766 15.3653 16.2218 16.2205C15.3669 17.0757 14.3617 17.7528 13.206 18.2518C12.0503 18.7506 10.8156 19 9.50175 19ZM9.5 17.5C11.7333 17.5 13.625 16.725 15.175 15.175C16.725 13.625 17.5 11.7333 17.5 9.5C17.5 7.26667 16.725 5.375 15.175 3.825C13.625 2.275 11.7333 1.5 9.5 1.5C7.26667 1.5 5.375 2.275 3.825 3.825C2.275 5.375 1.5 7.26667 1.5 9.5C1.5 11.7333 2.275 13.625 3.825 15.175C5.375 16.725 7.26667 17.5 9.5 17.5Z" fill="#0272E4" />
            </svg>
          </div>
          <div class="cre-t-123-content">
            <div class="cre-t-123-header">
              <div class="cre-t-123-hero-title">Looking for ${updateName}?</div>
            </div>
            <div class="cre-t-123-subheader">
              <div class="cre-t-123-subheader-title">We’ve reviewed 29 pet insurance providers to bring you the top 10—many with <span>instant online approval</span> and <span>fast claim payouts</span>. Start with our top picks below (${updateName} didn’t make the list).</div>
            </div>
          </div>
        </div>
      </div> `;

      if(!document.querySelector(".cre-t-123-container")) {
        document.querySelector(`#comparison-section .ct-section-inner-wrap [data-unique="comparison-table"]`).insertAdjacentHTML("afterbegin",html);
      }
    }

    /* Variation Init */
    function init() {
      // 1. Check if the dismiss cookie already exists. If yes, exit.
      if(getCookie(cookie_name)==="cre-t-123-variation") return;

      document.body.classList.add(variation_name);

      // Something our element remove so thats why use interval
      var addElementInterval=setInterval(function() {
        addElement();
      },250);
      setTimeout(function() {
        clearInterval(addElementInterval);
      },3000);

      if(!window.cre_t_123_event) {
        window.cre_t_123_event=true;

        // Handle Dismiss Click
        live(".cre-t-123-close-icon","click",function() {
          setBmCookie();
          document.body.classList.remove(variation_name);

          var container=document.querySelector(".cre-t-123-container");
          if(container) {
            container.remove();
          }
        });
      }
    }

    /* Init variation */
    waitForElement(`#comparison-section .ct-section-inner-wrap [data-unique="comparison-table"]`,init);
  } catch(e) {
    if(debug) console.log(e,"error in Test "+variation_name);
  }
})();
}}},{"id":1000152318,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}}],"traffic_allocation":100}]},{"id":"100052609","name":"Test #100052609","type":"deploy","status":"active","global_js":function(convertContext){ 
(function () {
    try {
        var debug = 0;
        var variation_name = "cre-t-144-Goals";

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

        if (!window.GoalsAddedTest144) {
            live('.cre-t-144-accordion_item button', 'mousedown', function () {
                console.log('click on fAq item test 144')
                window._conv_q = window._conv_q || [];
                window._conv_q.push(["triggerConversion", "100038022"]);
            })
            window.GoalsAddedTest144 = true;
        }

    } catch (e) {
        if (debug) console.log(e, "error in Test " + variation_name);
    }
})();
},"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100011709"],"site_area":null,"audiences":[],"goals":[],"integrations":[],"variations":[{"id":"1000256791","name":"Var #1000256791","key":null,"status":"running","changes":[{"id":1000152494,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000152495,"type":"customCode","data":{"css":"html body .cre-t-144-vetApprovedLink {\r\n    cursor: pointer;\r\n    color: #000000;\r\n}\r\n\r\nhtml body .cre-t-144-vetApprovedLink:hover {\r\n    background: #ffffff !important;\r\n    color: #0272E4 !important;\r\n}\r\n\r\nhtml body .cre-t-144-accordion_header {\r\n    background-color: rgba(0, 0, 0, 0);\r\n    color: #000000;\r\n    padding-top: 2rem;\r\n    padding-left: 0rem;\r\n    padding-bottom: 2rem;\r\n    padding-right: 0rem;\r\n    color: inherit;\r\n    cursor: pointer;\r\n    font-size: .7em;\r\n    letter-spacing: .1em;\r\n    transition: all var(--extras-accordion-duration);\r\n    text-transform: uppercase;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    width: 100%;\r\n    border: none;\r\n    box-shadow: none;\r\n    text-align: left;\r\n    font-family: inherit;\r\n}\r\n\r\nhtml body .cre-t-144-accordion_toggle-icon {\r\n    fill: currentColor;\r\n    font-size: 1em;\r\n    height: 1em;\r\n    width: 1em;\r\n    transition: transform var(--extras-accordion-duration), opacity calc(var(--extras-accordion-duration) \/ 2);\r\n    -webkit-transition: -webkit-transform var(--extras-accordion-duration), opacity calc(var(--extras-accordion-duration) \/ 2);\r\n}\r\n\r\nhtml body .cre-t-144-accordion_item.active .cre-t-144-accordion_header,\r\nhtml body .cre-t-144-accordion_item .cre-t-144-accordion_header:hover {\r\n    color: #0272e4 !important;\r\n}\r\n\r\n@media screen and (max-width: 1060px) and (min-width:991px) {\r\n    html body .oxy-header-left img {\r\n        width: 350px !important;\r\n    }\r\n}\r\n\r\n@media screen and (max-width: 768px) {\r\n    html body .cre-t-144-vetApprovedLink {\r\n        font-size: 14px !important;\r\n    }\r\n\r\n    html body .oxy-header-right nav li{\r\n        margin-right: 10px !important;\r\n    }\r\n}\r\n\r\n@media screen and (max-width: 370px) {\r\n    html body .oxy-header-right nav li a,\r\n    html body .cre-t-144-vetApprovedLink {\r\n        font-size: 12px !important;\r\n    }\r\n}","js":function(convertContext){ 
(function () {
  try {
    var debug = 0;
    var variation_name = "cre-t-144";

    let NewFAQ = {
      "Question": "Vets love pet insurance",
      "Answer": "Pet insurance helps veterinarians recommend the best treatment for your pet without cost becoming the deciding factor. It gives pet owners more options during emergencies and can help avoid heartbreaking financial decisions. Every pet insurance provider featured on Pet Insurance Gurus is accepted by licensed veterinarians across the U.S., so you can choose with confidence."
    }

    function scrollToEl(el) {
      var scrollHeight = document.querySelector(el).getBoundingClientRect().top;
      var top = scrollHeight - 100;
      scrollTo({ top: top, behavior: 'smooth' })
    }

    function waitForjQuery(trigger) {
      var interval = setInterval(function () {
        if (window.jQuery !== undefined) {
          clearInterval(interval);
          trigger(window.jQuery);
        }
      }, 50);
      setTimeout(function () {
        clearInterval(interval);
      }, 15000);
    }

    function generateAccordianItem() {
      let Question = NewFAQ.Question;
      let Answer = NewFAQ.Answer;

      return `<div class="cre-t-144-accordion_item oxy-pro-accordion_item">
    <button class="cre-t-144-accordion_header" aria-expanded="false">
        <span class="cre-t-144-accordion_title-area oxy-pro-accordion_title-area">
            <h4 class="cre-t-144-accordion_title oxy-pro-accordion_title">${Question}</h4>
            <span class="cre-t-144-accordion_subtitle"></span>
        </span>
        <span class="cre-t-144-accordion_icon cre-t-144-accordion_icon-animate oxy-pro-accordion_icon oxy-pro-accordion_icon-animate">
            <svg class="cre-t-144-accordion_toggle-icon oxy-pro-accordion_toggle-icon">
                <use xlink:href="#Bootstrapbootstrap-icon-plus"></use>
            </svg>
        </span>
    </button>
    <div class="cre-t-144-accordion_body oxy-pro-accordion_body">
        <div class="cre-t-144-accordion_content">
            <p>${Answer}</p>
        </div>
    </div>
</div>`
    }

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

    function addVetApprovedLink() {
      waitForElement('.oxy-site-navigation.header-nav ul li.menu-item', function () {
        let listItem = document.querySelector('.oxy-site-navigation.header-nav ul li.menu-item');
        if (!document.querySelector('.cre-t-144-vetApprovedLink')) {
          listItem.insertAdjacentHTML('beforebegin', `<li class='cre-t-144-vetApprovedLink'> Vet Approved </li>`)
        }
      })
    }

    function eventHandler() {
      live('.cre-t-144-vetApprovedLink', 'click', function () {
        scrollToEl('.cre-t-144-accordion_header');
        let NewAccordain = document.querySelector('.cre-t-144-accordion_item');
        if (NewAccordain && !NewAccordain.classList.contains('active')) {
          NewAccordain.querySelector('.cre-t-144-accordion_header').click();
        }
      })

      live('.cre-t-144-accordion_item button', 'click', function (e) {
        e.preventDefault();
        e.stopImmediatePropagation()
        var $button = jQuery(this);
        var $item = $button.closest('.cre-t-144-accordion_item');
        var $body = $item.find('.oxy-pro-accordion_body');
        var speed = 300;

        // Close any open accordion items (existing and new), excluding the current one
        jQuery('.oxy-pro-accordion_item.active').not($item[0]).each(function () {
          var $active = jQuery(this);
          if ($active.hasClass('cre-t-144-accordion_item')) {
            // New item — close directly since it has no jQuery handler
            $active.find('.oxy-pro-accordion_body').slideUp(speed);
            $active.find('.oxy-pro-accordion_header').attr('aria-expanded', 'false');
            $active.removeClass('active');
          } else {
            // Existing item — trigger its jQuery handler to close it properly
            $active.find('.oxy-pro-accordion_header').trigger('click');
          }
        });

        // Toggle current item open/closed
        $item.toggleClass('active');
        $body.slideToggle(speed);
        $button.attr('aria-expanded', function (i, val) {
          return val === 'true' ? 'false' : 'true';
        });
      })
    }

    function init() {

      document.querySelector('body').classList.add(variation_name);

      let Accordian = generateAccordianItem();
      // Insert new FAQ and add eventhandler to it
      if (!document.querySelector('.cre-t-144-accordion_item')) {
        document.querySelector('.faq-container .oxy-pro-accordion .oxy-pro-accordion_item:first-child').insertAdjacentHTML('beforebegin', Accordian)
      }

      addVetApprovedLink()

      if (!window.EventHandlerAddedTest137) {
        eventHandler()
        window.EventHandlerAddedTest137 = true;
      }

    }

    /* Initialize variation */
    waitForjQuery(function () {
      waitForElement(".faq-container .oxy-pro-accordion .oxy-pro-accordion_item:first-child", init);
    })

  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":100}]},{"id":"100053048","name":"Test #100053048","type":"deploy","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["10008729"],"site_area":null,"audiences":[],"goals":[],"integrations":[],"variations":[{"id":"1000257854","name":"Var #1000257854","key":null,"status":"running","changes":[{"id":1000153824,"type":"customCode","data":{"css":"\/* cre-t-143: reduces displayed listing prices by 13.5% *\/\n\/* The real price span is hidden (not removed) once the discounted span is inserted after it *\/\nhtml body .cre-t-143-price-original-hidden {\n  display: none;\n}","js":function(convertContext){ 
(function () {
  try {
    var debug = 0;
    var variation_name = "cre-t-143";
    var discountPercent = 0.135;
    var priceSelector = '[data-unique="comparison-table"] .plan-detail-content .ct-span:not(.cre-t-143-discounted-price)';
    var quotesEndpoint = "insurance-finder/v1/quotes";
    var optionsEndpoint = "insurance-finder/v1/options";
    var discountByProvider = {};

    /**
     * Polls the DOM until a specific element exists
     * @param {string} selector - CSS selector to watch for
     * @param {Function} trigger - Callback function to run when element is found
     * @param {number} delayInterval - Polling frequency in ms (default: 50)
     * @param {number} delayTimeout - Stop checking after this many ms (default: 15000)
     *
     * Usage Example:
     * waitForElement('.success-message', function() {
     * console.log('Element found! Running logic...');
     * });
     */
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

    function insertAfter(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;

      if (typeof html === "string") {
        element.insertAdjacentHTML("afterend", html);
      } else if (html && html.nodeType === 1) {
        element.insertAdjacentElement("afterend", html);
      }
    }

    function getPriceValue(text) {
      var match = text.trim().match(/^\$(\d+(?:\.\d+)?)\/mo$/);
      if (!match) return null;
      return parseFloat(match[1]);
    }

    function formatPriceValue(value) {
      return "$" + value.toFixed(2) + "/mo";
    }

    function getRequestUrl(resource) {
      if (typeof resource === "string") return resource;
      if (resource && typeof resource.url === "string") return resource.url;
      return "";
    }

    function isBreedSelectedInUrl() {
      var params = new URLSearchParams(window.location.search);
      var breedParam = params.get("breed");

      if (breedParam === null) return false;
      if (breedParam.trim() === "") return false;
      return true;
    }

    function isBreedSelectedInResponseData(data) {
      if (!data) return false;
      if (typeof data.breed !== "string") return false;
      if (data.breed.trim() === "") return false;
      return true;
    }

    function getProviderNameForElement(element) {
      var planBox = element.closest(".plan-box");
      if (!planBox) return null;

      var logo = planBox.querySelector(".provider-logo");
      if (!logo) return null;

      var altText = logo.getAttribute("alt");
      if (!altText) return null;

      return altText.replace(/\s*Logo\s*$/i, "").trim();
    }

    function clearDiscountMap() {
      discountByProvider = {};
    }

    function updateDiscountMapFromQuoteList(quotes) {
      if (!quotes) return;

      quotes.forEach(function (quote) {
        if (!quote.providerName) return;

        var priceValue = getPriceValue(quote.standardPlanCost);
        if (priceValue === null) return;

        var discountedValue = priceValue * (1 - discountPercent);
        discountByProvider[quote.providerName] = formatPriceValue(discountedValue);
      });
    }

    function handleQuotesResponse(response) {
      var clonedResponse = response.clone();

      clonedResponse
        .json()
        .then(function (data) {
          if (isBreedSelectedInResponseData(data)) {
            clearDiscountMap();
          } else {
            updateDiscountMapFromQuoteList(data.quotes);
          }
          syncAllPriceElements();
        })
        .catch(function () {});
    }

    function handleOptionsResponse(response) {
      var clonedResponse = response.clone();

      clonedResponse
        .json()
        .then(function (data) {
          if (isBreedSelectedInUrl()) {
            clearDiscountMap();
          } else if (data.options) {
            updateDiscountMapFromQuoteList(data.options.initialQuotes);
          }
          syncAllPriceElements();
        })
        .catch(function () {});
    }

    function patchFetchForPriceDiscount() {
      if (window.cre_t_143_fetchPatched) return;
      window.cre_t_143_fetchPatched = true;

      var originalFetch = window.fetch;

      window.fetch = function () {
        var requestArgs = arguments;
        var requestUrl = getRequestUrl(requestArgs[0]);
        var fetchPromise = originalFetch.apply(window, requestArgs);

        fetchPromise.then(function (response) {
          if (requestUrl.indexOf(quotesEndpoint) > -1) handleQuotesResponse(response);
          if (requestUrl.indexOf(optionsEndpoint) > -1) handleOptionsResponse(response);
        });

        return fetchPromise;
      };
    }

    function computeFallbackDiscountedText(priceValue) {
      if (isBreedSelectedInUrl()) return null;

      var discountedValue = priceValue * (1 - discountPercent);
      return formatPriceValue(discountedValue);
    }

    function syncPriceElement(element) {
      var priceValue = getPriceValue(element.textContent);
      if (priceValue === null) return;

      var parent = element.parentElement;
      if (!parent) return;

      var providerName = getProviderNameForElement(element);
      var discountedText = null;
      if (providerName) discountedText = discountByProvider[providerName];
      if (!discountedText) discountedText = computeFallbackDiscountedText(priceValue);

      var discountedElement = parent.querySelector(".cre-t-143-discounted-price");

      if (!discountedText) {
        if (discountedElement) discountedElement.remove();
        removeClass(element, "cre-t-143-price-original-hidden");
        return;
      }

      if (discountedElement && discountedElement.textContent === discountedText) return;

      if (discountedElement) {
        discountedElement.textContent = discountedText;
      } else {
        var discountedHTML = `<span class="ct-span cre-t-143-discounted-price">${discountedText}</span>`;
        insertAfter(element, discountedHTML);
      }

      addClass(element, "cre-t-143-price-original-hidden");
    }

    function syncAllPriceElements() {
      var priceElements = document.querySelectorAll(priceSelector);
      priceElements.forEach(function (element) {
        syncPriceElement(element);
      });
    }

    function startPriceDomObserver() {
      var debouncedSync = debounce(syncAllPriceElements, 100);
      var priceObserver = new MutationObserver(function () {
        debouncedSync();
      });

      priceObserver.observe(document.documentElement, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    }

    function init() {
      if (window.cre_t_143_priceObserverStarted) return;
      window.cre_t_143_priceObserverStarted = true;

      patchFetchForPriceDiscount();
      syncAllPriceElements();
      startPriceDomObserver();
    }

    waitForElement("body", init);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}},{"id":1000153825,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}}],"traffic_allocation":100}]},{"id":"100053060","name":"Test #100053060","type":"a\/b","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100012090"],"site_area":null,"audiences":["10006144"],"goals":["100034508"],"integrations":[],"variations":[{"id":"1000257881","name":"Var #1000257881","key":null,"status":"running","changes":[],"traffic_allocation":50},{"id":"1000257882","name":"Var #1000257882","key":null,"status":"running","changes":[{"id":1000153856,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000153855,"type":"customCode","data":{"css":"html body .plan-box .plan-details>.plan-detail-column:first-child {\r\n    display: none !important;\r\n}\r\n\r\nhtml body .plan-box .plan-details>.plan-detail-column {\r\n    width: 50%;\r\n}\r\n\r\nhtml body.SWF173 .SWF173-label {\r\n    color: #8c8ea0;\r\n    font-size: 11px;\r\n    text-transform: uppercase;\r\n    font-weight: 500;\r\n    text-align: center;\r\n    line-height: 1.1;\r\n    margin-bottom: .5rem;\r\n    font-family: Montserrat, arial, sans-serif !important;\r\n    width: 100%;\r\n    display: block;\r\n    max-width: 140px;\r\n}\r\n\r\nhtml body.SWF173 .SWF173-amount {\r\n    text-align: center;\r\n    font-weight: 700;\r\n    color: #000;\r\n    line-height: 1.1;\r\n    font-size: 20px;\r\n    font-family: Montserrat, arial, sans-serif !important;\r\n}\r\n\r\nhtml body.SWF173 .SWF173-price {\r\n    display: flex;\r\n    flex-direction: column;\r\n    gap: 1px;\r\n    margin-bottom: 12px;\r\n}\r\n\r\nhtml body.SWF173 .SWF173-amount .SWF173-mo {\r\n    text-align: center;\r\n    font-weight: 700;\r\n    color: #000;\r\n    line-height: 1.1;\r\n    font-size: 16px;\r\n    font-family: Montserrat, arial, sans-serif !important;\r\n}\r\n\r\nhtml body.SWF173 .SWF173-inner {\r\n    display: flex;\r\n    flex-direction: row;\r\n    align-items: flex-start;\r\n    gap: 2px;\r\n}\r\n\r\n\/* tooltip trigger (icon) *\/\r\nhtml body.SWF173 .SWF173-oxy-popover {\r\n    margin-top: -2.5px !important;\r\n    color: #8c8ea0;\r\n    flex: 0 0 auto;\r\n}\r\n\r\nhtml body.SWF173 .SWF173-plan-cost-tooltip {\r\n    -webkit-appearance: none;\r\n    appearance: none;\r\n    display: block;\r\n    margin: 0;\r\n    background: 0 0;\r\n    color: inherit;\r\n    position: relative;\r\n    cursor: pointer;\r\n    box-shadow: none;\r\n    border: none;\r\n    padding: 0;\r\n    font-size: 14px;\r\n    line-height: 1;\r\n}\r\n\r\nhtml body.SWF173 .SWF173-oxy-popover_marker-inner {\r\n    padding: 2px;\r\n    color: #8c8ea0;\r\n    display: flex;\r\n    flex-direction: row;\r\n    align-items: center;\r\n    position: relative;\r\n    z-index: 1;\r\n    border-radius: inherit;\r\n    transition: all .3s ease;\r\n    background: #fff;\r\n}\r\n\r\nhtml body.SWF173 .SWF173-oxy-popover_icon {\r\n    font-size: 12px;\r\n    display: flex;\r\n    pointer-events: none;\r\n    box-sizing: inherit;\r\n}\r\n\r\nhtml body.SWF173 .SWF173-oxy-popover_icon svg {\r\n    height: 1em;\r\n    width: 1em;\r\n    fill: currentColor;\r\n}\r\n\r\n\/* tooltip popup: own element in <body>, no tippy classes *\/\r\nhtml body.SWF173 .SWF173-tooltip {\r\n    position: absolute;\r\n    top: 0;\r\n    left: 0;\r\n    z-index: 9999;\r\n    width: 240px;\r\n    max-width: calc(100vw - 16px);\r\n    \/* never wider than a small phone screen *\/\r\n    box-sizing: border-box;\r\n    padding: 10px 12px;\r\n    background: #fff;\r\n    color: #111;\r\n    border-radius: 4px;\r\n    box-shadow: 0 5px 50px 0 rgba(0, 0, 0, .1);\r\n    opacity: 0;\r\n    visibility: hidden;\r\n    pointer-events: none;\r\n    transition: opacity .25s ease, visibility .25s ease;\r\n}\r\n\r\nhtml body.SWF173 .SWF173-tooltip.SWF173-tooltip-open {\r\n    opacity: 1;\r\n    visibility: visible;\r\n    pointer-events: auto;\r\n}\r\n\r\nhtml body.SWF173 .SWF173-tooltip-text {\r\n    display: block;\r\n    font-family: Montserrat, arial, sans-serif;\r\n    font-size: 12px;\r\n    font-weight: 400;\r\n    line-height: 1.45;\r\n    color: #111;\r\n    text-align: left;\r\n    text-transform: none;\r\n    white-space: normal;\r\n}\r\n\r\n\/* arrow: points up at the icon (popup below) *\/\r\nhtml body.SWF173 .SWF173-tooltip-arrow {\r\n    position: absolute;\r\n    top: -8px;\r\n    left: 50%;\r\n    width: 0;\r\n    height: 0;\r\n    margin-left: -8px;\r\n    border-left: 8px solid transparent;\r\n    border-right: 8px solid transparent;\r\n    border-bottom: 8px solid #fff;\r\n}\r\n\r\n\/* popup flipped above the icon \u2192 arrow points down *\/\r\nhtml body.SWF173 .SWF173-tooltip.SWF173-tooltip-top .SWF173-tooltip-arrow {\r\n    top: auto;\r\n    bottom: -8px;\r\n    border-bottom: 0;\r\n    border-top: 8px solid #fff;\r\n}","js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = 'SWF173';
    // no .plan-repeater prefix → also covers Best Overall card on /comparison/ and /canada/ (BUG-04)
    var CTA_SELECTOR = '.plan-box .plan-button-container .see-plans-button[data-unique="outbound-partner-see-plans-button"]';
    var TOOLTIP_TEXT =
      'The average cost is calculated using national prices for a 2-year-old pet with a $500 deductible, based on data collected from all across the country. Learn more at the end of this page.';

    /* URL targeting */
    var targetPaths = ['/', '/home/', '/comparison/', '/compare/', '/cat-insurance/', '/canada/'];
    var host = window.location.hostname.replace(/^www\./, '');
    var path = window.location.pathname.replace(/\/?$/, '/'); // normalise trailing slash
    if (host !== 'petinsurancegurus.com' || targetPaths.indexOf(path) === -1) {
      if (debug) console.log(variation_name + ': URL not targeted, skipping', window.location.href);
      return;
    }

    /* helpers */
    const debounce = function (func, delay = 300) {
      let timeout;
      return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), delay);
      };
    };

    function observeSelector(selector, callback, options = {}) {
      const documentRef = options.document || window.document;
      const processed = new Map();

      let observer;
      let isDone = false;

      const done = () => {
        if (observer) observer.disconnect();
        processed.clear();
        isDone = true;
      };

      const processElement = (el) => {
        // rerun: call callback on every pass (callback must be idempotent)
        if (options.rerun || !processed.has(el)) {
          processed.set(el, true);
          callback(el);
          if (options.once) {
            done();
          }
        }
      };

      const lookForSelector = () => {
        const elParent = documentRef.documentElement;
        const elements = elParent.querySelectorAll(selector);
        elements.forEach((el) => processElement(el));
      };

      const debouncedLookForSelector = debounce(lookForSelector, options.debounceDelay || 100);

      lookForSelector();

      // stays alive for the page lifetime → late Show More / filter changes are handled (BUG-03)
      if (!isDone) {
        observer = new MutationObserver((mutations) => {
          // no filter → original behaviour; with filter → only react to relevant mutations
          if (!options.filter) return debouncedLookForSelector();
          for (let i = 0; i < mutations.length; i++) {
            if (options.filter(mutations[i])) return debouncedLookForSelector();
          }
        });
        observer.observe(documentRef, {
          attributes: !options.filter, // not needed when filtering plan-card changes
          childList: true,
          subtree: true,
          characterData: true, // catch React updating price text in place
        });
      }

      return done;
    }

    function getPlanCost(planBox) {
      var priceEl = planBox.querySelector('.plan-detail-column .cre-t-143-discounted-price') || planBox.querySelector('.plan-detail-column .plan-detail-content');
      if (!priceEl) return null;
      var text = priceEl.textContent.replace(/\s+/g, '').trim();
      var match = text.match(/^(\$[\d,.]+)(\/mo)?/i);
      if (!match) return null;
      return { amount: match[1], suffix: match[2] ? '/mo' : '' };
    }

    function priceInner(price) {
      return price.amount + (price.suffix ? '<span class="' + variation_name + '-mo">' + price.suffix + '</span>' : '');
    }

    // only changes inside a plan card (or new cards added); ignore our own injected block
    function isPlanMutation(m) {
      var el = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      if (!el || el.closest('.' + variation_name + '-price')) return false;
      if (el.closest('.plan-box')) return true;
      for (var i = 0; i < m.addedNodes.length; i++) {
        var n = m.addedNodes[i];
        if (n.nodeType === 1 && (n.matches('.plan-box') || n.querySelector('.plan-box'))) return true;
      }
      return false;
    }

    /* Variation logic */

    // Own tooltip, no tippy.js: every id/class is SWF173-prefixed, so nothing is shared with
    // the control's tooltips (.tippy-box / .tippy-content / #tippy-N).
    // One shared popup in <body>, positioned under the clicked icon and kept inside the viewport,
    // so the same code works on mobile and desktop.
    var TOOLTIP_ID = variation_name + '-tooltip';
    var TRIGGER_SELECTOR = '.' + variation_name + '-plan-cost-tooltip';
    var OPEN_CLASS = variation_name + '-tooltip-open';
    var TOP_CLASS = variation_name + '-tooltip-top';
    var activeTrigger = null;

    function getTooltip() {
      var tip = document.getElementById(TOOLTIP_ID);
      if (tip) return tip;
      tip = document.createElement('div');
      tip.id = TOOLTIP_ID;
      tip.className = variation_name + '-tooltip';
      tip.setAttribute('role', 'tooltip');
      tip.innerHTML = '<span class="' + variation_name + '-tooltip-arrow"></span><span class="' + variation_name + '-tooltip-text">' + TOOLTIP_TEXT + '</span>';
      document.body.appendChild(tip);
      return tip;
    }

    function positionTooltip() {
      if (!activeTrigger) return;
      if (!document.body.contains(activeTrigger)) return hideTooltip(); // card re-rendered
      var tip = getTooltip();
      var gap = 8; // space between icon and popup
      var pad = 8; // min distance from the screen edges
      var r = activeTrigger.getBoundingClientRect();
      var w = tip.offsetWidth;
      var h = tip.offsetHeight;
      var vw = document.documentElement.clientWidth;
      var vh = window.innerHeight;
      var center = r.left + r.width / 2;

      // horizontally centred on the icon, clamped to the viewport
      var left = Math.max(pad, Math.min(center - w / 2, vw - w - pad));

      // below the icon by default; above only when it doesn't fit below but fits above
      var onTop = r.bottom + gap + h > vh - pad && r.top - gap - h > pad;
      var top = onTop ? r.top - gap - h : r.bottom + gap;

      tip.classList.toggle(TOP_CLASS, onTop);
      tip.style.left = Math.round(left + window.pageXOffset) + 'px';
      tip.style.top = Math.round(top + window.pageYOffset) + 'px';

      // arrow always points at the icon, even when the popup was shifted sideways
      var arrow = tip.querySelector('.' + variation_name + '-tooltip-arrow');
      arrow.style.left = Math.round(Math.max(14, Math.min(center - left, w - 14))) + 'px';
    }

    function showTooltip(trigger) {
      if (activeTrigger) activeTrigger.setAttribute('aria-expanded', 'false');
      activeTrigger = trigger;
      trigger.setAttribute('aria-expanded', 'true');
      positionTooltip();
      getTooltip().classList.add(OPEN_CLASS);
    }

    function hideTooltip() {
      if (!activeTrigger) return;
      activeTrigger.setAttribute('aria-expanded', 'false');
      activeTrigger = null;
      getTooltip().classList.remove(OPEN_CLASS);
    }

    // delegated → works for cards added / re-rendered later, bound once
    function bindTooltipEvents() {
      document.addEventListener(
        'click',
        function (e) {
          var trigger = e.target.closest ? e.target.closest(TRIGGER_SELECTOR) : null;
          if (trigger) {
            e.preventDefault();
            e.stopPropagation();
            if (trigger === activeTrigger) hideTooltip();
            else showTooltip(trigger);
            return;
          }
          // click outside the popup closes it
          if (activeTrigger && !(e.target.closest && e.target.closest('#' + TOOLTIP_ID))) hideTooltip();
        },
        true,
      );
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' || e.keyCode === 27) hideTooltip();
      });
      window.addEventListener('resize', debounce(positionTooltip, 100));
    }

    const addPriceToCard = (cta) => {
      const planBox = cta.closest('.plan-box');
      if (!planBox) return;

      const price = getPlanCost(planBox);

      if (!price) {
        if (debug) console.log(`${variation_name}: skipped card (price missing)`, planBox);
        return;
      }

      const key = `${price.amount}${price.suffix}`;
      let wrap = planBox.querySelector(`.${variation_name}-price`);

      // Reusable HTML template (tooltip popup is one shared element, see getTooltip)
      const priceHTML = `
    <div class="${variation_name}-price" data-price="${key}">
      <div class="${variation_name}-inner">
        <span class="${variation_name}-label">Average Plan Cost</span>
        <div class="${variation_name}-oxy-popover"><div class="${variation_name}-oxy-popover_inner">
          <button type="button" class="${variation_name}-plan-cost-tooltip" aria-expanded="false" aria-describedby="${variation_name}-tooltip" aria-label="How the average plan cost is calculated">
            <span class="${variation_name}-oxy-popover_marker-inner"><span class="${variation_name}-oxy-popover_icon"><svg><use xlink:href="#Bootstrapbootstrap-icon-question-circle"></use></svg></span></span>
          </button>
        </div></div>
      </div>

      <span class="${variation_name}-amount">
        ${priceInner(price)}
      </span>
    </div>
  `;

      // First time: insert block
      if (!wrap) {
        cta.insertAdjacentHTML('beforebegin', priceHTML);
        wrap = planBox.querySelector(`.${variation_name}-price`);
        if (debug) console.log(`${variation_name}: price added ->`, key);
      } else if (wrap.dataset.price !== key) {
        // Update existing price
        wrap.dataset.price = key;
        wrap.querySelector(`.${variation_name}-amount`).innerHTML = priceInner(price);
        if (debug) console.log(`${variation_name}: price updated ->`, key);
      }
    };

    /* Variation Init */
    function init(ctaEl) {
      if (!document.body.classList.contains(variation_name)) {
        document.body.classList.add(variation_name);
      }
      addPriceToCard(ctaEl);
    }

    if (!window.observeSelectorAddedSWF173) {
      window.observeSelectorAddedSWF173 = true; // set immediately so a second run can't schedule again
      bindTooltipEvents();
      setTimeout(function () {
        observeSelector(CTA_SELECTOR, init, { rerun: true, debounceDelay: 150, filter: isPlanMutation });
      }, 1500);
    }
  } catch (e) {
    if (debug) console.log(e, 'error in Test ' + variation_name);
  }
})();
}}}],"traffic_allocation":50}]},{"id":"100053185","name":"Test #100053185","type":"a\/b","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100012165"],"site_area":null,"audiences":["10006103"],"goals":["100034508","100034521","100034520","100034519","100034518","100034517","100034516","100034515","100034512","100034511","100034510","100034509","100034514","100034513","100035147","100035146","100035145"],"integrations":[],"variations":[{"id":"1000258160","name":"Var #1000258160","key":null,"status":"running","changes":[{"id":1000154181,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000154180,"type":"customCode","data":{"css":".filter-options,\r\n.exit-modal {\r\n  display: none !important;\r\n}\r\n\r\n#comparison-section>.ct-section-inner-wrap {\r\n  padding-top: 25px !important;\r\n}","js":null}}],"traffic_allocation":25},{"id":"1000258161","name":"Var #1000258161","key":null,"status":"running","changes":[{"id":1000154169,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000154168,"type":"customCode","data":{"css":".filter-options,\r\n.exit-modal {\r\n  display: none !important;\r\n}\r\n\r\n\r\n#comparison-section>.ct-section-inner-wrap {\r\n  padding-top: 25px !important;\r\n}\r\n\r\n\r\nbody.cre-t-177-default .cre-t-177-score-mobile,\r\nbody.cre-t-177-default .cre-t-177-score-desktop,\r\nbody.cre-t-177-default .cre-t-177-first-bullet {\r\n  display: none;\r\n}\r\n\r\n@media (max-width: 767px) {\r\n  body.cre-t-177-default .cre-t-177-score-mobile {\r\n    display: block !important;\r\n  }\r\n\r\n  body.cre-t-177-default .cre-t-177-first-bullet {\r\n    display: block !important;\r\n    margin-bottom: 20px;\r\n    text-align: center;\r\n    font-size: 14px;\r\n  }\r\n}\r\n\r\n@media (min-width: 768px) {\r\n  body.cre-t-177-default .cre-t-177-score-desktop {\r\n    display: block !important;\r\n  }\r\n}\r\n\r\n\/*  *\/\r\n\r\nbody.cre-t-164-default .plan-repeater[data-unique=\"comparison-table\"]>.oxy-read-more-link:not(.cre-t-164-toggle) {\r\n\r\n  display: none;\r\n}\r\n\r\nbody.cre-t-164-default .plan-repeater .rating-bar {\r\n  display: none !important;\r\n}\r\n\r\nbody.cre-t-164-default.cre-t-164-collapsed .cre-t-164-below-trupanion {\r\n  display: none !important;\r\n}\r\n\r\n\/* our own toggle only shows in the \"applied\" state -- reverted state defers fully to native *\/\r\nbody.cre-t-164-default .plan-repeater[data-unique=\"comparison-table\"]>.cre-t-164-toggle {\r\n  display: flex !important;\r\n  visibility: visible;\r\n}\r\n\r\nbody.cre-t-164-default .plan-repeater[data-unique=\"comparison-table\"]>#cre-t-149-section:not(:nth-child(2)) {\r\n  display: none;\r\n}\r\n\r\n\r\n.cre-t-164-hide-rating-bar,\r\nhtml body.cre-t-164-default .oxy-dynamic-list>div>.trustpilot-image {\r\n  display: none;\r\n}\r\n\r\n\r\nbody.cre-t-164-default .plan-repeater[data-unique=\"comparison-table\"] .cre-t-135-container {\r\n  display: none;\r\n}\r\n\r\n\r\nbody:not(.cre-t-164-default) .cre-t-164-container {\r\n  display: none;\r\n}\r\n\r\nhtml body .cre-t-164-container {\r\n  position: relative;\r\n  font-family: \"Montserrat\", arial, sans-serif;\r\n  padding: 31px 0px;\r\n}\r\n\r\nhtml body .cre-t-164-wrapper {\r\n  display: block;\r\n}\r\n\r\nhtml body .cre-t-164-reviews {\r\n  display: block;\r\n  cursor: pointer;\r\n}\r\n\r\nhtml body .cre-t-164-review-top {\r\n  display: flex;\r\n  flex-direction: column;\r\n  justify-content: flex-start;\r\n  align-items: center;\r\n  gap: 2px;\r\n}\r\n\r\nhtml body .cre-t-164-top-content1 {\r\n  color: #000;\r\n  text-align: center;\r\n  font-family: inherit;\r\n  font-size: 16px;\r\n  font-style: normal;\r\n  font-weight: 700;\r\n  line-height: 17.6px;\r\n}\r\n\r\nhtml body .cre-t-164-total {\r\n  position: relative;\r\n  top: -1px;\r\n}\r\n\r\nhtml body .cre-t-164-star {\r\n  width: 17px;\r\n  height: 16px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  position: relative;\r\n}\r\n\r\nhtml body .cre-t-164-star svg {\r\n  width: 100%;\r\n  height: 100%;\r\n  -o-object-fit: contain;\r\n  object-fit: contain;\r\n}\r\n\r\nhtml body .cre-t-164-classification {\r\n  position: relative;\r\n  top: -1px;\r\n}\r\n\r\nhtml body .cre-t-164-top-content2 {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-end;\r\n  gap: 4px;\r\n}\r\n\r\nhtml body .cre-t-164-top-content2-text {\r\n  color: #000;\r\n  text-align: right;\r\n  font-family: inherit;\r\n  font-size: 10px;\r\n  font-style: normal;\r\n  font-weight: 400;\r\n  line-height: 16px;\r\n}\r\n\r\nhtml body .cre-t-164-top-content2-icon {\r\n  width: 7px;\r\n  height: 7px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  transform: rotate(0deg);\r\n  transition: transform 0.3s;\r\n}\r\n\r\nhtml body .cre-t-164-top-content2-icon svg {\r\n  width: 100%;\r\n  height: 100%;\r\n  -o-object-fit: contain;\r\n  object-fit: contain;\r\n}\r\n\r\nhtml body .cre-t-164-top-content1 .cre-t-164-top-content2-icon {\r\n  display: none;\r\n}\r\n\r\nhtml body .cre-t-164-review-dropdown {\r\n  display: none;\r\n  position: absolute;\r\n  right: 0px;\r\n  top: calc(100% + 18px);\r\n  z-index: 1000;\r\n  width: 287px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-wrapper {\r\n  border-radius: 4px;\r\n  position: relative;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-top {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: flex-start;\r\n  justify-content: flex-start;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content {\r\n  width: 100%;\r\n  padding: 16px 24px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content1 {\r\n  background: #441771;\r\n  border-top-left-radius: 4px;\r\n  border-top-right-radius: 4px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content2 {\r\n  background: #551e8e;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content3 {\r\n  background: #441771;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info1 {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-start;\r\n  gap: 7px;\r\n  margin-bottom: 4px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info1-icon {\r\n  width: 14px;\r\n  min-width: 14px;\r\n  height: 14px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info1-icon svg {\r\n  width: 100%;\r\n  height: 100%;\r\n  -o-object-fit: contain;\r\n  object-fit: contain;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info1-text {\r\n  color: #fff;\r\n  font-family: inherit;\r\n  font-size: 13px;\r\n  font-style: normal;\r\n  font-weight: 700;\r\n  line-height: 17.6px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info2 {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-start;\r\n  gap: 10px;\r\n  margin-bottom: 2px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info2-bar {\r\n  display: block;\r\n  height: 6px;\r\n  border-radius: 4px;\r\n  background: #fff;\r\n  background-color: rgb(255, 255, 255);\r\n  width: 100%;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-bar {\r\n  display: block;\r\n  height: 6px;\r\n  border-radius: 4px;\r\n  animation-name: animation-cret164;\r\n  animation-duration: 0.6s;\r\n  animation-timing-function: cubic-bezier(0.66, 0.01, 0.41, -0.1);\r\n  animation-delay: 0s;\r\n}\r\n\r\n@keyframes animation-cret164 {\r\n  0% {\r\n    width: 0px;\r\n  }\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info2-score {\r\n  color: #fff;\r\n  font-family: inherit;\r\n  font-size: 12px;\r\n  font-style: normal;\r\n  font-weight: 700;\r\n  line-height: 17.6px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info3 {\r\n  color: #fff;\r\n  font-family: inherit;\r\n  font-size: 10px;\r\n  font-style: normal;\r\n  font-weight: 400;\r\n  line-height: 14px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content1 .cre-t-164-dropdown-bar {\r\n  background: #eea650;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content2 .cre-t-164-dropdown-bar {\r\n  background: #5dc087;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content3 .cre-t-164-dropdown-bar {\r\n  background: #5aacf5;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-bottom {\r\n  padding: 10px 24px 12px 24px;\r\n  background: #551e8e;\r\n  border-bottom-left-radius: 4px;\r\n  border-bottom-right-radius: 4px;\r\n  color: #fff;\r\n  font-family: inherit;\r\n  font-size: 9.5px;\r\n  font-style: normal;\r\n  font-weight: 400;\r\n  line-height: 21px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-bottom span {\r\n  color: inherit;\r\n  font-family: inherit;\r\n  font-size: inherit;\r\n  font-style: inherit;\r\n  font-weight: inherit;\r\n  line-height: inherit;\r\n  text-decoration-line: underline;\r\n  text-decoration-style: solid;\r\n  -webkit-text-decoration-skip: ink;\r\n  text-decoration-skip-ink: auto;\r\n  text-decoration-thickness: auto;\r\n  text-underline-offset: auto;\r\n  text-underline-position: from-font;\r\n  cursor: pointer;\r\n}\r\n\r\nhtml body .cre-t-164-cross {\r\n  width: 13.308px;\r\n  min-width: 13.308px;\r\n  height: 13.308px;\r\n  display: none;\r\n  align-items: center;\r\n  justify-content: center;\r\n  cursor: pointer;\r\n  position: absolute;\r\n  top: 0;\r\n  right: 0;\r\n  padding-top: 10px;\r\n  padding-right: 11.69px;\r\n  box-sizing: content-box;\r\n}\r\n\r\nhtml body .cre-t-164-cross svg {\r\n  width: 100%;\r\n  height: 100%;\r\n  -o-object-fit: contain;\r\n  object-fit: contain;\r\n}\r\n\r\nhtml body .cre-t-164-top-content1-mobile .cre-t-164-classification {\r\n  display: none;\r\n}\r\n\r\nhtml body .cre-t-164-container-parent {\r\n  margin-bottom: 25px;\r\n  margin-top: 25px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content1 .cre-t-164-dropdown-info1 {\r\n  align-items: flex-start;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content3 .cre-t-164-dropdown-info1 {\r\n  align-items: flex-end;\r\n}\r\n\r\nhtml body .cre-t-164-top-content1-text {\r\n  color: inherit;\r\n  text-align: inherit;\r\n  font-family: inherit;\r\n  font-size: inherit;\r\n  font-style: inherit;\r\n  font-weight: inherit;\r\n  line-height: inherit;\r\n}\r\n\r\n@media (min-width: 992px) {\r\n  html body .cre-t-164-reviews:hover .cre-t-164-review-dropdown {\r\n    display: block;\r\n  }\r\n\r\n  html body .cre-t-164-reviews:hover .cre-t-164-top-content2-icon {\r\n    transform: rotate(180deg);\r\n  }\r\n\r\n  html body .cre-t-164-reviews:hover .cre-t-164-review-top::after {\r\n    content: \"\";\r\n    width: 100%;\r\n    height: 20px;\r\n    display: block;\r\n    background: #ffffff;\r\n    position: absolute;\r\n    top: calc(100% - 1px);\r\n  }\r\n}\r\n\r\n@media (max-width: 991px) {\r\n  html body .cre-t-164-dropdown-active .cre-t-164-review-dropdown {\r\n    display: block;\r\n  }\r\n\r\n  html body .cre-t-164-dropdown-active .cre-t-164-top-content2-icon {\r\n    transform: rotate(180deg);\r\n  }\r\n\r\n  html body .cre-t-164-cross {\r\n    display: flex;\r\n  }\r\n}\r\n\r\n@media (max-width: 767px) {\r\n  html body .cre-t-164-top-content1 .cre-t-164-top-content2-icon {\r\n    display: flex;\r\n    width: 6px;\r\n    height: 6px;\r\n    position: relative;\r\n    top: 0px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content1-text .cre-t-164-classification {\r\n    top: 0;\r\n  }\r\n\r\n  html body .cre-t-164-top-content1-mobile {\r\n    display: none;\r\n    align-items: center;\r\n    justify-content: center;\r\n    gap: 3px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content1-mobile .cre-t-164-classification {\r\n    color: #000;\r\n    font-family: inherit;\r\n    font-size: 11px;\r\n    font-style: normal;\r\n    font-weight: 600;\r\n    line-height: 21px;\r\n    display: flex;\r\n    align-items: center;\r\n  }\r\n\r\n  html body .cre-t-164-total {\r\n    top: 0;\r\n  }\r\n\r\n  html body .cre-t-164-container-parent {\r\n    margin-bottom: 18px;\r\n    margin-top: 18px;\r\n    gap: 7px;\r\n  }\r\n\r\n  html body .cre-t-164-review-dropdown {\r\n    top: calc(100% + 11px);\r\n  }\r\n\r\n  html body .cre-t-164-star {\r\n    width: 14px;\r\n    height: 14px;\r\n    top: 2px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content1 {\r\n    font-size: 13px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content2-text {\r\n    font-size: 8px;\r\n    line-height: 11px;\r\n  }\r\n\r\n  html body .cre-t-164-review-top {\r\n    gap: 0;\r\n  }\r\n}\r\n\r\n@media (max-width: 370px) {\r\n  html body .cre-t-164-star {\r\n    width: 12px;\r\n    height: 12px;\r\n    top: 2px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content1 {\r\n    font-size: 11px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content2-text {\r\n    font-size: 8px;\r\n    line-height: 11px;\r\n  }\r\n}\r\n\r\n@media (max-width: 360px) {\r\n  html body .cre-t-164-review-dropdown {\r\n    right: -20px;\r\n    width: 280px;\r\n  }\r\n}\r\n\r\n@media (max-width: 319px) {\r\n  html body .cre-t-164-review-dropdown {\r\n    width: 240px;\r\n  }\r\n\r\n  html body .cre-t-164-dropdown-info3 {\r\n    font-size: 9px;\r\n  }\r\n\r\n  html body .cre-t-164-dropdown-bottom {\r\n    font-size: 7.5px;\r\n  }\r\n}\r\n\r\nhtml body .cre-t-164-container .cre-t-164-wrapper .cre-t-164-reviews:hover .cre-t-164-review-dropdown {\r\n  display: none;\r\n}\r\n\r\nhtml body .cre-t-164-container .cre-t-164-wrapper .cre-t-164-top-content2-icon {\r\n  display: none;\r\n}\r\n\r\nhtml body .cre-t-164-container .cre-t-164-wrapper .cre-t-164-dropdown-active .cre-t-164-review-dropdown {\r\n  display: none !important;\r\n}\r\n\r\nhtml body .cre-t-164-container .cre-t-164-wrapper .cre-t-164-reviews {\r\n  cursor: default;\r\n}\r\n\r\n@media (max-width: 991px) {\r\n  html body .cre-t-164-dropdown-active .cre-t-164-review-dropdown {\r\n    display: none !important;\r\n  }\r\n}\r\n\r\n@media screen and (max-width:767px) {\r\n  html body .cre-t-164-container .cre-t-164-wrapper .cre-t-164-top-content2 {\r\n    display: none;\r\n  }\r\n}","js":function(convertContext){ 
(function () {
  try {
    var debug = 0;
    var variation_name = "cre-t-177";

    /* ===== CONFIG ===== */
    var RANK1_PARTNER = "Spot"; // V1: "Spot"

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

    var SPOT_STATIC = {
      logoSrc: "https://petinsurancegurus.com/wp-content/uploads/2026/11/spot-logo.png",
      logoAlt: "Spot logo",
      href: "https://go.petinsurancegurus.com/9W598/548B3D/",
      priceOriginal: "$28.79/mo",
      priceDiscounted: "$24.90/mo",
      reimbursement: "90%",
      annualBenefit: "$10,000",
      descriptionHtml: "<ul><li>Spot insures more than 1 million pets and offers plans from less than $1/day</li><li>They include 24/7 vet telehealth with every policy and offer up to 10% off for eligible discounts</li><li>Founded in 2019 and underwritten by Independence American Insurance Company</li></ul>",
      ratingBarHtml: '<img width="166" height="30" alt="" class="ct-image rating-stars" src="https://petinsurancegurus.com/wp-content/uploads/2025/01/5-stars.png"><div class="ct-text-block rating-text"><span class="ct-span"><p><strong>Bonus!</strong> You\'re Eligible for a $25 Visa Gift Card*</p></span></div><img width="750" height="471" alt="" class="ct-image rating-logo" src="https://petinsurancegurus.com/wp-content/uploads/2026/11/visa.svg">'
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
      var ratingEl = card.querySelector(".scorecard .rating, .score .rating");
      if (!ratingEl) return;

      // span version (.scorecard on /comparison/): classify each span by its content
      var spans = ratingEl.querySelectorAll("span.ct-span");
      if (spans.length) {
        Array.prototype.forEach.call(spans, function (s) {
          var current = s.textContent.trim();
          var isNumber = /^\d+(\.\d+)?$/.test(current);
          var isWord = /^[A-Za-z][A-Za-z\s]*$/.test(current);
          if (isNumber && current !== total) s.textContent = total;
          else if (isWord && current !== classification) s.textContent = classification;
        });
        return;
      }

      // text-node version (.score on /, /home/, /compare/)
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

    /* ===== plan detail helpers ===== */
    function setPlanDetail(card, headingRegex, value) {
      Array.prototype.forEach.call(card.querySelectorAll(".plan-detail-column"), function (col) {
        var h = col.querySelector(".plan-detail-heading");
        var c = col.querySelector(".plan-detail-content .ct-span") || col.querySelector(".plan-detail-content");
        if (h && c && headingRegex.test(h.textContent) && c.textContent.trim() !== value) c.textContent = value;
      });
    }

    function planDetailValue(card, headingRegex) {
      var found = null;
      Array.prototype.forEach.call(card.querySelectorAll(".plan-detail-column"), function (col) {
        var h = col.querySelector(".plan-detail-heading");
        var c = col.querySelector(".plan-detail-content .ct-span") || col.querySelector(".plan-detail-content");
        if (h && c && headingRegex.test(h.textContent)) found = c.textContent.trim();
      });
      return found;
    }

    /* ===== Spot override: turns the native Lemonade card into Spot (identity + static content) ===== */
    function applySpotOverride() {
      if (RANK1_PARTNER !== "Spot") return;

      var map = getCardsBySlug();
      if (map["spot"]) return;            // Spot already native or already swapped
      var card = map["lemonade"];
      if (!card) return;

      var logo = card.querySelector(".provider-logo");
      if (logo) {
        logo.setAttribute("src", SPOT_STATIC.logoSrc);
        logo.setAttribute("alt", SPOT_STATIC.logoAlt);
        logo.removeAttribute("srcset");
        logo.removeAttribute("data-lazy-srcset");
      }
      var link = card.querySelector(".provider-link");
      if (link) link.setAttribute("href", SPOT_STATIC.href);

      var desc = card.querySelector(".plan-description-container .ct-text-block");
      if (desc) desc.innerHTML = '<span class="ct-span">' + SPOT_STATIC.descriptionHtml + "</span>";

      var cta = card.querySelector(".see-plans-button");
      if (cta) cta.setAttribute("href", SPOT_STATIC.href);

      var bar = card.querySelector(".rating-bar");
      if (bar) bar.innerHTML = SPOT_STATIC.ratingBarHtml;

      card.setAttribute("data-unique", "outbound-partner-clicks-Spot-Listing-Only");
      card.setAttribute("data-cre-t-177-swapped", "1");
    }

    /* prices and plan details are re-written on EVERY pass for swapped cards,
       because other code (CRE-T-143 / SWF173) can restore Lemonade's values */
    function syncSwappedContent() {
      if (RANK1_PARTNER !== "Spot") return;
      var card = getPartnerCard("Spot");
      if (!card || !card.hasAttribute("data-cre-t-177-swapped")) return;

      var po = card.querySelector(".cre-t-143-price-original-hidden");
      var pd = card.querySelector(".cre-t-143-discounted-price");
      if (po && po.textContent !== SPOT_STATIC.priceOriginal) po.textContent = SPOT_STATIC.priceOriginal;
      if (pd && pd.textContent !== SPOT_STATIC.priceDiscounted) pd.textContent = SPOT_STATIC.priceDiscounted;

      var swf = card.querySelector(".SWF173-price");
      if (swf) {
        if (swf.getAttribute("data-price") !== SPOT_STATIC.priceDiscounted) swf.setAttribute("data-price", SPOT_STATIC.priceDiscounted);
        var amt = swf.querySelector(".SWF173-amount");
        var amtText = SPOT_STATIC.priceDiscounted.replace("/mo", "");
        if (amt && amt.firstChild && amt.firstChild.nodeType === 3 && amt.firstChild.nodeValue.trim() !== amtText) amt.firstChild.nodeValue = amtText;
      }

      setPlanDetail(card, /reimbursement/i, SPOT_STATIC.reimbursement);
      setPlanDetail(card, /annual benefit/i, SPOT_STATIC.annualBenefit);
    }

    /* ===== plan numbers ===== */
    function updatePlanNumbers() {
      getSlotCards().forEach(function (card, i) {
        var el = card.querySelector(".plan-number");
        if (el && el.textContent.trim() !== String(i + 1)) el.textContent = String(i + 1);
      });
    }

    /* ===== main pass (never clicks Show More / Show Less) ===== */
    function runFullPass() {
      document.body.classList.add(defaultClass);
      if (!getContainers().length) return false;

      applySpotOverride();
      syncSwappedContent();
      applyRankOrder();
      applyAllScorecardText();
      updatePlanNumbers();
      syncBestOverall();
      return true;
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

      if (RANK1_PARTNER === "Spot" && present.indexOf("spot") === -1) return false;

      for (var j = 0; j < slots.length; j++) {
        var n = slots[j].querySelector(".plan-number");
        if (n && n.textContent.trim() !== String(j + 1)) return false;
        var data = partnerRatingData.filter(function (x) { return normalizeSlug(x.slug) === present[j]; })[0];
        var rel = slots[j].querySelector(".scorecard .rating, .score .rating");
        if (data && rel && rel.textContent.replace(/\s+/g, "") !== (data.total + data.classification).replace(/\s+/g, "")) return false;
      }

      // swapped Spot card: price and annual benefit must be Spot's
      var sc = getPartnerCard("Spot");
      if (RANK1_PARTNER === "Spot" && sc && sc.hasAttribute("data-cre-t-177-swapped")) {
        var pd = sc.querySelector(".cre-t-143-discounted-price");
        if (pd && pd.textContent.trim() !== SPOT_STATIC.priceDiscounted) return false;
        var ab = planDetailValue(sc, /annual benefit/i);
        if (ab !== null && ab !== SPOT_STATIC.annualBenefit) return false;
      }

      var best = getBestOverallCard();
      if (best && normalizeSlug(dataUniqueFor(best)) !== desiredSlugOrder()[0]) return false;

      return true;
    }

    function verifyAndRepair() {
      if (!isEverythingCorrect()) runFullPass();
    }

    function scheduleVerify() {
      setTimeout(verifyAndRepair, 400);
      setTimeout(verifyAndRepair, 1000);
      setTimeout(verifyAndRepair, 1800);
      setTimeout(verifyAndRepair, 2500);
    }

    function initNativeToggleListener() {
      live(".oxy-read-more-link", "click", function () {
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


        const listenerInterval = setInterval(function () {
          runFullPass();
        }, 250);

        setTimeout(function () {
          clearInterval(listenerInterval);
        }, 15000);
      }
    }

    waitForElement('.plan-repeater[data-unique="comparison-table"]', init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":25},{"id":"1000258162","name":"Var #1000258162","key":null,"status":"running","changes":[{"id":1000154171,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000154170,"type":"customCode","data":{"css":".filter-options,\r\n.SWF173-price,\r\n.exit-modal {\r\n  display: none !important;\r\n}\r\n\r\n#comparison-section>.ct-section-inner-wrap {\r\n  padding-top: 25px !important;\r\n}\r\n\r\n.ct-div-block.plan-col-1:has(.ct-image.provider-logo) {\r\n  align-self: flex-start;\r\n}\r\n\r\n\/* Hide pricing rows (V2 and V3 only \u2014 remove this block for V1) *\/\r\n.ct-div-block.quote-row .oxy-dynamic-list:has(.plan-detail-content),\r\n.ct-div-block.plan-item .oxy-dynamic-list:has(.plan-detail-content),\r\n.best-overall-container .oxy-dynamic-list:has(.plan-detail-content) {\r\n  display: none !important;\r\n}\r\n\r\n\/* Hide the native score\/scorecard everywhere \u2014 our clones replace it *\/\r\nbody.cre-t-177-default .score:not(.cre-t-177-score-mobile):not(.cre-t-177-score-desktop),\r\nbody.cre-t-177-default .scorecard {\r\n  display: none !important;\r\n}\r\n\r\n\/* Base state for our clones and the first-bullet element; breakpoints below decide which shows *\/\r\nbody.cre-t-177-default .cre-t-177-score-mobile,\r\nbody.cre-t-177-default .cre-t-177-score-desktop,\r\nbody.cre-t-177-default .cre-t-177-first-bullet {\r\n  display: none;\r\n}\r\n\r\n@media screen and (min-width:992px) {\r\n  html body.cre-t-177 .plan-col-1 {\r\n    max-width: 239px;\r\n    padding: 0;\r\n    width: 24%;\r\n  }\r\n\r\n  html body.cre-t-177 .plan-col-1 .provider-link {\r\n    width: 100%;\r\n  }\r\n\r\n  html body.cre-t-177 .ct-div-block.plan-col-2 {\r\n    width: 73%;\r\n  }\r\n\r\n  html body.cre-t-177 .plan-button-container {\r\n    min-width: 300px;\r\n  }\r\n}\r\n\r\n@media screen and (max-width:991px) {\r\n  html body.cre-t-177 .quote-row .logo-score {\r\n    margin-bottom: 25px !important;\r\n    margin-top: 25px !important;\r\n  }\r\n}\r\n\r\n@media (max-width: 767px) {\r\n  body.cre-t-177-default .cre-t-177-score-mobile {\r\n    display: block !important;\r\n  }\r\n\r\n  body.cre-t-177-default .cre-t-177-first-bullet {\r\n    display: block !important;\r\n    margin-bottom: 20px;\r\n    text-align: center;\r\n    font-size: 14px;\r\n  }\r\n\r\n  html body.cre-t-177 .quote-row .logo-score {\r\n    margin-bottom: 10px !important;\r\n    margin-top: 15px !important;\r\n  }\r\n}\r\n\r\n@media (min-width: 768px) {\r\n  body.cre-t-177-default .cre-t-177-score-desktop {\r\n    display: block !important;\r\n    padding-left: 0px;\r\n  }\r\n}\r\n\r\n\/*  *\/\r\n\r\nbody.cre-t-164-default .plan-repeater[data-unique=\"comparison-table\"]>.oxy-read-more-link:not(.cre-t-164-toggle) {\r\n\r\n  display: none;\r\n}\r\n\r\nbody.cre-t-164-default .plan-repeater .rating-bar {\r\n  display: none !important;\r\n}\r\n\r\nbody.cre-t-164-default.cre-t-164-collapsed .cre-t-164-below-trupanion {\r\n  display: none !important;\r\n}\r\n\r\n\/* our own toggle only shows in the \"applied\" state -- reverted state defers fully to native *\/\r\nbody.cre-t-164-default .plan-repeater[data-unique=\"comparison-table\"]>.cre-t-164-toggle {\r\n  display: flex !important;\r\n  visibility: visible;\r\n}\r\n\r\nbody.cre-t-164-default .plan-repeater[data-unique=\"comparison-table\"]>#cre-t-149-section:not(:nth-child(2)) {\r\n  display: none;\r\n}\r\n\r\n\r\n.cre-t-164-hide-rating-bar,\r\nhtml body.cre-t-164-default .oxy-dynamic-list>div>.trustpilot-image {\r\n  display: none;\r\n}\r\n\r\n\r\nbody.cre-t-164-default .plan-repeater[data-unique=\"comparison-table\"] .cre-t-135-container {\r\n  display: none;\r\n}\r\n\r\n\r\nbody:not(.cre-t-164-default) .cre-t-164-container {\r\n  display: none;\r\n}\r\n\r\nhtml body .cre-t-164-container {\r\n  position: relative;\r\n  font-family: \"Montserrat\", arial, sans-serif;\r\n  padding: 31px 0px;\r\n}\r\n\r\nhtml body .cre-t-164-wrapper {\r\n  display: block;\r\n}\r\n\r\nhtml body .cre-t-164-reviews {\r\n  display: block;\r\n  cursor: pointer;\r\n}\r\n\r\nhtml body .cre-t-164-review-top {\r\n  display: flex;\r\n  flex-direction: column;\r\n  justify-content: flex-start;\r\n  align-items: center;\r\n  gap: 2px;\r\n}\r\n\r\nhtml body .cre-t-164-top-content1 {\r\n  color: #000;\r\n  text-align: center;\r\n  font-family: inherit;\r\n  font-size: 16px;\r\n  font-style: normal;\r\n  font-weight: 700;\r\n  line-height: 17.6px;\r\n}\r\n\r\nhtml body .cre-t-164-total {\r\n  position: relative;\r\n  top: -1px;\r\n}\r\n\r\nhtml body .cre-t-164-star {\r\n  width: 17px;\r\n  height: 16px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  position: relative;\r\n}\r\n\r\nhtml body .cre-t-164-star svg {\r\n  width: 100%;\r\n  height: 100%;\r\n  -o-object-fit: contain;\r\n  object-fit: contain;\r\n}\r\n\r\nhtml body .cre-t-164-classification {\r\n  position: relative;\r\n  top: -1px;\r\n}\r\n\r\nhtml body .cre-t-164-top-content2 {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-end;\r\n  gap: 4px;\r\n}\r\n\r\nhtml body .cre-t-164-top-content2-text {\r\n  color: #000;\r\n  text-align: right;\r\n  font-family: inherit;\r\n  font-size: 10px;\r\n  font-style: normal;\r\n  font-weight: 400;\r\n  line-height: 16px;\r\n}\r\n\r\nhtml body .cre-t-164-top-content2-icon {\r\n  width: 7px;\r\n  height: 7px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  transform: rotate(0deg);\r\n  transition: transform 0.3s;\r\n}\r\n\r\nhtml body .cre-t-164-top-content2-icon svg {\r\n  width: 100%;\r\n  height: 100%;\r\n  -o-object-fit: contain;\r\n  object-fit: contain;\r\n}\r\n\r\nhtml body .cre-t-164-top-content1 .cre-t-164-top-content2-icon {\r\n  display: none;\r\n}\r\n\r\nhtml body .cre-t-164-review-dropdown {\r\n  display: none;\r\n  position: absolute;\r\n  right: 0px;\r\n  top: calc(100% + 18px);\r\n  z-index: 1000;\r\n  width: 287px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-wrapper {\r\n  border-radius: 4px;\r\n  position: relative;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-top {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: flex-start;\r\n  justify-content: flex-start;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content {\r\n  width: 100%;\r\n  padding: 16px 24px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content1 {\r\n  background: #441771;\r\n  border-top-left-radius: 4px;\r\n  border-top-right-radius: 4px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content2 {\r\n  background: #551e8e;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content3 {\r\n  background: #441771;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info1 {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-start;\r\n  gap: 7px;\r\n  margin-bottom: 4px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info1-icon {\r\n  width: 14px;\r\n  min-width: 14px;\r\n  height: 14px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info1-icon svg {\r\n  width: 100%;\r\n  height: 100%;\r\n  -o-object-fit: contain;\r\n  object-fit: contain;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info1-text {\r\n  color: #fff;\r\n  font-family: inherit;\r\n  font-size: 13px;\r\n  font-style: normal;\r\n  font-weight: 700;\r\n  line-height: 17.6px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info2 {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-start;\r\n  gap: 10px;\r\n  margin-bottom: 2px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info2-bar {\r\n  display: block;\r\n  height: 6px;\r\n  border-radius: 4px;\r\n  background: #fff;\r\n  background-color: rgb(255, 255, 255);\r\n  width: 100%;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-bar {\r\n  display: block;\r\n  height: 6px;\r\n  border-radius: 4px;\r\n  animation-name: animation-cret164;\r\n  animation-duration: 0.6s;\r\n  animation-timing-function: cubic-bezier(0.66, 0.01, 0.41, -0.1);\r\n  animation-delay: 0s;\r\n}\r\n\r\n@keyframes animation-cret164 {\r\n  0% {\r\n    width: 0px;\r\n  }\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info2-score {\r\n  color: #fff;\r\n  font-family: inherit;\r\n  font-size: 12px;\r\n  font-style: normal;\r\n  font-weight: 700;\r\n  line-height: 17.6px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info3 {\r\n  color: #fff;\r\n  font-family: inherit;\r\n  font-size: 10px;\r\n  font-style: normal;\r\n  font-weight: 400;\r\n  line-height: 14px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content1 .cre-t-164-dropdown-bar {\r\n  background: #eea650;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content2 .cre-t-164-dropdown-bar {\r\n  background: #5dc087;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content3 .cre-t-164-dropdown-bar {\r\n  background: #5aacf5;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-bottom {\r\n  padding: 10px 24px 12px 24px;\r\n  background: #551e8e;\r\n  border-bottom-left-radius: 4px;\r\n  border-bottom-right-radius: 4px;\r\n  color: #fff;\r\n  font-family: inherit;\r\n  font-size: 9.5px;\r\n  font-style: normal;\r\n  font-weight: 400;\r\n  line-height: 21px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-bottom span {\r\n  color: inherit;\r\n  font-family: inherit;\r\n  font-size: inherit;\r\n  font-style: inherit;\r\n  font-weight: inherit;\r\n  line-height: inherit;\r\n  text-decoration-line: underline;\r\n  text-decoration-style: solid;\r\n  -webkit-text-decoration-skip: ink;\r\n  text-decoration-skip-ink: auto;\r\n  text-decoration-thickness: auto;\r\n  text-underline-offset: auto;\r\n  text-underline-position: from-font;\r\n  cursor: pointer;\r\n}\r\n\r\nhtml body .cre-t-164-cross {\r\n  width: 13.308px;\r\n  min-width: 13.308px;\r\n  height: 13.308px;\r\n  display: none;\r\n  align-items: center;\r\n  justify-content: center;\r\n  cursor: pointer;\r\n  position: absolute;\r\n  top: 0;\r\n  right: 0;\r\n  padding-top: 10px;\r\n  padding-right: 11.69px;\r\n  box-sizing: content-box;\r\n}\r\n\r\nhtml body .cre-t-164-cross svg {\r\n  width: 100%;\r\n  height: 100%;\r\n  -o-object-fit: contain;\r\n  object-fit: contain;\r\n}\r\n\r\nhtml body .cre-t-164-top-content1-mobile .cre-t-164-classification {\r\n  display: none;\r\n}\r\n\r\nhtml body .cre-t-164-container-parent {\r\n  margin-bottom: 25px;\r\n  margin-top: 25px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content1 .cre-t-164-dropdown-info1 {\r\n  align-items: flex-start;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content3 .cre-t-164-dropdown-info1 {\r\n  align-items: flex-end;\r\n}\r\n\r\nhtml body .cre-t-164-top-content1-text {\r\n  color: inherit;\r\n  text-align: inherit;\r\n  font-family: inherit;\r\n  font-size: inherit;\r\n  font-style: inherit;\r\n  font-weight: inherit;\r\n  line-height: inherit;\r\n}\r\n\r\n@media (min-width: 992px) {\r\n  html body .cre-t-164-reviews:hover .cre-t-164-review-dropdown {\r\n    display: block;\r\n  }\r\n\r\n  html body .cre-t-164-reviews:hover .cre-t-164-top-content2-icon {\r\n    transform: rotate(180deg);\r\n  }\r\n\r\n  html body .cre-t-164-reviews:hover .cre-t-164-review-top::after {\r\n    content: \"\";\r\n    width: 100%;\r\n    height: 20px;\r\n    display: block;\r\n    background: #ffffff;\r\n    position: absolute;\r\n    top: calc(100% - 1px);\r\n  }\r\n}\r\n\r\n@media (max-width: 991px) {\r\n  html body .cre-t-164-dropdown-active .cre-t-164-review-dropdown {\r\n    display: block;\r\n  }\r\n\r\n  html body .cre-t-164-dropdown-active .cre-t-164-top-content2-icon {\r\n    transform: rotate(180deg);\r\n  }\r\n\r\n  html body .cre-t-164-cross {\r\n    display: flex;\r\n  }\r\n}\r\n\r\n@media (max-width: 767px) {\r\n  html body .cre-t-164-top-content1 .cre-t-164-top-content2-icon {\r\n    display: flex;\r\n    width: 6px;\r\n    height: 6px;\r\n    position: relative;\r\n    top: 0px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content1-text .cre-t-164-classification {\r\n    top: 0;\r\n  }\r\n\r\n  html body .cre-t-164-top-content1-mobile {\r\n    display: none;\r\n    align-items: center;\r\n    justify-content: center;\r\n    gap: 3px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content1-mobile .cre-t-164-classification {\r\n    color: #000;\r\n    font-family: inherit;\r\n    font-size: 11px;\r\n    font-style: normal;\r\n    font-weight: 600;\r\n    line-height: 21px;\r\n    display: flex;\r\n    align-items: center;\r\n  }\r\n\r\n  html body .cre-t-164-total {\r\n    top: 0;\r\n  }\r\n\r\n  html body .cre-t-164-container-parent {\r\n    margin-bottom: 18px;\r\n    margin-top: 18px;\r\n    gap: 7px;\r\n  }\r\n\r\n  html body .cre-t-164-review-dropdown {\r\n    top: calc(100% + 11px);\r\n  }\r\n\r\n  html body .cre-t-164-star {\r\n    width: 14px;\r\n    height: 14px;\r\n    top: 2px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content1 {\r\n    font-size: 13px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content2-text {\r\n    font-size: 8px;\r\n    line-height: 11px;\r\n  }\r\n\r\n  html body .cre-t-164-review-top {\r\n    gap: 0;\r\n  }\r\n}\r\n\r\n@media (max-width: 370px) {\r\n  html body .cre-t-164-star {\r\n    width: 12px;\r\n    height: 12px;\r\n    top: 2px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content1 {\r\n    font-size: 11px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content2-text {\r\n    font-size: 8px;\r\n    line-height: 11px;\r\n  }\r\n}\r\n\r\n@media (max-width: 360px) {\r\n  html body .cre-t-164-review-dropdown {\r\n    right: -20px;\r\n    width: 280px;\r\n  }\r\n}\r\n\r\n@media (max-width: 319px) {\r\n  html body .cre-t-164-review-dropdown {\r\n    width: 240px;\r\n  }\r\n\r\n  html body .cre-t-164-dropdown-info3 {\r\n    font-size: 9px;\r\n  }\r\n\r\n  html body .cre-t-164-dropdown-bottom {\r\n    font-size: 7.5px;\r\n  }\r\n}\r\n\r\nhtml body .cre-t-164-container .cre-t-164-wrapper .cre-t-164-reviews:hover .cre-t-164-review-dropdown {\r\n  display: none;\r\n}\r\n\r\nhtml body .cre-t-164-container .cre-t-164-wrapper .cre-t-164-top-content2-icon {\r\n  display: none;\r\n}\r\n\r\nhtml body .cre-t-164-container .cre-t-164-wrapper .cre-t-164-dropdown-active .cre-t-164-review-dropdown {\r\n  display: none !important;\r\n}\r\n\r\nhtml body .cre-t-164-container .cre-t-164-wrapper .cre-t-164-reviews {\r\n  cursor: default;\r\n}\r\n\r\n@media (max-width: 991px) {\r\n  html body .cre-t-164-dropdown-active .cre-t-164-review-dropdown {\r\n    display: none !important;\r\n  }\r\n}\r\n\r\n@media screen and (max-width:767px) {\r\n  html body .cre-t-164-container .cre-t-164-wrapper .cre-t-164-top-content2 {\r\n    display: none;\r\n  }\r\n}","js":function(convertContext){ 
(function () {
  try {
    var debug = 0;
    var variation_name = "cre-t-177";

    /* ===== CONFIG: V2 = "Lemonade", V3 = "Spot" ===== */
    var RANK1_PARTNER = "Lemonade";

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

    var PARTNER_STATIC = {
      spot: {
        logoSrc: "https://petinsurancegurus.com/wp-content/uploads/2026/11/spot-logo.png",
        logoSrcset: "",
        logoAlt: "Spot logo",
        href: "https://go.petinsurancegurus.com/9W598/548B3D/",
        priceOriginal: "$28.79/mo",
        priceDiscounted: "$24.90/mo",
        reimbursement: "90%",
        annualBenefit: "$10,000",
        dataUnique: "outbound-partner-clicks-Spot-Listing-Only",
        firstBullet: "Spot insures more than 1 million pets and offers plans from less than $1/day",
        descriptionHtml: '<span class="ct-span"><ul><li>Spot insures more than 1 million pets and offers plans from less than $1/day</li><li>They include 24/7 vet telehealth with every policy and offer up to 10% off for eligible discounts</li><li>Founded in 2019 and underwritten by Independence American Insurance Company</li></ul></span>',
        ratingBarHtml: '<img width="166" height="30" alt="" class="ct-image rating-stars" src="https://petinsurancegurus.com/wp-content/uploads/2025/01/5-stars.png"><div class="ct-text-block rating-text"><span class="ct-span"><p><strong>Bonus!</strong> You\'re Eligible for a $25 Visa Gift Card*</p></span></div><img width="750" height="471" alt="" class="ct-image rating-logo" src="https://petinsurancegurus.com/wp-content/uploads/2026/11/visa.svg">'
      },
      lemonade: {
        logoSrc: "https://petinsurancegurus.com/wp-content/uploads/2025/01/lemonade-logo.png",
        logoSrcset: "https://petinsurancegurus.com/wp-content/uploads/2025/01/lemonade-logo.png 600w, https://petinsurancegurus.com/wp-content/uploads/2025/01/lemonade-logo-400x85.png 400w",
        logoAlt: "Lemonade Logo",
        href: "https://go.petinsurancegurus.com/9W598/GTSC3/?sub1=Guru",
        priceOriginal: "$23.44/mo",
        priceDiscounted: "$20.28/mo",
        reimbursement: "90%",
        annualBenefit: "$20,000",
        dataUnique: "outbound-partner-clicks-Lemonade-Listing-Only",
        firstBullet: "Lemonade has the best all-around pet insurance policy at the most affordable rates. Bundle with renters insurance and save 10%",
        descriptionHtml: '<div class="ct-span"><ul class="cre-t-04-unOrderedList"><li class="cre-t-04-listItem">Lemonade has the best all-around pet insurance policy at the most affordable rates. Bundle with renters insurance and save 10%</li><li class="cre-t-04-listItem">Their user experience is world-class and it\u2019s easy to get support from their award-winning customer service team</li><li class="cre-t-04-listItem">Founded in 2015 as a certified B Corp, Lemonade donates unclaimed premium dollars to nonprofit organizations selected by policyholders</li></ul></div>',
        ratingBarHtml: '<img width="166" height="30" alt="" class="ct-image rating-stars" src="https://petinsurancegurus.com/wp-content/uploads/2025/01/5-stars.png"><div class="ct-text-block rating-text"><span class="ct-span"><p><strong>84,492</strong> people ranked Lemonade as <strong>4.9</strong> on</p></span></div><img width="121" height="36" alt="" class="ct-image rating-logo" src="https://petinsurancegurus.com/wp-content/uploads/2025/01/apple-app-store.svg">'
      }
    };

    var NATIVE_SCORE_SEL = ".scorecard .rating, .score:not(.cre-t-177-score-mobile):not(.cre-t-177-score-desktop) .rating";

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

    /* ===== rating text (native score only) ===== */
    function applyScorecardText(card, total, classification) {
      var ratingEl = card.querySelector(NATIVE_SCORE_SEL);
      if (!ratingEl) return;

      // span version (.scorecard on /comparison/): classify each span by its content
      var spans = ratingEl.querySelectorAll("span.ct-span");
      if (spans.length) {
        Array.prototype.forEach.call(spans, function (s) {
          var current = s.textContent.trim();
          var isNumber = /^\d+(\.\d+)?$/.test(current);
          var isWord = /^[A-Za-z][A-Za-z\s]*$/.test(current);
          if (isNumber && current !== total) s.textContent = total;
          else if (isWord && current !== classification) s.textContent = classification;
        });
        return;
      }

      // text-node version (.score on /, /home/, /compare/)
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

    /* ===== plan detail helpers ===== */
    function setPlanDetail(card, headingRegex, value) {
      Array.prototype.forEach.call(card.querySelectorAll(".plan-detail-column"), function (col) {
        var h = col.querySelector(".plan-detail-heading");
        var c = col.querySelector(".plan-detail-content .ct-span") || col.querySelector(".plan-detail-content");
        if (h && c && headingRegex.test(h.textContent) && c.textContent.trim() !== value) c.textContent = value;
      });
    }

    function planDetailValue(card, headingRegex) {
      var found = null;
      Array.prototype.forEach.call(card.querySelectorAll(".plan-detail-column"), function (col) {
        var h = col.querySelector(".plan-detail-heading");
        var c = col.querySelector(".plan-detail-content .ct-span") || col.querySelector(".plan-detail-content");
        if (h && c && headingRegex.test(h.textContent)) found = c.textContent.trim();
      });
      return found;
    }

    /* ===== partner override: turns the donor card (Lemonade <-> Spot) into the rank 1 partner =====
       Only runs when the target partner is missing from the page. */
    function applyPartnerOverride() {
      var targetKey = normalizeSlug(RANK1_PARTNER);
      var map = getCardsBySlug();
      if (map[targetKey]) return;           // target already native or already swapped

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
      card.setAttribute("data-cre-t-177-swapped", "1");
    }

    /* prices and plan details are re-written on EVERY pass for swapped cards,
       because other code (CRE-T-143 / SWF173) can restore the old partner's values */
    function syncSwappedContent() {
      var card = getPartnerCard(RANK1_PARTNER);
      if (!card || !card.hasAttribute("data-cre-t-177-swapped")) return;
      var d = PARTNER_STATIC[normalizeSlug(RANK1_PARTNER)];

      var po = card.querySelector(".cre-t-143-price-original-hidden");
      var pd = card.querySelector(".cre-t-143-discounted-price");
      if (po && po.textContent !== d.priceOriginal) po.textContent = d.priceOriginal;
      if (pd && pd.textContent !== d.priceDiscounted) pd.textContent = d.priceDiscounted;

      var swf = card.querySelector(".SWF173-price");
      if (swf) {
        if (swf.getAttribute("data-price") !== d.priceDiscounted) swf.setAttribute("data-price", d.priceDiscounted);
        var amt = swf.querySelector(".SWF173-amount");
        var amtText = d.priceDiscounted.replace("/mo", "");
        if (amt && amt.firstChild && amt.firstChild.nodeType === 3 && amt.firstChild.nodeValue.trim() !== amtText) amt.firstChild.nodeValue = amtText;
      }

      setPlanDetail(card, /reimbursement/i, d.reimbursement);
      setPlanDetail(card, /annual benefit/i, d.annualBenefit);
    }

    /* ===== plan numbers ===== */
    function updatePlanNumbers() {
      getSlotCards().forEach(function (card, i) {
        var el = card.querySelector(".plan-number");
        if (el && el.textContent.trim() !== String(i + 1)) el.textContent = String(i + 1);
      });
    }

    /* ===== main pass (never clicks Show More / Show Less) ===== */
    function runFullPass() {
      document.body.classList.add(defaultClass);
      if (!getContainers().length) return false;

      applyPartnerOverride();
      syncSwappedContent();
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
      return true;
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

        var data = partnerRatingData.filter(function (x) { return normalizeSlug(x.slug) === present[j]; })[0];
        var rel = slots[j].querySelector(NATIVE_SCORE_SEL);
        if (data && rel && rel.textContent.replace(/\s+/g, "") !== (data.total + data.classification).replace(/\s+/g, "")) return false;
      }

      // swapped card: price and annual benefit must belong to the rank 1 partner
      var sc = getPartnerCard(RANK1_PARTNER);
      if (sc && sc.hasAttribute("data-cre-t-177-swapped")) {
        var d = PARTNER_STATIC[normalizeSlug(RANK1_PARTNER)];
        var pd = sc.querySelector(".cre-t-143-discounted-price");
        if (pd && pd.textContent.trim() !== d.priceDiscounted) return false;
        var ab = planDetailValue(sc, /annual benefit/i);
        if (ab !== null && ab !== d.annualBenefit) return false;
      }

      var best = getBestOverallCard();
      if (best) {
        if (!best.querySelector(".cre-t-177-score-desktop")) return false;
        if (normalizeSlug(dataUniqueFor(best)) !== desiredSlugOrder()[0]) return false;
      }
      return true;
    }

    function verifyAndRepair() {
      if (!isEverythingCorrect()) runFullPass();
    }

    function scheduleVerify() {
      setTimeout(verifyAndRepair, 400);
      setTimeout(verifyAndRepair, 1000);
      setTimeout(verifyAndRepair, 1800);
      setTimeout(verifyAndRepair, 2500);
    }

    function initNativeToggleListener() {
      live(".oxy-read-more-link", "click", function () {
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

        const listenerInterval = setInterval(function () {
          runFullPass();
        }, 250);

        setTimeout(function () {
          clearInterval(listenerInterval);
        }, 15000);
      }
    }

    waitForElement('.plan-repeater[data-unique="comparison-table"]', init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":25},{"id":"1000258163","name":"Var #1000258163","key":null,"status":"running","changes":[{"id":1000154175,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000154174,"type":"customCode","data":{"css":".filter-options,\r\n.SWF173-price,\r\n.exit-modal {\r\n  display: none !important;\r\n}\r\n\r\nhtml body.cre-t-177 #comparison-section>.ct-section-inner-wrap {\r\n  padding-top: 25px;\r\n}\r\n\r\nhtml body.cre-t-177 .ct-div-block.plan-col-1:has(.ct-image.provider-logo) {\r\n  align-self: flex-start;\r\n}\r\n\r\n\r\nhtml body.cre-t-177 .ct-div-block.quote-row .oxy-dynamic-list:has(.plan-detail-content),\r\nhtml body.cre-t-177 .ct-div-block.plan-item .oxy-dynamic-list:has(.plan-detail-content),\r\nhtml body.cre-t-177 .best-overall-container .oxy-dynamic-list:has(.plan-detail-content) {\r\n  display: none !important;\r\n}\r\n\r\n\r\nbody.cre-t-177-default .score:not(.cre-t-177-score-mobile):not(.cre-t-177-score-desktop),\r\nbody.cre-t-177-default .scorecard {\r\n  display: none !important;\r\n}\r\n\r\n\r\nbody.cre-t-177-default .cre-t-177-score-mobile,\r\nbody.cre-t-177-default .cre-t-177-score-desktop,\r\nbody.cre-t-177-default .cre-t-177-first-bullet {\r\n  display: none;\r\n}\r\n\r\n@media screen and (min-width:992px) {\r\n  html body.cre-t-177 .plan-col-1 {\r\n    max-width: 239px;\r\n    padding: 0;\r\n    width: 24%;\r\n  }\r\n\r\n  html body.cre-t-177 .plan-col-1 .provider-link {\r\n    width: 100%;\r\n  }\r\n\r\n  html body.cre-t-177 .ct-div-block.plan-col-2 {\r\n    width: 73%;\r\n  }\r\n\r\n  html body.cre-t-177 .plan-button-container {\r\n    min-width: 300px;\r\n  }\r\n}\r\n\r\n@media screen and (max-width:991px) {\r\n  html body.cre-t-177 .quote-row .logo-score {\r\n    margin-bottom: 25px !important;\r\n    margin-top: 25px !important;\r\n  }\r\n}\r\n\r\n@media (max-width: 767px) {\r\n  body.cre-t-177-default .cre-t-177-score-mobile {\r\n    display: block !important;\r\n  }\r\n\r\n  body.cre-t-177-default .cre-t-177-first-bullet {\r\n    display: block !important;\r\n    margin-bottom: 20px;\r\n    text-align: center;\r\n    font-size: 14px;\r\n  }\r\n\r\n  html body.cre-t-177 .quote-row .logo-score {\r\n    margin-bottom: 10px !important;\r\n    margin-top: 15px !important;\r\n  }\r\n}\r\n\r\n@media (min-width: 768px) {\r\n  body.cre-t-177-default .cre-t-177-score-desktop {\r\n    display: block !important;\r\n    padding-left: 0px;\r\n  }\r\n}\r\n\r\n\/*  *\/\r\n\r\nbody.cre-t-164-default .plan-repeater[data-unique=\"comparison-table\"]>.oxy-read-more-link:not(.cre-t-164-toggle) {\r\n\r\n  display: none;\r\n}\r\n\r\nbody.cre-t-164-default .plan-repeater .rating-bar {\r\n  display: none !important;\r\n}\r\n\r\nbody.cre-t-164-default.cre-t-164-collapsed .cre-t-164-below-trupanion {\r\n  display: none !important;\r\n}\r\n\r\n\r\nbody.cre-t-164-default .plan-repeater[data-unique=\"comparison-table\"]>.cre-t-164-toggle {\r\n  display: flex !important;\r\n  visibility: visible;\r\n}\r\n\r\nbody.cre-t-164-default .plan-repeater[data-unique=\"comparison-table\"]>#cre-t-149-section:not(:nth-child(2)) {\r\n  display: none;\r\n}\r\n\r\n\r\n.cre-t-164-hide-rating-bar,\r\nhtml body.cre-t-164-default .oxy-dynamic-list>div>.trustpilot-image {\r\n  display: none;\r\n}\r\n\r\n\r\nbody.cre-t-164-default .plan-repeater[data-unique=\"comparison-table\"] .cre-t-135-container {\r\n  display: none;\r\n}\r\n\r\n\r\nbody:not(.cre-t-164-default) .cre-t-164-container {\r\n  display: none;\r\n}\r\n\r\nhtml body .cre-t-164-container {\r\n  position: relative;\r\n  font-family: \"Montserrat\", arial, sans-serif;\r\n  padding: 31px 0px;\r\n}\r\n\r\nhtml body .cre-t-164-wrapper {\r\n  display: block;\r\n}\r\n\r\nhtml body .cre-t-164-reviews {\r\n  display: block;\r\n  cursor: pointer;\r\n}\r\n\r\nhtml body .cre-t-164-review-top {\r\n  display: flex;\r\n  flex-direction: column;\r\n  justify-content: flex-start;\r\n  align-items: center;\r\n  gap: 2px;\r\n}\r\n\r\nhtml body .cre-t-164-top-content1 {\r\n  color: #000;\r\n  text-align: center;\r\n  font-family: inherit;\r\n  font-size: 16px;\r\n  font-style: normal;\r\n  font-weight: 700;\r\n  line-height: 17.6px;\r\n}\r\n\r\nhtml body .cre-t-164-total {\r\n  position: relative;\r\n  top: -1px;\r\n}\r\n\r\nhtml body .cre-t-164-star {\r\n  width: 17px;\r\n  height: 16px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  position: relative;\r\n}\r\n\r\nhtml body .cre-t-164-star svg {\r\n  width: 100%;\r\n  height: 100%;\r\n  -o-object-fit: contain;\r\n  object-fit: contain;\r\n}\r\n\r\nhtml body .cre-t-164-classification {\r\n  position: relative;\r\n  top: -1px;\r\n}\r\n\r\nhtml body .cre-t-164-top-content2 {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-end;\r\n  gap: 4px;\r\n}\r\n\r\nhtml body .cre-t-164-top-content2-text {\r\n  color: #000;\r\n  text-align: right;\r\n  font-family: inherit;\r\n  font-size: 10px;\r\n  font-style: normal;\r\n  font-weight: 400;\r\n  line-height: 16px;\r\n}\r\n\r\nhtml body .cre-t-164-top-content2-icon {\r\n  width: 7px;\r\n  height: 7px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  transform: rotate(0deg);\r\n  transition: transform 0.3s;\r\n}\r\n\r\nhtml body .cre-t-164-top-content2-icon svg {\r\n  width: 100%;\r\n  height: 100%;\r\n  -o-object-fit: contain;\r\n  object-fit: contain;\r\n}\r\n\r\nhtml body .cre-t-164-top-content1 .cre-t-164-top-content2-icon {\r\n  display: none;\r\n}\r\n\r\nhtml body .cre-t-164-review-dropdown {\r\n  display: none;\r\n  position: absolute;\r\n  right: 0px;\r\n  top: calc(100% + 18px);\r\n  z-index: 1000;\r\n  width: 287px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-wrapper {\r\n  border-radius: 4px;\r\n  position: relative;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-top {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: flex-start;\r\n  justify-content: flex-start;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content {\r\n  width: 100%;\r\n  padding: 16px 24px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content1 {\r\n  background: #441771;\r\n  border-top-left-radius: 4px;\r\n  border-top-right-radius: 4px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content2 {\r\n  background: #551e8e;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content3 {\r\n  background: #441771;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info1 {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-start;\r\n  gap: 7px;\r\n  margin-bottom: 4px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info1-icon {\r\n  width: 14px;\r\n  min-width: 14px;\r\n  height: 14px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info1-icon svg {\r\n  width: 100%;\r\n  height: 100%;\r\n  -o-object-fit: contain;\r\n  object-fit: contain;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info1-text {\r\n  color: #fff;\r\n  font-family: inherit;\r\n  font-size: 13px;\r\n  font-style: normal;\r\n  font-weight: 700;\r\n  line-height: 17.6px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info2 {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-start;\r\n  gap: 10px;\r\n  margin-bottom: 2px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info2-bar {\r\n  display: block;\r\n  height: 6px;\r\n  border-radius: 4px;\r\n  background: #fff;\r\n  background-color: rgb(255, 255, 255);\r\n  width: 100%;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-bar {\r\n  display: block;\r\n  height: 6px;\r\n  border-radius: 4px;\r\n  animation-name: animation-cret164;\r\n  animation-duration: 0.6s;\r\n  animation-timing-function: cubic-bezier(0.66, 0.01, 0.41, -0.1);\r\n  animation-delay: 0s;\r\n}\r\n\r\n@keyframes animation-cret164 {\r\n  0% {\r\n    width: 0px;\r\n  }\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info2-score {\r\n  color: #fff;\r\n  font-family: inherit;\r\n  font-size: 12px;\r\n  font-style: normal;\r\n  font-weight: 700;\r\n  line-height: 17.6px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-info3 {\r\n  color: #fff;\r\n  font-family: inherit;\r\n  font-size: 10px;\r\n  font-style: normal;\r\n  font-weight: 400;\r\n  line-height: 14px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content1 .cre-t-164-dropdown-bar {\r\n  background: #eea650;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content2 .cre-t-164-dropdown-bar {\r\n  background: #5dc087;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content3 .cre-t-164-dropdown-bar {\r\n  background: #5aacf5;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-bottom {\r\n  padding: 10px 24px 12px 24px;\r\n  background: #551e8e;\r\n  border-bottom-left-radius: 4px;\r\n  border-bottom-right-radius: 4px;\r\n  color: #fff;\r\n  font-family: inherit;\r\n  font-size: 9.5px;\r\n  font-style: normal;\r\n  font-weight: 400;\r\n  line-height: 21px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-bottom span {\r\n  color: inherit;\r\n  font-family: inherit;\r\n  font-size: inherit;\r\n  font-style: inherit;\r\n  font-weight: inherit;\r\n  line-height: inherit;\r\n  text-decoration-line: underline;\r\n  text-decoration-style: solid;\r\n  -webkit-text-decoration-skip: ink;\r\n  text-decoration-skip-ink: auto;\r\n  text-decoration-thickness: auto;\r\n  text-underline-offset: auto;\r\n  text-underline-position: from-font;\r\n  cursor: pointer;\r\n}\r\n\r\nhtml body .cre-t-164-cross {\r\n  width: 13.308px;\r\n  min-width: 13.308px;\r\n  height: 13.308px;\r\n  display: none;\r\n  align-items: center;\r\n  justify-content: center;\r\n  cursor: pointer;\r\n  position: absolute;\r\n  top: 0;\r\n  right: 0;\r\n  padding-top: 10px;\r\n  padding-right: 11.69px;\r\n  box-sizing: content-box;\r\n}\r\n\r\nhtml body .cre-t-164-cross svg {\r\n  width: 100%;\r\n  height: 100%;\r\n  -o-object-fit: contain;\r\n  object-fit: contain;\r\n}\r\n\r\nhtml body .cre-t-164-top-content1-mobile .cre-t-164-classification {\r\n  display: none;\r\n}\r\n\r\nhtml body .cre-t-164-container-parent {\r\n  margin-bottom: 25px;\r\n  margin-top: 25px;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content1 .cre-t-164-dropdown-info1 {\r\n  align-items: flex-start;\r\n}\r\n\r\nhtml body .cre-t-164-dropdown-content3 .cre-t-164-dropdown-info1 {\r\n  align-items: flex-end;\r\n}\r\n\r\nhtml body .cre-t-164-top-content1-text {\r\n  color: inherit;\r\n  text-align: inherit;\r\n  font-family: inherit;\r\n  font-size: inherit;\r\n  font-style: inherit;\r\n  font-weight: inherit;\r\n  line-height: inherit;\r\n}\r\n\r\n@media (min-width: 992px) {\r\n  html body .cre-t-164-reviews:hover .cre-t-164-review-dropdown {\r\n    display: block;\r\n  }\r\n\r\n  html body .cre-t-164-reviews:hover .cre-t-164-top-content2-icon {\r\n    transform: rotate(180deg);\r\n  }\r\n\r\n  html body .cre-t-164-reviews:hover .cre-t-164-review-top::after {\r\n    content: \"\";\r\n    width: 100%;\r\n    height: 20px;\r\n    display: block;\r\n    background: #ffffff;\r\n    position: absolute;\r\n    top: calc(100% - 1px);\r\n  }\r\n}\r\n\r\n@media (max-width: 991px) {\r\n  html body .cre-t-164-dropdown-active .cre-t-164-review-dropdown {\r\n    display: block;\r\n  }\r\n\r\n  html body .cre-t-164-dropdown-active .cre-t-164-top-content2-icon {\r\n    transform: rotate(180deg);\r\n  }\r\n\r\n  html body .cre-t-164-cross {\r\n    display: flex;\r\n  }\r\n}\r\n\r\n@media (max-width: 767px) {\r\n  html body .cre-t-164-top-content1 .cre-t-164-top-content2-icon {\r\n    display: flex;\r\n    width: 6px;\r\n    height: 6px;\r\n    position: relative;\r\n    top: 0px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content1-text .cre-t-164-classification {\r\n    top: 0;\r\n  }\r\n\r\n  html body .cre-t-164-top-content1-mobile {\r\n    display: none;\r\n    align-items: center;\r\n    justify-content: center;\r\n    gap: 3px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content1-mobile .cre-t-164-classification {\r\n    color: #000;\r\n    font-family: inherit;\r\n    font-size: 11px;\r\n    font-style: normal;\r\n    font-weight: 600;\r\n    line-height: 21px;\r\n    display: flex;\r\n    align-items: center;\r\n  }\r\n\r\n  html body .cre-t-164-total {\r\n    top: 0;\r\n  }\r\n\r\n  html body .cre-t-164-container-parent {\r\n    margin-bottom: 18px;\r\n    margin-top: 18px;\r\n    gap: 7px;\r\n  }\r\n\r\n  html body .cre-t-164-review-dropdown {\r\n    top: calc(100% + 11px);\r\n  }\r\n\r\n  html body .cre-t-164-star {\r\n    width: 14px;\r\n    height: 14px;\r\n    top: 2px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content1 {\r\n    font-size: 13px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content2-text {\r\n    font-size: 8px;\r\n    line-height: 11px;\r\n  }\r\n\r\n  html body .cre-t-164-review-top {\r\n    gap: 0;\r\n  }\r\n}\r\n\r\n@media (max-width: 370px) {\r\n  html body .cre-t-164-star {\r\n    width: 12px;\r\n    height: 12px;\r\n    top: 2px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content1 {\r\n    font-size: 11px;\r\n  }\r\n\r\n  html body .cre-t-164-top-content2-text {\r\n    font-size: 8px;\r\n    line-height: 11px;\r\n  }\r\n}\r\n\r\n@media (max-width: 360px) {\r\n  html body .cre-t-164-review-dropdown {\r\n    right: -20px;\r\n    width: 280px;\r\n  }\r\n}\r\n\r\n@media (max-width: 319px) {\r\n  html body .cre-t-164-review-dropdown {\r\n    width: 240px;\r\n  }\r\n\r\n  html body .cre-t-164-dropdown-info3 {\r\n    font-size: 9px;\r\n  }\r\n\r\n  html body .cre-t-164-dropdown-bottom {\r\n    font-size: 7.5px;\r\n  }\r\n}\r\n\r\nhtml body .cre-t-164-container .cre-t-164-wrapper .cre-t-164-reviews:hover .cre-t-164-review-dropdown {\r\n  display: none;\r\n}\r\n\r\nhtml body .cre-t-164-container .cre-t-164-wrapper .cre-t-164-top-content2-icon {\r\n  display: none;\r\n}\r\n\r\nhtml body .cre-t-164-container .cre-t-164-wrapper .cre-t-164-dropdown-active .cre-t-164-review-dropdown {\r\n  display: none !important;\r\n}\r\n\r\nhtml body .cre-t-164-container .cre-t-164-wrapper .cre-t-164-reviews {\r\n  cursor: default;\r\n}\r\n\r\n@media (max-width: 991px) {\r\n  html body .cre-t-164-dropdown-active .cre-t-164-review-dropdown {\r\n    display: none !important;\r\n  }\r\n}\r\n\r\n@media screen and (max-width:767px) {\r\n  html body .cre-t-164-container .cre-t-164-wrapper .cre-t-164-top-content2 {\r\n    display: none;\r\n  }\r\n}","js":function(convertContext){ 
(function () {
  try {
    var debug = 0;
    var variation_name = "cre-t-177";

    /* ===== CONFIG: V2 = "Lemonade", V3 = "Spot" ===== */
    var RANK1_PARTNER = "Spot";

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

    var PARTNER_STATIC = {
      spot: {
        logoSrc: "https://petinsurancegurus.com/wp-content/uploads/2026/11/spot-logo.png",
        logoSrcset: "",
        logoAlt: "Spot logo",
        href: "https://go.petinsurancegurus.com/9W598/548B3D/",
        priceOriginal: "$28.79/mo",
        priceDiscounted: "$24.90/mo",
        reimbursement: "90%",
        annualBenefit: "$10,000",
        dataUnique: "outbound-partner-clicks-Spot-Listing-Only",
        firstBullet: "Spot insures more than 1 million pets and offers plans from less than $1/day",
        descriptionHtml: '<span class="ct-span"><ul><li>Spot insures more than 1 million pets and offers plans from less than $1/day</li><li>They include 24/7 vet telehealth with every policy and offer up to 10% off for eligible discounts</li><li>Founded in 2019 and underwritten by Independence American Insurance Company</li></ul></span>',
        ratingBarHtml: '<img width="166" height="30" alt="" class="ct-image rating-stars" src="https://petinsurancegurus.com/wp-content/uploads/2025/01/5-stars.png"><div class="ct-text-block rating-text"><span class="ct-span"><p><strong>Bonus!</strong> You\'re Eligible for a $25 Visa Gift Card*</p></span></div><img width="750" height="471" alt="" class="ct-image rating-logo" src="https://petinsurancegurus.com/wp-content/uploads/2026/11/visa.svg">'
      },
      lemonade: {
        logoSrc: "https://petinsurancegurus.com/wp-content/uploads/2025/01/lemonade-logo.png",
        logoSrcset: "https://petinsurancegurus.com/wp-content/uploads/2025/01/lemonade-logo.png 600w, https://petinsurancegurus.com/wp-content/uploads/2025/01/lemonade-logo-400x85.png 400w",
        logoAlt: "Lemonade Logo",
        href: "https://go.petinsurancegurus.com/9W598/GTSC3/?sub1=Guru",
        priceOriginal: "$23.44/mo",
        priceDiscounted: "$20.28/mo",
        reimbursement: "90%",
        annualBenefit: "$20,000",
        dataUnique: "outbound-partner-clicks-Lemonade-Listing-Only",
        firstBullet: "Lemonade has the best all-around pet insurance policy at the most affordable rates. Bundle with renters insurance and save 10%",
        descriptionHtml: '<div class="ct-span"><ul class="cre-t-04-unOrderedList"><li class="cre-t-04-listItem">Lemonade has the best all-around pet insurance policy at the most affordable rates. Bundle with renters insurance and save 10%</li><li class="cre-t-04-listItem">Their user experience is world-class and it\u2019s easy to get support from their award-winning customer service team</li><li class="cre-t-04-listItem">Founded in 2015 as a certified B Corp, Lemonade donates unclaimed premium dollars to nonprofit organizations selected by policyholders</li></ul></div>',
        ratingBarHtml: '<img width="166" height="30" alt="" class="ct-image rating-stars" src="https://petinsurancegurus.com/wp-content/uploads/2025/01/5-stars.png"><div class="ct-text-block rating-text"><span class="ct-span"><p><strong>84,492</strong> people ranked Lemonade as <strong>4.9</strong> on</p></span></div><img width="121" height="36" alt="" class="ct-image rating-logo" src="https://petinsurancegurus.com/wp-content/uploads/2025/01/apple-app-store.svg">'
      }
    };

    var NATIVE_SCORE_SEL = ".scorecard .rating, .score:not(.cre-t-177-score-mobile):not(.cre-t-177-score-desktop) .rating";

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

    /* ===== rating text (native score only) ===== */
    function applyScorecardText(card, total, classification) {
      var ratingEl = card.querySelector(NATIVE_SCORE_SEL);
      if (!ratingEl) return;

      // span version (.scorecard on /comparison/): classify each span by its content
      var spans = ratingEl.querySelectorAll("span.ct-span");
      if (spans.length) {
        Array.prototype.forEach.call(spans, function (s) {
          var current = s.textContent.trim();
          var isNumber = /^\d+(\.\d+)?$/.test(current);
          var isWord = /^[A-Za-z][A-Za-z\s]*$/.test(current);
          if (isNumber && current !== total) s.textContent = total;
          else if (isWord && current !== classification) s.textContent = classification;
        });
        return;
      }

      // text-node version (.score on /, /home/, /compare/)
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

    /* ===== plan detail helpers ===== */
    function setPlanDetail(card, headingRegex, value) {
      Array.prototype.forEach.call(card.querySelectorAll(".plan-detail-column"), function (col) {
        var h = col.querySelector(".plan-detail-heading");
        var c = col.querySelector(".plan-detail-content .ct-span") || col.querySelector(".plan-detail-content");
        if (h && c && headingRegex.test(h.textContent) && c.textContent.trim() !== value) c.textContent = value;
      });
    }

    function planDetailValue(card, headingRegex) {
      var found = null;
      Array.prototype.forEach.call(card.querySelectorAll(".plan-detail-column"), function (col) {
        var h = col.querySelector(".plan-detail-heading");
        var c = col.querySelector(".plan-detail-content .ct-span") || col.querySelector(".plan-detail-content");
        if (h && c && headingRegex.test(h.textContent)) found = c.textContent.trim();
      });
      return found;
    }

    /* ===== partner override: turns the donor card (Lemonade <-> Spot) into the rank 1 partner =====
       Only runs when the target partner is missing from the page. */
    function applyPartnerOverride() {
      var targetKey = normalizeSlug(RANK1_PARTNER);
      var map = getCardsBySlug();
      if (map[targetKey]) return;           // target already native or already swapped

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
      card.setAttribute("data-cre-t-177-swapped", "1");
    }

    /* prices and plan details are re-written on EVERY pass for swapped cards,
       because other code (CRE-T-143 / SWF173) can restore the old partner's values */
    function syncSwappedContent() {
      var card = getPartnerCard(RANK1_PARTNER);
      if (!card || !card.hasAttribute("data-cre-t-177-swapped")) return;
      var d = PARTNER_STATIC[normalizeSlug(RANK1_PARTNER)];

      var po = card.querySelector(".cre-t-143-price-original-hidden");
      var pd = card.querySelector(".cre-t-143-discounted-price");
      if (po && po.textContent !== d.priceOriginal) po.textContent = d.priceOriginal;
      if (pd && pd.textContent !== d.priceDiscounted) pd.textContent = d.priceDiscounted;

      var swf = card.querySelector(".SWF173-price");
      if (swf) {
        if (swf.getAttribute("data-price") !== d.priceDiscounted) swf.setAttribute("data-price", d.priceDiscounted);
        var amt = swf.querySelector(".SWF173-amount");
        var amtText = d.priceDiscounted.replace("/mo", "");
        if (amt && amt.firstChild && amt.firstChild.nodeType === 3 && amt.firstChild.nodeValue.trim() !== amtText) amt.firstChild.nodeValue = amtText;
      }

      setPlanDetail(card, /reimbursement/i, d.reimbursement);
      setPlanDetail(card, /annual benefit/i, d.annualBenefit);
    }

    /* ===== plan numbers ===== */
    function updatePlanNumbers() {
      getSlotCards().forEach(function (card, i) {
        var el = card.querySelector(".plan-number");
        if (el && el.textContent.trim() !== String(i + 1)) el.textContent = String(i + 1);
      });
    }

    /* ===== main pass (never clicks Show More / Show Less) ===== */
    function runFullPass() {
      document.body.classList.add(defaultClass);
      if (!getContainers().length) return false;

      applyPartnerOverride();
      syncSwappedContent();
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
      return true;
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

        var data = partnerRatingData.filter(function (x) { return normalizeSlug(x.slug) === present[j]; })[0];
        var rel = slots[j].querySelector(NATIVE_SCORE_SEL);
        if (data && rel && rel.textContent.replace(/\s+/g, "") !== (data.total + data.classification).replace(/\s+/g, "")) return false;
      }

      // swapped card: price and annual benefit must belong to the rank 1 partner
      var sc = getPartnerCard(RANK1_PARTNER);
      if (sc && sc.hasAttribute("data-cre-t-177-swapped")) {
        var d = PARTNER_STATIC[normalizeSlug(RANK1_PARTNER)];
        var pd = sc.querySelector(".cre-t-143-discounted-price");
        if (pd && pd.textContent.trim() !== d.priceDiscounted) return false;
        var ab = planDetailValue(sc, /annual benefit/i);
        if (ab !== null && ab !== d.annualBenefit) return false;
      }

      var best = getBestOverallCard();
      if (best) {
        if (!best.querySelector(".cre-t-177-score-desktop")) return false;
        if (normalizeSlug(dataUniqueFor(best)) !== desiredSlugOrder()[0]) return false;
      }
      return true;
    }

    function verifyAndRepair() {
      if (!isEverythingCorrect()) runFullPass();
    }

    function scheduleVerify() {
      setTimeout(verifyAndRepair, 400);
      setTimeout(verifyAndRepair, 1000);
      setTimeout(verifyAndRepair, 1800);
      setTimeout(verifyAndRepair, 2500);
    }

    function initNativeToggleListener() {
      live(".oxy-read-more-link", "click", function () {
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

        const listenerInterval = setInterval(function () {
          runFullPass();
        }, 250);

        setTimeout(function () {
          clearInterval(listenerInterval);
        }, 15000);
      }
    }

    waitForElement('.plan-repeater[data-unique="comparison-table"]', init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":25}]},{"id":"100053197","name":"Test #100053197","type":"deploy","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100012048"],"site_area":null,"audiences":[],"goals":[],"integrations":[],"variations":[{"id":"1000258184","name":"Var #1000258184","key":null,"status":"running","changes":[{"id":1000154198,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1000154199,"type":"customCode","data":{"css":".cre-t-167-contact{\r\n    display: none !important;\r\n}\r\nhtml body .cre-t-167-vetApprovedLink {\r\n    cursor: pointer;\r\n    color: #000000;\r\n}\r\n\r\nhtml body .cre-t-167-vetApprovedLink:hover {\r\n    background: #ffffff !important;\r\n    color: #0272E4 !important;\r\n}\r\n\r\nhtml body .cre-t-167-accordion_header {\r\n    background-color: rgba(0, 0, 0, 0);\r\n    color: #000000;\r\n    padding-top: 2rem;\r\n    padding-left: 0rem;\r\n    padding-bottom: 2rem;\r\n    padding-right: 0rem;\r\n    color: inherit;\r\n    cursor: pointer;\r\n    font-size: .7em;\r\n    letter-spacing: .1em;\r\n    transition: all var(--extras-accordion-duration);\r\n    text-transform: uppercase;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    width: 100%;\r\n    border: none;\r\n    box-shadow: none;\r\n    text-align: left;\r\n    font-family: inherit;\r\n}\r\n\r\nhtml body .cre-t-167-accordion_toggle-icon {\r\n    fill: currentColor;\r\n    font-size: 1em;\r\n    height: 1em;\r\n    width: 1em;\r\n    transition: transform var(--extras-accordion-duration), opacity calc(var(--extras-accordion-duration) \/ 2);\r\n    -webkit-transition: -webkit-transform var(--extras-accordion-duration), opacity calc(var(--extras-accordion-duration) \/ 2);\r\n}\r\n\r\nhtml body .cre-t-167-accordion_item.active .cre-t-167-accordion_header,\r\nhtml body .cre-t-167-accordion_item .cre-t-167-accordion_header:hover {\r\n    color: #0272e4 !important;\r\n}\r\n\r\n@media screen and (max-width: 1060px) and (min-width:991px) {\r\n    html body .oxy-header-left img {\r\n        width: 350px !important;\r\n    }\r\n}\r\n\r\n@media screen and (max-width: 768px) {\r\n    html body .cre-t-167-vetApprovedLink {\r\n        font-size: 14px !important;\r\n    }\r\n\r\n    html body .oxy-header-right nav li{\r\n        margin-right: 10px !important;\r\n    }\r\n}\r\n\r\n@media screen and (max-width: 370px) {\r\n    html body .oxy-header-right nav li a,\r\n    html body .cre-t-167-vetApprovedLink {\r\n        font-size: 12px !important;\r\n    }\r\n}","js":function(convertContext){ 
(function () {
  try {
    var debug = 0;
    var variation_name = "cre-t-167";

    // Rendered in this order, above the existing FAQs
    let NewFAQs = [
      {
        Key: "donations",
        Question: "We donate to animal welfare charities and match your gifts",
        Answer:
          'We donate for every policy purchased through us, helping animals in need. Want to join us? Donate to the <a href="https://www.americanhumane.org/" target="_blank" rel="noopener noreferrer">American Humane Society</a> and forward your receipt to info@petinsurancegurus.com. We’ll match your donation up to $100, doubling your impact.',
      },
    ];

    function scrollToEl(selector) {
      var el = document.querySelector(selector);
      if (!el) return;
      var top = el.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({ top: top, behavior: "smooth" });
    }

    function waitForjQuery(trigger, delayInterval, delayTimeout) {
      var interval = setInterval(function () {
        if (window.jQuery !== undefined) {
          clearInterval(interval);
          trigger(window.jQuery);
        }
      }, delayInterval);
      setTimeout(function () {
        clearInterval(interval);
      }, delayTimeout);
    }

    function generateAccordianItem(faq) {
      let Question = faq.Question;
      let Answer = faq.Answer;

      return `<div class="cre-t-167-accordion_item oxy-pro-accordion_item" data-faq="${faq.Key}">
    <button class="cre-t-167-accordion_header" aria-expanded="false">
        <span class="cre-t-167-accordion_title-area oxy-pro-accordion_title-area">
            <h4 class="cre-t-167-accordion_title oxy-pro-accordion_title">${Question}</h4>
            <span class="cre-t-167-accordion_subtitle"></span>
        </span>
        <span class="cre-t-167-accordion_icon cre-t-167-accordion_icon-animate oxy-pro-accordion_icon oxy-pro-accordion_icon-animate">
            <svg class="cre-t-167-accordion_toggle-icon oxy-pro-accordion_toggle-icon">
                <use xlink:href="#Bootstrapbootstrap-icon-plus"></use>
            </svg>
        </span>
    </button>
    <div class="cre-t-167-accordion_body oxy-pro-accordion_body">
        <div class="cre-t-167-accordion_content">
            <p>${Answer}</p>
        </div>
    </div>
</div>`;
    }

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

    // Delegated listener. Pass capture = true to run before the theme's own handlers.
    function live(selector, event, callback, context = document, capture = false) {
      const liveHandler = (e) => {
        const el = e.target && e.target.closest ? e.target.closest(selector) : null;
        if (el && el !== context) {
          callback.call(el, e);
        }
      };
      context.addEventListener(event, liveHandler, capture);
    }

    // Open first, then scroll once the slide animation has finished
    function openFAQ(key) {
      console.log("click on fAq item test 167 scroll");
      window._conv_q = window._conv_q || [];
      _conv_q.push(["triggerConversion", "100038337"]);

      let itemSelector = `.cre-t-167-accordion_item[data-faq="${key}"]`;
      let item = document.querySelector(itemSelector);
      if (!item) return;

      if (!item.classList.contains("active")) {
        item.querySelector(".cre-t-167-accordion_header").click();
      }

      // Slide speed is 300ms; wait slightly longer so layout has settled
      setTimeout(function () {
        scrollToEl(`${itemSelector} .cre-t-167-accordion_header`);
      }, 350);
    }

    function eventHandler() {
      // "Donations" nav link — capture phase so the theme's nav handler can't swallow it.
      // Matches by class OR by href, so it still works if the nav re-renders and drops the class.
      live(
        ".cre-t-167-vetApprovedLink",
        "click",
        function (e) {
          console.log("click on donations");
          window._conv_q = window._conv_q || [];
          _conv_q.push(["triggerConversion", "100038361"]);
          e.preventDefault();
          e.stopPropagation();
          if (debug) console.log("clicked donations");
          openFAQ("donations");
        },
        document,
        true,
      );

      // Clicking an ORIGINAL (or 144) FAQ that is about to open -> close our 167 item.
      // Capture phase + direct DOM close, so it doesn't depend on the theme's own handler.
      live(
        ".oxy-pro-accordion_item:not(.cre-t-167-accordion_item) button",
        "click",
        function () {
          var item = this.closest(".oxy-pro-accordion_item");
          if (item && !item.classList.contains("active")) {
            closeItem(jQuery(".cre-t-167-accordion_item.active"), 300);
          }
        },
        document,
        true,
      );

      // Accordion toggle for the new (167) FAQ items
      live(".cre-t-167-accordion_item button", "click", function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        var $button = jQuery(this);
        var $item = $button.closest(".cre-t-167-accordion_item");
        var $body = $item.children(".oxy-pro-accordion_body");
        var speed = 300;

        // Opening this item -> close every other open item (original, 144 and 167)
        if (!$item.hasClass("active")) {
          closeItem(jQuery(".oxy-pro-accordion_item.active").not($item[0]), speed);
        }

        // Toggle current item open/closed
        $item.toggleClass("active");
        $body.stop(true, true).slideToggle(speed);
        $button.attr("aria-expanded", function (i, val) {
          return val === "true" ? "false" : "true";
        });
      });

      live(".cre-t-167-accordion_item button", "mousedown", function () {
        console.log("click on fAq item test 167");
        window._conv_q = window._conv_q || [];
        _conv_q.push(["triggerConversion", "100038337"]);
      });
    }

    // Close accordion item(s) directly: class, body and aria-expanded
    function closeItem($items, speed) {
      $items.each(function () {
        var $it = jQuery(this);
        $it.removeClass("active");
        $it.children(".oxy-pro-accordion_body").stop(true, true).slideUp(speed);
        $it.children("button").attr("aria-expanded", "false");
      });
    }

    // Same way as test 144: add a new nav button before the first menu item
    function addDonationLink() {
      // Contact link is present once the nav has rendered
      waitForElement('.oxy-site-navigation.header-nav ul li.menu-item a[href*="/contact-us"]', function (link) {
        let contactItem = link.closest("li.menu-item");
        if (!contactItem) return;

        // Class on Contact so it can be hidden with CSS
        contactItem.classList.add("cre-t-167-contact");

        // Donations goes last, as a sibling after Contact (not inside it)
        if (!document.querySelector(".cre-t-167-vetApprovedLink")) {
          contactItem.insertAdjacentHTML("afterend", `<li class='cre-t-167-vetApprovedLink'> Donate </li>`);
        }
      });
    }

    // If test 144 is running, wait for its FAQ item to be inserted first.
    // If it never shows up (144 not active), continue after the timeout.
    function waitFor144(callback, delayInterval = 50, delayTimeout = 1500) {
      var done = false;
      function finish() {
        if (done) return;
        done = true;
        clearInterval(interval);
        clearTimeout(timer);
        callback();
      }
      var interval = setInterval(function () {
        if (document.querySelector(".cre-t-144-accordion_item")) finish();
      }, delayInterval);
      var timer = setTimeout(finish, delayTimeout);
    }

    function init() {
      document.querySelector("body").classList.add(variation_name);

      // Insert new FAQs at the very top (above test 144's item too, if present)
      if (!document.querySelector(".cre-t-167-accordion_item")) {
        let Accordian = NewFAQs.map(generateAccordianItem).join("");
        document.querySelector(".faq-container .oxy-pro-accordion .oxy-pro-accordion_item:first-child").insertAdjacentHTML("beforebegin", Accordian);
      }

      // Safety: if another test inserts later, keep 167 first (watch for 10s)
      var container = document.querySelector(".faq-container .oxy-pro-accordion_inner") || document.querySelector(".faq-container .oxy-pro-accordion");
      if (container) {
        var keep167OnTop = function () {
          var item167 = container.querySelector(".cre-t-167-accordion_item");
          if (item167 && item167 !== container.firstElementChild) {
            container.insertBefore(item167, container.firstElementChild);
          }
        };
        var observer = new MutationObserver(keep167OnTop);
        observer.observe(container, { childList: true });
        setTimeout(function () {
          observer.disconnect();
        }, 10000);
      }

      // Whenever any other FAQ becomes active (however the theme opens it), close the 167 FAQ.
      // This watches the resulting state, so it works even if the theme's click handler is unknown.
      if (container) {
        var stateObserver = new MutationObserver(function (mutations) {
          mutations.forEach(function (m) {
            var t = m.target;
            if (!t.classList || !t.classList.contains("oxy-pro-accordion_item")) return;
            if (t.classList.contains("cre-t-167-accordion_item")) return;
            if (t.classList.contains("active")) {
              closeItem(jQuery(".cre-t-167-accordion_item.active"), 300);
            }
          });
        });
        stateObserver.observe(container, { attributes: true, attributeFilter: ["class"], subtree: true });
      }

      addDonationLink();

      // Bind handlers once
      if (!window.EventHandlerAddedTest167) {
        eventHandler();
        window.EventHandlerAddedTest167 = true;
      }
    }

    /* Initialize variation */
    waitForjQuery(
      function () {
        waitForElement(".faq-container .oxy-pro-accordion .oxy-pro-accordion_item:first-child", function () {
          // Wait for 144's FAQ only if test 144 is active on this page
          if (document.body.classList.contains("cre-t-144")) {
            waitFor144(init);
          } else {
            init();
          }
        });
      },
      50,
      15000,
    );

    addDonationLink();
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":100}]}],"audiences":[{"id":"10006103","name":"Audience #10006103","key":null,"rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"cookie","matching":{"match_type":"matches","negated":false},"value":"qa","key":"cro_mode"},{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return (new URLSearchParams(location.search).get('cro_mode')==='qa');
}}]}]}]},"type":"permanent"},{"id":"10006144","name":"Audience #10006144","key":null,"rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"is_desktop","matching":{"match_type":"equals","negated":false},"value":true}]}]}]},"type":"permanent"},{"id":"10008178","name":"Audience #10008178","key":null,"rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"campaign","matching":{"match_type":"contains","negated":true},"value":"Cro_145_mode"}]},{"OR_WHEN":[{"rule_type":"campaign","matching":{"match_type":"contains","negated":true},"value":"Cro157mode"}]}]}]},"type":"permanent"}],"segments":[],"goals":[{"id":"100034508","name":"Goal #100034508","key":null,"type":"code_trigger","rules":[]},{"id":"100034509","name":"Goal #100034509","key":null,"type":"code_trigger","rules":[]},{"id":"100034510","name":"Goal #100034510","key":null,"type":"code_trigger","rules":[]},{"id":"100034511","name":"Goal #100034511","key":null,"type":"code_trigger","rules":[]},{"id":"100034512","name":"Goal #100034512","key":null,"type":"code_trigger","rules":[]},{"id":"100034513","name":"Goal #100034513","key":null,"type":"code_trigger","rules":[]},{"id":"100034514","name":"Goal #100034514","key":null,"type":"code_trigger","rules":[]},{"id":"100034515","name":"Goal #100034515","key":null,"type":"code_trigger","rules":[]},{"id":"100034516","name":"Goal #100034516","key":null,"type":"code_trigger","rules":[]},{"id":"100034517","name":"Goal #100034517","key":null,"type":"code_trigger","rules":[]},{"id":"100034518","name":"Goal #100034518","key":null,"type":"code_trigger","rules":[]},{"id":"100034519","name":"Goal #100034519","key":null,"type":"code_trigger","rules":[]},{"id":"100034520","name":"Goal #100034520","key":null,"type":"code_trigger","rules":[]},{"id":"100034521","name":"Goal #100034521","key":null,"type":"code_trigger","rules":[]},{"id":"100035145","name":"Goal #100035145","key":null,"type":"code_trigger","rules":[]},{"id":"100035146","name":"Goal #100035146","key":null,"type":"code_trigger","rules":[]},{"id":"100035147","name":"Goal #100035147","key":null,"type":"code_trigger","rules":[]},{"id":"100038337","name":"Goal #100038337","key":null,"type":"code_trigger","rules":[]},{"id":"100038361","name":"Goal #100038361","key":null,"type":"code_trigger","rules":[]}],"locations":[{"id":"10007770","key":null,"name":"Location #10007770","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/cat-insurance\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/canada\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10008578","key":null,"name":"Location #10008578","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancerebuild.kinsta.cloud\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancerebuild.kinsta.cloud\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancerebuild.kinsta.cloud\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancerebuild.kinsta.cloud\/cat-insurance\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancerebuild.kinsta.cloud\/canada\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10008624","key":null,"name":"Location #10008624","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/cat-insurance\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10008729","key":null,"name":"Location #10008729","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":true},"value":"https:\/\/petinsurancegurus.com\/canada\/"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":true},"value":"https:\/\/petinsurancegurus.com\/cat-insurance\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10008760","key":null,"name":"Location #10008760","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/cat-insurance\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/canada\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/about-us\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/contact-us\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10008975","key":null,"name":"Location #10008975","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/cat-insurance\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/canada\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10009503","key":null,"name":"Location #10009503","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/cat-insurance\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10009591","key":null,"name":"Location #10009591","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/petinsurancegurus.com\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10009608","key":null,"name":"Location #10009608","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"petinsurancegurus.com"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10009656","key":null,"name":"Location #10009656","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/cat-insurance\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/canada\/"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_47_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10009715","key":null,"name":"Location #10009715","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/cat-insurance\/"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_44_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100010200","key":null,"name":"Location #100010200","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/stg-petinsurancerebuild-staging.kinsta.cloud\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/stg-petinsurancerebuild-staging.kinsta.cloud\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/stg-petinsurancerebuild-staging.kinsta.cloud\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/stg-petinsurancerebuild-staging.kinsta.cloud\/cat-insurance\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/stg-petinsurancerebuild-staging.kinsta.cloud\/canada\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100010639","key":null,"name":"Location #100010639","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"}]},{"OR_WHEN":[{"rule_type":"query_string","matching":{"match_type":"contains","negated":false},"value":"adgroup=insurer"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100010776","key":null,"name":"Location #100010776","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home"}]},{"OR_WHEN":[{"rule_type":"query_string","matching":{"match_type":"contains","negated":false},"value":"geo_id"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100010783","key":null,"name":"Location #100010783","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/cat-insurance\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100010975","key":null,"name":"Location #100010975","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]},{"OR_WHEN":[{"rule_type":"query_string","matching":{"match_type":"contains","negated":true},"value":"searchedbreed"}]},{"OR_WHEN":[{"rule_type":"query_string","matching":{"match_type":"contains","negated":false},"value":"geo_id"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100010998","key":null,"name":"Location #100010998","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100010999","key":null,"name":"Location #100010999","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"}]},{"OR_WHEN":[{"rule_type":"query_string","matching":{"match_type":"contains","negated":false},"value":"searchedbreed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011004","key":null,"name":"Location #100011004","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"}]},{"OR_WHEN":[{"rule_type":"query_string","matching":{"match_type":"contains","negated":true},"value":"searchedbreed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011078","key":null,"name":"Location #100011078","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011094","key":null,"name":"Location #100011094","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.cre_t_100_activated === 1));
}}]},{"OR_WHEN":[{"rule_type":"query_string","matching":{"match_type":"contains","negated":true},"value":"searchedbreed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011115","key":null,"name":"Location #100011115","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"}]},{"OR_WHEN":[{"rule_type":"query_string","matching":{"match_type":"contains","negated":true},"value":"adgroup=insurer"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_101_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011130","key":null,"name":"Location #100011130","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011156","key":null,"name":"Location #100011156","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011166","key":null,"name":"Location #100011166","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011181","key":null,"name":"Location #100011181","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011337","key":null,"name":"Location #100011337","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011407","key":null,"name":"Location #100011407","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_111_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011456","key":null,"name":"Location #100011456","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]},{"OR_WHEN":[{"rule_type":"query_string","matching":{"match_type":"contains","negated":true},"value":"&geo_id="}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011457","key":null,"name":"Location #100011457","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011459","key":null,"name":"Location #100011459","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/petinsurancegurus.com"},{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/petinsurancegurus.com\/home"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011482","key":null,"name":"Location #100011482","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/petinsurancegurus.com"},{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/petinsurancegurus.com\/home"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_115_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011487","key":null,"name":"Location #100011487","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011581","key":null,"name":"Location #100011581","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011655","key":null,"name":"Location #100011655","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011659","key":null,"name":"Location #100011659","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]},{"OR_WHEN":[{"rule_type":"query_string","matching":{"match_type":"contains","negated":false},"value":"insurer="}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011709","key":null,"name":"Location #100011709","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":true},"value":"https:\/\/petinsurancegurus.com\/canada\/"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":true},"value":"https:\/\/petinsurancegurus.com\/cat-insurance\/"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":true},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011749","key":null,"name":"Location #100011749","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011757","key":null,"name":"Location #100011757","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011814","key":null,"name":"Location #100011814","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011815","key":null,"name":"Location #100011815","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]},{"OR_WHEN":[{"rule_type":"query_string","matching":{"match_type":"contains","negated":false},"value":"cre153_loader_v2"},{"rule_type":"query_string","matching":{"match_type":"contains","negated":false},"value":"cre153_loader_v3"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011851","key":null,"name":"Location #100011851","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011911","key":null,"name":"Location #100011911","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011931","key":null,"name":"Location #100011931","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011934","key":null,"name":"Location #100011934","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancepluginupdate.kinsta.cloud\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100011952","key":null,"name":"Location #100011952","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100012048","key":null,"name":"Location #100012048","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100012090","key":null,"name":"Location #100012090","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/cat-insurance\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/canada\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100012165","key":null,"name":"Location #100012165","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/home\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/comparison\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/petinsurancegurus.com\/compare\/"}]}]}]},"trigger":{"type":"upon_run"}}],"archived_experiences":["100053090"],"features":[],"_s_t":"2026-12-01 10:29:08Z","is_debug":false};!function(){var e;!function(){"use strict";var t={679:function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0}),t.isV3EditorControl=t.getV3IframeContainer=t.domRootId=t.VE_PARAMS=t.log=void 0;const o=r(355);t.log=function(e){console.log(`%cConvert VE: ${e}`,"border: 1px solid #40b040; border-radius: 10px; padding: 3px 8px 2px 8px; background: #00ff0030; color: #008000")},t.VE_PARAMS=["visualEditor","_conv_eignore","_conv_eforce","_conv_limited","convert_action","convert_e","convert_v"],t.domRootId="convert_root",t.getV3IframeContainer=function(){return document.getElementById(o.V3_IFRAME_ID)},t.isV3EditorControl=function(e){const t=document.getElementById(o.V3_IFRAME_CONTAINER_ID),r=document.getElementById(o.V3_IFRAME_TOGGLE_ID);return t&&([t,r].includes(e)||t.contains(e)||r.contains(e))}},295:function(e,t,r){var o;Object.defineProperty(t,"__esModule",{value:!0}),t.capitalizeString=void 0;const n=r(679),l=r(339);class i{static getNodeFromSelector(e){var t;return null!==(t=document.querySelector(e))&&void 0!==t?t:null}}t.default=i,o=i,i.convertStylesheetId="__convert_styles",i.getBodyChildNodes=(e=!0)=>{const t=e?document.querySelector("body").cloneNode(!0):document.querySelector("body");return e&&([...t.querySelectorAll("body *")].filter((e=>e.onclick||e.onmousedown||e.onmouseup)).forEach((e=>["onclick","onmousedown","onmouseup"].forEach((t=>{e[t]&&(e.setAttribute("conv_"+t,e.getAttribute(t)),e.removeAttribute(t))})))),[...t.querySelectorAll("body a")].filter((e=>e.getAttribute("href"))).forEach((e=>{e.setAttribute("conv_href",e.getAttribute("href")),e.removeAttribute("href")})),[...t.querySelectorAll("body *")].forEach((e=>e.addEventListener("click",(e=>{e.stopPropagation(),e.preventDefault()}),{capture:!0})))),[...t.children].filter((e=>"SCRIPT"!==e.tagName&&e.id!==n.domRootId))},i.removeCustomCss=()=>{document.querySelectorAll("#"+o.convertStylesheetId).forEach((e=>e.remove()))},i.applyCustomCss=e=>{const t=document.createElement("style");t.id=o.convertStylesheetId,t.innerHTML=e,document.head.appendChild(t)},i.setBodyChildren=(e,t=!1)=>{const r=document.querySelector("body");Array.from(r.children).forEach((e=>{var t;"SCRIPT"!==e.tagName&&e.id!==n.domRootId&&(null===(t=e.parentNode)||void 0===t||t.removeChild(e))})),e.forEach((e=>{r.appendChild(t?e:e.cloneNode(!0))}))},i.escapeCssSelector=(e,t=!1)=>null==e?void 0:e.replaceAll(/([^\\]?)\\+(\d+)/g,t?"$1\\\\$2":"$1\\$2"),i.selectorToStorageForm=l.selectorToStorageForm,i.selectorForDisplay=l.selectorForDisplay,i.selectorToQueryForm=l.selectorToQueryForm,t.capitalizeString=function(e){var t;return String(null!==(t=null==e?void 0:e[0])&&void 0!==t?t:"").toUpperCase()+String(null!=e?e:"").slice(1)}},964:function(e,t){Object.defineProperty(t,"__esModule",{value:!0})},339:function(e,t,r){var o;Object.defineProperty(t,"__esModule",{value:!0}),t.selectorToQueryForm=t.selectorForDisplay=t.selectorToStorageForm=t.STRUCTURAL_PSEUDO_NAMES=void 0;const n=r(679),l=r(355),i=r(305);var c=r(305);Object.defineProperty(t,"STRUCTURAL_PSEUDO_NAMES",{enumerable:!0,get:function(){return c.STRUCTURAL_PSEUDO_NAMES}}),Object.defineProperty(t,"selectorToStorageForm",{enumerable:!0,get:function(){return c.selectorToStorageForm}}),Object.defineProperty(t,"selectorForDisplay",{enumerable:!0,get:function(){return c.selectorForDisplay}}),Object.defineProperty(t,"selectorToQueryForm",{enumerable:!0,get:function(){return c.selectorToQueryForm}});class a{static getNodeFromSelector(e){var t;return null!==(t=document.querySelector(e))&&void 0!==t?t:null}}t.default=a,o=a,a.convertStylesheetId="__convert_styles",a.removeCustomCss=()=>{document.querySelectorAll("#"+o.convertStylesheetId).forEach((e=>e.remove()))},a.applyCustomCss=e=>{const t=document.createElement("style");t.id=o.convertStylesheetId,t.innerHTML=e,document.head.appendChild(t)},a.escapeCssSelector=(e,t=!1)=>null==e?void 0:e.replaceAll(/([^\\]?)\\+(\d+)/g,t?"$1\\\\$2":"$1\\$2"),a.selectorToStorageForm=i.selectorToStorageForm,a.selectorForDisplay=i.selectorForDisplay,a.selectorToQueryForm=i.selectorToQueryForm,a.kebabiseCamelCase=e=>e.replace(/([A-Z])/g,"-$1").toLowerCase(),a.capitalise=e=>e&&e[0].toUpperCase()+e.slice(1),a.queryByChangeId=e=>document.querySelectorAll(`[data-convert-change-id="${e}"]`),a.queryExtendedSelector=e=>{const t=document.querySelectorAll(a.selectorToQueryForm(e.value)),r=a.queryByChangeId(e.changeId),o=[...r.length>0?r:t],i=e.changeId?o.filter((t=>{var r;return!(null===(r=t.parentElement)||void 0===r?void 0:r.closest(`[data-convert-change-id="${e.changeId}"]`))})):o;return document.getElementById(l.V3_IFRAME_ID)?i.filter((e=>!(0,n.isV3EditorControl)(e))):i}},305:function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.selectorToQueryForm=t.getCleanedPageHtml=t.getElementsHtmlBySelector=t.selectorForDisplay=t.selectorToStorageForm=t.STRUCTURAL_PSEUDO_NAMES=void 0,t.STRUCTURAL_PSEUDO_NAMES=new Set(["active","after","any-link","before","blank","checked","current","default","defined","dir","disabled","drop","empty","enabled","first","first-child","first-of-type","fullscreen","future","focus","focus-visible","focus-within","has","host","host-context","hover","indeterminate","in-range","invalid","is","lang","last-child","last-of-type","left","link","local-link","marker","not","nth-child","nth-col","nth-last-child","nth-last-col","nth-last-of-type","nth-of-type","only-child","only-of-type","optional","out-of-range","past","placeholder","placeholder-shown","read-only","read-write","required","right","root","scope","selection","target","target-within","user-invalid","valid","visited","where"]);const r=/^:?([a-zA-Z][a-zA-Z0-9-]*)(?:\(|$|[^a-zA-Z0-9-])/;function o(e,o){const n=r.exec(e.slice(o+1));return!(!n||!t.STRUCTURAL_PSEUDO_NAMES.has(n[1]))}function n(e,t){let r=t+1;const o=e.length;for(;r<o&&"]"!==e[r];)if("\\"===e[r])r+=2;else if('"'===e[r]||"'"===e[r]){const t=e[r];for(r++;r<o&&e[r]!==t;)"\\"===e[r]&&r++,r++;r++}else r++;return r<o?r+1:r}t.selectorToStorageForm=function(e){return null==e?void 0:e.replaceAll(/\\([:|])/g,"$1")},t.selectorForDisplay=function(e){return null==e?void 0:e.replaceAll(/\\([^[\]0-9a-fA-F\s])/g,"$1")};const l=["script:not([src])","style",'link[rel="stylesheet"]',"#convert_root","[data-convert]",'[id^="convert-"]',"noscript",'iframe[style*="display: none"]','iframe[style*="display:none"]'].join(", ");t.getElementsHtmlBySelector=function(e){const t=document.querySelectorAll(e);let r="";return t.forEach((e=>{r+=e.outerHTML})),r.length>2e4&&(r=r.substring(0,2e4)+"\x3c!-- truncated --\x3e"),r||(r=`\x3c!-- no elements matched "${e}" --\x3e`),r},t.getCleanedPageHtml=function(){const e=document.body.cloneNode(!0);e.querySelectorAll(l).forEach((e=>e.remove())),e.querySelectorAll("script[src]").forEach((e=>{e.textContent=""})),e.querySelectorAll("svg").forEach((e=>{for(;e.firstChild;)e.removeChild(e.firstChild)}));let t=e.outerHTML.replace(/[^\S\n]+/g," ").replace(/\n[^\S\n]*/g,"\n").replace(/\n{2,}/g,"\n");return t.length>8e4&&(t=t.substring(0,8e4)+"\x3c!-- truncated --\x3e"),t},t.selectorToQueryForm=function(e){if(!e)return e;let t="",r=0;const l=e.length;for(;r<l;){const l=e[r];if("["!==l)"\\"!==l?":"!==l?"|"!==l?(t+=l,r++):(t+=String.raw`\|`,r++):(t+=o(e,r)?":":String.raw`\:`,r++):(t+=e.slice(r,r+2),r+=2);else{const o=n(e,r);t+=e.slice(r,o),r=o}}return t}},355:function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.OPACITY_TIMEOUT=t.V3_OVERLAY_HEADER_ID=t.V3_IFRAME_TOGGLE_ID=t.V3_IFRAME_CONTAINER_ID=t.V3_IFRAME_ID=void 0,t.V3_IFRAME_ID="convert-visual-editor-iframe",t.V3_IFRAME_CONTAINER_ID="convert-visual-editor-iframe-container",t.V3_IFRAME_TOGGLE_ID="convert-visual-editor-toggle-button",t.V3_OVERLAY_HEADER_ID="convert-visual-editor-overlay-header",t.OPACITY_TIMEOUT="0.4s"}},r={};function o(e){var n=r[e];if(void 0!==n)return n.exports;var l=r[e]={exports:{}};return t[e](l,l.exports,o),l.exports}var n={};!function(){var e=n;Object.defineProperty(e,"__esModule",{value:!0});const t=o(295);o(964);const r=o(679),l={rearrange(e,t){var r;const o=null==e?void 0:e.parentElement,n=t>[...o.children].findIndex((t=>t.id===e.id))?t+1:t;null===(r=null==e?void 0:e.setAttribute)||void 0===r||r.call(e,"data-convert",""),t<o.children.length-1?null==o||o.insertBefore(e,null==o?void 0:o.children.item(n)):null==o||o.appendChild(e)},safeSetAttribute(e,t,r){if(e){const o=document.querySelector(e);o&&(o[t]=r)}},replaceCustomVariables(e){return this.variables&&"object"==typeof this.variables?e.replaceAll(/{{(\w+)}}/g,((e,t)=>t in this.variables?this.variables[t]:e)):e},applyStyles(e,t,r,o){var n;if(r=JSON.parse(r),e){let l="";Object.keys(r).forEach((n=>{const i=n.replaceAll(/([A-Z])/g,(e=>"-"+e.toLowerCase()));if("backgroundImage"===n)if(o)l+="position: relative; overflow: hidden; ",this.insertAdjacentHTML(e,"beforeend",`<img data-selector="${t}" src="${r[n]}" alt="" style="position: absolute; left: 0; top: 0; width: 100%; z-index: 9999;" />`);else{l+=`${i}: `,l+=["none","unset"].includes(r[n])?`${r[n]}; `:`url('${r[n]}'); `}else{const e=r[n],t=["left","top","width","height","bottom","right"].includes(n)&&String(parseInt(e))===String(e)?"px":"";l+=`${i}: ${e}${t} ${["left","top","bottom","right"].includes(n)?"!important":""}; `}})),e.style.cssText+=l,null===(n=null==e?void 0:e.setAttribute)||void 0===n||n.call(e,"data-convert","")}return this},insertAdjacentHTML(e,t,r,o,n="html"){if(this.skipInsertedElements)return;const l=this._getExistingInsertedElement(e,o,t,n),i=this._addMarker(this.replaceCustomVariables(r),t,o,n);switch(l?l.outerHTML=i:null==e||e.insertAdjacentHTML(t,i),t){case"beforebegin":return null==e?void 0:e.previousElementSibling;case"afterbegin":return null==e?void 0:e.firstElementChild;case"beforeend":return null==e?void 0:e.lastElementChild;case"afterend":return null==e?void 0:e.nextElementSibling}},_getExistingInsertedElement(e,t,r,o){var n,l,i;if(!t||!r)return;const c=`[data-convert-insert-${r}-${o}="${(null!=t?t:"").replaceAll(/([\\"\]])/g,"\\$1")}"]`;switch(r){case"beforebegin":case"afterend":return null!==(l=null===(n=null==e?void 0:e.parentElement)||void 0===n?void 0:n.querySelector(c))&&void 0!==l?l:void 0;case"afterbegin":case"beforeend":return null!==(i=null==e?void 0:e.querySelector(c))&&void 0!==i?i:void 0}},_addMarker(e,t,r,o){if(!e)return"";const n=document.createElement("div");n.innerHTML=(null!=e?e:"").trim();const l=1===n.childElementCount?n.firstElementChild:n;return l.dataset[`convertInsert${this._capitalise(t)}${this._capitalise(o)}`]=r,l.dataset.convert="",l.outerHTML},_capitalise(e){return e&&e[0].toUpperCase()+e.slice(1)},matchUrl(e,t){const r=e.substring(0,e.indexOf("?")<0?e.length:e.indexOf("?"));if(r===t||e===t)return!0;try{if(t.startsWith("http://www.")||t.startsWith("https://www.")?(t.startsWith("http://www.")&&(t=t.replace("http://www.","http://(www.)?")),t.startsWith("https://www.")&&(t=t.replace("https://www.","https://(www.)?"))):t.startsWith("http://")?t=t.replace("http://","http://(www.)?"):t.startsWith("https://")&&(t=t.replace("https://","https://(www.)?")),t.endsWith("/")||(t+="/"),r.match(t+"?$"))return!0}catch(e){return!1}return!1},about(){return"I am T:v1"},applyChange(e,o,n,l){var i,c,a,s,d,u;const h=new URLSearchParams(location.search);r.VE_PARAMS.forEach((e=>h.delete(e)));const v=h.size?"?"+h.toString():"";if(n&&!this.matchUrl(window.location.origin+window.location.pathname+v+window.location.hash,n))return!0;if(o.lockToDevice&&((null!==(i=o.lockToDevice.minWidth)&&void 0!==i?i:0)>=window.innerWidth||(null!==(c=o.lockToDevice.maxWidth)&&void 0!==c?c:9e4)<window.innerWidth))return(0,r.log)(`change to <${e}> is ignored for the current device screen width (${window.innerWidth}px). Locked to ${JSON.stringify(o.lockToDevice)}`),!0;const p=o.originalSelector!==e&&o.originalSelector?o.originalSelector:e,m=[...null!==(a=document.querySelectorAll(p))&&void 0!==a?a:[]],f=l?m.filter((e=>{var t;return!(null===(t=e.parentElement)||void 0===t?void 0:t.closest(`[data-convert-change-id="${l}"]`))})):m;if(!window.__convertVisualEditorAppLoaded)switch(null===(s=o.popupTrigger)||void 0===s?void 0:s.type){case"click":case"load":f.forEach((e=>{var t;!function(e,t,r){var o;const n=String(null!==(o=e.getAttribute(t))&&void 0!==o?o:"").trim().replaceAll(new RegExp(String.raw`\s*(window\.)?convertPopups.open\('[^']+'\);?\s*`,"g"),"");e.setAttribute(t,`window.convertPopups.open('${r}'); ${n.trim()}`)}(e,"on"+(null===(t=o.popupTrigger)||void 0===t?void 0:t.type),o.popupTrigger.id)}));break;case"scroll":window.convertPopups.registerScrollTrigger(p,o.popupTrigger.id)}if(!f.length)return null;o.elementId&&(f[0].id=o.elementId,null===(u=null===(d=f[0])||void 0===d?void 0:d.setAttribute)||void 0===u||u.call(d,"data-convert","")),l&&f.forEach((e=>{e.dataset.convertChangeId!==String(l)&&(e.dataset.convertChangeId=String(l))})),o.outerHtml&&f.forEach(((e,t)=>{var r,n,i,c;if(!(null==e?void 0:e.parentNode))return;const a=e.parentNode,s=Array.from(a.children).indexOf(e),d=document.createElement("div"),u=this.replaceCustomVariables(o.outerHtml);d.innerHTML="<"===u.trim().slice(0,1)&&">"===u.trim().slice(-1)?u:`<div>${u}</div>`,(null!==(r=o.assignedElementId)&&void 0!==r?r:e.id)&&(d.children[0].id=null!==(n=o.assignedElementId)&&void 0!==n?n:e.id),null===(c=null===(i=d.childNodes[0])||void 0===i?void 0:i.setAttribute)||void 0===c||c.call(i,"data-convert",""),a.replaceChild(d.childNodes[0],e);const h=a.children[s];f[t]=h,l&&h&&(h.dataset.convertChangeId=String(l))})),o.innerText&&f.forEach((e=>{var t;const r=document.createElement("textarea");r.innerHTML=this.replaceCustomVariables(o.innerText),e.innerText=r.value,null===(t=null==e?void 0:e.setAttribute)||void 0===t||t.call(e,"data-convert",""),r.remove()}));const g=[];return o.insertHtml&&f.forEach((r=>{Object.keys(o.insertHtml).forEach((n=>{if(o.insertHtml[n]){const i=this.insertAdjacentHTML(r,n,o.insertHtml[n],e);if(!(i instanceof HTMLElement))return;i.dataset[`convertInsert${(0,t.capitalizeString)(n)}Html`]=e,l&&i.dataset.convertChangeId!==String(l)&&(i.dataset.convertChangeId=String(l)),g.push(i)}}))})),o.insertImage&&f.forEach((e=>{const t=this.insertAdjacentHTML(e,"afterbegin",o.insertImage);g.push(t)})),o.imageSourceSet&&f.forEach((e=>{const t=this.insertAdjacentHTML(e,"afterbegin",o.imageSourceSet);g.push(t)})),o.styles&&f.forEach((t=>{this.applyStyles(t,e,o.styles,o.setImageAsBadge)})),o.rearrange>=0&&this.rearrange(f[0],o.rearrange),{elements:f,insertedElements:g}}};e.default=l}(),e=n}(),window.convert_temp=window.convert_temp||{},convert_temp.toolkit=e.default}();
		
			
			window.convert = window.convert || {};
			if (window.convert_temp) {
				if (convert_temp.jQuery) convert.$ = convert_temp.jQuery;
				convert.T = window.convert_temp.toolkit;
				delete window.convert_temp;
			}
			
		
		const convertMap={"fire":"S","args":"D","err":"M","removeListeners":"C","experience":"L","variation":"N","match_type":"Wt","matching":"Qt","tld":"Zt","hosts":"Yt","splitTests":"Ae","enableVariation":"Ne","triggerExperimentVariation":"Te","triggerExperienceVariation":"Pe","variationId":"qe","assignVariation":"Ve","executeMissingDataExperiences":"Be","visitorId":"ze","triggerIntegrations":"Ge","checkExperiments":"He","checkExperiences":"We","doNotRunExperiences":"Qe","disableExperience":"Je","enableExperience":"Ke","disableVariation":"Ze","executeExperiment":"Ye","executeExperience":"Xe","executeExperienceLooped":"ii","experiences":"ni","breakExecution":"ai","isPreview":"ui","splitTest":"gi","debugData":"fi","global_js":"ki","variations":"Si","changes":"$i","placeholders":"Ci","settings":"Ei","project":"ji","putData":"Pi","bucketing":"qi","eventType":"Vi","runVariation":"Qi","locations":"Ki","trigger":"Zi","firstTime":"Yi","isQAOverlay":"Xi","previewExperience":"ts","isAudienceAgnostic":"es","decidedVariation":"ss","forcedExperience":"rs","selectVariationById":"us","visitorProperties":"gs","enableTracking":"ws","environment":"Is","experience_id":"xs","variation_id":"ks","experienceName":"Ss","experience_name":"$s","variationName":"Ds","global_css":"Es","split_original":"Ts","consentRequired":"Vs","traffic_allocation":"Bs","secure":"zs","forceCookieSecure":"Js","experiencesGoals":"Dr","goals":"Mr","currentData":"Er","domains":"Fr","geo":"Gr","weather":"Hr","sessionHash":"sn","archived_experiences":"cn","durable_visitor_id":"ln","returning":"un","activatedFirstTime":"Mn","activated_first_time":"Cn","isPreviewURL":"jn","segmentId":"Nn","selectCustomSegmentsByIds":"Tn","goalId":"Vn","goal_id":"Un","triggerConversion":"wo","customDimensions":"yo","triggerConversions":"Io","sendRevenue":"bo","fromAutoPickRevenue":"ko","forceMultiple":"So","pushRevenue":"$o","recheck_goals":"Do","recheckGoals":"Mo","processDone":"jo","tracked_items":"To","triggering_type":"zo","only_where_experience_runs":"Jo","ga_event":"th","bucketingData":"oh","goalData":"hh","min_order_value":"ah","max_order_value":"dh","account_id":"xh","contentSecurityPolicyNonce":"kh","setClientLevel":"Oh","customDomain":"Nh","isTrackingEnabled":"qh","getVisitorSegments":"Vh","pluginId":"Bh","releaseQueue":"zh","placeVisitorIntoSegment":"Kh","checkSegments":"Zh","checkSegmentLooped":"Xh","putSegments":"da","screenWidth":"ma","screenHeight":"_a","isRuleMatched":"La","OR":"Na","negated":"qa","AND":"Va","OR_WHEN":"Ba","rule_type":"Ga","utc_offset":"Ka","getUrl":"ec","getUrlWithQuery":"rc","getQueryString":"nc","getPageTagPageType":"hc","getPageTagCategoryId":"ac","getPageTagCategoryName":"lc","getPageTagProductSku":"dc","getPageTagProductName":"uc","getPageTagProductPrice":"gc","getPageTagCustomerId":"fc","getPageTagCustom1":"vc","getPageTagCustom2":"mc","getPageTagCustom3":"_c","getPageTagCustom4":"wc","getWeatherCondition":"yc","getJsCondition":"Ic","useSignals":"bc","getIsDesktop":"xc","getIsMobile":"kc","getIsTablet":"Sc","getUserAgent":"$c","getOs":"Dc","getBrowserVersion":"Mc","getBrowserName":"Cc","getProjectTimeMinuteOfHour":"Ec","getProjectTimeHourOfDay":"Oc","getProjectTimeDayOfWeek":"jc","getLocalTimeMinuteOfHour":"Ac","getLocalTimeHourOfDay":"Rc","getLocalTimeDayOfWeek":"Lc","getBucketedIntoSegment":"Nc","getBucketedIntoExperience":"Tc","getVisitsCount":"Pc","getVisitorType":"qc","getVisitorId":"Vc","getVisitorDataExists":"Uc","getCookie":"Bc","getVisitDuration":"Fc","getGoalTriggered":"zc","getPagesVisitedCount":"Gc","getLanguage":"Hc","getDaysSinceLastVisit":"Wc","getRegion":"Qc","getCountry":"Jc","getCity":"Kc","getAvgTimePage":"Zc","getSourceName":"Yc","getMedium":"Xc","getKeyword":"el","getCampaign":"il","redistribute":"gl","batchSize":"Il","releaseInterval":"bl","sdkKey":"Ol","enrichData":"Ll","visitors":"Nl","tracking":"Pl","disableTracking":"Wl","matchRulesByField":"ud","locationProperties":"gd","selectLocations":"yd","identityField":"Id","site_area":"bd","audiences":"xd","matching_options":"Sd","throttleChanges":"Cu","useMutationObserver":"Eu","showBody":"Ru","currentExperiences":"Wu","changeId":"Ju","renderComplete":"eg","usePolling":"og","useSPAOptimizations":"bg","currentUrl":"Sg","isRedirect":"$g","isEditor":"Dg","multipage_pages":"Bg","percentage":"Zg","allow_crossdomain_tracking":"ff","integrations":"Sf","google_analytics":"Cf","integration":"Lf","integrationVariables":"Tf","data_anonymization":"qf","isIntercepting":"rp","auto_revenue_tracking":"op","quantity":"hp","no_wait_pageview":"lp","measurementId":"fp","user_id":"wp","user_properties":"yp","_elevar_internal":"Ip","cookie_expires":"bp","getSegments":"Dp","identify":"sv","preventBodyAutoshow":"rv","resetData":"nv","fromApi":"ov","consentGiven":"hv","setIntegrationVariable":"av","triggerLocation":"cv","enablePreview":"lv","disablePreview":"dv","onAdditionalData":"uv","getAllVisitorData":"fv","getCurrentVisitorData":"vv","getUserData":"mv","getUrlParameter":"_v","crazyegg":"Fv","clicktale":"zv","hotjar":"Gv","baidu":"Hv","clicky":"Wv","cnzz":"Qv","econda":"Jv","eulerian":"Kv","gosquared":"Zv","heapanalytics":"Yv","mouseflow":"Xv","piwik":"tm","segmentio":"im","sitecatalyst":"sm","ysance":"rm","custom_domain":"am","preview":"lm","isLocationAgnostic":"dm","editor":"um","delayRun":"pm","do_not_track":"Mm","global_privacy_control":"Cm","runExperiences":"Rm","variables":"Tm","global_javascript":"qm","global_javascript_placeholders":"Hm","locationAgnostic":"Jm","audienceAgnostic":"Km","visitor_insights":"e_","sampling_rate":"i_","tracking_id":"s_","customDomainVersion":"r_","visitorInsightsId":"n_","nonCollectingExperiences":"o_","signals_enabled":"h_","delayContinuousActivation":"a_","interceptEventsEarly":"c_","customVariable":"l_","browsing":"u_","thisRun":"f_","kissmetrics":"dC","mixpanel":"kR","luckyorange":"Xk","googletagmanager":"Uf","microsoft_clarity":"We","twipla":"mr","woopra":"De","yandex":"ao"};const convertPlaceholders = {};(()=>{var t,e,i,s,r,n,o,h,a,c=Object.create,l=Object.defineProperty,d=Object.getOwnPropertyDescriptor,u=Object.getOwnPropertyNames,g=Object.getPrototypeOf,f=Object.prototype.hasOwnProperty,p=(t=function(t){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+t+'" is not supported')},typeof require<"u"?require:typeof Proxy<"u"?new Proxy(t,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):t),v=(e={o(t,e){!function(){let t=this,i=t=>(new TextEncoder).encode(t);function s(t,e){let s,r,n,o,h,a,c,l;for("string"==typeof t&&(t=i(t)),s=3&t.length,r=t.length-s,n=e,h=3432918353,a=461845907,l=0;l<r;)c=255&t[l]|(255&t[++l])<<8|(255&t[++l])<<16|(255&t[++l])<<24,++l,c=(65535&c)*h+(((c>>>16)*h&65535)<<16)&4294967295,c=c<<15|c>>>17,c=(65535&c)*a+(((c>>>16)*a&65535)<<16)&4294967295,n^=c,n=n<<13|n>>>19,o=5*(65535&n)+((5*(n>>>16)&65535)<<16)&4294967295,n=27492+(65535&o)+(((o>>>16)+58964&65535)<<16);switch(c=0,s){case 3:c^=(255&t[l+2])<<16;case 2:c^=(255&t[l+1])<<8;case 1:c^=255&t[l],c=(65535&c)*h+(((c>>>16)*h&65535)<<16)&4294967295,c=c<<15|c>>>17,c=(65535&c)*a+(((c>>>16)*a&65535)<<16)&4294967295,n^=c}return n^=t.length,n^=n>>>16,n=2246822507*(65535&n)+((2246822507*(n>>>16)&65535)<<16)&4294967295,n^=n>>>13,n=3266489909*(65535&n)+((3266489909*(n>>>16)&65535)<<16)&4294967295,n^=n>>>16,n>>>0}let r=s;if(r.v2=function(t,e){"string"==typeof t&&(t=i(t));let s,r=t.length,n=e^r,o=0;for(;r>=4;)s=255&t[o]|(255&t[++o])<<8|(255&t[++o])<<16|(255&t[++o])<<24,s=1540483477*(65535&s)+((1540483477*(s>>>16)&65535)<<16),s^=s>>>24,s=1540483477*(65535&s)+((1540483477*(s>>>16)&65535)<<16),n=1540483477*(65535&n)+((1540483477*(n>>>16)&65535)<<16)^s,r-=4,++o;switch(r){case 3:n^=(255&t[o+2])<<16;case 2:n^=(255&t[o+1])<<8;case 1:n^=255&t[o],n=1540483477*(65535&n)+((1540483477*(n>>>16)&65535)<<16)}return n^=n>>>13,n=1540483477*(65535&n)+((1540483477*(n>>>16)&65535)<<16),n^=n>>>15,n>>>0},r.v3=s,typeof e<"u")e.exports=r;else{let e=t.murmur;r.noConflict=function(){return t.murmur=e,r},t.murmur=r}}()}},function(){return i||(0,e[u(e)[0]])((i={exports:{}}).exports,i),i.exports}),m=class{constructor(t,{h:e}={}){this.u={},this.p={},this._=e,this.I=t?.k||(t=>t)}on(t,e){(this.u[t]=this.u[t]||[]).push(e),Object.hasOwnProperty.call(this.p,t)&&this.S(t,this.p[t].D,this.p[t].M)}C(t){Object.hasOwnProperty.call(this.u,t)&&delete this.u[t],Object.hasOwnProperty.call(this.p,t)&&delete this.p[t]}S(t,e=null,i=null,s=!1){for(let s of this.u[t]||[])if(Object.hasOwnProperty.call(this.u,t)&&"function"==typeof s)try{s.apply(null,[this.I(e),i])}catch{}s&&!Object.hasOwnProperty.call(this.p,t)&&(this.p[t]={D:e,M:i})}},_=((s=_||{}).O="convert.com_variation_not_decided",s),w=["events","Mr","xd","Ki","segments","ni","cn","experiences.variations","features","features.variables"],y={j:"Mr",A:"xd",location:"Ki",R:"segments",L:"ni",N:"experiences.variations",T:"features"},I="Unsupported response type",b=((r=b||{})[r.P=0]="TRACE",r[r.V=1]="DEBUG",r[r.U=2]="INFO",r[r.B=3]="WARN",r[r.ERROR=4]="ERROR",r[r.F=5]="SILENT",r),x=((n=x||{}).G="log",n.P="trace",n.V="debug",n.U="info",n.B="warn",n.ERROR="error",n),k=((o=k||{}).H="convert.com_no_data_found",o.W="convert.com_need_more_data",o),S=((h=S||{}).J="country",h.K="browser",h.Z="devices",h.Y="source",h.X="campaign",h.tt="visitorType",h.et="customSegments",h),$="data-convert",D="convert-hide-body",M="convert-css",C=["trace","debug","info","warn","error","log"],E=[{s:"google.",q:"q"},{s:"search.yahoo.",q:"p"},{s:"bing.com/search",q:"q"},{s:"search.about.com",q:"q"},{s:"alexa.com/search",q:"q"},{s:"ask.com",q:"q"},{s:"aol/search",q:"q"},{s:"yandsearch",q:"text"}],O={it:1,st:1,rt:1,nt:1,ot:1,ht:1,ct:1,lt:1,dt:1,ut:1,gt:1,ft:1,vt:1,_t:1,wt:1,yt:1,It:1,bt:1,xt:1,kt:1,St:1,$t:1,Dt:1,Mt:1,Ct:1,Et:1,Ot:1,jt:1},j={At:1,Rt:1,Lt:1},A=new Error("Aborting execution."),R=((a=R||{}).Nt="g",a.Tt="v",a);function L(t){return Array.isArray(t)&&t.length>0}function N(t,e,i,s=!1){try{if("object"==typeof t){let i=e.split(".").reduce((t,e)=>t[e],t);if(i||s&&(!1===i||0===i))return i}}catch{}return typeof i<"u"?i:null}function T(...t){let e=t=>t&&"object"==typeof t;return t.reduce((t,i)=>(Object.keys(i).forEach(s=>{let r=t[s],n=i[s];t[s]=Array.isArray(r)&&Array.isArray(n)?[...new Set([...n,...r])]:e(r)&&e(n)?T(r,n):n}),t),{})}function P(t){return"object"==typeof t&&null!==t&&Object.keys(t).length>0}var q=(t,e)=>{if(t===e)return!0;if("object"!=typeof t||"object"!=typeof e||null==t||null==e)return!1;let i=Object.keys(t),s=Object.keys(e);if(i.length!=s.length)return!1;for(let r of i){if(!s.includes(r))return!1;if("function"==typeof t[r]||"function"==typeof e[r]){if(t[r].toString()!=e[r].toString())return!1}else if(!q(t[r],e[r]))return!1}return!0},V=((t,e,i)=>(i=null!=t?c(g(t)):{},((t,e,i,s)=>{if(e&&"object"==typeof e||"function"==typeof e)for(let i of u(e))!f.call(t,i)&&void 0!==i&&l(t,i,{get:()=>e[i],enumerable:!(s=d(e,i))||s.enumerable});return t})(t&&t.Pt?i:l(i,"default",{value:t,enumerable:!0}),t)))(v());function U(t){return t.replace(/(?:^\w|[A-Z]|\b\w)/g,function(t,e){return 0===e?t.toLowerCase():t.toUpperCase()}).replace(/\s+/g,"")}function B(t,e=9999){return V.default.v3(String(t),e)}function F(t){if("number"==typeof t)return Number.isFinite(t);if("string"!=typeof t||!/^-?(?:(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?|\.\d+)$/.test(t))return!1;let e=parseFloat(t.replace(/,/g,""));return Number.isFinite(e)}function z(t){if("number"==typeof t)return t;let e=String(t).split(",");return parseFloat("0"==e[0]?String(t).replace(/,/g,"."):String(t).replace(/,/g,""))}var G=class{static equals(t,e,i){return Array.isArray(t)?this.qt(-1!==t.indexOf(e),i):P(t)?this.qt(-1!==Object.keys(t).indexOf(String(e)),i):(t=String(t),e=String(e),t=t.valueOf().toLowerCase(),e=e.valueOf().toLowerCase(),this.qt(t===e,i))}static less(t,e,i){return typeof(t=F(t)?z(t):t)==typeof(e=F(e)?z(e):e)&&this.qt(t<e,i)}static lessEqual(t,e,i){return typeof(t=F(t)?z(t):t)==typeof(e=F(e)?z(e):e)&&this.qt(t<=e,i)}static contains(t,e,i){return t=String(t),e=String(e),t=t.valueOf().toLowerCase(),0===(e=e.valueOf().toLowerCase()).replace(/^([\s]*)|([\s]*)$/g,"").length?this.qt(!0,i):this.qt(-1!==t.indexOf(e),i)}static isIn(t,e,i=!1,s="|"){let r=String(t).split(s).map(t=>String(t));"string"==typeof e&&(e=e.split(s)),Array.isArray(e)||(e=[]),e=e.map(t=>String(t).valueOf().toLowerCase());for(let t=0;t<r.length;t++)if(-1!==e.indexOf(r[t]))return this.qt(!0,i);return this.qt(!1,i)}static startsWith(t,e,i){return t=String(t).valueOf().toLowerCase(),e=String(e).valueOf().toLowerCase(),this.qt(0===t.indexOf(e),i)}static endsWith(t,e,i){return t=String(t).valueOf().toLowerCase(),e=String(e).valueOf().toLowerCase(),this.qt(-1!==t.indexOf(e,t.length-e.length),i)}static regexMatches(t,e,i){t=String(t).valueOf().toLowerCase(),e=String(e).valueOf();let s=new RegExp(e,"i");return this.qt(s.test(t),i)}static exists(t,e,i){return this.qt(null!=t&&""!==t,i)}static Vt(t,e,i){return this.qt(null==t||""===t,i)}static qt(t,e=!1){return e?!t:t}};G.equalsNumber=G.equals,G.matches=G.equals,G.doesNotExist=G.Vt;var H=G,W="ConvertAgent/1.0",Q=t=>!["GET","HEAD","DELETE","TRACE","OPTIONS"].includes(t.toUpperCase()),J=(t,e,i)=>{let s="";return P(t)&&!Q(e)&&(s="old-nodejs"!==i.runtime?Object.keys(t).map(e=>`${encodeURIComponent(e)}=${encodeURIComponent(t[e])}`).join("&"):i.Ut.stringify(t)),s&&`?${s}`},K={request(t){let e=t?.method?.toUpperCase()||"GET",i=t?.path?t.path.startsWith("/")?t.path:`/${t.path}`:"",s=t.Bt.endsWith("/")?t.Bt.slice(0,-1):t.Bt,r=t?.responseType||"json",n=(()=>{if(typeof window<"u")return{runtime:"browser"};if(typeof self<"u"&&"function"==typeof self?.importScripts)return{runtime:"browser"};if("function"==typeof fetch)return{runtime:"server-with-fetch"};try{return{runtime:"old-nodejs",url:p("url"),Ft:p("http"),zt:p("https"),Ut:p("querystring")}}catch{}return{runtime:"unknown"}})();return new Promise((o,h)=>{if("browser"===n.runtime||"server-with-fetch"===n.runtime){let a={method:e,keepalive:!0};t?.headers&&(a.headers=t.headers),"browser"!==n.runtime&&(a.headers||(a.headers={}),a.headers["Gt"]=W),t?.data&&Q(e)&&(a.body=JSON.stringify(t.data));let c=`${s}${i}${J(t?.data,e,n)}`;"post"===e.toLowerCase()&&typeof navigator<"u"&&navigator?.sendBeacon?navigator.sendBeacon(c,a.body)?o({data:!0,status:200,statusText:"The user agent successfully queued the data for transfer"}):h({message:I}):fetch(c,a).then(async t=>{if(200===t.status){let e={status:t.status,statusText:t.statusText,headers:t.headers,data:null};switch(r){case"json":e.data=await t.json();break;case"arraybuffer":e.data=await t.arrayBuffer();break;case"text":e.data=t;break;default:return void h({message:I})}o(e)}else h({message:t.statusText,status:t.status})}).catch(t=>{h({message:t?.message,status:t?.status,statusText:t?.statusText})})}else if("old-nodejs"===n.runtime){let a=n.url.parse(s);a.port||(a.port="https:"===a.protocol?"443":"80");let c=a.path.endsWith("/")?a.path.slice(0,-1):a.path,l="https:"===a.protocol?n.zt:n.Ft,d=[],u={hostname:a.hostname,path:`${c}${i}${J(t?.data,e,n)}`,port:a.port,method:e},g=t?.data&&Q(e)?JSON.stringify(t.data):null;t?.headers&&(u.headers=t.headers),u.headers||(u.headers={}),u.headers["Gt"]=W,g&&(u.headers["Ht"]=Buffer.byteLength(g));let f=l.request(u,t=>{t.on("data",t=>d.push(t)),t.on("end",()=>{if(200===t.statusCode){let e=Buffer.concat(d),i=e.toString(),s={status:t.statusCode,statusText:t.statusMessage,headers:t.headers,data:null};switch(r){case"json":s.data=i?JSON.parse(i):"";break;case"arraybuffer":s.data=e?.buffer;break;case"text":s.data=t;break;default:return void h({message:I})}o(s)}else h({message:t.statusMessage,status:t.statusCode})})});f.on("error",t=>{let e=t;h({message:e?.message,status:e?.code,statusText:e?.statusText})}),g&&f.write(g),f.end()}else h({message:"Unable to perform network request"})})}},Z=(t,e,i=!1)=>{if("regexMatches"===e?.Qt?.Wt){let e=new URL(t);return i||(e.search=""),e.toString()}let s=String(e?.value??""),r=new URL(t);if(!(t=>{if(t.startsWith("http"))return!1;try{return new RegExp(t,"i"),!0}catch{return!1}})(s)&&s)try{let t=new URL(s,r.origin),e=t.pathname.endsWith("/");if(e&&!r.pathname.endsWith("/")?r.pathname=`${r.pathname}/`:!e&&r.pathname.length>1&&r.pathname.endsWith("/")&&(r.pathname=r.pathname.slice(0,-1)),i){let e=t.pathname.endsWith("/")&&""!==t.search,i=!t.pathname.endsWith("/")&&""!==t.search;e&&!r.pathname.endsWith("/")?r.pathname+="/":i&&r.pathname.endsWith("/")&&(r.pathname=r.pathname.slice(0,-1))}else r.search=""}catch{i||(r.search="")}else i||(r.search="");return r.toString()},Y=(t,e=new WeakMap)=>{if("object"!=typeof t||null===t)return"function"==typeof t?t.toString():t;if(e.has(t))return e.get(t);if(Array.isArray(t)){let i=t.map(t=>Y(t,e));return e.set(t,i),i}if(P(t)){let i={};e.set(t,i);for(let s of Object.keys(t))Object.defineProperty(i,s,{get:()=>Y(t[s],e),set:e=>t[s]="function"==typeof t?e.toString():e,enumerable:!0,configurable:!0});try{return JSON.parse(JSON.stringify(i))}catch({}){}}return t},X=(t,e=!1)=>{if(typeof convertMap>"u")return t;if(e){for(let e in convertMap)if(convertMap[e]===t)return e;return t}return convertMap[t]||t},tt=(t,e=!1,i=new WeakMap)=>{if(typeof convertMap>"u"||"object"!=typeof t||null===t)return t;if(i.has(t))return i.get(t);if(Array.isArray(t)){let s=t.map(t=>tt(t,e,i));return i.set(t,s),s}if(P(t)){let s={};i.set(t,s);for(let r of Object.keys(t)){let n=X(r,e);Object.defineProperty(s,n,{get:()=>tt(t[r],e,i),set:e=>t[r]=e,enumerable:!0,configurable:!0})}return s}return t},et=(t,e)=>{if(t){for(let e in t)delete t[e],delete t[X(e)];for(let i in e)t[X(i)]=tt(e[i])}else typeof console<"u"&&console.error&&console.error("Object in scope must have a predefined value!")},it=t=>{if((t=>{if("object"!=typeof t||null===t)return!1;if(Array.isArray(t)){for(let e of t)if("function"==typeof e)return!1;return!0}let e=Object.getPrototypeOf(t);if(null!==e&&e!==Object.prototype)return!1;let i=Object.getOwnPropertyDescriptors(t);for(let t in i){let e=i[t];if(e.get||e.set||"function"==typeof e.value)return!1}return!0})(t))try{return structuredClone(t)}catch{}return"object"==typeof t&&null!==t?Array.isArray(t)?t.map(t=>it(t)):P(t)?Object.keys(t).reduce((e,i)=>(e[i]=it(t[i]),e),{}):Object.assign(Object.create(Object.getPrototypeOf(t)),t):t},st=(t,{Jt:e=!1,Kt:i}={})=>{if(e){if(!t||"object"!=typeof t||"function"==typeof t.then)return t;let e=it(t),i=t=>{if(Array.isArray(t))t.forEach(i);else if(t&&"object"==typeof t){void 0!==t.id&&void 0!==t.key&&delete t.key;for(let e of Object.keys(t))i(t[e])}};return i(e),e}return"string"==typeof t&&void 0!==i?t.replace(/[^a-zA-Z\-_.\s0-9]/g,"").slice(0,i):t},rt=(t,e)=>t.reduce((t,i,s)=>{let r;return r=P(i)?i[e]||s:i,t[r]=i||"",t},{}),nt=t=>t.filter((e,i)=>t.findIndex(t=>q(t,e))===i),ot=t=>{if("boolean"==typeof t)return t;switch(String(t).toLowerCase()){case"true":case"1":return!0}return!1};function ht(t,e=500){let i,s;return(...r)=>{let n=Date.now();i&&n<i+e?(s&&clearTimeout(s),s=setTimeout(()=>{i=Date.now(),t.apply(this,Array.prototype.slice.apply(r))},e-(n-i))):(i=n,t.apply(this,Array.prototype.slice.apply(r)))}}function at(t,e=100,i=!1){let s;return(...r)=>{let n=i&&!s;clearTimeout(s),s=setTimeout(()=>{s=null,i||t.apply(this,Array.prototype.slice.apply(r))},e),n&&t.apply(this,Array.prototype.slice.apply(r))}}var ct=(t,e)=>{let i=`www.${t}`,s=new RegExp(`^${e.replace(/\./g,"\\.").replace(/\?/g,"\\?").split("*").join(".*?")}$`);return s.test(i)||s.test(t)},lt=(t,e)=>{let i;if(t.find(({Zt:t})=>t===e))return`.${e}`;for(let{Zt:s,Yt:r}of t)if(r.find(t=>t.includes(e)||ct(e,t))){i=`.${s}`;break}return i||!1},dt=t=>JSON.stringify(t).replace(/,/g,"-").replace(/:/g,".").replace(/"/g,""),ut=t=>{if("string"!=typeof t)return{};try{return JSON.parse(t.replace(/-/g,",").replace(/\./g,":").replace(/([A-Za-z0-9]+):/g,'"$1":'))}catch({stack:e,message:i}){return typeof console<"u"&&console.error&&(console.error("Convert:",e||i),console.error("Convert:",t.replace(/-/g,",").replace(/\./g,":").replace(/([A-Za-z0-9]+):/g,'"$1":'))),{}}},gt=t=>{if(!t)return t;try{return decodeURIComponent(t.replace(/%(?![0-9a-fA-F]{2})/g,"%25"))}catch{return decodeURIComponent(t.replace(/%[0-9a-fA-F]{2}/g,"%20"))}},ft=t=>{try{return t!==decodeURIComponent(t)}catch{return!1}},pt=({url:t,attributes:e={}})=>new Promise((i,s)=>{let r=document.createElement("script");r.src=t;for(let t in e)r.setAttribute(t,e[t]);r.onload=()=>i(),r.onerror=t=>s(t);let n=document.getElementsByTagName("script")[0];n?n.parentNode.insertBefore(r,n):typeof console<"u"&&console.warn&&console.warn("Unable to find any script element in this document!")}),vt=t=>"function"==typeof t[Symbol.iterator],mt=(t,e)=>{"loading"!==document.readyState?setTimeout(()=>t(),1):document.addEventListener("DOMContentLoaded",()=>t(),{signal:e})},_t=(t,{scope:e=window,Xt:i=20,interval:s=300}={})=>{let r=0,n=async o=>{let h;h="function"==typeof t?await t():e?.[t],h?o(h):r<i?(r++,setTimeout(()=>n(o),s)):o()};return new Promise(t=>n(t))},wt=t=>{if(!t||"string"!=typeof t)return t;let e="",i=0,s=t.length,r=r=>{for(e+=r,i++;i<s&&t[i]!==r;)"\\"===t[i]&&i+1<s?(e+=t[i]+t[i+1],i+=2):(e+=t[i],i++);i<s&&(e+=t[i],i++)};for(;i<s;){let n=t[i],o=t[i+1];if("'"!==n&&'"'!==n&&"`"!==n)if("/"!==n||"/"!==o)if("/"!==n||"*"!==o)e+=n,i++;else for(i+=2;i<s-1;){if("*"===t[i]&&"/"===t[i+1]){i+=2;break}i++}else for(;i<s&&"\n"!==t[i]&&"\r"!==t[i];)i++;else r(n)}return e},yt=t=>"1"===String(t),It=["convert_action","reed_action","convert_e","convert_v","reed_a","_conv_eignore","_conv_eforce","conveforce","convert_disable","convert_log_level","convert_render","_conv_disable_spa_optimizations","convert_optout","convert_canceloptout","_conv_domtimeout","_conv_codecheck","reedge_codecheck","_conv_domain_id","visa_h","visa_d"],bt={v0:["REED_page_type","_conv_page_type"],v1:["REED_category_id","_conv_category_id"],v2:["REED_category_name","_conv_category_name"],v3:["REED_product_sku","_conv_product_sku"],v4:["REED_product_name","_conv_product_name"],v41:["REED_product_price","_conv_product_price"],v5:["REED_customer_id","_conv_customer_id"],cv1:["REED_custom_v1","_conv_custom_v1"],cv2:["REED_custom_v2","_conv_custom_v2"],cv3:["REED_custom_v3","_conv_custom_v3"],cv4:["REED_custom_v4","_conv_custom_v4"]},xt=class{constructor(t,e){this.te=e,this.href=t||document.location.href,e||(this.href=this.href.toLowerCase()),this.object=this.parse(t),this.query=this.getQuery(this.object?.query),this.hash=this.ee(this.object?.hash)}ie(){return`${this.object.protocol}//${this.object.host}${this.object.pathname}`}parse(t){if(t){let e=t.startsWith("http")?t:`${location.protocol}//${location.host}${t.startsWith("/")?t:`/${t}`}`,i=new URL(this.te?e:e.toLowerCase());return{hash:i.hash.slice(1),host:i.host,hostname:i.hostname,pathname:i.pathname,protocol:i.protocol,query:i.search.slice(1)}}return{hash:document.location.hash.slice(1),host:document.location.host,hostname:document.location.hostname,pathname:document.location.pathname,protocol:document.location.protocol,query:document.location.search.slice(1)}}create(t=[],{se:e=!1}={}){let i=this.ie(),s=Object.keys(this.query).filter(e=>!t.includes(e));s.length&&(i+=`?${s.map(t=>{let i=this.query[t];if(e){let e=this.re?.[t];if(void 0!==e&&this.ne(e)===i)return`${t}=${e}`}return`${t}=${ft(i)?i:encodeURIComponent(i)}`}).join("&")}`);let r=Object.keys(this.hash).filter(e=>!t.includes(e));return r.length&&(i+=`#${r.map(t=>{let e=this.hash[t];return`${t}${e?`=${ft(e)?e:encodeURIComponent(e)}`:""}`}).join("&")}`),i}ne(t){try{return gt((t??"").replace(/\+/g,"%20"))}catch{return String(t).replace(/\+/g," ")}}getQuery(t){if(this.query&&!t)return this.query;t||(t=this.object?.query);let e,i,s,r={},n={},o=t?.split("&")||[];for(i=0,s=o.length;i<s;i++){if(!o[i].trim())continue;e=o[i].split("=");let t=e.shift(),s=e.join("=");t.trim()&&(n[t]=s??"",r[t]=this.ne(s))}return this.query=r,this.re=n,r}ee(t){if(this.hash&&!t)return this.hash;if(!t)return{};let e,i,s,r={},n=(t||this.object?.hash||"").split("&");for(i=0,s=n.length;i<s;i++){e=n[i].split("=");let t=e.shift(),s=e.join("=");if(t.trim())try{r[t]=s?gt(s.replace(/\+/g,"%20")):""}catch{r[t]=s?String(s).replace(/\+/g," "):""}}return this.hash=r,r}},kt=class{constructor({config:t,data:e,state:i,oe:s,request:r,remote:n,he:o,ae:h,h:a,ce:c,le:l,de:d,ue:u,segments:g,visitor:f}){this.ge=t,this.fe=e,this.pe=i,this.ve=r,this.me=n,this._e=o,this._=a,this.we=s,this.ye=h,this.Ie=c,this.be=l,this.xe=d,this.ke=u,this.Se=g,this.$e=f,this.De=[],this.Me=!1,this.Ce=new Set,this.Ee=[],this.Oe={},this.je={},this.pe.Ae={},this.Re=2400,this.Le=!1,this.ye.on("convert.com_no_data_found",t=>{let{experienceId:e}=tt(t);this.De.push(e)}),this.ye.on("convert.com_need_more_data",t=>{let{experienceId:e}=tt(t);this.Ee.push(e)}),this.ye.on("enable_variation",(...t)=>this.Ne(tt(t,!0))),this._e.Te=this._e.Pe=(...t)=>{let[e]=t;if(P(e))this.Pe(e);else{let[e,i]=t;this.Pe({experienceId:e,qe:i})}},this._e.Ve=(...t)=>{let[e]=t;if(P(e))this.Ue({...e,force:!0});else{let[e,i]=t;this.Ue({experienceId:e,qe:i,force:!0})}},this._e.Be=(...t)=>{let[e]=t;if(P(e))this.Fe(e);else{let[e,i]=t;this.Fe({ze:i,Ge:e})}},this._e.He=this._e.We=(...t)=>{let[e]=t;if(P(e))this.Fe(e);else{let[e,i]=t;this.Fe({ze:i,Ge:e})}},this._e.Qe=()=>{this.Le=!0},this._e.Je=(...t)=>{let[e]=t;if(P(e))this.Je(e);else{let[e]=t;this.Je({experienceId:e})}},this._e.Ke=(...t)=>{let[e]=t;if(P(e))this.Ke(e);else{let[e]=t;this.Ke({experienceId:e})}},this._e.Ze=(...t)=>{let[e]=t;if(P(e))this.Ze(e);else{let[e,i]=t;this.Ze({experienceId:e,qe:i})}},this._e.Ne=(...t)=>{let[e]=t;if(P(e))this.Ne(e);else{let[e,i]=t;this.Ne({experienceId:e,qe:i})}},this._e.Ye=this._e.Xe=(...t)=>{let[e]=t;if(P(e))this.ti({...e,ei:!0});else{let[e,i,s,r]=t;this.ti({experienceId:e,ze:s,Ge:i,logLevel:r,ei:!0})}},this._e.ii=this._e.ii=(...t)=>{let[e]=t;if(P(e))this.ri(e);else{let[e,i,s]=t;this.ri({experienceId:e,ze:s,Ge:i})}},window.convert[X("executeExperiment",!0)]=window.convert[X("executeExperience",!0)]=this._e.Xe,window.convert[X("executeExperimentLooped",!0)]=window.convert[X("executeExperienceLooped",!0)]=this._e.ii}process({ni:t,Ge:e=!0}){if(this.Le)return void this.ye.S("process_experiences_complete",{ze:this.$e.id,oi:!0,Ge:e});let i=this.ve.url.query?._conv_eignore?.split?.(",")||[],s=!(!i.length||"all"!==i[0].toLowerCase());for(let{id:e,type:r,version:n}of t)i.includes(e)||s||(Number(n)<6||"split_url"===r)&&this.pe.Ae[e]||(this.hi({experienceId:e,ze:this.$e.id}),this.pe?.ai&&this.ai());this.De.length&&this.ye.S("get_additional_data",{ze:this.$e.id,Ge:e})}ci(){if(P(this.pe.Ae))return this.pe.Ae;this.pe.Ae=this.$e.cookies.getData("_conv_sptest")||{},P(this.pe.Ae)||(this.pe.Ae=this.we.get("conv_split_variation")||{});let t=!1;if(P(this.pe.Ae)||(this.pe.Ae=this.$e.li()||{},t=!!Object.keys(this.pe.Ae).length),P(this.pe.Ae)){for(let e in this.pe.Ae){String(this.ge.ni[e]?.type||"Split URL").toUpperCase();let i,s=new xt(this.ve.url.href).create(It);if("object"==typeof this.pe.Ae[e]){let{value:t,time:r=0,di:n}=this.pe.Ae[e]||{};if(r>=Date.now()&&(i=String(t)),n===B(s)){delete this.pe.Ae[e];continue}}else{let t=String(this.pe.Ae[e]);if(t.includes("+")){let[r,n]=t.split("+");if(F(n)&&Number(n)===B(s)){delete this.pe.Ae[e];continue}i=r}else i=t}if(i)if(i.includes("preview"))this.pe.ui=!0;else{if(this.fe?.fi?.ni?.gi===e&&this.me.log({v:i},{cookies:this.$e.cookies,request:this.ve,from:"splitTestCookie",visitor:this.$e}),this.pi(e,i)){delete this.pe.Ae[e];continue}this.mi({experienceId:e,qe:i,_i:t}),this.$e.wi({experienceId:e,qe:i})}else delete this.pe.Ae[e]}this.$e.cookies.deleteData("_conv_sptest"),this.we.delete("conv_split_variation"),this.$e.yi()}return this.pe.Ae}ai({force:t}={}){if(t||this.$e.cookies.enabled){for(let t in this.je)if(this.je[t])try{clearTimeout(this.je[t]),this.je[t]=null}catch({}){}throw this.ye.S("save_referrer",{}),A}}Ii({experienceId:t}){if(this.$e.bi||!1===this.pe.xi[t])return!1;let{ki:e,Si:i}=this.ge.ni[t],s=t=>t.replace(/[\r\n\s]/g,"").replace(/'/g,'"').includes('what:"identify"');return s(String(e))||!!Object.values(i).map(({$i:t})=>tt(t,!0)).flat().filter(({data:t})=>s(String(t?.custom_js))||s(String(t?.js))).length}Di({experienceId:t,Mi:e=!1}){let{Ci:i=[]}=this.ge.ni[t].Ei,s=this.ke.Oi().reduce((t,e)=>(t.push(e.key),t),[]);return(this.ge.ji.Ei?.Ci||[]).some(t=>i.includes(t)&&(e&&s.includes(t)||!e))}Ai(t){for(let e of t)!1!==this.pe.xi[e]&&(this.pe.xi[e]=!0)}Ri(){if(P(this.pe.xi))for(let t in this.pe.xi)!1!==this.pe.xi[t]&&(this.Di({experienceId:t,Mi:!0})&&(this.pe.xi[t]=!1),this.hi({experienceId:t}))}Li({ze:t,Ge:e=!0}){if(!this.Me&&this.De.length){this.Me=!0;for(let e=0,i=this.De.length;e<i;e++)this.hi({experienceId:this.De[e],ze:t}),this.pe?.ai&&this.ai();this.ye.S("process_locations",{Ge:e}),this.De=[],this.ye.S("process_experiences_complete",{ze:t,Ge:e})}}Ni({experienceId:t,qe:e,Ti:i}){let s={eData:{k1:"viewExp",k2:[t],k3:[e],...isNaN(i)?{}:{n1:i}}};this.me.log(s,{cookies:this.$e.cookies,request:this.ve,from:"trackRequest",visitor:this.$e})}mi({experienceId:t,qe:e,_i:i}){if(this.pe?.ui||!i&&this.$e.ni?.[t])return;this.be.Pi(this.$e.id,{qi:{[t]:String(e)}});let s={experienceId:String(t),qe:String(e)};this.me.track({Vi:"bucketing",data:s},{visitor:this.$e});let r=this.we.get("conv_traffic_allocation")||{},n=Number(r[this.$e.id]?.[t]);this.Ni({experienceId:t,qe:e,Ti:n}),this.Ui()}Je({experienceId:t}){let e=Array.isArray(t)?t:[t];if(!e.length)return;let i=Object.fromEntries(e.map(t=>[t,1]));for(let t of e)this.$e.Bi[t]&&delete this.$e.Bi[t],this.$e.Fi[t]&&delete this.$e.Fi[t],this.$e.zi({experienceId:t});P(this.$e.Bi)?this.we.set("enabled_experiences",this.$e.Bi):this.we.delete("enabled_experiences"),P(this.$e.Fi)?this.we.set("enabled_variations",this.$e.Fi):this.we.delete("enabled_variations"),this.$e.Gi=T(this.$e.Gi,i),this.we.set("disabled_experiences",this.$e.Gi),this.$e.cookies.save(),this.$e.process(),this.ye.S("process_experience_disabled",{ni:e})}Ke({experienceId:t}){let e=Array.isArray(t)?t:[t];if(e.length){for(let t of e)this.$e.Gi[t]&&delete this.$e.Gi[t],this.$e.Hi[t]&&delete this.$e.Hi[t];P(this.$e.Gi)?this.we.set("disabled_experiences",this.$e.Gi):this.we.delete("disabled_experiences"),P(this.$e.Hi)?this.we.set("disabled_variations",this.$e.Hi):this.we.delete("disabled_variations"),this.$e.Bi=T(this.$e.Bi,Object.fromEntries(e.map(t=>[t,1]))),this.we.set("enabled_experiences",this.$e.Bi),this.ye.S("process_experience_enabled",{ni:e});for(let t of e)this.ti({experienceId:t})}}Ze({experienceId:t,qe:e}){!t||!e||(this.$e.Fi[t]&&delete this.$e.Fi[t],P(this.$e.Fi[t])||delete this.$e.Fi[t],this.$e.Wi({experienceId:t,qe:e}),P(this.$e.Fi)?this.we.set("enabled_variations",this.$e.Fi):this.we.delete("enabled_variations"),this.$e.Hi[t]=e,this.we.set("disabled_variations",this.$e.Hi),this.$e.cookies.save(),this.$e.process(),this.ye.S("process_variation_disabled",{experienceId:t,qe:e}))}Ne({experienceId:t,qe:e,Qi:i=!0}){if(t&&e&&(this.$e.Gi[t]&&delete this.$e.Gi[t],this.$e.Hi[t]&&delete this.$e.Hi[t],P(this.$e.Gi)?this.we.set("disabled_experiences",this.$e.Gi):this.we.delete("disabled_experiences"),P(this.$e.Hi)?this.we.set("disabled_variations",this.$e.Hi):this.we.delete("disabled_variations"),this.$e.Fi[t]=e,this.we.set("enabled_variations",this.$e.Fi),this.ye.S("process_variation_enabled",{experienceId:t,qe:e}),i)){let i=this.Ji({experienceId:t});if(i)if("boolean"==typeof i)this.Pe({experienceId:t,qe:e});else if(Array.isArray(i))for(let t of i)this.ye.S("process_locations",{locationId:t})}}Ji({experienceId:t}){let e=!1,i=[];for(let s of this.ge.ni[t].Ki)this.ge.Ki[s]?.Zi&&"upon_run"!==this.ge.Ki[s]?.Zi?.type?"callback"===this.ge.Ki[s]?.Zi?.type&&i.push(s):e=!0;return e||!!i.length&&i}Ui(){Object.entries(this.$e.data.ni).filter(([t,{Yi:e}])=>e&&!this.Ce.has(t)).length===Object.keys(this.$e.ni).length&&(this.me.track({Vi:"testVisitor"},{visitor:this.$e}),this.me.log({eData:{k1:"tv"}},{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRequest"}))}hi({experienceId:t,ze:e}){if(!this.ge.ni[t]||this.pe.xi[t]||this.pe.Xi&&(this.$e.Gi[t]||this.$e.Hi[t]||!this.pe.ts?.[t])||yt(this.$e.ni[t]?.v)||this.$e.Gi[t])return;let i,s,r=this.Ie.getData({segments:this.Se,visitor:this.$e,experienceId:t});if(this.pe.ts[t]&&this.pe?.es)i=this.pe.ts[t];else if(this.pe.ts[t]||!this.pe.Xi)if(this.pe.ss[t])i=this.pe.ss[t],this.mi({experienceId:t,qe:i});else if(this.pe.rs[t]||this.ns(t)){let e=this.ke.hs({experienceId:t});this.pe.rs[t]||(s=this.ls({experienceId:t,ds:e}));let n=!("deploy"===this.ge.ni[t].type||"split_url"===this.ge.ni[t].type||"completed"===this.ge.ni[t].status||e),o=this.xe.us(this.$e.id,t,{gs:r,vs:!1,_s:this.pe.rs[t]||s,ws:n,ys:!0,Is:this.fe?.Is});if(o){if(Object.values(k).includes(o))return"convert.com_need_more_data"===o?this.De.push(t):"convert.com_no_data_found"===o&&this.Ee.push(t),!1;if(Object.values(_).includes(o))"convert.com_variation_not_decided"===o||(i=1);else{let s=o;if(!this.pi(t,s?.id)&&s){i=s.id,e&&!e.includes(i)?this.mi({experienceId:t,qe:i}):e&&!this.$e.ni?.[t]&&(this.pe.bs[t]=!0);let r=this.we.get("conv_traffic_allocation")||{};r[this.$e.id]||(r[this.$e.id]={}),!r[this.$e.id][t]&&s?.Ti&&(r[this.$e.id][t]=s.Ti,this.we.set("conv_traffic_allocation",r)),n&&!this.$e.ni?.[t]&&(this.Ni({experienceId:t,qe:i,Ti:s?.Ti}),this.Ui())}}}}if(!i||Number(i),i){if(this.je[t])try{clearTimeout(this.je[t]),this.je[t]=null}catch({}){}try{let e=this.ge.ni[t].name,s=1!==Number(i)&&i.toString(),r=this.ge.ni[t].Si[i]?.name;this.ye.S("experience.variation_decided",{data:{experienceId:String(t),xs:String(t),qe:s,ks:s,Ss:e,$s:e,Ds:r,variation_name:r}})}catch({}){}if(1!==Number(i)){if(this.ge.ni[t]?.ki&&(this.ke.Ms({code:this.ge.ni[t].ki}),this.$e.Cs&&!this.$e.bi))return void(this.pe.xi[t]=!0);this.ge.ni[t]?.Es&&this.ke.Os({As:this.ge.ni[t].Es});let r=Number(this.ge.ni[t]?.version),n=this.Qi({experienceId:t,Rs:r,qe:i,ze:e});if(n||this.pe.ai)this.ai({force:n});else{let e=!!s&&String(i)===String(s);e&&this.Ce.add(String(t)),this.$e.wi({experienceId:t,qe:i,Ls:e})}return!0}this.$e.Ns({experienceId:t}),this.$e.cookies.save()}return!1}Qi({experienceId:t,Rs:e,qe:i}){if(!this.pe.Xi||!this.$e.Gi[t]&&!this.$e.Hi[t]&&this.pe.ts?.[t]){if("split_url"===this.ge.ni[t]?.type){if(!this.pe.Ae[t])if(String(this.ge.ni[t].Ts?.id)!==String(i))try{return this.ke.Ps({experienceId:t,qe:i,Rs:e}),!0}catch({message:e}){this.me.log({msg:`${e} e: ${t} v: ${i}`},{cookies:this.$e.cookies,request:this.ve,from:"splitRunError",visitor:this.$e})}else try{return this.ke.Ps({experienceId:t,qe:i,Rs:e,qs:!0,Vs:!this.$e.cookies.enabled}),!1}catch({}){}}else try{this.ke.Ps({experienceId:t,qe:i,Rs:e})}catch({message:e}){this.me.log({msg:`${e} e: ${t} v: ${i}`},{cookies:this.$e.cookies,request:this.ve,from:"generalError",visitor:this.$e})}return this.pe.ai}}Ue({experienceId:t,qe:e,force:i}){this.pe.isDisabled||(i?(this.pe?.ss||(this.pe.ss={}),this.pe.ss[t]=e):(this.pe?.ts||(this.pe.ts={}),this.pe.ts[t]=e))}Fe({ze:t,Ge:e=!0}){if(this.pe.isDisabled)return;let i=[];for(let t=0,e=this.Ee.length;t<e;t++)i.push(this.Ee[t]);this.Ee=[];for(let e=0,s=i.length;e<s;e++)this.hi({experienceId:i[e],ze:t}),this.pe?.ai&&this.ai();this.ye.S("process_experiences_complete",{ze:t,Ge:e})}ti({experienceId:t,Ge:e=!0,ei:i=!1}){this.pe.isDisabled||this.pe.Xi&&!this.pe.ts?.[t]||!t||!this.ge.ni[t]||this.ye.S("process_locations",{experienceId:t,Ge:e,Us:i})}ns(t){for(let e in this.ge.ni[t]?.Si){let{status:i}=this.ge.ni[t].Si[e];if(!i||"running"===i)return!0}return!1}pi(t,e){return!!e&&"completed"===this.ge.ni[t]?.status&&!this.pe.rs[t]&&"stopped"===this.ge.ni[t]?.Si?.[e]?.status}ls({experienceId:t,ds:e}){let i=this.ge.ni[t];if("completed"!==i.status||"split_url"===i.type)return;let s=this.$e.ni[t]?.v;if("stopped"===i.Si[s]?.status)for(let t in i.Si){let s=i.Si[t];if(!(s.status&&"running"!==s.status||!(s.Bs>0||isNaN(s.Bs))||e?.includes(t)||tt(s?.$i,!0)?.some(({type:t})=>"defaultRedirect"===t)))return t}}ri({locationId:t,experienceId:e,ze:i,Ge:s=!0}={}){if(this.pe.isDisabled||!e&&!t||e&&!this.ns(e))return;let r=e?`exp-${e}`:`loc-${t}`;if(this.Oe[r]||(this.Oe[r]=0),this.je[r])try{clearTimeout(this.je[r]),this.je[r]=null}catch({}){}if(this.Oe[r]<this.Re){this.Oe[r]++;let n=this.Oe[r]%40==1;this.je[r]=setTimeout(()=>{e?this.ti({experienceId:e,ze:i,Ge:s,logLevel:n?5:this.fe?.logLevel||4}):this.ye.S("process_locations",{locationId:t,Ge:s})},50)}else this.Oe[r]=0}Pe({experienceId:t,qe:e}){if(this.pe.isDisabled||this.pe.Xi&&!this.pe.ts?.[t]||!t||!e||!this.ge.ni[t]||!this.ge.ni[t]?.Si?.[e])return;this.pe.ui=!0;let i=Number(this.ge.ni[t]?.version),s=this.Qi({experienceId:t,Rs:i,qe:e});this.pe.ai?this.ai({force:s}):this.$e.wi({experienceId:t,qe:e}),this.ke.start()}},St=["sc","pv"],$t=class t{constructor({request:t,state:e,domain:i,Fs:s,path:r,zs:n,enabled:o,ae:h,h:a,remote:c,he:l}){this.data={},this.enabled=o,this.ve=t,this.pe=e,this.Gs=i||"",this.Hs=s||15768e4,this.Ws=r||"/",this.Qs=n||!1,this.ye=h,this._=a,this.me=c,this._e=l,this.load(),this._e.Js=t=>this.Ks(t),window.convert[X("getCookie",!0)]=t=>this.get(t),window.convert[X("setCookie",!0)]=(t,e,i)=>this.set(t,e,i)}Zs(){return this.Gs}Ys(t){this.Gs=t}Xs(){return this.Hs}tr(t){this.Hs=t}er(){return this.Ws}ir(t){this.Ws=t}sr(){return this.Qs}Ks(t){this.pe.isDisabled||(this.Qs=t)}get(t){if(this.pe.isDisabled)return;let e=new URLSearchParams(String(document.cookie).replace(/; */g,"&")),i=Object.fromEntries(e.entries());if(i[t])try{return gt(i[t])}catch({message:e}){this.me.log({cname:t,cval:i[t],error:e},{cookies:this,from:"cookieDecodeError"})}return null}set(t,e,i){if(this.pe.isDisabled)return;let s=new Date,r=new Date;r.setTime(s.getTime()+1e3*(i||this.Hs));let n=this.Ws?`;path=${this.Ws}`:"",o=this.Gs?`;domain=${this.Gs}`:"",h=this.Qs?`;secure=${this.Qs}`:"";document.cookie=`${t}=${encodeURIComponent(e)};expires=${r.toUTCString()}${n}${o};SameSite=lax${h}`}delete(t){this.pe.isDisabled||this.set(t,"deleted",-1)}getData(t,e){return!!this.data[t]&&(e?this.data[t][e]:this.data[t])}rr(t){return(!this.data[t]||"object"!=typeof this.data[t])&&(this.data[t]={}),this.data[t]}setData(t,e,i){i?this.rr(t)[i]=e:this.data[t]=e}save(){this.saveData("_conv_sptest",15),this.enabled&&(this.saveData("_conv_v",15768e3),this.saveData("_conv_s",1200),this.saveData("_conv_r",15552e3),this.saveData("_conv_t",86400),this.ye.S("cookies.saved"))}saveData(t,e){if(this.data[t]){let i=this.nr(this.data[t]);this.set(t,i,e)}else this.data[t]&&delete this.data[t],this.set(t,"Deleted",-16e4)}nr(t={}){let e=[];if("string"==typeof t)return t;for(let i in t){let s=`${i}:${String(t[i]).replace(/:/g,"").replace(/\*/g," ").replace(/\|/g,"-")}`;e.push(s)}return e.join("*")}hr(t,e){if(e){let i=this.rr(t);i[e]?i[e]++:i[e]=1}else this.data[t]?this.data[t]++:this.data[t]=1}ar(t,e){if(e){let i=this.rr(t);i[e]?i[e]--:i[e]=0}else this.data[t]?this.data[t]--:this.data[t]=0}deleteData(t,e){e?this.data[t]&&"object"==typeof this.data[t]&&delete this.data[t][e]:delete this.data[t]}setEnabled(t){this.enabled=t}verify(){return!(!this.enabled||!this.get("_conv_v"))}test(){this.set("_conv_check_cookies",1);let t=!!this.get("_conv_check_cookies");return this.delete("_conv_check_cookies"),t}static cr(t){return"string"==typeof t&&""!==t&&"null"!==t&&"undefined"!==t}lr(e){let i=[t.cr(e)?gt(e):null,this.get("_conv_sptest")];for(let t of i)if(t&&(this.parse("_conv_sptest",t),P(this.data._conv_sptest)))return;delete this.data._conv_sptest}ur(){let e,{query:i,hash:s}=this.ve.url,r=[];for(let n of[i??{},s??{}]){let i=n._conv_ts,s=Date.now()-(/^\d+$/.test(i)?Number(i):NaN);Math.abs(s)<=12e4?r.push(n):(r.push({}),t.gr.some(e=>"_conv_ts"!==e&&t.cr(n[e]))&&!e&&(e={msg:"no timestamp"},Number.isFinite(s)&&(e.msg=s>0?"stale":"future",e.n1=Math.trunc(s/1e3))))}return{segments:r,pr:e}}vr(e,[i,s]){return t.cr(i[e])?i[e]:s[e]}load(){let{segments:e,pr:i}=this.ur(),s=this.vr("_conv_v",e),r=this.vr("_conv_s",e),n=this.vr("_conv_sptest",e),o=this.vr("_conv_r",e);if(t.cr(s)&&t.cr(r)?(this.parse("_conv_v",gt(s)),this.parse("_conv_s",gt(r)),t.cr(o)&&this.parse("_conv_r",gt(o))):(this.read("_conv_v"),this.read("_conv_s"),this.read("_conv_r"),this.read("_conv_t")),this.lr(n),this.read("_conv_prevent_tracking"),this.mr(),i){let t="crossDomainHandoffRejected";this.me.log({k1:t,...i},{cookies:this,from:t})}}static _r(e){if(!e)return null;let i=e.split("&"),s=[],r=i.filter(e=>{let i=e.indexOf("="),r=-1===i?e:e.slice(0,i),n=t.gr.includes(r);return n&&s.push(e),!n});return s.length?{wr:r.join("&"),yr:s}:null}static Ir(t,e){let i=[...e];return t.split("&").filter(t=>{let e=i.indexOf(t);return-1===e||(i.splice(e,1),!1)}).join("&")}static br(e){return e.every(e=>{let i=e.indexOf("="),s=-1===i?e:e.slice(0,i);return t.gr.includes(s)})}mr(){try{if(typeof window>"u"||!window.history?.replaceState)return;let{href:e,pathname:i,search:s,hash:r}=window.location,n=s.slice(1),o=r.slice(1),h=t._r(n),a=t._r(o);if(!h&&!a)return;let c=h?h.wr?`?${h.wr}`:"":s,l=a?a.wr?`#${a.wr}`:"":r,d=(!h||t.Ir(n,h.yr)===h.wr&&t.br(h.yr))&&(!a||t.Ir(o,a.yr)===a.wr&&t.br(a.yr)),u=new URL(e);if(u.search=c,u.hash=l,!d||u.href!==`${u.origin}${i}${c}${l}`)return void this.me.log({msg:"URL scrub declined: rebuild mismatch"},{from:"urlScrubDeclined"});window.history.replaceState(window.history.state,"",u.href)}catch{}}parse(t,e){this.data[t]={};let i="*";-1!=e.indexOf("|")&&(i="|");let s=e.split(i);for(let e=0,i=s.length;e<i;e++){let i=s[e].split(":");typeof i[1]<"u"?this.rr(t)[i[0]]=St.includes(i[0])?Number(i[1]):i[1]:this.data[t]=St.includes(t)?Number(i[0]):i[0]}}read(t){let e=this.get(t);e&&this.parse(t,e)}};$t.gr=["_conv_v","_conv_s","_conv_sptest","_conv_r","_conv_ts"];var Dt=$t,Mt=Object.values(R);function Ct(t,e){return/^[A-Za-z0-9]+$/.test(t)&&("boolean"==typeof e||"number"==typeof e&&Number.isInteger(e)&&e>=0)}var Et,Ot,jt,At=class{constructor({cookies:t}){this.kr=t,this.Se=ut(t.getData("_conv_v","seg"))||{}}Sr(){return this.kr}$r(){return ut(this.kr.getData("_conv_v","exp"))||{}}get(){let t={},e={},i={},s={},r=this.$r();for(let n in r){let o,h=r[n];t[n]=h.v;for(let t in h.g||{})e[n]||(e[n]={}),e[n][t]=!0,i[t]=!0;for(let t in h)Mt.includes(t)||Object.prototype.hasOwnProperty.call(h,t)&&Ct(t,h[t])&&(o=o||{},o[t]=h[t]);o&&(s[n]=o)}return{qi:t,Dr:e,Mr:i,Cr:s}}set(t,e){let i=this.visitor(e);this.kr.setData("_conv_v",dt(i),"exp");let{segments:s}=e||{};if(s){let t={},e=e=>t[e]=1;(s[X("customSegments")]||[]).forEach(e),this.kr.setData("_conv_v",dt({...this.Se,...t}),"seg")}}visitor(t={}){let{qi:e={},Dr:i,Cr:s={}}=this.get(),r={},n=(t,e,i={})=>{r[t]={...s[t]||{},v:e,g:i}},{qi:o}=t;return Object.keys(e).forEach(t=>{if(P(i[t])){let s=Object.keys(i[t]).reduce((t,e)=>(t[e]=1,t),{});n(t,e[t],s)}else n(t,e[t])}),o&&Object.keys(o).forEach(t=>{n(t,o[t],r[t]?r[t].g:{})}),r}},Rt=[/(^|\.)chatgpt\.com$/i,/(^|\.)claude\.ai$/i,/(^|\.)perplexity\.ai$/i,/(^|\.)poe\.com$/i,/(^|\.)gemini\.google\.com$/i,/(^|\.)bard\.google\.com$/i,/(^|\.)copilot\.microsoft\.com$/i],Lt=class{constructor({config:t,data:e,state:i,Er:s,Or:r,request:n,jr:o,remote:h,he:a,oe:c,ae:l,Ar:d,le:u,h:g}){this.Rr=!1,this.Lr=!1,this.Nr=!1,this.Tr=!1,this.Cs=!1,this.Pr={},this.ge=t,this.fe=e,this.qr={},this.Vr={},this.pe=i,this.Er=s,this.data=r,this.ve=n,this.Ur=o,this.me=h,this._e=a,this.we=c,this.ye=l,this.Br=d,this.be=u,this._=g}process(t){let e=!this.id,i=!t,s=this.ve.url.object.host.replace(/^www\./,"").replace(/:\d+$/,"");this.domain=lt(this.ge.ji.Fr,s)||"",this.cookies=t||new Dt({request:this.ve,state:this.pe,domain:this.domain,enabled:this.Ur,ae:this.ye,h:this._,remote:this.me,he:this._e}),this.device=this.device||tt(this.fe?.device||{},!0),"ipad"===this.ve.zr.os&&!0===this.device?.[X("desktop")]&&(this.device[X("desktop")]=!1,this.device[X("tablet")]=!0),this.Gr=this.Gr||tt(this.fe?.Gr||{},!0),this.Hr=this.Hr||tt(this.fe?.Hr||{},!0),this.source=this.source||"",this.Wr=this.Wr||"",this.Qr=this.Qr||"",this.campaign=this.campaign||"",this.content=this.content||"",this.Jr=this.cookies.getData("_conv_v","fs"),this.Kr=this.cookies.getData("_conv_v","cs"),this.Zr=this.cookies.getData("_conv_v","ps")||0,this.Yr=parseInt(this.cookies.getData("_conv_v","sc")||"0"),this.Xr=parseInt(this.cookies.getData("_conv_v","pv")||"1"),i&&this.Xr++,this.tn=parseInt(this.cookies.getData("_conv_s","pv")||"1"),i&&this.tn++,this.en=this.cookies.getData("_conv_s","si"),this.sn=this.cookies.getData("_conv_s","sh"),this.sn||(this.sn=this.rn(),this.cookies.setData("_conv_s",this.sn,"sh")),this.nn(e),this.segments=this.hn(ut(this.cookies.getData("_conv_v","seg")),"seg"),this.ni=this.hn(ut(this.cookies.getData("_conv_v","exp")),"exp"),"object"!=typeof this.ni&&(this.ni={});for(let t in this.ni)if(P(this.ni[t].g)){this.qr[t]||(this.qr[t]={});for(let e in this.ni[t].g)this.qr[t][e]=!1}this.an();let{cn:r=[]}=this.ge;if(r.length){let t=[];r.forEach(e=>{this.ni[e]&&(delete this.ni[e],t.push(e))})}this.Mr={};for(let t in this.ni)for(let e in this.ni[t].g)this.Mr[e]||(this.Mr[e]=1);let{ze:n}=this.fe;if(n)this.id=n;else{let t=this.cookies.getData("_conv_v","vi"),e=!1!==this.ge.ji?.Ei?.ln;this.id=!t||e&&"1"===t?e?this.rn():"1":t}if(i){if(this.dn=!1,!this.en){this.en=this.Yr?this.Yr+1:1,this.cookies.setData("_conv_s",this.en,"si"),this.cookies.hr("_conv_v","sc"),this.Yr++,this.Yr>1&&(this.Zr=this.Kr,this.cookies.setData("_conv_v",this.Zr,"ps"));let t=new Date;this.Kr=Math.round(t.getTime()/1e3),this.cookies.setData("_conv_v",this.Kr,"cs"),1===this.Yr&&!this.Jr&&typeof this.Jr<"u"&&(this.Jr=this.Kr,this.cookies.setData("_conv_v",this.Jr,"fs"))}this.un=1!==this.Yr}}gn(){this.Xr=parseInt(this.cookies.getData("_conv_v","pv")||"1",10),this.tn=parseInt(this.cookies.getData("_conv_s","pv")||"1",10)}get id(){return"1"===this.fn?this.sn:this.fn}set id(t){t&&(this.fn=t,this.cookies.setData("_conv_v",this.fn,"vi"))}an(){this.pe?.ui||this.we.pn(sessionStorage),this.Gi=this.we.get("disabled_experiences")||{},P(this.Gi)&&this.ye.S("process_experience_disabled",{ni:Object.keys(this.Gi),vn:!1}),this.Bi=this.we.get("enabled_experiences")||{},P(this.Bi)&&this.ye.S("process_experience_enabled",{ni:Object.keys(this.Bi),vn:!1}),this.Hi=this.we.get("disabled_variations")||{},P(this.Hi)&&Object.keys(this.Hi).forEach(t=>{this.ye.S("process_variation_disabled",{experienceId:t,qe:this.Hi[t],vn:!1})}),this.Fi=this.we.get("enabled_variations")||{},P(this.Fi)&&Object.keys(this.Fi).forEach(t=>{this.ye.S("process_variation_enabled",{experienceId:t,qe:this.Fi[t],vn:!1})});let{convert_e:t,convert_v:e}=this.ve.url.query,i=this.we.mn("convert_debug_token"),s=this.we.mn("convert_config"),r=(i||s)&&t&&e;P(this.Gi)||P(this.Bi)||P(this.Fi)||P(this.Hi)||r?(this.pe.Xi=!0,this.ye.S("enable_preview_mode",this.we.get("conv_qa_setting")||{}),r&&!this.Hi[t]?.[e]&&this.ye.S("enable_variation",{experienceId:t,qe:e,Qi:!1})):this.pe?.ui||this.we.pn(localStorage)}nn(t){let e=!!this.source,i=!!this.Wr,s=!!this.Qr,r=!!this.campaign,n=!!this.content,o=!!(e||i||s||r||n);if(o)return;if(this.en){let t=this.cookies.getData("_conv_r","s"),o=this.cookies.getData("_conv_r","m"),h=this.cookies.getData("_conv_r","t"),a=this.cookies.getData("_conv_r","c"),c=this.cookies.getData("_conv_r","cc");t&&(this.source=t,e=!0),o&&(this.Wr=o,i=!0),h&&(this.Qr=h,s=!0),a&&(this.campaign=a,r=!0),c&&(this.content=c,n=!0)}else this.ve._n?(this.source=this.ve.wn.object.host,this.Wr="organic",this.Qr=this.ve.yn,e=!0,i=!0,r=!0,""!=this.Qr&&(s=!0)):this.ve.In&&this.ve.wn.object.host!==this.ve.url.object.host&&(this.source=this.ve.wn.object.host,this.Wr="referral",this.Qr="",e=!0,i=!0,s=!0,r=!0);let{gclid:h,utm_source:a,utm_medium:c,utm_campaign:l,utm_term:d,utm_content:u}=this.ve.url.query;h?(this.source="google",this.Wr="cpc google"):(t=>{let e=[t.source||"",t.bn||""].filter(Boolean).map(t=>t.toLowerCase());for(let t of e)for(let e of Rt)if(e.test(t))return!0;return!1})({source:this.source,bn:this.ve.wn.object.host,userAgent:this.ve.userAgent})&&(this.Wr="ai tool"),o=!!(e||i||s||r||n),(!this.en||!o&&P(this.pe.rs))&&this.ve.xn&&(a&&(this.source=a,e=!0),c&&(this.Wr=c,i=!0),l&&(this.campaign=l,r=!0),d&&(this.Qr=d,s=!0),u&&(this.content=u,n=!0)),o=!!(e||i||s||r||n),o&&(this.cookies.setData("_conv_r",String(this.source).slice(0,64),"s"),this.cookies.setData("_conv_r",String(this.Wr).slice(0,64),"m"),this.cookies.setData("_conv_r",String(this.Qr).slice(0,64),"t"),this.cookies.setData("_conv_r",String(this.campaign).slice(0,64),"c"),this.cookies.setData("_conv_r",String(this.content).slice(0,64),"cc"))}hn(t,e){let i=it(t);switch(e){case"seg":for(let e in t)this.ge.segments[e]||delete i[e];break;case"exp":for(let e in t)if(this.ge.ni[e]){for(let s in t[e])if(!Object.values(R).includes(s)){delete i[e][s];continue}}else delete i[e]}return i}static kn(){return{ni:{},Dr:{},Mr:{}}}rn(){return`${Date.now()}-${Math.random()}`}Sn({experienceId:t,$n:e}){this.ni[t]=e,this.cookies.setData("_conv_v",dt(this.ni),"exp")}Dn({data:t}){let e=this.hn(ut(this.cookies.getData("_conv_v","exp")),"exp");"object"!=typeof e&&(e={});let i=t.exp;for(let t in e)i[t]||(i[t]=e[t]);this.cookies.setData("_conv_v",dt(i),"exp"),this.cookies.setData("_conv_v",t.vi,"vi"),this.cookies.save()}wi({experienceId:t,qe:e,Ls:i=!1}){if(!this.ge.ni[t]||this.Gi[t]||this.Hi[t]?.[e])return;let s=()=>{try{let i=this.ge.ni[t].name,s=this.ge.ni[t].Si[e]?.name,r=String(this.ni[t]?.v)!==String(e);this.ye.S("experience.activated",{data:{experienceId:String(t),xs:String(t),qe:String(e),ks:String(e),Ss:i,$s:i,Ds:s,variation_name:s,Mn:r,Cn:r}})}catch({}){}};if(this.data.ni[t]={Yi:String(this.ni[t]?.v)!==String(e),N:this.ge.ni[t].Si[e]},this.data.ni[t].N.$i.length||this.data.ni[t].N.$i.push({name:this.data.ni[t].N.name}),!this.data.ni[t].Yi)return this.Er.ni[t]=it(this.data.ni[t]),void s();"deploy"!==this.ge.ni[t].type&&(this.dn=!0),this.Er.ni[t]=it(this.data.ni[t]),s(),this.ni[t]={v:e,g:i&&this.ni[t]?.g||{}},this.cookies.setData("_conv_v",dt(this.ni),"exp"),this.cookies.save()}li(){return{...this.Pr}}En({experienceId:t,qe:e}){this.Pr[t]=e}yi(){this.Pr={}}On({experienceId:t,qe:e}){return this.cookies.nr({[String(t)]:`${e}${this.pe?.jn?"preview":""}`})}An({experienceId:t,qe:e,Rn:i}){if(!t||!e)return;let s=new xt(this.ve.url.href).create(It),r=((t,e)=>{let i;try{i=new xt(t).create(It)}catch{i=t}return t!==e&&i!==e})(i,s)?B(s):null;this.cookies.setData("_conv_sptest",`${e}${this.pe?.jn?"preview":""}${r?`+${r}`:""}`,String(t)),(t=>{try{return document.location.hostname===new URL(t).hostname}catch{return!1}})(i)&&(this.we.set("conv_split_variation",{[t]:{value:e,time:Date.now()+7e3,di:r}}),setTimeout(()=>this.we.delete("conv_split_variation"),7e3)),this.cookies.ar("_conv_s","pv"),this.cookies.ar("_conv_v","pv"),(!this.ni[t]||this.pe?.bs?.[t])&&(delete this.ni[t],this.zi({experienceId:t}),this.be.reset()),this.cookies.save()}zi({experienceId:t}){let e=this.hn(ut(this.cookies.getData("_conv_v","exp")),"exp");"object"!=typeof e&&(e={}),delete e[t],delete this.Er.ni[t],delete this.Er.Dr[t],delete this.data.ni[t],delete this.data.Dr[t],this.cookies.setData("_conv_v",dt(e),"exp")}Wi({experienceId:t,qe:e}){let i=this.hn(ut(this.cookies.getData("_conv_v","exp")),"exp");"object"!=typeof i&&(i={}),String(i[t]?.v)===String(e)&&delete i[t].v,delete this.Er.ni[t],delete this.Er.Dr[t],delete this.data.ni[t],delete this.data.Dr[t],this.cookies.setData("_conv_v",dt(i),"exp")}Ns({experienceId:t}){this.ni[t]={v:"1",g:{}},this.cookies.setData("_conv_v",dt(this.ni),"exp")}Ln({Nn:t}){this.segments[t]=1,this.Br.Tn(this.id,[t]),this.cookies.setData("_conv_v",dt(this.segments),"seg")}Pn({Nn:t}){return!!this.segments[t]}qn({Vn:t,experienceId:e}){if(!this.Gi[e]&&"deploy"!==this.ge.ni[e]?.type){this.fe?.fi?.projectId===this.ge.ji.id&&this.me.log({g:t},{cookies:this.cookies,request:this.ve,from:"userDidGoal",visitor:this});for(let i in this.ni){let s=e||i,r=this.ni[s].v;if(this.Hi[s]?.[r])continue;let n=String(e)===String(i);if(this.ni[s]&&this.ge.ni[s]&&"deploy"!==this.ge.ni[s]?.type&&!yt(this.ni[s].v)){if(this.qr[s]||(this.qr[s]={}),this.ni[s].g[t])this.qr[s][t]=!1;else{this.ni[s].g[t]=1,this.Mr[t]||(this.Mr[t]=1),this.qr[s][t]=!0,this.data.Dr[s]||(this.data.Dr[s]={}),this.data.Dr[s][t]||(this.data.Dr[s][t]=Date.now()),this.Er.Dr[s]||(this.Er.Dr[s]={}),this.Er.Dr[s][t]=this.data.Dr[s][t],this.data.Mr[t]=1,this.Er.Mr[t]=this.data.Mr[t];try{this.ye.S("goal.triggered",{data:{xs:String(s),ks:String(r),Un:String(t),$s:this.ge.ni[s].name,variation_name:this.ge.ni[s].Si[r].name}})}catch({}){}}if(n)break}else if(n)break}this.cookies.setData("_conv_v",dt(this.ni),"exp")}}},Nt=((jt=Nt||{}).Bn="experience_impression",jt),Tt=((Ot=Tt||{}).Fn="gtm.js",Ot.zn="gtm.dom",Ot.Gn="gtm.load",Ot.Hn="gtm.timer",Ot),Pt=((Et=Pt||{}).Wn="convert-trigger-experience",Et),qt={Qn:"advanced",Jn:"dom_interaction",Kn:"scroll_percentage",Zn:"code_trigger",Yn:"revenue",Xn:"ga_import",eo:"clicks_link",io:"clicks_element",so:"submits_form",ro:"visits_page"},Vt=class{constructor(){this.no=[]}get clone(){return[].concat(this.no)}get size(){return this.no.length}get oo(){return 0===this.no.length}get ho(){return this.no[0]}enqueue(t,e){(-1===this.no.findIndex(e=>q(e,t))||e)&&this.no.push(t)}ao(){return this.no.shift()}remove(t){let e=this.no.findIndex(e=>q(e,t));if(-1!==e)return this.no.splice(e,1)}},Ut=class{constructor({config:t,data:e,state:i,request:s,remote:r,he:n,ae:o,h:h,ce:a,ue:c,segments:l,visitor:d}){this.ge=t,this.fe=e,this.pe=i,this.ve=s,this.me=r,this._e=n,this._=h,this.ye=o,this.Ie=a,this.ke=c,this.Se=l,this.$e=d,this.co=new Vt,this.lo=!1,this.De=[],this.Me=!1,this.do=[],this.uo=[],this.fo={},this.po=!1,this.vo={},this.mo=[],this._o=!1,this.ye.on("convert.com_no_data_found",t=>{let{Vn:e}=tt(t);this.De.push(e)}),this._e.wo=(...t)=>{let[e]=t;if(P(e))this.Zi(e);else{let[e,i,s,r,n,o,h]=t;this.Zi({Vn:e,experienceId:i,yo:[s,r,n,o,h]})}},this._e.Io=(...t)=>{let[e]=t;if(P(e))this.Zi(e);else{let[e,i,s,r,n,o,h]=t;this.Zi({Vn:e,experienceId:i,yo:[s,r,n,o,h]})}},this._e.bo=(...t)=>{let[e]=t;if(P(e))this.xo({...e,ko:"sendRevApi"});else{let[e,i,s,r,n=!1,o,h,a,c,l]=t;this.xo({Vn:r,transactionId:e,amount:i,productsCount:s,ko:"sendRevApi",So:n,yo:[o,h,a,c,l]})}},this._e.$o=(...t)=>{let[e]=t;if(P(e))this.xo({...e,ko:"sendRevApi"});else{let[e,i,s,r=!1,n,o,h,a,c,l]=t;this.xo({Vn:s,transactionId:n,amount:e,productsCount:i,ko:"sendRevApi",So:r,yo:[o,h,a,c,l]})}},this._e.Do=()=>{this.pe.isDisabled||(this.ve.process(),this.process())},this._e.Mo=()=>{this.pe.isDisabled||(this.ve.process(),this.process())}}process({Ge:t=!0}={}){this.co.enqueue(()=>this.Co({Ge:t})),this.Eo()}Eo(){this.lo||0===this.co.size||(this.lo=!0,this.co.ao()(),this.lo=!1,this.co.size&&setTimeout(()=>this.Eo(),0))}Co({Ge:t=!0}={}){for(let t in this.ge.Mr)this.Oo({Vn:t,ze:this.$e.id});this.De.length?this.ye.S("get_additional_data",{ze:this.$e.id,Ge:t}):(this.ye.S("process_goals_complete",{ze:this.$e.id,Ge:t}),this.pe?.jo||(this.pe.jo={}),this.pe.jo.Mr=!0),this.Ao(),this.Ro(),this.Lo()}Ao({No:t}={}){if(!t)try{let t=nt(this.do);for(let e of t){let{To:t}=this.ge.Mr[e]?.Ei||{},{href:i}=this.ge.Mr[e]?.Ei||{},{selector:s}=this.ge.Mr[e]?.Ei||{},{action:r}=this.ge.Mr[e]?.Ei||{};if(Array.isArray(t))for(let{selector:i,event:s}of t)this.ke.Po({selector:i,event:s,Vn:e,qo:()=>this.Zi({Vn:e})});else{let t=r?"submit":"click";this.ke.Po({selector:s||this.ke.Vo({action:r,href:i}),event:t,Vn:e,qo:()=>this.Zi({Vn:e})})}}}catch({}){}}Ro(){this.ke.Uo({Mr:this.uo,qo:({Vn:t})=>this.Zi({Vn:t})})}Bo(t="purchase"){try{let e=nt(this.fo[t]||[]),[i,...s]=e;if(i)return this.$e.qn({Vn:i}),this.$e.cookies.save(),i}catch({}){}}Fo(t){let e=[];try{for(let i in this.$e.Er.Mr){let s=this.ge.Mr[i];s&&s.type===qt.Yn&&s?.Ei?.zo===t&&e.push(i)}}catch({}){}return e}Go(t){try{if(this.fo[t]){let e=nt(this.fo[t]);return this.Zi({Vn:e})}t&&!Object.values(Nt).includes(t)&&!Object.values(Tt).includes(t)&&Object.values(Pt).some(e=>String(t).includes(e))}catch({}){}return!1}Ho(t){return!!this.$e.Er.ni[t]}Wo(t){return!!this.Ho(t)||this._o&&!!this.$e.Vr?.[t]}Qo(t){let e=!0;if(this.ge.Mr[t]?.Ei?.Jo){e=!1;for(let i in this.ge.ni)if(this.Wo(i)&&this.ge.ni[i].Mr.includes(t)){e=!0;break}}return e}Ko(t){let e=this.ge.Mr[t]?.type;return e===qt.Jn||e===qt.io||e===qt.eo||e===qt.so||e===qt.Kn}Zo(t){if(!this.ge.Mr[t]?.Ei?.Jo)return!1;for(let e in this.ge.ni){let i=this.ge.ni[e];if(i?.Mr?.includes(t)&&!this.Ho(e))for(let t of i.Ki||[]){let e=this.ge.Ki[t]?.Zi?.type;if("callback"===e||"dom_element"===e)return!0}}return!1}Yo(t){let e=`${t.Vn}|${t.experienceId??""}`,i=this.mo.find(t=>`${t.Vn}|${t.experienceId??""}`===e);if(i){if(t.yo?.length){i.yo=i.yo??[];for(let e=0;e<t.yo.length;e++){let s=t.yo[e];if(!Array.isArray(s)||!s.length)continue;let r=i.yo[e];i.yo[e]=Array.isArray(r)?r.concat(s):s}}}else this.mo.push(t)}Lo(){if(!this.mo.length)return;let t=this.mo.splice(0);this._o=!0;try{for(let e of t)this.Zi(e)}finally{this._o=!1}}Oo({Vn:t}){let e;for(let i in this.$e.ni)if(!yt(this.$e.ni[i].v)&&!this.$e.ni[i].g[t]&&this.ge.ni[i]){e=!0;break}let i,s=this.ge.ji.Fr.reduce((t,{Yt:e})=>t+e.length,0);if(e||!(s<2)){if(P(this.ge.Mr[t].rules)){if(i=this.Ie.process({Xo:`Goal #${t}`,rules:this.ge.Mr[t].rules,segments:this.Se,visitor:this.$e}),Object.values(k).includes(i))return"convert.com_need_more_data"===i&&this.De.push(t),!1}else i=!0;if(this.Ko(t)||this.Qo(t))switch(this.ge.Mr[t].type){case qt.Zn:break;case qt.Jn:case qt.io:case qt.eo:case qt.so:case qt.Kn:i&&Object.values(qt).includes(this.ge.Mr[t].type)&&(this.ge.Mr[t].type===qt.Jn||this.ge.Mr[t].type===qt.io||this.ge.Mr[t].type===qt.eo||this.ge.Mr[t].type===qt.so?this.do.push(t):this.ge.Mr[t].type===qt.Kn&&this.uo.push(t));break;case qt.Xn:if(this.ge.Mr[t]?.Ei?.th){let{th:e}=this.ge.Mr[t].Ei;this.fo[e]||(this.fo[e]=[]),this.fo[e].push(t)}break;default:i&&(this.ge.Mr[t].type===qt.Yn&&"manual"===this.ge.Mr[t]?.Ei?.zo||this.$e.qn({Vn:t}))}}}Li({ze:t,Ge:e=!0}){if(!this.Me&&this.De.length){this.Me=!0;for(let e=0,i=this.De.length;e<i;e++)this.Oo({Vn:this.De[e],ze:t});this.Ao({No:!0}),this.De=[],this.ye.S("process_goals_complete",{ze:t,Ge:e}),this.pe?.jo||(this.pe.jo={}),this.pe.jo.Mr=!0}}Zi({Vn:t,experienceId:e,yo:i,ze:s}){if(this.pe.isDisabled||Array.isArray(t)&&!t.length)return!1;let r=Array.isArray(t)?t:[t],n=[];for(let t of r)this.Qo(t)?n.push(t):this.Zo(t)&&this.Yo({Vn:t,experienceId:e,yo:i,ze:s});if(!n.length)return!1;for(let t of n)this.$e.qn({Vn:t,experienceId:e});return this.eh({yo:i})}ih({index:t,rh:e}){return Array.isArray(e)?(e=e.slice(0,0===t?20:5)).filter(t=>"string"==typeof t).map(t=>t.slice(0,32)):null}nh({yo:t}){let e=["customDimension1","customDimension2","customDimension3","customDimension4","customDimension5"],i=[];if(t.length)for(let s=0;s<t.length;s++){let r=this.ih({index:s,rh:t[s]});r&&e[s]&&i.push({key:e[s],value:r})}return i}eh({yo:t=[]}={}){this.$e.cookies.save();let e=!1,i=P(this.$e.data.ni),s=P(this.$e.data.Mr);if((i||s)&&(this.$e.dn||s)){let i=[],s=0,r=0;for(let t in this.$e.ni){if(!this.ge.ni[t]||"deploy"===this.ge.ni[t].type)continue;let e={experienceId:t,qe:this.$e.ni[t].v,Mr:[]};if(this.$e.ni[t].g)for(let i in this.$e.ni[t].g)this.$e.data.Dr?.[t]?.[i]||e.Mr.push(i);this.$e.data.ni?.[t]?.Yi?(i.unshift(e),s++):i.push(e)}for(let i in this.$e.Mr)if(this.$e.data.Mr[i]){r++;let s={Vn:String(i),oh:{}},n=this.nh({yo:t});n.length&&(s.hh=n);for(let t in this.$e.data.Dr)this.$e.data.Dr[t][i]&&(s.oh[t]=String(this.$e.ni[t].v));P(s.oh)&&(this.me.track({Vi:"conversion",data:s},{visitor:this.$e}),e=!0,this.me.log({eData:{k1:"hitGoal",k2:Object.keys(s.oh),k3:Object.values(s.oh),k4:[s.Vn],k8:s.hh}},{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRequest"}))}}return this.$e.data=Lt.kn(),e}xo({Vn:t,yo:e=[],transactionId:i,amount:s,productsCount:r,ko:n,So:o}){if(this.pe.isDisabled||t&&!this.ge.Mr[t])return;let h="number"==typeof s?s:z(s);if(o&&(t?this.vo[t]=!1:this.po=!1),this.vo[t]||this.po)return;let a={apr:n,td:this.po},c=t=>{try{let e=this.ge.ni[t]?.Ei?.ah||this.ge.ji?.Ei?.ah||0,i=this.ge.ni[t]?.Ei?.dh||this.ge.ji?.Ei?.dh||0;if(h<e||h>i)return this.me.log({...a,oMin:e,oMax:i},{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRevenueOutlier"}),!0}catch({}){}return!1},l=!1,d={},u=!1;for(let t in this.$e.ni)this.ge.ni[t]&&"deploy"!==this.ge.ni[t].type&&(c(t)?u=!0:d[t]=String(this.$e.ni[t].v));if(!P(d))return;if(t&&(this.$e.qn({Vn:t}),1===this.$e.data.Mr[t])){let i={Vn:String(t),oh:{}},s=this.nh({yo:e});s.length&&(i.hh=s);for(let e in this.$e.data.Dr)this.$e.data.Dr[e][t]&&(i.oh[e]=String(this.$e.ni[e].v));P(i.oh)||delete i.oh,this.me.track({Vi:"conversion",data:i},{visitor:this.$e}),this.me.log({eData:{k1:"hitGoal",k2:Object.keys(i.oh),k3:Object.values(i.oh),k4:[i.Vn],k8:i.hh}},{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRequest"}),this.$e.data=Lt.kn()}let g=[];if(t)(this.$e.Er.Mr[t]||i&&this.$e.Mr[t])&&g.push(t);else for(let t in this.$e.Mr)this.$e.Er.Mr[t]&&!g.includes(t)&&g.push(t);if(t&&o&&(g=[t]),0!==g.length){{this.$e.cookies.save(),t?this.vo[t]=!0:this.po=!0;let e=[],s=t=>{let s={Vn:String(t),hh:[{key:"amount",value:h},{key:"productsCount",value:F(r)?Number(r):0},{key:"transactionId",value:i}],oh:d},n={Vi:"conversion",data:s};e.push(n),this.me.track(n,{visitor:this.$e}),l=!0,this.me.log({eData:{k1:"tr",k2:Object.keys(s.oh),k3:Object.values(s.oh),k4:[s.Vn],k5:s.hh[0].transactionId,n1:s.hh[0].amount,n2:s.hh[0].productsCount}},{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRequest"})};for(let t of g)s(t)}return l}this.me.log(a,{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRevenueIgnored"})}},Bt=class{constructor({key:t,uh:e,enabled:i=!0}={}){this.fe={},!(typeof localStorage>"u")&&(this.gh=t||"convert.com",this.fh=e||localStorage,this.ph=i)}getData(){return JSON.parse(this.fh.getItem(this.gh)||"{}")}pn(t){this.fh=t}setEnabled(t){this.ph=t}mn(t){return this.fh.getItem(t)}get(t){let e=this.getData();return t?e[t]||this.fe[t]:e}set(t,e){if(this.ph)if(t&&e){let i=this.getData();i[t]=e,this.fh.setItem(this.gh,JSON.stringify(i))}else P(this.fe)&&this.fh.setItem(this.gh,JSON.stringify(this.fe));else t&&e&&(this.fe[t]=e)}delete(t){delete this.fe[t];let e=this.getData();if(e[t]){if(delete e[t],!this.ph)return;P(e)?this.fh.setItem(this.gh,JSON.stringify(e)):this.fh.removeItem(this.gh)}}destroy(){this.fe={},this.fh.removeItem(this.gh)}},Ft=class{constructor({config:t,data:e,state:i,h:s}){this.ge=t,this.fe=e,this.pe=i,this._=s,this.mh=new AbortController;try{if(this._h=window===window?.parent,window?._conv_editor)return;window.addEventListener("message",this.onMessage.bind(this),{signal:this.mh.signal}),window?.parent?.postMessage?.(JSON.stringify({type:"helloWebsite",msg:{}}),"*")}catch({stack:t,message:e}){typeof console<"u"&&console.error&&console.error("Convert:",t||e)}}wh(){this.mh.abort()}onMessage({origin:t,data:e}){try{if("string"==typeof e&&e.startsWith("!_{"))return;if(this.yh&&Date.now(),/^https{0,1}:\/\/.*?\.convert\.com(:[0-9]+){0,1}$/.test(t)){let{type:t,msg:i}=P(e)?e:JSON.parse(e||"{}"),{env:s=null,experienceId:r=null,version:n=null}=i||{};switch(t){case"ackEdFilesLoad":this.Ih({Is:s,version:n});break;case"ackEdFilesLoadV2":this.bh({Is:s});break;case"loadVisualEditor":if(!r||!this._h)return;{let t=new Bt({key:"convertLoadVisualEditor",uh:sessionStorage});for(let e in i)t.set(e,i[e]);t.set("accountId",this.ge.xh),t.set("projectId",this.ge.ji.id)}this.bh({Is:s,force:!0})}}else this.yh||(this.yh=Date.now())}catch({}){}}Ih({Is:t,version:e}={Is:"app",version:Math.random()}){if(!this._h)try{pt({url:"//editor.[env].convert.com/sys/[version]/js/neweditor/bundle-editor-iframe.js".replace("[env]",t).replace("[version]",String(e)),attributes:{nonce:this.pe?.kh,"data-cfasync":"false",async:"true"}})}catch({}){}}bh({Is:t,force:e=!1}){if(!this._h||e)try{pt({url:"https://[env].convert.com/static/_editor_frame_files/bundle.js".replace("[env]",t),attributes:{nonce:this.pe?.kh,"data-cfasync":"false",async:"true"}})}catch({}){}}},zt=class{constructor(t=console,e=0,i){this.Sh={log:"log",debug:"debug",info:"info",warn:"warn",error:"error",trace:"trace"},this.$h=[],this.Dh(t,e,i)}Mh(t){return Object.values(b).includes(t)}Ch(t){return Object.values(x).includes(t)}Eh(t,e,...i){this.$h.forEach(s=>{if(e>=s.level&&5!==e){let e=s.uh[s.k[t]];e?e.call(s.uh,...i):(console.log(`Info: Unable to find method "${t}()" in client sdk:`,s.uh?.constructor?.name),console[t](...i))}})}log(t,...e){this.Mh(t)?this.Eh("log",t,...e):console.error("Invalid Log Level")}trace(...t){this.Eh("trace",0,...t)}debug(...t){this.Eh("debug",1,...t)}info(...t){this.Eh("info",2,...t)}warn(...t){this.Eh("warn",3,...t)}error(...t){this.Eh("error",4,...t)}Dh(t=console,e=0,i){if(!t)return void console.error("Invalid Client SDK");if(!this.Mh(e))return void console.error("Invalid Log Level");let s={...this.Sh};i&&Object.keys(i).filter(this.Ch).forEach(t=>{s[t]=i[t]}),this.$h.push({uh:t,level:e,k:s})}Oh(t,e){if(this.Mh(t))if(e){let i=this.$h.findIndex(({uh:t})=>t===e);if(-1===i)return void console.error("Client SDK not found");this.$h[i].level=t}else for(let e=0,i=this.$h.length;e<i;e++)this.$h[e].level=t;else console.error("Invalid Log Level")}},Gt=class{constructor({config:t,state:e,jh:i,h:s}={}){this.ge=t||{},this.pe=e||{},i&&(this.Ah=i),s&&(this._=s),this.Rh=[],this.Lh=[];let{domain:r,version:n="v0"}=this.pe?.Nh||{};this.Th=r&&"v0"!==n?`https://${r}/metrics/v1/log`:"https://logs.convertexperiments.com/v1/log",window.convert[X("sendLog",!0)]=(t,e)=>this.log(t,{from:e})}Ph(t){this.Se=t}log(t,{from:e,cookies:i,request:s,visitor:r}){if(this.pe?.isDisabled||this.pe?.ui)return;if(!(r&&r.cookies.enabled||i&&i.enabled||!r&&!i)||!this.pe?.qh)return void this.Lh.push(t);let n=this.pe?this.Se?.Vh()??{}:{};if("cookieSave"===e&&"SF"!==n.browser)return;let o=tt(it(t),!0);if(o.tmsp=Date.now(),o.from=e,o.s="v1",o.runHash=this.pe?.runHash,o.cid=this.ge?.xh,o.pid=this.ge?.ji?.id,o[X("seg",!0)]=n,r&&(o.vData=this.Uh(r.ni),o.vid=r.id,r.sn&&(o.sh=r.sn),this.pe?.Bh&&1===r.Yr&&(o.plgn=this.pe.Bh)),i&&(o.vcookie=i.get("_conv_v"),o.scookie=i.get("_conv_s")),s){o.dl=s.url.href,o.dr=s.wn.href,o.ua=s.userAgent;for(let t in s.Fh)s.Fh[t]&&(o[`t_${t}`]=s.Fh[t])}this.Ah?this.Rh.push(o):this.sendBeacon(this.Th,o),10===this.Rh.length?this.zh("size"):1===this.Rh.length&&this.Gh()}track(t,{visitor:e}){this.pe?.ui||this.Ah.enqueue(e.id,t,this.Se?.Vh()??{})}zh(t){this.Rh.length&&(this.Hh(),this.sendBeacon(this.Th,this.Rh.slice()),this.Rh=[])}Hh(){clearTimeout(this.Wh)}Gh(){this.Wh=setTimeout(()=>{this.zh("timeout")},500)}Uh(t){return Object.fromEntries(Object.entries(t).map(([t,e],i)=>[`exp${i+1}`,{i:t,v:e.v,g:Object.keys(e.g)}]))}sendBeacon(t,e){navigator.sendBeacon(t,JSON.stringify(it(e)))||this.Qh(t,{...e,error:1})}Qh(t,e){let i=document.createElement("img");i.width=1,i.height=1;try{i.src=`${t}?plain=${encodeURIComponent(JSON.stringify(e))}`}catch(s){i.src=`${t}?plain=${encodeURIComponent(`{"senderror":"${e?.from||""}-${s}"}`)}`}}},Ht=class{constructor({config:t,data:e,state:i,request:s,remote:r,he:n,ae:o,Ar:h,h:a,ce:c,visitor:l}){this.ge=t,this.fe=e,this.pe=i,this.ve=s,this.me=r,this._e=n,this._=a,this.ye=o,this.Br=h,this.Ie=c,this.$e=l,this.Jh={},this.De=[],this.Me=!1,this.Ee=[],this.Oe={},this.Re=2400,this.ye.on("convert.com_no_data_found",t=>{let{Nn:e}=tt(t);this.De.push(e)}),this.ye.on("convert.com_need_more_data",t=>{let{Nn:e}=tt(t);this.Ee.push(e)}),this._e.Kh=(...t)=>{let[e]=t;if(P(e))this.Kh(e);else{let[e,i]=t;this.Kh({Nn:e,ze:i})}},this._e.Zh=(...t)=>{let[e]=t;if(P(e))this.Yh(e);else{let[e]=t;this.Yh({ze:e})}},this._e.Xh=(...t)=>{let[e]=t;if(P(e))this.Xh(e);else{let[e,i]=t;this.Xh({Nn:e,ze:i})}},window.convert[X("getDefaultSegments",!0)]=()=>Y(this.ta()),window.convert[X("getVisitorSegments",!0)]=()=>Y(this.Vh())}ta(){if(!this.pe.isDisabled){try{this.ea(),this.ia(),this.sa(),this.ra(),this.na(),this.oa(),this.ha(),this.aa()}catch({}){}return this.Jh}}Vh(){if(this.pe.isDisabled)return;let t=P(this.Jh)?this.Jh:this.ta();t.customSegments=[];for(let e in this.$e.segments)t.customSegments.push(e);return t}process(){for(let t in this.ge.segments)this.ca({Nn:t,ze:this.$e.id});this.ye.S(this.De.length?"get_additional_data":"snippet.segments_evaluated",{ze:this.$e.id})}la({ze:t}){if(!this.Me&&this.De.length){this.Me=!0;for(let e=0,i=this.De.length;e<i;e++)if(this.ca({Nn:this.De[e],ze:t}),this.pe?.ai)throw this.ye.S("save_referrer",{}),A;this.De=[],this.ye.S("snippet.segments_evaluated",{ze:t})}}ca({Nn:t}){if(this.$e.Pn({Nn:t})||!this.ge.segments[t])return;let e=this.Ie.process({Xo:`Segments #${t}`,rules:this.ge.segments[t].rules,segments:this,visitor:this.$e});if(Object.values(k).includes(e))return"convert.com_need_more_data"===e?this.De.push(t):"convert.com_no_data_found"===e&&this.Ee.push(t),!1;e&&(this.$e.Ln({Nn:t}),this.$e.cookies.save()),this.Br.da(this.$e.id,this.Vh())}Kh({Nn:t}){this.pe.isDisabled||this.ge.segments[t]&&(this.$e.Ln({Nn:t}),this.$e.cookies.save(),this.Br.da(this.$e.id,this.Vh()))}Yh({ze:t}){if(this.pe.isDisabled)return;let e=[];for(let t=0,i=this.Ee.length;t<i;t++)e.push(this.Ee[t]);this.Ee=[];for(let i=0,s=e.length;i<s;i++)this.ca({Nn:e[i],ze:t});this.ye.S("snippet.segments_evaluated")}Xh({Nn:t,ze:e}){this.pe.isDisabled||(this.Oe[t]||(this.Oe[t]=0),this.Oe[t]<this.Re?(this.Oe[t]++,setTimeout(()=>{this.ca({Nn:t,ze:e})},50)):this.Oe[t]=0)}ea(){switch(this.ve.zr.browser){case"EDG":this.Jh.browser="EDG";break;case"IE":this.Jh.browser="IE";break;case"CH":this.Jh.browser="CH";break;case"FF":this.Jh.browser="FF";break;case"OP":this.Jh.browser="OP";break;case"SF":this.Jh.browser="SF";break;default:this.Jh.browser="OTH"}}ia(){this.Jh.devices=[],this.$e.device?.[X("mobile")]&&!this.$e.device?.[X("tablet")]&&this.Jh.devices.push("ALLPH"),this.$e.device?.[X("mobile")]&&/iPhone/.test(navigator.userAgent)&&!window.MSStream&&this.Jh.devices.push("IPH"),this.$e.device?.[X("mobile")]&&!this.$e.device?.[X("tablet")]&&!(/iPhone/.test(navigator.userAgent)&&!window.MSStream)&&this.Jh.devices.push("OTHPH"),this.$e.device?.[X("tablet")]&&this.Jh.devices.push("ALLTAB"),this.$e.device?.[X("tablet")]&&"ipad"===this.ve.zr.os&&this.Jh.devices.push("IPAD"),this.$e.device?.[X("tablet")]&&"ipad"!==this.ve.zr.os&&this.Jh.devices.push("OTHTAB"),this.$e.device?.[X("desktop")]&&this.Jh.devices.push("DESK"),!this.$e.device?.[X("desktop")]&&!this.$e.device?.[X("mobile")]&&!this.$e.device?.[X("tablet")]&&this.Jh.devices.push("OTHDEV")}sa(){this.Jh.source="cpc google"==this.$e.Wr||""!==this.$e.campaign?"campaign":"organic"==this.$e.Wr?"search":"referral"==this.$e.Wr?"referral":"ai tool"==this.$e.Wr?"ai_tool":"direct"}ra(){this.Jh.campaign=this.$e.campaign}na(){this.Jh.content=this.$e.content}ha(){this.Jh.visitorType=this.$e.un?"returning":"new"}aa(){this.Jh.country=this.$e.Gr?.[X("country")]}oa(){}},Wt=[{string:navigator?.userAgent,fa:"Trident/",identity:"IE",pa:"rv",va:"Internet Explorer"},{string:navigator?.userAgent,fa:"Edge/",identity:"EDG",pa:"Edge",va:"Microsoft Edge"},{string:navigator.userAgent,fa:"Edg/",identity:"EDG",pa:"Edg",va:"Microsoft Edge"},{string:navigator.userAgent,fa:"EdgiOS/",identity:"EDG",pa:"EdgiOS",va:"Microsoft Edge"},{string:navigator.userAgent,fa:"EdgA/",identity:"EDG",pa:"EdgA",va:"Microsoft Edge"},{string:navigator?.userAgent,fa:"Chrome",identity:"CH",va:"Google Chrome",pa:"Chrome"},{string:navigator?.userAgent,fa:"OmniWeb",pa:"OmniWeb/",identity:"OW",va:"OmniWeb"},{string:navigator?.userAgent,fa:"CriOS",pa:"CriOS/",identity:"CH",va:"Chrome"},{string:navigator?.vendor,fa:"Apple",identity:"SF",pa:"Version/",va:"Safari"},{prop:window?.opera,identity:"OP",pa:"Version",va:"Opera"},{string:navigator?.vendor,fa:"iCab",identity:"IB",pa:"iCab",va:"iCab"},{string:navigator?.vendor,fa:"KDE",identity:"KO",pa:"Konqueror",va:"Konqueror"},{string:navigator?.userAgent,fa:"Firefox",identity:"FF",va:"Firefox",pa:"Firefox"},{string:navigator?.vendor,fa:"Camino",identity:"CO",pa:"Camino",va:"Camino"},{string:navigator?.userAgent,fa:"Netscape",identity:"NS",pa:"Netscape",va:"Netscape"},{string:navigator?.userAgent,fa:"MSIE",identity:"IE",pa:"MSIE",va:"Internet Explorer"},{string:navigator?.userAgent,fa:"Gecko",identity:"MO",pa:"rv",va:"Gecko Browsers"},{string:navigator?.userAgent,fa:"Mozilla",identity:"NS",pa:"Mozilla",va:"Netscape"}],Qt=[{string:navigator?.userAgent,fa:"Android",identity:"Va",va:"Android"},{string:navigator?.platform,fa:"Win",identity:"WIN",va:"Microsoft Windows"},{string:navigator?.userAgent,fa:"iPhone",identity:"IPH",va:"IPhone"},{string:navigator?.userAgent,fa:"iPad",identity:"IPA",va:"IPad"},{string:navigator?.userAgent,fa:"iPod",identity:"IPO",va:"IPod"},{string:navigator?.platform,fa:"Mac",identity:"MAC",va:"MacOS"},{string:navigator?.platform,fa:"Linux",identity:"LIN",va:"Linux OS"}],Jt=class{getInfo(){let{name:t,browser:e,version:i,os:s}=this.detect(),{screen:{width:r,height:n}}=window,o={name:t,browser:e,version:i,os:s,ma:r,_a:n};return typeof navigator<"u"&&(o.lang=navigator?.language??navigator?.userLanguage,"string"==typeof o.lang&&(o.lang=o.lang.split("-")[0])),o}detect(){let t=this.wa(Wt)||"An unknown browser",e=this.ya(t),i=this.Ia(navigator?.appVersion)||this.Ia(navigator?.userAgent)||"an unknown version",s=this.ba(this.wa(Qt));return"macos"===s&&navigator.maxTouchPoints>0&&(s="ipad"),{name:e,browser:t,version:i,os:s}}ya(t){switch(t){case"EDG":return"microsoft_edge";case"IE":return"microsoft_ie";case"CH":return"chrome";case"FF":return"firefox";case"OP":return"opera";case"SF":return"safari";case"MO":case"NS":return"mozilla";default:return"other"}}ba(t){switch(t){case"WIN":return"windows";case"MAC":return"macos";case"Va":return"android";case"IPH":return"iphone";case"IPA":return"ipad";case"IPO":return"ipod";case"LIN":return"linux";default:return"other"}}wa(t){for(let e=0;e<t.length;e++){let i=t[e].string,s=t[e].prop;if(this.xa=t[e].pa||t[e].identity,i){if(-1!=i.indexOf(t[e].fa))return t[e].identity}else if(s)return t[e].identity}}Ia(t){try{if(!t)return;let e=t.indexOf(this.xa);if(-1==e)return;let i=parseFloat(t.substring(e+this.xa.length+1)).toString();return-1==i.indexOf(".")&&(i+=".0"),i}catch({stack:t,message:e}){typeof console<"u"&&console.error&&console.error("Convert:",t||e)}}},Kt=class{process({ka:t}={}){this.Wr="",this.Sa=document?.referrer??"",this.In=!!this.Sa,this.zr=(new Jt).getInfo(),this.url=new xt(null,t),this.requestTime=Math.round(Date.now()/1e3),this.xn=!!(this.url.query?.utm_source||this.url.query?.utm_medium||this.url.query?.utm_campaign||this.url.query?.utm_content||this.url.query?.utm_term),this.wn=new xt(this.Sa),this.userAgent=navigator?.userAgent;for(let t=0,e=E.length;t<e;t++)if(-1!==this.Sa.indexOf(E[t]?.s)){this._n=!0,this.wn.query[E[t]?.q]&&(this.yn=this.wn.query[E[t]?.q]);break}this._n&&(this.Wr="organic"),this.Fh={v0:this.$a(bt.v0),v1:this.$a(bt.v1),v2:this.$a(bt.v2),v3:this.$a(bt.v3),v4:this.$a(bt.v4),v41:this.$a(bt.v41),v5:this.$a(bt.v5),cv1:this.$a(bt.cv1),cv2:this.$a(bt.cv2),cv3:this.$a(bt.cv3),cv4:this.$a(bt.cv4)}}Da(t){let e=this.$a(bt[t]);return this.Fh[t]=e,e}$a(t=[]){let e;for(let i=t.length-1;i>=0;i--)if(typeof window[t[i]]<"u"){e=window[t[i]];break}return e}},Zt=!0,Yt=class{constructor(t,{h:e}={}){this.Ma=H,this.Ca="!",this.Ea=Zt,this._=e,this.Ma=t?.rules?.Oa||H,this.Ca=String(t?.rules?.ja||"!"),this.Ea=t?.rules?.Aa||Zt,this.I=t?.k||(t=>t)}set Oa(t){this.Ma=t}get Oa(){return this.Ma}Ra(){return Object.getOwnPropertyNames(this.Ma).filter(t=>"function"==typeof this.Ma[t])}La(t,e,i){let s;if(Object.prototype.hasOwnProperty.call(e,"Na")&&L(e?.Na)){for(let i=0,r=e.Na.length;i<r;i++){if(s=this.Ta(t,e.Na[i]),!0===s)return s;Object.values(k).includes(s)}if(!1!==s)return s}return!1}Pa(t){if(!(Object.prototype.hasOwnProperty.call(t,"Qt")&&"object"==typeof t.Qt&&Object.prototype.hasOwnProperty.call(t.Qt,"Wt")&&"string"==typeof t.Qt.Wt&&Object.prototype.hasOwnProperty.call(t.Qt,"qa")&&"boolean"==typeof t.Qt.qa))return!1;let e=t.Qt.Wt;return"exists"===e||"doesNotExist"===e||Object.prototype.hasOwnProperty.call(t,"value")}Ta(t,e){let i;if(Object.prototype.hasOwnProperty.call(e,"Va")&&L(e?.Va)){for(let s=0,r=e.Va.length;s<r;s++)if(i=this.Ua(t,e.Va[s]),!0!==i)return i;return!0}return!1}Ua(t,e){let i;if(Object.prototype.hasOwnProperty.call(e,"Ba")&&L(e?.Ba)){for(let s=0,r=e.Ba.length;s<r;s++)if(i=this.Fa(t,e.Ba[s]),!0===i)return i;if(!1!==i)return i}return!1}Fa(t,e){if(this.Pa(e))try{let i=e.Qt.qa||!1,s=e.Qt.Wt;if(-1!==this.Ra().indexOf(s)&&t&&"object"==typeof t){if(this.za(t)){if(e?.Ga)for(let r of Object.getOwnPropertyNames(t.constructor.prototype)){if("constructor"===r)continue;let n=U(`get ${e.Ga.replace(/_/g," ")}`);if(r===n||t?.k?.(r)===n){let n=t[r](e);return Object.values(k).includes(n)||"js_condition"===e.Ga?n:this.Ma[s](n,e.value,i)}}}else if(P(t))for(let r of Object.keys(t))if((this.Ea?r:r.toLowerCase())===(this.Ea?e.key:String(e.key).toLowerCase()))return this.Ma[s](t[r],e.value,i);if("exists"===s||"doesNotExist"===s)return this.Ma[s](void 0,e.value,i);!P(t)&&this.za(t)}}catch{}return!1}za(t){return P(t)&&Object.prototype.hasOwnProperty.call(t,"name")&&"RuleData"===t.name}},Xt="convert";function te(){return new Promise((t,e)=>{try{let i=indexedDB.open(Xt,1);i.onupgradeneeded=t=>{let e=t.target.result;e.objectStoreNames.contains("config")||e.createObjectStore("config",{keyPath:"id",autoIncrement:!0}),e.objectStoreNames.contains("signals")||e.createObjectStore("signals",{keyPath:"id",autoIncrement:!0})},i.onsuccess=e=>t(e.target.result),i.onerror=t=>e(t.target.error)}catch(t){e(t)}})}var ee=({key:t,data:e,store:i="signals"})=>te().then(s=>new Promise((r,n)=>{try{let o=s.transaction([i],"readwrite").objectStore(i).add(t?{...e,id:t}:e);o.onsuccess=()=>r(o.result),o.onerror=t=>n(t.target.error)}catch(t){n(t)}})),ie=({key:t,store:e="signals"}={})=>te().then(i=>new Promise((s,r)=>{try{let n=i.transaction([e],"readonly").objectStore(e),o=t?n.get(t):n.getAll();o.onsuccess=t=>s(t.target.result),o.onerror=t=>r(t.target.error)}catch(t){r(t)}})),se=({key:t,data:e,store:i="signals"})=>te().then(s=>new Promise((r,n)=>{try{let o=s.transaction([i],"readwrite").objectStore(i).put({...e,id:t});o.onsuccess=t=>r(t.target.result),o.onerror=t=>n(t.target.error)}catch(t){n(t)}})),re=class{constructor({config:t,data:e,request:i,segments:s,visitor:r,experienceId:n,locationId:o,ae:h,h:a}){this.name="RuleData",this.ge=t,this.fe=e,this.ve=i,this.Se=s,this.$e=r,this.ye=h,this._=a,this.Ha=n,this.Wa=o,this.Qa=new Date,this.Ja=this.Qa.getDay(),0===this.Ja&&(this.Ja=7);let c=this.Qa.getTime()+6e4*this.Qa.getTimezoneOffset()+1e3*t.ji.Ka;(t=>{let e=new Date,i=new Date(e.getFullYear(),0,1),s=new Date(e.getFullYear(),6,1),r=Math.max(i.getTimezoneOffset(),s.getTimezoneOffset());return t.getTimezoneOffset()<r})(this.Qa)&&(c+=36e5),this.Za=new Date(c),this.Xa=this.Za.getDay(),0===this.Xa&&(this.Xa=7),this.k=t=>X(t,!0)}tc(t){let e=t?.Qt?.Wt;return"exists"===e||"doesNotExist"===e}get(){return this.Se.Vh()}ec(t){let e=Z(this.ve.url.href,t,!1);return new xt(e).ie()}rc(t){return Z(this.ve.url.href,t,!0)}nc(t){return this.ve.url.object.query}oc(t){U(`get ${t.replace(/_/g," ")}`)}hc(t){let e=this.ve.Da("v0");return typeof e>"u"?(this.oc("page_tag_page_type"),"convert.com_no_data_found"):e}ac(t){let e=this.ve.Da("v1");return typeof e>"u"?(this.oc("page_tag_category_id"),"convert.com_no_data_found"):e}lc(t){let e=this.ve.Da("v2");return typeof e>"u"?(this.oc("page_tag_category_name"),"convert.com_no_data_found"):e}dc(t){let e=this.ve.Da("v3");return typeof e>"u"?(this.oc("page_tag_product_sku"),"convert.com_no_data_found"):e}uc(t){let e=this.ve.Da("v4");return typeof e>"u"?(this.oc("page_tag_product_name"),"convert.com_no_data_found"):e}gc(t){let e=this.ve.Da("v41");return typeof e>"u"?(this.oc("page_tag_product_price"),"convert.com_no_data_found"):e}fc(t){let e=this.ve.Da("v5");return typeof e>"u"?(this.oc("page_tag_customer_id"),"convert.com_no_data_found"):e}vc(t){let e=this.ve.Da("cv1");return typeof e>"u"?(this.oc("page_tag_custom_1"),"convert.com_no_data_found"):e}mc(t){let e=this.ve.Da("cv2");return typeof e>"u"?(this.oc("page_tag_custom_2"),"convert.com_no_data_found"):e}_c(t){let e=this.ve.Da("cv3");return typeof e>"u"?(this.oc("page_tag_custom_3"),"convert.com_no_data_found"):e}wc(t){let e=this.ve.Da("cv4");return typeof e>"u"?(this.oc("page_tag_custom_4"),"convert.com_no_data_found"):e}yc(t){let e=this.$e.Hr?.[X("current")]?.[X("condition")]?.[X("text")];return e||"convert.com_need_more_data"}Ic(t){let e;try{let i=t?.value,convertContext={experienceId:this.Ha,locationId:this.Wa};switch(typeof i){case"string":i=this.Ha||this.Wa?i.replace(/convert_recheck_(experiment|experience)[\s]*\([\s]*\)/g,`convert.executeExperienceLooped(${this.Ha?`{experienceId: '${this.Ha}'}`:`{locationId: '${this.Wa}'}`})`).replace(/convert_trigger_(experiment|experience)[\s]*\([\s]*\)/g,`convert.executeExperience(${this.Ha?`{experienceId: '${this.Ha}'}`:`{locationId: '${this.Wa}'}`})`):i.replace(/convert_recheck_(experiment|experience)[\s]*\([\s]*\).*[;]?/g,"").replace(/convert_trigger_(experiment|experience)[\s]*\([\s]*\).*[;]?/g,""),e=Function(`return ${i}`)(),"function"==typeof e&&(e=e(convertContext));break;case"function":e=i(convertContext)}}catch({stack:i,message:s}){if(e=!1,this.fe?.bc){let e={data:{type:0,experienceId:this.Ha,locationId:this.Wa,code:String(t?.value),stack:i,message:s}};ee(e),this.ye.S("signal.detected",e)}}return e}xc(t){return this.$e.device?.[X("desktop")]}kc(t){return this.$e.device?.[X("mobile")]}Sc(t){return this.$e.device?.[X("tablet")]}$c(t){return this.ve.userAgent}Dc(t){return this.ve.zr.os}Mc(t){return this.ve.zr.version}Cc(t){return this.ve.zr.name}Ec(t){return this.Za.getMinutes()}Oc(t){return this.Za.getHours()}jc(t){return this.Xa}Ac(t){return this.Qa.getMinutes()}Rc(t){return this.Qa.getHours()}Lc(t){return this.Ja}Nc(t){return this.$e.segments}Tc(t){let e=!1;for(let t in this.$e.ni)if(this.$e.ni[t]&&!yt(this.$e.ni[t].v)&&"deploy"!==this.ge.ni[t]?.type&&t!==this.Ha&&this.ge.ni[t]){e=!0;break}return e}Pc(t){return this.$e.Yr}qc(t){return this.$e.un?"returning":"new"}Vc(t){let e=t?.value,i=String(e).trim().toLowerCase();return(""===i||"0"===i)&&(e=!1),["true","false"].includes(i)&&(e="true"===i),"boolean"==typeof e?this.$e.Rr:this.$e.id}Uc(t){return this.$e.bi}Bc(t){return this.$e.cookies.get(t.key)}Fc(t){return Math.round((new Date).getTime()/1e3)-this.$e.Kr}zc(t){return this.$e.Mr}Gc(t){return this.$e.Xr}Hc(t){return this.ve.zr.lang}Wc(t){return this.$e.Zr?(this.ve.requestTime-this.$e.Zr)/86400:0}Qc(t){return"string"==typeof this.$e.Gr?.[X("state")]?this.$e.Gr?.[X("state")]:"convert.com_need_more_data"}Jc(t){return"string"==typeof this.$e.Gr?.[X("country")]?this.$e.Gr?.[X("country")]:"convert.com_need_more_data"}Kc(t){return"string"==typeof this.$e.Gr?.[X("city")]?this.$e.Gr?.[X("city")]:"convert.com_need_more_data"}Zc(t){return Math.round((this.ve.requestTime-this.$e.Jr)/this.$e.Xr)}Yc(t){return this.$e.source}Xc(t){return this.$e.Wr}el(t){return this.$e.Qr}il(t){return this.$e.campaign}},ne=class{constructor({config:t,data:e,request:i,sl:s,ae:r,h:n}){this.ge=t,this.fe=e,this.ve=i,this.rl=s,this.ye=r,this._=n}getData({segments:t,visitor:e,experienceId:i,locationId:s}){return new re({config:this.ge,data:this.fe,request:this.ve,segments:t,visitor:e,experienceId:i,locationId:s,ae:this.ye,h:this._})}process({rules:t,segments:e,visitor:i,experienceId:s,locationId:r,Xo:n}){if(!t)return!1;let o=this.getData({segments:e,visitor:i,experienceId:s,locationId:r}),h=Array.isArray(t)?t:[t];for(let t of h){let e=this.rl.La(o,t,n);if(!1!==e)return e}return!1}},oe=1e4,he=class{constructor(t,{h:e}={}){this.nl=oe,this.ol=9999,this._=e,this.nl=t?.qi?.hl||oe,this.ol=t?.qi?.al||9999}cl(t,e,i=0){let s=null,r=0;return Object.keys(t).some(n=>(r+=100*t[n]+i,e<r&&(s=n,!0))),s||null}ll(t,e){let{seed:i=this.ol,experienceId:s=""}=e||{},r=B(s+String(t),i)/4294967296*this.nl;return parseInt(String(r),10)}ul(t,e,i){let s=this.ll(e,i),r=this.cl(t,s,i?.gl);return r?{qe:r,Ti:s}:null}fl(t){let e=t.reduce((t,{pl:e})=>t+e,0),i=[];if(e<=0)return i;let s=0;return t.forEach(({id:t,pl:r,active:n})=>{i.push({id:t,anchor:s/e*oe,width:n?100*r:0}),s+=r}),i}vl(t,e){let i=null;return t.some(({id:t,anchor:s,width:r})=>e>=s&&e<s+r&&(i=t,!0)),i}ml(t,e,i){let s=this.ll(e,i),r=this.vl(this.fl(t),s);return r?{qe:r,Ti:s}:null}},ae={"Content-Type":"application/json"},ce="https://cdn-4.convertexperiments.com/api/v1/config-js",le="https://[project_id].metrics.convertexperiments.com/v1",de=new Map,ue=class{constructor(t,{ae:e,h:i}={}){this._l=ce,this.wl=le,this.yl=ae,this.Il=10,this.bl=1e4,this._=i,this.ye=e,this._l=t?.xl?.endpoint?.config||ce,this.wl=t?.xl?.endpoint?.track||le,this.fe=N(t,"data"),this.kl=!N(t,"dataStore"),this.Sl=t?.Is,this.I=t?.k||(t=>t),this.Il=Number(t?.events?.$l)||10,this.bl=Number(t?.events?.Dl)||1e4,this.Ml=this.fe?.xh,this.Cl=this.fe?.ji?.id,this.El=t?.Ol||`${this.Ml}/${this.Cl}`,t?.jl&&(this.yl.Al=`Bearer ${t?.jl}`),this.Rl={Ll:this.kl,accountId:this.Ml,projectId:this.Cl,Nl:[]},this.Tl=t?.ql?.Pl,this.Vl=t?.ql?.source||"js-sdk",this.Ul=t?.ql?.Bl,this.Fl=t?.zl,this.Rh={length:0,items:[],push(t,e,i){let s=this.items.findIndex(e=>e.ze===t);if(-1!==s)this.items[s].events.push(e);else{let s={ze:t,events:[e]};i&&(s.segments=i),this.items.push(s)}this.length++},reset(){this.items=[],this.length=0}}}async request(t,e,i={},s={}){let r={...this.yl,...s};return K.request({method:t,path:e.Gl,Bt:e.Hl,headers:r,data:i,responseType:"json"})}enqueue(t,e,i){this.Rh.push(t,e,i),this.Tl&&(1===this.Rh.length?this.Gh():this.Rh.length===this.Il&&this.zh("size").then())}zh(t){if(!this.Rh.length)return;this.Hh();let e=this.Rl;return e.Nl=this.Rh.items.slice(),e.source=this.Vl,this.request("post",{Hl:this.wl.replace("[project_id]",this.Cl.toString()),Gl:`/track/${this.El}`},this.I(e)).then(i=>{this.Rh.reset(),this.ye?.S?.("api.queue.released",{reason:t,result:i,Nl:e.Nl})}).catch(e=>{this.Gh(),this.ye?.S?.("api.queue.released",{reason:t},e)})}Hh(){clearTimeout(this.Wh)}Gh(){this.Wh=setTimeout(()=>{this.zh("timeout")},this.bl)}ws(){this.Tl=!0,this.zh("trackingEnabled")}Wl(){this.Tl=!1}setData(t){this.fe=t,this.Ml=t?.xh,this.Cl=t?.ji?.id,this.Rl.accountId=this.Ml,this.Rl.projectId=this.Cl}Ql(){let t=[];this.Sl&&t.push(`environment=${encodeURIComponent(this.Sl)}`),("low"===this.Ul||this.Fl)&&t.push("_conv_low_cache=1"),this.Fl&&t.push(`debug_token=${encodeURIComponent(this.Fl)}`);let e=t.length?`?${t.join("&")}`:"";return new Promise((t,i)=>{this.request("get",{Hl:this._l,Gl:`/config/${this.El}${e}`}).then(({data:e})=>t(e)).catch(i)})}Jl(t){let e=`${this.El}:${t}`,i=de.get(e);if(i&&Date.now()<i.Kl)return i.promise;let s=[];this.Sl&&s.push(`environment=${encodeURIComponent(this.Sl)}`),s.push(`exp=${encodeURIComponent(t)}`),s.push("_conv_low_cache=1"),this.Fl&&s.push(`debug_token=${encodeURIComponent(this.Fl)}`);let r=`?${s.join("&")}`,n=new Promise((t,e)=>{this.request("get",{Hl:this._l,Gl:`/config/${this.El}${r}`}).then(({data:e})=>t(e)).catch(e)}),o=Date.now();for(let[t,e]of de)o>=e.Kl&&de.delete(t);return de.set(e,{promise:n,Kl:o+6e4}),n.catch(()=>{de.get(e)?.promise===n&&de.delete(e)}),n}},ge=class{constructor(t,{oe:e,ae:i,h:s}={}){this.Il=1,this.bl=5e3,this._=s,this.ye=i,this.Il=Number(t?.events?.$l)||1,this.bl=Number(t?.events?.Dl)||5e3,this.oe=e,this.I=t?.k||(t=>t),this.Rh={}}set(t,e){try{this.oe?.set?.(t,e)}catch{}}get(t){try{return this.oe?.get?.(t)}catch{}return null}enqueue(t,e){let i={};i[t]=e,this.Rh=T(this.Rh,i),Object.keys(this.Rh).length>=this.Il?this.zh("size"):1===Object.keys(this.Rh).length&&this.Gh()}zh(t){this.Hh();for(let t in this.Rh)this.set(t,this.Rh[t]);this.ye?.S?.("datastore.queue.released",{reason:t||""})}Hh(){clearTimeout(this.Wh)}Gh(){this.Wh=setTimeout(()=>{this.zh("timeout")},this.bl)}set oe(t){t&&this.Zl(t)&&(this.we=t)}get oe(){return this.we}Zl(t){return"object"==typeof t&&"function"==typeof t.get&&"function"==typeof t.set}},fe=class{constructor(t,{Yl:e,sl:i,ae:s,jh:r,h:n},{Xl:o=!0}={}){this.ed=w,this.sd=1e4,this.rd=new Map,this.Sl=t?.Is,this.Ah=r,this.nd=e,this.rl=i,this._=n,this.ye=s,this.ge=t,this.I=t?.k||(t=>t),this.od=o,this.fe=N(t,"data"),this.Ml=this.fe?.xh,this.Cl=this.fe?.ji?.id,this.hd=t?.oe}set data(t){this.ad(t)&&(this.fe=t,this.Ml=t?.xh,this.Cl=t?.ji?.id)}get data(){return this.fe}set hd(t){this.ld=null,t&&(this.ld=new ge(this.ge,{oe:t,ae:this.ye,h:this._}))}get hd(){return this.ld}dd(t){this.ld=null,t&&(this.ld=new ge(this.ge,{oe:t,ae:this.ye,h:this._}))}ud(t,e,i="key",s){let{gs:r,gd:n,ys:o,fd:h=!0,Is:a=this.Sl,pd:c=!1}=s,l=this.vd(e,"ni",i);if(!l||this.md("cn").find(t=>String(l?.id)===String(t))||l?.Is&&l.Is!==a)return null;let d=[],{qi:u}=this.getData(t)||{},{[l.id.toString()]:g}=u||{},f=!1;g&&this._d(l.id,String(g))&&(f=!0);let p=!0===o;if(!p&&n)if(Array.isArray(l?.Ki)&&l.Ki.length){let e=[],s=this.wd(l.Ki,"Ki");if(s.length&&(e=this.yd(t,s,{gd:n,Id:i,fd:h,pd:c}),d=e.filter(t=>Object.values(k).includes(t)),d.length))return d[0];p=!!e.length}else if(l?.bd){if(p=this.rl.La(n,l.bd,"SiteArea"),Object.values(k).includes(p))return p}else p=!0;if(!p)return null;let v=[],m=[],_=[],w=[],y=[],I=!1,b=!1;if(r)if(Array.isArray(l?.xd)&&l.xd.length)if(v=this.wd(l.xd,"xd"),y=v.filter(t=>!(f&&"permanent"===t.type)),y.length){if(_=this.kd(y,r,"audience",i,t),d=_.filter(t=>Object.values(k).includes(t)),d.length)return d[0];if(_.length)for(let t of _);I="all"===l.Ei.Sd.xd?_.length===y.length:!!_.length}else I=!0;else I=!0;if(m=this.wd(l.xd,"segments"),m.length){if(w=this.$d(m,t),w.length)for(let t of w);b=!!w.length}else b=!0;return I&&b&&l?.Si&&l?.Si?.length?l:null}Dd(t,e,i="key",s){let{gs:r,gd:n,vs:o,_s:h,ws:a=!0,fd:c=!0,ys:l,Is:d=this.Sl,pd:u=!1}=s,g=this.ud(t,e,i,{gs:r,gd:n,ys:l,fd:c,Is:d,pd:u});return g?Object.values(k).includes(g)?g:this.Md(t,r,o,g,h,a,c):null}Cd(t){return t.filter(t=>!t?.status||"running"===t.status).filter(t=>t?.Bs>0||isNaN(t?.Bs)).reduce((t,e)=>(e?.id&&(t[e.id]=e?.Bs||100),t),{})}Ed(t){return t.reduce((t,e)=>{if(!e?.id)return t;let i=e.Bs;return t.push({id:e.id,pl:isNaN(i)?100:Number(i),active:(!e.status||"running"===e.status)&&(i>0||isNaN(i))}),t},[])}Md(t,e,i,s,r,n=!0,o=!0){if(!t||!s||!s?.id)return null;let h,a,c=null,l=null;this.Od(t),r&&(c=this._d(s.id,String(r)))&&(h=r);let{qi:d,segments:u}=this.getData(t)||{},{[s.id.toString()]:g}=d||{};if(!g||h&&String(h)!==String(g)||!(c=this._d(s.id,String(g)))){let r,l,d=Number(s.version)>11,g=this.ge?.qi?.jd?null:{experienceId:s.id.toString()};if(d?(r=this.Ed(s.Si),l=this.nd.ml(r,t,g)):(r=this.Cd(s.Si),l=this.nd.ul(r,t,g)),h=h||l?.qe,a=l?.Ti,!h)return"convert.com_variation_not_decided";if(o&&this.Pi(t,i?{qi:{[s.id.toString()]:h},...e?{segments:e}:{}}:{qi:{[s.id.toString()]:h}}),n){let i={Vi:"bucketing",data:{experienceId:s.id.toString(),qe:h.toString()}},r=this.rl.za(e)?e?.get?.()||{}:u;this.Ah.enqueue(t,i,r)}c=this._d(s.id,String(h))}else h=g;return c&&(l={experienceId:s?.id,Ss:s?.name,Ad:s?.key,Ti:a,...c}),l}_d(t,e){return this.Rd("ni",t,"Si",e,"id","id")}reset(){this.rd=new Map}Pi(t,e={}){let i=this.Od(t),s=this.getData(t)||{};if(!q(s,e)){let t=T(s,e);if(this.rd.set(i,t),this.rd.size>this.sd)for(let[t]of this.rd){this.rd.delete(t);break}if(this.hd){let{segments:r={},...n}=s,{segments:o={}}=this.Ld(r),{segments:h}=this.Ld(e?.segments||{});h?this.od?this.hd.enqueue(i,T(n,{segments:{...o,...h}})):this.hd.set(i,T(n,{segments:{...o,...h}})):this.od?this.hd.enqueue(i,t):this.hd.set(i,t)}}}getData(t){let e=this.Od(t),i=this.rd.get(e)||null;if(this.hd){let t=this.hd.get(e)||null;return i||t?T(i||{},t||{}):null}return i}Od(t){return`${this.Ml}-${this.Cl}-${t}`}yd(t,e,i){let s,{gd:r,Id:n="key",Nd:o,fd:h=!0,pd:a=!1}=i,{Ki:c=[]}=this.getData(t)||{},l=h?c:[...c],d=[];if(L(e))for(let i=0,h=e.length;i<h;i++){if(!e?.[i]?.rules)continue;s=this.rl.La(r,e[i].rules,`ConfigLocation #${e[i][n]}`);let h=e?.[i]?.[n]?.toString?.();if(!0===s)(!l.includes(h)||o)&&(a||this.ye.S("location.activated",{ze:t,location:{id:e?.[i]?.id,key:e?.[i]?.key,name:e?.[i]?.name}},null,!0)),l.includes(h)||l.push(h),d.push(e[i]);else if(!1!==s)d.push(s);else if(!1===s&&l.includes(h)){a||this.ye.S("location.deactivated",{ze:t,location:{id:e?.[i]?.id,key:e?.[i]?.key,name:e?.[i]?.name}},null,!0);let s=l.findIndex(t=>t===h);l.splice(s,1)}}return h&&this.Pi(t,{Ki:l}),d}Td(t,e,i){return this.Dd(t,e,"key",i)}Pd(t,e,i){return this.Dd(t,e,"id",i)}qd(t,e){let i=t?.Si?.find(t=>String(t?.id)===String(e));return i?{experienceId:t?.id,Ss:t?.name,Ad:t?.key,...i}:null}convert(t,e,i,s,r,n){let o="string"==typeof e?this.Vd(e,"Mr"):this.Ud(e,"Mr");if(!o?.id)return;if(i){if(!o?.rules)return;let t=this.rl.La(i,o.rules,`ConfigGoal #${e}`);if(Object.values(k).includes(t))return t;if(!t)return}let h=n?.forceMultipleTransactions,{qi:a,Mr:{[e.toString()]:c}={}}=this.getData(t)||{};return!c||h?(this.Pi(t,{Mr:{[e.toString()]:!0}}),c||function(){let e={Vn:o.id};a&&(e.oh=a),this.Ah.enqueue(t,{Vi:"conversion",data:e},r)}.call(this),s&&(!c||h)&&function(){let e={Vn:o.id,hh:s};a&&(e.oh=a),this.Ah.enqueue(t,{Vi:"conversion",data:e},r)}.call(this),!0):void 0}Bd(t){if(!L(t?.Na))return null;for(let e of t.Na)if(L(e?.Va))for(let t of e.Va)if(L(t?.Ba))for(let e of t.Ba)if("bucketed_into_experience_key"===e?.Ga)return e;return null}Fd(t,e){let i=this.Vd(t.value,"ni"),s=!1;if(i){let{qi:t}=this.getData(e)||{};s=!!(t||{})[String(i.id)]}return t.Qt?.qa?!s:s}kd(t,e,i,s="id",r){let n,o=[];if(L(t))for(let h=0,a=t.length;h<a;h++){if(!t?.[h]?.rules)continue;let a=this.Bd(t[h].rules);n=a?this.Fd(a,r):this.rl.La(e,t[h].rules,`${U(i)} #${t[h][s]}`),!0===n?o.push(t[h]):!1!==n&&o.push(n)}return o}$d(t,e){let{segments:{customSegments:i=[]}={}}=this.getData(e)||{},s=[];if(L(t))for(let e=0,r=t.length;e<r;e++)t?.[e]?.id&&i.includes(t[e].id)&&s.push(t[e]);return s}Ld(t){let e=Object.values(S).map(t=>t),i={},s={};for(let r in t)e.includes(r)?i[r]=t[r]:s[r]=t[r];return{properties:Object.keys(s).length?s:null,segments:Object.keys(i).length?i:null}}md(t){let e=[],i=y[t]||t;return-1!==this.ed.indexOf(i)&&(e=N(this.fe,i)||[]),e}zd(t,e="id"){return this.md(t).reduce((t,i)=>(t[i[e]]=i,t),{})}vd(t,e,i="key"){let s=this.md(y[e]||e);if(L(s))for(let e=0,r=s.length;e<r;e++)if(s[e]&&String(s[e]?.[i])===String(t))return s[e];return null}Vd(t,e){return this.vd(t,e,"key")}Gd(t,e){return this.Hd(t,e)}Ud(t,e){return this.vd(t,e,"id")}Wd(t,e){return this.wd(t,e)}Hd(t,e){let i=this.md(e),s=[];if(L(i))for(let e=0,r=i.length;e<r;e++)-1!==t.indexOf(i[e]?.key)&&s.push(i[e]);return s}wd(t,e){let i=[];if(L(t)){let s=this.md(e);if(L(s))for(let e=0,r=s.length;e<r;e++)-1!==t.indexOf(s[e]?.id)&&i.push(s[e])}return i}Rd(t,e,i,s,r,n){let o=this.vd(e,t,r);for(let t of o[i])if(t[n]===s)return t;return null}ad(t){return P(t)&&(!!t?.xh&&!!t?.ji?.id||!!t.error)}},pe=class{constructor(t,{le:e,h:i}){this.be=e,this._=i}Qd(){return this.be.md("ni")}Jd(t){return this.be.Vd(t,"ni")}Kd(t){return this.be.Ud(t,"ni")}Zd(t){return this.be.Hd(t,"ni")}Yd(t,e,i){return this.be.Td(t,e,i)}us(t,e,i){return this.be.Pd(t,e,i)}Xd(t,e){return this.Qd().map(i=>this.Yd(t,i?.key,e)).filter(t=>t&&!Object.values(k).includes(t)&&!Object.values(_).includes(t))}tu(t,e){return this.be.Rd("ni",t,"Si",e,"key","key")}eu(t,e){return this.be.Rd("ni",t,"Si",e,"id","id")}},ve={get(t=0){return this.element?(Array.isArray(this.element)&&(this.element=this.element[t]),this):this},find(t){let e=P(this)?document:this;if("object"==typeof t)this.element=t;else{t.startsWith(">")&&(t=`* ${t}`);try{this.element=Array.prototype.slice.apply(e.querySelectorAll(t))}catch({message:e}){typeof console<"u"&&console.warn&&console.warn("Convert:",`jQueryLight.find(): Invalid selector "${t}": ${e}`),this.element=[]}}return Array.isArray(this.element)&&(this.element=1===this.element.length?this.element[0]:this.element),this},filter(t){return this.element?"function"==typeof t?(this.element=Array.prototype.filter.call(this,t),this):this.find(t):this},after(t){return this.element?(Array.isArray(this.element)||this.element.insertAdjacentHTML("afterend",t),this):this},before(t){return Array.isArray(this.element)||this.element.insertAdjacentHTML("beforebegin",t),this},clone(){return this.element?(Array.isArray(this.element)||(this.element=this.element?.cloneNode?.(!0),this.element?.getAttribute?.("id")&&this.element.setAttribute("id",`${this.element.getAttribute("id")}-${performance.now()}`),this.element?.getAttribute?.("name")&&this.element.setAttribute("name",`${this.element.getAttribute("name")}-${performance.now()}`)),this):this},empty(){if(!this.element)return this;if(Array.isArray(this.element))return this;for(;this.element.firstChild;)this.element.removeChild(this.element.firstChild);return this},each(t,e){if(!this.element)return this;if(Array.isArray(t))t.forEach((t,i)=>e(i,t));else{if(Array.isArray(this.element))return this;Array.prototype.forEach.call(this.element,(e,i)=>t(i,e))}return this},next(){return this.element?(Array.isArray(this.element)||(this.element=this.element.nextElementSibling),this):this},prev(){return this.element?(Array.isArray(this.element)||(this.element=this.element.previousElementSibling),this):this},parent(){return this.element?(this.element=this.element.parentNode,this):this},append(t){return this.element?(Array.isArray(this.element)||("string"==typeof t?this.element.insertAdjacentHTML("beforeend",t):this.element.appendChild(t)),this):this},prepend(t){return this.element?(Array.isArray(this.element)||("string"==typeof t?this.element.insertAdjacentHTML("afterbegin",t):this.element.insertBefore(t,this.element.firstChild)),this):this},iu(t){if(!this.element)return this;if(Array.isArray(this.element))return this;let e=this.find("string"==typeof t?t:t?.element);return e?(Array.isArray(e)||("string"==typeof t?e.insertAdjacentHTML("afterbegin",t):e.insertBefore(this.element,e.firstChild)),this):this},remove(){return this.element?(Array.isArray(this.element)||this.element.parentNode?.removeChild?.(this),this):this},html(t){return this.element?Array.isArray(this.element)?this:t?(this.element.innerHTML=t,this):this.element.innerHTML:this},text(t){return this.element?Array.isArray(this.element)?this:t?(this.element.textContent=t,this):this.element.textContent:this},val(t){return this.element?Array.isArray(this.element)?this:t?(this.element.value=t,this):this.element.value:this},addClass(t){return this.element?(Array.isArray(this.element)||this.element.classList.add(t),this):this},removeClass(t){return this.element?(Array.isArray(this.element)||this.element.classList.remove(t),this):this},hasClass(t){return this.element?Array.isArray(this.element)?this:this.element.classList.contains(t):this},toggleClass(t){return this.element?(Array.isArray(this.element)||this.element.classList.toggle(t),this):this},replaceWith(t){return this.element?(Array.isArray(this.element)||(this.element.outerHTML=t),this):this},show(){return this.element?(Array.isArray(this.element)||(this.element.style.display="initial"),this):this},hide(){return this.element?(Array.isArray(this.element)||(this.element.style.display="none"),this):this},prop(t,e){return this.element?Array.isArray(this.element)?this:e?(this.element[t]=e,this):this.element[t]:this},attr(t,e){return this.element?Array.isArray(this.element)?this:e?(this.element.setAttribute(t,e),this):this.element.getAttribute(t):this},removeAttr(t){return this.element?(Array.isArray(this.element)||this.element.removeAttribute(t),this):this},css(t,e){if(!this.element)return this;if(Array.isArray(this.element))return this;if(e){if("cssText"===t){let t=Object.fromEntries(e.split(";").map(t=>t.split(":").map(t=>t.trim())).filter(t=>2===t.length)),i=this.element.getAttribute("style")||"";i.endsWith(";")&&(i=i.slice(0,-1));for(let e in t)new RegExp(`${e}:(\\s+|\\s)?${t[e]}`,"i").test(i)||this.element.setAttribute("style",`${i?`${i};`:""}${e}: ${t[e]}`)}else this.element.style[U(t)]=e;return this}return getComputedStyle(this.element)[t]},height(t){return this.element?Array.isArray(this.element)?this:t?("function"==typeof t?t():this.element.style.height="string"==typeof t?t:`${t}px`,this):parseFloat(getComputedStyle(this.element,null).height.replace(/(px|em|rem)/g,"")):this},width(t){return this.element?Array.isArray(this.element)?this:t?("function"==typeof t?t():this.element.style.width="string"==typeof t?t:`${t}px`,this):parseFloat(getComputedStyle(this.element,null).width.replace(/(px|em|rem)/g,"")):this},outerHeight(t){if(!this.element)return this;if(Array.isArray(this.element))return this;if(t){let t=this.element.offsetHeight,e=getComputedStyle(this.element);return t+=parseInt(e.marginTop)+parseInt(e.marginBottom),t}return this.element.offsetHeight},outerWidth(t){if(!this.element)return this;if(Array.isArray(this.element))return this;if(t){let t=this.element.offsetWidth,e=getComputedStyle(this.element);return t+=parseInt(e.marginLeft)+parseInt(e.marginRight),t}return this.element.offsetWidth},ready(t){return"loading"!==document.readyState?t():document.addEventListener("DOMContentLoaded",t),this}};function me(t){return"function"==typeof t?(ve.ready(t),this):ve.find(t)}Object.assign(me,ve);var _e,we=((_e=we||{}).su="in_view",_e.CHANGE="change",_e),ye=.15,Ie={attributes:!0,childList:!0,subtree:!0,characterData:!0},be=class{constructor({config:t,data:e,state:i,oe:s,request:r,visitor:n,Er:o,ru:h,remote:a,he:c,ae:l,h:d}){this.nu=new Map,this.ou=new Map,this.hu=[],this.ge=t,this.fe=e,this.we=s,this.pe=i,this.ve=r,this.$e=n,this.au=o,this.cu=h,this.me=a,this._e=c,this.ye=l,this._=d,this.reset(),this.lu=!0,this.du=null,this.uu=0,this.gu=!1,this.fu=!1,this.pu=Date.now(),this.vu=0,this.mu={_u:[],wu:[]},this.yu=[],this.Iu=!1,this.bu=1,this.xu={},this.ku={},this.Su={};let{_conv_domtimeout:u=2500}=this.ve.url.query;this.$u=Number(u),this.Du=[],this.mh=new AbortController,this.Mu=this.fe?.Cu||50,this.fe?.Eu&&!this.pe.isDisabled&&(this.Ou=!1,this.ju=new MutationObserver(t=>this.Au(t))),window.convert?.$||(window.convert.$=window?.jQuery||me),window.convert._$=this.query.bind(this),this._e.Ru=()=>this.Ru({force:!0}),this._e.redirect=(t,e)=>this.redirect({url:t,ka:e}),this._e.refresh=t=>this.refresh({Vs:t}),window.convert[X("redirect",!0)]=this._e.redirect,window.convert[X("refresh",!0)]=this._e.refresh}query(t){!window.convert.$?.fn&&!this.Iu&&(this.Iu=!0,this.me.log({sel:t},{from:"legacyChangesWithoutjQuery"}));let e,i=window.convert.$;if(!t)return i;if(t.startsWith("none_"))e=i;else try{e=i(t)}catch({}){}return e}Lu(t,e,{label:i="Invalid selector"}){try{return t()}catch({}){return e}}Nu(t){let[,e]=/convert\.T\.applyChange\(\s*['"]([^'"]+)['"]/.exec(t)||[],[,i]=/"originalSelector"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(t)||[];return i!==e&&i?i:e}Tu(t){return JSON.parse(`"${t}"`)}reset({Pu:t}={}){if(this.qu)for(let{node:t}of this.qu)t?.remove?.();if(this.hu=[],this.qu=[],this.Vu={},this.Uu={},this.Bu={},this.mu={_u:[],wu:[]},this.yu=[],this.Fu=new Vt,this.zu=new Vt,this.Gu=new Vt,this.Hu=new Vt,!t)try{if(P(this.pe.Wu)){this.stop();let t=Array.from(document?.querySelectorAll?.(`head style[${$}]`)||[]);for(let e of t){let t=e.getAttribute($);if(this.Qu({Ju:t}))try{e?.remove?.()}catch{}}this.Ku()&&this.start()}}catch{}}Zu(){this.du=!0;let t=document.querySelector(`style#${D}`);if(this.Yu=setTimeout(()=>this.Ru({force:!0}),this.$u),!window?._conv_prevent_bodyhide&&!t){let e=document.querySelectorAll("script")?.[0];if(e){e.insertAdjacentHTML("afterend",`<style id="${D}" type="text/css" media="all" ${$} ${this.pe?.kh?`nonce="${this.pe.kh}"`:""}>body{position:relative;overflow:hidden}body::after{position:absolute;top:0;bottom:0;left:0;right:0;content:"";background:#fff;z-index:2147483647}</style>`);let i=new AbortController;this.Du.push(i),mt(()=>{if(t){let e=getComputedStyle(document.body).getPropertyValue("background-color");t.textContent+=`body::after{background:${e}}`}},i.signal)}}}Ru({force:t,delay:e}={}){if((t||!P(this.pe.xi))&&(this.Yu&&(clearTimeout(this.Yu),this.Yu=null),t||this.lu)&&(!this.Ku()||t)){(this.Fu.size||this.zu.size||this.Gu.size||this.Hu.size)&&(i.call(this),this.Xu());let t=[];for(let e in this.Vu)for(let i in this.Vu[e])for(let s of this.Vu[e][i]){let{selector:e,tg:i}=s;i||t.push(e)}if(t.length)for(let e of t);i.call(this),this.pe.eg(),this.ye.S("render.complete");try{if(!this.ig){this.ig=!0;let t=Array.from(this.ou.values()).filter(({end:t})=>t>0).reduce((t,{start:e,end:i})=>t+i-e,0);if(t&&this.fe?.bc){let e={data:{type:13,element:{id:document?.body?.id,cls:document?.body?.classList?.value,tgn:document?.body?.tagName,rnd:t}}};ee(e),this.ye.S("signal.detected",e)}}}catch({}){}}function i(){if(document.querySelector(`style#${D}`)&&!this.sg){e?(this.sg=!0,setTimeout(()=>{document.querySelector(`style#${D}`)?.remove?.()},e)):document.querySelector(`style#${D}`)?.remove?.();try{if(this.du){let t=Date.now()-this.pu;if(t&&this.fe?.bc){let e={data:{type:14,element:{id:document?.body?.id,cls:document?.body?.classList?.value,tgn:document?.body?.tagName,shw:t}}};ee(e),this.ye.S("signal.detected",e)}}}catch({}){}this.du=!1}}}Ku(){return!this.du}rg(){let t=0,e=()=>{if("complete"===document.readyState||t>=3e3||this.gu)return this.gu=!0,clearTimeout(this.ng),void(this.ng=null);this.process(),t+=50,this.ng=setTimeout(e,50)};e()}restart(){this.stop(),this.start()}start(){if(!this.fu){if(this.fu=!0,this.fe?.Eu&&(void 0===this.ng&&!this.gu&&this.rg(),!this.Ku()&&!this.Ou)){this.ju.observe(document,Ie),this.Ou=!0;let t=new AbortController;this.Du.push(t),mt(()=>this.process(),t.signal)}this.process()}}stop(){if(this.fu){this.fu=!1,this.uu=0,this.pu=Date.now(),this.fe?.og&&this.hg&&(clearTimeout(this.hg),this.hg=null);for(let t in this.Uu)for(let e in this.Uu[t])for(let i of this.Uu[t][e]){let{event:e,qo:s}=i;this.ag({selector:t,event:e,qo:s})}}}destroy(){try{this.stop(),this.fe?.Eu&&this.ju.disconnect(),this.reset();for(let t of this.Du)t.abort();this.mh.abort()}catch({}){}}cg({selector:t,event:e,qo:i}){"submit"===e?document.removeEventListener(e,e=>this.lg({selector:t,event:e,qo:i}),!0):document.removeEventListener(e,e=>this.lg({selector:t,event:e,qo:i}))}dg({selector:t,event:e,qo:i,ug:s}){let r=`${t}-${e}`;this.nu.has(r)||this.nu.set(r,new Set),!this.nu.get(r).has(i)&&(this.nu.get(r).add(i),document.addEventListener(e,e=>this.lg({selector:t,event:e,qo:i,ug:s}),!!this.gg))}lg({selector:t,event:e,qo:i,ug:s="Delegated event listener"}){let r=e.target;r.nodeType===Node.TEXT_NODE&&(r=r.parentElement);let n=[];if("function"==typeof e.composedPath)n=e.composedPath();else{let t=r;for(;t;)n.push(t),t=t.parentElement}let o=!1,h=(t,e)=>{try{return t()}catch({}){return o||(o=!0),e}};for(let e of n)if(e instanceof HTMLElement){if(h(()=>!(!e.matches||!e.matches(t)),!1))return void i();if(e.shadowRoot&&h(()=>Array.from(e.shadowRoot.querySelectorAll(t)),[]).length>0)return void i()}}ag({selector:t,event:e,qo:i}){Object.values(we).includes(e)?this.fg({selector:t,event:e,qo:i}):this.cg({selector:t,event:e,qo:i})}pg({selector:t,event:e,qo:i,ug:s}){Object.values(we).includes(e)?this.vg({selector:t,event:e,qo:i,ug:s}):this.dg({selector:t,event:e,qo:i,ug:s})}mg(){this._g&&(document.removeEventListener("scroll",this._g),document.addEventListener("scroll",this._g,{passive:!0,signal:this.mh.signal}))}wg(t){if(!t)return!1;let e=t.getBoundingClientRect();if(0===e.width||0===e.height)return!1;let i=window.innerHeight||document.documentElement.clientHeight,s=window.innerWidth||document.documentElement.clientWidth;if(e.top>=i||e.left>=s)return!1;if(e.bottom<=0)return!0;let r=Math.min(e.bottom,i)-Math.max(e.top,0),n=Math.min(e.right,s)-Math.max(e.left,0),o=Math.max(0,r)*Math.max(0,n),h=e.width*e.height;return h>0&&o/h>=ye}vg({selector:t,event:e,qo:i,ug:s="Custom event listener"}){let r=this.Lu(()=>document.querySelector(t),null,{tag:`${this.name}.addCustomEventListeners()`,selector:t,label:`${s}: Invalid selector`});if(r)switch(e){case"in_view":if(this.xu[t]instanceof IntersectionObserver&&this.Su[t]===r){this.ku[t]=this.ku[t]||[],this.ku[t].includes(i)||this.ku[t].push(i);break}this.xu[t]?.disconnect?.(),this.ku[t]=[i],this.xu[t]=new IntersectionObserver(e=>{e.forEach(e=>{"loading"===document.readyState||this.du||e.intersectionRatio<ye||this.ku[t]?.forEach(t=>t())})},{threshold:ye}),this.wg(r)&&i(),this.xu[t].observe(r),this.Su[t]=r;break;case"change":if(this.xu[t]instanceof MutationObserver&&this.Su[t]===r)break;this.xu[t]?.disconnect?.(),this.xu[t]=new MutationObserver(()=>{"complete"!==document.readyState||this.du||i()}),this.xu[t].observe(r,Ie),this.Su[t]=r}}fg({selector:t,event:e}){switch(e){case"in_view":case"change":this.xu[t]?.disconnect?.(),delete this.xu[t],delete this.Su[t],delete this.ku[t]}}yg({Ju:t,selector:e,element:i}){let s=`${t}-${e}`;if(this.ou.has(s)||this.ou.set(s,{start:performance.now(),end:0}),this.ou.get(s).end)return;let r=i;if(void 0===i&&(r=this.Lu(()=>document.querySelector(e),null,{tag:`${this.name}.measureTime()`,selector:e})),!r)return;this.ou.get(s).end=performance.now();let{start:n,end:o}=this.ou.get(s),h=o-n;if(h)try{if(this.fe?.bc){let e={data:{type:12,element:{id:r.id,cls:r.classList.value,tgn:r.tagName,Ju:t,rnd:h}}};ee(e),this.ye.S("signal.detected",e)}}catch({}){}}Ig(){let{_u:t,wu:e}=this.mu,i=!1;for(let t of this.yu){if(!i&&(t?.querySelector?.("body")||document.body===t)){i=!0,this.mg();for(let t in this.Uu)for(let e in this.Uu[t])for(let i of this.Uu[t][e]){let{event:e,qo:s}=i;this.pg({selector:t,event:e,qo:s,ug:"DOM Goals Tracking"})}for(let t in this.Bu)for(let e in this.Bu[t])for(let i of this.Bu[t][e]){let{event:e,qo:s}=i;"change"===e&&("complete"===document.readyState||!this.du)&&s(),this.pg({selector:t,event:e,qo:s,ug:"DOM Location Trigger"})}}for(let e in this.Vu)for(let i in this.Vu[e])for(let s of this.Vu[e][i]){let{selector:e}=s,i=this.Lu(()=>document.querySelector(e),null,{tag:`${this.name}.processChanges()`,selector:e}),r=this.Lu(()=>t?.querySelector?.(e),null,{tag:`${this.name}.processChanges()`,selector:e}),n=this.Lu(()=>t?.parentNode?.querySelector?.(e),null,{tag:`${this.name}.processChanges()`,selector:e}),o=!!(r||i===t||n||t?.nodeType===Node.TEXT_NODE&&i===t?.parentNode);"loading"!==document.readyState&&i&&o&&(!i?.hasAttribute($)||i===t||r)&&i&&s.update?.()}}for(let{Ju:e,experienceId:i,qe:s,code:r}of t)this.Ms({Ju:e,experienceId:i,qe:s,code:r});for(let t of e)document.head.insertAdjacentHTML("beforeend",t);this.mu={_u:[],wu:[]},this.yu=[]}Qu({Ju:t}){for(let e in this.pe.Wu){let{Si:i}=this.ge.ni[e];for(let e in i)for(let{id:s}of i[e].$i)if(String(s)===String(t))return!0}return!1}Au(t){if(this.fe?.bg&&this.xg(),this.fu&&!this.pe.isDisabled){let e=Date.now();if(this.fe?.bg){for(let e of t)"childList"===e.type&&(e.removedNodes.length&&e.removedNodes.forEach(t=>{let e="STYLE"===t.nodeName?t:null;if(e?.id===D&&!this.du)return;if(e?.hasAttribute?.($)){let t=e.getAttribute($);if(this.Qu({Ju:t}))return void this.mu.wu.push(e.outerHTML)}let i=this.qu.filter(({html:e})=>String(t?.outerHTML||"").includes(e));if(i.length)this.mu._u.push(...i);else{if(t?.hasAttribute?.($))return;this.yu.push(t)}}),e.addedNodes.length&&e.addedNodes.forEach(t=>{t?.hasAttribute?.($)||this.yu.push(t)})),"attributes"===e.type&&!e.target?.hasAttribute?.($)&&this.yu.push(e.target);this.yu.length||(this.gu=!0)}e-this.vu>=this.Mu&&(this.kg?at(()=>this.Ig(),this.kg):this.Ig(),this.process(),this.vu=e)}}xg(){location.href.toLowerCase()!==String(this.pe.Sg).toLowerCase()&&!this.pe?.$g&&!this.pe?.Dg&&this.ye.S("url.changed",{to:location.href,from:this.pe.Sg})}process(){this.pe?.jo?.ni&&0===this.Fu.size&&0===this.zu.size&&this.Ru(),(0!==this.Fu.size||0!==this.zu.size||0!==this.Gu.size||0!==this.Hu.size)&&(this.fe?.og&&(this.hg&&(clearTimeout(this.hg),this.hg=null),this.uu++),this.Xu(),this.zu.size>0||this.Fu.size>0||this.Gu.size>0||this.Hu.size>0?this.fe?.Eu?"loading"!==document.readyState&&this.du&&this.Ru({delay:500}):this.fe?.og?"loading"!==document.readyState?(this.uu++,this.Xu()):(Date.now()-this.pu>this.$u&&this.Ru(),this.hg=setTimeout(()=>this.process(),50)):this.Ru():this.Ru())}Xu(){let t=this.zu.clone,e=this.Fu.clone,i=[];for(let{experienceId:e,qe:s,code:r,url:n}of t)i.push(...this.Mg({experienceId:e,qe:s,code:r,url:n,version:"legacy"}));for(let{Ju:t,experienceId:s,qe:r,code:n,selector:o,Cg:h,url:a}of e)i.push(...this.Mg({Ju:t,experienceId:s,qe:r,selector:o,Cg:h,code:n,url:a}));let s=[];for(let{experienceId:e,qe:r,code:n,url:o}of t)this.Eg({Og:i,experienceId:e,code:n,url:o})&&s.push({experienceId:e,qe:r,code:n,url:o});if(s.length)for(let{experienceId:t,qe:e,code:i,url:r}of s)this.Ms({experienceId:t,qe:e,code:i,url:r})&&this.zu.remove({experienceId:t,qe:e,code:i,url:r});let r=[];for(let{Ju:t,experienceId:s,qe:n,code:o,selector:h,Cg:a,url:c}of e)this.Eg({Og:i,experienceId:s,code:o,selector:h,Cg:a,url:c})&&r.push({Ju:t,experienceId:s,qe:n,code:o,selector:h,Cg:a,url:c});if(r.length)for(let t of r){let{Ju:e,experienceId:i,qe:s,code:r,Cg:n,url:o}=t;this.Ms({Ju:e,experienceId:i,qe:s,code:r,url:o})&&(this.yg({Ju:e,selector:n}),this.Fu.remove(t))}let n=[];for(let t of this.Gu.clone){let{selector:e,event:i,Vn:s,qo:r}=t;try{n.push({selector:e,event:i,Vn:s});let o=this.jg({selector:e,event:i,Vn:s,qo:r});this.pg({selector:e,event:i,qo:o,ug:"DOM Goals Tracking"}),this.Gu.remove(t)}catch{this.Gu.remove(t)}}if(n.length)for(let{}of n);let o=[];for(let t of this.Hu.clone){let{selector:e,event:i,locationId:s,qo:r}=t;if(this.Lu(()=>document.querySelector(e),null,{tag:`${this.name}.processQueue()`,selector:e,label:"DOM Location Trigger: Invalid selector"})){o.push({selector:e,event:i,locationId:s});let n=this.Ag({selector:e,event:i,locationId:s,qo:r});this.pg({selector:e,event:i,qo:n,ug:"DOM Location Trigger"}),this.Hu.remove(t)}}if(o.length)for(let{}of o);}Eg({Og:t,experienceId:e,code:i,selector:s,Cg:r,url:n}){if(t.some(({experienceId:t,code:s,url:r})=>e===t&&i.toString()===s.toString()&&n===r))return!0;if((r||s)&&this.Rg(i)){let t=this.Nu(String(i));if(t&&this.Lu(()=>document.querySelector(this.Tu(t)),null,{tag:`${this.name}.isElementReady()`,selector:t}))return!0}return!1}Lg({Ju:t,experienceId:e,qe:i,code:s,selector:r,url:n,version:o,Ng:h=!1}){let a={ue:this,Ju:t,experienceId:e,qe:i,selector:r,code:s,url:n,version:o,tg:!1};return h||(a.update=function(){this.ue.Ms({Ju:this.Ju,experienceId:this.experienceId,qe:this.qe,code:this.code,url:this.url})}),a}Tg({selector:t,experienceId:e,Ju:i,qe:s,code:r,url:n,version:o,Ng:h=!1}){this.Vu[t]||(this.Vu[t]={}),this.Vu[t][e]||(this.Vu[t][e]=[]);let a=this.Vu[t][e].find(({selector:e,code:i,url:s})=>t===e&&r.toString()===i.toString()&&n===s);return a||(a=this.Lg({Ju:i,experienceId:e,qe:s,selector:t,code:r,url:n,version:o,Ng:h}),this.Vu[t][e].push(a)),a}Pg({selector:t,Cg:e,experienceId:i,code:s,url:r}){!t||t===e||!this.Vu[t]?.[i]||(this.Vu[t][i]=this.Vu[t][i].filter(t=>!(!t.update&&s.toString()===t.code.toString()&&r===t.url)),this.Vu[t][i].length||delete this.Vu[t][i])}Mg({Ju:t,experienceId:e,qe:i,code:s,selector:r,Cg:n,url:o,version:h="latest"}){if(!s)return[];if(!this.ge.ni[e])for(let t in this.Vu)this.Vu[t][e]&&delete this.Vu[t][e];if(this.Rg(s)&&(n||r)){if(n){let a=this.Lu(()=>document.querySelector(n),null,{tag:`${this.name}.recordChanges()`,selector:n});this.yg({Ju:t,selector:n,element:a});let c=this.Tg({selector:n,experienceId:e,Ju:t,qe:i,code:s,url:o,version:h});if(a)return c.tg=!0,this.Pg({selector:r,Cg:n,experienceId:e,code:s,url:o}),[{element:a,experienceId:e,code:s,url:o}]}return r&&this.Tg({selector:r,experienceId:e,Ju:t,qe:i,code:s,url:o,version:h,Ng:!0}),[]}if(r){let n=this.Lu(()=>document.querySelector(r),null,{tag:`${this.name}.recordChanges()`,selector:r});this.yg({Ju:t,selector:r,element:n});let a=this.Tg({selector:r,experienceId:e,Ju:t,qe:i,code:s,url:o,version:h});if(n)return a.tg=!0,[{element:n,experienceId:e,code:s,url:o}]}else{let t=this.qg(s.toString());if(t.length){let r=[];for(let n of t){let t=this.Tg({selector:n,experienceId:e,qe:i,code:s,url:o,version:h}),a=this.Lu(()=>document.querySelector(n),null,{tag:`${this.name}.recordChanges()`,selector:n});a&&(t.tg=!0,r.push({element:a,experienceId:e,code:s,url:o}))}return r}}return[]}jg({selector:t,event:e,Vn:i,qo:s}){this.Uu[t]||(this.Uu[t]={}),this.Uu[t][i]||(this.Uu[t][i]=[]);let r=this.Uu[t][i].find(({event:t,qo:i})=>e===t&&s.toString()===i.toString());return r||(r={event:e,qo:()=>{s(i)}},this.Uu[t][i].push(r)),r.qo}Ag({selector:t,event:e,locationId:i,qo:s}){this.Bu[t]||(this.Bu[t]={}),this.Bu[t][i]||(this.Bu[t][i]=[]);let r=this.Bu[t][i].find(({event:t,qo:i})=>e===t&&s.toString()===i.toString());return r||(r={event:e,qo:()=>{s(i)}},this.Bu[t][i].push(r)),r.qo}hs({experienceId:t}){let e=[];for(let i in this.ge.ni[t].Si){let s=tt(this.ge.ni[t].Si[i].$i,!0),r=!1;for(let{data:t}of s)if(t){for(let e of["js","custom_js"]){let i=t[e];if(!i)continue;let s=wt(String(i));(s.includes("convert.redirect")||s.includes("convert.refresh"))&&(r=!0)}if(r)break}r&&e.push(i)}return e.length?e:null}Ps({experienceId:t,qe:e,Rs:i=1,qs:s,Vs:r}){if(this.Vg={experienceId:t,qe:e},this.bu=i,s){if(String(e)===String(this.$e.ni[t]?.v))return;return void this.Ug({Vs:r})}let n=tt(this.ge.ni[t].Si[e].$i,!0);for(let{id:i,data:s,type:r}of n)if(s){if(Object.keys(s).includes("css")&&this.Os({experienceId:t,qe:e,Ju:i,As:s.css,url:this.ge.ni[t].Bg[s.page_id]?.url}),"defaultRedirect"===r)this.Ug({Fg:s.original_pattern,N:s.variation_pattern,ka:s.case_sensitive});else if((Object.keys(s).includes("custom_js")||"customCode"===r)&&(this.Ms({Ju:i,experienceId:t,qe:e,code:s.custom_js||s.js,url:this.ge.ni[t].Bg[s.page_id]?.url}),this.$e.Cs&&!this.$e.bi))return void(this.pe.xi[t]=!0);if(Object.keys(s).includes("js")&&"customCode"!==r){let n=s.selector,o=s.js,h=this.ge.ni[t].Bg[s.page_id]?.url;if(!o)continue;let a=this.Rg(o),c=a?this.Nu(String(o)):n,l=c;c&&a&&(l=this.Lu(()=>this.Tu(c),null,{tag:`${this.name}.runChanges()`,selector:c})),l&&this.Lu(()=>document.querySelector(l),null,{tag:`${this.name}.runChanges()`,selector:l})&&"richStructure"===r?(this.Mg({Ju:i,experienceId:t,qe:e,selector:n,Cg:l,code:o,url:h}),this.Ms({Ju:i,experienceId:t,qe:e,code:o,url:h}),this.yg({Ju:i,selector:l})):this.zg({Ju:i,experienceId:t,qe:e,type:r,code:o,selector:n,Cg:l,url:h})}}}zg({Ju:t,experienceId:e,qe:i,type:s,code:r,selector:n,Cg:o,url:h}){if(r&&r?.toString?.()){if("richStructure"===s)this.Fu.enqueue({Ju:t,experienceId:e,qe:i,code:r,selector:n,Cg:o,url:h});else if(this.Ku()||!this.fe?.og&&!this.fe?.Eu){let t=new AbortController;this.Du.push(t),mt(()=>this.Ms({experienceId:e,qe:i,code:r,url:h}),t.signal)}else this.zu.enqueue({experienceId:e,qe:i,code:r,url:h});this.du||this.Xu()}}Ug({Fg:t,N:e,Vs:i,ka:s}){try{if(t||e){this.ve.process({ka:s});let i=new xt(this.ve.url.href,s).create(It,{se:!0}),r=new RegExp(t,"i");i=r.test(i)?i.replace(r,e):e;let n=i.indexOf("#"),o=n>=0?i.slice(0,n):i,h=n>=0?i.slice(n):"",a=o.indexOf("?");if(a<0)i=o+h;else{let t=o.slice(0,a),e=o.slice(a+1),s=e.indexOf("?"),r=(s>=0?e.slice(0,s):e).split("&").filter(Boolean).join("&");i=t+(r?`?${r}`:"")+h}i.match(new RegExp("http|https"))||(i=`${this.ve.url.object.protocol}${i}`),this.redirect({url:i,ka:s})}else this.refresh({Vs:i})}catch({stack:t,message:e}){typeof console<"u"&&console.error&&console.error("Convert:",t||e)}}redirect({url:t,ka:e}){if(this.pe.isDisabled)return;let{experienceId:i,qe:s}=this.Vg||{};if(this.pe.Ae[i])return;let r=this.we.get("conv_traffic_allocation")||{},n=Number(r[this.$e.id]?.[i]);this.ve.process({ka:e});let o=new xt(this.ve.url.href,e).create(It,{se:!0}),h=this.cu.Gg({url:new xt(t,e).create(It,{se:!0}),Hg:!0,Wg:this.$e.On(this.Vg)});if(o!==h){if(this.pe.ai=!0,this.pe.$g=!0,!(this.pe?.Dg||window?.convertcom_insideApp||window?.Reed_designer)){this.$e.An({...this.Vg,Rn:h}),setTimeout(()=>{this.me.log({msg:`failed to redirect to: ${t}`,eData:{k2:[i],k3:[s],...isNaN(n)?{}:{n1:n}}},{request:this.ve,from:"redirectFailed"})},5e3);try{window.stop()}catch{}document.head.insertAdjacentHTML("afterbegin",`<meta http-equiv="refresh" content="0;URL='${h}'">`),location.replace(h)}}else this.pe.ai&&(this.pe.ai=!1);o===h&&this.me.log({msg:"failed to redirect destination URL same as current URL",eData:{k2:[i],k3:[s],...isNaN(n)?{}:{n1:n}}},{request:this.ve,from:"redirectFailed"})}refresh({Vs:t}={}){if(this.pe.isDisabled||this.pe?.ui)return;let{experienceId:e,qe:i}=this.Vg||{};if(this.pe.Ae[e])return;let s=this.we.get("conv_traffic_allocation")||{},r=Number(s[this.$e.id]?.[e]);if(!(this.pe?.Dg||window?.convertcom_insideApp||window?.Reed_designer)){let s=new xt(this.ve.url.href).create(It);if(t)return void this.$e.En(this.Vg);this.$e.An({...this.Vg,Rn:s}),this.pe.ai=!0,setTimeout(()=>{this.me.log({msg:"failed to refresh page",eData:{k2:[e],k3:[i],...isNaN(r)?{}:{n1:r}}},{request:this.ve,from:"refreshFailed"})},5e3);try{window.stop()}catch{}location.reload()}}Qg(t){try{let e=new xt(this.ve.url.href).create(It),i=new xt(e),s=i.ie(),r=new xt(t).create(It),n=new xt(r);if(i.href===n.href)return!0;let o=n.ie();if(o.startsWith("http://www.")||o.startsWith("https://www.")?(o.startsWith("http://www.")&&(o=o.replace("http://www.","http://(www.)?")),o.startsWith("https://www.")&&(o=o.replace("https://www.","https://(www.)?"))):o.startsWith("http://")?o=o.replace("http://","http://(www.)?"):o.startsWith("https://")&&(o=o.replace("https://","https://(www.)?")),o.endsWith("/")||(o+="/"),s.match(o+"?$"))return!0}catch{return!1}return!1}Ms({code:t,url:e,Ju:i,experienceId:s,qe:r,qo:n,Jg:o}){try{if(!t||!t?.toString?.())return;if(e&&!this.Qg(e)||this.bu>10&&String(t).includes("convert._$"))return!0;this.Rg(t);let h=!1;this.qu.some(t=>String(t.Ju)===String(i))&&(h=!!document.querySelectorAll(`[${$}="${i}"]`).length);let a,c=t=>`function(){Object.assign(convert.T,{skipInsertedElements:${h},variables:${JSON.stringify(convertPlaceholders)}});return ${t}}`;if("function"==typeof t)a=t({[X("skipInsertedElements",!0)]:h,[X("Tm",!0)]:convertPlaceholders,[X("experienceId",!0)]:s,[X("variationId",!0)]:r});else if(t){let e=t.trim().replace(/;+\s*$/,""),i=/^(?:async\s+)?function\b/.test(e)||/^(?:async\s*)?\(\s*[^)]*\)\s*=>/.test(e)||/^(?:async\s*)?[A-Za-z_$][\w$]*\s*=>/.test(e),s=null;if(i)try{let t=Function(`return (${e})`)();"function"==typeof t&&(s=t)}catch{}if(s)a=s;else{let e=this.Rg(t)?c(t):`function(activate, options){\n              ${t}\n            }`;a=Function(`return ${e}`)()}}if("function"==typeof a&&(a=a(n||tt({experienceId:s,qe:r},!0),tt(o,!0))),void 0===a)return!0;if(a){let{insertedElements:e=[]}=a;for(let s of e)s&&(i&&s.setAttribute($,i),this.qu.push({code:t,Ju:String(i),html:s?.outerHTML||"",node:s}))}return a}catch({stack:n,message:o}){if(this.fe?.bc){let h={data:{type:0,experienceId:s,qe:r,Ju:i,code:String(t),url:e,stack:n,message:o}};ee(h),this.ye.S("signal.detected",h)}typeof console<"u"&&console.error&&console.error("Convert:",n||o)}return!1}Os({As:t,url:e,experienceId:i,qe:s,Ju:r}){try{if(!t||!t?.toString?.()||e&&!this.Qg(e))return;if("function"==typeof t)return t();{let e=i?` class="${M} ${M}-${i}"`:"",s=this.pe?.kh?` nonce="${this.pe.kh}"`:"";t=this.Kg(t);let n="";n=t.includes('<style type="text/css" media="screen"')?t.replace('<style type="text/css" media="screen"',`<style type="text/css" media="screen"${e}${s}`):`<style type="text/css" media="screen" ${$}="${r}" ${e}${s}>${t}</style>`,document.head.insertAdjacentHTML("beforeend",n)}}catch({stack:r,message:n}){if(this.fe?.bc){let o={data:{type:0,experienceId:i,qe:s,sty:String(t),url:e,stack:r,message:n}};ee(o),this.ye.S("signal.detected",o)}typeof console<"u"&&console.error&&console.error("Convert:",r||n)}}Kg(t){return convertPlaceholders&&"object"==typeof convertPlaceholders?t.replaceAll(/{{(\w+)}}/g,(t,e)=>e in convertPlaceholders?convertPlaceholders[e]:t):t}Po({selector:t,event:e,Vn:i,qo:s}){this.Gu.enqueue({selector:t,event:e,Vn:i,qo:s}),setTimeout(()=>{this.Xu()},0)}Uo({Mr:t,qo:e}){let i=[];(()=>{this.mh.abort(),this.mh=new AbortController})(),this._g=ht(()=>{let s=Math.ceil(100*Math.abs(window.scrollY/(document.body.scrollHeight-window.innerHeight)));try{let r=nt(t);for(let t of r){let{Zg:e}=this.ge.Mr[t]?.Ei||{};(s>=e||document.body.scrollHeight<=window.innerHeight&&e<=100)&&!i.includes(t)&&i.push(t)}e({Vn:i})}catch({}){}},200),this.mg()}Yg({selector:t,event:e,locationId:i,qo:s}){this.Hu.enqueue({selector:t,event:this.Xg(e),locationId:i,qo:s}),this.Xu()}Xg(t){switch(t){case"hover":return"mouseover";case"change":return"change";case"in_view":return"in_view";default:return t}}Vo({action:t,href:e}){return t?`form[action="${t.replace(/"/g,'\\"')}"]`:e?`a[href*="${e.replace(/"/g,'\\"')}"]`:void 0}qg(t){let e,i=/_\$\(['|"](.*?)['|"]\)/gm,s=[];for(;null!==(e=i.exec(t));){e.index===i.lastIndex&&i.lastIndex++;let[,t]=e;s.push(t)}return nt(s)}Rg(t){return String(t).includes("convert.T.applyChange")}Oi(){return this.hu}tf(t){this.hu=t}},xe=class t{constructor(t){this.ef=!1,this.if=new WeakMap,this.sf=new WeakSet,this.rf=new WeakMap,this.nf=t=>{if("auxclick"===t.type&&1!==t.button)return;let e=t.composedPath().find(t=>"a"===t.localName&&t.hasAttribute("href"));if(!e)return;if(!this.hf)return void this.restore(e,"href");let i=this.af(e,"href");!i||!this.cf(i)||this.lf(e,"href",i)},this.Du=new AbortController,this.df(t)}df({config:t,state:e,uf:i,cookies:s,request:r,ae:n,h:o,remote:h,he:a}){this.ge=t,this.pe=e,this.Tl=i,this.ve=r,this.ye=n,this._=o,this.me=h,this._e=a,this.gf=this.ve.url.object.host.replace(/^www\./,""),this.kr=s,window.convert[X("cookieUrl",!0)]=t=>this.Gg({url:t})}get hf(){return!(!this.ge.ji?.Ei?.ff||this.pe.isDisabled)}static byteLength(t){return(new TextEncoder).encode(t).length}pf(t){let e=window.location.origin;return t.startsWith(e)?t.replace(e,""):t}vf(t,e={}){return t.map(t=>[t,e[t]||this.kr.get(t)]).filter(([,t])=>Dt.cr(t))}cf(t){if("string"==typeof t){if(this.ge.ji.Fr.reduce((t,{Yt:e})=>t+e.length,0)>1){if(t.startsWith("#"))return!1;let{object:e}=new xt(t),i=e.host.replace(/^www\./,""),s=this.ge.ji.Fr.find(({Yt:t})=>t.includes(this.gf)),r=this.ge.ji.Fr.find(({Yt:t})=>t.includes(i));return!(!r||!s||r.Zt===s.Zt||this.gf===i)}return!1}}mf(t){if("string"!=typeof t||t.startsWith("#"))return!1;let{object:e}=new xt(t),i=e.host.replace(/^www\./,"");if(i===this.gf)return!1;let s=this.ge.ji.Fr.reduce((t,{Yt:e})=>t.concat(e),[]),r=t=>s.some(e=>e===t||ct(t,e));return r(this.gf)&&r(i)}_f(t){return lt(this.ge.ji.Fr,t.replace(/^www\./,"").replace(/:\d+$/,""))}wf(t){let e=new xt(t).object.host,i=this._f(this.ve.url.object.host);return!!i&&i===this._f(e)}lf(t,e,i){let s=t.getAttribute(e),r=this.if.get(t),n=this.Gg({url:i});return"string"==typeof n&&""!==n?(this.if.set(t,{Fg:void 0!==r&&s===r.yf?r.Fg:s,yf:n}),t.setAttribute(e,n),!0):(this.restore(t,e),!1)}restore(t,e){let i=this.if.get(t);i&&(t.getAttribute(e)===i.yf&&t.setAttribute(e,i.Fg),this.if.delete(t))}af(t,e){let i=t.getAttribute(e),s=this.if.get(t);return s&&i===s.yf?s.Fg:i}If(t){for(let e of this.rf.get(t)??[])e.remove();this.rf.delete(t)}bf(t){this.If(t);let e=this.vf(["_conv_v","_conv_s","_conv_r"]).map(([t,e])=>[t,encodeURI(e)]);if(!e.length)return;e.push(["_conv_ts",String(Date.now())]);let i=e.map(([e,i])=>{let s=t.ownerDocument.createElement("input");return s.type="hidden",s.name=e,s.value=i,t.appendChild(s),s});this.rf.set(t,i),setTimeout(()=>this.If(t),0)}xf(t,e){let i=e?.hasAttribute("formmethod")?e.getAttribute("formmethod"):t.method,s="string"==typeof i?i.toLowerCase():"";return"post"===s||"dialog"===s?"POST":"GET"}kf(t,e){let i=e.submitter??null,[s,r]=i?.hasAttribute("formaction")?[i,"formaction"]:[t,"action"];if(!this.hf)return this.restore(t,"action"),i&&this.restore(i,"formaction"),void this.If(t);let n=this.af(s,r),o=!!n&&this.cf(n);if("GET"===this.xf(t,i))return this.restore(s,r),void(o?this.bf(t):this.If(t));o&&this.lf(s,r,n)}process(){if(this.ge.ji?.Ei?.ff&&!this.ef){this.ef=!0;for(let t of["click","auxclick"])document.addEventListener(t,this.nf,!0)}this.Du.signal.aborted&&(this.Du=new AbortController),mt(()=>at(()=>{if(!this.ge.ji?.Ei?.ff)return;let t=Array.prototype.slice.apply(document.querySelectorAll("form"));for(let e of t)this.sf.has(e)||(e.addEventListener("submit",t=>this.kf(e,t)),this.sf.add(e))},200)(),this.Du.signal)}Gg({url:e,Wg:i,Hg:s}){if(this.pe.isDisabled||"string"!=typeof e)return;let r=e.indexOf("#"),n=-1===r?"":e.slice(r+1),o=-1===r?e:e.slice(0,r);s||(o=this.pf(o));let h=this.cf(e),a=!h&&!!i&&this.mf(e);if(h||a){let s=o.indexOf("?"),r=-1===s?null:Dt._r(o.slice(s+1));r&&(o=`${o.slice(0,s)}${r.wr?`?${r.wr}`:""}`),n=Dt._r(n)?.wr??n;let h=["_conv_v","_conv_s","_conv_r","_conv_sptest"],c=a&&this.wf(e)?["_conv_sptest"]:h,l=this.vf(c,{_conv_sptest:i}).map(([t,e])=>`${t}=${encodeURI(e)}`).join("&"),d=l?`${l}&_conv_ts=${Date.now()}`:"";if(d){let e=`${o}${o.includes("?")?"&":"?"}${d}`,i=`${e}#${n?`${n}&${d}`:d}`;return t.byteLength(i)>2e3?(this.me.log({msg:"Decorated URL exceeds 2000 bytes; emitting query only"},{from:"decoratedUrlByteFloor"}),`${e}${n?`#${n}`:""}`):i}}return`${o}${n?`#${n}`:""}`}wh(){this.Du.abort()}},ke=class{constructor({config:t,state:e,Sf:i,h:s}){this.ge=t,this.pe=e,this.$f=i,this._=s,this.Df=new AbortController}static isEnabled(t){return!!P(t)&&(void 0===t.enabled||!0===t.enabled)}Zi({experienceId:t}={}){if(!this.pe?.ui&&!this.Df.signal.aborted){try{let e=this.$f.googletagmanager;e?.Mf(t),e?.process()}catch(t){t instanceof Error||String(t)}mt(()=>{let e;this.$f.Cf.Mf(t);for(let t in this.ge.ni)if(e=this.$f.Cf.Ef({experienceId:t}),e)break;if(e)try{this.$f.Cf.process()}catch(t){t instanceof Error||String(t)}let i=this.$f.Cf,s=this.$f.googletagmanager;for(let e of Object.keys(this.$f)){let r=this.$f[e];if(r&&r!==i&&r!==s)try{r.Mf(t),r.process()}catch(t){t instanceof Error||String(t)}}},this.Df.signal)}}wh(){this.Df.abort()}},Se=class{constructor({config:t,data:e,Er:i,state:s,request:r,remote:n,visitor:o,ni:h,ae:a,h:c}){this.ge=t,this.au=i,this.pe=s,e&&(this.fe=e),r&&(this.ve=r),n&&(this.me=n),o&&(this.$e=o),h&&(this.Of=h),a&&(this.ye=a),this._=c,this.jf=new Set,this.Af=""}Rf({Lf:t,Nf:e}){let i=this.pe?.Tf?.[X(t)];if(i){if(e)return String(i);switch(typeof i){case"string":return window[i];case"object":return i;case"function":return i();default:return}}}Pf(t,e){return t?this.ge.ji?.Ei?.qf?e:st(t,{Kt:40}):""}Mf(t){this.Vf=t}Uf({Lf:t,experienceId:e,qe:i}){return`${t}:${e}:${i}`}Bf({Lf:t,Ff:e,zf:i,Gf:s,force:r}){if(this.pe?.ui)return;let n=typeof window<"u"&&window.location?.href||this.ve?.url?.href||"";n!==this.Af&&(this.jf.clear(),this.Af=n),e&&e();for(let e in this.au.ni){if(this.Vf&&e!==this.Vf||this.$e.Gi[e])continue;let n="kissmetrics"===t;if(n&&!r&&!ke.isEnabled(this.ge.ji?.Ei?.Sf?.[X(t)])||!n&&!r&&!ke.isEnabled(this.ge.ni[e].Sf[X(t)]))continue;let o=this.au.ni[e].N.id;if(this.$e.Hi[e]?.[o])continue;let h=this.Pf(this.ge.ni[e]?.name||"unknown experience name",e),a=this.Pf(this.au.ni[e].N.name||"unknown variation name",o),c=`Convert: ${h} - ${a}`,l=this.Uf({Lf:t,experienceId:e,qe:o});if(this.jf.has(l)){if(s)return}else if(i&&i({experienceId:e,Ss:h.replace("Test #","Test "),qe:o,Ds:a.replace("Var #","ExperienceVariationConfig "),Hf:c}),this.jf.add(l),s)return}}},$e=class extends Se{constructor({config:t,Er:e,ni:i,visitor:s,h:r}){super({config:t,Er:e,ni:i,visitor:s,h:r})}process(){(async()=>{await _t("ClickTaleEvent",{Xt:35}),await _t("ClickTaleField",{Xt:35}),"function"==typeof window?.ClickTaleEvent&&"function"==typeof window?.ClickTaleField&&this.Bf({Lf:"clicktale",zf:({experienceId:t,qe:e,Hf:i})=>{let s=`${t}_${e}`;try{window.ClickTaleEvent(i),window.ClickTaleField("convert_e",s)}catch({}){}},Gf:!0})})()}Wf(){(async()=>{await _t("ClickTaleIsPlayback",{Xt:35}),await _t("ClickTaleContext",{Xt:35}),"function"==typeof window?.ClickTaleIsPlayback&&window?.ClickTaleIsPlayback()&&("object"==typeof window?.ClickTaleContext||"function"==typeof window?.ClickTaleContext?.getRecordingContextAsync)&&window?.ClickTaleContext?.getRecordingContextAsync("1.1",t=>{if(typeof t?.Qf?.convert_e<"u"){let[e,i]=t.Qf.convert_e.split("_");return void this.Of.Pe({experienceId:e,qe:i})}})})()}},De=class extends Se{constructor({config:t,data:e,Er:i,state:s,remote:r,visitor:n,ae:o,h:h}){if(super({config:t,data:e,Er:i,state:s,remote:r,visitor:n,ae:o,h:h}),this.transactions={},this.customEvents={},this.Jf={},this.Kf={},this.Zf=[],this.configure(),this.Yf(),!(typeof performance>"u"))try{this.ju=new PerformanceObserver(t=>{for(let e of t.getEntries())e.name.includes("/collect")&&this.Xf({request:e.name})}),this.ju.observe({type:"resource",buffered:!0})}catch{}}configure(){this.tp=this.Rf({Lf:"google_analytics",Nf:!0})||"dataLayer",window[this.tp]=window[this.tp]||[],this.gtag=function(){window[this.tp].push(arguments)}}intercept({enable:t}){if(!(typeof Proxy>"u"&&typeof Reflect>"u")){if(this.ep=t,this.configure(),window[this.tp]){for(let t of window[this.tp])this.ip(t,"GA");window[this.tp].push=new Proxy(window[this.tp].push,{apply:(t,e,i)=>{try{let t=i?.[0];t&&this.ip(t,"GA")}catch({}){}return Reflect.apply(t,e,i)}}),_t("google_tag_manager").then(t=>{t&&_t(()=>{return t=window.google_tag_manager,new Promise(e=>{let i=0,s=[{sp:t,path:[]}],r=()=>{let t=0;for(;s.length>0&&t<100;){let{sp:r,path:n}=s.shift();if(t++,i++,i>=1e3)return void e("");if(r&&("object"==typeof r||Array.isArray(r))){if(r.messageContext)return void e(n.join("."));if(Array.isArray(r)){let t=n.length>0?n[n.length-1]:"";for(let e=0;e<r.length;e++){let i=[...n];i.length>0?i[i.length-1]=`${t}[${e}]`:i.push(`[${e}]`),s.push({sp:r[e],path:i})}}else for(let t in r){let e=[...n,t];s.push({sp:r[t],path:e})}}}s.length>0?setTimeout(r,0):e("")};r()});var t},{Xt:35}).then(t=>{if(t){let[e,i]=t.replace(/\[\d+\]/g,"").split(".");e&&i&&_t(e,{scope:window.google_tag_manager}).then(()=>{_t(i,{scope:window.google_tag_manager[e]}).then(()=>{for(let{message:t}of window.google_tag_manager[e][i])"object"==typeof t&&"event"===t[0]&&this.ip(t,"GTM");window.google_tag_manager[e][i].push=new Proxy(window.google_tag_manager[e][i].push,{apply:(t,e,i)=>{try{let{message:t}=i[0];"object"==typeof t&&"event"===t[0]&&this.ip(t,"GTM")}catch({}){}return Reflect.apply(t,e,i)}})})})}})})}this.pe.rp=!0}}ip(t,e){if(this.ep)try{let e,s=t=>!t||Object.values(Nt).includes(t)||Object.values(Tt).includes(t)||Object.values(Pt).some(e=>String(t).includes(e)),r=(t,i,s,r,n)=>{(n&&this.np(n)||!n)&&(i&&F(s)&&parseFloat(String(s))>0?this.ge.ji?.Ei?.Sf?.Cf?.op&&(e=t,this.transactions[i]={amount:s,productsCount:r}):"purchase"===t||(this.customEvents[t]=t))},n=(t=[])=>t.reduce((t,e)=>t+("hp"in e?Number(e.hp):1),0);if(vt(i=t)&&"[object Arguments]"===Object.prototype.toString.call(i)){let[e,i,o]=t;if("consent"===e&&"update"===i)tt(o);else if("event"===e){let{transaction_id:t,value:e,items:h=[],send_to:a=""}=tt(o)||{},c=z(e);if(s(i))return;r(i,t,c,n(h),a)}}else if(P(t)){let{event:e=null,ecommerce:i=null,ap:o}=tt(t)||{},{transaction_id:h,value:a,items:c=[],send_to:l=""}=i||{},d=z(a||o);if(s(e))return;r(e,h,d,n(c),l)}P(this.transactions)&&e&&this.ye.S("goal.revenue_intercepted",{transactions:it(this.transactions),event:e}),P(this.customEvents)&&this.ye.S("goal.custom_event_intercepted",{customEvents:it(this.customEvents)})}catch({}){}var i}Yf(){this.cp=[];for(let t in this.ge.ni){let e=this.Ef({experienceId:t});e&&(this.cp.includes(e)||this.cp.push(e))}}np(t=""){let[e=""]=String(t).toUpperCase().match(/G-/)||[];return Array.isArray(t)?!!e&&t.some(t=>this.cp.includes(t)):!!e&&this.cp.includes(String(t))}Xf({request:t}){if(!t||this.ge.ji.Ei.Sf.Cf?.lp||this.dp)return;let e=new xt(t).query,i=String(e[X("tid")]).toUpperCase(),s=String(e[X("en")]).toLowerCase();this.np(i)&&!this.Kf[i]&&"page_view"===s&&(this.dp=!0,this.Kf[i]=!0,this.ep&&this.up(i))}up(t){if(!this.Zf.length)return;let e=nt(this.Zf).filter(({gp:t})=>!t);if(e.length)for(let{experienceId:i,qe:s,fp:r}of e)(r===t||!t)&&this.pp({experienceId:i,qe:s,fp:r})}pp({experienceId:t,qe:e,fp:i}){let s=this.Zf.find(s=>s.fp===i&&s.experienceId===t&&s.qe===e);if(s?.gp)return;if(this.vp()&&this.mp(t))return void(s&&(s.gp=!0));if(this.gtag("event","experience_impression",i?{send_to:i,exp_variant_string:`CONV-${t}-${e}`}:{exp_variant_string:`CONV-${t}-${e}`}),s&&(s.gp=!0),this.vp()&&this._p(t),this.fe?.fi?.projectId!==this.ge.ji.id)return;let r=window[this.tp]||[],n=tt(r.find(t=>"config"===t[0]&&t[1]===i)?.[2])?.wp||tt(r.find(t=>"Ip"in tt(t)))?.yp?.wp||tt(r.find(t=>"wp"in tt(t)))?.wp,o=tt(r.find(t=>"config"===t[0]&&t[1]===i)?.[2])?.bp;this.me.log({eData:{k1:"ga",k2:[t],k3:[e],k4:[i],k5:this.$e.cookies.get("_ga"),k6:n,k7:o}},{cookies:this.$e.cookies,request:this.ve,from:"trackIntegration",visitor:this.$e})}vp(){return!!this.ge.ji?.Ei?.Sf?.Cf?.[X("track_first_exposure_only")]}xp(){let t=this.$e?.cookies?.getData("_conv_v","gai");return t?String(t).split(".").filter(Boolean):[]}mp(t){return this.xp().includes(String(t))}_p(t){let e=this.xp();e.includes(String(t))||(e.push(String(t)),this.$e?.cookies?.setData("_conv_v",e.join("."),"gai"),this.$e?.cookies?.save())}Ef({experienceId:t}={}){let e,i,s=t=>{let s=this.ge.ni[t]?.Sf?.[X("google_analytics")];e=s?.enabled,e&&(i=s?.fp)};if(t)s(t);else for(let t in this.ge.ni)if(s(t),i)break;return i?String(i).toUpperCase():null}process(){for(let t in this.ge.ni){if(this.Vf&&t!==this.Vf)continue;let e=this.Ef({experienceId:t});if(!e||!this.au.ni[t])continue;let{N:{id:i}}=this.au.ni[t];try{this.ge.ji.Ei.Sf.Cf?.lp||this.Kf[String(e).toUpperCase()]&&this.ep?(this.up(e),this.pp({experienceId:t,qe:i,fp:e})):this.Zf.some(s=>s.fp===e&&s.experienceId===t&&s.qe===i)||this.Zf.push({fp:e,experienceId:t,qe:i,gp:!1})}catch({}){}}}stop(){this.ju?.disconnect?.()}},Me=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window._kmq=window._kmq||[]}process(){this.Bf({Lf:"kissmetrics",zf:({experienceId:t,Ds:e})=>{window._kmq.push(["set",{[`CONVERT-${t}`]:e}])},Gf:!0})}},Ce=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{await _t("mixpanel",{Xt:35}),await _t("track",{Xt:35,scope:window?.mixpanel}),"function"==typeof window?.mixpanel?.track&&this.Bf({Lf:"mixpanel",zf:({Ss:t,Ds:e})=>{try{window.mixpanel.track("View_Convert_Experience",{[`CONVERT - ${t}`]:e})}catch({}){}}})})()}},Ee=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){this.Bf({Lf:"crazyegg",zf:({Hf:t})=>{window.CE_SNAPSHOT_NAME=t},Gf:!0})}},Oe=class extends Se{constructor({config:t,Er:e,request:i,visitor:s,h:r}){super({config:t,Er:e,request:i,visitor:s,h:r})}process(){this.Bf({Lf:"luckyorange",zf:({experienceId:t})=>{try{let e=`${this.ve.url.ie()}${J({...this.ve.url.query,convert_action:"convert_vpreview",convert_e:t,convert_v:this.au.ni[t].N.id},"get",{runtime:"browser"})}`;window.__wtw_lucky_override_save_url=e}catch({}){}},Gf:!0})}},je=class extends Se{constructor({config:t,Er:e,state:i,visitor:s,h:r}){super({config:t,Er:e,state:i,visitor:s,h:r})}process(){let t=this.Rf({Lf:"googletagmanager"}),e=window;!t&&!e.dataLayer&&(e.dataLayer=[]);let i=t||e.dataLayer;this.Bf({force:!0,Lf:"googletagmanager",zf:({experienceId:t,Ds:e})=>{i.push({event:`convert-trigger-experience-${t}`,experienceId:t,experiment_id:t,Ds:e,variation_name:e})}})}},Ae=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window.hj=window.hj||function(){(window.hj.q=window.hj.q||[]).push(arguments)}}process(){(async()=>{if(await _t("hj",{Xt:35}),await _t("eventStream",{Xt:35,scope:window?.hj}),window?.hj?.eventStream){let t=[];this.Bf({Lf:"hotjar",zf:({experienceId:e,qe:i,Hf:s})=>{let r=s.replace(e,`****${e.slice(4)}`).replace(i,`****${i.slice(4)}`);t.push(r)}});try{for(let e of t)window.hj("event",e)}catch({}){}}})()}},Re=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{await _t("clarity",{Xt:35}),"function"==typeof window?.clarity&&this.Bf({Lf:"microsoft_clarity",zf:({experienceId:t,Ss:e,qe:i,Ds:s})=>{let r=`Convert ${t} ${e}`.slice(0,255),n=`${i} ${s}`.slice(0,255);try{window.clarity("set",r,n)}catch({}){}}})})()}},Le=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window._hmt=window._hmt||[]}process(){let t=!1;this.Bf({Lf:"baidu",zf:({experienceId:e,Ss:i,Ds:s})=>{let r=this.ge.ni[e].Sf[X("baidu")]?.kp;window._hmt.push(["_setCustomVar",r,i,s,1]),t=!0}})}},Ne=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window?.clicky_custom&&(window.clicky_custom.visitor={},window.clicky_custom.visitor_keys_cookie=[])}process(){this.Bf({Lf:"clicky",zf:({Ss:t,Ds:e})=>{window?.clicky_custom&&(window.clicky_custom.visitor[`test${t}`]=t,window.clicky_custom.visitor[`variation${e}`]=e,window.clicky_custom.visitor_keys_cookie.push(`test${t}`),window.clicky_custom.visitor_keys_cookie.push(`variation${e}`))}})}},Te=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window._czc=window._czc||[]}process(){let t=!1;this.Bf({Lf:"cnzz",zf:({experienceId:e,Ss:i,Ds:s})=>{let r=this.ge.ni[e].Sf[X("cnzz")]?.kp;window._czc.push(["_setCustomVar",r,i,s,1]),t=!0}})}},Pe=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window?.emosGlobalProperties||(window.emosGlobalProperties={}),window?.emosGlobalProperties?.abtest||(window.emosGlobalProperties.abtest=[])}process(){this.Bf({Lf:"econda",zf:({Ss:t,Ds:e})=>{window.emosGlobalProperties.abtest.push([t,e,1])}}),window.emosGlobalProperties.abtest.length&&"function"==typeof window?.emosPropertiesEvent&&window.emosPropertiesEvent({})}},qe=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{await _t("_oEa"),"function"==typeof window?._oEa?.uparam&&this.Bf({Lf:"eulerian",zf:({experienceId:t,Ds:e})=>{window._oEa.uparam({[t]:e})}})})()}},Ve=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{if(await _t("_gs"),"function"==typeof window?._gs){let t={};this.Bf({Lf:"gosquared",zf:({experienceId:e,Ds:i})=>{t[`Test${e}`]=i}}),P(t)&&window._gs("set","visitor",t)}})()}},Ue=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{if(await _t("heap"),"function"==typeof window?.heap?.track){let t={};this.Bf({Lf:"heapanalytics",zf:({experienceId:e,Ds:i})=>{t[`Test${e}`]=i}}),P(t)&&window.heap.track("Convert Event",t)}})()}},Be=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{await _t("_mfq"),"function"==typeof window?._mfq?.push&&this.Bf({Lf:"mouseflow",zf:({experienceId:t,Ds:e})=>{window._mfq.push(["setVariable",`Test${t}`,e])}})})()}},Fe=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window._paq=window._paq||[]}process(){let t=!1;this.Bf({Lf:"piwik",zf:({experienceId:e,Ss:i,Ds:s})=>{let r=this.ge.ni[e].Sf[X("piwik")]?.kp;window._paq.push(["setCustomVariable",r,i,s,"visit"]),t=!0}}),t&&window._paq.push(["trackPageView"])}},ze=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{if(await _t("analytics"),"function"==typeof window?.analytics?.track){let t={};this.Bf({Lf:"segmentio",zf:({experienceId:e,Ds:i})=>{t[`Test${e}`]=i}}),P(t)&&window.analytics.track("Convert Event",t)}})()}},Ge=class extends Se{constructor({config:t,Er:e,state:i,visitor:s,h:r}){super({config:t,Er:e,state:i,visitor:s,h:r})}process(){(async()=>{let t=this.Rf({Lf:"sitecatalyst"})||await _t("s",{Xt:35});if("function"==typeof t?.tl){let e=!1;this.Bf({Lf:"sitecatalyst",zf:({experienceId:i,Ss:s,Ds:r})=>{let n=this.ge.ni[i].Sf[X("sitecatalyst")]?.Sp;t[`eVar${n}`]=`Convert - ${s} - ${r}`,e=!0}}),e&&t?.tl()}})()}},He=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{if(await _t("woopra"),"function"==typeof window?.woopra?.track){let t={};this.Bf({Lf:"woopra",zf:({experienceId:e,Ds:i})=>{t[`Test${e}`]=i}}),P(t)&&window.woopra.track("Convert Event",t)}})()}},We=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window._wt1Q=window._wt1Q||[]}process(){this.Bf({Lf:"ysance",zf:({experienceId:t,Ss:e,Ds:i})=>{let s=this.ge.ni[t].Sf[X("ysance")]?.kp;window._wt1Q.push(["setCustomData",s,`${e}-${i}`])}})}},Qe=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window.yaParams=window.yaParams||{},window.ym=window.ym||function(){(window.ym.a=window.ym.a||[]).push(arguments)}}process(){let t="",e=[];this.Bf({Lf:"yandex",zf:({experienceId:i,Ss:s,qe:r,Ds:n})=>{t+=`${t?", ":""}[${i}] ${s} - [${r}] ${n}`,e.push(`CONV-${i}-${r}`)}}),window.yaParams.convert_experiences=t,(async()=>{if(await _t("Ya",{Xt:35}),window?.Ya){let t=this.$p();if(t)for(let i of e)window.ym(t,"params",{exp_variant_string:i})}})()}$p(){for(let t in window)if(t.startsWith("yaCounter"))return t.replace("yaCounter","")}},Je=class{constructor(t,{le:e,sl:i,h:s}){this.be=e,this.rl=i,this._=s,this.fe=N(t,"data")}Dp(t){let e=this.be.getData(t)||{},{segments:i}=this.be.Ld(e?.segments);return i}da(t,e,i=!0){let{segments:s}=this.be.Ld(e);s&&i&&this.be.Pi(t,{segments:s})}Mp(t,e,i,s=!0){let r,n=this.be.getData(t)||{},{segments:{customSegments:o=[]}={}}=n,h=[],a=!1;for(let t of e){if(i&&!a&&(a=this.rl.La(i,t?.rules,`ConfigSegment #${t?.id}`),Object.values(k).includes(a)))return a;if(!i||a){let e=t?.id?.toString();o.includes(e)||h.push(e)}}return h.length&&(r={...n.segments||{},customSegments:[...o,...h]},this.da(t,r,s)),r}Cp(t,e,i,s=!0){let r=this.be.Gd(e,"segments");return this.Mp(t,r,i,s)}Tn(t,e,i){let s=this.be.Wd(e,"segments");return this.Mp(t,s,i)}},Ke={level:2,Ep:C,Op(t){if(Object.values(b).includes(t))this.level=t;else switch(t){case"debug":this.level=1;break;case"info":this.level=2;break;case"warn":this.level=3;break;case"error":this.level=4;break;default:this.level=0}switch(this.level){case 1:this.Ep=["debug","info","warn","error","log"];break;case 2:this.Ep=["info","warn","error","log"];break;case 3:this.Ep=["warn","error"];break;case 4:this.Ep=["error"];break;default:this.Ep=["trace","debug","info","warn","error","log"]}},label:"Convert",jp(t){t&&(this.label=t)},Ap:{Rp:{Lp:"#da275a",background:"rgba(218,39,90,0.2)"},Np:{Lp:"#788797"}},Tp({Lp:t,background:e}={}){t&&(this.Ap.Rp.Lp=t),e&&(this.Ap.Rp.background=e)},Pp(){return[`color: ${this.Ap.Rp.Lp}`,`background: ${this.Ap.Rp.background}`,`border: 1px solid ${this.Ap.Rp.Lp}`,"border-radius: 4px","padding: 2px 4px","margin-right: 4px"].join(";")},qp(){return[`color: ${this.Ap.Np.Lp}`,`border: 1px solid ${this.Ap.Np.Lp}`,"border-radius: 4px","padding: 2px 4px","margin-right: 4px"].join(";")},Vp(){return[`color: ${this.Ap.Np.Lp}`].join(";")}},Ze=performance.now();typeof window<"u"&&!window.convert?.console&&(()=>{if(typeof window>"u")return;let t=[],e=!0;window.convert.console={};for(let i of C)String(console[i])===`function ${i}() { [native code] }`?window.convert.console[i]=console[i]:(e=!1,window.convert.console[i]=(...e)=>t.push({method:i,D:e}));e||mt(()=>{let e=document.createElement("iframe");if(e.setAttribute($,""),e.style.display="none",document.body.appendChild(e),window.convert.console=e.contentWindow.console,t.length)for(let{method:e,D:i}of t)window.convert.console[e](...i);t=null})})();for(let t of Object.getOwnPropertyNames(typeof window<"u"?window.convert.console:console))Ke[t]=(e,...i)=>{if(Ke.Ep.includes(t)){let s=e?.toString?.()||"",r=s.endsWith("()"),n=Number((performance.now()-Ze)/1e3).toFixed(3).toString().padStart(2,"0"),o=[];for(let t of[...i])o.push("object"==typeof t?Y(t):t);typeof window<"u"&&window?.isEmulator?(typeof window<"u"?window.convert.console:console)[t](`${Ke.label} [${n} sec]`,`${s}${P(o)?":":""}`,...o):Ke.level<=1?(typeof window<"u"?window.convert.console:console)[t](`%c${Ke.label}%c[${n} sec] ${r?`%c${s}`:s}`,Ke.Pp(),Ke.Vp(),...r?[Ke.qp()]:[],...o):(typeof window<"u"?window.convert.console:console)[t](`%c${Ke.label}%c[${n} sec]${r||!s?"":` ${s}`}`,Ke.Pp(),Ke.Vp(),...o)}};var Ye=class t{constructor({config:e,data:i}){if(this.Up="1.7.0",this.Bp=null,this.Fp=!0,this.zp=!0,!e)return void console.error("Missing Convert Configuration!");if(!i)return void console.error("Missing Convert Data!");this.we=new Bt,this.ve=new Kt,this.ve.process(),this.fe=i?tt(it(i)):{},this.fe?.logLevel&&Ke.Op(this.fe.logLevel);let{convert_log_level:s}=this.ve.url.query;s&&Ke.Op(s),this.Gp=Ke.level,this._=new zt(Ke,this.Gp),this.co=new Vt,this._e={},this.Sl=this.fe?.Is,this.Hp=!this.fe?.Hr,this.ge={},this.Wp={};let r=this.Qp(e);if(this.Jp(r),this.au=Lt.kn(),this.Kp=Lt.kn(),this.Zp={},this.Yp=new AbortController,this.Xp=new AbortController,!this.initialize())return;this.pe.isDisabled||this.ke.Zu(),this.fe?.og||this.fe?.Eu?this.ke.start():this.ke.Ru(),document.addEventListener("visibilitychange",()=>{"hidden"===document.visibilityState&&!this.pe?.ui&&!this.pe?.$g&&!this.pe?.ai&&this.ge.ql.Pl&&this.Ah.zh("beforeunload")}),this.tv("activeLocations",new Promise(t=>this.ev=t)),this.tv("historicalData",this.iv.bind(this)),this.tv("data",this.ge?.data),this.tv("currentData",()=>this.au),this.tv("isRedirect",()=>this.pe.$g),this.tv("version",()=>this.Up),this._e.sv=({ze:t})=>this.sv({ze:t}),this._e.rv=()=>{this.pe.isDisabled||this.ke&&(this.ke.lu=!1)},this._e.run=ht(({config:t,nv:e}={})=>this.run({config:t,nv:e,ov:!0}),500),this._e.Vs=this.Vs.bind(this),this._e.hv=this.hv.bind(this),this._e.setParameters=this.setParameters.bind(this),this._e.av=this.av.bind(this),this._e.cv=(t={})=>this.cv({...t,ei:!0}),this._e.lv=this.lv.bind(this),this._e.dv=this.dv.bind(this),this._e.destroy=this.destroy.bind(this),this._e.disable=this.disable.bind(this),window.convert[X("runPreview",!0)]=()=>{},window.convert[X("ready",!0)]=this.ready.bind(this),window.convert[X("onAditionalDataReturn",!0)]=window.convert[X("onAdditionalData",!0)]=this.uv.bind(this),window.convert[X("getCspNonce",!0)]=()=>this.gv(),window.convert[X("getAllVisitorData",!0)]=()=>Y(this.fv()),window.convert[X("getCurrentVisitorData",!0)]=()=>Y(this.vv()),window.convert[X("getUserData",!0)]=()=>Y(this.mv()),window.convert[X("getUrlParameter",!0)]=t=>this._v(t);let{"convert-token":n,"multi-domain":o}=this.ve.url.query;if(n)throw"true"===o&&(this.$e.cookies.setData("_conv_t",n),this.$e.cookies.save()),this.wv(),A;if(!t.yv()){let t=this.$e.cookies.getData("_conv_t");if(t){let e=new URL(location.href);throw e.searchParams.set("convert-token",t),e.searchParams.set("navigation","crossdomain"),location.replace(e.toString()),A}}if(window._conv_q&&Array.isArray(window._conv_q)){let t=["sendRevenue","pushRevenue","triggerConversion","recheckGoals","consentGiven","recheck_goals"];for(let e of window._conv_q)this.Iv(e,{bv:t})}window[X("_conv_q",!0)]={push:(...t)=>{if(vt(t))for(let e of t)this.Iv(e)}}}initialize(){let{_conv_disable_signals:t}=this.ve.url.query;this.fe.bc=!(ot(t)||!1===this.fe?.bc||window.self!==window.top),this.zp=this.fe.bc;let{convert_render:e}=this.ve.url.query;e&&(this.fe.og=!0,this.fe.Eu=!1),this.fe?.og&&!this.fe?.Eu&&(this.fe.og=!(!this.fe?.og&&"IE"===this.ve.zr.browser&&!window?._conv_notag),this.fe.og||(this.fe.Eu=!0)),this.xv(),this.kv=new Promise(t=>this.pe.eg=t),this.ye=new m(this.ge,{h:this._}),this.rl=new Yt(this.ge,{h:this._}),this.Ie=new ne({config:this.Wp,data:this.fe,request:this.ve,sl:this.rl,ae:this.ye,h:this._}),this.nd=new he(this.ge,{h:this._}),this.Ah=new ue(this.ge,{ae:this.ye,h:this._}),this.be=new fe(this.ge,{Yl:this.nd,sl:this.rl,ae:this.ye,jh:this.Ah,h:this._},{Xl:!1}),this.xe=new pe(this.ge,{le:this.be,h:this._}),this.Br=new Je(this.ge,{le:this.be,sl:this.rl,h:this._}),this.Sv=new Ft({config:this.Wp,data:this.fe,state:this.pe,h:this._}),this.me=new Gt({config:this.Wp,state:this.pe,jh:this.Ah,h:this._}),this.$e=new Lt({config:this.Wp,data:this.fe,state:this.pe,oe:this.we,Or:this.Kp,Er:this.au,request:this.ve,jr:this.ge.ql.Pl||this.pe?.ui,ae:this.ye,Ar:this.Br,le:this.be,h:this._,remote:this.me,he:this._e}),this.$e.process(),this.$v||(this.$v=this.$e.cookies.getData("_conv_prevent_tracking"),this.$v&&(this.ge.ql.Pl=!1)),this.Dv=new At({cookies:this.$e.cookies}),this.be.dd(this.Dv);let i={config:this.Wp,state:this.pe,uf:this.ge.ql.Pl,cookies:this.$e.cookies,request:this.ve,ae:this.ye,h:this._,remote:this.me,he:this._e};if(this.cu?this.cu.df(i):this.cu=new xe(i),this.ke||(this.ke=new be({config:this.Wp,data:this.fe,state:this.pe,oe:this.we,request:this.ve,visitor:this.$e,Er:this.au,ru:this.cu,remote:this.me,he:this._e,ae:this.ye,h:this._})),this.check({Mv:!1}))return this.ye.on("get_additional_data",this.Cv.bind(this)),this.ye.on("save_referrer",this.Ev.bind(this)),this.ye.on("process_locations",this.Ov.bind(this)),this.ye.on("process_experiences_complete",this.jv.bind(this)),this.ye.on("enable_preview_mode",this.lv.bind(this)),this.ye.on("process_experience_disabled",this.Av.bind(this)),this.ye.on("process_experience_enabled",this.Rv.bind(this)),this.ye.on("process_variation_disabled",this.Lv.bind(this)),this.ye.on("process_variation_enabled",this.Nv.bind(this)),this.ye.on("process_goals_complete",this.Tv.bind(this)),this.ye.on("goal.revenue_intercepted",this.Pv.bind(this)),this.ye.on("goal.custom_event_intercepted",this.qv.bind(this)),this.ye.on("url.changed",this.Vv.bind(this)),this.ye.on("api.queue.released",this.Uv.bind(this)),this.Se=new Ht({config:this.Wp,data:this.fe,state:this.pe,request:this.ve,remote:this.me,he:this._e,ae:this.ye,Ar:this.Br,h:this._,ce:this.Ie,visitor:this.$e}),this.me.Ph(this.Se),this.Of=new kt({config:this.Wp,data:this.fe,state:this.pe,oe:this.we,request:this.ve,remote:this.me,he:this._e,ae:this.ye,h:this._,ce:this.Ie,le:this.be,de:this.xe,ue:this.ke,segments:this.Se,visitor:this.$e}),this.Bv=new Ut({config:this.Wp,data:this.fe,state:this.pe,request:this.ve,remote:this.me,he:this._e,ae:this.ye,h:this._,ce:this.Ie,ue:this.ke,segments:this.Se,visitor:this.$e}),this.$f={Cf:new De({config:this.Wp,data:this.fe,Er:this.au,state:this.pe,remote:this.me,visitor:this.$e,ae:this.ye,h:this._}),kissmetrics:new Me({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),mixpanel:new Ce({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Fv:new Ee({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),luckyorange:new Oe({config:this.Wp,Er:this.au,request:this.ve,visitor:this.$e,h:this._}),zv:new $e({config:this.Wp,Er:this.au,ni:this.Of,visitor:this.$e,h:this._}),googletagmanager:new je({config:this.Wp,Er:this.au,state:this.pe,visitor:this.$e,h:this._}),Gv:new Ae({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),microsoft_clarity:new Re({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Hv:new Le({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Wv:new Ne({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Qv:new Te({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Jv:new Pe({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Kv:new qe({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Zv:new Ve({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Yv:new Ue({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Xv:new Be({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),tm:new Fe({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),im:new ze({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),sm:new Ge({config:this.Wp,Er:this.au,state:this.pe,visitor:this.$e,h:this._}),woopra:new He({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),rm:new We({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),yandex:new Qe({config:this.Wp,Er:this.au,visitor:this.$e,h:this._})},this.nm=new ke({config:this.Wp,state:this.pe,Sf:this.$f,h:this._}),!0}Qp(t){let e=[],i=tt(t);for(let t=0,s=i.ni.length;t<s;t++){let s=i.ni[t];if(s?.Is&&!this.Sl&&delete s.Is,!s.Ki.length&&s?.bd){let r=`site-area-${s.id}`,n={id:r,name:`Site Area ${s.id}`,key:r,Zi:{type:"upon_run"},rules:s?.bd};e.push(n),i.Ki.push(n),i.ni[t].Ki=[r],delete i.ni[t].bd}}return i}Jp(t){let{domain:e,version:i="v0"}=this.om(t)||{},s=e?`https://${e}${"v0"===i?"":"/metrics"}/v1`:"https://[project_id].metrics.convertexperiments.com/v1";et(this.ge,{Is:this.Sl,data:it(t),xl:{endpoint:{track:s}},ql:{Pl:!("Pl"in this.fe)||this.fe.Pl,source:"v1"},events:{$l:this.fe?.Il||1,Dl:this.fe?.bl||1},k:t=>tt(t,!0)}),et(this.Wp,this.hm(this.ge.data))}hm(t){let e=it(t);function i(t){if("split_url"===t.type)return t.Si.find(({$i:t})=>{let{data:e={}}=t.find(({type:t})=>"defaultRedirect"===t)||{};return e.original_pattern===e.variation_pattern})}return t.xd&&(e.xd=rt(t.xd,"id")),t.Ki&&(e.Ki=rt(t.Ki,"id")),t.segments&&(e.segments=rt(t.segments,"id")),t.Mr&&(e.Mr=rt(t.Mr,"id")),t.features&&(e.features=rt(t.features,"id")),t.ni&&(e.ni=rt(t.ni.map(t=>({...t,Ts:i(t),Si:rt(t.Si.map(({$i:t,...e})=>({$i:t.sort((t,e)=>t.id-e.id),...e})),"id"),Sf:rt(t.Sf,"provider"),Bg:t[X("multipage_pages")]?rt(t[X("multipage_pages")],"id"):{}})),"id")),e}om(t){let e="string"==typeof t.ji?.am?t.ji?.am:t.ji?.am?.domain,i=t.ji?.am?.version;return{domain:e,version:i}}xv(){let{convert_action:t,reed_action:e}=this.ve.url.query,{convert_disable:i}=this.ve.url.query,{_conv_eignore:s}=this.ve.url.query,{_conv_disable_spa_optimizations:r}=this.ve.url.query;if(!this.$v){let{_conv_prevent_tracking:t}=this.ve.url.query;this.$v=t,this.$v&&(this.ge.ql.Pl=!1)}this.fe.bg=!ot(r)&&this.fe?.bg,this.pe||(this.pe={});let n=this.pe?.jn||"convert_vpreview"===t||"reed_apreview"===e,o=this.pe?.ui||this.fe?.lm||n;o&&(this.ge.ql.Pl=!1),et(this.pe,{Sg:this.ve.url.href,eg:this.pe?.eg,isDisabled:this.fe?.disabled||!!i,ui:o,jn:n,Xi:this.pe?.Xi,dm:n||this.pe?.dm,es:n||this.pe?.es,$g:!1,Dg:this.fe?.um||!!s,qh:this.ge.ql.Pl,runHash:Math.random(),kh:this.gv(),ai:!1,jo:{},ts:this.pe?.ts||this.gm()||{},rs:this.pe?.rs||this.fm(),ss:this.pe?.ss||{},rp:this.pe?.rp,pm:this.pe?.pm,Bh:this.pe?.Bh||this.vm(),Ae:this.pe?.Ae||{},Tf:this.pe?.Tf||{},Wu:{},xi:{},bs:this.pe?.bs||{},Nh:this.pe?.Nh||this.om(this.ge.data)})}static yv(){try{return JSON.parse(sessionStorage.getItem("convert_config")||"false")}catch{return}}wv(){try{let t=document.createElement("script");t.id="convert-ts-qa-overlay-loader",t.setAttribute("tokens",JSON.stringify([Number(this.Wp.ji.id)])),t.src="https://app.convert.com/static/_editor_frame_files/qaOverlayLoader.bundle.js",document.head.append(t)}catch({message:t,stack:e}){console.trace("Convert:",e||t)}}gv(){if(!this.pe.isDisabled)try{let t=document.querySelector("[nonce]");if(t)return t.nonce||t.getAttribute("nonce")}catch({}){}}gm(){let{convert_v:t,reed_a:e,convert_e:i}=this.ve.url.query,{convert_v:s,reed_a:r,convert_e:n}=this.ve.url.hash,o=i||n,h=t||e||s||r;if(o&&h)return{[String(o)]:String(h)}}fm(){let t=(this.ve.url.query?._conv_eforce||this.ve.url.query?.conveforce)?.split?.(",")||[],e={};for(let i of t){let[t,s]=i?.split?.(".")||[];t&&s&&(e[t]=s)}return e}vm(){return window._conv_plugin_id||window.REED_plugin_id}Cv(t){let{ze:e,Ge:i=!0}=tt(t);if(this._m&&this.uv({...this._m,ze:e,Ge:i}),!this.wm){this.wm=!0;try{let{domain:t,version:e="v0"}=this.pe?.Nh||{};pt({url:`${t&&"v0"!==e?`https://${t}`:"https://cdn-3.convertexperiments.com"}/getjs/extra/data.js?vid=${this.$e.id}${this.Hp?"&iw=1":""}`,attributes:{nonce:this.pe?.kh}})}catch({}){}}}uv(t){if(this.pe.isDisabled)return;let e=tt(t),i=e?.ze,s=!1!==e?.Ge;this._m={Gr:tt(e?.Gr||{},!0),Hr:tt(e?.Hr||{},!0)},this.Hp&&(this.Hp=!e?.Hr),this.wm=!1;for(let t in this._m.Gr)this.$e.Gr[t]=this._m.Gr[t];for(let t in this._m.Hr)this.$e.Hr[t]=this._m.Hr[t];this.Se.la({ze:i}),this.Of.Li({ze:i,Ge:s}),this.Bv.Li({ze:i,Ge:s}),this.$e.cookies.save()}Ev(){try{this.we.set("conv_split_referrer",{timestamp:Date.now()+1e4,data:document.referrer})}catch({}){}}Im({bm:t,locationId:e,experienceId:i,Ge:s=!0,ei:r}){if(t?.Zi?.js){let n={locationId:e,isActive:!!this.Zp[e]};this.ke.Ms({code:t.Zi.js,qo:()=>{this.xm({bm:t,locationId:e,experienceId:i,Jg:n,Ge:s,ei:r}),this.Bv.process({Ge:s})},Jg:n})}else this.xm({bm:t,locationId:e,experienceId:i,Ge:s,ei:r})}Ov(t={}){let{locationId:e,experienceId:i,Ge:s=!0,Us:r=!1}=tt(t),n=[];if(e)n=[this.Wp.Ki[e]];else if(i)n=this.ge.data.Ki.filter(t=>this.Wp.ni[i]?.Ki?.includes?.(t.id)).filter(t=>!t?.Zi||"callback"===t?.Zi?.type||"upon_run"===t?.Zi?.type);else{let t=this.ge.data.Ki.filter(t=>"dom_element"===t?.Zi?.type);for(let{id:e,Zi:i}of t){let t=i?.events||[];for(let s of t)this.ke.Yg({locationId:e,selector:i.selector,event:s,qo:()=>this.cv({locationId:e,ei:!0})})}n=this.ge.data.Ki.filter(t=>!t?.Zi||"callback"===t?.Zi?.type||"upon_run"===t?.Zi?.type)}if(n.length){for(let t=0,e=n.length;t<e;t++){let e=n[t].id,s=this.Wp.Ki[e];!s&&!this.pe?.ui||(this.pe?.jn?(Object.keys(this.pe.ts).some(t=>this.Wp.ni[t]?.Ki?.includes?.(e))||r)&&this.Im({bm:s,locationId:e,experienceId:i}):this.Im({bm:s,locationId:e,experienceId:i}))}i?r?this.Bv.process({Ge:s}):this.$e.cookies.enabled&&s&&this.nm.Zi({experienceId:i}):e&&!this.Zp[e]||(this.km(),this.ye.S("process_experiences_complete",{ze:this.$e.id,Ge:s}))}else!i&&!e&&(this.km(),this.ye.S("process_experiences_complete",{ze:this.$e.id,Ge:s}))}km(){this.ev(Object.values(this.Zp).map(t=>({id:t?.id,name:t?.name})))}jv(t={}){let{oi:e,Ge:i=!0}=tt(t);e||this.ye.S("snippet.experiences_evaluated",{ze:this.$e.id}),this.$e.cookies.save(),this.pe?.jo||(this.pe.jo={}),this.pe.jo.ni=!0,this.Bv.process({Ge:i})}Av(t){let{ni:e,vn:i=!0}=tt(t);for(let t of e){let e=this.ge.data.ni.find(({id:e})=>String(e)===String(t));if(e)for(let{id:i}of e.Si)this.Lv({experienceId:t,qe:i,vn:!1})}i&&(this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize())}Rv(t){let{ni:e,vn:i=!0}=tt(t);for(let t of e){let e=this.ge.data.ni.find(({id:e})=>String(e)===String(t));if(e)for(let{id:i}of e.Si)this.Nv({experienceId:t,qe:i,vn:!1})}i&&(this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize())}Lv(t){let{experienceId:e,qe:i,vn:s=!0}=tt(t);if(!this.Wp.ni[e])return;let r=this.ge.data.ni.findIndex(({id:t})=>String(t)===String(e));if(-1===r)return;this.pe?.ts?.[e]===i&&delete this.pe.ts[e];let n=this.ge.data.ni[r].Si.findIndex(({id:t})=>String(t)===String(i));-1!==n&&(this.ge.data.ni[r].Si[n].status="stopped",s&&(this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize()))}Nv(t){let{experienceId:e,qe:i,vn:s=!0}=tt(t);if(!this.Wp.ni[e])return;let r=this.ge.data.ni.findIndex(({id:t})=>String(t)===String(e));if(-1===r)return;this.Of.Ue({experienceId:e,qe:i});let n=this.ge.data.ni[r].Si.findIndex(({id:t})=>String(t)===String(i));-1!==n&&(this.ge.data.ni[r].Si[n].status="running",s&&(this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize()))}Tv(t={}){let{oi:e,Ge:i=!0}=tt(t);e||this.ye.S("snippet.goals_evaluated",{ze:this.$e.id}),this.Bv.eh(),this.Xu(),this.$e.cookies.enabled&&i&&this.nm.Zi(),this.intercept({enable:this.$e.cookies.enabled&&i})}Pv(t){let{transactions:e,event:i}=tt(t);if(!this.pe.isDisabled&&P(e)){let t=[],s=this.Bv.Bo(i);s&&t.push(s);let r=this.Bv.Fo("ga");for(let e of r)t.includes(e)||t.push(e);if(t.length)for(let i in e){let{amount:s,productsCount:r,version:n}=e[i];Array.isArray(this.$f.Cf.transactions[i].Mr)||(this.$f.Cf.transactions[i].Mr=[]);for(let e of t)this.$f.Cf.transactions[i].Mr.includes(String(e))||this.Bv.xo({Vn:e,transactionId:i,amount:s,productsCount:r,ko:`ga_v${n}`})&&this.$f.Cf.transactions[i].Mr.push(String(e))}}}qv(t){let{customEvents:e}=tt(t);if(!this.pe.isDisabled)for(let t in e)this.Bv.Go(t)&&delete this.$f.Cf.customEvents[t]}Sm(){let t={};for(let e in this.au.ni){let i=this.Wp.ni[e]?.Ki||[];i.length&&i.every(t=>{let e=this.Wp.Ki[t]?.Zi?.type;return"callback"===e||"dom_element"===e})&&(t[e]=!0)}return t}Vv(t){let{to:e}=tt(t);this.pe.Sg=e,this.pe.isDisabled||(this.$m=!1,this.run())}Uv(t,e){e&&this.ye.S("tracking.blocked",{reason:"network_error",details:e?.message||"Unknown network error"})}Dm({doNotTrack:t,globalPrivacyControl:e}){return t&&1===Number(navigator?.doNotTrack)||1===Number(navigator?.msDoNotTrack)||1===Number(window?.doNotTrack)?this.Wp.ji?.Ei?.Mm:e&&navigator?.globalPrivacyControl?this.Wp.ji?.Ei?.Cm:void 0}check({Mv:t}={Mv:!0}){if(this.pe.isDisabled&&t)return;let e=this.Dm({doNotTrack:!0})||this.Dm({globalPrivacyControl:!0});if(e&&("Worldwide"===e||"EEA ONLY"===e&&(O[this.fe?.Gr?.[X("country")]]||j[this.fe?.Gr?.[X("country")]])||"EU ONLY"===e&&O[this.fe?.Gr?.[X("country")]]))return;let{reedge_codecheck:i,reedge_domain_id:s,_conv_codecheck:r,_conv_domain_id:n}=this.ve.url.query;if(i||r)return void(window.parent[`codefound_${s||n}`]=!0);let{convert_canceloptout:o,noconfirm:h}=this.ve.url.query;o&&(this.$e.cookies.delete("convert_optout"),"1"!==String(h)&&t&&alert(`Congratulations, you are not anymore opt-out for any tracking initiated by Convert.com scripts on ${this.ve.url.object.host} domain.`));let{convert_optout:a,noconfirm:c}=this.ve.url.query;if(a)return this.$e.cookies.set("convert_optout",1,15768e4),void("1"!==String(c)&&t&&alert(`You've been opted out for any tracking initiated by Convert.com scripts on ${this.ve.url.object.host} domain.\nIf you want to cancel the opt-out, just clear your browser's cookies or follow the instructions at http://www.convert.com/opt-out`));let l=this.$e.cookies.get("convert_optout");if("1"!==String(l))return!(!this.$e.domain||window.convertcom_insideApp)||void 0;this.$e.cookies.set("convert_optout",1,15768e4)}Em(){this.ev?.([]),this.ke.Ru()}async run({config:t,nv:e,ov:i}={}){if(P(t)){let e=this.Qp(t);if(e?.xh!==this.Wp.xh||e?.ji?.id!==this.Wp.ji.id)return this.pe.isDisabled=!0,this.Em(),void this.me.log({error:{accountId:t?.xh,projectId:t?.ji?.id}},{from:"hijackedConfig"});this.Jp(e),this.tv("data",this.ge.data)}if(!this.check())return this.pe.isDisabled=!0,void this.Em();if(this.fe?.bc&&!this.Fp&&this.Om(),this.ke.reset({Pu:this.Fp}),i&&this.jm)return void(this.jm=!1);if(this.Fp=!1,this.ve.process(),!this.pe?.ui||e){let t=e?{}:this.Sm();et(this.au,Lt.kn()),et(this.Kp,Lt.kn()),this.$e.Vr=t,this.$e.qr={}}if(e?(this.$e.cookies.deleteData("_conv_s"),this.$e.cookies.deleteData("_conv_v"),this.$e.cookies.save(),this.$e.process()):this.$e.process(this.Dv.Sr()),!this.$e?.id)return void this.Em();if(this.xv(),this.pe?.ui&&this.pe?.jn&&!this.Am){let t=this.gm();if(!t)return;{let[[e,i]]=Object.entries(t);if(!F(e)||!F(i))return;if(!this.Wp.ni?.[e]){let{domain:t,version:i="v0"}=this.pe?.Nh||{},s="https://cdn-4.convertexperiments.com/api/v1/config-js";t&&"v0"!==i&&(s=s.replace("cdn-4.convertexperiments.com",t));let r=`${s}/${this.Wp.xh}/${this.Wp.ji.id}?exp=${e}&_conv_low_cache=true`;try{let t=await fetch(r).then(t=>t.text()),i=tt(Function(`${t} return convertConfig;`)()),s=i?.ni?.find(t=>String(t.id)===String(e));if(s){this.ge.data.ni.push(s);for(let t of i?.Ki||[])this.ge.data.Ki.some(e=>String(e.id)===String(t.id))||this.ge.data.Ki.push(t);for(let t of i?.xd||[])this.ge.data.xd.some(e=>String(e.id)===String(t.id))||this.ge.data.xd.push(t);for(let t of i?.Mr||[])this.ge.data.Mr.some(e=>String(e.id)===String(t.id))||this.ge.data.Mr.push(t);this.Jp(this.Qp(this.ge.data))}}catch{}}this.Am=!0}}(this.ke.Ku()||e)&&this.ke.restart(),this.fe?.ze&&(this.$e.id=this.fe.ze,this.$e.Rr=!0,this.$e.Lr=!0);let{_conv_vid:s}=this.ve.url.query;s&&(this.$e.id=s,this.$e.Rr=!0,this.$e.Nr=!0),!this.$e.cookies.test()&&!this.$e.Rr&&(this.ye.S("tracking.blocked",{reason:"cookies_blocked"}),this.Vs({Rm:!1},{Lm:!0})),e||(this.$e.cookies.hr("_conv_v","pv"),this.$e.cookies.hr("_conv_s","pv"),this.$e.gn()),this.Nm(),P(this.fe?.Tm)&&this.Pm(this.fe.Tm),this.Wp.ji.qm&&this.Vm(),this.$e.Cs&&(this.$e.Cs=!1,this.$e.Tr=!0),this.$e.Nr&&this.Um(),this.$e.cookies.save(),this.$e.cookies.verify()||this.$e.cookies.setEnabled(!1),this.setSignals(),this.pe.pm?this.ev?.([]):(this.Se.ta(),this.Br.da(this.$e.id,this.Se.Vh()),this.Se.process(),this.Bm(),this.Zp={},this.Ov(),this.$e.cookies.save(),this.Wp.ji?.Ei?.ff&&this.cu.process(),(()=>{this.Xp.abort(),this.Xp=new AbortController})(),mt(()=>{try{this.$f.zv.Wf()}catch({}){}setTimeout(()=>{let t=this.ge.data.Mr.find(t=>"decrease-bouncerate"===t?.key);t&&this.Bv.Zi({Vn:t.id})},1e4)},this.Xp.signal))}Vm(){this.jm=!0,this.ke.Ms({code:this.Wp.ji.qm})}Fm(){let t=this.Wp.ji.Ei?.Ci||[];return!(this.pe?.Dg||this.fe?.ze||P(this.fe?.Tm)||!t.length)}Nm(){if(!this.Fm())return;let t=this.ge.data.ni.filter(({id:t})=>this.Of.Di({experienceId:t})&&(this.$e.Nr||this.$e.Tr||!this.Of.Ii({experienceId:t}))).map(({id:t})=>t);t.length&&this.Of.Ai(t)}Um(){this.Fm()&&this.zm()}zm(){this.Gm&&this.Gm.abort(),this.Gm=new AbortController;let{domain:t,version:e="v0"}=this.pe?.Nh||{},i="https://cdn-4.convertexperiments.com/api/v1/visitor-data";t&&"v0"!==e&&(i=i.replace("cdn-4.convertexperiments.com",t)),fetch(`${i}/${this.Wp.xh}/${this.Wp.ji.id}/${this.$e.id}`,{signal:this.Gm.signal}).then(t=>t.json()).then((t={})=>this.Pm(t)).catch(({})=>{})}Pm(t){this.$e.bi=P(t?.data||{});let e={...t?.default||{},...t?.data||{}};et(convertPlaceholders,e);let i=Object.entries(e).map(([t,e])=>({key:t,value:String(e)}));if(!i.length)return;this.ke.tf(i),this.Of.Ri();let{Hm:s=[]}=this.Wp.ji.Ei;s.length&&!this.$m&&(this.Vm(),this.$m=!0)}Bm({Wm:t}={}){let e=this.Of.ci();if(P(e)){let i=Object.keys(e).map(t=>this.Wp.ni[t]).filter(t=>!!t);this.Of.process({ni:i}),t||this.Qm()}}Qm(){try{let t=this.we.get("conv_split_referrer");t?.timestamp>Date.now()&&t?.data&&(window?.gtag?window.gtag("set","page_referrer",t.data):this.$f.Cf.gtag("set","page_referrer",t.data))}catch({}){}}lv(t={}){if(this.pe.ui)return;this.pe.ui=!0;let{ws:e,Jm:i,Km:s=!0}=tt(t);if(this.pe.dm=i,this.pe.es=s,this.we.pn(sessionStorage),this.fe.Pl=!!e,this.we.set("conv_qa_setting",{ws:e,Jm:i,Km:s}),s){this.Zm=this.Zm||it(this.ge.data);for(let t of this.ge.data.ni)t.xd=[];this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize()}}dv(){this.pe.ui&&(this.pe.ui=!1,this.pe.dm=this.pe?.jn,this.pe.es=this.pe?.jn,this.we.delete("disabled_experiences"),this.we.delete("enabled_experiences"),this.we.delete("disabled_variations"),this.we.delete("enabled_variations"),this.we.pn(localStorage),this.fe.Pl=!this.$v,this.Zm&&(this.ge.data=it(this.Zm),this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize(),this.Zm=null))}Ym(){return parseFloat(String(this.Up||"").split("_")[0].replace("v",""))}iv({Xm:t}={}){let e={ni:{}};for(let t in this.$e.ni){if(yt(this.$e.ni[t].v))continue;let i=String(this.$e.ni[t].v),s=this.Wp.ni[t]?.Si?.[i]?.name;e.ni[t]={variation_name:s,Ds:s,ks:i,qe:i,Mr:this.$e.ni[t].g||{}}}return t?e:Y(e)}Iv(t,{bv:e}={bv:[]}){let i;if(P(t),Array.isArray(t)){let[e,...s]=t;e&&(this.co.enqueue({what:e,params:s}),i=e)}else if(t){let e="what"in t?t.what:null;e&&(this.co.enqueue(t),i=e)}e.includes(i)||this.Xu({bv:e})}Xu({bv:t}={bv:[]}){if(!this.pe?.ai)for(let e of this.co.clone){let{what:i,params:s,logLevel:r=2}=e;try{if(t.includes(String(i)))continue;if(this.co.remove(e),"function"==typeof i)i();else if("string"==typeof i)if("addListener"===i){if(!P(s))continue;let{event:t,handler:e}=s||{};if("string"!=typeof t||"function"!=typeof e)continue;this.ye.on(t,e)}else"function"!=typeof this.t_(i)||(Array.isArray(s)?this.t_(i).apply(this,tt(s)):this.t_(i)(tt(s)))}catch({message:t,stack:e}){if(this.pe?.ai)continue;if(this.fe?.bc){let r={data:{type:0,what:String(i),params:s,stack:e,message:t}};ee(r),this.ye.S("signal.detected",r)}this.me.log({error:{message:t,stack:e,what:String(i),params:s}},{from:"queueError"})}}}tv(t,e){let i=()=>this.Wp?.ji?.Ei?.qf;Object.defineProperty(window.convert,X(t,!0),{get:()=>Y(tt(st("function"==typeof e?e():e,{Jt:i()}),!0)),configurable:!0,enumerable:!0})}t_(t){return this._e[X(t)]}intercept({enable:t}){if(!this.pe?.ui&&this.$f.Cf.Ef())try{this.pe.rp?(this.$f.Cf.ep=t,t&&this.$f.Cf.up()):this.$f.Cf.intercept({enable:t})}catch({}){}}async setSignals(){if(!this.fe?.bc)return;let t="convert-signals";if(!document.getElementById(t))try{let e=(()=>{let t=document.currentScript.src,e=document.createElement("a");return e.href=t,e.host})(),i=((t={})=>{let{query:e={},hash:i={}}=t||{};return!(!e?.visa_h&&!i?.visa_h||!e?.visa_d&&!i?.visa_d)})(this.ve.url),{domain:s,version:r="v0"}=this.pe?.Nh||{},n="https://cdn-4.convertexperiments.com/api/v1/project-optional-settings";s&&"v0"!==r&&(n=n.replace("cdn-4.convertexperiments.com",s));let{e_:{enabled:o,i_:h,s_:a}={}}=await fetch(`${n}/${this.Wp.xh}/${this.Wp.ji.id}`).then(t=>t.json()).then(tt);if(!o)return;if(!(i&&a||this.nd.ul({1:h},this.$e.id)?.qe))return;await this.Om();let c=/^\d+\.\d+\.\d+$/.test(String(this.Up))?`/v-${this.Up}`:"";await pt({url:`//${e}/static/v1${c}/signals.observer.min.js`,attributes:{id:t}})}catch({}){}}async Om(){return this.Bp||(this.Bp=(async()=>{let t=await ie({key:1,store:"config"}),e={sn:this.$e.sn,ze:this.$e.id,accountId:this.Wp.xh,projectId:this.Wp.ji.id,Nh:this.pe.Nh?.domain,r_:this.pe.Nh?.version,n_:this.Wp.ji.Ei.Sf?.e_?.s_,browser:this.ve.zr.browser,Ki:Object.keys(this.Zp),url:this.ve.url.href,o_:(i=this.Wp.ni,Object.keys(i||{}).filter(t=>!(t=>{let e=t?.e_;return!e||"object"!=typeof e||!1!==e.h_})(i[t])))};var i;t?await se({key:1,data:e,store:"config"}):await ee({key:1,data:e,store:"config"}),this.Bp=null})()),this.Bp}Vs(t={},{Lm:e}={}){if(this.pe.isDisabled)return;let i=!("Rm"in t)||"boolean"!=typeof t.Rm||t.Rm;this.pe.pm=!i,this.fe.bc=!(!i||!this.zp),this.ge.ql.Pl=!1,this.pe.qh=!1,this.$e.cookies.setEnabled(!1),this.we.setEnabled(!1),this.Ah.Wl(),this.pe.pm&&this.ke.Ru(),e||this.ye.S("tracking.blocked",{reason:"cookies_consent"})}hv(){if(!this.pe.isDisabled){this.Bm({Wm:!0}),this.ge.ql.Pl=!this.$v,this.pe.qh=!this.$v,this.$e.cookies.setEnabled(!0),this.$e.cookies.save(),this.we.setEnabled(!0),this.we.set(),this.Ah.ws();for(let t of this.me.Lh)this.me.log(t,{cookies:this.$e.cookies,request:this.ve,from:"trackRequest",visitor:this.$e});this.me.Lh=[],this.pe.pm?(this.pe.pm=!1,this.fe.bc=this.zp,this.run()):(this.nm.Zi(),this.intercept({enable:!0}))}}setParameters(t){P(t)&&(et(this.fe,{...this.fe,...t}),"Cu"in t&&(this.ke.Mu=t.Cu),"a_"in t&&(this.ke.kg=t.a_),"c_"in t&&(this.ke.gg=t.c_),"Is"in t&&(this.Sl=this.ge.Is=t.Is),"logLevel"in t&&(Ke.Op(t.logLevel),this.Gp=Ke.level,this._=new zt(Ke,this.Gp)),this.ge.ql.Pl=!("Pl"in this.fe)||this.fe.Pl)}av({Lf:t,l_:e}){this.pe.Tf[X(t)]=X(e)}cv(t){let{locationId:e,Ge:i=!0,ei:s}=tt(t),r=this.ge.data.Ki.find(({id:t})=>String(t)===String(e));r&&this.Im({bm:r,locationId:e,Ge:i,ei:s})}xm({bm:t,locationId:e,experienceId:i,Jg:s,Ge:r=!0,ei:n}){if(!e)return;if(this.Zp[e])P(s)&&(s.isActive=!0);else if(!this.pe?.dm){let[r]=this.be.yd(this.$e.id.toString(),[t],{gd:this.Ie.getData({segments:this.Se,visitor:this.$e,experienceId:i,locationId:e}),Id:"id",Nd:!0});if(!r||Object.values(k).includes(r))return;this.Zp[e]=r,this.fe?.bc&&this.Om(),P(s)&&(s.isActive=!0)}let o=this.d_([this.Wp.Ki[e]]).filter(({id:t})=>String(t)===String(i)||!this.pe.Wu[t]);if(o.length){for(let{id:t}of o)this.pe.Wu[t]=!0,n&&this.$e.cookies.enabled&&r&&this.nm.Zi({experienceId:t});this.Of.process({ni:o,Ge:r})}}d_(t){return this.ge.data.ni.filter(({Ki:i})=>e.call(this,t,i));function e(t,e){let i=new Set(t.map(t=>t.id));for(let t of e)if(i.has(t))return!0;return!1}}isDisabled(){return this.pe.isDisabled}disable(){this.pe.isDisabled=!0,this.destroy()}destroy(){document.querySelector("head .convertcomcss")?.remove(),this.ke?.destroy?.(),this.$f?.Cf?.stop?.(),this.nm?.wh?.(),this.cu?.wh?.(),this.Sv?.wh?.(),this.ye?.C?.("get_additional_data"),this.ye?.C?.("save_referrer"),this.ye?.C?.("process_experiences_complete"),this.ye?.C?.("process_goals_complete"),this.ye?.C?.("convert.com_need_more_data"),this.ye?.C?.("convert.com_no_data_found"),this.ye?.C?.("goal.revenue_intercepted"),this.ye?.C?.("goal.custom_event_intercepted"),this.ye?.C?.("url.changed"),this.ye?.C?.("api.queue.released"),this.kv=null}async ready(){return await this.kv,new Promise(t=>t())}sv({ze:t}){this.pe.isDisabled||t&&(this.$e.Nr||(this.$e.id=t,this.$e.Rr=!0,this.$e.Cs=!0,this.Um(),this.$e.cookies.save()))}mv(){if(!this.pe.isDisabled)return tt({Gr:this.$e.Gr,system:this.ve.zr,u_:{un:this.$e.un}},!0)}g_({experienceId:t}){if(!this.$e.qr[t])return[];let e=[];for(let i in this.$e.qr[t])e.push({Vn:i,f_:this.$e.qr[t][i],timestamp:this.au.Dr[t]?.[i]});return e.sort((t,e)=>t.timestamp-e.timestamp)}fv(){if(this.pe.isDisabled)return;let t=[],e=this.iv({Xm:!0});for(let i in e.ni)t.push({experienceId:i,qe:e.ni[i].qe,Yi:!1,Mr:Object.keys(e.ni[i].Mr).map(t=>({Vn:t,f_:!1}))});let i=this.vv({Xm:!0});return i.qi=T(i.qi,t),tt({qi:t,segments:this.Se.Vh(),ze:this.$e.id},!0)}vv({Xm:t}={}){if(this.pe.isDisabled)return;let e=[];for(let t in this.au.ni)e.push({experienceId:t,qe:this.au.ni[t].N.id,Yi:this.au.ni[t].Yi,Mr:this.g_({experienceId:t})});let i={qi:e,segments:this.Se.Vh(),ze:this.$e.id};return t?i:tt(i,!0)}_v(t){if(!this.pe.isDisabled)return this.ve.url.query[t]}};(async()=>{if(typeof convertError<"u")console.error("Convert Error:",convertError);else try{let t=Ye.yv(),e=t||convertConfig,i=new Ye({config:e,data:convertData});(async()=>{await i.run()})(),t&&i.wv()}catch({message:t,stack:e}){String(t).toLowerCase().includes("aborting execution")?console.warn("Convert:",t):console.error("Convert:",e||t),document.querySelector(`style#${D}`)?.remove?.();try{(new Gt).log({error:{message:t,stack:e}},{from:"generalError"})}catch({message:t,stack:e}){console.trace("Convert:",e||t)}document.querySelector(`style#${D}`)?.remove?.();try{(new Gt).log({error:{message:t,stack:e}},{from:"generalError"})}catch({message:t,stack:e}){console.trace("Convert:",e||t)}}})()})();
})();

{"account_id":10007679,"project_id":10007714,"visitor_insights":{"enabled":false,"sampling_rate":5,"tracking_id":null}}