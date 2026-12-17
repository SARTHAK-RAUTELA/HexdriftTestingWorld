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
generatedAt: '2026-12-15T04:56:39.877Z'
});
const convertConfig = {"account_id":"1003415","project":{"id":"1003290","name":"Project #1003290","type":"web","utc_offset":"-18000","domains":[{"tld":"winkbeds.com","hosts":["winkbeds.com"]}],"global_javascript":function(convertContext){ 
//Cro Mode (QA Test cookie)
(function () {
    //  console.log("CRo QA test cookie")
    // Utility Functions
    function setCookie(name, value, options = {}) {
        let {
            duration,
            domain,
            sameSite = 'Lax'
        } = options;
        domain = domain || window.location.hostname.split('.').slice(-2).join('.');
        let expires = '';
        if (duration) {
            let date = new Date();
            date.setTime(date.getTime() + (duration * 60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = `${name}=${value}; Path=/; Domain=${domain}; SameSite=${sameSite}${expires}`;
    }

    function getCookie(name) {
        let nameEQ = name + "=";
        let ca = document.cookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) == ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    }
    // Extract QA mode logic
    function enableQAMode(mode) {
        if (mode === 'qa') {
            console.log(`CRO Mode enabled: ${mode}`);
            setCookie('cro_mode', mode, {
                duration: 1
            });
        } else {
            //console.log('CRO Mode disabled');
            setCookie('cro_mode', '', {
                duration: -1
            });
        }
    }
    // Initialize CRO Mode
    function initCROMode() {
        const urlParams = new URLSearchParams(window.location.search);
        let mode = urlParams.get('cro_mode') || getCookie('cro_mode');
        if (mode === 'qa') {
            enableQAMode(mode);
            //console.log("QA Mode Active");
            // Place any QA mode specific logic here
        } else {
            enableQAMode('');
        }
    }
    initCROMode();
})();
//Cro Mode (QA Test cookie) code ends
var url_parts_to_exclude = ['#shopify-section-shop-faqs', '#firmness', '#'];
// This checks if the URL has changed every second, and if it has it triggers the polling
var old_url = location.href;
var old_url = location.href;
setInterval(function () {
    // console.log('old_url:'+ old_url + ' location.href' + location.href);
    //if (location.href != old_url && !urlContainsAnyExcludedParts(location.href, url_parts_to_exclude)) {
    if (location.href != old_url) {
        // console.log('exec poll');
        _conv_q = _conv_q || [];
        _conv_q.push(["run", "true"]);
        old_url = location.href;
    }
}, 500);

function urlContainsAnyExcludedParts(url, excludeParts) {
    return (convert.currentData.experiments[100337067] !== undefined && excludeParts.some(part => url.includes(part)));
}
// Ensure the DOM is fully loaded before running the script
document.addEventListener("DOMContentLoaded", function () {
    var bodyElement = document.querySelector("body");
    if (bodyElement) {
        // Always remove the class first if it exists
        bodyElement.classList.remove("Class_WIN63");
        if ((window.location.href.includes("https://www.winkbeds.com/") &&
            window.location.pathname === "/pages/shop-winkbed") ||
            window.location.href.includes("/checkouts/")) {
            // Add class if condition is met
            bodyElement.classList.add("Class_WIN63");
        }
    }
});
//CRE tests custom activation
(function () {
    try {
        //  console.log("inside the global Code")
        /* main variables */
        var debug = 0;
        //wait for element
        function waitForElement(selector, trigger) {
            var interval = setInterval(function () {
                if (document && document.querySelector(selector) && document.querySelectorAll(selector).length > 0) {
                    clearInterval(interval);
                    trigger();
                }
            }, 50);
            setTimeout(function () {
                clearInterval(interval);
            }, 15000);
        }
        // live click event
        function live(selector, event, callback, context) {
            /****Helper Functions****/
            // helper for enabling IE 8 event bindings
            function addEvent(el, type, handler) {
                if (el.attachEvent) el.attachEvent("on" + type, handler);
                else el.addEventListener(type, handler);
            }
            // matches polyfill
            this && this.Element &&
                (function (ElementPrototype) {
                    ElementPrototype.matches =
                        ElementPrototype.matches ||
                        ElementPrototype.matchesSelector ||
                        ElementPrototype.webkitMatchesSelector ||
                        ElementPrototype.msMatchesSelector ||
                        function (selector) {
                            var node = this,
                                nodes = (
                                    node.parentNode || node.document
                                ).querySelectorAll(selector),
                                i = -1;
                            while (nodes[++i] && nodes[i] != node);
                            return !!nodes[i];
                        };
                })(Element.prototype);
            // live binding helper using matchesSelector
            function live(selector, event, callback, context) {
                addEvent(context || document, event, function (e) {
                    var found,
                        el = e.target || e.srcElement;
                    while (
                        el &&
                        el.matches &&
                        el !== context &&
                        !(found = el.matches(selector))
                    )
                        el = el.parentElement;
                    if (found) callback.call(el, e);
                });
            }
            live(selector, event, callback, context);
        }

        function eventhandlert5goal() {
            // click on pdp btn atc
            // add & remove success massage
            live('.button.button--outline', 'click', function () {
                const controlatcbtn = this.closest('.pop-cart__accessory ').querySelector('img').getAttribute('alt');
                if (controlatcbtn === 'Adjustable Winkbase 2.0') {
                    window._conv_q = window._conv_q || [];
                    _conv_q.push(["triggerConversion", "100324531"]);
                    //console.log('this is : TAKE YOUR COMFORT TO THE NEXT LEVEL WITH THE ADJUSTABLE WINKBASE 2.0™');
                } else if (controlatcbtn === 'Platform Foundation') {
                    window._conv_q = window._conv_q || [];
                    _conv_q.push(["triggerConversion", "100324532"]);
                    // console.log('this is : PLATFORM FOUNDATION');
                } else if (controlatcbtn === 'Heavy Duty Bed Frame') {
                    //console.log('this is : HEAVY DUTY BED FRAME');
                    window._conv_q = window._conv_q || [];
                    _conv_q.push(["triggerConversion", "100324533"]);
                } else if (controlatcbtn === 'DreamCool Mattress Protector') {
                    window._conv_q = window._conv_q || [];
                    _conv_q.push(["triggerConversion", "100324529"]);
                    // console.log('this is: DreamSmart Mattress Protector');
                } else if (controlatcbtn === '100% Long Staple Cotton Sheets') {
                    window._conv_q = window._conv_q || [];
                    _conv_q.push(["triggerConversion", "100324530"]);
                    // console.log('this is :100% Fine Combed Cotton Sheet Set');
                }
            })
        }
        //WIN74 - Checkout - Information Page Manual Activation
        // var isTestAlreadyActivatedtest_74 = false;
        document.addEventListener("DOMContentLoaded", function () {
            if (window.location.href.includes("https://www.winkbeds.com/") &&
                window.location.href.includes("/checkouts/")) {
                // console.log("URL matches conditions for the experiment.");
                waitForElement(".order-summary__section__content .total-savings-area,.order-summary__section__content [data-product-type='Mattress']", function () {
                    // console.log("waitForElement callback executed.");
                    const totalSavingsArea = document.querySelector(".total-savings-area");
                    const mattressProduct = document.querySelector('[data-product-type="Mattress"]');
                    //   console.log("totalSavingsArea:", totalSavingsArea);
                    //   console.log("mattressProduct:", mattressProduct);
                    if (totalSavingsArea && mattressProduct) {
                        // console.log("Both elements found. Activating test.");
                        window.test_74Experiment = 1;
                        window._conv_q = window._conv_q || [];
                        window._conv_q.push(["executeExperiment", "100341850"]);
                        // console.log("Test_Activatedtest_74");
                    } else {
                        console.log("Required elements not found. Test not activated.");
                    }
                }, 50, 15000);
            }
        });
        var currentUrl = window.location.href;
        var isTestAlreadyActivatedtest_24 = false;
        var isTestAlreadyActivatedtest_39 = false;
        //test_05 activation
        waitForElement(".order-form__add.button", function () {
            if (!isTestAlreadyActivatedtest_24 && currentUrl.includes("https://www.winkbeds.com/pages/shop-winkbed")) {
                // setTimeout(function() {
                live('div.order-form__add.button', 'click', function () {
                    isTestAlreadyActivatedtest_24 = true; // Assuming you meant 07 based on the condition
                    window.test_24Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100339062"]);
                    // console.log("Test 05 activated");
                });
                // }, 1500);
            }
            // Check class already added in body or not
            if (document.body && !document.body.classList.contains("cre-t-5goalActivated")) {
                document.body.classList.add("cre-t-5goalActivated");
                eventhandlert5goal();
            }
            // Run your desired test actions here
        }, 50, 15000)
        //If session MattressSpecifications
        if (window.location.pathname == "/pages/faq") {
            // Set a 4-second timeout
            setTimeout(function () {
                waitForElement("#faq-content .faq__cat", function () {
                    if (sessionStorage.getItem("MattressSpecifications")) {
                        document.querySelectorAll("#faq-content .faq__cat").forEach(function (ele) {
                            if (ele.innerText === 'MATTRESS SPECIFICATIONS') {
                                ele.click();
                            }
                        });
                    } else if (sessionStorage.getItem("Warranty")) {
                        document.querySelectorAll("#faq-content .faq__cat").forEach(function (ele) {
                            if (ele.innerText === 'WARRANTY') {
                                ele.click();
                            }
                        });
                    }
                }, 50, 15000);
            }, 2000); // 4 seconds in milliseconds
        }
        // First step in the checkout process (Test_78)
        // Initialize the variable to track if the test has been triggered
        var testTriggered = false;
        if (window.location.href.includes("https://www.winkbeds.com/") &&
            window.location.href.includes("/checkouts/")) {
            waitForElement(".step__footer__previous-link .step__footer__previous-link-content", function () {
                // Check if the test has already been triggered
                if (testTriggered == false &&
                    document.querySelector(".step__footer__previous-link .step__footer__previous-link-content").innerText.toLowerCase() == 'return to cart') {
                    window.test_78Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100342494"]);
                    console.log("Test_Activated_78");
                    // Set the variable to true to indicate the test has been triggered
                    testTriggered = true;
                } else {
                    console.log("Required elements not found or test already activated. Test 78 not activated.");
                }
            }, 50, 15000);
        }

        //___________________
        //test_124 activation
        var isTestAlreadyActivatedtest_124 = false;
        if (window.location.href.includes("https://www.winkbeds.com/")) {
            live("#shopify-section-header-menu-mattresses .menu-link.menu-bar-link", "click", function () {
                if (!isTestAlreadyActivatedtest_124) {
                    isTestAlreadyActivatedtest_124 = true; // Assuming you meant 07 based on the condition
                    window.test_124Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100345580"]);
                    //   console.log("Test 124 activated");
                }
            });
        }

        //test_146 activation

        var isTestAlreadyActivatedtest_146 = false;
        if (window.location.href.includes("https://www.winkbeds.com/")) {
            live(".site-header--winkFocused .patty-melt.nav-toggle", "click", function () {
                if (!isTestAlreadyActivatedtest_146) {
                    isTestAlreadyActivatedtest_146 = true;
                    window.test_146Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    //    window._conv_q.push(["executeExperiment", "100346551"]);
                    window._conv_q.push(["executeExperiment", "100346880"]);
                    //    console.log("Test 146 activated");
                }
            });
        }

        //test_160 activation

        var isTestAlreadyActivatedtest_160 = false;
        if (window.location.href.includes("https://www.winkbeds.com/")) {
            live(".site-header--winkFocused .patty-melt.nav-toggle", "click", function () {
                if (!isTestAlreadyActivatedtest_160) {
                    isTestAlreadyActivatedtest_160 = true;
                    window.test_160Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100347235"]);
                    //    console.log("Test 160 activated");
                }
            });
        }



    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();



// Track Vimeo Video Play
function waitForElement(selector, callback) {
    var interval = setInterval(function () {
        var element = document.querySelector(selector);
        if (element) {
            clearInterval(interval);
            callback(element);
        }
    }, 100);
    // Clear interval after 10 seconds if the element is not found
    setTimeout(function () {
        clearInterval(interval);
    }, 15000);
}
// Function to dynamically load the Vimeo Player API if it's not already present
function loadVimeoPlayerApi(callback) {
    if (typeof Vimeo !== 'undefined') {
        callback();
    } else {
        var script = document.createElement('script');
        script.src = 'https://player.vimeo.com/api/player.js';
        script.onload = function () {
            callback();
        };
        document.head.appendChild(script);
    }
}
// Function to setup play event tracking for the specific Vimeo video
function setupVimeoVideoTracking() {
    // Target the specific iframe by its source URL or any other distinguishing attribute
    var iframe = document.querySelector(
        'iframe[title="WinkBeds 120-Night Risk-Free Trial"]',
    );
    if (iframe) {
        trackVimeoVideoPlayEvent(iframe);
    }
}
// Function to track the play event for the Vimeo video
function trackVimeoVideoPlayEvent(iframe) {
    loadVimeoPlayerApi(function () {
        window.player = new Vimeo.Player(iframe);
        player.on('play', function () {
            // Place your event tracking code here. Example:
            window._conv_q = window._conv_q || [];
            window._conv_q.push(['triggerConversion', '100326996']);
        });
    });
}
waitForElement(
    'iframe[title="WinkBeds 120-Night Risk-Free Trial"]',
    setupVimeoVideoTracking,
);

// test 116
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "cre-t-116-global-activation";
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
                waitForElement: function (
                    selector,
                    trigger,
                    delayInterval,
                    delayTimeout
                ) {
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

        function mutationCheck() {
            // Create a MutationObserver to monitor changes in the DOM
            var observer = new MutationObserver(function (mutationsList) {
                mutationsList.forEach(function (mutation) {
                    if (mutation.type === 'childList') {
                        for (var i = 0; i < mutation.addedNodes.length; i++) {
                            var node = mutation.addedNodes[i];
                            if (node.id === 'extend-offers-modal-iframe') {
                                window.creT116TestActivated = 1;
                                window._conv_q = window._conv_q || [];
                                window._conv_q.push(["executeExperiment", "100344660"]);
                                console.log('creTest116Activated by mutation');
                                //observer.disconnect();
                                return;
                            }
                        }
                    }
                });
            });
            // Observe the body element for changes
            observer.observe(document.body, {
                childList: true, // Monitor for addition/removal of child nodes
                subtree: true // Monitor the entire subtree of the body
            });
        }
        /* Variation Init */
        function init() {
            if (window.location.pathname === '/pages/shop-winkbed') {
                if (!window.creT116MutationCheck) {
                    mutationCheck();
                    window.creT116MutationCheck = true;
                }
            }
        }
        /* Initialise variation */
        helper.waitForElement("body", init, 50, 15000);
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();

// Test 108
(function () {
    try {
        /* main variables */
        var debug = 1;

        function checkCookie(cookieName) {
            // Get all cookies
            const cookies = document.cookie.split(';');
            // Loop through each cookie
            for (let cookie of cookies) {
                // Trim whitespace and check if the cookie starts with the specified name
                if (cookie.trim().startsWith(`${cookieName}=`)) {
                    return true;
                }
            }
            return false;
        }
        if (window.location.href.includes('https://www.winkbeds.com/') && window.location.pathname == '/' && !checkCookie('CRE-108')) {
            // activate test here
            window.test_108Experiment = 1;
            window._conv_q = window._conv_q || [];
            window._conv_q.push(['executeExperiment', '100344664']);
            console.log("cre test 108 activated");
        }
        document.cookie = 'CRE-108=True; path=/; SameSite=Strict;';
    } catch (e) {
        if (debug) console.log(e, "error in Test Activation of winkbeds 108");
    }
})();

// Test 114
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "winkBedsTest114CustomActivation";

        function waitForElement(selector, trigger) {
            var interval = setInterval(function () {
                if (
                    document &&
                    document.querySelector(selector) &&
                    document.querySelectorAll(selector).length > 0
                ) {
                    clearInterval(interval);
                    trigger();
                }
            }, 50);
            setTimeout(function () {
                clearInterval(interval);
            }, 15000);
        }

        // WIN114 - Scroll to any review (goal code)
        function fireGoalCode() {
            window._conv_q = window._conv_q || [];
            _conv_q.push(["triggerConversion", "100329757"]);
        }

        function activateExperiment() {
            window.test_114_Experiment = 1;
            window._conv_q = window._conv_q || [];
            //    window._conv_q.push(['executeExperiment', '100344679']);
            window._conv_q.push(['executeExperiment', '100344982']);
            console.log("test 114 activate")
        }

        function init() {
            // Create an IntersectionObserver instance
            var observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        if (!window.experiment114AlreadyActivated) {
                            window.experiment114AlreadyActivated = true;
                            activateExperiment()
                            fireGoalCode()
                        }

                        // You can stop observing once the element is detected
                        observer.disconnect();
                    }
                });
            }, {
                threshold: 0.1 // Trigger when 10% of the element is visible
            });

            var reviewSection = document.querySelector("#shopify-section-testimonials");
            if (reviewSection) {
                if (!window.observerAddedT114) {
                    window.observerAddedT114 = true;
                    observer.observe(reviewSection);
                }
            }
        }

        // Start observing the target element
        if (window.location.href.includes('https://www.winkbeds.com') && window.location.pathname == "/pages/shop-winkbed") {
            waitForElement("#shopify-section-testimonials", init)
        }

    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();

//The below code has been added for the test WIN98
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "win 98  utm check";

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


        function setBmCookie(key) {
            document.cookie = `${key}=true; path=/`;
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


        /* Variation Init */
        function init() {
            var getLocation = window.location.href;

            // Check for WinkBeds Retargeting Campaign
            if (
                getLocation.includes("https://www.winkbeds.com") &&
                (getLocation.includes("utm_campaign=6309003126979") || getLocation.includes("utm_campaign=6589169058779"))
            ) {
                if (getCookie("WinkBeds_Prospecting") !== 'true') {
                    setBmCookie("WinkBeds_Retargeting");
                }
            }
            // Check for WinkBeds Prospecting Campaign
            else if (
                getLocation.includes("utm_campaign=6309000606779") ||
                getLocation.includes("utm_campaign=6589130475179")
            ) {
                if (getCookie("WinkBeds_Retargeting") !== 'true') {
                    setBmCookie("WinkBeds_Prospecting");
                }
            }
        }


        /* Initialise variation */
        helper.waitForElement("body", init, 50, 15000);
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();

//win 133 redirect test
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "manual-trigger-133";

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

        // Cookie helpers
        function setSessionCookie(name, value) {
            document.cookie = name + "=" + value + "; path=/";
        }

        function getCookie(name) {
            var match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
            return match ? match[2] : null;
        }

        function shouldRedirect() {
            var isHome = window.location.pathname === "/";
            var hasNoCookie = !getCookie("redirectedToShop");
            var isDirect = document.referrer === "" || !document.referrer.includes("winkbeds.com");

            return isHome && hasNoCookie && isDirect;
        }

        function init() {
            if (shouldRedirect()) {
                helper.log("Redirecting to shop page...");
                setSessionCookie("redirectedToShop", "true");
                if (!window.experiment133AlreadyActivated) {
                    window.experiment133AlreadyActivated = true;
                    console.log("Test 133 activated");
                    window.test_133_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    //    window._conv_q.push(['executeExperiment', '100346081']);
                    window._conv_q.push(['executeExperiment', '100346270']);
                }
            }
        }


        //initialize
        init();

    } catch (e) {
        if (debug) console.log(e, "error in Test " + variation_name);
    }
})();

// WIN 158
(function () {
    try {
        const debug = 1;
        const variation_name = "cre-t-win158";

        // Respect timed popup logic
        const hasSeenTimedModal = sessionStorage.getItem("hasSeenTimedModal") === "true";
        const exitPopupTriggered = sessionStorage.getItem("exit_popup_shown") === "true";

        // Don't trigger exit intent if timed popup already shown or exit popup already triggered
        if (hasSeenTimedModal || exitPopupTriggered) {
            if (debug) console.log("Skipping exit intent: hasSeenTimedModal OR already shown");
            return;
        }

        const options = {
            isActive: false,
        };

        function createExitIntent(userOptions = {}) {
            const DEFAULT_CONFIG = {
                scrollSensitivity: 0.3,
                scrollVelocityThreshold: 1.5,
                veolocityFeature: true,
                inactivityTimeout: 15000,
                fireOnce: true,
                callback: () => { },
                conditions: {
                    mouseLeave: window.innerWidth >= 768,
                    scrollUp: window.innerWidth < 768,
                    inactivity: false,
                },
            };

            const VALIDATION_RULES = {
                scrollSensitivity: {
                    min: 0.1,
                    max: 1.0
                },
                scrollVelocityThreshold: {
                    min: 0.1,
                    max: 10.0
                },
                inactivityTimeout: {
                    min: 1000,
                    max: 300000
                },
            };

            const config = {
                ...DEFAULT_CONFIG,
                ...userOptions,
                conditions: {
                    ...DEFAULT_CONFIG.conditions,
                    ...(userOptions.conditions || {}),
                },
            };

            Object.entries(VALIDATION_RULES).forEach(([key, {
                min,
                max
            }]) => {
                const value = config[key];
                if (value < min || value > max) {
                    throw new Error(`${key} must be between ${min} and ${max}.`);
                }
            });

            if (typeof config.callback !== 'function') {
                throw new Error('Callback must be a function.');
            }

            let state = {
                isTriggered: false,
                lastScrollTop: window.scrollY || document.documentElement.scrollTop,
                lastScrollTime: Date.now(),
                inactivityTimer: null,
            };

            const throttle = (func, wait) => {
                let inThrottle;
                return function (...args) {
                    if (!inThrottle) {
                        func.apply(this, args);
                        inThrottle = true;
                        setTimeout(() => (inThrottle = false), wait);
                    }
                };
            };

            const debounce = (func, wait) => {
                let timeout;
                return function (...args) {
                    clearTimeout(timeout);
                    timeout = setTimeout(() => func.apply(this, args), wait);
                };
            };

            const triggerExitIntent = (triggerType) => {
                if (config.fireOnce && state.isTriggered) return;

                state.isTriggered = true;
                config.callback();
                sessionStorage.setItem("exit_popup_shown", "true");
                //   sessionStorage.setItem("hasSeenTimedModal", "true"); // prevent timed popup later
                if (debug) console.log(`Exit Intent Triggered: ${triggerType}`);
                if (config.fireOnce) destroy();
            };

            const handleMouseLeave = (event) => {
                if (event.clientY <= 50) {
                    triggerExitIntent('Mouse Leave');
                }
            };

            const handleScroll = () => {
                const currentScrollTop = window.scrollY || document.documentElement.scrollTop;
                const now = Date.now();

                if (currentScrollTop >= state.lastScrollTop) {
                    state.lastScrollTop = currentScrollTop;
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
                        triggerExitIntent('Scroll Up threshold');
                    }
                }

                state.lastScrollTop = currentScrollTop;
                state.lastScrollTime = now;
            };

            const throttledScrollHandler = throttle(handleScroll, 200);
            const debouncedMouseLeaveHandler = debounce(handleMouseLeave, 200);
            const activeListeners = [];

            const addListener = (el, evt, fn, opts) => {
                el.addEventListener(evt, fn, opts);
                activeListeners.push([el, evt, fn, opts]);
            };

            const attachEventListeners = () => {
                if (config.conditions.mouseLeave)
                    addListener(document, 'mousemove', debouncedMouseLeaveHandler);
                if (config.conditions.scrollUp)
                    addListener(window, 'scroll', throttledScrollHandler, {
                        passive: true
                    });
            };

            const destroy = () => {
                activeListeners.forEach(([el, evt, fn, opts]) => {
                    el.removeEventListener(evt, fn, opts);
                });
                if (debug) console.log("ExitIntent listeners removed");
            };

            attachEventListeners();
        }

        function activate() {
            if (!window.experiment158AlreadyActivated) {
                window.experiment158AlreadyActivated = true;
                window.test_158_Experiment = 1;
                window._conv_q = window._conv_q || [];
                window._conv_q.push(["executeExperiment", "100347363"]);
            }
        }
        // Define your callback activation function
        function activateTest() {
            options.isActive = true;
            activate();
        }

        function initTest() {
            if (options.isActive) return;
            createExitIntent({
                callback: function () {
                    activateTest();
                }
            });
        }

        initTest();
    } catch (e) {
        console.warn(e, "error in Test exitIntentPopup");
    }
})();

// test 154
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "cre-t-154-customTrigger";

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

        // typeof convert.getUserData().browsing.returning;

        function waitForReturning(trigger, delayInterval, delayTimeout) {
            var interval = setInterval(function () {
                if (typeof convert.getUserData().browsing.returning === "boolean" && convert.getUserData().browsing.returning === true) {
                    clearInterval(interval);
                    trigger();
                }
            }, delayInterval);
            setTimeout(function () {
                clearInterval(interval);
            }, delayTimeout);
        }

        var helper = _$();

        function fetchCart() {
            fetch("/cart.js")
                .then((response) => {
                    if (!response.ok) {
                        throw new Error("Failed to fetch cart");
                    }
                    return response.json();
                })
                .then((cart) => {
                    if (cart.item_count > 0) {
                        localStorage.setItem("cre-t-154-cart-data", JSON.stringify(cart));

                        window.test_154Experiment = 1;
                        console.log("Test 154 activated");

                        window._conv_q = window._conv_q || [];
                        window._conv_q.push(['executeExperiment', '100346984']);
                    }
                })
                .catch((error) => {
                    console.error("Error fetching Shopify cart:", error);
                });
        }

        /* Variation Init */
        function init() {
            waitForReturning(function () {
                console.log("Returning user detected, activating Test 154");
                if (!document.referrer.includes('www.winkbeds') && window.location.pathname != "/cart") {
                    var isTestAlreadyActivatedtest_154 = false;
                    if (!isTestAlreadyActivatedtest_154) {
                        fetchCart();
                        isTestAlreadyActivatedtest_154 = true
                    }
                }
            }, 50, 15000);




        }

        /* Initialise variation */
        helper.waitForElement("body", init, 50, 5000);
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();

// win 164
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "test-164-activation";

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
            if (window.creT164Activated) return;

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

            // Define your callback activation function
            function activateTest() {
                console.log("#shopify-section-loadup-section is visible");
                if (observer) observer.disconnect();
                if (window.creT164Activated) return;

                window.test_164Experiment = 1;
                window._conv_q = window._conv_q || [];
                window._conv_q.push(['executeExperiment', '100347093']);
                console.log("Test 164 activated");

                window.creT164Activated = true;




            }

            let observer = null;

            waitForElement("#shopify-section-loadup-section", function (target) {
                observer = new IntersectionObserver(
                    function (entries) {
                        entries.forEach(function (entry) {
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

        /* Initialise variation */
        helper.waitForElement("body", init, 50, 5000);
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();

// win 165
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "test-165-activation";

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
            if (window.creT165Activated) return;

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

            // Define your callback activation function
            function activateTest() {
                console.log("#shopify-section-winkbed-construction .winkbed-construction__benefit-section-wrapper is visible");
                if (observer) observer.disconnect();
                if (window.creT165Activated) return;

                window.test_165Experiment = 1;
                window._conv_q = window._conv_q || [];
                window._conv_q.push(["executeExperiment", "100347546"]);
                console.log("Test 165 activated");

                window.creT165Activated = true;
            }

            let observer = null;

            waitForElement("#shopify-section-winkbed-construction .winkbed-construction__benefit-section-wrapper", function (target) {
                observer = new IntersectionObserver(
                    function (entries) {
                        entries.forEach(function (entry) {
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

        /* Initialise variation */
        helper.waitForElement("body", init, 50, 5000);
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();

//win 161 v2
// (function () {
//   try {
//     /* main variables */
//     var debug = 1;
//     var variation_name = "cre-t-161-trigger";

//     /* helper library */
//     var _$;
//     !(function (factory) {
//       _$ = factory();
//     })(function () {
//       var bm = function (s) {
//         if (typeof s === "string") {
//           this.value = Array.prototype.slice.call(document.querySelectorAll(s));
//         }
//         if (typeof s === "object") {
//           this.value = [s];
//         }
//       };
//       bm.prototype = {
//         eq: function (n) {
//           this.value = [this.value[n]];
//           return this;
//         },
//         each: function (fn) {
//           [].forEach.call(this.value, fn);
//           return this;
//         },
//         log: function () {
//           var items =[];
//           for (let index = 0; index < arguments.length; index++) {
//             items.push(arguments[index]);
//           }
//           console && console.log(variation_name, items);
//         },
//         addClass: function (v) {
//           var a = v.split(" ");
//           return this.each(function (i) {
//             for (var x = 0; x < a.length; x++) {
//               if (i.classList) {
//                 i.classList.add(a[x]);
//               } else {
//                 i.className += " " + a[x];
//               }
//             }
//           });
//         },
//         waitForElement: function (
//           selector,
//           trigger,
//           delayInterval,
//           delayTimeout
//         ) {
//           var interval = setInterval(function () {
//             if (_$(selector).value.length) {
//               clearInterval(interval);
//               trigger();
//             }
//           }, delayInterval);
//           setTimeout(function () {
//             clearInterval(interval);
//           }, delayTimeout);
//         },
//       };
//       return function (selector) {
//         return new bm(selector);
//       };
//     });

//     var helper = _$();


//      function getCookie(cname) {
//       var name = cname + "=";
//       var ca = document.cookie.split(";");
//       for (var i = 0; i < ca.length; i++) {
//         var c = ca[i];
//         while (c.charAt(0) == " ") c = c.substring(1);
//         if (c.indexOf(name) != -1) return c.substring(name.length, c.length);
//       }
//       return "";
//     }

//     function addScript(){
//       var script = document.createElement("script");
//       script.src = "https://cdn.jsdelivr.net/npm/exit-intent-js@1.2.0/src/exit-intent.min.js";
//       document.head.appendChild(script);
//       script.onload = function(){
//         console.log("script loaded");

//         const exitIntent1 = observeExitIntent({
//         idleTime: 20000,
//         mouseLeaveDelay: 50,
//         timeOnPage:0,
//         tabChange: true,
//         // windowBlur: true,
//         scrollUpThreshold: {
//           mobile: 200,
//           desktop: 400
//         },
//         mobileBreakpoint: 768,
//         scrollUpInterval: 50,
//         eventName: 'cre-t-8-exit-intent',
//       });

//             window.addEventListener('cre-t-8-exit-intent', e => {
//             if(!getCookie("cre-t-161") && !window.creT161V2Activated){
//                 window.test_161V2Experiment = 1;
//                 window._conv_q = window._conv_q || [];
//                 window._conv_q.push(["executeExperiment", "100347474"]);
//                 console.log("Test 161 v2 activated");
//                 window.creT161V2Activated = true;
//             }
//             if(!sessionStorage.getItem("hasSeenTimedModalExit-T-179") && !window.creT179Activated){
//                 window.test_179Experiment = 1;
//                 window._conv_q = window._conv_q || [];
//                 window._conv_q.push(["executeExperiment", "100347984"]);
//                 console.log("Test 179 Activated");
//                 window.creT179Activated= true;
//             }
//         });
//       }
//     }


//     /* Variation Init */
//     function init() {
//       if(document.querySelector('.cre-t-161-trigger')) return;
//       _$('body').addClass(variation_name)
//       addScript();
//     }

//     /* Initialise variation */
//     helper.waitForElement("body", init, 50, 5000);
//   } catch (e) {
//     if (debug) console.log(e, "error in Test" + variation_name);
//   }
// })();

// win 167 users who scroll down to the reviews section
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "test-167-activation";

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
            if (window.creT167Activated) return;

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

            // Define your callback activation function
            function activateTest() {
                console.log("div#shopify-section-winkbed-featured-review is visible");
                if (observer) observer.disconnect();
                if (window.creT167Activated) return;

                window.test_167Experiment = 1;
                window._conv_q = window._conv_q || [];
                window._conv_q.push(["executeExperiment", "100347976"]);
                console.log("Test 167 activated");

                window.creT167Activated = true;
            }

            let observer = null;

            waitForElement("div#shopify-section-winkbed-featured-review", function (target) {
                observer = new IntersectionObserver(
                    function (entries) {
                        entries.forEach(function (entry) {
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

        /* Initialise variation */
        helper.waitForElement("body", init, 50, 5000);
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();

// win 171
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "test-171-activation";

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
            if (window.creT171Activated) return;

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

            // Define your callback activation function
            function activateTest() {
                console.log("#shopify-section-winkbed-construction .winkbed-construction__benefit-section-wrapper is visible");
                if (observer) observer.disconnect();
                if (window.creT171Activated) return;

                window.test_171Experiment = 1;
                window._conv_q = window._conv_q || [];
                window._conv_q.push(["executeExperiment", "100347735"]);
                console.log("Test 171 activated");
                window.creT171Activated = true;
            }

            let observer = null;

            waitForElement("#shopify-section-winkbed-construction .winkbed-construction__benefit-section-wrapper", function (target) {
                observer = new IntersectionObserver(
                    function (entries) {
                        entries.forEach(function (entry) {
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


        /* Initialise variation */
        helper.waitForElement("body", init, 50, 5000);
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();

// cre-t-179
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "cre-t-179";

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
                waitForElement: function (
                    selector,
                    trigger,
                    delayInterval,
                    delayTimeout
                ) {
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

            function startExitIntentObserver(options = {}) {
                const defaultOptions = {
                    idleTime: 8000,
                    mouseLeaveDelay: 1000,
                    tabChange: true,
                    eventName: "exit-intent",
                    debug: false,
                    scrollUpThreshold: {
                        mobile: 200,
                        desktop: 400
                    },
                    mobileBreakpoint: 768,
                    scrollUpInterval: 100,
                    scrollInitDelay: 500,
                    enableOn: {
                        idleTime: ["mobile", "desktop"],
                        tabChange: ["mobile"],
                        mouseLeave: ["desktop"],
                        scrollUp: ["mobile"]
                    },
                    ...options,
                };

                const t = defaultOptions;
                let timeoutIds = [];
                let eventListeners = [];
                let mouseLeaveTimeout = null;
                let scrollCheckInterval = null;

                function logDebug(message) {
                    t.debug && console.log(`exit-intent: ${message}`);
                }

                function isMobileDevice(breakpoint) {
                    return window.innerWidth <= breakpoint;
                }

                function getScrollThreshold(thresholdConfig, mobileBreakpoint) {
                    if (typeof thresholdConfig === "number") return thresholdConfig;
                    if (typeof thresholdConfig === "object" && thresholdConfig !== null) {
                        return isMobileDevice(mobileBreakpoint) ?
                            thresholdConfig.mobile || 0 :
                            thresholdConfig.desktop || 0;
                    }
                    return 0;
                }

                function isEnabledFor(triggerName) {
                    const device = isMobileDevice(t.mobileBreakpoint) ? "mobile" : "desktop";
                    const allowed = t.enableOn?.[triggerName] || ["mobile", "desktop"];
                    return allowed.includes(device);
                }

                function triggerEvent(reason) {
                    logDebug("triggered with reason: " + reason);
                    const event = new CustomEvent(t.eventName, {
                        detail: reason
                    });
                    window.dispatchEvent(event);
                }

                // --- 1. Idle Time Trigger ---
                if (t.idleTime > 0 && isEnabledFor("idleTime")) {
                    let idleTimeoutId;

                    function resetIdleTimer() {
                        if (idleTimeoutId) clearTimeout(idleTimeoutId);

                        idleTimeoutId = setTimeout(() => triggerEvent("idleTime"), t.idleTime);

                        const index = timeoutIds.indexOf(idleTimeoutId);
                        if (index > -1) timeoutIds.splice(index, 1);
                        timeoutIds.push(idleTimeoutId);
                    }

                    const interactionEvents = ["mousemove", "keydown", "mousedown", "touchstart"];
                    interactionEvents.forEach((eventType) => {
                        window.addEventListener(eventType, resetIdleTimer);
                        eventListeners.push({
                            el: window,
                            type: eventType,
                            fn: resetIdleTimer
                        });
                    });

                    resetIdleTimer();
                }

                // --- 2. Tab Change Trigger ---
                if (t.tabChange && isEnabledFor("tabChange")) {
                    function handleVisibilityChange() {
                        if (document.visibilityState === "hidden") triggerEvent("tabChange");
                    }

                    document.addEventListener("visibilitychange", handleVisibilityChange);
                    eventListeners.push({
                        el: document,
                        type: "visibilitychange",
                        fn: handleVisibilityChange
                    });
                }

                // --- 3. Mouse Leave Trigger ---
                if (t.mouseLeaveDelay > 0 && isEnabledFor("mouseLeave")) {
                    function handleMouseOut(e) {
                        if (!e.relatedTarget && !e.toElement) {
                            mouseLeaveTimeout = setTimeout(() => triggerEvent("mouseLeave"), t.mouseLeaveDelay);
                        }
                    }

                    function handleMouseOver() {
                        if (mouseLeaveTimeout) clearTimeout(mouseLeaveTimeout);
                    }

                    window.addEventListener("mouseout", handleMouseOut);
                    window.addEventListener("mouseover", handleMouseOver);

                    eventListeners.push({
                        el: window,
                        type: "mouseout",
                        fn: handleMouseOut
                    });
                    eventListeners.push({
                        el: window,
                        type: "mouseover",
                        fn: handleMouseOver
                    });
                }

                // --- 4. Scroll Up Trigger ---
                const scrollThreshold = getScrollThreshold(t.scrollUpThreshold, t.mobileBreakpoint);
                if (scrollThreshold > 0 && isEnabledFor("scrollUp")) {
                    let previousScrollY = null;
                    const deviceType = isMobileDevice(t.mobileBreakpoint) ? "mobile" : "desktop";

                    function checkScrollPosition() {
                        const currentScrollY = window.scrollY;

                        if (previousScrollY !== null) {
                            const scrollDistance = previousScrollY - currentScrollY;
                            if (scrollDistance >= scrollThreshold) {
                                logDebug(`Fast upward scroll detected: ${scrollDistance}px in ${t.scrollUpInterval}ms`);
                                triggerEvent("scrollUp");
                            }
                        }

                        previousScrollY = currentScrollY;
                    }

                    const scrollDelayTimeoutId = setTimeout(() => {
                        logDebug(
                            `Scroll detection initialized for ${deviceType} device (threshold: ${scrollThreshold}px) after ${t.scrollInitDelay}ms delay`
                        );
                        previousScrollY = window.scrollY;
                        scrollCheckInterval = setInterval(checkScrollPosition, t.scrollUpInterval);
                    }, t.scrollInitDelay);

                    timeoutIds.push(scrollDelayTimeoutId);
                }

                function destroy() {
                    logDebug("Observer destroyed. Cleaning up listeners and timers.");

                    timeoutIds.forEach(clearTimeout);
                    timeoutIds = [];

                    eventListeners.forEach(({
                        el,
                        type,
                        fn
                    }) => el.removeEventListener(type, fn));
                    eventListeners = [];

                    if (mouseLeaveTimeout) clearTimeout(mouseLeaveTimeout);
                    if (scrollCheckInterval) clearInterval(scrollCheckInterval);
                }

                return {
                    destroy
                };
            }

            if (!window.cre_exit_intent_test_179) {
                window.cre_exit_intent_test_179 = true;
                startExitIntentObserver({
                    eventName: "cre-t-179-exit-intent",
                    idleTime: 20000,
                    tabChange: true,
                    mouseLeaveDelay: 50,
                    debug: true,
                    scrollUpThreshold: {
                        mobile: 200,
                        desktop: 400
                    },
                    mobileBreakpoint: 768,
                    scrollUpInterval: 50,
                });
            }

            window.addEventListener("cre-t-179-exit-intent", (e) => {
                if (!sessionStorage.getItem("hasSeenTimedModalExit-T-179")) {
                    window.test_179Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100347984"]);
                    console.log("Test 179 Activated");
                    window.creT179Activated = true;
                }
            });


        }

        /* Initialise variation */
        helper.waitForElement("body", init, 50, 5000);
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();

// test-174-activation
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "test-174-activation";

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


        function live(selector, event, callback, context) {
            /****Helper Functions****/
            // helper for enabling IE 8 event bindings
            function addEvent(el, type, handler) {
                if (el.attachEvent) el.attachEvent("on" + type, handler);
                else el.addEventListener(type, handler);
            }
            // matches polyfill
            this.Element &&
                (function (ElementPrototype) {
                    ElementPrototype.matches =
                        ElementPrototype.matches ||
                        ElementPrototype.matchesSelector ||
                        ElementPrototype.webkitMatchesSelector ||
                        ElementPrototype.msMatchesSelector ||
                        function (selector) {
                            var node = this,
                                nodes = (
                                    node.parentNode || node.document
                                ).querySelectorAll(selector),
                                i = -1;
                            while (nodes[++i] && nodes[i] != node);
                            return !!nodes[i];
                        };
                })(Element.prototype);
            // live binding helper using matchesSelector
            function live(selector, event, callback, context) {
                addEvent(context || document, event, function (e) {
                    var found,
                        el = e.target || e.srcElement;
                    while (
                        el &&
                        el.matches &&
                        el !== context &&
                        !(found = el.matches(selector))
                    )
                        el = el.parentElement;
                    if (found) callback.call(el, e);
                });
            }
            live(selector, event, callback, context);
        }

        /* Variation Init */
        function init() {
            if (window.creT174Activated) return;


            // Define your callback activation function
            function activateTest() {


                if (window.creT174Activated) return;

                window.test_174Experiment = 1;
                window._conv_q = window._conv_q || [];
                window._conv_q.push(["executeExperiment", "100348257"]);
                console.log("Test 174 activated");

                window.creT174Activated = true;
            }



            if (!window.cre_174_trigger_event) {
                window.cre_174_trigger_event = true;
                live("button.cre-lightbox-icon,.cre-t-180-new-zoom-icon-container,.cre-lightbox-icon img,.cre-lightbox-icon .cre-t-170-zoom-icon,.cre-t-170-grid-container .cre-t-170-grid-item", "click", function () {
                    // fire test here
                    activateTest();
                });
            }


        }

        /* Initialise variation */
        helper.waitForElement("body", init, 50, 5000);
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();

// Custom activation test190 && Test 211 activation----
(function () {
    try {
        var debug = 0;
        var variation_name = "cre-t-190-globalActivation";

        function waitForElement(selector, trigger) {
            var interval = setInterval(function () {
                if (
                    document &&
                    document.querySelector(selector) &&
                    document.querySelectorAll(selector).length > 0
                ) {
                    clearInterval(interval);
                    trigger();
                }
            }, 50);
            setTimeout(function () {
                clearInterval(interval);
            }, 15000);
        }


        function init() {

            if (
                window.location.href.includes("www.winkbeds.com") &&
                window.location.pathname === "/cart" &&
                !window.creT190Activated
            ) {
                window.test_190Experiment = 1;
                window._conv_q = window._conv_q || [];
                window._conv_q.push(["executeExperiment", "100348914"]);
                window.test_211Experiment = 1;
                window._conv_q.push(["executeExperiment", "100349252"]);
                window.test_214Experiment = 1;
                window._conv_q.push(["executeExperiment", "100349553"]);
                console.log('test 211 activated');
                console.log("test 190 activated");
                window.creT190Activated = true;
            }

            if (
                window.location.href.includes("www.winkbeds.com") &&
                window.location.pathname === "/cart" &&
                !window.creT230Activated
            ) {
                window.test_230Experiment = 1;
                window._conv_q.push(["executeExperiment", "100349644"]);
                window.creT230Activated = true;
            }
            if (
                window.location.href.includes("www.winkbeds.com") &&
                window.location.pathname === "/cart" &&
                !window.creT259Activated
            ) {
                window.test_259Experiment = 1;
                window._conv_q.push(["executeExperiment", "100350514"]);
                window.creT259Activated = true;
                console.log("test 259 activated");
            }

        }

        /* If there is atleast one item in the user's cart */
        waitForElement(".cart .cart__items .cart__item", init);
    } catch (e) {
        if (debug) console.log(e, "error in Test " + variation_name);
    }
})();


// custom activation test 189
(function () {
    try {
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

        function init() {
            /* start your code here */
            if (window.location.href.includes('winkbeds.com/pages/shop-winkbed')) {

                if (!window.cre_189_popupchecker) {
                    window.cre_189_popupchecker = true;
                    live(".order-form__add.button", "mousedown", () => {
                        // triger the test here
                        if (!window.test_189_activated) {
                            window.test_189_activated = 1;
                            window._conv_q = window._conv_q || [];
                            window._conv_q.push(['executeExperiment', '100349025']);
                            console.log("test 189 activated");
                        }
                    });
                }
            }
        }
        /* Initialise variation */
        waitForElement("body", init, 50, 15000);
    } catch (e) {
        if (debug) console.log(e, "error in Test " + variation_name);
    }
})();




// custom activation test 199

(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "creT199Activation";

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

        /* Variation Init */
        function init() {
            /* start your code here */

            if (window.location.pathname !== '/pages/shop-winkbed') return;

            if (!window.cre_199_interval_fired) {
                window.cre_199_interval_fired = true;

                const intervalId = setInterval(() => {
                    if (typeof document.querySelector(".gallery-top").swiper !== "object") return;
                    else if (document.querySelector(".cre-t-199-activation-event-active")) {
                        clearInterval(intervalId);
                    } else {
                        clearInterval(intervalId);
                        document.body.classList.add("cre-t-199-activation-event-active");

                        const gallerySwiper = document.querySelector(".gallery-top").swiper;

                        gallerySwiper.on('transitionStart', function () {

                            if (!window.test_199_activated) {
                                window.test_199_activated = 1;
                                window._conv_q = window._conv_q || [];
                                window._conv_q.push(['executeExperiment', '100348726']);
                                console.log("test 199 activated");
                            }

                        });

                    }

                }, 300);

                setTimeout(() => {
                    clearInterval(intervalId);
                }, 10000);

            }




            // Your logic here
            if (debug) console.log(variation_name + " initialized");
        }

        /* Initialise variation */
        waitForElement(".gallery-top .swiper-slide", init, 50, 15000);
    } catch (e) {
        if (debug) console.log(e, "error in Test " + variation_name);
    }
})();




// custom activation test 194
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "creT194Activation";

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

        function initTest() {
            if (options.isActive) return;

            // Wait for element helper

            function activate() {
                if (!window.experiment194AlreadyActivated) {
                    window.experiment194AlreadyActivated = true;

                    window.test_194_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100349552"]);


                    console.log("Test creT194 Activated");
                }
            }

            // Define your callback activation function
            function activateTest() {
                if (observer) observer.disconnect();
                options.isActive = true;
                activate();
            }

            let observer = null;
            waitForElement(".reviewCardsRow", function (target) {
                observer = new IntersectionObserver(
                    function (entries) {
                        entries.forEach(function (entry) {
                            if (entry.isIntersecting) {
                                activateTest();
                            }
                        });
                    }, {
                    root: null,
                    threshold: 0.1,
                },
                );

                observer.observe(target);
            });
        }

        if (window.location.pathname.includes("/pages/shop-winkbed")) {
            if (!window.testcreT194_observer) {
                window.testcreT194_observer = true;
                initTest();
            }
        }


    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();




//custom activation test 201

(function () {
    try {
        /* main variables */
        var debug = 0;
        var variation_name = "creT201Activation";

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

        function scrollDetect(callback) {
            var hasFired = false;
            var lastScrollY = window.scrollY;

            function onScroll() {
                if (!hasFired) {
                    var currentScrollY = window.scrollY;
                    if (currentScrollY !== lastScrollY) {
                        // Vertical scroll detect
                        hasFired = true;
                        //test fire
                        callback();
                    }
                }
            }

            window.addEventListener("scroll", onScroll, false);
        }

        /* Variation functions */

        /* Variation Init */
        function init() {
            /* start your code here */
            // Your logic here
            if (!window.creT201_scroll_detected) {
                window.creT201_scroll_detected = true;
                scrollDetect(function () {
                    if (!window.test_201_activated) {
                        window.test_201_activated = 1;
                        window._conv_q = window._conv_q || [];
                        window._conv_q.push(['executeExperiment', '100348743']);
                        console.log("test 201 activated");
                    }
                });
            }

            if (debug) console.log(variation_name + " initialized");
        }

        if (window.location.pathname === "/") {
            waitForElement("body", init, 50, 15000)
        }

        /* Initialise variation */
        ;
    } catch (e) {
        if (debug) console.log(e, "error in Test " + variation_name);
    }
})();


// custom activation test 216
(function () {
    try {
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

        function init() {
            /* start your code here */
            if (window.location.href.includes('winkbeds.com/pages/shop-winkbed')) {

                if (!window.cre_216_popupchecker) {
                    window.cre_216_popupchecker = true;

                    live('.order-form__add.button', 'mousedown', function () {
                        if (!window.test_216_activated) {
                            window.test_216_activated = 1;
                            window._conv_q = window._conv_q || [];
                            window._conv_q.push(['executeExperiment', '100349439']);
                            console.log("test 216 activated");
                        }
                    });
                }
            }
        }
        /* Initialise variation */
        waitForElement("body", init, 50, 15000);
    } catch (e) {
        if (debug) console.log(e, "error in Test 216");
    }
})();

(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "creT226Activation";

        let options = {
            isActive: false,
            // Initial state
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

        function initTest() {
            if (options.isActive) return;

            // Wait for element helper

            function activate() {
                if (!window.experiment226AlreadyActivated) {
                    window.experiment226AlreadyActivated = true;

                    window.test_226_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100349883"]);

                    console.log("Test creT226 Activated");
                }
            }

            // Define your callback activation function
            function activateTest() {
                if (observer) observer.disconnect();
                options.isActive = true;
                activate();
            }

            let observer = null;
            waitForElement("#shopify-section-shop-promise", function (target) {
                observer = new IntersectionObserver(
                    function (entries) {
                        entries.forEach(function (entry) {
                            if (entry.isIntersecting) {
                                activateTest();
                            }
                        });
                    }, {
                    root: null,
                    threshold: 0.1,
                },
                );

                observer.observe(target);
            });
        }

        if (window.location.pathname.includes("/pages/shop-winkbed")) {
            if (!window.testcreT226_observer) {
                window.testcreT226_observer = true;
                initTest();
            }
        }
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();



(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "cre-t-225-custom-trigger";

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

        function waitForSwiper(selector, callback) {
            var interval = setInterval(function () {
                if (document.querySelector(selector) && typeof document.querySelector(selector).swiper === "object") {
                    clearInterval(interval);
                    callback();
                }
            }, 50);

            setTimeout(function () {
                clearInterval(interval);
            }, 25000);
        }


        function lightBoxTrigger() {
            const lightBoxSwiperInstance = document.querySelector('.lightbox-slider').swiper;

            if (!lightBoxSwiperInstance) return;

            lightBoxSwiperInstance.on('slideChange', function () {
                if (this.realIndex > 7) {
                    if (!window.experiment225AlreadyActivated) {
                        window.experiment225AlreadyActivated = true;

                        window.test_225_Experiment = 1;
                        window._conv_q = window._conv_q || [];
                        window._conv_q.push(["executeExperiment", "100349566"]);
                        console.log("Test 225 Activated");
                    }
                }
            });
        }

        function galleryTrigger() {

            const gallerySwiperInstance = document.querySelector('.swiper-container.gallery-top').swiper;

            if (!gallerySwiperInstance) return;

            gallerySwiperInstance.on('slideChange', function () {
                if (this.realIndex > 7) {
                    if (!window.experiment225AlreadyActivated) {
                        window.experiment225AlreadyActivated = true;

                        window.test_225_Experiment = 1;
                        window._conv_q = window._conv_q || [];
                        window._conv_q.push(["executeExperiment", "100349566"]);
                        console.log("Test 225 Activated");
                    }
                }
            });

        }



        function init() {
            if (window.innerWidth > 1000) return;
            if (!window.cre_225_global_listener) {
                window.cre_225_global_listener = true;
                waitForSwiper(".lightbox-slider", lightBoxTrigger);
                waitForSwiper(".swiper-container.gallery-top", galleryTrigger);
            }
        }

        /* Initialise variation */
        waitForElement(".lightbox-slider", init, 50, 15000);
    } catch (e) {
        if (debug) console.log(e, "error in Test " + variation_name);
    }
})();




// custom activation test 236
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "creT236Activation";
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
        function initTest() {
            if (options.isActive) return;
            // Wait for element helper
            function activate() {
                if (!window.experiment236AlreadyActivated) {
                    window.experiment236AlreadyActivated = true;
                    window.test_236_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100349696"]);
                    console.log("Test creT236 Activated");
                }
            }
            // Define your callback activation function
            function activateTest() {
                if (observer) observer.disconnect();
                options.isActive = true;
                activate();
            }
            let observer = null;
            waitForElement("#shopify-section-winkbed-construction.shopify-section", function (target) {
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
        if (window.location.pathname.includes("/pages/shop-winkbed")) {
            if (!window.testcreT236_observer) {
                window.testcreT236_observer = true;
                initTest();
            }
        }
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }

})();




// custom activation test 238
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "custom-trigger-238";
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
        function initTest() {
            if (options.isActive) return;
            // Wait for element helper
            function activate() {
                if (!window.experiment238AlreadyActivated) {
                    window.experiment238AlreadyActivated = true;
                    window.test_238_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100349699"]);
                    console.log("Test creT238 Activated");
                }
            }
            // Define your callback activation function
            function activateTest() {
                if (observer) observer.disconnect();
                options.isActive = true;
                activate();
            }
            let observer = null;
            waitForElement("#shopify-section-shop-box", function (target) {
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
        if (window.location.pathname.includes("/pages/shop-winkbed")) {
            if (!window.testcreT238_observer) {
                window.testcreT238_observer = true;
                initTest();
            }
        }
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }

})();

// custom activatiaion test 241
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "winkBedsTest241CustomActivation";

        function waitForElement(selector, trigger) {
            var interval = setInterval(function () {
                if (document && document.querySelector(selector) && document.querySelectorAll(selector).length > 0) {
                    clearInterval(interval);
                    trigger();
                }
            }, 50);
            setTimeout(function () {
                clearInterval(interval);
            }, 15000);
        }

        // WIN241 - Scroll to any review (goal code)
        // function fireGoalCode() {
        //   window._conv_q = window._conv_q || [];
        //   _conv_q.push(["triggerConversion", "100329757"]);
        // }

        function activateExperiment() {
            window.test_241_Experiment = 1;
            window._conv_q = window._conv_q || [];
            //    window._conv_q.push(['executeExperiment', '100344679']);
            window._conv_q.push(["executeExperiment", "100349763"]);
            console.log("test 241 activate");
        }

        function init() {
            // Create an IntersectionObserver instance
            var observer = new IntersectionObserver(
                (entries, observer) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            if (!window.experiment241AlreadyActivated) {
                                window.experiment241AlreadyActivated = true;

                                activateExperiment();
                                // fireGoalCode();
                            }

                            // You can stop observing once the element is detected
                            observer.disconnect();
                        }
                    });
                },
                {
                    threshold: 0.1, // Trigger when 10% of the element is visible
                },
            );

            var reviewSection = document.querySelector(`#shopify-section-winkbed-construction`);
            if (reviewSection) {
                if (!window.observerAddedT241) {
                    window.observerAddedT241 = true;
                    observer.observe(reviewSection);
                }
            }
        }

        // Start observing the target element
        if (window.location.href.includes("https://www.winkbeds.com") && window.location.pathname == "/pages/shop-winkbed") {
            waitForElement(`#shopify-section-winkbed-construction`, init);
        }
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();


// custom activation test 246
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "custom-trigger-246";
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
        function initTest() {
            if (options.isActive) return;
            // Wait for element helper
            function activate() {
                if (!window.experiment246AlreadyActivated) {
                    window.experiment246AlreadyActivated = true;
                    window.test_246_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100350149"]);
                    console.log("Test creT246 Activated");
                }
            }
            // Define your callback activation function
            function activateTest() {
                if (observer) observer.disconnect();
                options.isActive = true;
                activate();
            }
            let observer = null;
            waitForElement("#shopify-section-shop-box", function (target) {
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
                        rootMargin: '250px 0px 250px 0px',
                        threshold: 0.1,
                    },
                );
                observer.observe(target);
            });
        }
        if (window.location.pathname.includes("/pages/shop-winkbed")) {
            if (!window.testcreT246_observer) {
                window.testcreT246_observer = true;
                initTest();
            }
        }
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }

})();


// custom activation test 247
(function () {
    try {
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

        function init() {
            /* start your code here */
            if (window.location.href.includes('winkbeds.com/pages/shop-winkbed')) {

                if (!window.cre_247_popupchecker) {
                    window.cre_247_popupchecker = true;

                    live('.order-form__add.button', 'mousedown', function () {
                        if (!window.test_247_activated) {
                            window.test_247_activated = 1;
                            window._conv_q = window._conv_q || [];
                            window._conv_q.push(['executeExperiment', '100349867']);
                            console.log("test 247 activated");
                        }
                    });
                }
            }
        }
        /* Initialise variation */
        waitForElement("body", init, 50, 15000);
    } catch (e) {
        if (debug) console.log(e, "error in Test 247");
    }
})();




(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "creT248Activation";

        let options = {
            isActive: false,
            // Initial state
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

        function initTest() {
            if (options.isActive) return;

            // Wait for element helper

            function activate() {
                if (!window.experiment248AlreadyActivated) {
                    window.experiment248AlreadyActivated = true;

                    window.test_248_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100350148"]);

                    console.log("Test creT248 Activated");
                }
            }

            // Define your callback activation function
            function activateTest() {
                if (observer) observer.disconnect();
                options.isActive = true;
                activate();
            }

            let observer = null;
            waitForElement("#shopify-section-shop-firmness.shopify-section", function (target) {
                observer = new IntersectionObserver(
                    function (entries) {
                        entries.forEach(function (entry) {
                            if (entry.isIntersecting) {
                                activateTest();
                            }
                        });
                    }, {
                    root: null,
                    threshold: 0.1,
                },
                );

                observer.observe(target);
            });
        }

        if (window.location.pathname.includes("/pages/shop-winkbed")) {
            if (!window.testcreT248_observer) {
                window.testcreT248_observer = true;
                initTest();
            }
        }
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();



// custom activation test 249
(function () {
    try {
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

        function init() {
            /* start your code here */
            if (window.location.href.includes('winkbeds.com/pages/shop-winkbed')) {

                if (!window.cre_249_popupchecker) {
                    window.cre_249_popupchecker = true;

                    live('.order-form__add.button', 'mousedown', function () {
                        if (!window.test_249_activated) {
                            window.test_249_activated = 1;
                            window._conv_q = window._conv_q || [];
                            window._conv_q.push(['executeExperiment', '100350387']);
                        }
                    });
                }
            }
        }
        /* Initialise variation */
        waitForElement("body", init, 50, 15000);
    } catch (e) {
        if (debug) console.log(e, "error in Test 247");
    }
})();


// 252 actiavtion


// 252 actiavtion

(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "custom-trigger-252";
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
        function isMobileDevice() {
            return window.innerWidth <= 768;
        }
        function initTest() {
            if (options.isActive) return;
            // Wait for element helper
            function activate() {
                if (!window.experiment252AlreadyActivated) {
                    window.experiment252AlreadyActivated = true;
                    window.test_252_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100350099"]);
                    console.log("Test creT252 Activated");
                    console.log("Test creT252 Activated");
                }
            }
            // Define your callback activation function
            function activateTest() {
                options.isActive = true;
                activate();
            }

            // Binds Swiper's native "slideChange" event, but only once `.swiper` is actually
            // attached to the element - on first sight of the DOM node the Swiper instance may not
            // have been constructed yet, so a single immediate check (as before) could silently miss
            // the binding forever. Polls up to ~5s for the instance to show up.
            function bindSwiperSlideChangeActivation(swiperEl) {
                if (!swiperEl || swiperEl.dataset.creT252SlideChangeBound) return;
                swiperEl.dataset.creT252SlideChangeBound = "1";
                var attemptsLeft = 50;
                (function tryBind() {
                    if (swiperEl.swiper && typeof swiperEl.swiper.on === "function") {
                        swiperEl.swiper.on("slideChange", activateTest);
                        return;
                    }
                    if (--attemptsLeft <= 0) return;
                    setTimeout(tryBind, 100);
                })();
            }

            // Direct drag-gesture detection: fires as soon as a click-and-hold (mouse) or touch
            // press moves past a small threshold, independent of whether/when Swiper's own
            // "slideChange" event fires. This is what actually covers "click and hold and slide"
            // for both mouse (desktop) and touch (mobile) in one listener, since PointerEvent
            // unifies both input types.
            function bindDragActivation(el) {
                if (!el || el.dataset.creT252DragBound) return;
                el.dataset.creT252DragBound = "1";
                var DRAG_THRESHOLD = 10; // px
                var startX = 0, startY = 0, tracking = false, firedForThisPress = false;

                function point(e) {
                    return e.touches && e.touches.length ? e.touches[0] : e;
                }
                function onStart(e) {
                    tracking = true;
                    firedForThisPress = false;
                    var p = point(e);
                    startX = p.clientX;
                    startY = p.clientY;
                }
                function onMove(e) {
                    if (!tracking || firedForThisPress) return;
                    var p = point(e);
                    if (Math.abs(p.clientX - startX) > DRAG_THRESHOLD || Math.abs(p.clientY - startY) > DRAG_THRESHOLD) {
                        firedForThisPress = true;
                        activateTest();
                    }
                }
                function onEnd() {
                    tracking = false;
                }

                el.addEventListener("pointerdown", onStart, { passive: true });
                el.addEventListener("pointermove", onMove, { passive: true });
                el.addEventListener("pointerup", onEnd, { passive: true });
                el.addEventListener("pointercancel", onEnd, { passive: true });
                // Touch fallback for browsers/webviews where Pointer Events don't behave as expected.
                el.addEventListener("touchstart", onStart, { passive: true });
                el.addEventListener("touchmove", onMove, { passive: true });
                el.addEventListener("touchend", onEnd, { passive: true });
            }

            function bindAllCarouselTriggers(swiperEl) {
                bindSwiperSlideChangeActivation(swiperEl);
                bindDragActivation(swiperEl);
            }

            // On-page main carousel (#gallery-top-images) is shared by desktop + mobile.
            function bindGalleryTopSlideChangeActivation() {
                waitForElement(".gallery-top", bindAllCarouselTriggers);
            }

            // The zoom icon opens a lightbox/modal that contains its own image slider, built fresh
            // into the DOM at click time. Watch for any swiper container appearing after that click
            // and wire up the same drag + slideChange triggers on it too.
            function observeForModalSwipers() {
                if (!window.MutationObserver) return;
                function startObserving(targetNode) {
                    var observer = new MutationObserver(function (mutations) {
                        mutations.forEach(function (mutation) {
                            mutation.addedNodes && mutation.addedNodes.forEach(function (node) {
                                if (!(node instanceof HTMLElement)) return;
                                if (node.classList && node.classList.contains("swiper-container")) {
                                    bindAllCarouselTriggers(node);
                                }
                                if (node.querySelectorAll) {
                                    node.querySelectorAll(".swiper-container").forEach(bindAllCarouselTriggers);
                                }
                            });
                        });
                    });
                    observer.observe(targetNode, { childList: true, subtree: true });
                }
                // document.body can still be null if this script runs while <head> is being parsed,
                // before earlier injections crashed the whole trigger-setup block: observer.observe(null, ...)
                // throws, and that exception used to propagate out of initTest() entirely, aborting every
                // trigger below it - including the ones that previously worked fine.
                if (document.body) {
                    startObserving(document.body);
                } else {
                    waitForElement("body", startObserving);
                }
            }

            // Zoom icon click: opens the lightbox carousel on both desktop and mobile - clicking it
            // should activate immediately, and dragging the slider inside the modal it opens should
            // activate too (handled by observeForModalSwipers()).
            function bindZoomIconActivation() {
                waitForElement(".cre-lightbox-icon.img-zoom.prod-detail__imgs__zoom", function (element) {
                    element.addEventListener("click", activateTest, { once: true });
                });
            }

            // Each trigger is set up independently, in its own try/catch: one selector/DOM surprise
            // on a live third-party page must never be able to take the other triggers down with it,
            // the way a single uncaught throw above used to abort the rest of initTest().
            function safeSetup(fn) {
                try {
                    fn();
                } catch (setupError) {
                    if (debug) console.log(setupError, "error setting up a trigger in " + variation_name);
                }
            }

            safeSetup(observeForModalSwipers);
            safeSetup(bindZoomIconActivation);

            if (isMobileDevice()) {
                // Mobile trigger 1: dragging/sliding the on-page carousel image
                safeSetup(bindGalleryTopSlideChangeActivation);

                // Mobile trigger 2: tapping a thumbnail (including thumbnails injected later by vB.js)
                safeSetup(function () {
                    document.addEventListener("click", function (e) {
                        if (e.target.closest(".gallery-thumbs .swiper-slide")) {
                            activateTest();
                        }
                    });
                });
            } else {
                // Desktop trigger 1: a grid item is clicked to open the lightbox carousel
                safeSetup(function () {
                    waitForElement(".cre-t-251-grid-main .cre-t-251-grid-item ", function () {
                        document.querySelectorAll(".cre-t-251-grid-main .cre-t-251-grid-item").forEach(function (item) {

                            item.addEventListener("click", activateTest, { once: true });

                        });
                    });
                });

                // Desktop trigger 2: dragging/sliding the on-page carousel image
                safeSetup(bindGalleryTopSlideChangeActivation);

                // Desktop trigger 3: clicking the on-page carousel's next/prev arrow
                safeSetup(function () {
                    document.addEventListener("click", function (e) {
                        if (e.target.closest(".cre-t-251-scroller-next, .cre-t-251-scroller-prev")) {
                            activateTest();
                        }
                    });
                });
            }
        }
        if (!window.testcreT252_observer) {
            window.testcreT252_observer = true;
            initTest();
        }
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }

})();




// 254 activation

(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "creT254Activation";

        let options = {
            isActive: false,
            // Initial state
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

        function initTest() {
            if (options.isActive) return;

            // Wait for element helper

            function activate() {
                if (!window.experiment254AlreadyActivated) {
                    window.experiment254AlreadyActivated = true;

                    window.test_254_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100350198"]);

                    console.log("Test creT254 Activated");
                }
            }

            // Define your callback activation function
            function activateTest() {
                if (observer) observer.disconnect();
                options.isActive = true;
                activate();
            }

            let observer = null;
            waitForElement(".winkbed-construction__benefit-section-wrapper", function (target) {
                observer = new IntersectionObserver(
                    function (entries) {
                        entries.forEach(function (entry) {
                            if (entry.isIntersecting) {
                                activateTest();
                            }
                        });
                    }, {
                    root: null,
                    threshold: 0.1,
                },
                );

                observer.observe(target);
            });
        }

        if (window.location.pathname.includes("/pages/shop-winkbed")) {
            if (!window.testcreT254_observer) {
                window.testcreT254_observer = true;
                initTest();
            }
        }
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();


// 255 ACTIVATION
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "creT255Activation";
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
        function initTest() {
            if (options.isActive) return;
            // Wait for element helper
            function activate() {
                if (!window.experiment255AlreadyActivated) {
                    window.experiment255AlreadyActivated = true;
                    window.test_255_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100350513"]);
                    console.log("Test creT255 Activated");
                }
            }
            // Define your callback activation function
            function activateTest() {
                if (observer) observer.disconnect();
                options.isActive = true;
                activate();
            }
            let observer = null;

            var activationSelector = window.innerWidth <= 767
                ? ".testimonials-ai__container.mobile-only"
                : ".testimonials__filters";

            waitForElement(activationSelector, function (target) {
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
        if (window.location.pathname.includes("/pages/shop-winkbed")) {
            if (!window.testcreT255_observer) {
                window.testcreT255_observer = true;
                initTest();
            }
        }
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }

})();

// custom activation test 256
(function () {
    try {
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

        function init() {
            /* start your code here */
            if (window.location.href.includes('winkbeds.com/pages/shop-winkbed')) {

                if (!window.cre_256_popupchecker) {
                    window.cre_256_popupchecker = true;

                    live('.order-form__add.button', 'mousedown', function () {
                        if (!window.test_256_activated) {
                            window.test_256_activated = 1;
                            window._conv_q = window._conv_q || [];
                            window._conv_q.push(['executeExperiment', '100350282']);
                        }
                    });
                }
            }
        }
        /* Initialise variation */
        waitForElement("body", init, 50, 15000);
    } catch (e) {
        if (debug) console.log(e, "error in Test 256");
    }
})();


// 257 ACTIVATION
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "creT257Activation";
        let options = {
            isActive: false, // Initial state
        };

        function getCookie(name) {
            const value = `; ${document.cookie}`;
            const parts = value.split(`; ${name}=`);
            if (parts.length === 2) return parts.pop().split(';').shift();
        }

        // set cookie for session
        function setSessionCookie(name, value) {
            document.cookie = `${name}=${value}; path=/;`;
        }

        function cameFromCheckout() {
            return getCookie('cre_257_checkout_visited') === 'true';
        }

        // Signal B: Shopify's own localStorage marker that a checkout session exists
        function hasCheckoutSessionIdentifier() {
            try {
                const ui = JSON.parse(localStorage.getItem('__ui') || '{}');
                return !!(ui && ui[2] && ui[2][0] && ui[2][0].checkoutSessionIdentifier);
            } catch (e) {
                if (debug) console.log(e, 'error parsing __ui in ' + variation_name);
                return false;
            }
        }

        function hasVisitedCheckoutAndReturned() {
            return cameFromCheckout() && hasCheckoutSessionIdentifier();
        }

        // ---- Conditions 3 & 4: exactly one WinkBed in cart, without Frost Cooling Cover ----
        async function cartMeetsMattressCondition() {
            try {
                const cart = await fetch('/cart.js').then(res => res.json());

                if (!cart || !cart.items || !cart.items.length) return false;

                const winkbedItems = cart.items.filter(item =>
                    item.title.toLowerCase().includes('winkbed')
                );

                // must be exactly one WinkBed mattress in cart
                if (winkbedItems.length !== 1) return false;

                const item = winkbedItems[0];

                if (item.quantity !== 1) return false; // must be exactly one WinkBed mattress in cart

                // must NOT already have Frost Cooling Cover
                const hasFrostCooling = /frost\s*cooling\s*cover/i.test(item.variant_title);
                return !hasFrostCooling;
            } catch (e) {
                if (debug) console.log(e, 'error checking cart in ' + variation_name);
                return false;
            }
        }

        // ---- Activation ----
        function activate() {
            options.isActive = true;
            if (!window.experiment257AlreadyActivated) {
                window.experiment257AlreadyActivated = true;
                window.test_257_Experiment = 1;
                window._conv_q = window._conv_q || [];
                window._conv_q.push(["executeExperiment", "100350512"]);
                console.log("Test " + variation_name + " Activated");
            }
        }

        // ---- Master check: all 4 conditions must pass, run once ----
        async function checkAllConditionsAndActivate() {

            if (!hasVisitedCheckoutAndReturned()) return;

            const cartOk = await cartMeetsMattressCondition();
            if (!cartOk) return;

            activate();
        }


        function init() {

            setTimeout(checkAllConditionsAndActivate, 3000);

            if (!window.testcreT257_event) {
                window.testcreT257_event = true;
                window.addEventListener('pageshow', function (event) {
                    // event.persisted is true if the page was restored from the Back-Forward Cache
                    if (event.persisted) {

                        waitForElement('.pop-cart__close', function () {
                            document.querySelector('.pop-cart__close').click();
                        });

                        setTimeout(checkAllConditionsAndActivate, 3000);
                    }
                });
            }
        }


        waitForElement('body', init, 25, 10000);

    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }

})();


//win 263
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "creT263Activation";

        let options = {
            isActive: false,
            // Initial state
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

        function initTest() {
            if (options.isActive) return;

            // Wait for element helper

            function activate() {
                if (!window.experiment263AlreadyActivated) {
                    window.experiment263AlreadyActivated = true;

                    window.test_263_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", "100350317"]);

                    console.log("Test creT263 Activated");
                }
            }

            // Define your callback activation function
            function activateTest() {
                if (observer) observer.disconnect();
                options.isActive = true;
                activate();
            }

            let observer = null;
            waitForElement("#shopify-section-shop-firmness.shopify-section", function (target) {
                observer = new IntersectionObserver(
                    function (entries) {
                        entries.forEach(function (entry) {
                            if (entry.isIntersecting) {
                                activateTest();
                            }
                        });
                    }, {
                    root: null,
                    threshold: 0.1,
                },
                );

                observer.observe(target);
            });
        }

        if (window.location.pathname.includes("/pages/shop-winkbed")) {
            if (!window.testcreT263_observer) {
                window.testcreT263_observer = true;
                initTest();
            }
        }
    } catch (e) {
        if (debug) console.log(e, "error in Test" + variation_name);
    }
})();

(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-268-custom-trigger";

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

    function waitForSwiper(trigger) {
      var interval = setInterval(function () {
        if (typeof window.Swiper != "undefined") {
          clearInterval(interval);
          trigger();
        }
      }, 50);

      setTimeout(function () {
        clearInterval(interval);
      }, 15000);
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

    /* Trigger functions */

    /* activates the experiment once, on the first qualifying engagement */
    function activateExperiment() {
      if (!window.experiment268AlreadyActivated) {
        window.experiment268AlreadyActivated = true;
        window.test_268_Experiment = 1;
        window._conv_q = window._conv_q || [];
        window._conv_q.push(["executeExperiment", "100351351"]);
        console.log("Test creT268 Activated");
      }
    }

    /* the lightbox and zoom entry points, which do not change the carousel slide */
    function bindLightboxEngagement() {
      live(".pdp-gallery-grid__item", "click", activateExperiment);
      live(".img-zoom.prod-detail__imgs__zoom", "click", activateExperiment);
    }

    /* any movement of the main carousel: swipe, arrows, thumbs or the 264 scroller */
    function bindCarouselEngagement() {
      var gallery = document.querySelector(".prod-images .gallery-top");
      if (!gallery) return;
      if (!gallery.swiper) return;

      gallery.swiper.on("sliderMove", activateExperiment);
      gallery.swiper.on("slideChange", activateExperiment);
    }

    /* the instance is only attached once Swiper has finished initialising the gallery */
    function bindCarouselEngagementWhenReady() {
      waitForElement(".prod-images .gallery-top.swiper-container-initialized", bindCarouselEngagement, 50, 15000);
    }

    /* Trigger Init */
    function init() {
      if (window.cre_t_268_trigger_bound) return;
      window.cre_t_268_trigger_bound = true;

      bindLightboxEngagement();
      waitForSwiper(bindCarouselEngagementWhenReady);
    }

    /* Initialise trigger */
    waitForElement("#gallery-top-images .swiper-slide", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();



//Winkbed Test 287
(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-287-custom-activation";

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

    var allStoreLocation = [
      "Chicago", "Aurora", "Columbus", "Cleveland", "New York", "Franklin Square", "McLean", "Miami",
      "Reading", "Los Angeles", "Encinitas", "Ogden", "Boise", "Milwaukie", "Minnetonka", "Garner",
      "Raleigh", "Wake Forest", "Jacksonville", "Austin", "Houston", "Magnolia", "Richmond", "Easley",
      "Tampa", "Katy", "Glendale", "San Antonio", "Temple", "Salisbury", "Pleasant Grove", "Murray",
      "Orem", "Layton", "Northbrook", "Sandy", "West Valley City", "Rock Springs", "Everett", "Beaver",
      "Troy", "St. Louis", "Murfreesboro", "St. George", "Norton Shores", "West Bloomfield Township",
      "Strongsville", "Santa Monica", "Colonial Heights", "Glen Burnie", "Canton", "Flagstaff", "McAllen",
      "San Marcos", "Okemos", "Findlay", "Cadillac", "Show Low", "Concord", "Rexburg", "Bremerton",
      "Sacramento", "Loveland", "Springfield", "Overland Park", "Norman", "Kennesaw", "Sanford", "Athens",
      "Lakeland", "Plano", "Seattle", "Wichita", "West Allis", "New Franken", "Albany", "Aberdeen",
      "Denver", "Homestead", "Goldsboro", "Farmers Branch", "Grovetown", "Sebring", "Kansas City",
      "Peoria", "Summerville", "Marysville", "Fort Lauderdale", "Santa Cruz", "Provo", "Yukon",
      "West Fargo", "Palm Harbor", "Spring Hill", "Pottstown", "Oakwood", "Vancouver", "Valparaiso",
      "Mexia", "Corvallis", "Moore", "McHenry", "Gurnee", "San Francisco", "Fort Worth", "Euless",
      "Denton", "Merritt Island", "Montgomery", "Fort Myers", "Oviedo", "Fleming Island", "Sioux Falls",
      "Iselin", "Jersey City", "Brooklyn", "Paramus", "Red Bank", "Livingston", "Homosassa", "Palatine",
      "Dunnellon", "Beverly Hills", "Summerfield", "Charlotte", "Indian Trail", "Sunrise", "Huntsville",
      "Joplin", "Olathe", "New Caney"
    ];

    function normaliseCity(city) {
      if (!city) return "";
      return city
        .toString()
        .toLowerCase()
        .replace(/^saint[\s\.]*/, "st")
        .replace(/^st[\s\.]*/, "st")
        .replace(/[^a-z0-9]/g, "");
    }

    /* activation */

    function activateExperiment() {

      if (window.location.href.includes('winkbeds.com/pages/shop-winkbed')){
        if (!window.experiment287AlreadyActivated) {
        window.experiment287AlreadyActivated = true;
        window.test_287_Experiment = 1;
        window._conv_q = window._conv_q || [];
        window._conv_q.push(["executeExperiment", "100350752"]);
        console.log("Test creT287 Activated");
      }
      }
      
    }

    /* init */

    function init() {
      var userData = typeof convert !== "undefined" && typeof convert.getUserData === "function" ? convert.getUserData() : null;
      if (debug) console.log(variation_name + " userData", userData);

      var geo = userData && userData.geo;

      if (!geo || !geo.city) {
        if (debug) console.log(variation_name + ": no usable geo, test not fired");
        return;
      }

      var geoKey = normaliseCity(geo.city);
      var match = allStoreLocation.find(function (city) {
        return normaliseCity(city) === geoKey;
      });
      if (!match) {
        return;
      }
      window.winkbedMatchedCity287 = match;
      activateExperiment();
    }

    waitForElement("body", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in " + variation_name);
  }
})();


// custom activation test 284
(function () {
    try {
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

        function init() {
            /* start your code here */
            if (window.location.href.includes('winkbeds.com/pages/shop-winkbed')) {

                if (!window.cre_284_popupchecker) {
                    window.cre_284_popupchecker = true;

                    live('.order-form__add.button', 'mousedown', function () {
                        if (!window.test_284_activated) {
                            window.test_284_activated = 1;
                            window._conv_q = window._conv_q || [];
                            window._conv_q.push(['executeExperiment', '100350766']);
                        }
                    });
                }
            }
        }
        /* Initialise variation */
        waitForElement("body", init, 50, 15000);
    } catch (e) {
        if (debug) console.log(e, "error in Test 247");
    }
})();

// WinkBed Test 293 - Global Custom Activation
(function () {
    try {
        /* main variables */
        var debug = 1;
        var variation_name = "cre-t-293-custom-activation";
        var EXPERIMENT_ID = "100351280";

        /* helper functions */
        function waitForElement(selector, trigger, delayInterval, delayTimeout) {
            delayInterval = delayInterval || 50;
            delayTimeout = delayTimeout || 15000;
            var interval = setInterval(function () {
                if (
                    document &&
                    document.querySelector(selector) &&
                    document.querySelectorAll(selector).length > 0
                ) {
                    clearInterval(interval);
                    trigger();
                }
            }, delayInterval);
            setTimeout(function () {
                clearInterval(interval);
            }, delayTimeout);
        }

        var allStoreLocation = [
            { "city": "Chicago", "state": "IL", "count": 2, "displayName": "" },
            { "city": "Aurora", "state": "IL", "count": 1, "displayName": "Sandman Sleep" },
            { "city": "Columbus", "state": "OH", "count": 1, "displayName": "Sandman Sleep" },
            { "city": "Cleveland", "state": "OH", "count": 1, "displayName": "Rock & Roll City Mattress Co" },
            { "city": "New York", "state": "NY", "count": 4, "displayName": "" },
            { "city": "Franklin Square", "state": "NY", "count": 1, "displayName": "The SleePare" },
            { "city": "McLean", "state": "VA", "count": 1, "displayName": "The SleePare" },
            { "city": "Miami", "state": "FL", "count": 1, "displayName": "The SleePare" },
            { "city": "Reading", "state": "MA", "count": 1, "displayName": "The SleePare" },
            { "city": "Los Angeles", "state": "CA", "count": 4, "displayName": "" },
            { "city": "Encinitas", "state": "CA", "count": 1, "displayName": "Yawnder San Diego" },
            { "city": "Ogden", "state": "UT", "count": 1, "displayName": "Neway Mattress" },
            { "city": "Boise", "state": "ID", "count": 1, "displayName": "Boise Mattress" },
            { "city": "Milwaukie", "state": "OR", "count": 1, "displayName": "Sherri's Mattresses" },
            { "city": "Minnetonka", "state": "MN", "count": 1, "displayName": "Online Mattress Showroom" },
            { "city": "Garner", "state": "NC", "count": 1, "displayName": "Mattress Now" },
            { "city": "Raleigh", "state": "NC", "count": 1, "displayName": "Mattress Now" },
            { "city": "Wake Forest", "state": "NC", "count": 1, "displayName": "Mattress Now" },
            { "city": "Jacksonville", "state": "FL", "count": 1, "displayName": "Jacksonville Bedding" },
            { "city": "Austin", "state": "TX", "count": 1, "displayName": "Our Sleep Guide" },
            { "city": "Houston", "state": "TX", "count": 1, "displayName": "Our Sleep Guide" },
            { "city": "Magnolia", "state": "TX", "count": 1, "displayName": "Texan Mattress" },
            { "city": "Richmond", "state": "TX", "count": 1, "displayName": "Mattress On Demand" },
            { "city": "Easley", "state": "SC", "count": 1, "displayName": "Mattress Factory Direct" },
            { "city": "Tampa", "state": "FL", "count": 1, "displayName": "Mattress & Furniture Supercenter" },
            { "city": "Katy", "state": "TX", "count": 2, "displayName": "" },
            { "city": "Glendale", "state": "AZ", "count": 1, "displayName": "Uniquities" },
            { "city": "San Antonio", "state": "TX", "count": 2, "displayName": "" },
            { "city": "Temple", "state": "TX", "count": 1, "displayName": "The Bedding Express" },
            { "city": "Salisbury", "state": "NC", "count": 1, "displayName": "Carolinas Affordable Mattress" },
            { "city": "Pleasant Grove", "state": "UT", "count": 1, "displayName": "Mattress Dealzz" },
            { "city": "Murray", "state": "UT", "count": 1, "displayName": "Mattress Dealzz" },
            { "city": "Orem", "state": "UT", "count": 1, "displayName": "Mattress Dealzz" },
            { "city": "Layton", "state": "UT", "count": 1, "displayName": "Mattress Dealzz" },
            { "city": "Northbrook", "state": "IL", "count": 1, "displayName": "Sandman Sleep" },
            { "city": "Sandy", "state": "UT", "count": 1, "displayName": "John Paras Furniture" },
            { "city": "West Valley City", "state": "UT", "count": 1, "displayName": "John Paras Furniture" },
            { "city": "Rock Springs", "state": "WY", "count": 1, "displayName": "John Paras Furniture" },
            { "city": "Everett", "state": "WA", "count": 1, "displayName": "ESC Mattress Center" },
            { "city": "Beaver", "state": "UT", "count": 1, "displayName": "Furniture 4 Less" },
            { "city": "Troy", "state": "MI", "count": 1, "displayName": "Sleepy Town Mattress" },
            { "city": "St. Louis", "state": "MO", "count": 3, "displayName": "" },
            { "city": "Murfreeesboro", "state": "TN", "count": 1, "displayName": "Mid Tenn Furniture" },
            { "city": "St. George", "state": "UT", "count": 1, "displayName": "Mattress Store" },
            { "city": "Norton Shores", "state": "MI", "count": 1, "displayName": "Bedz" },
            { "city": "West Bloomfield Township", "state": "MI", "count": 1, "displayName": "Elegant Furniture" },
            { "city": "Strongsville", "state": "OH", "count": 1, "displayName": "Rock & Roll City Mattress Co" },
            { "city": "Cleveland", "state": "TN", "count": 1, "displayName": "Mattress Factory Direct" },
            { "city": "Santa Monica", "state": "CA", "count": 1, "displayName": "Mattress Home & Style" },
            { "city": "Colonial Heights", "state": "VA", "count": 1, "displayName": "Mattress and Furniture Near Me" },
            { "city": "Glen Burnie", "state": "MD", "count": 1, "displayName": "Maryland Appliances & Mattresses" },
            { "city": "Canton", "state": "OH", "count": 1, "displayName": "Mattress Showcase" },
            { "city": "Flagstaff", "state": "AZ", "count": 1, "displayName": "Matkat's Mattress" },
            { "city": "McAllen", "state": "TX", "count": 1, "displayName": "Rio Mattress & Furniture" },
            { "city": "San Marcos", "state": "TX", "count": 1, "displayName": "Showplace Mattress & Furniture" },
            { "city": "Okemos", "state": "MI", "count": 1, "displayName": "Take N' Go Mattress" },
            { "city": "Findlay", "state": "OH", "count": 1, "displayName": "Flag City Furniture & Bedding" },
            { "city": "Cadillac", "state": "MI", "count": 1, "displayName": "Fabulous Furniture" },
            { "city": "Show Low", "state": "AZ", "count": 1, "displayName": "Show Low Mattress & More" },
            { "city": "Concord", "state": "VA", "count": 1, "displayName": "The Bed Shoppe" },
            { "city": "Rexburg", "state": "ID", "count": 1, "displayName": "Bingham & Sons Furniture & Appliance" },
            { "city": "Bremerton", "state": "WA", "count": 1, "displayName": "The Mattress Store" },
            { "city": "Sacramento", "state": "CA", "count": 1, "displayName": "Sacramento Furniture Store" },
            { "city": "Loveland", "state": "CO", "count": 1, "displayName": "Mattress Unboxed" },
            { "city": "Springfield", "state": "MO", "count": 1, "displayName": "Factory Direct Mattress" },
            { "city": "Overland Park", "state": "KS", "count": 2, "displayName": "" },
            { "city": "Norman", "state": "OK", "count": 1, "displayName": "Factory Direct Mattress" },
            { "city": "Kennesaw", "state": "GA", "count": 1, "displayName": "Mattress Lux" },
            { "city": "Sanford", "state": "FL", "count": 1, "displayName": "Noah's Mattress Express" },
            { "city": "Athens", "state": "TX", "count": 1, "displayName": "Carlton Lindsey’s Furniture" },
            { "city": "Lakeland", "state": "FL", "count": 1, "displayName": "Lakeland Mattress Direct" },
            { "city": "Plano", "state": "TX", "count": 2, "displayName": "" },
            { "city": "Seattle", "state": "WA", "count": 1, "displayName": "The Drift" },
            { "city": "Wichita", "state": "KS", "count": 2, "displayName": "" },
            { "city": "West Allis", "state": "WI", "count": 1, "displayName": "Factory Direct Mattress" },
            { "city": "New Franken", "state": "WI", "count": 1, "displayName": "Online Mattress Store" },
            { "city": "Albany", "state": "NY", "count": 1, "displayName": "Huck Finn Home" },
            { "city": "Aberdeen", "state": "WA", "count": 1, "displayName": "Furniture 2 Go" },
            { "city": "Denver", "state": "CO", "count": 1, "displayName": "Sleep Basil" },
            { "city": "Homestead", "state": "PA", "count": 1, "displayName": "Sleep Pittsburgh" },
            { "city": "Goldsboro", "state": "NC", "count": 1, "displayName": "Daniels Furniture Goldsboro" },
            { "city": "Farmers Branch", "state": "TX", "count": 1, "displayName": "SleePare Mattress Store Dallas" },
            { "city": "Grovetown", "state": "GA", "count": 1, "displayName": "Jimmy's Home Furnishings" },
            { "city": "Sebring", "state": "FL", "count": 1, "displayName": "Pressure Free Mattress Co" },
            { "city": "Kansas City", "state": "KS", "count": 1, "displayName": "Factory Direct Mattress" },
            { "city": "Peoria", "state": "IL", "count": 1, "displayName": "The Back Store" },
            { "city": "Summerville", "state": "SC", "count": 1, "displayName": "Sleep King" },
            { "city": "Marysville", "state": "WA", "count": 1, "displayName": "Bry's TV & Appliance" },
            { "city": "Fort Lauderdale", "state": "FL", "count": 1, "displayName": "Sandman Sleep" },
            { "city": "Santa Cruz", "state": "CA", "count": 1, "displayName": "Cloud Nine Mattress" },
            { "city": "Provo", "state": "UT", "count": 1, "displayName": "Self Serve Mattress" },
            { "city": "Yukon", "state": "OK", "count": 1, "displayName": "Factory Direct Mattress" },
            { "city": "West Fargo", "state": "ND", "count": 1, "displayName": "Same Day Mattress & Furniture" },
            { "city": "Palm Harbor", "state": "FL", "count": 1, "displayName": "Premier Mattress Direct" },
            { "city": "Spring Hill", "state": "FL", "count": 1, "displayName": "The Home of Foam" },
            { "city": "Pottstown", "state": "PA", "count": 1, "displayName": "Magic Sleeper Mattress" },
            { "city": "Oakwood", "state": "GA", "count": 1, "displayName": "Millie's Mattress Store" },
            { "city": "Vancouver", "state": "WA", "count": 2, "displayName": "" },
            { "city": "Valparaiso", "state": "IN", "count": 1, "displayName": "Bedzzz Direct" },
            { "city": "Mexia", "state": "TX", "count": 1, "displayName": "Clancy & Co Home Furnishings" },
            { "city": "Corvallis", "state": "OR", "count": 1, "displayName": "Inkwell Home Store" },
            { "city": "Moore", "state": "OK", "count": 1, "displayName": "The Mattress Clinic" },
            { "city": "McHenry", "state": "IL", "count": 1, "displayName": "Beds in a Box Mattress Shop" },
            { "city": "Gurnee", "state": "IL", "count": 1, "displayName": "Beds in a Box Mattress Shop" },
            { "city": "San Francisco", "state": "CA", "count": 1, "displayName": "SleePare Mattress Store" },
            { "city": "Fort Worth", "state": "TX", "count": 1, "displayName": "Mattress Central Fort Worth" },
            { "city": "Euless", "state": "TX", "count": 1, "displayName": "Mattress Central Colleyville" },
            { "city": "Denton", "state": "TX", "count": 1, "displayName": "Mattress Central Denton" },
            { "city": "Merritt Island", "state": "FL", "count": 1, "displayName": "Cloud 9 Mattress & Furniture" },
            { "city": "Montgomery", "state": "TX", "count": 1, "displayName": "Texan Mattress" },
            { "city": "Fort Myers", "state": "FL", "count": 1, "displayName": "Fine Furniture by Gordons" },
            { "city": "Oviedo", "state": "FL", "count": 1, "displayName": "Mattress Direct" },
            { "city": "Fleming Island", "state": "FL", "count": 1, "displayName": "Jacksonville Bedding" },
            { "city": "Sioux Falls", "state": "SD", "count": 1, "displayName": "Same Day Mattress and Furniture" },
            { "city": "Iselin", "state": "NJ", "count": 1, "displayName": "The Sleep Loft - Woodbridge" },
            { "city": "Jersey City", "state": "NJ", "count": 1, "displayName": "The Sleep Loft - Jersey City" },
            { "city": "Brooklyn", "state": "NY", "count": 2, "displayName": "" },
            { "city": "Paramus", "state": "NJ", "count": 1, "displayName": "The Sleep Loft Paramus" },
            { "city": "Red Bank", "state": "NJ", "count": 1, "displayName": "The Sleep Loft Red Bank" },
            { "city": "Livingston", "state": "NJ", "count": 1, "displayName": "The Sleep Loft Livingston" },
            { "city": "Homosassa", "state": "FL", "count": 1, "displayName": "Rich Bedding" },
            { "city": "Palatine", "state": "IL", "count": 1, "displayName": "Beds in a Box Mattress Shop" },
            { "city": "Dunnellon", "state": "FL", "count": 1, "displayName": "Mostly Mattress" },
            { "city": "Beverly Hills", "state": "FL", "count": 1, "displayName": "Mostly Mattress" },
            { "city": "Summerfield", "state": "FL", "count": 1, "displayName": "Mostly Mattress" },
            { "city": "Charlotte", "state": "NC", "count": 2, "displayName": "" },
            { "city": "Indian Trail", "state": "NC", "count": 1, "displayName": "No Bull Mattress & More" },
            { "city": "Sunrise", "state": "FL", "count": 1, "displayName": "The Mattress Web" },
            { "city": "Huntsville", "state": "TX", "count": 1, "displayName": "Texan Mattress Bedroom and More" },
            { "city": "Joplin", "state": "MO", "count": 1, "displayName": "Sleep Solutions Mattress Gallery" },
            { "city": "Olathe", "state": "KS", "count": 1, "displayName": "KC Mattress City" },
            { "city": "New Caney", "state": "TX", "count": 1, "displayName": "Texan Mattress" }
        ];

        function normaliseCity(city) {
            if (!city) return "";
            return city
                .toString()
                .toLowerCase()
                .trim()
                .replace(/^saint[\s\.]*/, "st")
                .replace(/^st[\s\.]*/, "st")
                .replace(/[^a-z0-9]/g, "");
        }

        function normaliseState(state) {
            return (state || "").toString().toLowerCase().trim();
        }

        /* activation */
        function activateExperiment() {
            if (window.location.href.includes("winkbeds.com/pages/shop-winkbed")) {
                if (!window.experiment293AlreadyActivated) {
                    window.experiment293AlreadyActivated = true;
                    window.test_293_Experiment = 1;
                    window._conv_q = window._conv_q || [];
                    window._conv_q.push(["executeExperiment", EXPERIMENT_ID]);
                    if (debug)console.log(
                            "Test creT293 Activated",
                            window.winkbedMatchedStore293,
                        );
                }
            }
        }

        /* init */
        function init() {
            var userData =
                typeof convert !== "undefined" &&
                    typeof convert.getUserData === "function"
                    ? convert.getUserData()
                    : null;
            if (debug) console.log(variation_name + " userData", userData);

            var geo = userData && userData.geo;
            if (!geo || !geo.city) {
                if (debug)
                    console.log(variation_name + ": no usable geo, test not fired");
                return;
            }

            var geoCityKey = normaliseCity(geo.city);
            var geoStateKey = normaliseState(geo.state);

            var match = allStoreLocation.find(function (item) {
                var cityMatch = normaliseCity(item.city) === geoCityKey;
                var stateMatch =
                    !geoStateKey || normaliseState(item.state) === geoStateKey;
                return cityMatch && stateMatch;
            });
            console.log("Test creT293 match", match, geoCityKey, geoStateKey);

            if (!match) {
                return;
            }

            window.winkbedMatchedCity293 = match.city;
            window.winkbedMatchedStore293 = match;
            activateExperiment();
        }

        waitForElement("body", init, 50, 15000);
    } catch (e) {
        if (debug) console.log(e, "error in " + variation_name);
    }
})();
},"settings":{"include_jquery":true,"include_jquery_v1":false,"disable_spa_functionality":false,"do_not_track_referral":false,"allow_crossdomain_tracking":true,"data_anonymization":true,"do_not_track":"OFF","global_privacy_control":"OFF","min_order_value":0,"max_order_value":99999,"version":"2026-12-14T14:11:02+00:00-6044","tracking_script":{"current_version":"1.7.0","latest_version":"1.7.0"},"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}},"placeholders":[],"global_javascript_placeholders":[],"integrations":{"google_analytics":{"enabled":true,"type":"ga4","measurementId":"G-9VJKTBGESY","auto_revenue_tracking":true,"track_first_exposure_only":false,"no_wait_pageview":false},"kissmetrics":{"enabled":false},"visitor_insights":{"tracking_id":null}}},"custom_domain":null},"experiences":[{"id":"100333711","name":"Test #100333711","type":"a\/b","status":"completed","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":7,"locations":[],"site_area":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"audiences":[],"goals":["100321041","100321041","100321041"],"integrations":[{"provider":"crazyegg","enabled":false},{"provider":"google_analytics","enabled":true,"type":"ga4","measurementId":"G-9VJKTBGESY"}],"variations":[{"id":"1003140266","name":"Var #1003140266","key":null,"status":"stopped","changes":[{"id":100394802,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}}],"traffic_allocation":50},{"id":"1003140267","name":"Var #1003140267","key":null,"status":"stopped","changes":[{"id":100394803,"type":"defaultCode","data":{"js":null,"css":"@media (max-width: 1000px) {\n\t.order__benefits,\n\t.order-form__accessories-tray,\n\t#extend-offer {\n\t\tdisplay: none !important;\n\t}\n\t.size-firmness {\n\t\tmargin-bottom: 24px;\n\t}\n}","custom_js":null}}],"traffic_allocation":50}]},{"id":"100339563","name":"Test #100339563","type":"a\/b","status":"completed","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":10,"locations":["10033000"],"site_area":null,"audiences":[],"goals":["100321041","100324239","100324238"],"integrations":[{"provider":"crazyegg","enabled":false},{"provider":"google_analytics","enabled":true,"type":"ga4","measurementId":"G-9VJKTBGESY"}],"variations":[{"id":"1003154773","name":"Var #1003154773","key":null,"status":"stopped","changes":[{"id":1003124961,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003124962,"type":"customCode","data":{"css":"html body.winkbeds-t-25 .order-form .order-form__accessories-tray,\nhtml body.winkbeds-t-25 .order-form .order-form__firmness-chart,\nhtml body.winkbeds-t-25 .order-form #extend-offer,\nhtml body.winkbeds-t-25 .order-form .order-hot-item,\nhtml body.winkbeds-t-25 .order-form .order-free-shipping-area {\n  display: none;\n}\nhtml body.winkbeds-t-25 .order-form .size-firmness {\n  margin-top: 46px;\n  margin-bottom: 20px;\n}\nhtml body.winkbeds-t-25 .order-form .order-form__option-note {\n  margin-top: 8px;\n}\nhtml body.winkbeds-t-25 .order-form .order-form__option-note--span {\n  text-transform: none;\n  font-weight: 400;\n}\nhtml body.winkbeds-t-25 .order-form .order-form__option-note:hover {\n  cursor: pointer;\n}\nhtml body.winkbeds-t-25 .order-form .button {\n  width: calc(100% - 32px);\n  margin: 24px 16px 0;\n  padding: 18px 25px;\n}\nhtml body.winkbeds-t-25 .order-form .cre-free-shipping {\n  padding: 0 16px;\n  margin-top: 12px;\n}\nhtml body.winkbeds-t-25 .order-form .cre-free-shipping-note {\n  text-align: center;\n  font-size: 15px;\n  font-weight: 500;\n  line-height: 17.25px;\n}\n\nhtml body.winkbeds-t-25 .order-form .order-form-price-row {\n  \/* margin-right: -74px; *\/\n  justify-content: flex-start;\n  margin-top: 25px;\n}\nhtml body.winkbeds-t-25 .order-form .price-row__strike-price {\n  top: -27px;\n  display: inherit;\n}\n@media (min-width: 480px) {\n  html body.winkbeds-t-25 .order-form .order-form-price-row .price-row__pay-option-price {\n    font-size: 34px;\n  }\n}\nhtml body.winkbeds-t-25 .order-form .order-form__total-savings {\n  display: none;\n}\nhtml body.winkbeds-t-25 .order-form .order-form__total-savings.show {\n  display: initial;\n  position: relative;\n  color: #fff;\n  text-transform: uppercase;\n  left: -74px;\n  white-space: nowrap;\n}\nhtml body.winkbeds-t-25 .order-form .order-form__compare-at {\n  margin-top: -17px;\n}\n@media (min-width: 480px) {\n  html body.winkbeds-t-25 .order-form .order-form__compare-at {\n    font-size: 16px;\n  }\n}\nhtml body.winkbeds-t-25 .order-form .cre-was-price {\n  position: relative;\n  top: -10px;\n}\nhtml body.winkbeds-t-25 .order-form .order-form__compare-at {\n  order: 1;\n}\nhtml body.winkbeds-t-25 .order-form .price-row__pay-option-price {\n  display: none ;\n}\nhtml body.winkbeds-t-25 .order-form .cre-was-price {\n  order: 3;\n}\nhtml body.winkbeds-t-25 .order-form .price-row__strike-price {\n  order: 4;\n}\nhtml body.winkbeds-t-25 .order-form .order-form__total-savings.show {\n  order: 5;\n  font-size: 15px;\n  font-family: 'Poppins';\n}\nhtml body.winkbeds-t-25  .order-form__wrapper .order-form__usa{\n  display: none;\n}\nhtml body.winkbeds-t-25 .bm-newPrice{\n  font-size: 35px;\n  order: 2;\n  position: relative;\n    font-weight: 900;\n    margin: 0px 10px 0px 5px;\n    top: -0.1em;\n}\n\n\n\n\/* New Css  *\/\n\n\/* existing section remove  *\/\n.order-customer-service,\n.order-form-review,\n.order-form__pay-options .order-form__pay-option-divider,\n.order-form__pay-options .order-form__pay-option:last-of-type,\n.bread-offer .bread-offer-qualify{\n  display: none;\n}\n\nmain.main section.order .order-form__wrapper .order-form{\n  border-radius: 15px;\n}\n#bread-checkout-btn-product a{\n  color: #a5afd4 !important;\n  text-decoration: underline !important;\n  text-transform: lowercase;\n}\n#bread-checkout-btn-product>div{\n  font-size: 15px;\n  font-style: normal;\n  font-weight: 500;\n  line-height: 18.3px;\n}\n.order-form .size-firmness{\n   border: none;\n}\n.order-form .size-firmness .label-area{\n  display: none;\n}\n.order-form .size-firmness .order-form__options{\n  flex-direction: column;\n  margin-bottom: 45px;\n}\n.order-form .size-firmness .order-form__options>div:first-of-type,\n.order-form .size-firmness .order-form__options>div>select{\n  order: 2;\n}\n.order-form .size-firmness .order-form__options>div{\n  display: flex;\n  flex-direction: column;\n}\n.order-form .size-firmness .order-form__options select{\n  color: #272D37;\n  font-size: 15px;\n  font-weight: 500;\n  text-transform: capitalize;\n}\n.order-form__pay-options>div:first-of-type{\n  max-width: 80px;\n}\n.order-form__pay-options>div:first-of-type>img{\n  width: 100%;\n}\nhtml body .order-form__options .order-form__option:last-of-type a.order-form__option-note>span,\nhtml body .order-form__options .order-form__option:last-of-type label,\nhtml body .order-form__options .order-form__option:first-of-type label{\n  font-size: 0;\n}\nhtml body .order-form__options .order-form__option:last-of-type a.order-form__option-note>span:after{\n  content: 'Firmness guide';\n  font-size: 15px;\n}\nhtml body .order-form__options .order-form__option:last-of-type label:after{\n  content: 'Select Firmness:';\n  font-size: 18px;\n}\nhtml body .order-form__options .order-form__option:first-of-type label:after{\n  content: 'Select Size:';\n  font-size: 18px;\n}\n\nhtml body .order-form label[for=\"size-select\"]{\n  width: 40%;\n  display: inline-block;\n  margin-bottom: 0;\n}\nhtml body .order-form  .order-form__option-note{\n  margin-top: 0 !important;\n}\nhtml body .order-form  .order-form__option-note .order-form__option-note--span{\n  display: flex;\n  justify-content: flex-end;\n  width: 35%;\n  float: right;\n    position: relative;\n    top: -18px;\n}\nhtml body .order-form .size-firmness .order-form__options>div:first-of-type{\n  margin-top: 24px;\n}\nhtml body .order-form .order-form__pay-options{\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n}\nhtml body .order-form .order-form__pay-options .payments{\n  padding: 0;\n}\nhtml body .order-form .order-form__pay-options{\n  padding-top: 20px;\n}\nhtml body.winkbeds-t-25 .order-form .size-firmness{\n  margin-bottom: 0;\n}\nspan.strike.price-row__strike-price:before {\n  content: \"Was\";\n  margin-right: 6px;\n}\nhtml body.winkbeds-t-25 .order-form .price-row__strike-price{\n  position: relative;\n  left: -88px;\n  top: -28px;\n}\nhtml body .order-form__total-savings.show{\n  background: url(https:\/\/d27c6j8064skg9.cloudfront.net\/ConversionRateExpert\/WinkBeds\/25\/Group+1.svg);\n  background-size: cover;\n  background-repeat: no-repeat;\n  padding: 10px 25px;\n   background-position: center center;\n  font-weight: 300;\n\n}\nhtml body.winkbeds-t-25 .order-form__wrapper  .order-form__rating a>u{\n  text-decoration: none;\n}\nhtml body.winkbeds-t-25 .order-form__wrapper .fenix-ship-to{\n  display: none;\n}\nhtml body.winkbeds-t-25 .order-form__option .fancy-select{\n  height: 50px;\n}\n@media(max-width:575px){\n  html body.winkbeds-t-25 .order-form .order-form__total-savings.show{\n    left: -70px;\n\n  }\n  html body.winkbeds-t-25 #bread-checkout-btn-product>div{\n    text-align: left;\n    margin-left: 12px;\n  }\n  html body .order-form__options .order-form__option:last-of-type label:after,\n  html body .order-form__options .order-form__option:first-of-type label:after{\n    font-size: 17px;\n  }\n}\n\n\nhtml body.winkbeds-t-25 .buybox-tabs .tabs__nav>.tabs__tab:first-of-type{\n  order: 2;\n}\nhtml body.winkbeds-t-25 .buybox-tabs .tabs__nav>.tabs__tab:last-of-type{\n  order: 3;\n}\n\nhtml body.winkbeds-t-25 .buybox-tabs .tabs__tab{\n  font-size: 15px;\n  font-weight: 500;\n  line-height: 17.25px;\n  letter-spacing: unset;\n  padding-bottom: 12px;\n}\nhtml body.winkbeds-t-25 .order-form .newDeliveryEstimate {\n  font-size: 15px;\n  font-weight: 500;\n  line-height: 17.25px;\n}\nhtml body.other_time #estimate-text,\nhtml body.eve_time .newDeliveryEstimate {\n  display: none;\n}\n\nhtml body.eve_time #estimate-text {\n  display: block;\n}\nhtml body.winkbeds-t-25 #estimate-text {\n  font-size: 15px;\n}","js":function(convertContext){ 
(function () {
    try {
      /* main variables */
      var debug = 0;
      var variation_name = "";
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
            console && console.log(this);
          },
          waitForElement: function (
            selector,
            trigger,
            delayInterval,
            delayTimeout
          ) {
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
          live: function (selector, event, callback, context) {
            /****Helper Functions****/
            // helper for enabling IE 8 event bindings
            function addEvent(el, type, handler) {
              if (el.attachEvent) el.attachEvent("on" + type, handler);
              else el.addEventListener(type, handler);
            }
            // matches polyfill
            this && this.Element &&
              (function (ElementPrototype) {
                ElementPrototype.matches =
                  ElementPrototype.matches ||
                  ElementPrototype.matchesSelector ||
                  ElementPrototype.webkitMatchesSelector ||
                  ElementPrototype.msMatchesSelector ||
                  function (selector) {
                    var node = this,
                      nodes = (
                        node.parentNode || node.document
                      ).querySelectorAll(selector),
                      i = -1;
                    while (nodes[++i] && nodes[i] != node);
                    return !!nodes[i];
                  };
              })(Element.prototype);
            // live binding helper using matchesSelector
            function live(selector, event, callback, context) {
              addEvent(context || document, event, function (e) {
                var found,
                  el = e.target || e.srcElement;
                while (
                  el &&
                  el.matches &&
                  el !== context &&
                  !(found = el.matches(selector))
                )
                  el = el.parentElement;
                if (found) callback.call(el, e);
              });
            }
            live(selector, event, callback, context);
          }
        };
        return function (selector) {
          return new bm(selector);
        };
      });
  
      var newBenifitContent = `<li>Includes both cushioning comfort and deep support</li>
  <li>Sleeps cool with optimal mattress breathability</li>
  <li>Ideal for back pain, hip pain, or shoulder pain</li>`;
  
      var deliveryText =
        `<div class='newDeliveryEstimate'>
  <div class="otherTime">
      Order
      <span>Today</span>, get it as early as
      <span class="deliveryDate"> </span>
  </div>
  </div>`;
  
      var newFeatures =`<li>Unique hybrid design merging foams &amp; innersprings</li> <li>Euro-pillow top with gel infused foams</li> <li>100% natural Eucalyptus-derived Tencel® cover</li> <li>Extra-Edge™ anti-sag support</li> <li>SleepCalm™ motion isolation technology</li> <li>Our 3-Step Back-Relief System™</li>`;
  
  
      var helper = _$();
      /* Variation Init */
      function priceWithoutDecimal() {
        var price = document.querySelector(".order-form-price-row .price-row__pay-option-price").innerText;
        // decimals index
        var decimalPosition = price.indexOf(".");
        //If decimal position available
        if (decimalPosition !== -1) {
          var priceWithoutCents = price.substring(0, decimalPosition);
          // console.log(priceWithoutCents);
          document.querySelector(".bm-newPrice").innerHTML = priceWithoutCents;
        }
      }
      function append_content() {
        // Rating text change
        helper.waitForElement('.order-form .order-form__rating a.text-m', function () {
          // Change position of Add to cart CTA
          var savings = document.querySelector('.order-form__total-savings');
          var atc = document.querySelector('.order-form__add');
          savings.parentNode.insertBefore(atc, savings.nextSibling);
          if (document.querySelector('.order-form .order-form__rating a.text-m')) {
            document.querySelector('.order-form .order-form__rating a.text-m').innerHTML = '<u>Rated <b>4.8</b> from <b>8419</b> Reviews</u>';
          }
          // Size bottom text change
          if (document.querySelector('div.order-form__option > div.order-form__option-note')) {
            document.querySelector('div.order-form__option > div.order-form__option-note').innerHTML = '<a class="order-form__option-note">   <span class="order-form__option-note--span">Size guide</span></a>';
          }
          // Firmness bottom text change
          if (document.querySelector('div.order-form__option > a.order-form__option-note')) {
            document.querySelector('div.order-form__option > a.order-form__option-note').innerHTML = '<span class="order-form__option-note--span">Which firmness is right for you?</span>';
          }
          // Add "Only"
          if (document.querySelector('div.order-form__compare-at > SPAN')) {
            document.querySelector('div.order-form__compare-at > SPAN').innerHTML = 'Only';
          }
          // // Add "Was" if not already present
          // if (!document.querySelector('.cre-was-price') && document.querySelector('div.order-form-price-row > SPAN.strike.price-row__strike-price')) {
          //   document.querySelector('div.order-form-price-row > SPAN.strike.price-row__strike-price').insertAdjacentHTML("afterend", '<span class="cre-was-price "><strike>Was&nbsp;</strike></span>');
          // }
          // Add "Save $300!" if not already present
          if (!document.querySelector('.order-form__total-savings.show') && document.querySelector('div.order-form-price-row > SPAN.strike.price-row__strike-price')) {
            document.querySelector('div.order-form-price-row > SPAN.strike.price-row__strike-price').insertAdjacentHTML("afterend", '<div class="order-form__total-savings show"> Save $300 </div>');
          }
          // Add "Free Shipping" if not already present
          if (!document.querySelector('.cre-free-shipping') && document.querySelector('div.size-firmness > div.order-form__pay-options')) {
            document.querySelector('div.size-firmness > div.order-form__pay-options').insertAdjacentHTML("beforebegin", '<div class="cre-free-shipping">  <div class="cre-free-shipping-note">Free shipping. Free & easy returns (including pick-up).</div></div>');
          }
          if (!document.querySelector(".bm-newPrice")) {
            document.querySelector(".order-form__compare-at").insertAdjacentHTML("afterend", "<div class='bm-newPrice'></div>")
          }
          priceWithoutDecimal()
        }, 50, 15000)
      }
      function init() {
        
        if (!document.querySelector("body").classList.contains("winkbeds-t-25")) {
        //  console.log('first step for code run ')
          document.querySelector('body').classList.add('winkbeds-t-25')
          helper.waitForElement(".shop-faqs .shop-faqs__content .shop-faqs__column:nth-child(2) .concertina:first-child", function () {
            var content = document.querySelectorAll(".concertina")[2];
            var anchor = document.querySelector('.shop-faqs__intro');
            helper.live('select[name="size-select"]+.order-form__option-note', "click", function (event) {
              event.preventDefault();
              content.classList.add("concertina--open");
              anchor.scrollIntoView();
            })
          }, 50, 5000)
  
  
          append_content();
  
          // New code 
          // chnage placeholder value 
          document.querySelector('.order-form .size-firmness .order-form__options select option[value="Luxury Firm"]').innerHTML = "Luxury Firm (Most Popular)";
  
          // Change label of SIZE 
          document.querySelector('.buybox-tabs .tabs__nav .tabs__tab:first-of-type').innerHTML = "Features"
  
          helper.waitForElement("#bread-checkout-btn-product>div", function () {
            document.querySelector('#bread-checkout-btn-product>div').insertAdjacentHTML("afterbegin", '<span>Buy now, pay over time from &nbsp;</span>')
            document.querySelector('.order-form .order-form__pay-options').insertAdjacentHTML("afterbegin", '<div class="pay-img"> <img src="https://d27c6j8064skg9.cloudfront.net/ConversionRateExpert/WinkBeds/25/breadPay.png"> </div>')
  
          }, 50, 15000)
  
         
  
  
          helper.waitForElement(".buybox-tabs .buybox-tabs-panel ul li ", function () {
            setTimeout(function () {
              document.querySelector(".buybox-tabs .tabs__nav .tabs__tab:nth-child(2)").click()
              document.querySelector(".buybox-tabs .buybox-tabs-panel ul").innerHTML = newBenifitContent;
            }, 1000)
          }, 50, 15000)
  
  
          helper.waitForElement("#estimate-text", function () {
            var interval = setInterval(function () {
              if (text != "") {
                var text = document.querySelector('#estimate-text').innerHTML;
                if (text.toLowerCase().includes("today")) {
                  clearInterval(interval)
                  document.querySelector('#fenix-estimates #fenix-pdp-estimate').insertAdjacentHTML("afterbegin", deliveryText);
                  document.querySelector('body').classList.add('other_time');
                  if (document.querySelector('#estimate-text .message-color-code')) {
                    var date = document.querySelector('#estimate-text .message-color-code').innerHTML
                    document.querySelector("span.deliveryDate").innerHTML = date;
                  }
                } else if (text.includes("within")) {
                  clearInterval(interval)
                  document.querySelector('body').classList.add('eve_time');
                  var eveText = document.querySelector("#fenix-pdp-estimate #estimate-text");
                //  console.log()
                  var content = eveText.innerHTML;
                  content = content.replace(/within/g, "in");
                  content = content.replace("Hours","Hrs");
                  content = content.replace("Minutes", "Mins");
                  content = content.replace("Get", "get");
                  eveText.innerHTML = content;
                }
              }
            }, 1000)
            setTimeout(function () {
              clearInterval(interval)
            }, 8000)
          }, 50, 5000)
       
        }
      }
  
  
      helper.live("#size-select , #firmness-select ", "change", function () {
        setTimeout(function () {
          priceWithoutDecimal()
        }, 100)
      })
      helper.live(".buybox-tabs .tabs__tab:nth-child(2)", "click", function () {
        setTimeout(function () {
          document.querySelector(".buybox-tabs .buybox-tabs-panel ul").innerHTML = newBenifitContent;
        }, 500)
      })
      helper.live(".buybox-tabs .tabs__tab:first-child", "click", function () {
     //   console.log("fdjvbh")
        setTimeout(function () {
          document.querySelector(".buybox-tabs .buybox-tabs-panel ul").innerHTML = newFeatures;
        }, 500)
      })
      /* Initialise variation */
      helper.waitForElement("div.size-firmness > div.order-form__pay-options", init, 50, 20000);
    } catch (e) {
      if (debug) console.log(e, "error in Test" + variation_name);
    }
  })();
}}}],"traffic_allocation":33.33},{"id":"1003154774","name":"Var #1003154774","key":null,"status":"stopped","changes":[{"id":1003124963,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003124964,"type":"customCode","data":{"css":"html body.winkbeds-t-33 .order-form{\n  padding-top: 41px;\n  padding-bottom: 46px;\n  padding-left: 43px;\n  padding-right: 53px;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__accessories-tray,\nhtml body.winkbeds-t-33 .order-form .order-form__firmness-chart,\nhtml body.winkbeds-t-33 .order-form #extend-offer,\nhtml body.winkbeds-t-33 .order-form .order-hot-item,\nhtml body.winkbeds-t-33 .order-form .order-free-shipping-area {\n  display: none;\n}\nhtml body.winkbeds-t-33 .order-form .size-firmness {\n  margin-top: 46px;\n  margin-bottom: 20px;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__option-note {\n  margin-top: 8px;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__option-note--span {\n  text-transform: none;\n  font-weight: 400;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__option-note:hover {\n  cursor: pointer;\n}\nhtml body.winkbeds-t-33 .order-form .button {\n  width: calc(100% - 32px);\n  margin: 24px 16px 0;\n  padding: 18px 25px;\n}\nhtml body.winkbeds-t-33 .order-form .cre-free-shipping {\n  padding: 0 16px;\n  margin-top: 12px;\n}\nhtml body.winkbeds-t-33 .order-form .cre-free-shipping-note {\n  text-align: center;\n  font-size: 15px;\n  font-weight: 500;\n  line-height: 17.25px;\n}\n\nhtml body.winkbeds-t-33 .order-form .order-form-price-row {\n  \/* margin-right: -74px; *\/\n  justify-content: flex-start;\n  margin-top: 48px;\n}\nhtml body.winkbeds-t-33 .order-form .price-row__strike-price {\n  top: -27px;\n  display: inherit;\n}\n@media (min-width: 480px) {\n  html body.winkbeds-t-33 .order-form .order-form-price-row .price-row__pay-option-price {\n    font-size: 34px;\n  }\n}\nhtml body.winkbeds-t-33 .order-form .order-form__pay-options{\n  display: none;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__total-savings {\n  display: block;\n  margin-top: 14px;\n  text-align: left;\n  font-size: 15px;\n  font-weight: 500;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__total-savings a {\n  color: #A5AFD4;\n  text-decoration: underline;\n  cursor: pointer;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__total-savings a:hover{\n  text-decoration: underline;\n  color: #fff;\n}\n\nhtml body.winkbeds-t-33 .order-form .additional-product-form{\n  padding-left: 16px;\n  padding-right: 16px;\n\n}\n\nhtml body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form-content{\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  flex-wrap: nowrap;\n  padding: 10px;\n  gap: 10px;\n  border: 1px solid white;\n  border-radius: 8px;\n  padding-top: 16px;\n  padding-bottom: 16px;\n}\n\n\n\nhtml body.winkbeds-t-33 .order-form .additional-product-form input[type=checkbox]{\n  background-color: white;\n  width: 20px;\n  height: 20px;\n  border: 1px #DAE0E6 solid;\n  border-radius: 5px;\n  cursor: pointer;\n  \/* appearance: none;\n  -webkit-appearance: none; *\/\n  outline: none;\n}\n\nhtml body.winkbeds-t-33 .order-form .additional-product-form input[type=checkbox]:checked{\n  background-color: initial !important;\n}\n\n\nhtml body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form_text{\n  width: max-content;\n}\n\nhtml body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form_text h4{\n  font-weight: 600;\n  flex-shrink: 0;\n  font-size: 15px;\n  width: fit-content;\n  line-height: 18px;\n  margin-bottom: 4px;\n}\n\nhtml body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form_text p{\n  font-size: 13px;\n  font-weight: 400;\n  line-height: 20px;\n}\n\nhtml body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form_image{\n  width: 88px;\n  height: 56px;\n}\n\n@media (max-width: 767px) {\n  html body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form-content {\n    justify-content: start;\n    flex-wrap: wrap;\n  }\n  html body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form-content > * {\n    \/* width: calc(50% - 12px);  *\/\n    \/* Make each child take 50% of the width with some spacing *\/\n    margin-right: 12px; \/* Add some spacing between the children *\/\n  }\n\n  html body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form_text h4{\n    line-height: 17px;\n  }\n  .additional-product-form .additional-product-form-content > :nth-child(2) {\n    order: 2; \/* Move the 2nd child to the second row *\/\n  }\n  html body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form_text p br{\n    display: none;\n  }\n  html body .order-form .order-form__option-note .order-form__option-note--span{\n    width: max-content !important;\n  }\n  html body .order-form a.order-form__option-note .order-form__option-note--span{\n    top: -21px;\n  }\n  html body .order-form div.order-form__option-note .order-form__option-note--span{\n    top: -20px;\n  }\n  html body.winkbeds-t-33 .order-form{\n    padding-left: 0;\n    padding-right: 0;\n  }\n}\n\nhtml body.winkbeds-t-33 .order-form .order-form__total-savings.show {\n  display: initial;\n  position: relative;\n  color: #fff;\n  text-transform: uppercase;\n  left: -74px;\n  white-space: nowrap;\n  bottom: 6px;\n}\n\nhtml body.winkbeds-t-33 .order-form .order-form__add.button{\n  margin-top: 40px;\n}\n\nhtml body.winkbeds-t-33 .order-form .order-form__compare-at {\n  margin-top: -17px;\n}\n@media (min-width: 480px) {\n  html body.winkbeds-t-33 .order-form .order-form__compare-at {\n    font-size: 16px;\n  }\n}\nhtml body.winkbeds-t-33 .order-form .cre-was-price {\n  position: relative;\n  top: -10px;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__compare-at {\n  order: 1;\n}\nhtml body.winkbeds-t-33 .order-form .price-row__pay-option-price {\n  display: none ;\n}\nhtml body.winkbeds-t-33 .order-form .cre-was-price {\n  order: 3;\n}\nhtml body.winkbeds-t-33 .order-form .price-row__strike-price {\n  order: 4;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__total-savings.show {\n  order: 5;\n  font-size: 15px;\n  font-family: 'Poppins';\n}\nhtml body.winkbeds-t-33  .order-form__wrapper .order-form__usa{\n  display: none;\n}\nhtml body.winkbeds-t-33 .bm-newPrice{\n  font-size: 35px;\n  order: 2;\n  position: relative;\n    font-weight: 900;\n    margin: 0px 10px 0px 5px;\n    top: -0.1em;\n}\n\n\n\n\/* New Css  *\/\n\n\/* existing section remove  *\/\n.order-customer-service,\n.order-form-review,\n.order-form__pay-options .order-form__pay-option-divider,\n.order-form__pay-options .order-form__pay-option:last-of-type,\n.bread-offer .bread-offer-qualify{\n  display: none;\n}\n\nmain.main section.order .order-form__wrapper .order-form{\n  border-radius: 15px;\n}\n#bread-checkout-btn-product a{\n  color: #a5afd4 !important;\n  text-decoration: underline !important;\n  text-transform: lowercase;\n}\n#bread-checkout-btn-product>div{\n  font-size: 15px;\n  font-style: normal;\n  font-weight: 500;\n  line-height: 18.3px;\n}\n.order-form .size-firmness{\n   border: none;\n}\n.order-form .size-firmness .label-area{\n  display: none;\n}\n.order-form .size-firmness .order-form__options{\n  flex-direction: column;\n  margin-bottom: 33px;\n}\n.order-form .size-firmness .order-form__options>div:first-of-type,\n.order-form .size-firmness .order-form__options>div>select{\n  order: 2;\n}\n.order-form .size-firmness .order-form__options>div{\n  display: flex;\n  flex-direction: column;\n}\n.order-form .size-firmness .order-form__options select{\n  color: #272D37;\n  font-size: 15px;\n  font-weight: 500;\n  text-transform: capitalize;\n}\n.order-form__pay-options>div:first-of-type{\n  max-width: 80px;\n}\n.order-form__pay-options>div:first-of-type>img{\n  width: 100%;\n}\nhtml body .order-form__options .order-form__option:last-of-type a.order-form__option-note>span,\nhtml body .order-form__options .order-form__option:last-of-type label,\nhtml body .order-form__options .order-form__option:first-of-type label{\n  font-size: 0;\n}\nhtml body .order-form__options .order-form__option:last-of-type a.order-form__option-note>span:after{\n  content: 'Firmness guide';\n  font-size: 15px;\n}\nhtml body .order-form__options .order-form__option:last-of-type label:after{\n  content: 'Select Firmness:';\n  font-size: 18px;\n}\nhtml body .order-form__options .order-form__option:first-of-type label:after{\n  content: 'Select Size:';\n  font-size: 18px;\n}\n\nhtml body .order-form label[for=\"size-select\"]{\n  width: 40%;\n  display: inline-block;\n  margin-bottom: 0;\n}\nhtml body .order-form  .order-form__option-note{\n  margin-top: 0 !important;\n}\nhtml body .order-form  .order-form__option-note .order-form__option-note--span{\n  display: flex;\n  justify-content: flex-end;\n  width: 35%;\n  float: right;\n    position: relative;\n    top: -18px;\n}\nhtml body .order-form .size-firmness .order-form__options>div:first-of-type{\n  margin-top: 24px;\n}\nhtml body .order-form .order-form__pay-options{\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n}\nhtml body .order-form .order-form__pay-options .payments{\n  padding: 0;\n}\nhtml body .order-form .order-form__pay-options{\n  padding-top: 20px;\n}\nhtml body.winkbeds-t-33 .order-form .size-firmness{\n  margin-bottom: 0;\n}\nspan.strike.price-row__strike-price:before {\n  content: \"Was\";\n  margin-right: 6px;\n}\nhtml body.winkbeds-t-33 .order-form .price-row__strike-price{\n  position: relative;\n  left: -88px;\n  top: -28px;\n}\nhtml body .order-form__total-savings.show{\n  background: url(https:\/\/d27c6j8064skg9.cloudfront.net\/ConversionRateExpert\/WinkBeds\/25\/Group+1.svg);\n  background-size: cover;\n  background-repeat: no-repeat;\n  padding: 10px 25px;\n   background-position: center center;\n  font-weight: 300;\n\n}\nhtml body.winkbeds-t-33 .order-form__wrapper  .order-form__rating a>u{\n  text-decoration: none;\n}\nhtml body.winkbeds-t-33 .order-form__wrapper .fenix-ship-to{\n  display: none;\n}\nhtml body.winkbeds-t-33 .order-form__option .fancy-select{\n  height: 50px;\n}\n@media(max-width:575px){\n  html body.winkbeds-t-33 .order-form .order-form__total-savings.show{\n    left: -70px;\n\n  }\n  html body.winkbeds-t-33 #bread-checkout-btn-product>div{\n    text-align: left;\n    margin-left: 12px;\n  }\n  html body .order-form__options .order-form__option:last-of-type label:after,\n  html body .order-form__options .order-form__option:first-of-type label:after{\n    font-size: 17px;\n  }\n}\n\n\nhtml body.winkbeds-t-33 .buybox-tabs .tabs__nav>.tabs__tab:first-of-type{\n  order: 2;\n}\nhtml body.winkbeds-t-33 .buybox-tabs .tabs__nav>.tabs__tab:last-of-type{\n  order: 3;\n}\n\nhtml body.winkbeds-t-33 .buybox-tabs .tabs__tab{\n  font-size: 15px;\n  font-weight: 500;\n  line-height: 17.25px;\n  letter-spacing: unset;\n  padding-bottom: 12px;\n}\nhtml body.winkbeds-t-33 .order-form .newDeliveryEstimate {\n  font-size: 15px;\n  font-weight: 500;\n  line-height: 17.25px;\n}\nhtml body.other_time #estimate-text,\nhtml body.eve_time .newDeliveryEstimate {\n  display: none;\n}\n\nhtml body.eve_time #estimate-text {\n  display: block;\n}\nhtml body.winkbeds-t-33 #estimate-text {\n  font-size: 15px;\n}","js":function(convertContext){ 
(function() {
  try {
    /* main variables */
    var debug = 1;
    var variation_name = "winkbeds-t-33";
    /* helper library */
    var _$;
    !(function(factory) {
      _$ = factory();
    })(function() {
      var bm = function(s) {
        if (typeof s === "string") {
          this.value = Array.prototype.slice.call(document.querySelectorAll(s));
        }
        if (typeof s === "object") {
          this.value = [s];
        }
      };
      bm.prototype = {
        eq: function(n) {
          this.value = [this.value[n]];
          return this;
        },
        each: function(fn) {
          [].forEach.call(this.value, fn);
          return this;
        },
        log: function() {
          console && console.log(this);
        },
        waitForElement: function(
          selector,
          trigger,
          delayInterval,
          delayTimeout
        ) {
          var interval = setInterval(function() {
            if (_$(selector).value.length) {
              clearInterval(interval);
              trigger();
            }
          }, delayInterval);
          setTimeout(function() {
            clearInterval(interval);
          }, delayTimeout);
        },
        live: function(selector, event, callback, context) {
          /****Helper Functions****/
          // helper for enabling IE 8 event bindings
          function addEvent(el, type, handler) {
            if (el.attachEvent) el.attachEvent("on" + type, handler);
            else el.addEventListener(type, handler);
          }
          // matches polyfill
          this && this.Element &&
            (function(ElementPrototype) {
              ElementPrototype.matches =
                ElementPrototype.matches ||
                ElementPrototype.matchesSelector ||
                ElementPrototype.webkitMatchesSelector ||
                ElementPrototype.msMatchesSelector ||
                function(selector) {
                  var node = this,
                    nodes = (
                      node.parentNode || node.document
                    ).querySelectorAll(selector),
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
              while (
                el &&
                el.matches &&
                el !== context &&
                !(found = el.matches(selector))
              )
                el = el.parentElement;
              if (found) callback.call(el, e);
            });
          }
          live(selector, event, callback, context);
        }
      };
      return function(selector) {
        return new bm(selector);
      };
    });

    var newBenifitContent = `<li>Includes both cushioning comfort and deep support</li>
          <li>Sleeps cool with optimal mattress breathability</li>
          <li>Ideal for back pain, hip pain, or shoulder pain</li>`;

    var deliveryText =
      `<div class='newDeliveryEstimate'>
        <div class="otherTime">
            Order
            <span>Today</span>, get it as early as
            <span class="deliveryDate"> </span>
        </div>
      </div>`;

    var newFeatures = `<li>Unique hybrid design merging foams &amp; innersprings</li> <li>Euro-pillow top with gel infused foams</li> <li>100% natural Eucalyptus-derived Tencel® cover</li> <li>Extra-Edge™ anti-sag support</li> <li>SleepCalm™ motion isolation technology</li> <li>Our 3-Step Back-Relief System™</li>`;

    function savingsText(text) {
      var regexPattern = /\$\d+\.\d+\/mo\*/;
      var extractedString = text.match(regexPattern);
      return "Or buy now, pay later from as low as <span>" + extractedString[0] + " </span>" +
        '<a>Learn more</a>'
    };

    var mattressProtectorContent = '<div class="additional-product-form">' +
    '<div class="additional-product-form-content">'+
      '<input type="checkbox" id="additional-product-form_checkbox">' +
      '<div class="additional-product-form_text">' +
      '<h4>Add a DreamSmart Mattress Protector - $<span id="additional-product-form_price">99</span></h4>' +
      '<p>Designed to perfectly fit your WinkBed and keep it fresh, clean & stain-free for life.</p></div>' +
      '<img class="additional-product-form_image" src="https://d27c6j8064skg9.cloudfront.net/ConversionRateExpert/WinkBeds/33/mattress-protector.svg" alt="product thumbnail">' +
      '</div>'+
      '</div>'
    var products = {
      "Queen": {
        id: 29975553540175,
        quantity: 1
      },
      "Twin": {
        id: 29975553409103,
        quantity: 1
      },
      "Twin XL": {
        id: 29975553474639,
        quantity: 1
      },
      "Full": {
        id: 29975553507407,
        quantity: 1
      },
      "King": {
        id: 29975553572943,
        quantity: 1
      },
      "Cal. King": {
        id: 29975553605711,
        quantity: 1
      }
    };

    var productPrice = {
      "Queen": 99,
      "Twin": 69,
      "Twin XL": 69,
      "Full": 79,
      "King": 119,
      "Cal. King": 119
    };
    var sizeToDimension = {
      "Queen": '60" x 80"',
      "Twin": '38" x 75"',
      "Twin XL": '38" x 80"',
      "Full": '54" x 75"',
      "King": '76" x 80"',
      "Cal. King": '72" x 84"'
    };
    

    function modalMattress(mattressSize, mattressPrice) {

      var mattressModalContent =
        '<div id="test-mattress-modal" class="pop-cart__item">' +
        '<div class="pop-cart__item-image" style="background-image: url(&quot;https://cdn.shopify.com/s/files/1/1579/9923/products/MattressCover-angled.jpg?v=1662478768&quot;);"></div>' +
        '<div class="pop-cart__item-pricing">' +
        '<div class="pop-cart__item-pricing-line">' +
        '<h3 class="pop-cart__item-title">' + mattressSize + ' DreamSmart Mattress Protector</h3>' +
        '<div class="pop-cart__item-price">' +
        '<strong>$' + mattressPrice + '</strong>' +
        '</div>' +
        '</div>' +
        '<div class="pop-cart__item-pricing-line">' +
        '<ul>' +
        '<li>FitSkirt™ deep sizing technology fits mattresses up to 18"</li>' +
        '<li>Keeps your bed clean and cool</li>' +
        '<li>100% waterproof and hypoallergenic</li>' +
        '<li>Due to the nature of this product it is not returnable</li>' +
        '</ul>' +
        '</div>' +
        '<div class="pop-cart__item-pricing-line pop-cart__item-pricing-line--start"></div>' +
        '</div>' +
        '</div>';
      return mattressModalContent;

    }

    function observeChildChanges(targetSelector, childSelector, callback) {

      if (document.querySelector(targetSelector)) {
        var targetNode = document.querySelector(targetSelector);

        var config = {
          childList: true
        };
        var observer = new MutationObserver(function(mutationsList, observer) {
          for (var i = 0; i < mutationsList.length; i++) {
            var mutation = mutationsList[i];
            if (mutation.type === 'childList') {
              var childNodes = Array.from(targetNode.querySelectorAll(childSelector));
              callback(childNodes);
            }
          }
        });
        observer.observe(targetNode, config);
        // Return the observer so it can be disconnected later if needed
        return observer;
      }

    }
    function observeInnerTextChanges(selector, callback) {
      
      if (document.querySelector(selector)) {
        
        var targetNode = document.querySelector(selector);
        
        var observer = new MutationObserver(function (mutationsList, observer) {
          
          callback(targetNode.innerText);
        });
        
        observer.observe(targetNode, { characterData: true, subtree: true });
        
        // Return the observer so it can be disconnected later if needed
        return observer;
      }
    }
    function appendDimensions(){
          var sizeOptions = document.querySelectorAll("select#size-select option");
          sizeOptions.forEach(function (option) {
            if(sizeToDimension[option.value]){
              option.textContent +=": "+sizeToDimension[option.value]
            }
          });
    }
    var helper = _$();
    /* Variation Init */
    function priceWithoutDecimal() {
      var price = document.querySelector(".order-form-price-row .price-row__pay-option-price").innerText;
      // decimals index
      var decimalPosition = price.indexOf(".");
      //If decimal position available
      if (decimalPosition !== -1) {
        var priceWithoutCents = price.substring(0, decimalPosition);
        document.querySelector(".bm-newPrice").innerHTML = priceWithoutCents;
      }
    }

    function append_content() {
      // Rating text change
      helper.waitForElement('.order-form .order-form__rating a.text-m', function() {
        // Change position of Add to cart CTA
        var savings = document.querySelector('.order-form__total-savings');
        var atc = document.querySelector('.order-form__add');
        savings.parentNode.insertBefore(atc, savings.nextSibling);
        if (document.querySelector('.order-form .order-form__rating a.text-m')) {
          document.querySelector('.order-form .order-form__rating a.text-m').innerHTML = '<u>Rated <b>4.8</b> from <b>8419</b> Reviews</u>';
        }
        // Size bottom text change
        if (document.querySelector('div.order-form__option > div.order-form__option-note')) {
          document.querySelector('div.order-form__option > div.order-form__option-note').innerHTML = '<a class="order-form__option-note">   <span class="order-form__option-note--span">Dimensions & weights</span></a>';
        }
        // Firmness bottom text change
        if (document.querySelector('div.order-form__option > a.order-form__option-note')) {
          document.querySelector('div.order-form__option > a.order-form__option-note').innerHTML = '<span class="order-form__option-note--span">Which firmness is right for you?</span>';
        }
        // Add "Only"
        if (document.querySelector('div.order-form__compare-at > SPAN')) {
          document.querySelector('div.order-form__compare-at > SPAN').innerHTML = 'Only';
        }
        // // Add "Was" if not already present
        // if (!document.querySelector('.cre-was-price') && document.querySelector('div.order-form-price-row > SPAN.strike.price-row__strike-price')) {
        //   document.querySelector('div.order-form-price-row > SPAN.strike.price-row__strike-price').insertAdjacentHTML("afterend", '<span class="cre-was-price "><strike>Was&nbsp;</strike></span>');
        // }
        // Add "Save $300!" if not already present
        if (!document.querySelector('.order-form__total-savings.show') && document.querySelector('div.order-form-price-row > SPAN.strike.price-row__strike-price')) {
          document.querySelector('div.order-form-price-row > SPAN.strike.price-row__strike-price').insertAdjacentHTML("afterend", '<div class="order-form__total-savings show"> Save $300 </div>');
          var strikePrice = document.querySelector('div.order-form-price-row > SPAN.strike.price-row__strike-price');
          var clonedStrikePrice = strikePrice.cloneNode(true);
          clonedStrikePrice.textContent = strikePrice.textContent;
          clonedStrikePrice.id = "test-cloned-strike";
          strikePrice.insertAdjacentElement("afterend",clonedStrikePrice);
          strikePrice.style.display = "none";
          var newSavingText =
            document.querySelector(".order-form__pay-options .order-form__pay-option.payments a").textContent;
          document.querySelectorAll('.order-form__total-savings')[1].innerHTML = savingsText(newSavingText);
          document.querySelector('.order-form__total-savings a').addEventListener("click", function() {
            document.querySelector(".order-form__pay-options .order-form__pay-option.payments a").click();
          })
        }
        // Add "Free Shipping" if not already present
        if (!document.querySelector('.cre-free-shipping') && document.querySelector('div.size-firmness > div.order-form__pay-options')) {
          document.querySelector('div.size-firmness > div.order-form__pay-options').insertAdjacentHTML("beforebegin", '<div class="cre-free-shipping">  <div class="cre-free-shipping-note">Free shipping. Free & easy returns (incl. pick-up).</div></div>');
        }
        if (!document.querySelector(".bm-newPrice")) {
            document.querySelector(".order-form__compare-at").insertAdjacentHTML("afterend", "<div class='bm-newPrice'></div>")
        }
        priceWithoutDecimal()
      
        if (document.querySelector(".order-form__options")) {
         
          document.querySelector(".order-form__options").insertAdjacentHTML("afterend", mattressProtectorContent);
          if (document.getElementById("additional-product-form_checkbox").checked) {
            document.querySelector(".order-form__add.button").textContent = "ADD 2 ITEMS TO CART";
            var mattressSize = document.getElementById("size-select").value;
              var mattressPrice = productPrice[mattressSize];

              var newCurrent = mattressPrice,newWas = mattressPrice;

              var originalCurrent =parseFloat(document.querySelector(".price-row__pay-option-price").innerText.replace(/[^0-9.-]+/g, ''));
              newCurrent += originalCurrent;

              var originalWas = parseFloat(document.querySelector(".strike.price-row__strike-price:not(#test-cloned-strike)").innerText.replace(/[^0-9.-]+/g, ''));
              newWas += originalWas;
              var formattedCurrent = newCurrent.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              var formattedWas = newWas.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              document.querySelector(".bm-newPrice").innerText = formattedCurrent.split('.')[0];
              document.querySelector(".strike.price-row__strike-price#test-cloned-strike").innerText = formattedWas.split('.')[0];
          }

          document.getElementById("additional-product-form_checkbox").addEventListener("click", function() {
            if (document.getElementById("additional-product-form_checkbox").checked) {
              var mattressSize = document.getElementById("size-select").value;
              var mattressPrice = productPrice[mattressSize];

              var newCurrent = mattressPrice,newWas = mattressPrice;

              var originalCurrent =parseFloat(document.querySelector(".price-row__pay-option-price").innerText.replace(/[^0-9.-]+/g, ''));
              newCurrent += originalCurrent;

              var originalWas = parseFloat(document.querySelector(".strike.price-row__strike-price:not(#test-cloned-strike)").innerText.replace(/[^0-9.-]+/g, ''));
              newWas += originalWas;
              var formattedCurrent = newCurrent.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              var formattedWas = newWas.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              document.querySelector(".bm-newPrice").innerText = formattedCurrent.split('.')[0];
              document.querySelector(".strike.price-row__strike-price#test-cloned-strike").innerText = formattedWas.split('.')[0];
              document.querySelector(".order-form__add.button").textContent = "ADD 2 ITEMS TO CART";
            } else {
              var originalCurrent =parseFloat(document.querySelector(".price-row__pay-option-price").innerText.replace(/[^0-9.-]+/g, ''));
              var originalWas = parseFloat(document.querySelector(".strike.price-row__strike-price:not(#test-cloned-strike)").innerText.replace(/[^0-9.-]+/g, ''));
                var formattedCurrent = originalCurrent.toLocaleString('en-US', {
                  style: 'currency',
                  currency: 'USD'
                });
                var formattedWas = originalWas.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              document.querySelector(".bm-newPrice").innerText = formattedCurrent.split('.')[0];
              document.querySelector(".strike.price-row__strike-price#test-cloned-strike").innerText = formattedWas.split('.')[0];
              document.querySelector(".order-form__add.button").textContent = "ADD TO CART";
            }
          })

          if (document.getElementById("size-select") && document.getElementById("additional-product-form_price")) {
            document.getElementById("size-select").addEventListener("change", function(e) {
              var size = e.target.value;
              if (size.length > 0) {
                document.getElementById("additional-product-form_price").innerText = productPrice[size];
              }
              
            })
          }
        }
        if (document.getElementsByClassName("order-form__add button") && document.getElementById("size-select")) {

          document.getElementsByClassName("order-form__add button")[0].addEventListener("click", function() {

            if (document.getElementById("additional-product-form_checkbox").checked) {

              var mattressSize = document.getElementById("size-select").value;
              var mattressPrice = productPrice[mattressSize];

              var url = 'https://www.winkbeds.com/cart/add.js';

              // Convert payload to JSON
              var payloadJson = JSON.stringify(products[mattressSize]);

              // Create a new XMLHttpRequest object
              var xhr = new XMLHttpRequest();

              // Configure it: POST-request, URL, async
              xhr.open('POST', url, true);
              xhr.setRequestHeader('Content-Type', 'application/json');

              // Define a function to handle the response
              xhr.onreadystatechange = function() {
                if (xhr.readyState == 4 && xhr.status == 200) {
                  // code for cart modal
                  // if (document.getElementById("test-mattress-modal")) {
                  //   console.log("removing previous mattress content", variation_name);
                  //   document.getElementById("test-mattress-modal").remove();
                  // }
                  // helper.waitForElement(".pop-cart__items", function() {
                  //   document.querySelector(".pop-cart__item").insertAdjacentHTML("afterend", modalMattress(mattressSize, mattressPrice));

                  // }, 50, 2000);
                  document.querySelector(".order-form__add.button").textContent = "ADD TO CART";
                  document.getElementById("additional-product-form_checkbox").checked = false;
                }

              };

              // Send the request with the payload
              xhr.send(payloadJson);
            }
          })
        }

      }, 50, 15000)
    }

    function init() {

      if (!document.querySelector("body").classList.contains(variation_name)) {

        document.querySelector("body").classList.add(variation_name)
        helper.waitForElement(".shop-faqs .shop-faqs__content .shop-faqs__column:nth-child(2) .concertina:first-child", function() {
          var content = document.querySelectorAll(".concertina")[2];
          var anchor = document.querySelector('.shop-faqs__intro');
          helper.live('select[name="size-select"]+.order-form__option-note', "click", function(event) {
            event.preventDefault();
            content.classList.add("concertina--open");
            anchor.scrollIntoView();
          })
        }, 50, 5000);
        appendDimensions();
        var bmNewPriceObserver = observeInnerTextChanges('.price-row__pay-option-price', function (innerText) {
            if (document.getElementById("additional-product-form_checkbox").checked) {
              var mattressSize = document.getElementById("size-select").value;
              var mattressPrice = productPrice[mattressSize];
              var newCurrent = mattressPrice + parseFloat(innerText.replace(/[^0-9.-]+/g, ''));
              
              var formattedCurrent = newCurrent.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              document.querySelector(".bm-newPrice").innerText = formattedCurrent.split(".")[0];
            } else {
              var newCurrent = parseFloat(innerText.replace(/[^0-9.-]+/g, ''));
              
              var formattedCurrent = newCurrent.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              document.querySelector(".bm-newPrice").innerText = formattedCurrent.split(".")[0];;
            }
        });

        // Observer for .strike.price-row__strike-price
        var strikePriceObserver = observeInnerTextChanges('.strike.price-row__strike-price:not(#test-cloned-strike)', function (innerText) {
          
          if (document.getElementById("additional-product-form_checkbox").checked) {
              var mattressSize = document.getElementById("size-select").value;
              var mattressPrice = productPrice[mattressSize];
              var newWas = mattressPrice + parseFloat(innerText.replace(/[^0-9.-]+/g, ''));
              var formattedWas = newWas.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              document.querySelector(".strike.price-row__strike-price#test-cloned-strike").innerText = formattedWas.split(".")[0];
          }else{
              var newWas = parseFloat(innerText.replace(/[^0-9.-]+/g, ''));
              var formattedWas = newWas.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              if(document.querySelector(".strike.price-row__strike-price#test-cloned-strike")){
                document.querySelector(".strike.price-row__strike-price#test-cloned-strike").innerText = formattedWas.split(".")[0];
              }
          } 
        });
        
        // this code is for cart modal, commenting this for now
        // var myObserver = observeChildChanges('.pop-cart__items', '.pop-cart__item .pop-cart__item-pricing .pop-cart__item-pricing-line .pop-cart__item-price strong', function(childNodes) {
        //   var newTotal = 0;
        //   for (var i = 0; i < childNodes.length; i++) {
        //     newTotal += parseFloat(childNodes[i].textContent.replace(/[^0-9.-]+/g, ''))
        //   }
        //   var formattedPrice = newTotal.toLocaleString('en-US', {
        //     style: 'currency',
        //     currency: 'USD'
        //   });
        //   document.querySelector(".pop-cart__total-price").textContent = formattedPrice;
        //   document.querySelector(".pop-cart__stick-header-price").textContent = formattedPrice;
        // });
        append_content();

        // New code 
        // chnage placeholder value 
        document.querySelector('.order-form .size-firmness .order-form__options select option[value="Luxury Firm"]').innerHTML = "Luxury Firm (Most Popular)";

        // Change label of SIZE 
        document.querySelector('.buybox-tabs .tabs__nav .tabs__tab:first-of-type').innerHTML = "Features"

        helper.waitForElement("#bread-checkout-btn-product>div", function() {
          document.querySelector('#bread-checkout-btn-product>div').insertAdjacentHTML("afterbegin", '<span>Buy now, pay over time from &nbsp;</span>')
          document.querySelector('.order-form .order-form__pay-options').insertAdjacentHTML("afterbegin", '<div class="pay-img"> <img src="https://d27c6j8064skg9.cloudfront.net/ConversionRateExpert/WinkBeds/25/breadPay.png"> </div>')

        }, 50, 15000)




        helper.waitForElement(".buybox-tabs .buybox-tabs-panel ul li ", function() {
          setTimeout(function() {
            document.querySelector(".buybox-tabs .tabs__nav .tabs__tab:nth-child(2)").click()
            document.querySelector(".buybox-tabs .buybox-tabs-panel ul").innerHTML = newBenifitContent;
          }, 1000)
        }, 50, 15000)


        helper.waitForElement("#estimate-text", function() {
          var interval = setInterval(function() {
            if (text != "") {
              var text = document.querySelector('#estimate-text').innerHTML;
              if (text.toLowerCase().includes("today")) {
                clearInterval(interval)
                document.querySelector('#fenix-estimates #fenix-pdp-estimate').insertAdjacentHTML("afterbegin", deliveryText);
                document.querySelector('body').classList.add('other_time');
                if (document.querySelector('#estimate-text .message-color-code')) {
                  var date = document.querySelector('#estimate-text .message-color-code').innerHTML
                  document.querySelector("span.deliveryDate").innerHTML = date;
                }
              } else if (text.includes("within")) {
                clearInterval(interval)
                document.querySelector('body').classList.add('eve_time');
                var eveText = document.querySelector("#fenix-pdp-estimate #estimate-text");

                var content = eveText.innerHTML;
                content = content.replace(/within/g, "in");
                content = content.replace("Hours", "Hrs");
                content = content.replace("Minutes", "Mins");
                content = content.replace("Get", "get");
                eveText.innerHTML = content;
              }
            }
          }, 1000)
          setTimeout(function() {
            clearInterval(interval)
          }, 8000)
        }, 50, 5000)

      }
    }

    // helper.live("#size-select , #firmness-select ", "change", function() {
    //   setTimeout(function() {
    //     priceWithoutDecimal()
    //   }, 100)
    // })
    helper.live(".buybox-tabs .tabs__tab:nth-child(2)", "click", function() {
      setTimeout(function() {
        document.querySelector(".buybox-tabs .buybox-tabs-panel ul").innerHTML = newBenifitContent;
      }, 500)
    })
    helper.live(".buybox-tabs .tabs__tab:first-child", "click", function() {

      setTimeout(function() {
        document.querySelector(".buybox-tabs .buybox-tabs-panel ul").innerHTML = newFeatures;
      }, 500)
    })
    /* Initialise variation */
    helper.waitForElement("div.size-firmness > div.order-form__pay-options .order-form__pay-option.payments a", init, 50, 20000);
  } catch (e) {
    if (debug) console.log(e, "error in Test" + variation_name);
  }
})();
}}}],"traffic_allocation":33.33},{"id":"1003154775","name":"Var #1003154775","key":null,"status":"stopped","changes":[{"id":1003124965,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003124966,"type":"customCode","data":{"css":"html body.winkbeds-t-33 .order-form{\n  padding-top: 41px;\n  padding-bottom: 46px;\n  padding-left: 43px;\n  padding-right: 53px;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__accessories-tray,\nhtml body.winkbeds-t-33 .order-form .order-form__firmness-chart,\nhtml body.winkbeds-t-33 .order-form #extend-offer,\nhtml body.winkbeds-t-33 .order-form .order-hot-item,\nhtml body.winkbeds-t-33 .order-form .order-free-shipping-area {\n  display: none;\n}\nhtml body.winkbeds-t-33 .order-form .size-firmness {\n  margin-top: 46px;\n  margin-bottom: 20px;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__option-note {\n  margin-top: 8px;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__option-note--span {\n  text-transform: none;\n  font-weight: 400;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__option-note:hover {\n  cursor: pointer;\n}\nhtml body.winkbeds-t-33 .order-form .button {\n  width: calc(100% - 32px);\n  margin: 24px 16px 0;\n  padding: 18px 25px;\n}\nhtml body.winkbeds-t-33 .order-form .cre-free-shipping {\n  padding: 0 16px;\n  margin-top: 12px;\n}\nhtml body.winkbeds-t-33 .order-form .cre-free-shipping-note {\n  text-align: center;\n  font-size: 15px;\n  font-weight: 500;\n  line-height: 17.25px;\n}\n\nhtml body.winkbeds-t-33 .order-form .order-form-price-row {\n  \/* margin-right: -74px; *\/\n  justify-content: flex-start;\n  margin-top: 48px;\n}\nhtml body.winkbeds-t-33 .order-form .price-row__strike-price {\n  top: -27px;\n  display: inherit;\n}\n@media (min-width: 480px) {\n  html body.winkbeds-t-33 .order-form .order-form-price-row .price-row__pay-option-price {\n    font-size: 34px;\n  }\n}\nhtml body.winkbeds-t-33 .order-form .order-form__pay-options{\n  display: none;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__total-savings {\n  display: block;\n  margin-top: 14px;\n  text-align: left;\n  font-size: 15px;\n  font-weight: 500;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__total-savings a {\n  color: #A5AFD4;\n  text-decoration: underline;\n  cursor: pointer;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__total-savings a:hover{\n  text-decoration: underline;\n  color: #fff;\n}\n\nhtml body.winkbeds-t-33 .order-form .additional-product-form{\n  padding-left: 16px;\n  padding-right: 16px;\n\n}\n\nhtml body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form-content{\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  flex-wrap: nowrap;\n  padding: 10px;\n  gap: 10px;\n  border: 1px solid white;\n  border-radius: 8px;\n  padding-top: 16px;\n  padding-bottom: 16px;\n}\n\n\n\nhtml body.winkbeds-t-33 .order-form .additional-product-form input[type=checkbox]{\n  background-color: white;\n  width: 20px;\n  height: 20px;\n  border: 1px #DAE0E6 solid;\n  border-radius: 5px;\n  cursor: pointer;\n  \/* appearance: none;\n  -webkit-appearance: none; *\/\n  outline: none;\n}\n\nhtml body.winkbeds-t-33 .order-form .additional-product-form input[type=checkbox]:checked{\n  background-color: initial !important;\n}\n\n\nhtml body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form_text{\n  width: max-content;\n}\n\nhtml body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form_text h4{\n  font-weight: 600;\n  flex-shrink: 0;\n  font-size: 15px;\n  width: fit-content;\n  line-height: 18px;\n  margin-bottom: 4px;\n}\n\nhtml body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form_text p{\n  font-size: 13px;\n  font-weight: 400;\n  line-height: 20px;\n}\n\nhtml body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form_image{\n  width: 88px;\n  height: 56px;\n}\n\n@media (max-width: 767px) {\n  html body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form-content {\n    justify-content: start;\n    flex-wrap: wrap;\n  }\n  html body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form-content > * {\n    \/* width: calc(50% - 12px);  *\/\n    \/* Make each child take 50% of the width with some spacing *\/\n    margin-right: 12px; \/* Add some spacing between the children *\/\n  }\n\n  html body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form_text h4{\n    line-height: 17px;\n  }\n  .additional-product-form .additional-product-form-content > :nth-child(2) {\n    order: 2; \/* Move the 2nd child to the second row *\/\n  }\n  html body.winkbeds-t-33 .order-form .additional-product-form .additional-product-form_text p br{\n    display: none;\n  }\n  html body .order-form .order-form__option-note .order-form__option-note--span{\n    width: max-content !important;\n  }\n  html body .order-form a.order-form__option-note .order-form__option-note--span{\n    top: -21px;\n  }\n  html body .order-form div.order-form__option-note .order-form__option-note--span{\n    top: -20px;\n  }\n  html body.winkbeds-t-33 .order-form{\n    padding-left: 0;\n    padding-right: 0;\n  }\n}\n\nhtml body.winkbeds-t-33 .order-form .order-form__total-savings.show {\n  display: initial;\n  position: relative;\n  color: #fff;\n  text-transform: uppercase;\n  left: -74px;\n  white-space: nowrap;\n  bottom: 6px;\n}\n\nhtml body.winkbeds-t-33 .order-form .order-form__add.button{\n  margin-top: 40px;\n}\n\nhtml body.winkbeds-t-33 .order-form .order-form__compare-at {\n  margin-top: -17px;\n}\n@media (min-width: 480px) {\n  html body.winkbeds-t-33 .order-form .order-form__compare-at {\n    font-size: 16px;\n  }\n}\nhtml body.winkbeds-t-33 .order-form .cre-was-price {\n  position: relative;\n  top: -10px;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__compare-at {\n  order: 1;\n}\nhtml body.winkbeds-t-33 .order-form .price-row__pay-option-price {\n  display: none ;\n}\nhtml body.winkbeds-t-33 .order-form .cre-was-price {\n  order: 3;\n}\nhtml body.winkbeds-t-33 .order-form .price-row__strike-price {\n  order: 4;\n}\nhtml body.winkbeds-t-33 .order-form .order-form__total-savings.show {\n  order: 5;\n  font-size: 15px;\n  font-family: 'Poppins';\n}\nhtml body.winkbeds-t-33  .order-form__wrapper .order-form__usa{\n  display: none;\n}\nhtml body.winkbeds-t-33 .bm-newPrice{\n  font-size: 35px;\n  order: 2;\n  position: relative;\n    font-weight: 900;\n    margin: 0px 10px 0px 5px;\n    top: -0.1em;\n}\n\n\n\n\/* New Css  *\/\n\n\/* existing section remove  *\/\n.order-customer-service,\n.order-form-review,\n.order-form__pay-options .order-form__pay-option-divider,\n.order-form__pay-options .order-form__pay-option:last-of-type,\n.bread-offer .bread-offer-qualify{\n  display: none;\n}\n\nmain.main section.order .order-form__wrapper .order-form{\n  border-radius: 15px;\n}\n#bread-checkout-btn-product a{\n  color: #a5afd4 !important;\n  text-decoration: underline !important;\n  text-transform: lowercase;\n}\n#bread-checkout-btn-product>div{\n  font-size: 15px;\n  font-style: normal;\n  font-weight: 500;\n  line-height: 18.3px;\n}\n.order-form .size-firmness{\n   border: none;\n}\n.order-form .size-firmness .label-area{\n  display: none;\n}\n.order-form .size-firmness .order-form__options{\n  flex-direction: column;\n  margin-bottom: 33px;\n}\n.order-form .size-firmness .order-form__options>div:first-of-type,\n.order-form .size-firmness .order-form__options>div>select{\n  order: 2;\n}\n.order-form .size-firmness .order-form__options>div{\n  display: flex;\n  flex-direction: column;\n}\n.order-form .size-firmness .order-form__options select{\n  color: #272D37;\n  font-size: 15px;\n  font-weight: 500;\n  text-transform: capitalize;\n}\n.order-form__pay-options>div:first-of-type{\n  max-width: 80px;\n}\n.order-form__pay-options>div:first-of-type>img{\n  width: 100%;\n}\nhtml body .order-form__options .order-form__option:last-of-type a.order-form__option-note>span,\nhtml body .order-form__options .order-form__option:last-of-type label,\nhtml body .order-form__options .order-form__option:first-of-type label{\n  font-size: 0;\n}\nhtml body .order-form__options .order-form__option:last-of-type a.order-form__option-note>span:after{\n  content: 'Firmness guide';\n  font-size: 15px;\n}\nhtml body .order-form__options .order-form__option:last-of-type label:after{\n  content: 'Select Firmness:';\n  font-size: 18px;\n}\nhtml body .order-form__options .order-form__option:first-of-type label:after{\n  content: 'Select Size:';\n  font-size: 18px;\n}\n\nhtml body .order-form label[for=\"size-select\"]{\n  width: 40%;\n  display: inline-block;\n  margin-bottom: 0;\n}\nhtml body .order-form  .order-form__option-note{\n  margin-top: 0 !important;\n}\nhtml body .order-form  .order-form__option-note .order-form__option-note--span{\n  display: flex;\n  justify-content: flex-end;\n  width: 35%;\n  float: right;\n    position: relative;\n    top: -18px;\n}\nhtml body .order-form .size-firmness .order-form__options>div:first-of-type{\n  margin-top: 24px;\n}\nhtml body .order-form .order-form__pay-options{\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n}\nhtml body .order-form .order-form__pay-options .payments{\n  padding: 0;\n}\nhtml body .order-form .order-form__pay-options{\n  padding-top: 20px;\n}\nhtml body.winkbeds-t-33 .order-form .size-firmness{\n  margin-bottom: 0;\n}\nspan.strike.price-row__strike-price:before {\n  content: \"Was\";\n  margin-right: 6px;\n}\nhtml body.winkbeds-t-33 .order-form .price-row__strike-price{\n  position: relative;\n  left: -88px;\n  top: -28px;\n}\nhtml body .order-form__total-savings.show{\n  background: url(https:\/\/d27c6j8064skg9.cloudfront.net\/ConversionRateExpert\/WinkBeds\/25\/Group+1.svg);\n  background-size: cover;\n  background-repeat: no-repeat;\n  padding: 10px 25px;\n   background-position: center center;\n  font-weight: 300;\n\n}\nhtml body.winkbeds-t-33 .order-form__wrapper  .order-form__rating a>u{\n  text-decoration: none;\n}\nhtml body.winkbeds-t-33 .order-form__wrapper .fenix-ship-to{\n  display: none;\n}\nhtml body.winkbeds-t-33 .order-form__option .fancy-select{\n  height: 50px;\n}\n@media(max-width:575px){\n  html body.winkbeds-t-33 .order-form .order-form__total-savings.show{\n    left: -70px;\n\n  }\n  html body.winkbeds-t-33 #bread-checkout-btn-product>div{\n    text-align: left;\n    margin-left: 12px;\n  }\n  html body .order-form__options .order-form__option:last-of-type label:after,\n  html body .order-form__options .order-form__option:first-of-type label:after{\n    font-size: 17px;\n  }\n}\n\n\nhtml body.winkbeds-t-33 .buybox-tabs .tabs__nav>.tabs__tab:first-of-type{\n  order: 2;\n}\nhtml body.winkbeds-t-33 .buybox-tabs .tabs__nav>.tabs__tab:last-of-type{\n  order: 3;\n}\n\nhtml body.winkbeds-t-33 .buybox-tabs .tabs__tab{\n  font-size: 15px;\n  font-weight: 500;\n  line-height: 17.25px;\n  letter-spacing: unset;\n  padding-bottom: 12px;\n}\nhtml body.winkbeds-t-33 .order-form .newDeliveryEstimate {\n  font-size: 15px;\n  font-weight: 500;\n  line-height: 17.25px;\n}\nhtml body.other_time #estimate-text,\nhtml body.eve_time .newDeliveryEstimate {\n  display: none;\n}\n\nhtml body.eve_time #estimate-text {\n  display: block;\n}\nhtml body.winkbeds-t-33 #estimate-text {\n  font-size: 15px;\n}","js":function(convertContext){ 
(function() {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "winkbeds-t-33";
    /* helper library */
    var _$;
    !(function(factory) {
      _$ = factory();
    })(function() {
      var bm = function(s) {
        if (typeof s === "string") {
          this.value = Array.prototype.slice.call(document.querySelectorAll(s));
        }
        if (typeof s === "object") {
          this.value = [s];
        }
      };
      bm.prototype = {
        eq: function(n) {
          this.value = [this.value[n]];
          return this;
        },
        each: function(fn) {
          [].forEach.call(this.value, fn);
          return this;
        },
        log: function() {
          console && console.log(this);
        },
        waitForElement: function(
          selector,
          trigger,
          delayInterval,
          delayTimeout
        ) {
          var interval = setInterval(function() {
            if (_$(selector).value.length) {
              clearInterval(interval);
              trigger();
            }
          }, delayInterval);
          setTimeout(function() {
            clearInterval(interval);
          }, delayTimeout);
        },
        live: function(selector, event, callback, context) {
          /****Helper Functions****/
          // helper for enabling IE 8 event bindings
          function addEvent(el, type, handler) {
            if (el.attachEvent) el.attachEvent("on" + type, handler);
            else el.addEventListener(type, handler);
          }
          // matches polyfill
          this && this.Element &&
            (function(ElementPrototype) {
              ElementPrototype.matches =
                ElementPrototype.matches ||
                ElementPrototype.matchesSelector ||
                ElementPrototype.webkitMatchesSelector ||
                ElementPrototype.msMatchesSelector ||
                function(selector) {
                  var node = this,
                    nodes = (
                      node.parentNode || node.document
                    ).querySelectorAll(selector),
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
              while (
                el &&
                el.matches &&
                el !== context &&
                !(found = el.matches(selector))
              )
                el = el.parentElement;
              if (found) callback.call(el, e);
            });
          }
          live(selector, event, callback, context);
        }
      };
      return function(selector) {
        return new bm(selector);
      };
    });

    var newBenifitContent = `<li>Includes both cushioning comfort and deep support</li>
          <li>Sleeps cool with optimal mattress breathability</li>
          <li>Ideal for back pain, hip pain, or shoulder pain</li>`;

    var deliveryText =
      `<div class='newDeliveryEstimate'>
        <div class="otherTime">
            Order
            <span>Today</span>, get it as early as
            <span class="deliveryDate"> </span>
        </div>
      </div>`;

    var newFeatures = `<li>Unique hybrid design merging foams &amp; innersprings</li> <li>Euro-pillow top with gel infused foams</li> <li>100% natural Eucalyptus-derived Tencel® cover</li> <li>Extra-Edge™ anti-sag support</li> <li>SleepCalm™ motion isolation technology</li> <li>Our 3-Step Back-Relief System™</li>`;

    function savingsText(text) {
      var regexPattern = /\$\d+\.\d+\/mo\*/;
      var extractedString = text.match(regexPattern);
      return "Or buy now, pay later from as low as <span>" + extractedString[0] + " </span>" +
        '<a>Learn more</a>'
    };

    var mattressProtectorContent = '<div class="additional-product-form">' +
    '<div class="additional-product-form-content">'+
      '<input type="checkbox" checked id="additional-product-form_checkbox">' +
      '<div class="additional-product-form_text">' +
      '<h4>Add a DreamSmart Mattress Protector - $<span id="additional-product-form_price">99</span></h4>' +
      '<p>Designed to perfectly fit your WinkBed and keep it fresh, clean & stain-free for life.</p></div>' +
      '<img class="additional-product-form_image" src="https://d27c6j8064skg9.cloudfront.net/ConversionRateExpert/WinkBeds/33/mattress-protector.svg" alt="product thumbnail">' +
      '</div>'+
      '</div>'
    var products = {
      "Queen": {
        id: 29975553540175,
        quantity: 1
      },
      "Twin": {
        id: 29975553409103,
        quantity: 1
      },
      "Twin XL": {
        id: 29975553474639,
        quantity: 1
      },
      "Full": {
        id: 29975553507407,
        quantity: 1
      },
      "King": {
        id: 29975553572943,
        quantity: 1
      },
      "Cal. King": {
        id: 29975553605711,
        quantity: 1
      }
    };

    var productPrice = {
      "Queen": 99,
      "Twin": 69,
      "Twin XL": 69,
      "Full": 79,
      "King": 119,
      "Cal. King": 119
    };
    var sizeToDimension = {
      "Queen": '60" x 80"',
      "Twin": '38" x 75"',
      "Twin XL": '38" x 80"',
      "Full": '54" x 75"',
      "King": '76" x 80"',
      "Cal. King": '72" x 84"'
    };

    function modalMattress(mattressSize, mattressPrice) {
      
      var mattressModalContent =
        '<div id="test-mattress-modal" class="pop-cart__item">' +
        '<div class="pop-cart__item-image" style="background-image: url(&quot;https://cdn.shopify.com/s/files/1/1579/9923/products/MattressCover-angled.jpg?v=1662478768&quot;);"></div>' +
        '<div class="pop-cart__item-pricing">' +
        '<div class="pop-cart__item-pricing-line">' +
        '<h3 class="pop-cart__item-title">' + mattressSize + ' DreamSmart Mattress Protector</h3>' +
        '<div class="pop-cart__item-price">' +
        '<strong>$' + mattressPrice + '</strong>' +
        '</div>' +
        '</div>' +
        '<div class="pop-cart__item-pricing-line">' +
        '<ul>' +
        '<li>FitSkirt™ deep sizing technology fits mattresses up to 18"</li>' +
        '<li>Keeps your bed clean and cool</li>' +
        '<li>100% waterproof and hypoallergenic</li>' +
        '<li>Due to the nature of this product it is not returnable</li>' +
        '</ul>' +
        '</div>' +
        '<div class="pop-cart__item-pricing-line pop-cart__item-pricing-line--start"></div>' +
        '</div>' +
        '</div>';
      return mattressModalContent;

    }

    function observeChildChanges(targetSelector, childSelector, callback) {

      if (document.querySelector(targetSelector)) {
        var targetNode = document.querySelector(targetSelector);

        var config = {
          childList: true
        };
        var observer = new MutationObserver(function(mutationsList, observer) {
          for (var i = 0; i < mutationsList.length; i++) {
            var mutation = mutationsList[i];
            if (mutation.type === 'childList') {
              var childNodes = Array.from(targetNode.querySelectorAll(childSelector));
              callback(childNodes);
            }
          }
        });
        observer.observe(targetNode, config);
        // Return the observer so it can be disconnected later if needed
        return observer;
      }

    }
    function observeInnerTextChanges(selector, callback) {
      
      if (document.querySelector(selector)) {
        
        var targetNode = document.querySelector(selector);
        
        var observer = new MutationObserver(function (mutationsList, observer) {
         
          callback(targetNode.innerText);
        });
        
        observer.observe(targetNode, { characterData: true, subtree: true });
        
        // Return the observer so it can be disconnected later if needed
        return observer;
      }
    }

    function appendDimensions(){
          var sizeOptions = document.querySelectorAll("select#size-select option");
          sizeOptions.forEach(function (option) {
            if(sizeToDimension[option.value]){
              option.textContent +=": "+sizeToDimension[option.value]
            }
          });
    }
    
    var helper = _$();
    /* Variation Init */
    function priceWithoutDecimal() {
      var price = document.querySelector(".order-form-price-row .price-row__pay-option-price").innerText;
      // decimals index
      var decimalPosition = price.indexOf(".");
      //If decimal position available
      if (decimalPosition !== -1) {
        var priceWithoutCents = price.substring(0, decimalPosition);
        document.querySelector(".bm-newPrice").innerHTML = priceWithoutCents;
      }
    }

    function append_content() {
      // Rating text change
      helper.waitForElement('.order-form .order-form__rating a.text-m', function() {
        // Change position of Add to cart CTA
        var savings = document.querySelector('.order-form__total-savings');
        var atc = document.querySelector('.order-form__add');
        savings.parentNode.insertBefore(atc, savings.nextSibling);
        if (document.querySelector('.order-form .order-form__rating a.text-m')) {
          document.querySelector('.order-form .order-form__rating a.text-m').innerHTML = '<u>Rated <b>4.8</b> from <b>8419</b> Reviews</u>';
        }
        // Size bottom text change
        if (document.querySelector('div.order-form__option > div.order-form__option-note')) {
          document.querySelector('div.order-form__option > div.order-form__option-note').innerHTML = '<a class="order-form__option-note">   <span class="order-form__option-note--span">Dimensions & weights</span></a>';
        }
        // Firmness bottom text change
        if (document.querySelector('div.order-form__option > a.order-form__option-note')) {
          document.querySelector('div.order-form__option > a.order-form__option-note').innerHTML = '<span class="order-form__option-note--span">Which firmness is right for you?</span>';
        }
        // Add "Only"
        if (document.querySelector('div.order-form__compare-at > SPAN')) {
          document.querySelector('div.order-form__compare-at > SPAN').innerHTML = 'Only';
        }
        // // Add "Was" if not already present
        // if (!document.querySelector('.cre-was-price') && document.querySelector('div.order-form-price-row > SPAN.strike.price-row__strike-price')) {
        //   document.querySelector('div.order-form-price-row > SPAN.strike.price-row__strike-price').insertAdjacentHTML("afterend", '<span class="cre-was-price "><strike>Was&nbsp;</strike></span>');
        // }
        // Add "Save $300!" if not already present
        if (!document.querySelector('.order-form__total-savings.show') && document.querySelector('div.order-form-price-row > SPAN.strike.price-row__strike-price')) {
          document.querySelector('div.order-form-price-row > SPAN.strike.price-row__strike-price').insertAdjacentHTML("afterend", '<div class="order-form__total-savings show"> Save $300 </div>');
          var strikePrice = document.querySelector('div.order-form-price-row > SPAN.strike.price-row__strike-price');
          var clonedStrikePrice = strikePrice.cloneNode(true);
          clonedStrikePrice.textContent = strikePrice.textContent;
          clonedStrikePrice.id = "test-cloned-strike";
          strikePrice.insertAdjacentElement("afterend",clonedStrikePrice);
          strikePrice.style.display = "none";
          var newSavingText =
            document.querySelector(".order-form__pay-options .order-form__pay-option.payments a").textContent;
          document.querySelectorAll('.order-form__total-savings')[1].innerHTML = savingsText(newSavingText);
          document.querySelector('.order-form__total-savings a').addEventListener("click", function() {
            document.querySelector(".order-form__pay-options .order-form__pay-option.payments a").click();
          })
        }
        // Add "Free Shipping" if not already present
        if (!document.querySelector('.cre-free-shipping') && document.querySelector('div.size-firmness > div.order-form__pay-options')) {
          document.querySelector('div.size-firmness > div.order-form__pay-options').insertAdjacentHTML("beforebegin", '<div class="cre-free-shipping">  <div class="cre-free-shipping-note">Free shipping. Free & easy returns (incl. pick-up).</div></div>');
        }
        if (!document.querySelector(".bm-newPrice")) {
            document.querySelector(".order-form__compare-at").insertAdjacentHTML("afterend", "<div class='bm-newPrice'></div>")
        }
        priceWithoutDecimal()
        if (document.querySelector(".order-form__options")) {
          document.querySelector(".order-form__options").insertAdjacentHTML("afterend", mattressProtectorContent);
          if (document.getElementById("additional-product-form_checkbox").checked) {
            document.querySelector(".order-form__add.button").textContent = "ADD 2 ITEMS TO CART";
            var mattressSize = document.getElementById("size-select").value;
              var mattressPrice = productPrice[mattressSize];

              var newCurrent = mattressPrice,newWas = mattressPrice;

              var originalCurrent =parseFloat(document.querySelector(".price-row__pay-option-price").innerText.replace(/[^0-9.-]+/g, ''));
              newCurrent += originalCurrent;

              var originalWas = parseFloat(document.querySelector(".strike.price-row__strike-price:not(#test-cloned-strike)").innerText.replace(/[^0-9.-]+/g, ''));
              newWas += originalWas;
              var formattedCurrent = newCurrent.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              var formattedWas = newWas.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              document.querySelector(".bm-newPrice").innerText = formattedCurrent.split('.')[0];
              document.querySelector(".strike.price-row__strike-price#test-cloned-strike").innerText = formattedWas.split('.')[0];
          }

          document.getElementById("additional-product-form_checkbox").addEventListener("click", function() {
            if (document.getElementById("additional-product-form_checkbox").checked) {
              var mattressSize = document.getElementById("size-select").value;
              var mattressPrice = productPrice[mattressSize];

              var newCurrent = mattressPrice,newWas = mattressPrice;

              var originalCurrent =parseFloat(document.querySelector(".price-row__pay-option-price").innerText.replace(/[^0-9.-]+/g, ''));
              newCurrent += originalCurrent;

              var originalWas = parseFloat(document.querySelector(".strike.price-row__strike-price:not(#test-cloned-strike)").innerText.replace(/[^0-9.-]+/g, ''));
              newWas += originalWas;
              var formattedCurrent = newCurrent.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              var formattedWas = newWas.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              document.querySelector(".bm-newPrice").innerText = formattedCurrent.split('.')[0];
              document.querySelector(".strike.price-row__strike-price#test-cloned-strike").innerText = formattedWas.split('.')[0];
              document.querySelector(".order-form__add.button").textContent = "ADD 2 ITEMS TO CART";
            } else {
              var originalCurrent =parseFloat(document.querySelector(".price-row__pay-option-price").innerText.replace(/[^0-9.-]+/g, ''));
              var originalWas = parseFloat(document.querySelector(".strike.price-row__strike-price:not(#test-cloned-strike)").innerText.replace(/[^0-9.-]+/g, ''));
                var formattedCurrent = originalCurrent.toLocaleString('en-US', {
                  style: 'currency',
                  currency: 'USD'
                });
                var formattedWas = originalWas.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              document.querySelector(".bm-newPrice").innerText = formattedCurrent.split('.')[0];
              document.querySelector(".strike.price-row__strike-price#test-cloned-strike").innerText = formattedWas.split('.')[0];
              document.querySelector(".order-form__add.button").textContent = "ADD TO CART";
            }
          })

          if (document.getElementById("size-select") && document.getElementById("additional-product-form_price")) {
            document.getElementById("size-select").addEventListener("change", function(e) {
              var size = e.target.value;
              if (size.length > 0) {
                document.getElementById("additional-product-form_price").innerText = productPrice[size];
              }
              
            })
          }
        }
        if (document.getElementsByClassName("order-form__add button") && document.getElementById("size-select")) {

          document.getElementsByClassName("order-form__add button")[0].addEventListener("click", function() {

            if (document.getElementById("additional-product-form_checkbox").checked) {

              var mattressSize = document.getElementById("size-select").value;
              var mattressPrice = productPrice[mattressSize];

              var url = 'https://www.winkbeds.com/cart/add.js';

              // Convert payload to JSON
              var payloadJson = JSON.stringify(products[mattressSize]);

              // Create a new XMLHttpRequest object
              var xhr = new XMLHttpRequest();

              // Configure it: POST-request, URL, async
              xhr.open('POST', url, true);
              xhr.setRequestHeader('Content-Type', 'application/json');

              // Define a function to handle the response
              xhr.onreadystatechange = function() {
                if (xhr.readyState == 4 && xhr.status == 200) {
                  // code for cart modal
                  // if (document.getElementById("test-mattress-modal")) {
                  //   console.log("removing previous mattress content", variation_name);
                  //   document.getElementById("test-mattress-modal").remove();
                  // }
                  // helper.waitForElement(".pop-cart__items", function() {
                  //   document.querySelector(".pop-cart__item").insertAdjacentHTML("afterend", modalMattress(mattressSize, mattressPrice));

                  // }, 50, 2000);
                  document.querySelector(".order-form__add.button").textContent = "ADD TO CART";
                  document.getElementById("additional-product-form_checkbox").checked = false;
                }

              };

              // Send the request with the payload
              xhr.send(payloadJson);
            }
          })
        }

      }, 50, 15000)
    }

    function init() {

      if (!document.querySelector("body").classList.contains(variation_name)) {

        document.querySelector("body").classList.add(variation_name)
        helper.waitForElement(".shop-faqs .shop-faqs__content .shop-faqs__column:nth-child(2) .concertina:first-child", function() {
          var content = document.querySelectorAll(".concertina")[2];
          var anchor = document.querySelector('.shop-faqs__intro');
          helper.live('select[name="size-select"]+.order-form__option-note', "click", function(event) {
            event.preventDefault();
            content.classList.add("concertina--open");
            anchor.scrollIntoView();
          })
        }, 50, 5000);
        appendDimensions();

        var bmNewPriceObserver = observeInnerTextChanges('.price-row__pay-option-price', function (innerText) {
            if (document.getElementById("additional-product-form_checkbox").checked) {
              var mattressSize = document.getElementById("size-select").value;
              var mattressPrice = productPrice[mattressSize];
              var newCurrent = mattressPrice + parseFloat(innerText.replace(/[^0-9.-]+/g, ''));
              
              var formattedCurrent = newCurrent.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              document.querySelector(".bm-newPrice").innerText = formattedCurrent.split(".")[0];
            } else {
              var newCurrent = parseFloat(innerText.replace(/[^0-9.-]+/g, ''));
              
              var formattedCurrent = newCurrent.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              document.querySelector(".bm-newPrice").innerText = formattedCurrent.split(".")[0];;
            }
        });

        // Observer for .strike.price-row__strike-price
        var strikePriceObserver = observeInnerTextChanges('.strike.price-row__strike-price:not(#test-cloned-strike)', function (innerText) {
          
          if (document.getElementById("additional-product-form_checkbox").checked) {
              var mattressSize = document.getElementById("size-select").value;
              var mattressPrice = productPrice[mattressSize];
              var newWas = mattressPrice + parseFloat(innerText.replace(/[^0-9.-]+/g, ''));
              var formattedWas = newWas.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              document.querySelector(".strike.price-row__strike-price#test-cloned-strike").innerText = formattedWas.split(".")[0];
          }else{
              var newWas = parseFloat(innerText.replace(/[^0-9.-]+/g, ''));
              var formattedWas = newWas.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD'
              });
              document.querySelector(".strike.price-row__strike-price#test-cloned-strike").innerText = formattedWas.split(".")[0];
          } 
        });

        // this code is for cart modal, commenting this for now
        // var myObserver = observeChildChanges('.pop-cart__items', '.pop-cart__item .pop-cart__item-pricing .pop-cart__item-pricing-line .pop-cart__item-price strong', function(childNodes) {
        //   var newTotal = 0;
        //   for (var i = 0; i < childNodes.length; i++) {
        //     newTotal += parseFloat(childNodes[i].textContent.replace(/[^0-9.-]+/g, ''))
        //   }
        //   var formattedPrice = newTotal.toLocaleString('en-US', {
        //     style: 'currency',
        //     currency: 'USD'
        //   });
        //   document.querySelector(".pop-cart__total-price").textContent = formattedPrice;
        //   document.querySelector(".pop-cart__stick-header-price").textContent = formattedPrice;
        // });
        append_content();

        // New code 
        // chnage placeholder value 
        document.querySelector('.order-form .size-firmness .order-form__options select option[value="Luxury Firm"]').innerHTML = "Luxury Firm (Most Popular)";

        // Change label of SIZE 
        document.querySelector('.buybox-tabs .tabs__nav .tabs__tab:first-of-type').innerHTML = "Features"

        helper.waitForElement("#bread-checkout-btn-product>div", function() {
          document.querySelector('#bread-checkout-btn-product>div').insertAdjacentHTML("afterbegin", '<span>Buy now, pay over time from &nbsp;</span>')
          document.querySelector('.order-form .order-form__pay-options').insertAdjacentHTML("afterbegin", '<div class="pay-img"> <img src="https://d27c6j8064skg9.cloudfront.net/ConversionRateExpert/WinkBeds/25/breadPay.png"> </div>')

        }, 50, 15000)




        helper.waitForElement(".buybox-tabs .buybox-tabs-panel ul li ", function() {
          setTimeout(function() {
            document.querySelector(".buybox-tabs .tabs__nav .tabs__tab:nth-child(2)").click()
            document.querySelector(".buybox-tabs .buybox-tabs-panel ul").innerHTML = newBenifitContent;
          }, 1000)
        }, 50, 15000)


        helper.waitForElement("#estimate-text", function() {
          var interval = setInterval(function() {
            if (text != "") {
              var text = document.querySelector('#estimate-text').innerHTML;
              if (text.toLowerCase().includes("today")) {
                clearInterval(interval)
                document.querySelector('#fenix-estimates #fenix-pdp-estimate').insertAdjacentHTML("afterbegin", deliveryText);
                document.querySelector('body').classList.add('other_time');
                if (document.querySelector('#estimate-text .message-color-code')) {
                  var date = document.querySelector('#estimate-text .message-color-code').innerHTML
                  document.querySelector("span.deliveryDate").innerHTML = date;
                }
              } else if (text.includes("within")) {
                clearInterval(interval)
                document.querySelector('body').classList.add('eve_time');
                var eveText = document.querySelector("#fenix-pdp-estimate #estimate-text");

                var content = eveText.innerHTML;
                content = content.replace(/within/g, "in");
                content = content.replace("Hours", "Hrs");
                content = content.replace("Minutes", "Mins");
                content = content.replace("Get", "get");
                eveText.innerHTML = content;
              }
            }
          }, 1000)
          setTimeout(function() {
            clearInterval(interval)
          }, 8000)
        }, 50, 5000)

      }
    }

    // helper.live("#size-select , #firmness-select ", "change", function() {
    //   setTimeout(function() {
    //     priceWithoutDecimal()
    //   }, 100)
    // })
    helper.live(".buybox-tabs .tabs__tab:nth-child(2)", "click", function() {
      setTimeout(function() {
        document.querySelector(".buybox-tabs .buybox-tabs-panel ul").innerHTML = newBenifitContent;
      }, 500)
    })
    helper.live(".buybox-tabs .tabs__tab:first-child", "click", function() {

      setTimeout(function() {
        document.querySelector(".buybox-tabs .buybox-tabs-panel ul").innerHTML = newFeatures;
      }, 500)
    })
    /* Initialise variation */
    helper.waitForElement("div.size-firmness > div.order-form__pay-options .order-form__pay-option.payments a", init, 50, 20000);
  } catch (e) {
    if (debug) console.log(e, "error in Test" + variation_name);
  }
})();
}}}],"traffic_allocation":33.34}]},{"id":"100350387","name":"Test #100350387","type":"deploy","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100310345"],"site_area":null,"audiences":["10036016"],"goals":[],"integrations":[{"provider":"crazyegg","enabled":false},{"provider":"google_analytics","enabled":true,"type":"ga4","measurementId":"G-9VJKTBGESY"}],"variations":[{"id":"1003184106","name":"Var #1003184106","key":null,"status":"running","changes":[{"id":1003188189,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003188188,"type":"customCode","data":{"css":"html body.cre-t-249 .cre-t-189-protection-button {\r\n    display: none !important;\r\n}\r\nhtml body.cre-t-249.cre-t-249-extend-modal-active .pop-cart-overlay.active.visible {\r\n    opacity: 0 !important;\r\n}\r\n\r\nhtml body.cre-t-249 .pop-cart .button-container {\r\n    display: flex;\r\n    gap: 8px;\r\n    justify-content: center;\r\n    margin: 0 28px 50px;\r\n}\r\n\r\nhtml body.cre-t-249 .pop-cart-container a.button.checkout-button {\r\n    padding: 9px 16px;\r\n    color: #FFF;\r\n    text-align: center;\r\n    font-size: 16px;\r\n    font-style: normal;\r\n    font-weight: 700;\r\n    line-height: normal;\r\n    letter-spacing: 0.64px;\r\n    max-width: calc((50% - 8px));\r\n}\r\n\r\nhtml body.cre-t-249 .pop-cart-container a.button.checkout-button i {\r\n    display: none;\r\n}\r\n\r\nhtml body.cre-t-249 .pop-cart-container a.button.checkout-button p {\r\n    margin-top: 0px;\r\n    padding-top: 0px;\r\n}\r\n\r\n\r\n\r\n\/* trigger button *\/\r\n\r\nhtml body.cre-t-249 div#extend-cart-offer {\r\n    display: none !important;\r\n}\r\n\r\n.cre-t-249-protection-button {\r\n    position: relative;\r\n    display: none;\r\n    width: 269px;\r\n    height: 65px;\r\n    padding: 9px 16px;\r\n    justify-content: center;\r\n    align-items: center;\r\n    gap: 7px;\r\n    cursor: pointer;\r\n    border-radius: 8px;\r\n    border: 1px solid #FE5F4C;\r\n    color: #FE5F4C;\r\n    text-align: center;\r\n    font-size: 16px;\r\n    font-style: normal;\r\n    font-weight: 700;\r\n    line-height: normal;\r\n    letter-spacing: 0.64px;\r\n    background: transparent;\r\n    transition: all 0.3s ease-in-out;\r\n    font-family: greycliff-cf, sans-serif;\r\n}\r\n\r\n.cre-t-249-protection-button:hover {\r\n    background: #FE5F4C;\r\n    color: #FFF;\r\n}\r\n\r\nhtml body.cre-t-249 .cre-t-249-protection-button {\r\n    display: flex;\r\n}\r\n\r\n\r\n\r\nbutton.cre-t-249-protection-button.cre-t-249-protection-button-loading {\r\n    font-size: 0px !important;\r\n}\r\n\r\nbutton.cre-t-249-protection-button.cre-t-249-protection-button-loading::after {\r\n    content: \"\";\r\n    position: absolute;\r\n    top: 50%;\r\n    left: 50%;\r\n\r\n    \/* Perfect centering *\/\r\n    transform: translate(-50%, -50%);\r\n\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #fff;\r\n    border-top-color: #FE5F4C;\r\n    border-radius: 50%;\r\n\r\n    \/* Fixed the typo here *\/\r\n    animation: spin 0.8s linear infinite;\r\n}\r\n\r\n@keyframes spin {\r\n    from {\r\n        transform: translate(-50%, -50%) rotate(0deg);\r\n    }\r\n\r\n    to {\r\n        transform: translate(-50%, -50%) rotate(360deg);\r\n    }\r\n}\r\n\r\n\r\n@media screen and (max-width:640px) {\r\n    html body.cre-t-249 .pop-cart .button-container {\r\n        justify-content: space-around;\r\n        margin: 0 0px 50px;\r\n        width: 100%;\r\n    }\r\n}\r\n\r\n@media screen and (max-width:622px) {\r\n    html body.cre-t-249 .pop-cart .button-container {\r\n        padding: 0 9px;\r\n        width: 100%;\r\n    }\r\n}\r\n\r\n\r\n@media screen and (max-width:530px) {\r\n    html body.cre-t-249 .pop-cart .button-container {\r\n        flex-direction: column;\r\n    }\r\n\r\n    html body.cre-t-249 .cre-t-249-protection-button {\r\n        width: 100%;\r\n    }\r\n\r\n    html body.cre-t-249 .pop-cart-container a.button.checkout-button {\r\n        width: 100%;\r\n        max-width: 100%;\r\n    }\r\n}\r\n\r\n\r\n\/* atc second phase update *\/\r\n\/* atc second phase update *\/\r\n\/* atc second phase update *\/\r\n\r\n\r\nhtml body.cre-t-249.cre-t-249-second-phase .pop-cart .add-to-cart-header>div:not(.cre-t-249-atc-header) {\r\n    display: none !important;\r\n}\r\n\r\nhtml body.cre-t-249.cre-t-249-second-phase .pop-cart .add-to-cart-header {\r\n    background: #fff;\r\n    border: none !important;\r\n    border-color: #fff;\r\n    box-shadow: none !important;\r\n    padding-top: 49px !important;\r\n    margin-bottom: -1px;\r\n}\r\n\r\nhtml body.cre-t-249.cre-t-249-second-phase .pop-cart .order-estimate {\r\n    padding-top: 5px !important;\r\n    padding-bottom: 33px !important;\r\n}\r\n\r\nhtml body.cre-t-249.cre-t-249-second-phase .cre-t-249-atc-header {\r\n    display: block !important;\r\n    text-align: center;\r\n    color: #000;\r\n    font-family: greycliff-cf, sans-serif;\r\n    font-size: 30px;\r\n    font-style: normal;\r\n    font-weight: 600;\r\n    line-height: 24px;\r\n}\r\n\r\nhtml body.cre-t-249.cre-t-249-second-phase .cre-t-249-protection-button {\r\n    display: none !important;\r\n}\r\n\r\nhtml body.cre-t-249.cre-t-249-second-phase .pop-cart .button-container {\r\n    justify-content: space-between;\r\n}\r\n\r\nhtml body.cre-t-249.cre-t-249-second-phase .pop-cart-container a.button.checkout-button {\r\n    padding: 9px 16px;\r\n    color: #FFF;\r\n    text-align: center;\r\n    font-size: 16px;\r\n    font-style: normal;\r\n    font-weight: 700;\r\n    line-height: normal;\r\n    letter-spacing: 0.64px;\r\n    width: 100%;\r\n    max-width: unset !important;\r\n}\r\n\r\nhtml body.cre-t-249.cre-t-249-second-phase .pop-cart-container a.button.checkout-button p {\r\n    padding-top: 0px;\r\n}\r\n\r\nhtml body.cre-t-249.cre-t-249-second-phase .pop-cart-container a.button.checkout-button i {\r\n    display: none;\r\n}\r\n\r\n\r\nhtml body.cre-t-249.cre-t-249-second-phase a.cre-t-249-view-cart {\r\n    position: relative;\r\n    display: flex !important;\r\n    max-width: 223px;\r\n    width: 100%;\r\n    height: 65px;\r\n    padding: 9px 16px;\r\n    justify-content: center;\r\n    align-items: center;\r\n    gap: 7px;\r\n    cursor: pointer;\r\n    border-radius: 8px;\r\n    border: 1px solid #FE5F4C;\r\n    color: #FE5F4C;\r\n    text-align: center;\r\n    font-size: 16px;\r\n    font-style: normal;\r\n    font-weight: 700;\r\n    line-height: normal;\r\n    letter-spacing: 0.64px;\r\n    background: transparent;\r\n    transition: all 0.3s ease-in-out;\r\n    font-family: greycliff-cf, sans-serif;\r\n}\r\n\r\n\r\nhtml body.cre-t-249.cre-t-249-second-phase a.cre-t-249-view-cart:hover {\r\n    background-color: #FE5F4C;\r\n    color: #fff;\r\n}\r\n\r\n\r\n@media screen and (max-width: 640px) {\r\n    html body.cre-t-249.cre-t-249-second-phase .pop-cart .button-container {\r\n        padding: 0px;\r\n        width: auto;\r\n        max-width: 100%;\r\n        margin: 0px 9px 50px;\r\n    }\r\n}\r\n\r\n\r\n\r\n\r\n@media screen and (max-width:530px) {\r\n\r\n    html body.cre-t-249.cre-t-249-second-phase .pop-cart .button-container {\r\n        flex-direction: column;\r\n    }\r\n\r\n    html body.cre-t-249.cre-t-249-second-phase a.cre-t-249-view-cart {\r\n        width: 100%;\r\n        max-width: unset;\r\n    }\r\n\r\n    html body.cre-t-249.cre-t-249-second-phase .pop-cart-container a.button.checkout-button {\r\n        width: 100%;\r\n        max-width: 100%;\r\n    }\r\n}","js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    let alreadyExtendAdded = false;
    let mainProductId = null;
    let quantity = 0;
    const STORE_ID = "dc3952f2-ee9e-4951-aa10-5c0bd344319f";
    var variation_name = "cre-t-249";
    var debug = 1;
    let fetchCartFired = false;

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

    /**
     * Event delegation - Listen for events on dynamically added elements
     * @param {string} selector - CSS selector to match child elements
     * @param {string} event - Event type (e.g., "click", "change", "submit")
     * @param {Function} callback - Function to call when event fires
     * @param {HTMLElement} context - Parent element to attach listener (default: document)
     *
     * Usage Examples:
     * live(".btn-delete", "click", function(e) { console.log("Delete clicked"); });
     * live(".menu-item", "click", function(e) { alert(this.textContent); }, document.getElementById("menu"));
     */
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


    /**
 * Inserts HTML content or element before a target element
 * @param {string|HTMLElement} selector - CSS selector string or target element
 * @param {string|HTMLElement} html - HTML string to insert or DOM element
 */
    function insertBefore(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (typeof html === "string") {
        element.insertAdjacentHTML("beforebegin", html);
      } else if (html && html.nodeType === 1) {
        element.insertAdjacentElement("beforebegin", html);
      }
    }




    /**
     * Adds a CSS class to an element
     * @param {string|HTMLElement} selector - CSS selector string or DOM element
     * @param {string} className - The class name to add (without dot)
     *
     * Usage Examples:
     * addClass(".button", "active");
     * addClass(document.getElementById("btn"), "active");
     */
    function addClass(selector, className) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (element.classList) element.classList.add(className);
      else if (!element.className.match(new RegExp("\b" + className + "\b"))) {
        element.className += " " + className;
      }
    }


    /**
     * Removes a CSS class from an element
     * @param {string|HTMLElement} selector - CSS selector string or DOM element
     * @param {string} className - The class name to remove (without dot)
     *
     * Usage Examples:
     * removeClass(".button", "active");
     * removeClass(document.getElementById("btn"), "active");
     */
    function removeClass(selector, className) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (element.classList) element.classList.remove(className);
      else element.className = element.className.replace(new RegExp("\b" + className + "\b", "g"), "");
    }


    function ajax(options) {
      options = options || {};
      var url = options.url;
      if (!url) {
        console.error("Missing URL in ajax");
        return Promise.reject(new Error("Missing URL"));
      }

      var method = (options.method || "GET").toUpperCase();
      var headers = options.headers || {};

      var opts = {
        method: method,
        headers: headers,
        body: method === "GET" ? null : JSON.stringify(options.data),
      };

      if (method === "GET" && options.data) {
        url += "?" + new URLSearchParams(options.data).toString();
      }

      return fetch(url, opts).then(function (res) {
        if (!res.ok) {
          throw new Error("Network response was not ok " + res.statusText);
        }
        return res.json();
      });
    }


    /**
     * Appends HTML content or element inside an element (at the end)
     * @param {string|HTMLElement} selector - CSS selector string or parent element
     * @param {string|HTMLElement} html - HTML string to append or DOM element
     */
    function append(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (typeof html === "string") {
        element.insertAdjacentHTML("beforeend", html);
      } else if (html && html.nodeType === 1) {
        element.appendChild(html);
      }
    }

    /* Variation functions */


    function extractProductDetails(str) {
      const regex = /The WinkBed (.*?) in (.*)/;

      const match = str.match(regex);

      if (match) {
        return {
          size: match[1].trim(),     // The first capture group
          firmness: match[2].trim()  // The second capture group
        };
      } else {
        return null; // Return null if the format doesn't match
      }
    }

    function fetchCart(size, firmness, callback) {
      ajax({ url: '/cart.json' })
        .then(data => {
          const cartItems = data.items;

          cartItems.forEach((item) => {
            const title = item.title.toLowerCase();
            if (title.includes(size) && title.includes(firmness) && title.includes("extend")) {
              alreadyExtendAdded = true;
            } else if (title.includes(size) && title.includes(firmness)) {
              mainProductId = item.id;
              quantity = item.quantity;
            }
          });

          if (alreadyExtendAdded === true) {
            removeClass("body", "cre-t-249");
            return;
          }
          else {
            callback(size, firmness);
          }


        })
        .catch(error => {
          console.error('Error fetching cart:', error);
        });
    }

    function ensureExtendCustomEvent() {
      if (!window.Extend || typeof window.Extend.CustomEvent === 'function') return;
      window.Extend.CustomEvent = function (event, params) {
        if (typeof window.CustomEvent === 'function') {
          return new window.CustomEvent(event, params);
        }
        params = params || { bubbles: false, cancelable: false, detail: null };
        const evt = document.createEvent('CustomEvent');
        evt.initCustomEvent(event, params.bubbles, params.cancelable, params.detail);
        return evt;
      };
    }


    function addExtendElements() {
      const scripts = [
        'https://sdk.helloextend.com/extend-sdk-client/v1/extend-sdk-client.min.js',
        'https://sdk.helloextend.com/extend-sdk-client-shopify-addon/v1/extend-sdk-client-shopify-addon.min.js'
      ];

      let loadedCount = 0;

      function onAllScriptsLoaded() {
        window.Extend.config({ storeId: STORE_ID, environment: "production" });
      }

      scripts.forEach(src => {
        const s = document.createElement('script');
        s.src = src;
        s.type = 'text/javascript';
        s.async = true;

        s.onload = () => {
          loadedCount++;
          if (loadedCount === scripts.length) {
            onAllScriptsLoaded();
          }
        };

        s.onerror = () => {
          console.error(`❌ Failed to load script: ${src}`);
        };

        append('head', s);
      });
    }

    function waitForExtend(callback) {
      const interval = setInterval(() => {
        if (typeof window.Extend !== 'undefined' &&
          typeof window.Extend.config === 'function' &&
          typeof window.Extend.buttons === 'object') {
          clearInterval(interval);
          ensureExtendCustomEvent();
          callback();
        }
      }, 100);

      setTimeout(() => {
        clearInterval(interval);
      }, 15000);
    }


    function addExtendButton(size, firmness) {

      if (document.querySelector("#extend-cart-offer")) {
        document.querySelector("#extend-cart-offer")?.remove();
      }

      waitForExtend(() => {
        if (window.Extend.config().storeId === STORE_ID) {

          if (mainProductId) {

            const extendWidgetHtml = `<div id="extend-cart-offer" data-extend-variant="${mainProductId}" data-extend-quantity="${quantity}"></div>`;

            append('body', extendWidgetHtml);

            // wait for button 
            waitForElement("#extend-cart-offer", () => {

              const variantBtn = document.querySelector('#extend-cart-offer');

              Extend.buttons.renderSimpleOffer(variantBtn, {
                referenceId: mainProductId,
                onAddToCart: function (options) {
                  ExtendShopify.addPlanToCart(
                    {
                      plan: options.plan,
                      product: options.product,
                      quantity: quantity,
                    },
                    function (err) {

                      if (err) {
                        console.log(err, "error from extend simpler offer render")
                      }
                      else {
                        window._conv_q = window._conv_q || [];
                        _conv_q.push(["triggerConversion", "100333447"]);
                        window.location.href = "https://www.winkbeds.com/checkout";
                      }
                    },
                  );
                },
              });
            }, 50, 25000);
          }
          else {
            fetchCart(size, firmness, addExtendButton);
            return;
          }
        }
        else {
          console.error("❌ Extend SDK failed to initialize with the correct Store ID.");
        }
      })


    }

    function modifyExtendModal() {

      // wait for modal iframe
      waitForElement("iframe#extend-offers-modal-iframe", () => {
        const modalIframe = document.querySelector("iframe#extend-offers-modal-iframe");
        const modalDoc = modalIframe.contentDocument || modalIframe.contentWindow.document;

        if (!modalDoc) return;

        const modalContainer = modalDoc.querySelector(`.shroud`);

        if (modalContainer) {
          modalContainer.addEventListener("mouseup", (e) => {

            if (e.target.closest(".modal")) {

              if (e.target.closest(".modal .close")) {
                document.body.classList.remove("cre-t-249-extend-modal-active");
                document.body.classList.add('cre-t-249-second-phase');
              }
            }
            else {
              document.body.classList.remove("cre-t-249-extend-modal-active");
              document.body.classList.add('cre-t-249-second-phase');
            }
          });
        }

        const declineBtn = modalDoc.querySelector(`.offers-container-buttons [data-cy="offerModal_decline_button"]`);

        declineBtn?.addEventListener("mouseup", () => {
          document.body.classList.remove("cre-t-249-extend-modal-active");
          document.body.classList.add('cre-t-249-second-phase');
        });

        const acceptBtn = modalDoc.querySelector(`.button-submit[data-cy="offerModal_submit_button"]`);

        acceptBtn?.addEventListener("mouseup", () => {
          const atcCloser = document.querySelector('.pop-cart-overlay.active.visible button.pop-cart__close');
          if (atcCloser) {
            atcCloser.click();
          }
          const atcPopUp = document.querySelector('.pop-cart-overlay.active.visible');
          if (atcPopUp) {
            atcPopUp.classList.remove("active");
            atcPopUp.classList.remove("visible");
          }
          document.body.classList.remove("cre-t-249-extend-modal-active");
          document.body.classList.remove('frozen');

        });

      }, 50, 25000);
    }


    function initiateProductIdentification() {

      addClass("body", "cre-t-249");
      const initialCartCount = document.querySelector(".site-header__cart-count")?.textContent.trim();

      waitForElement(".pop-cart-overlay.active.visible .pop-cart__item", () => {

        alreadyExtendAdded = false;
        mainProductId = null;
        quantity = 0;
        fetchCartFired = false;

        const cartItem = document.querySelector(".pop-cart-overlay.active.visible .pop-cart__item");



        const itemTitle = cartItem.querySelector(".pop-cart__item-title")?.textContent?.trim();
        if (itemTitle?.includes("The WinkBed")) {
          const details = extractProductDetails(itemTitle);

          if (details) {
            const size = details.size.toLowerCase();
            const firmness = details.firmness.toLowerCase();


            const interval = setInterval(() => {
              const cartCount = document.querySelector(".site-header__cart-count")?.textContent.trim();
              if (cartCount > initialCartCount) {
                clearInterval(interval);
                fetchCart(size, firmness, addExtendButton);
                fetchCartFired = true;
              }

            }, 100);

            setTimeout(() => {
              clearInterval(interval);
            }, 10000);

          }
        }

      })
    }


    function eventListeners() {
      live(".order-form__add.button", "click", function () {
        document.body.classList.remove('cre-t-249-second-phase');
        initiateProductIdentification();
        addSecondPhaseElement();
        const fakeBtnAlreadyAdded = document.querySelector('.cre-t-249-protection-button');
        if (fakeBtnAlreadyAdded && fakeBtnAlreadyAdded.classList.contains('cre-t-249-protection-button-loading')) {
          fakeBtnAlreadyAdded.classList.remove('cre-t-249-protection-button-loading');
        }
      });

      live(".cre-t-249-protection-button", "click", function () {

        const fakeBtn = this;
        addClass(fakeBtn, "cre-t-249-protection-button-loading");

        waitForElement("#extend-cart-offer iframe", () => {
          const btnIframeDoc = document.querySelector("#extend-cart-offer iframe").contentDocument || document.querySelector("#extend-cart-offer iframe").contentWindow.document;

          if (btnIframeDoc) {
            const mainBtn = btnIframeDoc.querySelector("button");
            removeClass(fakeBtn, "cre-t-249-protection-button-loading");

            mainBtn?.click();
            document.body.classList.add("cre-t-249-extend-modal-active");
            modifyExtendModal();
          }
        }, 50, 25000);

      });
    }

    function addFakeButton() {
      const checkoutButton = document.querySelector('.pop-cart-overlay .button.checkout-button');
      const newButton = `
      <button class="cre-t-249-protection-button">
        <span>SEE PROTECTION OPTIONS</span>
      </button>
      `;

      if (checkoutButton && !document.querySelector('.cre-t-249-protection-button')) {
        insertBefore(checkoutButton, newButton);
      }
    }

    function addSecondPhaseElement() {

      waitForElement(".pop-cart__summary .checkout-button", function () {

        if (!document.querySelector('.cre-t-249-atc-header')) {
          const headerHtml = `
            <div class="cre-t-249-atc-header" style="display: none;">
              Your Cart
            </div>
            `;

          const header = document.querySelector('.add-to-cart-header');
          if (header) {
            header.insertAdjacentHTML("afterbegin", headerHtml);
          }

        }

        if (!document.querySelector('.cre-t-249-view-cart')) {

          const checkoutBtn = document.querySelector('.pop-cart__summary .checkout-button');

          const cartBtnHtml = `
              <a href="/cart" class="cre-t-249-view-cart" style="display: none;">
                <span>VIEW CART</span>
              </a>`;

          checkoutBtn.insertAdjacentHTML("beforebegin", cartBtnHtml);

        }
      }, 50, 15000);

    }

    /* Variation Init */
    function init() {
      /* start your code here */
      if (document.body.classList.contains("cre-t-249-second-phase")) {
        document.body.classList.remove('cre-t-249-second-phase');
      }
      initiateProductIdentification();

      addFakeButton();
      addSecondPhaseElement();


      if (!window.cre_249_events) {
        window.cre_249_events = true;
        eventListeners();
      }


      // Your logic here
      if (debug) console.log(variation_name + " initialized");
    }

    /* Initialise variation */
    addExtendElements();

    waitForElement(".pop-cart-overlay .button.checkout-button", init, 50, 25000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":100}]},{"id":"100350738","name":"Test #100350738","type":"a\/b","status":"completed","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100310730"],"site_area":null,"audiences":["10036229"],"goals":["100321041","100324238","100327778","100334668","100334680","100334681","100334682"],"integrations":[{"provider":"crazyegg","enabled":false},{"provider":"google_analytics","enabled":true,"type":"ga4","measurementId":"G-9VJKTBGESY"}],"variations":[{"id":"1003184955","name":"Var #1003184955","key":null,"status":"stopped","changes":[{"id":1003189280,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003189279,"type":"customCode","data":{"css":"html body.cre-t-286-modal-open main.main,\r\nhtml body.cre-t-286-modal-open header.site-header,\r\nhtml body.cre-t-286-modal-open .desktop-promo-container {\r\n    filter: blur(5px);\r\n}\r\n\r\nhtml body .cre-t-286-modal-overlay {\r\n    position: fixed;\r\n    top: 0 !important;\r\n    left: 0;\r\n    width: 100%;\r\n    height: 100%;\r\n    \/* background-color: rgb(0 0 0 \/ 60%); *\/\r\n    background: rgba(133, 130, 130, 0.6);\r\n    z-index: 2147483649 !important;\r\n}\r\n\r\nhtml body .cre-t-286-modal-container {\r\n    position: fixed;\r\n    top: 50%;\r\n    left: 50%;\r\n    transform: translate(-50%, -50%);\r\n    padding: 0;\r\n    z-index: 2147483650 !important;\r\n    text-align: center;\r\n    max-width: 674px;\r\n    width: calc(100% - 30px);\r\n    overflow: hidden;\r\n    transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);\r\n}\r\n\r\nhtml body.cre-t-286-modal-open .cre-t-286-modal-overlay {\r\n    display: block !important;\r\n}\r\n\r\nhtml body.cre-t-286-modal-open .cre-t-286-modal-container {\r\n    display: block !important;\r\n}\r\n\r\nhtml body .cre-t-286-modal-wrapper {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    flex-direction: column;\r\n    padding: 72px 25px 82px;\r\n    position: relative;\r\n    border-radius: 12px;\r\n    background: linear-gradient(180deg, #e8f1f5 0%, #eef5f7 50%, #f3f7f8 100%);\r\n    box-shadow:\r\n        0 20px 24px -4px rgba(16, 24, 40, 0.08),\r\n        0 8px 8px -4px rgba(16, 24, 40, 0.03);\r\n}\r\n\r\nhtml body .cre-t-286-modal-close {\r\n    width: 25px;\r\n    height: 25px;\r\n    min-width: 25px;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    position: absolute;\r\n    right: 25px;\r\n    top: 24px;\r\n    cursor: pointer;\r\n}\r\n\r\nhtml body .cre-t-286-content {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    flex-direction: column;\r\n    max-width: 500px;\r\n    width: 100%;\r\n}\r\n\r\nhtml body .cre-t-286-content-wrap {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    flex-direction: column;\r\n    width: 100%;\r\n}\r\n\r\nhtml body .cre-t-286-eyebrow {\r\n    color: #000;\r\n    text-align: center;\r\n    font-family: inherit;\r\n    font-size: 18px;\r\n    font-style: normal;\r\n    font-weight: 700;\r\n    line-height: 37px;\r\n}\r\n\r\nhtml body .cre-t-286-title {\r\n    color: #000;\r\n    text-align: center;\r\n    font-family: inherit;\r\n    font-size: 31px;\r\n    font-style: normal;\r\n    font-weight: 700;\r\n    line-height: 40px;\r\n    margin-bottom: 19px;\r\n    max-width: 450px;\r\n}\r\n\r\nhtml body .cre-t-286-description {\r\n    color: #000;\r\n    text-align: center;\r\n    font-family: inherit;\r\n    font-size: 15px;\r\n    font-style: normal;\r\n    font-weight: 400;\r\n    line-height: 24px;\r\n    margin-bottom: 23px;\r\n    max-width: 450px;\r\n}\r\n\r\nhtml body .cre-t-286-description__bold {\r\n    font-weight: 700;\r\n}\r\n\r\nhtml body .cre-t-286-price-line {\r\n    color: #000;\r\n    font-family: inherit;\r\n    font-size: 19px;\r\n    font-style: normal;\r\n    font-weight: 700;\r\n    line-height: 24px;\r\n    margin-bottom: 35px;\r\n}\r\n\r\nhtml body .cre-t-286-price-line__strike {\r\n    text-decoration-line: line-through;\r\n}\r\n\r\nhtml body .cre-t-286-cta {\r\n    position: relative;\r\n    overflow: hidden;\r\n    display: flex;\r\n    width: 100%;\r\n    min-height: 61px;\r\n    padding: 17px 25px;\r\n    justify-content: center;\r\n    align-items: center;\r\n    gap: 7px;\r\n    border-radius: 8px;\r\n    background: #fe5f4c;\r\n    cursor: pointer;\r\n    transition:\r\n        background 0.6s cubic-bezier(0.165, 0.84, 0.44, 1),\r\n        color 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);\r\n}\r\n\r\nhtml body .cre-t-286-cta-text {\r\n    color: #fff;\r\n    text-align: center;\r\n    font-family: inherit;\r\n    font-size: 15px;\r\n    font-style: normal;\r\n    font-weight: 700;\r\n    line-height: normal;\r\n    letter-spacing: 0.6px;\r\n    transition:\r\n        background 0.6s cubic-bezier(0.165, 0.84, 0.44, 1),\r\n        color 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);\r\n}\r\n\r\nhtml body .cre-t-286-cta:hover {\r\n    background: #ce4b3c;\r\n    color: #fff;\r\n}\r\n\r\nhtml body .cre-t-286-cta:hover .cre-t-286-cta-text {\r\n    color: #fff;\r\n}\r\n\r\nhtml body .cre-t-286-snow-bg {\r\n    position: absolute;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    pointer-events: none;\r\n}\r\n\r\nhtml body .cre-t-286-snow-bg.cre-t-286-snow-top-left {\r\n    left: 10px;\r\n    top: 67px;\r\n    width: 28px;\r\n    min-width: 28px;\r\n    height: 30px;\r\n}\r\n\r\nhtml body .cre-t-286-snow-bg.cre-t-286-snow-top-large {\r\n    left: 45px;\r\n    top: 0;\r\n}\r\n\r\nhtml body .cre-t-286-snow-bg.cre-t-286-snow-top-right {\r\n    left: 140px;\r\n    top: 13px;\r\n    width: 45px;\r\n    min-width: 45px;\r\n    height: 48px;\r\n}\r\n\r\nhtml body .cre-t-286-snow-bg.cre-t-286-snow-bottom-large {\r\n    right: 37px;\r\n    bottom: 0;\r\n}\r\n\r\nhtml body .cre-t-286-snow-bg.cre-t-286-snow-bottom-right {\r\n    right: 11px;\r\n    bottom: 48px;\r\n    width: 28px;\r\n    min-width: 28px;\r\n    height: 30px;\r\n}\r\n\r\nhtml body .cre-t-286-snow-bg img {\r\n    width: 100%;\r\n    height: 100%;\r\n    -o-object-fit: contain;\r\n    object-fit: contain;\r\n}\r\n\r\n@media (max-width: 767px) {\r\n    html body .cre-t-286-title {\r\n        max-width: 500px;\r\n        font-size: 28px;\r\n        line-height: 34px;\r\n    }\r\n\r\n    html body .cre-t-286-cta {\r\n        padding: 12px;\r\n    }\r\n}\r\n\r\n\/* -------------------------------------------------------------- *\/\r\n\/* -------------------------------------------------------------- *\/\r\n\r\n@media (max-height: 550px) and (min-width: 768px) {\r\n    html body .cre-t-286-modal-container {\r\n        transform: translate(-50%, -50%) scale(0.9);\r\n    }\r\n}\r\n\r\n@media (max-height: 490px) and (min-width: 768px) {\r\n    html body .cre-t-286-modal-container {\r\n        transform: translate(-50%, -50%) scale(0.8);\r\n    }\r\n}\r\n\r\n@media (max-height: 435px) and (min-width: 768px) {\r\n    html body .cre-t-286-modal-container {\r\n        transform: translate(-50%, -50%) scale(0.7);\r\n    }\r\n}\r\n\r\n@media (max-height: 385px) and (min-width: 768px) {\r\n    html body .cre-t-286-modal-container {\r\n        transform: translate(-50%, -50%);\r\n        overflow: auto;\r\n        height: 90vh;\r\n    }\r\n}\r\n\r\n\/* -------------------------------------------------------------- *\/\r\n\/* -------------------------------------------------------------- *\/\r\n\r\n@media (max-height: 640px) and (max-width: 768px) {\r\n    html body .cre-t-286-modal-container {\r\n        transform: translate(-50%, -50%) scale(0.9);\r\n    }\r\n}\r\n\r\n@media (max-height: 570px) and (max-width: 768px) {\r\n    html body .cre-t-286-modal-container {\r\n        transform: translate(-50%, -50%) scale(0.8);\r\n    }\r\n}\r\n\r\n@media (max-height: 510px) and (max-width: 768px) {\r\n    html body .cre-t-286-modal-container {\r\n        transform: translate(-50%, -50%) scale(0.7);\r\n    }\r\n}\r\n\r\n@media (max-height: 450px) and (max-width: 768px) {\r\n    html body .cre-t-286-modal-container {\r\n        transform: translate(-50%, -50%);\r\n        overflow: auto;\r\n        height: 90vh;\r\n    }\r\n}\r\n\r\n\/* -------------------------------------------------------------- *\/\r\n\/* -------------------------------------------------------------- *\/\r\nhtml body .cre-t-286-spinner {\r\n    display: none;\r\n    width: 16px;\r\n    height: 16px;\r\n    border: 4px solid white;\r\n    border-top: 4px solid transparent;\r\n    border-radius: 50%;\r\n    animation: spin 1s linear infinite;\r\n}\r\n\r\nhtml body.cre-t-286-cta-clicked .cre-t-286-cta-text {\r\n    display: none;\r\n}\r\n\r\nhtml body.cre-t-286-cta-clicked .cre-t-286-spinner {\r\n    display: block;\r\n}\r\n\r\n@keyframes spin {\r\n    0% {\r\n        transform: rotate(0deg);\r\n    }\r\n\r\n    100% {\r\n        transform: rotate(360deg);\r\n    }\r\n}","js":function(convertContext){ 
(function () {
  try {
    var debug = 1;
    var variation_name = "cre-t-286";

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
        if (window.CRE286_helpers) {
          clearInterval(interval);
          trigger();
        }
      }, delayInterval);
      setTimeout(function () {
        clearInterval(interval);
      }, delayTimeout);
    }

    function insertBeforeEnd(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (typeof html === "string") {
        element.insertAdjacentHTML("beforeend", html);
      } else if (html && html.nodeType === 1) {
        element.insertAdjacentElement("beforeend", html);
      }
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


    async function upgradeWinkbedToFrostCooling() {
      const cart = await fetch("/cart.js").then((res) => res.json());
      const winkbedItems = cart.items.filter((item) => item.title.toLowerCase().includes("winkbed"));
      if (winkbedItems.length !== 1) {
        console.warn(`Found ${winkbedItems.length} WinkBed item(s) in cart. Aborting.`);
        return;
      }

      const item = winkbedItems[0];
      const firmnessMap = { softer: "Softer", "luxury firm": "Luxury Firm", firmer: "Firmer", plus: "Plus" };
      const titleLower = item.product_title.toLowerCase();
      const firmnessKey = Object.keys(firmnessMap).find((k) => titleLower.includes(k));
      if (!firmnessKey) {
        console.error("Could not determine firmness from product title:", item.product_title);
        return;
      }
      const firmness = firmnessMap[firmnessKey];
      const baseSize = item.variant_title.replace(/\s*with\s*frost\s*cooling\s*cover\s*$/i, "").trim();
      const quantity = item.quantity;

      await fetch("/cart/change.js", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.key, quantity: 0 }),
      }).then((res) => res.json());

      const { products } = await fetch("/products.json?limit=150", {
        credentials: "include",
        headers: { "Content-Type": "application/json", "X-Requested-With": "xmlhttprequest" },
        method: "GET",
      }).then((res) => res.json());

      const firmnessSlug = firmness.replace(/\s+/g, "-").toLowerCase();
      const product = products.find((p) => p.handle.toLowerCase().includes(firmnessSlug) && p.handle.toLowerCase().includes("winkbed"));
      if (!product) {
        console.error(`Could not find product for firmness "${firmness}". Cart is now missing this mattress.`);
        return;
      }

      const targetSize = `${baseSize} with Frost Cooling Cover`;
      const targetVariant = product.variants.find((v) => v.title.toLowerCase() === targetSize.toLowerCase());
      if (!targetVariant) {
        console.error(`Could not find variant "${targetSize}" on product "${product.handle}".`);
        return;
      }

      return await fetch("/cart/add.js", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: [{ id: targetVariant.id, quantity }] }),
      }).then((res) => res.json());
    }

    function modalInsertion() {
      var modalHtml = `
        <div class="cre-t-286-modal-overlay" role="dialog" aria-label="Free limited-time offer" style="display: none;"></div>
        <div class="cre-t-286-modal-container" role="dialog" aria-label="Free limited-time offer" style="display: none;">
          <div class="cre-t-286-modal-wrapper">
            <div class="cre-t-286-snow-bg cre-t-286-snow-top-left"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowTopLeft.svg" alt="Snowflake decoration1" /></div>
            <div class="cre-t-286-snow-bg cre-t-286-snow-top-large"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowTopLarge.svg" alt="Snowflake decoration2" /></div>
            <div class="cre-t-286-snow-bg cre-t-286-snow-top-right"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowTopRight.svg" alt="Snowflake decoration3" /></div>
            <div class="cre-t-286-snow-bg cre-t-286-snow-bottom-large"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowBottomLarge.svg" alt="Snowflake decoration4" /></div>
            <div class="cre-t-286-snow-bg cre-t-286-snow-bottom-right"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowBottomRight.svg" alt="Snowflake decoration5" /></div>
            <div class="cre-t-286-modal-close" role="button" tabindex="0"><img src="https://v2.crocdn.com/Winkbed/WIN257/Close.svg" alt="Close" /></div>
            <div class="cre-t-286-content">
              <div class="cre-t-286-content-wrap">
                <div class="cre-t-286-eyebrow" role="text">FREE LIMITED-TIME OFFER</div>
                <div class="cre-t-286-title" role="heading">We'll upgrade your mattress with Frost&trade; Cooling Fabric Free</div>
                <div class="cre-t-286-description" role="text">Complete your order today and we'll upgrade your mattress with our premium cooling fabric, designed to <span class="cre-t-286-description__bold">sleep up to 20% cooler</span> with advanced cooling fibers sewn directly into the cover.</div>
                <div class="cre-t-286-price-line" role="text">Regularly <span class="cre-t-286-price-line__strike">$125</span>. Yours free. Ends tonight at 11:59 PM.</div>
                <div class="cre-t-286-cta" role="button" tabindex="0">
                  <div class="cre-t-286-cta-text">UPGRADE MY MATTRESS FOR FREE</div>
                  <div class="cre-t-286-spinner"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      if (!document.querySelector(".cre-t-286-modal-overlay")) {
        insertBeforeEnd("body", modalHtml);
      }
    }

    function eventHandler() {
      live(".cre-t-286-modal-close", "click", function () {
        document.body.classList.remove("cre-t-286-modal-open");
      });
      live(".cre-t-286-modal-overlay", "click", function () {
        document.body.classList.remove("cre-t-286-modal-open");
      });
      live(".cre-t-286-cta", "click", async function () {
        document.body.classList.add("cre-t-286-cta-clicked");
        await upgradeWinkbedToFrostCooling();
        window.location.href = "https://www.winkbeds.com/discount/FROST8UYR31?redirect=/checkout";
      });
    }

    function showModal() {
      if (document.body.classList.contains(variation_name)) return;
      document.body.classList.add(variation_name);
      document.body.classList.add("cre-t-286-modal-open");
      modalInsertion();

      window._conv_q = window._conv_q || [];
      _conv_q.push(["triggerConversion", "100334668"]);

      if (!window.cre286VariationEventHandler) {
        window.cre286VariationEventHandler = true;
        eventHandler();
        if (window.CRE286_helpers.cameFromCheckout()) window.CRE286_helpers.removeCheckoutCookie();
      }
    }

    function init() {
      waitForHelpers(function () {
        var cohort = window.CRE286_helpers.getActiveCohort();

        if (cohort === '1') {
          showModal(); // same instant timing as Control
          return;
        }

        if (cohort === '2') {
          setTimeout(async function () {
            // Brief re-verify — cart or checkout status could shift in the 5s wait
            var stillOk =
              !window.CRE286_helpers.hasReachedCheckoutEver() &&
              (await window.CRE286_helpers.cartMeetsMattressCondition());
            if (stillOk) showModal();
          }, 5000);
        }
      });
    }

    waitForElement("body", init, 50, 15000);

  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":0},{"id":"1003184956","name":"Var #1003184956","key":null,"status":"stopped","changes":[{"id":1003189278,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003189277,"type":"customCode","data":{"css":"html body.cre-t-286-modal-open main.main,\r\nhtml body.cre-t-286-modal-open header.site-header,\r\nhtml body.cre-t-286-modal-open .desktop-promo-container {\r\n    filter: blur(5px);\r\n}\r\n\r\nhtml body .cre-t-286-modal-overlay {\r\n    position: fixed;\r\n    top: 0 !important;\r\n    left: 0;\r\n    width: 100%;\r\n    height: 100%;\r\n    \/* background-color: rgb(0 0 0 \/ 60%); *\/\r\n    background: rgba(133, 130, 130, 0.6);\r\n    z-index: 2147483649 !important;\r\n}\r\n\r\nhtml body .cre-t-286-modal-container {\r\n    position: fixed;\r\n    top: 50%;\r\n    left: 50%;\r\n    transform: translate(-50%, -50%);\r\n    padding: 0;\r\n    z-index: 2147483650 !important;\r\n    text-align: center;\r\n    max-width: 674px;\r\n    width: calc(100% - 30px);\r\n    overflow: hidden;\r\n    transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);\r\n}\r\n\r\nhtml body.cre-t-286-modal-open .cre-t-286-modal-overlay {\r\n    display: block !important;\r\n}\r\n\r\nhtml body.cre-t-286-modal-open .cre-t-286-modal-container {\r\n    display: block !important;\r\n}\r\n\r\nhtml body .cre-t-286-modal-wrapper {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    flex-direction: column;\r\n    padding: 72px 25px 82px;\r\n    position: relative;\r\n    border-radius: 12px;\r\n    background: linear-gradient(180deg, #e8f1f5 0%, #eef5f7 50%, #f3f7f8 100%);\r\n    box-shadow:\r\n        0 20px 24px -4px rgba(16, 24, 40, 0.08),\r\n        0 8px 8px -4px rgba(16, 24, 40, 0.03);\r\n}\r\n\r\nhtml body .cre-t-286-modal-close {\r\n    width: 25px;\r\n    height: 25px;\r\n    min-width: 25px;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    position: absolute;\r\n    right: 25px;\r\n    top: 24px;\r\n    cursor: pointer;\r\n}\r\n\r\nhtml body .cre-t-286-content {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    flex-direction: column;\r\n    max-width: 500px;\r\n    width: 100%;\r\n}\r\n\r\nhtml body .cre-t-286-content-wrap {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    flex-direction: column;\r\n    width: 100%;\r\n}\r\n\r\nhtml body .cre-t-286-eyebrow {\r\n    color: #000;\r\n    text-align: center;\r\n    font-family: inherit;\r\n    font-size: 18px;\r\n    font-style: normal;\r\n    font-weight: 700;\r\n    line-height: 37px;\r\n}\r\n\r\nhtml body .cre-t-286-title {\r\n    color: #000;\r\n    text-align: center;\r\n    font-family: inherit;\r\n    font-size: 31px;\r\n    font-style: normal;\r\n    font-weight: 700;\r\n    line-height: 40px;\r\n    margin-bottom: 19px;\r\n    max-width: 450px;\r\n}\r\n\r\nhtml body .cre-t-286-description {\r\n    color: #000;\r\n    text-align: center;\r\n    font-family: inherit;\r\n    font-size: 15px;\r\n    font-style: normal;\r\n    font-weight: 400;\r\n    line-height: 24px;\r\n    margin-bottom: 23px;\r\n    max-width: 450px;\r\n}\r\n\r\nhtml body .cre-t-286-description__bold {\r\n    font-weight: 700;\r\n}\r\n\r\nhtml body .cre-t-286-price-line {\r\n    color: #000;\r\n    font-family: inherit;\r\n    font-size: 19px;\r\n    font-style: normal;\r\n    font-weight: 700;\r\n    line-height: 24px;\r\n    margin-bottom: 35px;\r\n}\r\n\r\nhtml body .cre-t-286-price-line__strike {\r\n    text-decoration-line: line-through;\r\n}\r\n\r\nhtml body .cre-t-286-cta {\r\n    position: relative;\r\n    overflow: hidden;\r\n    display: flex;\r\n    width: 100%;\r\n    min-height: 61px;\r\n    padding: 17px 25px;\r\n    justify-content: center;\r\n    align-items: center;\r\n    gap: 7px;\r\n    border-radius: 8px;\r\n    background: #fe5f4c;\r\n    cursor: pointer;\r\n    transition:\r\n        background 0.6s cubic-bezier(0.165, 0.84, 0.44, 1),\r\n        color 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);\r\n}\r\n\r\nhtml body .cre-t-286-cta-text {\r\n    color: #fff;\r\n    text-align: center;\r\n    font-family: inherit;\r\n    font-size: 15px;\r\n    font-style: normal;\r\n    font-weight: 700;\r\n    line-height: normal;\r\n    letter-spacing: 0.6px;\r\n    transition:\r\n        background 0.6s cubic-bezier(0.165, 0.84, 0.44, 1),\r\n        color 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);\r\n}\r\n\r\nhtml body .cre-t-286-cta:hover {\r\n    background: #ce4b3c;\r\n    color: #fff;\r\n}\r\n\r\nhtml body .cre-t-286-cta:hover .cre-t-286-cta-text {\r\n    color: #fff;\r\n}\r\n\r\nhtml body .cre-t-286-snow-bg {\r\n    position: absolute;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    pointer-events: none;\r\n}\r\n\r\nhtml body .cre-t-286-snow-bg.cre-t-286-snow-top-left {\r\n    left: 10px;\r\n    top: 67px;\r\n    width: 28px;\r\n    min-width: 28px;\r\n    height: 30px;\r\n}\r\n\r\nhtml body .cre-t-286-snow-bg.cre-t-286-snow-top-large {\r\n    left: 45px;\r\n    top: 0;\r\n}\r\n\r\nhtml body .cre-t-286-snow-bg.cre-t-286-snow-top-right {\r\n    left: 140px;\r\n    top: 13px;\r\n    width: 45px;\r\n    min-width: 45px;\r\n    height: 48px;\r\n}\r\n\r\nhtml body .cre-t-286-snow-bg.cre-t-286-snow-bottom-large {\r\n    right: 37px;\r\n    bottom: 0;\r\n}\r\n\r\nhtml body .cre-t-286-snow-bg.cre-t-286-snow-bottom-right {\r\n    right: 11px;\r\n    bottom: 48px;\r\n    width: 28px;\r\n    min-width: 28px;\r\n    height: 30px;\r\n}\r\n\r\nhtml body .cre-t-286-snow-bg img {\r\n    width: 100%;\r\n    height: 100%;\r\n    -o-object-fit: contain;\r\n    object-fit: contain;\r\n}\r\n\r\n@media (max-width: 767px) {\r\n    html body .cre-t-286-title {\r\n        max-width: 500px;\r\n        font-size: 28px;\r\n        line-height: 34px;\r\n    }\r\n\r\n    html body .cre-t-286-cta {\r\n        padding: 12px;\r\n    }\r\n}\r\n\r\n\/* -------------------------------------------------------------- *\/\r\n\/* -------------------------------------------------------------- *\/\r\n\r\n@media (max-height: 550px) and (min-width: 768px) {\r\n    html body .cre-t-286-modal-container {\r\n        transform: translate(-50%, -50%) scale(0.9);\r\n    }\r\n}\r\n\r\n@media (max-height: 490px) and (min-width: 768px) {\r\n    html body .cre-t-286-modal-container {\r\n        transform: translate(-50%, -50%) scale(0.8);\r\n    }\r\n}\r\n\r\n@media (max-height: 435px) and (min-width: 768px) {\r\n    html body .cre-t-286-modal-container {\r\n        transform: translate(-50%, -50%) scale(0.7);\r\n    }\r\n}\r\n\r\n@media (max-height: 385px) and (min-width: 768px) {\r\n    html body .cre-t-286-modal-container {\r\n        transform: translate(-50%, -50%);\r\n        overflow: auto;\r\n        height: 90vh;\r\n    }\r\n}\r\n\r\n\/* -------------------------------------------------------------- *\/\r\n\/* -------------------------------------------------------------- *\/\r\n\r\n@media (max-height: 640px) and (max-width: 768px) {\r\n    html body .cre-t-286-modal-container {\r\n        transform: translate(-50%, -50%) scale(0.9);\r\n    }\r\n}\r\n\r\n@media (max-height: 570px) and (max-width: 768px) {\r\n    html body .cre-t-286-modal-container {\r\n        transform: translate(-50%, -50%) scale(0.8);\r\n    }\r\n}\r\n\r\n@media (max-height: 510px) and (max-width: 768px) {\r\n    html body .cre-t-286-modal-container {\r\n        transform: translate(-50%, -50%) scale(0.7);\r\n    }\r\n}\r\n\r\n@media (max-height: 450px) and (max-width: 768px) {\r\n    html body .cre-t-286-modal-container {\r\n        transform: translate(-50%, -50%);\r\n        overflow: auto;\r\n        height: 90vh;\r\n    }\r\n}\r\n\r\n\/* -------------------------------------------------------------- *\/\r\n\/* -------------------------------------------------------------- *\/\r\nhtml body .cre-t-286-spinner {\r\n    display: none;\r\n    width: 16px;\r\n    height: 16px;\r\n    border: 4px solid white;\r\n    border-top: 4px solid transparent;\r\n    border-radius: 50%;\r\n    animation: spin 1s linear infinite;\r\n}\r\n\r\nhtml body.cre-t-286-cta-clicked .cre-t-286-cta-text {\r\n    display: none;\r\n}\r\n\r\nhtml body.cre-t-286-cta-clicked .cre-t-286-spinner {\r\n    display: block;\r\n}\r\n\r\n@keyframes spin {\r\n    0% {\r\n        transform: rotate(0deg);\r\n    }\r\n\r\n    100% {\r\n        transform: rotate(360deg);\r\n    }\r\n}\r\n\r\n\/* Side Button *\/\r\n\r\n.cre-t-286-side-button-container {\r\n    z-index: 100;\r\n    position: fixed;\r\n    bottom: 20%;\r\n    display: none;\r\n    left: -75px;\r\n    transform: rotate(90deg);\r\n}\r\n\r\nhtml body.cre-t-286-modal-closed .cre-t-286-side-button-container {\r\n    display: block;\r\n}\r\n\r\nhtml body.cre-t-286-modal-open .cre-t-286-side-button-container {\r\n    display: none;\r\n}\r\n\r\n.cre-t-286-side-button {\r\n    display: inline-flex;\r\n    padding: 10px 25px;\r\n    justify-content: center;\r\n    align-items: center;\r\n    width: max-content;\r\n    gap: 10px;\r\n    border-radius: 8px 8px 0 0;\r\n    border-top: 1px solid #c9dee6;\r\n    border-right: 1px solid #c9dee6;\r\n    border-left: 1px solid #c9dee6;\r\n    background: #e9f2f5;\r\n    box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.12);\r\n    cursor: pointer;\r\n}\r\n\r\n.cre-t-286-side-button-text {\r\n    color: #243a44;\r\n    text-align: center;\r\n    font-family: inherit;\r\n    font-size: 15px;\r\n    font-style: normal;\r\n    font-weight: 600;\r\n    line-height: 24px;\r\n    position: relative;\r\n    top: -2px;\r\n}\r\n\r\n.cre-t-286-cta__disclaimer {\r\n    margin-top: 24px;\r\n    color: #000;\r\n    text-align: center;\r\n    font-family: inherit;\r\n    font-size: 15px;\r\n    font-style: normal;\r\n    font-weight: 400;\r\n    line-height: 24px;\r\n}\r\n\r\n@keyframes cre286SlideIn {\r\n    from {\r\n        opacity: 0;\r\n        transform: rotate(90deg) translateY(20px);\r\n    }\r\n\r\n    to {\r\n        opacity: 1;\r\n        transform: rotate(90deg) translateY(0);\r\n    }\r\n}\r\n\r\nhtml body .cre-t-286-side-button-container.cre-t-286-side-button-animate {\r\n    animation: cre286SlideIn 0.22s ease-out;\r\n}\r\n\r\n@media screen and (max-width: 1076px) {\r\n    html body.cre-t-286-modal-closed .cre-t-286-side-button-container {\r\n        display: flex !important;\r\n    }\r\n\r\n    .cre-t-286-side-button-container {\r\n        background-image: url(https:\/\/v2.crocdn.com\/Winkbed\/Win286\/cre_286-mobile-bg.svg);\r\n        background-size: cover;\r\n        background-repeat: no-repeat;\r\n    }\r\n\r\n    .cre-t-286-side-button {\r\n        min-height: 54px;\r\n        min-width: 206px;\r\n        background: transparent;\r\n        border: none;\r\n        border-radius: 0;\r\n        box-shadow: none;\r\n        padding-top: 25px;\r\n        padding-bottom: 10px;\r\n    }\r\n\r\n    .cre-t-286-side-button-close {\r\n        width: 44px;\r\n        height: 44px;\r\n        z-index: 1;\r\n        position: absolute;\r\n        border-radius: 50%;\r\n        top: -8px;\r\n        right: -8px;\r\n    }\r\n}","js":function(convertContext){ 
(function () {
  try {
    var debug = 1;
    var variation_name = "cre-t-286";
    var COOKIE_EXPIRY_DAYS = 30;

    /* ---------- helpers ---------- */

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
        if (window.CRE286_helpers) {
          clearInterval(interval);
          trigger();
        }
      }, delayInterval);
      setTimeout(function () {
        clearInterval(interval);
      }, delayTimeout);
    }

    function insertBeforeEnd(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (typeof html === "string") {
        element.insertAdjacentHTML("beforeend", html);
      } else if (html && html.nodeType === 1) {
        element.insertAdjacentElement("beforeend", html);
      }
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

    function getCookie(name) {
      var value = "; " + document.cookie;
      var parts = value.split("; " + name + "=");
      if (parts.length === 2) return parts.pop().split(";").shift();
    }

    function setSessionCookie(name, value) {
      document.cookie = name + "=" + value + "; path=/;";
    }

    function setPersistentCookie(name, value, days) {
      var expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
      document.cookie = name + "=" + value + "; expires=" + expires + "; path=/;";
    }

    function clearCookie(name) {
      document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    }

    /* ---------- upgrade flow ---------- */

    async function upgradeWinkbedToFrostCooling() {
      const cart = await fetch("/cart.js").then((res) => res.json());
      const winkbedItems = cart.items.filter((item) => item.title.toLowerCase().includes("winkbed"));
      if (winkbedItems.length !== 1) {
        console.warn(`Found ${winkbedItems.length} WinkBed item(s) in cart. Aborting.`);
        return;
      }

      const item = winkbedItems[0];
      const firmnessMap = { softer: "Softer", "luxury firm": "Luxury Firm", firmer: "Firmer", plus: "Plus" };
      const titleLower = item.product_title.toLowerCase();
      const firmnessKey = Object.keys(firmnessMap).find((k) => titleLower.includes(k));
      if (!firmnessKey) {
        console.error("Could not determine firmness from product title:", item.product_title);
        return;
      }
      const firmness = firmnessMap[firmnessKey];
      const baseSize = item.variant_title.replace(/\s*with\s*frost\s*cooling\s*cover\s*$/i, "").trim();
      const quantity = item.quantity;

      await fetch("/cart/change.js", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.key, quantity: 0 }),
      }).then((res) => res.json());

      const { products } = await fetch("/products.json?limit=150", {
        credentials: "include",
        headers: { "Content-Type": "application/json", "X-Requested-With": "xmlhttprequest" },
        method: "GET",
      }).then((res) => res.json());

      const firmnessSlug = firmness.replace(/\s+/g, "-").toLowerCase();
      const product = products.find((p) => p.handle.toLowerCase().includes(firmnessSlug) && p.handle.toLowerCase().includes("winkbed"));
      if (!product) {
        console.error(`Could not find product for firmness "${firmness}". Cart is now missing this mattress.`);
        return;
      }

      const targetSize = `${baseSize} with Frost Cooling Cover`;
      const targetVariant = product.variants.find((v) => v.title.toLowerCase() === targetSize.toLowerCase());
      if (!targetVariant) {
        console.error(`Could not find variant "${targetSize}" on product "${product.handle}".`);
        return;
      }

      return await fetch("/cart/add.js", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: [{ id: targetVariant.id, quantity }] }),
      }).then((res) => res.json());
    }

    /* ---------- modal ---------- */

    function modalInsertion() {
      var modalHtml = `
        <div class="cre-t-286-modal-overlay" role="dialog" aria-label="Free limited-time offer" style="display: none;"></div>
        <div class="cre-t-286-modal-container" role="dialog" aria-label="Free limited-time offer" style="display: none;">
          <div class="cre-t-286-modal-wrapper">
            <div class="cre-t-286-snow-bg cre-t-286-snow-top-left"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowTopLeft.svg" alt="Snowflake decoration1" /></div>
            <div class="cre-t-286-snow-bg cre-t-286-snow-top-large"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowTopLarge.svg" alt="Snowflake decoration2" /></div>
            <div class="cre-t-286-snow-bg cre-t-286-snow-top-right"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowTopRight.svg" alt="Snowflake decoration3" /></div>
            <div class="cre-t-286-snow-bg cre-t-286-snow-bottom-large"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowBottomLarge.svg" alt="Snowflake decoration4" /></div>
            <div class="cre-t-286-snow-bg cre-t-286-snow-bottom-right"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowBottomRight.svg" alt="Snowflake decoration5" /></div>
            <div class="cre-t-286-modal-close" role="button" tabindex="0"><img src="https://v2.crocdn.com/Winkbed/WIN257/Close.svg" alt="Close" /></div>
            <div class="cre-t-286-content">
              <div class="cre-t-286-content-wrap">
                <div class="cre-t-286-eyebrow" role="text">FREE LIMITED-TIME OFFER</div>
                <div class="cre-t-286-title" role="heading">We'll upgrade your mattress with Frost&trade; Cooling Fabric Free</div>
                <div class="cre-t-286-description" role="text">Complete your order today and we'll upgrade your mattress with our premium cooling fabric, designed to <span class="cre-t-286-description__bold">sleep up to 20% cooler</span> with advanced cooling fibers sewn directly into the cover.</div>
                <div class="cre-t-286-price-line" role="text">Regularly <span class="cre-t-286-price-line__strike">$125</span>. Yours free. Ends tonight at 11:59 PM.</div>
                <div class="cre-t-286-cta" role="button" tabindex="0">
                  <div class="cre-t-286-cta-text">UPGRADE MY MATTRESS FOR FREE</div>
                  <div class="cre-t-286-spinner"></div>
                </div>
                <div class="cre-t-286-cta__disclaimer" role="text">Not ready? Close this offer. Reopen it from the side of your screen.</div>
              </div>
            </div>
          </div>
        </div>
      `;

      if (!document.querySelector(".cre-t-286-modal-overlay")) {
        insertBeforeEnd("body", modalHtml);
      }
    }

    function showModal() {
      if (document.body.classList.contains(variation_name)) return;
      document.body.classList.add(variation_name);
      document.body.classList.add("cre-t-286-modal-open");
      modalInsertion();

      // Counts only the automatic modal fire, not reopens from the badge
      window._conv_q = window._conv_q || [];
      _conv_q.push(["triggerConversion", "100334668"]);

      ensureHandlers();
      if (window.CRE286_helpers.cameFromCheckout()) window.CRE286_helpers.removeCheckoutCookie();
    }

    // Reopen from the badge. Never called automatically.
    function reopenModal() {
      modalInsertion(); // no-op if already in the DOM
      document.body.classList.remove("cre-t-286-modal-closed");
      document.body.classList.add("cre-t-286-modal-open");
    }

    function dismissModal() {
      setPersistentCookie("cre286_modal_dismissed", "true", COOKIE_EXPIRY_DAYS);
      document.body.classList.remove("cre-t-286-modal-open");
      document.body.classList.add("cre-t-286-modal-closed");
      refreshBadge();
    }

    /* ---------- side badge ---------- */

    function addSideButton() {
      if (document.querySelector(".cre-t-286-side-button-container")) return;
      var sideButtonHtml = `
      <div class="cre-t-286-side-button-container">
          <div class="cre-t-286-side-button" role="button" tabindex="0">
              <div class="cre-t-286-side-button-text">Free Cooling Cover</div>
          </div>
          <div class="cre-t-286-side-button-close" role="button" tabindex="0"></div>
      </div>
      `;
      document.body.insertAdjacentHTML("beforeend", sideButtonHtml);
    }

    function isDismissed() {
      return getCookie("cre286_modal_dismissed") === "true";
    }

    // Badge shows only if: modal was dismissed earlier, user hasn't closed the badge
    // this session, and the cart still holds an eligible mattress.
    async function shouldShowBadge() {
      if (!isDismissed()) return false;
      if (getCookie("cre286_badge_hidden_session") === "true") return false;
      return await window.CRE286_helpers.cartMeetsMattressCondition();
    }

    // Slide-in plays once ever, skipped for reduced-motion users.
    function playFirstAppearance(container) {
      if (getCookie("cre286_badge_seen") === "true") return;
      setPersistentCookie("cre286_badge_seen", "true", COOKIE_EXPIRY_DAYS);
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      container.classList.add("cre-t-286-side-button-animate");
      setTimeout(function () {
        container.classList.remove("cre-t-286-side-button-animate");
      }, 300);
    }

    // Single place that decides whether the badge exists on the page.
    async function refreshBadge() {
      var show = await shouldShowBadge();
      var container = document.querySelector(".cre-t-286-side-button-container");

      if (!show) {
        if (container) container.remove();
        document.body.classList.remove("cre-t-286-modal-closed");
        return;
      }

      if (!container) {
        addSideButton();
        container = document.querySelector(".cre-t-286-side-button-container");
      }
      playFirstAppearance(container);
      document.body.classList.add("cre-t-286-modal-closed");
    }

    function hideBadgeForSession() {
      setSessionCookie("cre286_badge_hidden_session", "true");
      var container = document.querySelector(".cre-t-286-side-button-container");
      if (container) container.remove();
      document.body.classList.remove("cre-t-286-modal-closed");
    }

    // Re-check badge eligibility after any cart change on the current page.
    function watchCartChanges() {
      if (window.cre286CartWatch) return;
      window.cre286CartWatch = true;

      var endpoints = ["/cart/add.js", "/cart/add", "/cart/change.js", "/cart/update.js"];
      var origFetch = window.fetch;
      var timer;

      window.fetch = function (...args) {
        var url = typeof args[0] === "string" ? args[0] : (args[0] && args[0].url) || "";
        var promise = origFetch.apply(this, args);
        if (endpoints.some(function (e) { return url.indexOf(e) !== -1; })) {
          promise
            .then(function () {
              clearTimeout(timer);
              timer = setTimeout(function () {
                if (isDismissed()) refreshBadge();
              }, 500);
            })
            .catch(function () { });
        }
        return promise;
      };
    }

    /* ---------- events ---------- */

    function eventHandler() {
      live(".cre-t-286-modal-close", "click", dismissModal);
      live(".cre-t-286-modal-overlay", "click", dismissModal);

      live(".cre-t-286-cta", "click", async function () {
        clearCookie("cre286_modal_dismissed"); // accepted, so no badge afterwards
        document.body.classList.add("cre-t-286-cta-clicked");
        await upgradeWinkbedToFrostCooling();
        window.location.href = "https://www.winkbeds.com/discount/FROST8UYR31?redirect=/checkout";
      });

      live(".cre-t-286-side-button", "click", reopenModal);
      live(".cre-t-286-side-button-close", "click", function (e) {
        e.stopPropagation();
        hideBadgeForSession();
      });
    }

    function ensureHandlers() {
      if (window.cre286VariationEventHandler) return;
      window.cre286VariationEventHandler = true;
      eventHandler();
    }

    /* ---------- init ---------- */

    function init() {

      waitForHelpers(function () {
        ensureHandlers();
        watchCartChanges();

        // Dismissed before: badge only, never auto-open the modal again.
        if (isDismissed()) {
          refreshBadge();
          return;
        }

        var cohort = window.CRE286_helpers.getActiveCohort();

        if (cohort === "1") {
          showModal();
          return;
        }

        if (cohort === "2") {
          setTimeout(async function () {
            var stillOk =
              !window.CRE286_helpers.hasReachedCheckoutEver() &&
              (await window.CRE286_helpers.cartMeetsMattressCondition());
            if (stillOk) showModal();
          }, 5000);
        }
      });
    }

    waitForElement("body", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":100}]},{"id":"100350740","name":"Test #100350740","type":"deploy","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["10031829"],"site_area":null,"audiences":[],"goals":[],"integrations":[{"provider":"crazyegg","enabled":false},{"provider":"google_analytics","enabled":true,"type":"ga4","measurementId":"G-9VJKTBGESY"}],"variations":[{"id":"1003184959","name":"Var #1003184959","key":null,"status":"running","changes":[{"id":1003189281,"type":"customCode","data":{"css":"","js":function(convertContext){ 
(function () {
    try {
        var debug = 1;
        var variation_name = "cre-t-286-deployment";
        var ONE_HOUR_MS = 2 * 60 * 1000;
        var ACTIVITY_THROTTLE_MS = 5000;
        var COOKIE_EXPIRY_DAYS = 30;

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

        function setSessionCookie(name, value) {
            document.cookie = `${name}=${value}; path=/;`;
        }

        function setPersistentCookie(name, value, days) {
            var expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
            document.cookie = `${name}=${value}; expires=${expires}; path=/;`;
        }

        function clearCookie(name) {
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
        }

        function getCookie(name) {
            const value = `; ${document.cookie}`;
            const parts = value.split(`; ${name}=`);
            if (parts.length === 2) return parts.pop().split(';').shift();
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

        // ---- Cohort 1 signal: checkout link/button click ----
        function trackCheckoutClick() {
            live('a[href="/checkout"]', 'mousedown', function () {
                setSessionCookie('cre_286_checkout_visited', 'true');
                setPersistentCookie('cre286_checkout_reached_ever', 'true', COOKIE_EXPIRY_DAYS);
            });
        }

        // ---- Shared cart eligibility check: exactly one WinkBed, no Frost Cooling Cover ----
        async function cartMeetsMattressCondition() {
            try {
                const cart = await fetch('/cart.js').then(res => res.json());
                if (!cart || !cart.items || !cart.items.length) return false;

                const winkbedItems = cart.items.filter(item =>
                    item.title.toLowerCase().includes('winkbed')
                );
                if (winkbedItems.length !== 1) return false;

                const item = winkbedItems[0];
                if (item.quantity !== 1) return false;

                const hasFrostCooling = /frost\s*cooling\s*cover/i.test(item.variant_title);
                return !hasFrostCooling;
            } catch (e) {
                if (debug) console.log(e, 'error checking cart in ' + variation_name);
                return false;
            }
        }

        // ---- Session timestamp: seeded and refreshed only by activity, once tracking is armed ----
        function getSessionTs() {
            var ts = getCookie('cre286_session_ts');
            return ts ? parseInt(ts, 10) : null;
        }

        function setSessionTs(ts) {
            setPersistentCookie('cre286_session_ts', ts.toString(), COOKIE_EXPIRY_DAYS);
        }

        function isNewSession() {
            var ts = getSessionTs();
            if (!ts) return false;
            return (Date.now() - ts) >= ONE_HOUR_MS;
        }

        // ---- Cohort 2 dedupe: don't show twice within the same qualifying event ----
        function cohort2AlreadyShown() {
            return getCookie('cre286_cohort2_shown') === 'true';
        }

        function markCohort2Shown() {
            setPersistentCookie('cre286_cohort2_shown', 'true', COOKIE_EXPIRY_DAYS);
        }

        function getCartAddedTs() {
            var ts = getCookie('cre286_cart_added_ts');
            return ts ? parseInt(ts, 10) : null;
        }


        function attachActivityListeners() {
            if (window.cre286ActivityAttached) return;
            window.cre286ActivityAttached = true;

            var lastTick = 0;

            function handleActivity() {
                var now = Date.now();
                if (now - lastTick < ACTIVITY_THROTTLE_MS) return;
                lastTick = now;

                if (!getCartAddedTs()) return; // no qualifying add has ever happened

                var ts = getSessionTs();
                if (!ts) {
                    setSessionTs(now);
                    return;
                }

                if ((now - ts) < ONE_HOUR_MS) {
                    setSessionTs(now);
                    return;
                }

                (async function () {
                    if (window.CRE286_helpers && typeof window.CRE286_helpers.recheckNow === 'function') {
                        await window.CRE286_helpers.recheckNow();
                    }
                    setSessionTs(now);
                })();
            }

            ['mousemove', 'keydown', 'scroll'].forEach(function (evt) {
                window.addEventListener(evt, handleActivity, { passive: true });
            });
        }

        // ---- Cohort 2 signal: eligible mattress added to cart ----
        // Only ever WRITES cart_added_ts, at the moment of a real add. Never reads
        // or clears it — eligibility is always re-checked fresh downstream instead.
        function trackCartAdd() {
            var CART_ENDPOINTS = ['/cart/add.js', '/cart/add', '/cart/change.js', '/cart/update.js'];
            var origFetch = window.fetch;
            window.fetch = function (...args) {
                var url = typeof args[0] === 'string' ? args[0] : (args[0] && args[0].url) || '';
                var isCartMutation = CART_ENDPOINTS.some(function (e) { return url.indexOf(e) !== -1; });
                var promise = origFetch.apply(this, args);

                if (isCartMutation) {
                    promise.then(function (res) {
                        if (res && res.ok) {
                            cartMeetsMattressCondition().then(function (eligible) {
                                if (eligible && !getCartAddedTs()) {
                                    setPersistentCookie('cre286_cart_added_ts', Date.now().toString(), COOKIE_EXPIRY_DAYS);
                                    setSessionTs(Date.now());
                                    clearCookie('cre286_cohort2_shown');
                                    attachActivityListeners();
                                }
                            });
                        }
                    }).catch(function () { });
                }
                return promise;
            };
        }

        // ---- Single shared cohort evaluation — everything except cart_added_ts is
        // re-derived live, every time this runs ----
        async function getQualifyingCohort() {

            if (getCookie('cre286_modal_dismissed') === 'true') {
                return (await cartMeetsMattressCondition()) ? 'badge' : null;
            }

            var checkoutSignal = cameFromCheckout();
            var cartAddedTs = getCartAddedTs();

            if (!checkoutSignal && !cartAddedTs) return null;

            var cartOk = await cartMeetsMattressCondition(); // always live, never assumed

            if (checkoutSignal && cartOk) return 1;

            if (cartAddedTs && !hasReachedCheckoutEver() && isNewSession() && cartOk && !cohort2AlreadyShown()) {
                return 2;
            }

            return null;
        }

        // ---- Shared read-only helpers ----
        function cameFromCheckout() {
            return getCookie('cre_286_checkout_visited') === 'true';
        }

        function hasReachedCheckoutEver() {
            return getCookie('cre286_checkout_reached_ever') === 'true';
        }

        function removeCheckoutCookie() {
            clearCookie('cre_286_checkout_visited');
        }

        function getActiveCohort() {
            return getCookie('cre286_active_cohort') || null;
        }

        function setActiveCohort(cohort) {
            setSessionCookie('cre286_active_cohort', String(cohort));
        }

        function init() {
            if (!window.cre_286_deployment_event) {
                window.cre_286_deployment_event = true;
                trackCheckoutClick();
                trackCartAdd();

                if (getCartAddedTs()) {
                    attachActivityListeners();
                }

                window.CRE286_helpers = {
                    cameFromCheckout: cameFromCheckout,
                    hasReachedCheckoutEver: hasReachedCheckoutEver,
                    getCartAddedTs: getCartAddedTs,
                    isNewSession: isNewSession,
                    cartMeetsMattressCondition: cartMeetsMattressCondition,
                    removeCheckoutCookie: removeCheckoutCookie,
                    getQualifyingCohort: getQualifyingCohort,
                    getActiveCohort: getActiveCohort,
                    setActiveCohort: setActiveCohort,
                    markCohort2Shown: markCohort2Shown,
                    recheckNow: null // populated by activation.js once it initializes
                };
            }
            if (debug) console.log(variation_name + " initialized");
        }

        waitForElement("body", init, 50, 15000);
    } catch (e) {
        if (debug) console.log(e, "error in Test " + variation_name);
    }
})();
}}},{"id":1003189282,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}}],"traffic_allocation":100}]},{"id":"100350741","name":"Test #100350741","type":"deploy","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["10031829"],"site_area":null,"audiences":[],"goals":[],"integrations":[{"provider":"crazyegg","enabled":false},{"provider":"google_analytics","enabled":true,"type":"ga4","measurementId":"G-9VJKTBGESY"}],"variations":[{"id":"1003184960","name":"Var #1003184960","key":null,"status":"running","changes":[{"id":1003189284,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003189283,"type":"customCode","data":{"css":"","js":function(convertContext){ 
// 286 ACTIVATION
(function () {
    try {
        var debug = 1;
        var variation_name = "creT286Activation";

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
                if (window.CRE286_helpers) {
                    clearInterval(interval);
                    trigger();
                }
            }, delayInterval);
            setTimeout(function () {
                clearInterval(interval);
            }, delayTimeout);
        }

        function activate(cohort) {
            if (!window.experiment286AlreadyActivated) {
                window.experiment286AlreadyActivated = true;
                window.test_286_Experiment = 1;
                window.CRE286_helpers.setActiveCohort(cohort);
                if (cohort === 2) window.CRE286_helpers.markCohort2Shown();
                window._conv_q = window._conv_q || [];
                window._conv_q.push(["executeExperiment", "100350738"]); // need to add trigger id
                if (debug) console.log("Test " + variation_name + " Activated — Cohort " + cohort);
            }
        }

        async function checkAllConditionsAndActivate() {
            var cohort = await window.CRE286_helpers.getQualifyingCohort();
            if (cohort) activate(cohort);
        }

        function init() {
            waitForHelpers(function () {
                // Register the bridge deployment's real-time activity check pings.
                window.CRE286_helpers.recheckNow = checkAllConditionsAndActivate;

                setTimeout(checkAllConditionsAndActivate, 3000);

                // Catches a tab that's been idle 1h+ without a reload, once it regains focus.
                document.addEventListener('visibilitychange', function () {
                    if (!document.hidden && !window.experiment286AlreadyActivated) {
                        checkAllConditionsAndActivate();
                    }
                });
            });

            if (!window.testcreT286_event) {
                window.testcreT286_event = true;
                window.addEventListener('pageshow', function (event) {
                    if (event.persisted) {
                        waitForElement('.pop-cart__close', function () {
                            document.querySelector('.pop-cart__close').click();
                        });
                        waitForHelpers(function () {
                            setTimeout(checkAllConditionsAndActivate, 3000);
                        });
                    }
                });
            }
        }

        waitForElement('body', init, 25, 10000);

    } catch (e) {
        if (debug) console.log(e, "error in Test " + variation_name);
    }
})();
}}}],"traffic_allocation":100}]},{"id":"100350834","name":"Test #100350834","type":"deploy","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["10033214"],"site_area":null,"audiences":[],"goals":[],"integrations":[{"provider":"crazyegg","enabled":false},{"provider":"google_analytics","enabled":true,"type":"ga4","measurementId":"G-9VJKTBGESY"}],"variations":[{"id":"1003185195","name":"Var #1003185195","key":null,"status":"running","changes":[{"id":1003189594,"type":"customCode","data":{"css":"html body.cre-t-288.cre-t-272 .cre-t-272-container {\n    display: none;\n}\n\nhtml body.cre-t-288.cre-t-202 #orderForm .cre-t-288-container {\n    order: 3;\n}\n\nhtml body.cre-t-288.cre-t-202 #orderForm .order-form__financing-buy-box-container {\n    order: 4;\n    margin-top: 0;\n}\n\n\/* HSA\/FSA eligibility line *\/\nhtml body.cre-t-288 .cre-t-288-container {\n    margin-top: 24px;\n    margin-bottom: 24px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\nhtml body.cre-t-288 .cre-t-288-hsa {\n    display: flex;\n    justify-content: center;\n    margin: 16px 0;\n}\n\nhtml body.cre-t-288 .cre-t-288-hsa-text {\n    margin: 0;\n    padding: 0;\n    color: #fff;\n    text-align: center;\n    font-family: inherit;\n    font-size: 14px;\n    font-style: normal;\n    font-weight: 600;\n    line-height: 17px;\n    display: inline-flex;\n    align-items: center;\n    gap: 3px;\n    flex-wrap: wrap;\n    justify-content: center;\n}\n\nhtml body.cre-t-288 .cre-t-288-hsa-label {\n    font-weight: 600;\n}\n\nhtml body.cre-t-288 .cre-t-288-hsa-with {\n    font-weight: 400;\n}\n\nhtml body.cre-t-288 .cre-t-288-hsa-logo-wrapper {\n    display: inline-flex;\n    align-items: center;\n    width: 93px;\n    height: 20px;\n    justify-content: flex-start;\n    margin-left: 1px;\n    position: relative;\n    top: 1px;\n}\n\nhtml body.cre-t-288 .cre-t-288-hsa-logo {\n    width: 100%;\n    height: 100%;\n    -o-object-fit: contain;\n    object-fit: contain;\n}\n\n@media (max-width: 280px) {\n    html body.cre-t-288 .cre-t-288-hsa-text {\n        display: inline;\n    }\n\n    html body.cre-t-288 .cre-t-288-hsa-logo-wrapper {\n        top: 5px;\n    }\n}\n\n\/* ______________________________________________________________________ *\/\n\/* ______________________________________________________________________ *\/\n\/* Learn more link next to HSA\/FSA line *\/\nhtml body.cre-t-288 .cre-t-288-container {\n    flex-wrap: wrap;\n    gap: 1px 1px;\n}\n\nhtml body.cre-t-288 .cre-t-288-hsa-learn-more {\n    cursor: pointer;\n    position: relative;\n    left: -2px;\n}\n\nhtml body.cre-t-288 .cre-t-288-hsa-learn-more-text {\n    color: #a1abd2;\n    font-family: inherit;\n    font-size: 14px;\n    font-style: normal;\n    font-weight: 400;\n    line-height: 17px;\n    text-decoration-line: underline;\n    text-decoration-style: solid;\n    -webkit-text-decoration-skip-ink: none;\n    text-decoration-skip-ink: none;\n    text-decoration-thickness: auto;\n    text-underline-offset: auto;\n    text-underline-position: from-font;\n    cursor: pointer;\n}\n\n\/* Modal *\/\nhtml body .cre-t-288-modal-overlay {\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    background: rgba(114, 111, 111, 0.9);\n    z-index: 2147483647;\n    display: none;\n}\n\nhtml body.cre-t-288-modal-open .cre-t-288-modal-overlay {\n    display: block;\n}\n\nhtml body .cre-t-288-modal-container {\n    position: fixed;\n    top: 50%;\n    left: 50%;\n    transform: translate(-50%, -50%);\n    max-width: 705px;\n    width: calc(100% - 30px);\n    max-height: 90dvh;\n    overflow-y: auto;\n    z-index: 2147483647;\n    display: none;\n    transition: transform 0.3s ease;\n}\n\nhtml body.cre-t-288-modal-open .cre-t-288-modal-container {\n    display: block;\n}\n\nhtml body .cre-t-288-modal-wrapper {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    position: relative;\n    padding: 56px 30px 70px;\n    background: #fff;\n    width: 100%;\n}\n\nhtml body .cre-t-288-modal-close {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    position: absolute;\n    top: 16px;\n    right: 16px;\n    width: 27px;\n    height: 27px;\n    cursor: pointer;\n}\n\nhtml body .cre-t-288-modal-close-img {\n    width: 100%;\n    height: 100%;\n    -o-object-fit: contain;\n    object-fit: contain;\n}\n\nhtml body .cre-t-288-modal-main {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n}\n\nhtml body .cre-t-288-modal-main-wrap {\n    display: flex;\n    flex-direction: column;\n    gap: 0;\n    width: -moz-fit-content;\n    width: fit-content;\n    margin: 0 auto;\n}\n\nhtml body .cre-t-288-modal-header {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 12px;\n    text-align: center;\n}\n\nhtml body h2.cre-t-288-modal-title {\n    padding: 0;\n    text-align: center;\n    text-transform: none;\n    letter-spacing: normal;\n    font-family: inherit;\n    line-height: 1;\n    margin: 0;\n    font-weight: 700;\n    max-width: 550px;\n    font-size: 38px;\n    color: #030c2d;\n}\n\nhtml body p.cre-t-288-modal-subtitle {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    justify-content: center;\n    gap: 3px;\n    margin: 0;\n    padding: 0;\n    color: #030c2d;\n    text-align: center;\n    letter-spacing: -0.51px;\n    font-family: inherit;\n    font-size: 18px;\n    line-height: 23px;\n    font-weight: 400;\n}\n\nhtml body .cre-t-288-modal-truemed-logo {\n    width: 113px;\n    min-width: 113px;\n    height: 25px;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n}\n\nhtml body .cre-t-288-modal-truemed {\n    width: 100%;\n    height: 100%;\n    -o-object-fit: contain;\n    object-fit: contain;\n}\n\nhtml body .cre-t-288-modal-image {\n    width: 100%;\n    max-width: 509px;\n    height: 187px;\n    border-radius: 5px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    overflow: hidden;\n    margin: 23px auto 29px;\n}\n\nhtml body .cre-t-288-modal-image img {\n    width: 100%;\n    height: 100%;\n    -o-object-fit: cover;\n    object-fit: cover;\n}\n\nhtml body .cre-t-288-modal-steps {\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n    color: #030c2d;\n    letter-spacing: -0.51px;\n    font-family: inherit;\n    font-size: 17px;\n    font-weight: 500;\n    line-height: normal;\n}\n\nhtml body .cre-t-288-modal-step {\n    display: flex;\n    gap: 6px;\n    font-size: 18px;\n    line-height: 23px;\n    font-weight: 400;\n}\n\nhtml body .cre-t-288-modal-step-number {\n    font-size: inherit;\n    line-height: inherit;\n    font-weight: 700;\n    text-align: right;\n    min-width: 13px;\n}\n\nhtml body .cre-t-288-modal-step-strong {\n    font-weight: 700;\n}\n\nhtml body p.cre-t-288-modal-note {\n    margin: 0;\n    padding: 0;\n    color: rgba(3, 12, 45, 0.6);\n    font-size: 15px;\n    font-style: italic;\n    font-weight: 500;\n    line-height: normal;\n    letter-spacing: -0.45px;\n}\n\nhtml body .cre-t-288-modal-step-wrap {\n    width: 100%;\n    max-width: 509px;\n    margin: 0 auto;\n    display: flex;\n    gap: 15px;\n    flex-direction: column;\n    align-items: flex-start;\n    justify-content: flex-start;\n}\n\nhtml body .cre-t-288-modal-step-text {\n    font-size: inherit;\n    line-height: inherit;\n    font-weight: inherit;\n}\n\nhtml body .cre-t-288-modal-subtitle-text {\n    color: inherit;\n    text-align: inherit;\n    letter-spacing: inherit;\n    font-family: inherit;\n    font-size: inherit;\n    line-height: inherit;\n    font-weight: inherit;\n}\n\n\/* ____________________________________________________________________________ *\/\n\n@media (min-width: 1025px) and (max-width: 1300px) {\n    html body h2.cre-t-288-modal-title {\n        font-size: 32px;\n    }\n}\n\n\/* ____________________________________________________________________________ *\/\n\n@media (max-width: 767px) {\n    html body .cre-t-288-modal-wrapper {\n        padding: 48px 30px 40px;\n    }\n\n    html body p.cre-t-288-modal-note {\n        font-size: 13px;\n    }\n\n    html body h2.cre-t-288-modal-title {\n        max-width: 500px;\n        font-size: 28px;\n    }\n\n    html body p.cre-t-288-modal-subtitle {\n        font-size: 15px;\n        line-height: 20px;\n    }\n\n    html body .cre-t-288-modal-truemed-logo {\n        height: 20px;\n        width: 91px;\n        min-width: 91px;\n    }\n\n    html body .cre-t-288-modal-step {\n        font-size: 15px;\n        line-height: 20px;\n    }\n\n    html body .cre-t-288-modal-step-strong {\n        font-size: 17px;\n    }\n\n    html body .cre-t-288-modal-step-number {\n        font-size: 17px;\n    }\n}\n\n\/* ____________________________________________________________________________ *\/\n\n@media (max-width: 530px) {\n    html body p.cre-t-288-modal-subtitle {\n        display: inline;\n    }\n\n    html body .cre-t-288-modal-truemed-logo {\n        display: inline-block;\n        position: relative;\n        top: 4px;\n    }\n}\n\n\/* ____________________________________________________________________________ *\/\n\/* ____________________________________________________________________________ *\/\n\/* ____________________________________________________________________________ *\/\n@media (min-width: 768px) and (max-height: 660px) and (min-height: 450px) {\n    html body .cre-t-288-modal-container {\n        overflow-y: unset;\n        transform: translate(-50%, -50%) scale(0.9);\n        max-height: none;\n    }\n}\n\n@media (min-width: 768px) and (max-height: 580px) and (min-height: 450px) {\n    html body .cre-t-288-modal-container {\n        transform: translate(-50%, -50%) scale(0.8);\n    }\n}\n\n@media (min-width: 768px) and (max-height: 520px) and (min-height: 450px) {\n    html body .cre-t-288-modal-container {\n        transform: translate(-50%, -50%) scale(0.7);\n    }\n}\n\n\/* ____________________________________________________________________________ *\/\n\/* ____________________________________________________________________________ *\/\n@media (max-width: 767px) and (min-width: 320px) and (max-height: 740px) and (min-height: 530px) {\n    html body .cre-t-288-modal-container {\n        overflow-y: unset;\n        transform: translate(-50%, -50%) scale(0.9);\n        max-height: none;\n        width: 100%;\n    }\n}\n\n@media (max-width: 767px) and (min-width: 320px) and (max-height: 640px) and (min-height: 530px) {\n    html body .cre-t-288-modal-container {\n        transform: translate(-50%, -50%) scale(0.8);\n        width: calc(100% + 30px);\n    }\n}\n\n\/* ____________________________________________________________________________ *\/\n\/* ____________________________________________________________________________ *\/","js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-288";

    /* control anchor — the "Or buy now, pay later..." paragraph under the payment icons */
    var payLaterSelector = "#orderForm";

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

    function append(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;

      if (typeof html === "string") {
        element.insertAdjacentHTML("beforeend", html);
      } else if (html && html.nodeType === 1) {
        element.appendChild(html);
      }
    }

    function insertBeforeEnd(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;

      if (typeof html === "string") {
        element.insertAdjacentHTML("beforeend", html);
      } else if (html && html.nodeType === 1) {
        element.insertAdjacentElement("beforeend", html);
      }
    }

    /* Variation functions */

    var hsaEligibilityMarkup = `
      <div class="cre-t-288-container">
        <div class="cre-t-288-hsa-text">
          <span class="cre-t-288-hsa-label">HSA/FSA eligible </span>
          <span class="cre-t-288-hsa-with">with</span>
          <span class="cre-t-288-hsa-logo-wrapper">
            <img class="cre-t-288-hsa-logo" src="https://v2.crocdn.com/Winkbed/WIN272/Truemed%20Logo%202.svg" alt="Truemed" />
          </span>
          <span class="cre-t-288-hsa-learn-more" role="button" tabindex="0">
            <span class="cre-t-288-hsa-learn-more-text">Learn more</span>
          </span>
        </div>
      </div>
    `;

    /* placeholder image URLs — swap for the real assets */
    var closeIconUrl = "https://v2.crocdn.com/Winkbed/win288/Close.svg";
    var truemedIconUrl = "https://v2.crocdn.com/Winkbed/win288/TruemedLogo.svg";
    var modalImageUrl = "https://v2.crocdn.com/Winkbed/win288/ModalImage1.png";
    // var modalImageUrl = "https://v2.crocdn.com/Winkbed/win288/ModalImage2.png";
    // var modalImageUrl = "https://v2.crocdn.com/Winkbed/win288/ModalImage3.png";

    var hsaModalMarkup = `
      <div class="cre-t-288-modal-overlay"></div>
      <div class="cre-t-288-modal-container" role="dialog" aria-label="Save up to 30% with HSA/FSA">
        <div class="cre-t-288-modal-wrapper">
          <div class="cre-t-288-modal-close" role="button" tabindex="0" aria-label="Close">
            <img class="cre-t-288-modal-close-img" src="${closeIconUrl}" alt="Close" />
          </div>
          <div class="cre-t-288-modal-main">
            <div class="cre-t-288-modal-main-wrap">
              <div class="cre-t-288-modal-header">
                <h2 class="cre-t-288-modal-title">Save up to 30% with HSA/FSA</h2>
                <p class="cre-t-288-modal-subtitle">
                  <span class="cre-t-288-modal-subtitle-text">Pay for your WinkBed with pre-tax dollars through</span>
                  <span class="cre-t-288-modal-truemed-logo"><img class="cre-t-288-modal-truemed" src="${truemedIconUrl}" alt="Truemed" /></span>
                </p>
              </div>
              <div class="cre-t-288-modal-image">
                <img src="${modalImageUrl}" alt="Woman sleeping comfortably on a WinkBed" />
              </div>
              <div class="cre-t-288-modal-step-wrap">
                <div class="cre-t-288-modal-steps">
                  <div class="cre-t-288-modal-step">
                    <div class="cre-t-288-modal-step-number">1.</div>
                    <div class="cre-t-288-modal-step-text"><span class="cre-t-288-modal-step-strong">Select “Truemed - Pay with HSA/FSA” at checkout.</span></div>
                  </div>
                  <div class="cre-t-288-modal-step">
                    <div class="cre-t-288-modal-step-number">2.</div>
                    <div class="cre-t-288-modal-step-text"><span class="cre-t-288-modal-step-strong">Complete a quick eligibility check.</span><br>Find out instantly if you qualify.</div>
                  </div>
                  <div class="cre-t-288-modal-step">
                    <div class="cre-t-288-modal-step-number">3.</div>
                    <div class="cre-t-288-modal-step-text"><span class="cre-t-288-modal-step-strong">If approved, pay with your HSA/FSA funds.</span></div>
                  </div>
                </div>
                <p class="cre-t-288-modal-note">Financing options and extended warranties are not HSA/FSA eligible.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    function addHsaEligibilityLine() {
      if (document.querySelector(".cre-t-288-container")) return;
      insertBeforeEnd(payLaterSelector, hsaEligibilityMarkup);
    }

    function modalInsertion() {
      if (document.querySelector(".cre-t-288-modal-overlay")) return;
      append("body", hsaModalMarkup);
    }

    function closeModal() {
      document.body.classList.remove("cre-t-288-modal-open");
    }

    function eventHandler() {
      /* open modal from the learn more link */
      live(".cre-t-288-hsa-learn-more", "click", function () {
        document.body.classList.add("cre-t-288-modal-open");
      });

      /* close via close icon */
      live(".cre-t-288-modal-close", "click", closeModal);

      /* close via overlay click */
      live(".cre-t-288-modal-overlay", "click", closeModal);
    }

    /* Variation Init */
    function init() {
      if (document.body.classList.contains(variation_name)) return;
      document.body.classList.add(variation_name);

      addHsaEligibilityLine();
      modalInsertion();

      if (!window.cre288EventsBound) {
        window.cre288EventsBound = true;
        eventHandler();
      }
    }

    /* Initialise variation */
    waitForElement(payLaterSelector, init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}},{"id":1003189595,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}}],"traffic_allocation":100}]},{"id":"100350916","name":"Test #100350916","type":"a\/b","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["10033214"],"site_area":null,"audiences":["10034198"],"goals":["100321041","100334790","100334789","100334791","100334792","100334793","100334804","100334805","100327778","100324238"],"integrations":[{"provider":"crazyegg","enabled":false},{"provider":"google_analytics","enabled":true,"type":"ga4","measurementId":"G-9VJKTBGESY"}],"variations":[{"id":"1003185379","name":"Var #1003185379","key":null,"status":"running","changes":[{"id":1003190237,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003190236,"type":"customCode","data":{"css":"\/* hidden by default, shown only on desktop widths (control hides the bar at 1000px and below) *\/\nhtml body .order__benefits .cre-t-269-container {\n  display: none;\n}\n\n@media screen and (min-width: 1001px) {\n  \/* swap: our bar replaces the 4 icon bar, only when it was injected *\/\n  html body .order__benefits:has(.cre-t-269-container) .order__benefits-items {\n    display: none;\n  }\n\n  html body .order__benefits .cre-t-269-container {\n    display: block;\n    box-sizing: border-box;\n    background-color: #edf4fc;\n    border-radius: 24px;\n  }\n\n  html body .order__benefits .cre-t-269-wrapper {\n    padding: 28px 24px;\n  }\n\n  html body .order__benefits .cre-t-269-main {\n    display: grid;\n    grid-template-columns: repeat(2, auto);\n    justify-content: space-evenly;\n    gap: 14px 16px;\n  }\n\n  html body .order__benefits .cre-t-269-item {\n    display: flex;\n    justify-content: flex-start;\n  }\n\n  html body .order__benefits .cre-t-269-link-container {\n    display: flex;\n    margin: 0;\n  }\n\n  html body .order__benefits .cre-t-269-link {\n    display: inline-flex;\n    align-items: center;\n    gap: 8px;\n    color: #030c2d;\n    font-size: 15px;\n    font-weight: 600;\n    line-height: 20px;\n    text-decoration: none;\n    white-space: nowrap;\n    cursor: pointer;\n  }\n\n  html body .order__benefits .cre-t-269-icon-container {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex: 0 0 auto;\n    width: 30px;\n    height: 24px;\n  }\n\n  html body .order__benefits .cre-t-269-icon {\n    display: block;\n    flex: 0 0 auto;\n    width: auto;\n    height: 24px;\n    max-width: none;\n  }\n\n  \/* icon files have different padding, sizes are set so every glyph looks the same height *\/\n html body .order__benefits .cre-t-269-link[data-cre-target=\"trial\"]{\n    gap: 4px;\n }\n\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"trial\"] .cre-t-269-icon-container{\n    width: 21px;\n    height: 20px;\n  }\n\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"trial\"] .cre-t-269-icon{\n    width: 21px;\n    height: 20px;\n    object-fit: cover;\n  }\n\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"shipping\"],\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"showrooms\"]{\n        gap: 6px;\n    }\n\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"shipping\"] .cre-t-269-icon-container{\n    width: 36px;\n    height: 22px;\n  }\n\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"shipping\"] .cre-t-269-icon{\n    width: 36px;\n    height: 22px;\n    object-fit: cover;\n  }\n\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"showrooms\"] .cre-t-269-icon-container{\n    width: 15.999px;\n    height: 18.667px;\n  }\n\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"showrooms\"] .cre-t-269-icon{\n    width: 15.999px;\n    height: 18.667px;\n    object-fit: cover;\n  }\n\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"warranty\"]{\n        gap: 3px;\n    }\nhtml body .order__benefits .cre-t-269-item.cre-t-269-item-4{\n    margin-left: -3px\n}\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"warranty\"] .cre-t-269-icon-container{\n    width: 25px;\nheight: 22px;\n  }\n\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"warranty\"] .cre-t-269-icon{\n    width: 25px;\nheight: 22px;\n    object-fit: cover;\n  }\n\n\n  html body .order__benefits .cre-t-269-item.cre-t-269-item-5{\n    justify-content: end;\n    margin-right: 4px;\n  }\n\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"usa\"]{\n        gap: 7px;\n    }\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"usa\"] .cre-t-269-icon-container{\n    width: 19px;\nheight: 16px;\n  }\n\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"usa\"] .cre-t-269-icon{\n    width: 19px;\nheight: 16px;\n    object-fit: cover;\n  }\n\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"rating\"]{\n        gap: 7px;\n    }\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"rating\"] .cre-t-269-icon-container{\n    width: 17px;\nheight: 19px;\n  }\n\n  html body .order__benefits .cre-t-269-link[data-cre-target=\"rating\"] .cre-t-269-icon{\n    width: 17px;\nheight: 19px;\n    object-fit: cover;\n  }\n\n  html body .order__benefits .cre-t-269-text {\n    color: #030C2D;\n    font-family: inherit;\n    font-size: 15px;\n    font-style: normal;\n    font-weight: 500;\n    line-height: 22px;\n    letter-spacing: -0.45px;\n    text-decoration-line: underline;\n    text-decoration-style: solid;\n    text-decoration-skip-ink: auto;\n    text-decoration-thickness: auto;\n    text-underline-offset: auto;\n    text-underline-position: from-font;\n  }\n}\n\n@media screen and (min-width: 1001px) and (max-width: 1279px) {\n  html body .order__benefits .cre-t-269-wrapper {\n    padding: 28px 16px;\n  }\n\n  html body .order__benefits .cre-t-269-main {\n    gap: 14px 8px;\n  }\n\n  html body .order__benefits .cre-t-269-link {\n    font-size: 14px;\n    gap: 6px;\n  }\n}\n\n@media screen and (min-width: 1001px) and (max-width: 1100px) {\n  \/* touch-size tap targets on tablet landscape *\/\n  html body .order__benefits .cre-t-269-wrapper {\n    padding: 18px 16px;\n  }\n\n  html body .order__benefits .cre-t-269-main {\n    gap: 0 8px;\n  }\n\n  html body .order__benefits .cre-t-269-link {\n    min-height: 40px;\n  }\n}\n\n@media screen and (min-width: 1440px) {\n  html body .order__benefits .cre-t-269-wrapper {\n    padding: 34px 32px;\n  }\n\n  html body .order__benefits .cre-t-269-main {\n    grid-template-columns: repeat(3, auto);\n    gap: 13px 16px;\n  }\n}\n\n@media screen and (min-width: 1200px) and (max-width: 1439px) {\n  \/* 3 per row from 1200px, the content fits (about 536px) *\/\n  html body .order__benefits .cre-t-269-main {\n    grid-template-columns: repeat(3, auto);\n    gap: 13px 16px;\n  }\n}","js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-269-d";
    var scrollOffset = 160;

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

    function addClass(selector, className) {
      var elements = document.querySelectorAll(selector);
      elements.forEach(function (element) {
        element.classList.add(className);
      });
    }

    /* Variation functions */

    /* build the 6 benefit links from one list of data */
    function getBenefitHtml(benefit, index) {
      return `<div role="listitem" class="cre-t-269-item cre-t-269-item-${index + 1}">
        <div class="cre-t-269-link-container">
          <a href="${benefit.href}" class="cre-t-269-link" data-cre-target="${benefit.target}">
            <span class="cre-t-269-icon-container"><img class="cre-t-269-icon" src="${benefit.icon}" alt="${benefit.alt}" height="24" /></span>
            <span class="cre-t-269-text">${benefit.text}</span>
          </a>
        </div>
      </div>`;
    }

    function addBenefits() {
      if (document.querySelector(".cre-t-269-container")) return;

      var benefits = [
        {
          target: "trial",
          href: "#shopify-section-shop-the-winkbed-warranty",
          text: "365-Night Home Trial",
          alt: "365 night home trial icon",
          icon: "https://v2.crocdn.com/Winkbed/Win262/moon-new.svg",
        },
        {
          target: "shipping",
          href: "#shopify-section-faq-content",
          text: "Free Shipping &amp; Returns",
          alt: "Free shipping and returns icon",
          icon: "https://v2.crocdn.com/Winkbed/Win262/truck-right-new.svg",
        },
        { target: "showrooms", href: "#shopify-section-shop-frames", text: "150+ Showrooms", alt: "150+ showrooms icon", icon: "https://v2.crocdn.com/Winkbed/Win262/location.svg" },
        { target: "warranty", href: "#shopify-section-shop-promise", text: "Lifetime Warranty", alt: "Lifetime warranty icon", icon: "https://v2.crocdn.com/Winkbed/Win262/shield-new.svg" },
        { target: "usa", href: "#shopify-section-shop-hi-touch", text: "Handmade in the U.S.A.", alt: "Handmade in the U.S.A. icon", icon: "https://v2.crocdn.com/Winkbed/test269/homeFinal.svg" },
        { target: "rating", href: "#shopify-section-testimonials", text: "Rated 4.8 stars", alt: "Rated 4.8 stars icon", icon: "https://v2.crocdn.com/Winkbed/Win262/start.svg" },
      ];

      var benefitsHtml = "";
      benefits.forEach(function (benefit, index) {
        benefitsHtml += getBenefitHtml(benefit, index);
      });

      var html = `<div class="cre-t-269-container">
        <div class="cre-t-269-wrapper">
          <div role="list" class="cre-t-269-main">${benefitsHtml}</div>
        </div>
      </div>`;

      var benefitsSection = document.querySelector(".order__benefits");
      if (!benefitsSection) return;
      benefitsSection.insertAdjacentHTML("afterbegin", html);
    }

    /* scroll destinations, same as the live mobile test (WIN282) */
    function firstVisible(selectors) {
      for (var i = 0; i < selectors.length; i++) {
        var element = document.querySelector(selectors[i]);
        if (element && element.getBoundingClientRect().height > 0) return element;
      }
      return null;
    }

    /* smooth scroll, then re-measure: content above the target (box section, WIN248 section) changes height while scrolling */
    var scrollTimers = [];
    function scrollToPosition(getTop) {
      scrollTimers.forEach(clearTimeout);
      scrollTimers = [];

      var userScrolled = false;
      var stop = function () {
        userScrolled = true;
      };
      ["wheel", "touchstart", "keydown"].forEach(function (evt) {
        window.addEventListener(evt, stop, { once: true, passive: true });
      });

      window.scrollTo({ top: getTop(), behavior: "smooth" });

      [600, 1200, 2000].forEach(function (delay) {
        scrollTimers.push(
          setTimeout(function () {
            if (userScrolled) return;
            if (Math.abs(window.pageYOffset - getTop()) > 5) {
              window.scrollTo({ top: getTop(), behavior: "smooth" });
            }
          }, delay),
        );
      });
    }

    function scrollToElement(element) {
      if (!element) return;
      scrollToPosition(function () {
        return Math.max(0, Math.round(element.getBoundingClientRect().top + window.pageYOffset - scrollOffset));
      });
    }

    function findFaqQuestion(text) {
      var titles = document.querySelectorAll("#faq-content .concertina__title");
      for (var i = 0; i < titles.length; i++) {
        if (titles[i].textContent.trim().toLowerCase().indexOf(text) === 0) return titles[i];
      }
      return null;
    }

    function openFaqCategory(panel) {
      if (panel.classList.contains("current")) return;

      var categories = document.querySelectorAll("#faq-content .faq__cat");
      for (var i = 0; i < categories.length; i++) {
        if (categories[i].textContent === panel.getAttribute("data-cat")) {
          categories[i].click();
          break;
        }
      }
    }

    function scrollToFaqQuestion(text) {
      var title = findFaqQuestion(text);
      if (!title) {
        scrollToElement(document.querySelector("#shopify-section-faq-content"));
        return;
      }

      var panel = title.closest(".faq__panel");
      if (panel) openFaqCategory(panel);

      var item = title.closest(".concertina");
      if (item) item.classList.add("concertina--open");

      setTimeout(function () {
        scrollToElement(title);
      }, 350);
    }

    function scrollToSectionBottom(selector) {
      var section = document.querySelector(selector);
      if (!section) return;

      scrollToPosition(function () {
        return Math.max(0, Math.round(section.getBoundingClientRect().bottom + window.pageYOffset - 100));
      });
    }

    function scrollToBenefit(target) {
      if (target === "shipping") {
        scrollToFaqQuestion("can i return or exchange");
      } else if (target === "showrooms") {
        scrollToSectionBottom("#shopify-section-shop-frames");
      } else if (target === "rating") {
        scrollToElement(firstVisible(["#shopify-section-testimonials", "#shopify-section-winkbed-featured-review", "#yotpo-reviews"]));
      } else if (target === "usa") {
        scrollToElement(document.querySelector("#shopify-section-shop-hi-touch"));
      } else if (target === "trial") {
        scrollToElement(document.querySelector("#shopify-section-shop-the-winkbed-warranty"));
      } else if (target === "warranty") {
        scrollToElement(document.querySelector("#shopify-section-shop-promise"));
      }
    }

    /* Convert goals: one per benefit + one for any benefit */
    function triggerBenefitGoals(target) {
      var goalIds = {
        rating: "100334805",
        usa: "100334804",
        trial: "100334790",
        shipping: "100334791",
        warranty: "100334793",
        showrooms: "100334792",
      };
      var anyBenefitGoalId = "100334789";

      window._conv_q = window._conv_q || [];
      window._conv_q.push(["triggerConversion", anyBenefitGoalId]);

      if (goalIds[target]) {
        window._conv_q.push(["triggerConversion", goalIds[target]]);
      }

      console.log("[cre-269] benefit clicked:", target, "| any-benefit goal:", anyBenefitGoalId, "| goal:", goalIds[target] || "NOT FOUND", "| _conv_q:", window._conv_q);
    }

    function bindEvents() {
      if (window.cre_269_d_events_bound) return;
      window.cre_269_d_events_bound = true;

      /* capture phase, so the site's own "#" link handler can't change the URL hash */
      document.addEventListener(
        "click",
        function (e) {
          var link = e.target.closest(".cre-t-269-link");
          if (!link) return;

          e.preventDefault();
          e.stopPropagation();
          var target = link.getAttribute("data-cre-target");
          triggerBenefitGoals(target);
          setTimeout(function () {
            scrollToBenefit(target);
          }, 250);
        },
        true,
      );
    }

    /* Variation Init */
    function init() {
      if (document.body.classList.contains(variation_name)) return;
      addClass("body", variation_name);
      addBenefits();
      bindEvents();
    }

    /* Initialise variation */
    waitForElement(".order__benefits", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test" + variation_name);
  }
})();
}}}],"traffic_allocation":50},{"id":"1003185380","name":"Var #1003185380","key":null,"status":"running","changes":[{"id":1003189991,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003189990,"type":"customCode","data":{"css":"\/* hidden by default, shown only on desktop widths (control hides the bar at 1000px and below) *\/\r\nhtml body .order__benefits .cre-t-291-container {\r\n  display: none;\r\n}\r\n\r\n@media screen and (min-width: 1001px) {\r\n  \/* swap: our bar replaces the 4 icon bar, only when it was injected *\/\r\n  html body .order__benefits:has(.cre-t-291-container) .order__benefits-items {\r\n    display: none;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-container {\r\n    display: block;\r\n    box-sizing: border-box;\r\n    background-color: #edf4fc;\r\n    border-radius: 24px;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-wrapper {\r\n    padding: 28px 24px;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-main {\r\n    display: grid;\r\n    grid-template-columns: repeat(2, auto);\r\n    justify-content: space-evenly;\r\n    gap: 14px 16px;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-item {\r\n    display: flex;\r\n    justify-content: flex-start;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-link-container {\r\n    display: flex;\r\n    margin: 0;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-link {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 8px;\r\n    color: #030c2d;\r\n    font-size: 15px;\r\n    font-weight: 600;\r\n    line-height: 20px;\r\n    text-decoration: none;\r\n    white-space: nowrap;\r\n    cursor: default;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-icon-container {\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    flex: 0 0 auto;\r\n    width: 30px;\r\n    height: 24px;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-icon {\r\n    display: block;\r\n    flex: 0 0 auto;\r\n    width: auto;\r\n    height: 24px;\r\n    max-width: none;\r\n  }\r\n\r\n  \/* icon files have different padding, sizes are set so every glyph looks the same height *\/\r\n html body .order__benefits .cre-t-291-link[data-cre-target=\"trial\"]{\r\n    gap: 4px;\r\n }\r\n\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"trial\"] .cre-t-291-icon-container{\r\n    width: 21px;\r\n    height: 20px;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"trial\"] .cre-t-291-icon{\r\n    width: 21px;\r\n    height: 20px;\r\n    object-fit: cover;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"shipping\"],\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"showrooms\"]{\r\n        gap: 6px;\r\n    }\r\n\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"shipping\"] .cre-t-291-icon-container{\r\n    width: 36px;\r\n    height: 22px;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"shipping\"] .cre-t-291-icon{\r\n    width: 36px;\r\n    height: 22px;\r\n    object-fit: cover;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"showrooms\"] .cre-t-291-icon-container{\r\n    width: 15.999px;\r\n    height: 18.667px;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"showrooms\"] .cre-t-291-icon{\r\n    width: 15.999px;\r\n    height: 18.667px;\r\n    object-fit: cover;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"warranty\"]{\r\n        gap: 3px;\r\n    }\r\nhtml body .order__benefits .cre-t-291-item.cre-t-291-item-4{\r\n    margin-left: -3px\r\n}\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"warranty\"] .cre-t-291-icon-container{\r\n    width: 25px;\r\nheight: 22px;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"warranty\"] .cre-t-291-icon{\r\n    width: 25px;\r\nheight: 22px;\r\n    object-fit: cover;\r\n  }\r\n\r\n\r\n  html body .order__benefits .cre-t-291-item.cre-t-291-item-5{\r\n    justify-content: end;\r\n    margin-right: 4px;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"usa\"]{\r\n        gap: 7px;\r\n    }\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"usa\"] .cre-t-291-icon-container{\r\n    width: 19px;\r\nheight: 16px;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"usa\"] .cre-t-291-icon{\r\n    width: 19px;\r\nheight: 16px;\r\n    object-fit: cover;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"rating\"]{\r\n        gap: 7px;\r\n    }\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"rating\"] .cre-t-291-icon-container{\r\n    width: 17px;\r\nheight: 19px;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-link[data-cre-target=\"rating\"] .cre-t-291-icon{\r\n    width: 17px;\r\nheight: 19px;\r\n    object-fit: cover;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-text {\r\n    color: #030C2D;\r\n    font-family: inherit;\r\n    font-size: 15px;\r\n    font-style: normal;\r\n    font-weight: 500;\r\n    line-height: 22px;\r\n    letter-spacing: -0.45px;\r\n    text-decoration: none;\r\n  }\r\n}\r\n\r\n@media screen and (min-width: 1001px) and (max-width: 1279px) {\r\n  html body .order__benefits .cre-t-291-wrapper {\r\n    padding: 28px 16px;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-main {\r\n    gap: 14px 8px;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-link {\r\n    font-size: 14px;\r\n    gap: 6px;\r\n  }\r\n}\r\n\r\n@media screen and (min-width: 1001px) and (max-width: 1100px) {\r\n  \/* touch-size tap targets on tablet landscape *\/\r\n  html body .order__benefits .cre-t-291-wrapper {\r\n    padding: 18px 16px;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-main {\r\n    gap: 0 8px;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-link {\r\n    min-height: 40px;\r\n  }\r\n}\r\n\r\n@media screen and (min-width: 1440px) {\r\n  html body .order__benefits .cre-t-291-wrapper {\r\n    padding: 34px 32px;\r\n  }\r\n\r\n  html body .order__benefits .cre-t-291-main {\r\n    grid-template-columns: repeat(3, auto);\r\n    gap: 13px 16px;\r\n  }\r\n}\r\n\r\n@media screen and (min-width: 1200px) and (max-width: 1439px) {\r\n  \/* 3 per row from 1200px, the content fits (about 536px) *\/\r\n  html body .order__benefits .cre-t-291-main {\r\n    grid-template-columns: repeat(3, auto);\r\n    gap: 13px 16px;\r\n  }\r\n}","js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-291-d";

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

    function addClass(selector, className) {
      var elements = document.querySelectorAll(selector);
      elements.forEach(function (element) {
        element.classList.add(className);
      });
    }

    /* Variation functions */

    /* build the 6 benefit links from one list of data */
    function getBenefitHtml(benefit, index) {
      return `<div role="listitem" class="cre-t-291-item cre-t-291-item-${index + 1}">
        <div class="cre-t-291-link-container">
          <div class="cre-t-291-link" data-cre-target="${benefit.target}">
            <span class="cre-t-291-icon-container"><img class="cre-t-291-icon" src="${benefit.icon}" alt="${benefit.alt}" height="24" /></span>
            <span class="cre-t-291-text">${benefit.text}</span>
          </div>
        </div>
      </div>`;
    }

    function addBenefits() {
      if (document.querySelector(".cre-t-291-container")) return;

      var benefits = [
        {
          target: "trial",
          text: "365-Night Home Trial",
          alt: "365 night home trial icon",
          icon: "https://v2.crocdn.com/Winkbed/Win262/moon-new.svg",
        },
        {
          target: "shipping",
          text: "Free Shipping &amp; Returns",
          alt: "Free shipping and returns icon",
          icon: "https://v2.crocdn.com/Winkbed/Win262/truck-right-new.svg",
        },
        { target: "showrooms", text: "150+ Showrooms", alt: "150+ showrooms icon", icon: "https://v2.crocdn.com/Winkbed/Win262/location.svg" },
        { target: "warranty", text: "Lifetime Warranty", alt: "Lifetime warranty icon", icon: "https://v2.crocdn.com/Winkbed/Win262/shield-new.svg" },
        { target: "usa", text: "Handmade in the U.S.A.", alt: "Handmade in the U.S.A. icon", icon: "https://v2.crocdn.com/Winkbed/test269/homeFinal.svg" },
        { target: "rating", text: "Rated 4.8 stars", alt: "Rated 4.8 stars icon", icon: "https://v2.crocdn.com/Winkbed/Win262/start.svg" },
      ];

      var benefitsHtml = "";
      benefits.forEach(function (benefit, index) {
        benefitsHtml += getBenefitHtml(benefit, index);
      });

      var html = `<div class="cre-t-291-container">
        <div class="cre-t-291-wrapper">
          <div role="list" class="cre-t-291-main">${benefitsHtml}</div>
        </div>
      </div>`;

      var benefitsSection = document.querySelector(".order__benefits");
      if (!benefitsSection) return;
      benefitsSection.insertAdjacentHTML("afterbegin", html);
    }

    /* Convert goals: one per benefit + one for any benefit (click tracking only, the benefits are not links) */
    function triggerBenefitGoals(target) {
      var goalIds = {
        rating: "100334805",
        usa: "100334804",
        trial: "100334790",
        shipping: "100334791",
        warranty: "100334793",
        showrooms: "100334792",
      };
      var anyBenefitGoalId = "100334789";

      window._conv_q = window._conv_q || [];
      window._conv_q.push(["triggerConversion", anyBenefitGoalId]);

      if (goalIds[target]) {
        window._conv_q.push(["triggerConversion", goalIds[target]]);
      }

      console.log("[cre-291] benefit clicked:", target, "| any-benefit goal:", anyBenefitGoalId, "| goal:", goalIds[target] || "NOT FOUND", "| _conv_q:", window._conv_q);
    }

    function bindEvents() {
      if (window.cre_291_d_events_bound) return;
      window.cre_291_d_events_bound = true;

      document.addEventListener("click", function (e) {
        var item = e.target.closest(".cre-t-291-link");
        if (!item) return;
        triggerBenefitGoals(item.getAttribute("data-cre-target"));
      });
    }

    /* Variation Init */
    function init() {
      if (document.body.classList.contains(variation_name)) return;
      addClass("body", variation_name);
      addBenefits();
      bindEvents();
    }

    /* Initialise variation */
    waitForElement(".order__benefits", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test" + variation_name);
  }
})();
}}}],"traffic_allocation":50}]},{"id":"100351227","name":"Test #100351227","type":"a\/b","status":"active","global_js":function(convertContext){ 
// WIN290 goals (go in Convert Global JavaScript, work in control and variation).
// The variation does not own these actions: every card/button in the variation clicks the
// site's own live element (select, checkbox, button, link), so the goals listen on those
// live elements. One listener set, same result in control and variation.
//
//   WIN290 - Select a Firmness                          100335140
//   WIN290 - Select a Size                              100335141
//   WIN290 - Select Frost Cooling Fabric                100335142
//   WIN290 - Open Mattress Setup & Removal Modal        100335143
//   WIN290 - Select a Mattress Setup & Removal option   100335144
//   WIN290 - Select Ice Mattress Protector              100335145
//   WIN290 - Select Adjustable WinkBase 3.0             100335146
//   WIN290 - Select Platform Frame                      100335147
//   WIN290 - Open Ice Mattress Protector Modal          100335148
//   WIN290 - Open Adjustable WinkBase 3.0 Modal         100335149
//   WIN290 - Open Platform Frame Modal                  100335150
//   WIN290 - Open Frost Cooling Fabric Modal            100335151
//   WIN290 - Click Financing Link/Tooltip               100335152
//   WIN290 - Click HSA/FSA Link/Tooltip                 100335153
//   WIN290 - Click Dimensions & weights link            100335154
//   WIN290 - Click Firmness guide link                  100335155
//   WIN290 - Click any video avatar thumbnail           100335156
(function () {
  try {
    /* main variables */
    var debug = 1; /* set to 0 before going live */
    var variation_name = "cre-t-290";

    var goalIds = {
      firmness: "100335140",
      size: "100335141",
      frostFabric: "100335142",
      setupModalOpen: "100335143",
      setupOption: "100335144",
      selectIceProtector: "100335145",
      selectWinkBase: "100335146",
      selectPlatformFrame: "100335147",
      openIceProtectorModal: "100335148",
      openWinkBaseModal: "100335149",
      openPlatformFrameModal: "100335150",
      openFrostModal: "100335151",
      financingLink: "100335152",
      hsaLink: "100335153",
      dimensionsLink: "100335154",
      firmnessGuideLink: "100335155",
      videoThumbnail: "100335156",
    };

    /* the site's own live elements (the variation clicks these too) */
    var firmnessSelectSelector = "#firmness-select";
    var sizeSelectSelector = "#size-select";
    var frostSwitchSelector = "#coolingCoverSelect";
    var frostModalTriggerSelector = ".order-form__cooling-cover-modal-trigger";
    var setupButtonSelector = ".order-form__loadup-button";
    var setupOptionSelector = ".pop-loadup__service-button";
    var accessoryItemSelector = ".accessory-tray_item";
    var accessoryCheckboxSelector = ".add-to-accessory-cart";
    var accessoryDescriptionSelector = ".accessory-tray_item .entry";
    var accessoryTitleSelector = ".accessory-tray_item .information";
    var financingLinkSelector = ".order-form__financing-boy-box-link";
    var hsaLinkSelector = ".cre-t-288-hsa-learn-more";
    var dimensionsLinkSelector = "#dimensionsHelpLink";
    var firmnessGuideLinkSelector = 'a.order-form__option-note[href="#firmness"]';
    var videoThumbnailSelector = ".buy-box-ucg-videos__button";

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

    /* capture-phase listener: real clicks on the accessory checkboxes never fire "change" or reach bubbling listeners on this site */
    function liveCapture(selector, event, callback) {
      document.addEventListener(
        event,
        function (e) {
          var el = e.target.closest(selector);
          if (el) callback.call(el, e);
        },
        true
      );
    }

    /* goal */

    function fireGoal(goalId, reason) {
      window._conv_q = window._conv_q || [];
      window._conv_q.push(["triggerConversion", goalId]);
      if (debug) console.log(variation_name + " goal " + goalId + " fired: " + reason);
    }

    /* which accessory a checkbox / description / title belongs to: read the product name on the row.
       Other tests can add a second title or hide the first one, so read every title, then the whole info box, then the whole row. */
    function getAccessoryType(element) {
      var item = element.closest(accessoryItemSelector);
      if (!item) return "";

      var name = "";
      item.querySelectorAll(".accessory-item-title").forEach(function (title) {
        name += " " + title.textContent;
      });
      if (!name.trim()) {
        var info = item.querySelector(".information");
        if (info) name = info.textContent;
      }
      if (!name.trim()) name = item.textContent;

      if (/ice mattress protector/i.test(name)) return "ice";
      if (/winkbase/i.test(name)) return "winkbase";
      if (/platform frame/i.test(name)) return "platform";
      return "";
    }

    function onFirmnessChange() {
      fireGoal(goalIds.firmness, "firmness changed to " + this.value);
    }

    function onSizeChange() {
      fireGoal(goalIds.size, "size changed to " + this.value);
    }

    function onFrostSwitchChange() {
      if (!this.checked) return;
      fireGoal(goalIds.frostFabric, "Frost Cooling Fabric selected");
    }

    /* console check for the accessory goals (control and variation) */
    function logAccessoryCheck() {
      if (!debug) return;
      var items = document.querySelectorAll(accessoryItemSelector);
      console.log(variation_name + " accessory check: " + items.length + " rows, " + document.querySelectorAll(accessoryCheckboxSelector).length + " checkboxes, " + document.querySelectorAll(accessoryDescriptionSelector).length + " descriptions");
      items.forEach(function (item) {
        var title = item.querySelector(".accessory-item-title");
        var checkbox = item.querySelector(accessoryCheckboxSelector);
        var name = "(no title found)";
        if (title) name = title.textContent.trim();
        console.log(variation_name + " accessory row: \"" + name + "\" -> type: " + (getAccessoryType(checkbox || item) || "NOT MATCHED") + ", checkbox: " + (checkbox ? "found" : "MISSING"));
      });
    }

    /* console check: is every goal's element on the page right now? (some, like the Setup options, only exist after a click) */
    function logGoalElements() {
      if (!debug) return;
      var checks = [
        ["Select a Firmness", firmnessSelectSelector],
        ["Select a Size", sizeSelectSelector],
        ["Frost Cooling Fabric switch", frostSwitchSelector],
        ["Frost modal trigger", frostModalTriggerSelector],
        ["Setup & Removal button", setupButtonSelector],
        ["Setup & Removal options (only inside the modal)", setupOptionSelector],
        ["Financing link", financingLinkSelector],
        ["HSA/FSA link", hsaLinkSelector],
        ["Dimensions & weights link", dimensionsLinkSelector],
        ["Firmness guide link", firmnessGuideLinkSelector],
        ["Video thumbnails", videoThumbnailSelector],
      ];
      checks.forEach(function (check) {
        console.log(variation_name + " goal element: " + check[0] + " -> " + document.querySelectorAll(check[1]).length + " found");
      });
    }

    /* select goal for one accessory row. A click on the checkbox or on the row's text counts (control and variation:
       the variation's cards click the live checkbox). Fires on the click itself, like the other click goals. */
    function fireAccessorySelect(element, source) {
      var item = element.closest(accessoryItemSelector);
      if (!item) return;

      var type = getAccessoryType(item);
      if (debug) console.log(variation_name + " accessory " + source + " click: type " + (type || "NOT MATCHED"));

      /* a text click and a checkbox click can come from one action: fire once */
      var now = Date.now();
      if (item.cre290LastGoalTime && now - item.cre290LastGoalTime < 800) return;
      item.cre290LastGoalTime = now;

      if (type === "ice") fireGoal(goalIds.selectIceProtector, "Ice Mattress Protector selected");
      if (type === "winkbase") fireGoal(goalIds.selectWinkBase, "Adjustable WinkBase 3.0 selected");
      if (type === "platform") fireGoal(goalIds.selectPlatformFrame, "Platform Frame selected");
    }

    function onAccessoryCheckboxClick() {
      fireAccessorySelect(this, "checkbox");
    }

    function onAccessoryTextClick() {
      fireAccessorySelect(this, "text");
    }

    function onAccessoryDescriptionClick() {
      var type = getAccessoryType(this);
      if (debug) console.log(variation_name + " accessory description click: type " + (type || "NOT MATCHED"));
      if (type === "ice") fireGoal(goalIds.openIceProtectorModal, "Ice Mattress Protector modal opened");
      if (type === "winkbase") fireGoal(goalIds.openWinkBaseModal, "Adjustable WinkBase 3.0 modal opened");
      if (type === "platform") fireGoal(goalIds.openPlatformFrameModal, "Platform Frame modal opened");
    }

    /* init */

    function init() {
      if (window.cre_t_290_goalBound) return;
      window.cre_t_290_goalBound = true;

      live(firmnessSelectSelector, "change", onFirmnessChange);
      live(sizeSelectSelector, "change", onSizeChange);
      live(frostSwitchSelector, "change", onFrostSwitchChange);
      liveCapture(accessoryCheckboxSelector, "click", onAccessoryCheckboxClick);
      liveCapture(accessoryTitleSelector, "click", onAccessoryTextClick);

      live(setupButtonSelector, "click", function () {
        fireGoal(goalIds.setupModalOpen, "Setup & Removal modal opened");
      });
      live(setupOptionSelector, "click", function () {
        fireGoal(goalIds.setupOption, "Setup & Removal option selected");
      });
      live(frostModalTriggerSelector, "click", function () {
        fireGoal(goalIds.openFrostModal, "Frost Cooling Fabric modal opened");
      });
      live(accessoryDescriptionSelector, "click", onAccessoryDescriptionClick);

      live(financingLinkSelector, "click", function () {
        fireGoal(goalIds.financingLink, "financing link clicked");
      });
      live(hsaLinkSelector, "click", function () {
        fireGoal(goalIds.hsaLink, "HSA/FSA link clicked");
      });
      live(dimensionsLinkSelector, "click", function () {
        fireGoal(goalIds.dimensionsLink, "Dimensions & weights link clicked");
      });
      live(firmnessGuideLinkSelector, "click", function () {
        fireGoal(goalIds.firmnessGuideLink, "Firmness guide link clicked");
      });
      live(videoThumbnailSelector, "click", function () {
        fireGoal(goalIds.videoThumbnail, "video thumbnail clicked");
      });

      if (debug) console.log(variation_name + " goals ready");
      logGoalElements();
      waitForElement(accessoryItemSelector, logAccessoryCheck, 100, 10000);
    }

    waitForElement("#orderForm", init, 50, 20000);
  } catch (e) {
    if (debug) console.log(e, "error in " + variation_name);
  }
})();
},"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100311010"],"site_area":null,"audiences":["10036230"],"goals":["100321041","100335140","100335141","100335142","100335143","100335144","100335145","100335146","100335147","100335148","100335149","100335150","100335151","100335152","100335153","100335154","100335155","100335156","100327778","100324238"],"integrations":[{"provider":"crazyegg","enabled":false},{"provider":"google_analytics","enabled":true,"type":"ga4","measurementId":"G-9VJKTBGESY"}],"variations":[{"id":"1003186230","name":"Var #1003186230","key":null,"status":"running","changes":[],"traffic_allocation":50},{"id":"1003186231","name":"Var #1003186231","key":null,"status":"running","changes":[{"id":1003190780,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003190779,"type":"customCode","data":{"css":"\/* hide the control buy box content only after the variation is rendered; its modals live inside it, so they stay *\/\nhtml body.cre-t-290-active #orderForm {\n  height: 0 !important;\n  min-height: 0 !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  overflow: visible !important;\n  border: 0 !important;\n  background: none !important;\n}\n\nhtml body.cre-t-290-active #orderForm > *:not([class*=\"overlay\"]):not([class*=\"modal\"]) {\n  display: none !important;\n}\n\n\/* panel: same size and look as the control buy box *\/\nhtml body .cre-t-290-container {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 44px 48px 60px;\n  border-radius: 15px;\n  background-color: #030c2d;\n  color: #ffffff;\n  font-family: greycliff-cf, sans-serif;\n  font-size: 14px;\n  line-height: 1.5;\n  -webkit-font-smoothing: antialiased;\n}\n\nhtml body .cre-t-290-container *,\nhtml body .cre-t-290-container *::before,\nhtml body .cre-t-290-container *::after {\n  box-sizing: border-box;\n}\n\nhtml body .cre-t-290-container p,\nhtml body .cre-t-290-container h2,\nhtml body .cre-t-290-container h3 {\n  margin: 0;\n  padding: 0;\n}\n\nhtml body .cre-t-290-container [role=\"button\"] {\n  cursor: pointer;\n}\n\nhtml body .cre-t-290-container [role=\"button\"]:focus-visible,\nhtml body .cre-t-290-container a:focus-visible {\n  outline: 2px solid #a4c7ff;\n  outline-offset: 3px;\n}\n\n\/* header: rating, title, delivery date, tabs *\/\nhtml body .cre-t-290-container .cre-t-290-rating {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 10px;\n  min-height: 44px;\n  margin-bottom: 8px;\n  color: #ffffff;\n  text-decoration: none;\n}\n\nhtml body .cre-t-290-container .cre-t-290-stars {\n  color: #ffb83f;\n  font-size: 19px;\n  letter-spacing: 1px;\n  line-height: 1;\n}\n\nhtml body .cre-t-290-container .cre-t-290-rating-copy {\n  color: #ffffff;\n  font-size: 14px;\n  font-weight: 500;\n}\n\nhtml body .cre-t-290-container .cre-t-290-rating-copy strong,\nhtml body .cre-t-290-container .cre-t-290-delivery-date strong {\n  font-weight: 700;\n}\n\nhtml body .cre-t-290-container .cre-t-290-title {\n  color: #ffffff;\n  font-family: inherit;\n  font-size: 32px;\n  font-weight: 700;\n  line-height: 1.2;\n  letter-spacing: -0.025em;\n}\n\nhtml body .cre-t-290-container .cre-t-290-delivery-date {\n  margin-top: 5px;\n  color: #ffffff;\n  font-size: 14px;\n  font-weight: 500;\n}\n\nhtml body .cre-t-290-container .cre-t-290-tabs {\n  display: flex;\n  gap: 24px;\n  margin-top: 23px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.25);\n  overflow-x: auto;\n}\n\nhtml body .cre-t-290-container .cre-t-290-tab {\n  position: relative;\n  flex: none;\n  padding: 0 0 12px;\n  color: #c8d1e2;\n  font-size: 14px;\n  font-weight: 500;\n  white-space: nowrap;\n}\n\nhtml body .cre-t-290-container .cre-t-290-tab.cre-t-290-tab-active {\n  color: #ffffff;\n  font-weight: 600;\n}\n\nhtml body .cre-t-290-container .cre-t-290-tab.cre-t-290-tab-active::after {\n  content: \"\";\n  position: absolute;\n  left: -5px;\n  right: -5px;\n  bottom: 0;\n  height: 3px;\n  border-radius: 3px 3px 0 0;\n  background-color: #ffffff;\n}\n\nhtml body .cre-t-290-container .cre-t-290-bullets {\n  margin: 0;\n  padding: 14px 0 0 19px;\n  color: #ffffff;\n  font-size: 14px;\n  font-weight: 450;\n  line-height: 1.6;\n}\n\nhtml body .cre-t-290-container .cre-t-290-bullet + .cre-t-290-bullet {\n  margin-top: 4px;\n}\n\n\/* sections *\/\nhtml body .cre-t-290-container .cre-t-290-section {\n  margin-top: 32px;\n}\n\nhtml body .cre-t-290-container .cre-t-290-section-heading {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 14px;\n}\n\nhtml body .cre-t-290-container .cre-t-290-section-title {\n  color: #ffffff;\n  font-size: 16px;\n  font-weight: 700;\n  line-height: 1.3;\n  letter-spacing: -0.015em;\n}\n\nhtml body .cre-t-290-container .cre-t-290-optional {\n  margin-left: 5px;\n  color: #aeb8ca;\n  font-size: 13px;\n  font-weight: 400;\n}\n\nhtml body .cre-t-290-container .cre-t-290-section-link {\n  color: #c8d1e2;\n  font-size: 14px;\n  font-weight: 500;\n  white-space: nowrap;\n}\n\nhtml body .cre-t-290-container .cre-t-290-section-link:hover {\n  color: #ffffff;\n}\n\nhtml body .cre-t-290-container .cre-t-290-dimensions {\n  margin-top: 10px;\n  color: #aeb8ca;\n  font-size: 13px;\n  font-weight: 400;\n}\n\nhtml body .cre-t-290-container .cre-t-290-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n\nhtml body .cre-t-290-container .cre-t-290-grid.cre-t-290-grid-size {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n\nhtml body .cre-t-290-container .cre-t-290-stack {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n\/* selectable cards: shared look *\/\nhtml body .cre-t-290-container .cre-t-290-choice,\nhtml body .cre-t-290-container .cre-t-290-card {\n  position: relative;\n  min-height: 72px;\n  border: 1px solid #69758d;\n  border-radius: 9px;\n  background-color: #18233f;\n  color: #ffffff;\n  transition: border-color 0.12s, background-color 0.12s;\n}\n\nhtml body .cre-t-290-container .cre-t-290-choice:not(.cre-t-290-selected):hover,\nhtml body .cre-t-290-container .cre-t-290-card[role=\"button\"]:not(.cre-t-290-selected):hover {\n  border-color: #a8b4cd;\n  background-color: #24314e;\n}\n\nhtml body .cre-t-290-container .cre-t-290-choice.cre-t-290-selected,\nhtml body .cre-t-290-container .cre-t-290-card.cre-t-290-selected {\n  border-color: #69758d;\n  background: #ffffff;\n  color: #030c2d;\n}\n\n\/* check mark on the selected card: navy circle with a white tick, inside the top-right corner *\/\nhtml body .cre-t-290-container .cre-t-290-choice.cre-t-290-selected::after,\nhtml body .cre-t-290-container .cre-t-290-card.cre-t-290-selected::after {\n  content: \"\";\n  position: absolute;\n  top: 5px;\n  right: 5px;\n  width: 17px;\n  height: 17px;\n  border: 0;\n  border-radius: 50%;\n  background-color: #030c2d;\n  background-image: url(\"data:image\/svg+xml,%3Csvg xmlns='http:\/\/www.w3.org\/2000\/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12l4 4L19 6'\/%3E%3C\/svg%3E\");\n  background-position: center;\n  background-repeat: no-repeat;\n  background-size: 10px 10px;\n  pointer-events: none;\n}\n\n@media (max-width: 767px) {\n  html body .cre-t-290-container .cre-t-290-choice.cre-t-290-selected::after,\n  html body .cre-t-290-container .cre-t-290-card.cre-t-290-selected::after {\n    top: 4px;\n    right: 4px;\n    width: 15px;\n    height: 15px;\n    background-size: 9px 9px;\n  }\n}\n\nhtml body .cre-t-290-container .cre-t-290-card.cre-t-290-delivery-home::after {\n  content: none;\n}\n\nhtml body .cre-t-290-container .cre-t-290-card.cre-t-290-delivery-home.cre-t-290-selected::after {\n  content: \"\";\n}\n\nhtml body .cre-t-290-container .cre-t-290-choice {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 12px;\n  text-align: center;\n}\n\nhtml body .cre-t-290-container .cre-t-290-choice-label,\nhtml body .cre-t-290-container .cre-t-290-card-name {\n  color: #ffffff;\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 1.4;\n}\n\nhtml body .cre-t-290-container .cre-t-290-choice-label {\n  font-weight: 500;\n}\n\nhtml body .cre-t-290-container .cre-t-290-selected .cre-t-290-choice-label {\n  color: #030c2d;\n  font-weight: 600;\n}\n\nhtml body .cre-t-290-container .cre-t-290-selected .cre-t-290-card-name {\n  color: #030c2d;\n}\n\n\/* Most Popular: plain centred text under the label (it comes first in the markup, so order flips it) *\/\nhtml body .cre-t-290-container .cre-t-290-firmness-choice {\n  flex-direction: column;\n  gap: 1px;\n}\n\nhtml body .cre-t-290-container .cre-t-290-firmness-choice .cre-t-290-choice-label {\n  order: 1;\n}\n\nhtml body .cre-t-290-container .cre-t-290-popular {\n  order: 2;\n  position: static;\n  padding: 0;\n  border-radius: 0;\n  background: none;\n  box-shadow: none;\n  color: #c8d1e2;\n  font-size: 11px;\n  font-weight: 500;\n  line-height: 1.3;\n  text-align: center;\n  white-space: nowrap;\n}\n\nhtml body .cre-t-290-container .cre-t-290-selected .cre-t-290-popular {\n  color: #536078;\n}\n\n\/* row cards: cover, accessories, delivery *\/\nhtml body .cre-t-290-container .cre-t-290-card {\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  width: 100%;\n  padding: 9px 14px;\n  text-align: left;\n}\n\nhtml body .cre-t-290-container .cre-t-290-thumb {\n  display: flex;\n  flex: 0 0 46px;\n  align-items: center;\n  justify-content: center;\n  width: 46px;\n  height: 46px;\n  overflow: hidden;\n  border-radius: 6px;\n  background-color: #ffffff;\n  color: #9ca9b9;\n}\n\nhtml body .cre-t-290-container .cre-t-290-thumb img {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n\nhtml body .cre-t-290-container .cre-t-290-cover-thumb img {\n  object-fit: cover;\n}\n\nhtml body .cre-t-290-container .cre-t-290-accessory-card[class*=\"protector\"] .cre-t-290-thumb img {\n  object-fit: cover;\n  transform: scale(1);\n  mix-blend-mode: multiply;\n}\n\nhtml body .cre-t-290-container .cre-t-290-thumb svg {\n  width: 22px;\n  height: 22px;\n}\n\nhtml body .cre-t-290-container .cre-t-290-card-text {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\nhtml body .cre-t-290-container .cre-t-290-card-name-line {\n  display: flex;\n  align-items: center;\n  flex-wrap: nowrap;\n  gap: 5px;\n}\n\nhtml body .cre-t-290-container .cre-t-290-card-name-line .cre-t-290-card-name {\n  min-width: 0;\n}\n\nhtml body .cre-t-290-container .cre-t-290-card-description {\n  margin-top: 1px;\n  color: #c8d1e2;\n  font-size: 13px;\n  font-weight: 450;\n  line-height: 1.35;\n}\n\nhtml body .cre-t-290-container .cre-t-290-snowflake {\n  color: #a4d9f5;\n  font-size: 1.3em;\n  line-height: 1;\n}\n\nhtml body .cre-t-290-container .cre-t-290-price-pair {\n  display: inline-flex;\n  flex: none;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 3px;\n  white-space: nowrap;\n}\n\nhtml body .cre-t-290-container .cre-t-290-original-price {\n  color: #c8d1e2;\n  font-size: 14px;\n  font-weight: 450;\n  text-decoration: line-through;\n}\n\nhtml body .cre-t-290-container .cre-t-290-card-price {\n  flex: none;\n  color: #ffffff;\n  font-size: 14px;\n  font-weight: 600;\n  white-space: nowrap;\n}\n\nhtml body .cre-t-290-container .cre-t-290-delivery-label {\n  display: flex;\n  flex: 1 1 auto;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n}\n\nhtml body .cre-t-290-container .cre-t-290-delivery-logo {\n  width: 42px;\n  height: 32px;\n  object-fit: contain;\n}\n\nhtml body .cre-t-290-container .cre-t-290-delivery-logo.cre-t-290-setup-image {\n  width: 46px;\n  height: 46px;\n  margin: -7px 0;\n  padding: 3px;\n  border-radius: 6px;\n  background-color: #ffffff;\n}\n\n\/* info icon *\/\nhtml body .cre-t-290-container .cre-t-290-info {\n  display: inline-flex;\n  flex: none;\n  align-items: center;\n  justify-content: center;\n  width: 18px;\n  height: 18px;\n  color: #b5c0d5;\n}\n\nhtml body .cre-t-290-container .cre-t-290-info svg {\n  display: block;\n  width: 14px;\n  height: 14px;\n}\n\nhtml body .cre-t-290-container .cre-t-290-benefit .cre-t-290-info {\n  color: #c8d1e2;\n}\n\n\/* selected card: dark text on white *\/\nhtml body .cre-t-290-container .cre-t-290-selected .cre-t-290-card-description,\nhtml body .cre-t-290-container .cre-t-290-selected .cre-t-290-original-price {\n  color: #536078;\n}\n\nhtml body .cre-t-290-container .cre-t-290-selected .cre-t-290-card-price {\n  color: #030c2d;\n}\n\nhtml body .cre-t-290-container .cre-t-290-selected .cre-t-290-info {\n  color: #69758d;\n}\n\nhtml body .cre-t-290-container .cre-t-290-selected .cre-t-290-snowflake {\n  color: #2b7199;\n}\n\n\/* summary, avatars, CTA *\/\nhtml body .cre-t-290-container .cre-t-290-summary {\n  margin-top: 32px;\n}\n\nhtml body .cre-t-290-container .cre-t-290-summary-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n}\n\nhtml body .cre-t-290-container .cre-t-290-summary-label {\n  color: #ffffff;\n  font-size: 16px;\n  font-weight: 700;\n  line-height: 1.3;\n  letter-spacing: -0.015em;\n}\n\nhtml body .cre-t-290-container .cre-t-290-summary-selection {\n  margin-top: 2px;\n  color: #c8d1e2;\n  font-size: 14px;\n  font-weight: 450;\n}\n\nhtml body .cre-t-290-container .cre-t-290-summary-right {\n  flex: none;\n  text-align: right;\n}\n\nhtml body .cre-t-290-container .cre-t-290-price-line {\n  display: flex;\n  align-items: baseline;\n  justify-content: flex-end;\n  gap: 9px;\n}\n\nhtml body .cre-t-290-container .cre-t-290-reference-price {\n  color: #b8c4d7;\n  font-size: 14px;\n  font-weight: 450;\n  text-decoration: line-through;\n}\n\nhtml body .cre-t-290-container .cre-t-290-summary-price {\n  color: #ffffff;\n  font-size: 30px;\n  font-weight: 700;\n  line-height: 1.15;\n}\n\nhtml body .cre-t-290-container .cre-t-290-savings {\n  margin-top: 2px;\n  color: #37b505;\n  font-size: 14px;\n  font-weight: 700;\n}\n\nhtml body .cre-t-290-container .cre-t-290-avatars {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 11px;\n  margin: 18px 0 16px;\n}\n\nhtml body .cre-t-290-container .cre-t-290-avatar {\n  flex: 0 0 50px;\n  width: 50px;\n  height: 50px;\n  overflow: hidden;\n  border-radius: 50%;\n}\n\nhtml body .cre-t-290-container .cre-t-290-avatar img {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n\/* the site already shows its own video row under the gallery up to 989px, so no second row in the buy box *\/\n@media (max-width: 989px) {\n  html body .cre-t-290-container .cre-t-290-avatars {\n    display: none;\n  }\n}\n\nhtml body .cre-t-290-container .cre-t-290-cta {\n  display: block;\n  width: 100%;\n  padding: 21px 16px;\n  border-radius: 8px;\n  background-color: #ff685a;\n  color: #ffffff;\n  font-size: 16px;\n  font-weight: 700;\n  letter-spacing: 0.09em;\n  text-align: center;\n}\n\nhtml body .cre-t-290-container .cre-t-290-cta:hover {\n  background-color: #ed594e;\n}\n\nhtml body .cre-t-290-container .cre-t-290-shipping {\n  margin-top: 8px;\n  color: #ffffff;\n  font-size: 14px;\n  font-weight: 450;\n  line-height: 1.6;\n  text-align: center;\n}\n\nhtml body .cre-t-290-container .cre-t-290-payment-logos {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: 24px;\n}\n\nhtml body .cre-t-290-container .cre-t-290-payment-logo {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 29px;\n}\n\nhtml body .cre-t-290-container .cre-t-290-payment-logo img {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n\nhtml body .cre-t-290-container .cre-t-290-purchase-info {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-wrap: wrap;\n  gap: 8px 12px;\n  margin-top: 24px;\n  padding-top: 20px;\n  border-top: 1px solid rgba(255, 255, 255, 0.25);\n  font-size: 14px;\n  line-height: 1.6;\n}\n\nhtml body .cre-t-290-container .cre-t-290-benefit {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  color: #ffffff;\n  white-space: nowrap;\n}\n\nhtml body .cre-t-290-container .cre-t-290-benefit strong {\n  font-weight: 600;\n}\n\nhtml body .cre-t-290-container .cre-t-290-benefit-hsa {\n  padding-left: 12px;\n  border-left: 1px solid rgba(255, 255, 255, 0.4);\n}\n\nhtml body .cre-t-290-container .cre-t-290-hsa-logo {\n  display: block;\n  width: 73px;\n  height: auto;\n}\n\n\/* sticky subtotal bar (same on desktop and phone) *\/\nhtml body .cre-t-290-sticky {\n  display: block;\n  position: fixed;\n  left: 0;\n  bottom: 0;\n  z-index: 999;\n  width: 100%;\n  padding: 10px 0;\n  background-color: #dce2ec;\n  box-shadow: 0 -5px 22px rgba(3, 12, 45, 0.1);\n  font-family: greycliff-cf, sans-serif;\n  visibility: hidden;\n  pointer-events: none;\n  transform: translateY(100%);\n  transition: transform 0.35s ease, visibility 0.35s linear;\n}\n\nhtml body .cre-t-290-sticky.cre-t-290-sticky-visible {\n  visibility: visible;\n  pointer-events: auto;\n  transform: translateY(0);\n}\n\nhtml body .cre-t-290-sticky .cre-t-290-sticky-inner {\n  box-sizing: border-box;\n  margin-left: var(--cre-t-290-sticky-left, 0px);\n  width: var(--cre-t-290-sticky-width, 100%);\n}\n\nhtml body .cre-t-290-sticky .cre-t-290-summary-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n}\n\nhtml body .cre-t-290-sticky .cre-t-290-summary-label,\nhtml body .cre-t-290-sticky .cre-t-290-summary-selection,\nhtml body .cre-t-290-sticky .cre-t-290-summary-price {\n  color: #030c2d;\n}\n\nhtml body .cre-t-290-sticky .cre-t-290-summary-label {\n  font-size: 16px;\n  font-weight: 700;\n}\n\nhtml body .cre-t-290-sticky .cre-t-290-summary-selection {\n  margin: 2px 0 0;\n  font-size: 14px;\n}\n\nhtml body .cre-t-290-sticky .cre-t-290-summary-right {\n  text-align: right;\n}\n\nhtml body .cre-t-290-sticky .cre-t-290-price-line {\n  display: flex;\n  align-items: baseline;\n  justify-content: flex-end;\n  gap: 9px;\n}\n\nhtml body .cre-t-290-sticky .cre-t-290-reference-price {\n  color: #536078;\n  font-size: 14px;\n  text-decoration: line-through;\n}\n\nhtml body .cre-t-290-sticky .cre-t-290-summary-price {\n  font-size: 30px;\n  font-weight: 700;\n}\n\nhtml body .cre-t-290-sticky .cre-t-290-savings {\n  color: #287a16;\n  font-size: 14px;\n  font-weight: 700;\n}\n\n\/* chat bubble (Gorgias) sits on top of the sticky bar while it is visible *\/\nhtml body.cre-t-290-sticky-on iframe#chat-button {\n  bottom: calc(var(--cre-t-290-sticky-height, 0px) + 20px) !important;\n}\n\nhtml body iframe#chat-button {\n  transition: bottom 0.35s ease;\n}\n\n\/* tablet and phone *\/\n@media (max-width: 767px) {\n  html body .cre-t-290-container {\n    padding: 28px 16px 40px;\n  }\n\n  html body .cre-t-290-container .cre-t-290-title {\n    font-size: 29px;\n  }\n\n  html body .cre-t-290-container .cre-t-290-card {\n    gap: 8px;\n    padding: 9px 10px;\n  }\n\n  html body .cre-t-290-container .cre-t-290-thumb {\n    flex-basis: 42px;\n    width: 42px;\n    height: 42px;\n  }\n\n  html body .cre-t-290-container .cre-t-290-summary-price {\n    font-size: 27px;\n  }\n\n  html body .cre-t-290-container .cre-t-290-summary-row {\n    padding-bottom: 16px;\n  }\n\n  html body .cre-t-290-container .cre-t-290-purchase-info {\n    flex-direction: column;\n  }\n\n  html body .cre-t-290-container .cre-t-290-benefit-hsa {\n    padding-left: 0;\n    border-left: 0;\n  }\n}\n\n\/* locked subtotal row: the copy can wrap to a second line without moving the section *\/\nhtml body .cre-t-290-container .cre-t-290-summary-row,\nhtml body .cre-t-290-sticky .cre-t-290-summary-row {\n  \/* align-items: flex-start; *\/\n}\n\nhtml body .cre-t-290-container .cre-t-290-summary-left,\nhtml body .cre-t-290-sticky .cre-t-290-summary-left {\n  flex: 1 1 0;\n  min-width: 0;\n  height: 63px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n}\n\nhtml body .cre-t-290-container .cre-t-290-summary-label,\nhtml body .cre-t-290-sticky .cre-t-290-summary-label {\n  height: 21px;\n  line-height: 21px;\n}\n\nhtml body .cre-t-290-container .cre-t-290-summary-selection,\nhtml body .cre-t-290-sticky .cre-t-290-summary-selection {\n  display: -webkit-box;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n  line-height: 20px;\n  overflow: hidden;\n}\n\nhtml body .cre-t-290-container .cre-t-290-price-line,\nhtml body .cre-t-290-sticky .cre-t-290-price-line {\n  height: 35px;\n  align-items: flex-end;\n}\n\nhtml body .cre-t-290-container .cre-t-290-savings,\nhtml body .cre-t-290-sticky .cre-t-290-savings {\n  height: 20px;\n  line-height: 20px;\n}\n\nhtml body .cre-t-290-container .cre-t-290-summary-right,\nhtml body .cre-t-290-sticky .cre-t-290-summary-right {\n  min-height: 63px;\n}\n\n\/* strike-through price shares the baseline of the price (all devices) *\/\nhtml body .cre-t-290-container .cre-t-290-price-line,\nhtml body .cre-t-290-sticky .cre-t-290-price-line {\n  align-items: baseline;\n}\n\nhtml body .cre-t-290-container .cre-t-290-reference-price,\nhtml body .cre-t-290-sticky .cre-t-290-reference-price {\n  line-height: 1;\n}\n\nhtml body .cre-t-290-container .cre-t-290-summary-price,\nhtml body .cre-t-290-sticky .cre-t-290-summary-price {\n  line-height: 35px;\n}\n\n\/* mobile sticky bar: same copy sizes as the buy box summary, shorter bar, content centred *\/\n@media (max-width: 767px) {\n  html body .cre-t-290-sticky {\n    padding: 6px 0;\n  }\n\n  html body .cre-t-290-sticky .cre-t-290-summary-row {\n    align-items: center;\n    height: 56px;\n    min-height: 56px;\n  }\n\n  html body .cre-t-290-sticky .cre-t-290-summary-left {\n    height: auto;\n  }\n\n  html body .cre-t-290-sticky .cre-t-290-summary-label {\n    height: 20px;\n    font-size: 16px;\n    line-height: 20px;\n  }\n\n  html body .cre-t-290-sticky .cre-t-290-summary-selection {\n    height: auto;\n    max-height: 36px;\n    margin-top: 0;\n    font-size: 14px;\n    font-weight: 450;\n    line-height: 18px;\n  }\n\n  html body .cre-t-290-sticky .cre-t-290-summary-price {\n    font-size: 27px;\n    line-height: 31px;\n  }\n\n  html body .cre-t-290-sticky .cre-t-290-price-line {\n    height: 31px;\n  }\n\n  html body .cre-t-290-sticky .cre-t-290-savings {\n    height: 18px;\n    font-size: 14px;\n    line-height: 18px;\n  }\n\n  html body .cre-t-290-sticky .cre-t-290-summary-right {\n    min-height: 0;\n  }\n}","js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-290";
    var prefix = "cre-t-290";
    var lastRenderedHtml = "";
    var infoIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.5h.01"/></svg>`;
    var imageFallbackIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>`;
    var setupImage = "https://cdn.shopify.com/s/files/1/1579/9923/files/icon-sq-setup-removal.png?v=1751388776";
    var coverImages = {
      tencel: "https://www.winkbeds.com/cdn/shop/files/winkbed-hand-large_690x.jpg?v=1792442586",
      frost: "https://www.winkbeds.com/cdn/shop/files/frost-cooling-cover_960x.jpg?v=1761667173",
    };
    var accessoryCopy = {
      protector: "Water-resistant, noise-free protection.",
      winkbase: "Our best-selling innovation-packed base.",
      platform: "Sturdy mattress support without a box spring.",
    };
    var fedexLogo = "https://v2.crocdn.com/Winkbed/WIN290/Fedex-logo.png";
    var tabletBreakpoint = 768;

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

    /* Variation functions: reading the live page */

    function cleanText(element) {
      if (!element) return "";
      return element.textContent.replace(/\s+/g, " ").trim();
    }

    function getNumber(text) {
      var match = text.match(/\$([\d,]+(?:\.\d+)?)/);
      if (!match) return 0;
      return Number(match[1].replace(/,/g, ""));
    }

    function formatMoney(number) {
      return "$" + Number(number).toLocaleString("en-US");
    }

    function slugify(text) {
      return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    }

    function escapeHtml(text) {
      var holder = document.createElement("div");
      holder.textContent = text;
      return holder.innerHTML.replace(/"/g, "&quot;");
    }

    function readSizes() {
      var sizeSelect = document.querySelector("#size-select");
      var sizes = [];
      if (!sizeSelect) return sizes;

      Array.prototype.forEach.call(sizeSelect.options, function (option) {
        var label = option.value;
        if (label === "Cal. King") label = "California King";
        sizes.push({ value: option.value, label: label, selected: sizeSelect.value === option.value });
      });
      return sizes;
    }

    function readFirmness() {
      var firmnessSelect = document.querySelector("#firmness-select");
      var firmnessList = [];
      if (!firmnessSelect) return firmnessList;

      Array.prototype.forEach.call(firmnessSelect.options, function (option) {
        var label = option.textContent.split(":")[0].trim();
        var isPopular = option.textContent.indexOf("Most Popular") > -1;
        firmnessList.push({ value: option.value, label: label, popular: isPopular, selected: firmnessSelect.value === option.value });
      });
      return firmnessList;
    }

    function readDimensions() {
      var dimensionText = cleanText(document.querySelector(".dummySelect span"));
      var sizeSelect = document.querySelector("#size-select");
      if (!sizeSelect || !dimensionText) return "";
      var sizeLabel = sizeSelect.value;
      if (sizeLabel === "Cal. King") sizeLabel = "California King";
      return `${sizeLabel}: ${dimensionText}`;
    }

    function readCovers() {
      var frostCheckbox = document.querySelector("#coolingCoverSelect");
      var frostPriceElement = document.querySelector(".order-form__cooling-cover-controls-price:not(.cre-t-275-fake-price)");
      var frostStrikeElement = document.querySelector(".order-form__cooling-cover-controls-container .cre-t-275-from-price");
      var frostName = cleanText(document.querySelector(".order-form__cooling-cover-controls-label-title .primary-title"));
      var isFrostOn = false;
      if (frostCheckbox) isFrostOn = frostCheckbox.checked;

      var frostPrice = 0;
      if (frostPriceElement) frostPrice = getNumber(cleanText(frostPriceElement));
      var frostStrike = 0;
      if (frostStrikeElement) frostStrike = getNumber(cleanText(frostStrikeElement));
      frostName = frostName.replace(/^\S*❄\S*\s*/, "").trim();
      if (!frostName) frostName = "Frost™ Cooling Fabric";

      return [
        { id: "tencel", name: "Tencel® Cover", description: "Soft breathable fabric for the ultimate sleep.", price: 0, strike: 0, selected: !isFrostOn, image: coverImages.tencel },
        { id: "frost", name: frostName, description: "Sleeps 20% cooler with advanced cooling fabric.", price: frostPrice, strike: frostStrike, selected: isFrostOn, image: coverImages.frost },
      ];
    }

    function getAccessoryKey(name) {
      var lowerName = name.toLowerCase();
      if (lowerName.indexOf("protector") > -1) return "protector";
      if (lowerName.indexOf("winkbase") > -1) return "winkbase";
      if (lowerName.indexOf("platform") > -1) return "platform";
      return "";
    }

    function readAccessories() {
      var accessories = [];
      var items = document.querySelectorAll("#orderForm .accessory-tray_item");

      Array.prototype.forEach.call(items, function (item, index) {
        var titleElement = item.querySelector(".accessory-item-title:not(.cre-t-275-fake-title)");
        var checkbox = item.querySelector(".add-to-accessory-cart");
        var imageElement = item.querySelector(".image img");
        var strikeElement = item.querySelector(".cre-t-275-from-price");
        var descriptionElement = item.querySelector(".entry");
        if (!titleElement || !checkbox) return;

        var rawTitle = cleanText(titleElement);
        var name = rawTitle.replace(/^Add (an|the)\s+/i, "").replace(/\s*-\s*\$[\d,]+.*$/, "");
        var key = getAccessoryKey(name);
        var description = cleanText(descriptionElement);
        if (accessoryCopy[key]) description = accessoryCopy[key];
        var strike = 0;
        if (strikeElement) strike = getNumber(cleanText(strikeElement));
        var image = "";
        if (imageElement) image = imageElement.getAttribute("src");

        accessories.push({ index: index, name: name, slug: slugify(name), description: description, price: getNumber(rawTitle), strike: strike, image: image, selected: checkbox.checked });
      });
      return accessories;
    }

    function readSetup() {
      var buttonLabel = cleanText(document.querySelector(".order-form__loadup-button-cta"));
      var buttonPrice = document.querySelector(".order-form__loadup-button-price:not(.cre-t-275-original-hidden)");
      var isChosen = buttonLabel.toLowerCase().indexOf("add mattress setup") === -1 && buttonLabel !== "";
      var priceText = "View Options & Pricing";
      var name = "Mattress Setup / Removal";

      if (isChosen && buttonPrice) {
        name = buttonLabel;
        priceText = "+" + formatMoney(getNumber(cleanText(buttonPrice).replace(/.*\$[\d,]+\s*(?=\$)/, "")));
      }
      return { name: name, priceText: priceText, selected: isChosen };
    }

    function readSubtotal() {
      var subtotalText = cleanText(document.querySelector(".order-form__subtotal"));
      var totalMatch = subtotalText.match(/\$([\d,]+)\s*total/);
      var savingMatch = subtotalText.match(/Saving\s*\$([\d,]+)/);
      var total = 0;
      var saving = 0;
      if (totalMatch) total = Number(totalMatch[1].replace(/,/g, ""));
      if (savingMatch) saving = Number(savingMatch[1].replace(/,/g, ""));
      return { total: total, saving: saving };
    }

    function readTabs() {
      var tabs = [];
      var tabElements = document.querySelectorAll("#orderForm .buybox-tabs .tabs__tab");
      var bulletElements = document.querySelectorAll("#orderForm .buybox-tabs-panel li");
      var bullets = [];

      Array.prototype.forEach.call(tabElements, function (tab, index) {
        tabs.push({ index: index, label: cleanText(tab), active: tab.classList.contains("current") });
      });
      Array.prototype.forEach.call(bulletElements, function (bullet, index) {
        if (index < 3) bullets.push(cleanText(bullet));
      });
      return { tabs: tabs, bullets: bullets };
    }

    function readCtaText() {
      var liveButtonText = cleanText(document.querySelector("#orderForm .order-form__add"));
      if (!liveButtonText) return "ADD TO CART";
      return liveButtonText;
    }

    function readRating() {
      var score = cleanText(document.querySelector("#orderForm .yotpo-average-score"));
      var reviewCount = cleanText(document.querySelector("#orderForm .yotpo-total-reviews"));
      return { score: score, reviewCount: reviewCount };
    }

    function readDeliveryDate() {
      var dateElement = document.querySelector("#orderForm .deliveryDate");
      if (!dateElement) dateElement = document.querySelector("#orderForm #estimate-text .message-color-code");
      return cleanText(dateElement);
    }

    function readPaymentLogos() {
      var logos = [];
      var images = document.querySelectorAll("#orderForm .order-form__payments-image-wrapper img");

      Array.prototype.forEach.call(images, function (image) {
        var altText = image.getAttribute("alt");
        if (altText.toLowerCase().indexOf("bread") > -1) return;
        logos.push({ src: image.getAttribute("src"), alt: altText });
      });
      return logos;
    }

    function readAvatars() {
      var avatars = [];
      var images = document.querySelectorAll("#orderForm .buy-box-ucg-videos__button img");

      Array.prototype.forEach.call(images, function (image, index) {
        avatars.push({ index: index, src: image.getAttribute("src") });
      });
      return avatars;
    }

    function readFinancing() {
      var financingElement = document.querySelector("#orderForm .order-form__financing-buy-box-payment-text-content");
      if (!financingElement) return "";
      var match = cleanText(financingElement).match(/\$[\d,.]+/);
      if (!match) return "";
      return `${match[0]}/mo`;
    }

    function readHsa() {
      var logo = document.querySelector("#orderForm .cre-t-288-hsa-logo");
      var trigger = document.querySelector("#orderForm .cre-t-288-hsa-learn-more");
      if (!trigger) return { exists: false, logo: "" };
      var logoSource = "";
      if (logo) logoSource = logo.getAttribute("src");
      return { exists: true, logo: logoSource };
    }

    /* Variation functions: HTML pieces */

    function getInfoButtonHtml(action, value, label) {
      return `<div role="button" tabindex="0" class="${prefix}-info ${prefix}-info-${action}" data-${prefix}-action="${action}" data-${prefix}-value="${value}" aria-label="More information about ${escapeHtml(label)}">${infoIcon}</div>`;
    }

    function getPriceHtml(item) {
      var strikeHtml = "";
      if (item.strike) strikeHtml = `<span class="${prefix}-original-price">${formatMoney(item.strike)}</span>`;
      var priceText = "Included";
      if (item.price) priceText = `+${formatMoney(item.price)}`;
      return `<span class="${prefix}-price-pair">${strikeHtml}<span class="${prefix}-card-price">${priceText}</span></span>`;
    }

    function getSizeCardsHtml(sizes) {
      var cards = [];
      sizes.forEach(function (size) {
        var selectedClass = "";
        if (size.selected) selectedClass = `${prefix}-selected`;
        cards.push(`<div role="button" tabindex="0" aria-pressed="${size.selected}" class="${prefix}-choice ${prefix}-size-choice ${prefix}-size-${slugify(size.value)} ${selectedClass}" data-${prefix}-action="size" data-${prefix}-value="${escapeHtml(size.value)}"><span class="${prefix}-choice-label">${escapeHtml(size.label)}</span></div>`);
      });
      return cards.join("");
    }

    function getFirmnessCardsHtml(firmnessList) {
      var cards = [];
      firmnessList.forEach(function (firmness) {
        var selectedClass = "";
        var popularHtml = "";
        if (firmness.selected) selectedClass = `${prefix}-selected`;
        if (firmness.popular) popularHtml = `<span class="${prefix}-popular">Most Popular</span>`;
        cards.push(`<div role="button" tabindex="0" aria-pressed="${firmness.selected}" class="${prefix}-choice ${prefix}-firmness-choice ${prefix}-firmness-${slugify(firmness.value)} ${selectedClass}" data-${prefix}-action="firmness" data-${prefix}-value="${escapeHtml(firmness.value)}">${popularHtml}<span class="${prefix}-choice-label">${escapeHtml(firmness.label)}</span></div>`);
      });
      return cards.join("");
    }

    function getCoverCardsHtml(covers) {
      var cards = [];
      covers.forEach(function (cover) {
        var selectedClass = "";
        var infoHtml = "";
        var snowflakeHtml = "";
        if (cover.selected) selectedClass = `${prefix}-selected`;
        if (cover.id === "frost") {
          infoHtml = getInfoButtonHtml("info-frost", "0", cover.name);
          snowflakeHtml = `<span class="${prefix}-snowflake" aria-hidden="true">❄</span>`;
        }
        cards.push(`<div role="button" tabindex="0" aria-pressed="${cover.selected}" class="${prefix}-card ${prefix}-cover-card ${prefix}-cover-${cover.id} ${selectedClass}" data-${prefix}-action="cover" data-${prefix}-value="${cover.id}">
          <div class="${prefix}-thumb ${prefix}-cover-thumb"><img src="${cover.image}" alt="${escapeHtml(cover.name)} fabric" loading="lazy"></div>
          <div class="${prefix}-card-text">
            <div class="${prefix}-card-name-line"><span class="${prefix}-card-name">${escapeHtml(cover.name)}</span>${snowflakeHtml}${infoHtml}</div>
            <p class="${prefix}-card-description">${escapeHtml(cover.description)}</p>
          </div>
          ${getPriceHtml(cover)}
        </div>`);
      });
      return cards.join("");
    }

    function getAccessoryCardsHtml(accessories) {
      var cards = [];
      accessories.forEach(function (accessory) {
        var selectedClass = "";
        var imageHtml = imageFallbackIcon;
        if (accessory.selected) selectedClass = `${prefix}-selected`;
        if (accessory.image) imageHtml = `<img src="${accessory.image}" alt="${escapeHtml(accessory.name)}" loading="lazy">`;
        cards.push(`<div role="button" tabindex="0" aria-pressed="${accessory.selected}" class="${prefix}-card ${prefix}-accessory-card ${prefix}-accessory-${accessory.slug} ${selectedClass}" data-${prefix}-action="accessory" data-${prefix}-value="${accessory.index}">
          <div class="${prefix}-thumb ${prefix}-accessory-thumb">${imageHtml}</div>
          <div class="${prefix}-card-text">
            <div class="${prefix}-card-name-line"><span class="${prefix}-card-name">${escapeHtml(accessory.name)}</span>${getInfoButtonHtml("info-accessory", accessory.index, accessory.name)}</div>
            <p class="${prefix}-card-description">${escapeHtml(accessory.description)}</p>
          </div>
          <span class="${prefix}-price-pair"><span class="${prefix}-original-price">${accessory.strike ? formatMoney(accessory.strike) : ""}</span><span class="${prefix}-card-price">+${formatMoney(accessory.price)}</span></span>
        </div>`);
      });
      return cards.join("");
    }

    function getDeliveryCardsHtml(setup) {
      var setupSelectedClass = "";
      if (setup.selected) setupSelectedClass = `${prefix}-selected`;
      return `<div class="${prefix}-card ${prefix}-delivery-card ${prefix}-delivery-home ${prefix}-selected">
          <div class="${prefix}-delivery-label"><img class="${prefix}-delivery-logo" src="${fedexLogo}" alt="FedEx"><span class="${prefix}-card-name">Free Home Delivery</span></div>
          <span class="${prefix}-card-price">Included</span>
        </div>
        <div role="button" tabindex="0" aria-pressed="${setup.selected}" class="${prefix}-card ${prefix}-delivery-card ${prefix}-delivery-setup ${setupSelectedClass}" data-${prefix}-action="setup" data-${prefix}-value="0">
          <div class="${prefix}-delivery-label"><img class="${prefix}-delivery-logo ${prefix}-setup-image" src="${setupImage}" alt="Mattress setup and removal"><span class="${prefix}-card-name">${escapeHtml(setup.name)}</span></div>
          <span class="${prefix}-card-price">${escapeHtml(setup.priceText)}</span>
        </div>`;
    }

    function getSummaryRowHtml(subtotal, summaryText) {
      var strikeTotal = formatMoney(subtotal.total + subtotal.saving);
      var savingHtml = "";
      var strikeHtml = "";
      if (subtotal.saving) {
        savingHtml = `<div class="${prefix}-savings">You save ${formatMoney(subtotal.saving)}</div>`;
        strikeHtml = `<span class="${prefix}-reference-price">${strikeTotal}</span>`;
      }
      return `<div class="${prefix}-summary-row">
          <div class="${prefix}-summary-left">
            <div class="${prefix}-summary-label">Your subtotal</div>
            <p class="${prefix}-summary-selection">${escapeHtml(summaryText)}</p>
          </div>
          <div class="${prefix}-summary-right">
            <div class="${prefix}-price-line">${strikeHtml}<span class="${prefix}-summary-price">${formatMoney(subtotal.total)}</span></div>
            ${savingHtml}
          </div>
        </div>`;
    }

    function getSummaryText(sizes, firmnessList, covers, accessories, setup) {
      var parts = [];
      var addOnCount = 0;
      sizes.forEach(function (size) {
        if (size.selected) parts.push(size.label);
      });
      firmnessList.forEach(function (firmness) {
        if (firmness.selected) parts.push(firmness.label);
      });
      covers.forEach(function (cover) {
        if (cover.selected) parts.push(cover.name);
      });
      accessories.forEach(function (accessory) {
        if (accessory.selected) addOnCount = addOnCount + 1;
      });
      if (setup.selected) addOnCount = addOnCount + 1;
      if (addOnCount > 0) parts.push(`${addOnCount} add-on${addOnCount === 1 ? "" : "s"}`);
      return parts.join(" · ");
    }

    function getTabsHtml(tabData) {
      var tabItems = [];
      var bulletItems = [];
      tabData.tabs.forEach(function (tab) {
        var activeClass = "";
        if (tab.active) activeClass = `${prefix}-tab-active`;
        tabItems.push(`<div role="button" tabindex="0" class="${prefix}-tab ${prefix}-tab-${tab.index} ${activeClass}" data-${prefix}-action="tab" data-${prefix}-value="${tab.index}">${escapeHtml(tab.label)}</div>`);
      });
      tabData.bullets.forEach(function (bullet, index) {
        bulletItems.push(`<li class="${prefix}-bullet ${prefix}-bullet-${index + 1}">${escapeHtml(bullet)}</li>`);
      });
      return `<div class="${prefix}-tabs">${tabItems.join("")}</div><ul class="${prefix}-bullets">${bulletItems.join("")}</ul>`;
    }

    function getPurchaseInfoHtml(financing, hsa) {
      var financingHtml = "";
      var hsaHtml = "";
      if (financing) {
        financingHtml = `<div class="${prefix}-benefit ${prefix}-benefit-financing"><span>Pay as little as <strong>${financing}</strong></span>${getInfoButtonHtml("financing", "0", "financing")}</div>`;
      }
      if (hsa.exists) {
        var logoHtml = "";
        if (hsa.logo) logoHtml = `<img class="${prefix}-hsa-logo" src="${hsa.logo}" alt="Truemed">`;
        hsaHtml = `<div class="${prefix}-benefit ${prefix}-benefit-hsa"><span><strong>HSA/FSA eligible</strong> with</span>${logoHtml}${getInfoButtonHtml("hsa", "0", "HSA/FSA eligibility")}</div>`;
      }
      return `<div class="${prefix}-purchase-info">${financingHtml}${hsaHtml}</div>`;
    }

    function getAvatarsHtml(avatars) {
      var items = [];
      avatars.forEach(function (avatar) {
        items.push(`<div role="button" tabindex="0" class="${prefix}-avatar ${prefix}-avatar-${avatar.index}" data-${prefix}-action="video" data-${prefix}-value="${avatar.index}" aria-label="Watch customer video ${avatar.index + 1}"><img src="${avatar.src}" alt="Customer video ${avatar.index + 1}"></div>`);
      });
      return `<div class="${prefix}-avatars">${items.join("")}</div>`;
    }

    function getPaymentLogosHtml(logos) {
      var items = [];
      logos.forEach(function (logo, index) {
        items.push(`<div class="${prefix}-payment-logo ${prefix}-payment-logo-${index + 1}"><img src="${logo.src}" alt="${escapeHtml(logo.alt)}"></div>`);
      });
      return `<div class="${prefix}-payment-logos">${items.join("")}</div>`;
    }

    function getBuyBoxHtml() {
      var sizes = readSizes();
      var firmnessList = readFirmness();
      var covers = readCovers();
      var accessories = readAccessories();
      var setup = readSetup();
      var subtotal = readSubtotal();
      var tabData = readTabs();
      var rating = readRating();
      var deliveryDate = readDeliveryDate();
      var title = cleanText(document.querySelector("#orderForm .order-form__title"));
      var shippingText = "365-night risk-free trial · Free shipping & returns";
      var deliveryHtml = "";
      var ratingHtml = "";
      var summaryText = getSummaryText(sizes, firmnessList, covers, accessories, setup);

      if (deliveryDate) deliveryHtml = `<p class="${prefix}-delivery-date">Order today, get it as early as <strong>${escapeHtml(deliveryDate)}</strong></p>`;
      if (rating.score) ratingHtml = `<span class="${prefix}-rating-copy">Rated <strong>${rating.score}</strong> from <strong>${rating.reviewCount}</strong> reviews</span>`;

      return `<div class="${prefix}-wrapper">
        <div class="${prefix}-main">
          <header class="${prefix}-header">
            <a class="${prefix}-rating" href="#shopify-section-testimonials"><span class="${prefix}-stars" aria-hidden="true">★★★★★</span>${ratingHtml}</a>
            <h2 class="${prefix}-title">${escapeHtml(title)}</h2>
            ${deliveryHtml}
            ${getTabsHtml(tabData)}
          </header>
          <section class="${prefix}-section ${prefix}-section-size">
            <div class="${prefix}-section-heading"><h3 class="${prefix}-section-title">Choose your size</h3><div role="button" tabindex="0" class="${prefix}-section-link ${prefix}-link-dimensions" data-${prefix}-action="dimensions" data-${prefix}-value="0">Dimensions &amp; weights</div></div>
            <div class="${prefix}-grid ${prefix}-grid-size">${getSizeCardsHtml(sizes)}</div>
            <p class="${prefix}-dimensions">${escapeHtml(readDimensions())}</p>
          </section>
          <section class="${prefix}-section ${prefix}-section-firmness">
            <div class="${prefix}-section-heading"><h3 class="${prefix}-section-title">Choose your firmness</h3><div role="button" tabindex="0" class="${prefix}-section-link ${prefix}-link-firmness" data-${prefix}-action="firmness-guide" data-${prefix}-value="0">Firmness guide</div></div>
            <div class="${prefix}-grid ${prefix}-grid-firmness">${getFirmnessCardsHtml(firmnessList)}</div>
          </section>
          <section class="${prefix}-section ${prefix}-section-cover">
            <div class="${prefix}-section-heading"><h3 class="${prefix}-section-title">Choose your cover</h3></div>
            <div class="${prefix}-stack">${getCoverCardsHtml(covers)}</div>
          </section>
          <section class="${prefix}-section ${prefix}-section-accessories">
            <div class="${prefix}-section-heading"><h3 class="${prefix}-section-title">Complete your bed <span class="${prefix}-optional">(optional)</span></h3></div>
            <div class="${prefix}-stack">${getAccessoryCardsHtml(accessories)}</div>
          </section>
          <section class="${prefix}-section ${prefix}-section-delivery">
            <div class="${prefix}-section-heading"><h3 class="${prefix}-section-title">Delivery &amp; setup</h3></div>
            <div class="${prefix}-stack">${getDeliveryCardsHtml(setup)}</div>
          </section>
          <section class="${prefix}-summary">
            ${getSummaryRowHtml(subtotal, summaryText)}
            ${getAvatarsHtml(readAvatars())}
            <div role="button" tabindex="0" class="${prefix}-cta" data-${prefix}-action="add-to-cart" data-${prefix}-value="0">${escapeHtml(readCtaText())}</div>
            <p class="${prefix}-shipping">${shippingText}</p>
            ${getPaymentLogosHtml(readPaymentLogos())}
            ${getPurchaseInfoHtml(readFinancing(), readHsa())}
          </section>
        </div>
      </div>`;
    }

    /* Variation functions: rendering */

    /* true only when the live form has finished loading its options and price */
    function isPageReady() {
      var sizeSelect = document.querySelector("#orderForm #size-select");
      var firmnessSelect = document.querySelector("#orderForm #firmness-select");
      var addButton = document.querySelector("#orderForm .order-form__add");
      if (!sizeSelect || !firmnessSelect || !addButton) return false;
      if (sizeSelect.options.length < 2 || firmnessSelect.options.length < 2) return false;
      if (readSubtotal().total <= 0) return false;
      if (readCovers().length === 0) return false;
      return true;
    }

    function renderBuyBox() {
      var container = document.querySelector(`.${prefix}-container`);
      if (!container) return;
      if (!isPageReady()) return;
      var html = getBuyBoxHtml();
      if (html === lastRenderedHtml) return;
      lastRenderedHtml = html;
      container.innerHTML = html;
      document.body.classList.add(`${prefix}-active`);
      updateStickyBar();
    }

    function insertBuyBox() {
      var originalForm = document.querySelector("#orderForm");
      if (!originalForm) return;
      if (document.querySelector(`.${prefix}-container`)) {
        renderBuyBox();
        return;
      }
      if (!isPageReady()) return;

      originalForm.insertAdjacentHTML("afterend", `<div class="${prefix}-container" data-${prefix}-region="buy-box"></div><div class="${prefix}-sticky" data-${prefix}-region="sticky"></div>`);
      renderBuyBox();
    }

    /* Variation functions: sticky subtotal bar */

    function updateStickyBar() {
      var sticky = document.querySelector(`.${prefix}-sticky`);
      var summaryRow = document.querySelector(`.${prefix}-container .${prefix}-summary-row`);
      var cta = document.querySelector(`.${prefix}-container .${prefix}-cta`);
      var container = document.querySelector(`.${prefix}-container`);
      if (!sticky || !summaryRow || !cta || !container) return;

      var rowBox = summaryRow.getBoundingClientRect();
      var containerBox = container.getBoundingClientRect();
      var ctaBox = cta.getBoundingClientRect();
      var isConfiguring = containerBox.top < window.innerHeight && containerBox.bottom > 0;
      var isCtaBelowScreen = ctaBox.top >= window.innerHeight;
      var rowHtml = summaryRow.outerHTML;
      var stickySource = rowHtml;

      if (sticky.getAttribute(`data-${prefix}-source`) !== stickySource) {
        sticky.innerHTML = `<div class="${prefix}-sticky-inner">${rowHtml}</div>`;
        sticky.setAttribute(`data-${prefix}-source`, stickySource);
      }

      var inner = sticky.querySelector(`.${prefix}-sticky-inner`);
      if (inner) {
        inner.style.setProperty("--cre-t-290-sticky-left", `${Math.max(0, rowBox.left)}px`);
        inner.style.setProperty("--cre-t-290-sticky-width", `${rowBox.width}px`);
      }

      if (isConfiguring && isCtaBelowScreen) {
        sticky.classList.add(`${prefix}-sticky-visible`);
        document.body.style.setProperty("--cre-t-290-sticky-height", `${sticky.offsetHeight}px`);
        document.body.classList.add(`${prefix}-sticky-on`);
      } else {
        sticky.classList.remove(`${prefix}-sticky-visible`);
        document.body.classList.remove(`${prefix}-sticky-on`);
      }
    }

    /* Variation functions: forwarding clicks to the live controls */

    function selectLiveOption(selector, value) {
      var select = document.querySelector(selector);
      if (!select) return;
      if (select.value === value) return;
      select.value = value;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }

    function clickLiveElement(selector) {
      var element = document.querySelector(selector);
      if (!element) return;
      element.click();
    }

    function chooseCover(coverId) {
      var checkbox = document.querySelector("#coolingCoverSelect");
      if (!checkbox) return;
      var wantsFrost = coverId === "frost";
      if (checkbox.checked === wantsFrost) return;
      checkbox.click();
    }

    function toggleAccessory(index) {
      var checkboxes = document.querySelectorAll("#orderForm .accessory-tray_item .add-to-accessory-cart");
      var checkbox = checkboxes[Number(index)];
      if (!checkbox) return;
      checkbox.click();
    }

    function openAccessoryModal(index) {
      var descriptions = document.querySelectorAll("#orderForm .accessory-tray_item .entry");
      var description = descriptions[Number(index)];
      if (!description) return;
      description.click();
    }

    function openTab(index) {
      var tabs = document.querySelectorAll("#orderForm .buybox-tabs .tabs__tab");
      var tab = tabs[Number(index)];
      if (!tab) return;
      tab.click();
    }

    function openVideo(index) {
      var videoButtons = document.querySelectorAll("#orderForm .buy-box-ucg-videos__buttons-container.desktop .buy-box-ucg-videos__button");
      if (window.innerWidth < tabletBreakpoint) {
        videoButtons = document.querySelectorAll(".order-form__wrapper .buy-box-ucg-videos__buttons-container.mobile .buy-box-ucg-videos__button");
      }
      var videoButton = videoButtons[Number(index)];
      if (!videoButton) return;
      videoButton.click();
    }

    function handleAction(action, value) {
      if (action === "size") selectLiveOption("#size-select", value);
      if (action === "firmness") selectLiveOption("#firmness-select", value);
      if (action === "cover") chooseCover(value);
      if (action === "accessory") toggleAccessory(value);
      if (action === "info-accessory") openAccessoryModal(value);
      if (action === "info-frost") clickLiveElement("#orderForm .order-form__cooling-cover-modal-trigger");
      if (action === "setup") clickLiveElement("#orderForm .order-form__loadup-button");
      if (action === "dimensions") clickLiveElement("#orderForm #dimensionsHelpLink");
      if (action === "firmness-guide") clickLiveElement('#orderForm a.order-form__option-note[href="#firmness"]');
      if (action === "financing") clickLiveElement("#orderForm .order-form__financing-boy-box-link");
      if (action === "hsa") clickLiveElement("#orderForm .cre-t-288-hsa-learn-more");
      if (action === "add-to-cart") clickLiveElement("#orderForm .order-form__add");
      if (action === "tab") openTab(value);
      if (action === "video") openVideo(value);
      renderBuyBox();
    }

    function onActionClick(event) {
      var element = event.target.closest(`[data-${prefix}-action]`);
      if (!element) return;
      handleAction(element.getAttribute(`data-${prefix}-action`), element.getAttribute(`data-${prefix}-value`));
    }

    function onActionKeydown(event) {
      if (event.key !== "Enter" && event.key !== " ") return;
      var element = event.target.closest(`[data-${prefix}-action]`);
      if (!element) return;
      event.preventDefault();
      handleAction(element.getAttribute(`data-${prefix}-action`), element.getAttribute(`data-${prefix}-value`));
    }

    function bindEvents() {
      if (window.cre_t_290_events_bound) return;
      window.cre_t_290_events_bound = true;

      document.addEventListener("click", function (event) {
        var element = event.target.closest(`.${prefix}-container [data-${prefix}-action], .${prefix}-sticky [data-${prefix}-action]`);
        if (!element) return;
        onActionClick(event);
      });
      document.addEventListener("keydown", function (event) {
        var element = event.target.closest(`.${prefix}-container [data-${prefix}-action], .${prefix}-sticky [data-${prefix}-action]`);
        if (!element) return;
        onActionKeydown(event);
      });
      window.addEventListener("scroll", debounce(updateStickyBar, 20), { passive: true });
      window.addEventListener("resize", debounce(updateStickyBar, 50));
    }

    function isOwnMutation(mutationList) {
      var index;
      for (index = 0; index < mutationList.length; index++) {
        var target = mutationList[index].target;
        var element = target.nodeType === 1 ? target : target.parentElement;
        if (!element) continue;
        if (!element.closest(`.${prefix}-container, .${prefix}-sticky`)) return false;
      }
      return true;
    }

    /* the site loads options, price and reviews late and may re-render the form: keep rendering until it settles */
    function watchLivePage() {
      if (window.cre_t_290_observer_bound) return;
      window.cre_t_290_observer_bound = true;

      var refresh = debounce(function () {
        insertBuyBox();
      }, 60);
      var observer = new MutationObserver(function (mutationList) {
        if (isOwnMutation(mutationList)) return;
        refresh();
      });
      observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["class", "value", "checked", "selected", "src"] });
      document.addEventListener("change", refresh, true);
    }

    /* Variation Init */
    function init() {
      bindEvents();
      watchLivePage();
      insertBuyBox();
    }

    /* Initialise variation */
    waitForElement("#orderForm #size-select", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test" + variation_name);
  }
})();
}}}],"traffic_allocation":50}]},{"id":"100351280","name":"Test #100351280","type":"a\/b","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100311051"],"site_area":null,"audiences":["10036200"],"goals":["100321041","100335212","100327778","100324238","100335213"],"integrations":[{"provider":"crazyegg","enabled":false},{"provider":"google_analytics","enabled":true,"type":"ga4","measurementId":"G-9VJKTBGESY"}],"variations":[{"id":"1003186382","name":"Var #1003186382","key":null,"status":"running","changes":[{"id":1003191009,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003191008,"type":"customCode","data":{"css":"html body.cre-t-287-control .cre-t-287-control-showroom-link {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  color: #ffffff;\n  font-size: 14px;\n  font-style: normal;\n  font-weight: 400;\n  order: 2;\n  text-align: center;\n  text-underline-offset: 2px;\n  line-height: 17px;\n}\n\nhtml body.cre-t-287-control .cre-t-287-control-bold-city {\n  color: #fff;\n  \/* font-family: Inter; *\/\n  font-style: normal;\n  font-weight: 600;\n  line-height: 17px;\n  display: flex;\n  align-items: center;\n}\n\nhtml body.cre-t-287-control .cre-t-287-control-store-link-container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  margin-top: 20px;\n  gap: 4px;\n  position: relative;\n}\n\nhtml body.cre-t-287-control .cre-t-287-control-image-wrapper {\n  width: 12px;\n  height: 15px;\n  cursor: pointer;\n}\n\nhtml body.cre-t-287-control img.cre-t-287-control-locationIcon {\n  width: 100%;\n}\n\nhtml body.cre-t-287-control .cre-t-287-control-store-link-wrapper::after {\n  content: \"\";\n  max-width: 220px;\n  width: 100%;\n  height: 1px;\n  display: flex;\n  flex-direction: row;\n  justify-content: center;\n  align-items: center;\n  margin: 24px auto 24px;\n  background: #1f2744;\n}\n\nhtml body.cre-t-287-control.cre-t-202 .cre-t-287-control-store-link-wrapper {\n  order: 2;\n  text-align: center;\n}\nhtml body.cre-t-287-control .cre-t-287-control-store-link-wrapper {\n  order: unset;\n  text-align: center;\n}\n\nhtml body.cre-t-287-control .cre-t-287-control-showroom-link:visited,\nhtml body.cre-t-287-control .cre-t-287-control-showroom-link:hover,\nhtml body.cre-t-287-control .cre-t-287-control-showroom-link:active {\n  color: #ffffff;\n}\n\nhtml body.cre-t-287-control.cre-t-202 .order-form__freeShipping::after {\n  content: unset;\n}\n\n\nhtml body.cre-t-287-control .order-form__freeShipping::after{\n    content:unset\n}\n\nhtml body.cre-t-287-control span.cre-t-287-control-icon-wrapper {\n  width: 15px;\n  height: auto;\n  display: flex;\n  padding-left: 4px;\n  padding-top: 2px;\n}\n\nhtml body.cre-t-287-control img.cre-t-287-control-arrowIcon {\n  width: 100%;\n}\n\nhtml body.cre-t-287-control a.cre-t-287-control-showroom-link {\n  position: relative;\n  z-index: 2;\n}\n\nhtml body.cre-t-287-control a.cre-t-287-control-showroom-link::after {\n  content: \"\";\n  position: absolute;\n  left: 15px;\n  right: 0;\n  bottom: 0px;\n  height: 1px;\n  background-color: #ffffff;\n  z-index: -1;\n  width: calc(100% - 15px);\n}","js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-287-control";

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


    function insertBefore(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (typeof html === "string") {
        element.insertAdjacentHTML("beforebegin", html);
      } else if (html && html.nodeType === 1) {
        element.insertAdjacentElement("beforebegin", html);
      }
    }


    function addClass(selector, className) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (element.classList) element.classList.add(className);
      else if (!element.className.match(new RegExp("\b" + className + "\b"))) {
        element.className += " " + className;
      }
    }


    function addStoreLink(city) {
      var freeShipping = document.querySelector(".order-form__payments-wrapper");
      if (!freeShipping) return;
      var alreadyExist= document.querySelector(".cre-t-287-control-store-link-wrapper")
      if(alreadyExist) return;

      var destination = `https://www.winkbeds.com/pages/store-locator?city=${encodeURIComponent(city)}&test=${encodeURIComponent(variation_name)}`;

      var storeHtml = `<div class="cre-t-287-control-store-link-wrapper"><div class="cre-t-287-control-store-link-container">
      <a class="cre-t-287-control-showroom-link" href="${destination}">
        <div class="cre-t-287-control-image-wrapper">
          <img src="https://v2.crocdn.com/Winkbed/test287/location.svg" class="cre-t-287-control-locationIcon" alt="locationIcon">
        </div>
        Try the WinkBed in <span class="cre-t-287-control-bold-city">${city} <span class="cre-t-287-control-icon-wrapper">
          <img src="https://v2.crocdn.com/Winkbed/test287/winArrow.svg" class="cre-t-287-control-arrowIcon" alt="arrowIcon">
        </span></span>
      </a>
      </div></div>`;

      insertBefore(freeShipping, storeHtml);
    }

    /* Variation Init */
    function init() {
      addClass('body', variation_name)
      var finalCityName = window.winkbedMatchedCity293;
      if (!finalCityName) return;

      addStoreLink(finalCityName); 

      if (debug) console.log(variation_name + " initialized");
    }
    /* Initialise variation */
    waitForElement(".order-form__payments-wrapper", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":50},{"id":"1003186383","name":"Var #1003186383","key":null,"status":"running","changes":[{"id":1003191005,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003191004,"type":"customCode","data":{"css":"html body.cre-t-293 .cre-t-293-showroom-link {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  color: #ffffff;\n  font-size: 14px;\n  font-style: normal;\n  font-weight: 400;\n  order: 2;\n  text-align: center;\n  text-underline-offset: 2px;\n  line-height: 17px;\n}\n\nhtml body.cre-t-293 .cre-t-293-bold-city {\n  color: #fff;\n  font-style: normal;\n  font-weight: 600;\n  line-height: 17px;\n  display: flex;\n  align-items: center;\n}\n\nhtml body.cre-t-293 .cre-t-293-store-link-container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  margin-top: 20px;\n  gap: 4px;\n  position: relative;\n}\n\nhtml body.cre-t-293 .cre-t-293-image-wrapper {\n  width: 13px;\n  height: 15px;\n  cursor: pointer;\n}\n\nhtml body.cre-t-293 img.cre-t-293-locationIcon {\n  width: 100%;\n}\n\nhtml body.cre-t-293 .cre-t-293-store-link-wrapper::after {\n  content: \"\";\n  max-width: 220px;\n  width: 100%;\n  height: 1px;\n  background: #1f2744;\n  display: flex;\n  flex-direction: row;\n  justify-content: center;\n  align-items: center;\n  margin: 24px auto 24px;\n}\n\nhtml body.cre-t-293 .cre-t-293-store-link-wrapper {\n  order: unset;\n  text-align: center;\n}\n\nhtml body.cre-t-293 .cre-t-293-showroom-link:visited,\nhtml body.cre-t-293 .cre-t-293-showroom-link:hover,\nhtml body.cre-t-293 .cre-t-293-showroom-link:active {\n  color: #ffffff;\n}\n\nhtml body.cre-t-293 .order-form__freeShipping::after {\n  content: unset;\n}\n\nhtml body.cre-t-293 span.cre-t-293-icon-wrapper {\n  width: 15px;\n  height: auto;\n  display: flex;\n  padding-left: 4px;\n  padding-top: 2px;\n}\n\nhtml body.cre-t-293 img.cre-t-293-arrowIcon {\n  width: 100%;\n}\n\nhtml body.cre-t-293 a.cre-t-293-showroom-link {\n  position: relative;\n  z-index: 2;\n}\n\nhtml body.cre-t-293 a.cre-t-293-showroom-link::after {\n  content: \"\";\n  position: absolute;\n  left: 15px;\n  right: 0;\n  bottom: 0;\n  height: 1px;\n  background-color: #ffffff;\n  z-index: -1;\n  width: calc(100% - 15px);\n}\n\nhtml body.cre-t-287.cre-t-293 .cre-t-287-store-link-wrapper {\n  display: none;\n}\n\n\/* long display name: keep on one line and truncate with ellipsis *\/\nhtml body.cre-t-293 .cre-t-293-store-link-container {\n  padding: 0 10px;\n}\n\nhtml body.cre-t-293 a.cre-t-293-showroom-link {\n  max-width: 100%;\n  min-width: 0;\n  white-space: nowrap;\n}\n\nhtml body.cre-t-293 .cre-t-293-bold-city {\n  min-width: 0;\n}\n\nhtml body.cre-t-293 .cre-t-293-store-name {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  margin-left: 3px;\n}\n\nhtml body.cre-t-293 span.cre-t-293-displayText {\n  font-weight: 400;\n}\n\nhtml body.cre-t-293.cre-t-293-mac span.cre-t-293-displayText {\n  position: relative;\n  top: -1px;\n}\n\nhtml body.cre-t-293 span.cre-t-293-icon-wrapper {\n  flex-shrink: 0;\n}\n\nhtml body.cre-t-293 .cre-t-293-image-wrapper {\n  flex-shrink: 0;\n  min-width: 12px;\n}","js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-293";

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


    function insertBefore(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (typeof html === "string") {
        element.insertAdjacentHTML("beforebegin", html);
      } else if (html && html.nodeType === 1) {
        element.insertAdjacentElement("beforebegin", html);
      }
    }

    function addClass(selector, className) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (element.classList) element.classList.add(className);
      else if (!element.className.match(new RegExp("\\b" + className + "\\b"))) {
        element.className += " " + className;
      }
    }

    function isBenefitsTabActive() {
      var activeTab = document.querySelector(".buybox-tabs .tabs__tab.current");
      return !!activeTab && activeTab.textContent.toLowerCase().includes("benefit");
    }

    /* Idempotent: adds the bullet only on the Benefits tab, removes it elsewhere */
    function syncNationwideBullet() {
      var existing = document.querySelector(".cre-t-293-nationwide-bullet");
      if (!isBenefitsTabActive()) {
        if (existing) existing.remove();
        return;
      }
      var benefitsList = document.querySelector(".buybox-tabs-panel ul");
      if (!benefitsList) return;
      if (existing && existing.parentNode === benefitsList) {
        if (benefitsList.lastElementChild !== existing) benefitsList.appendChild(existing);
        return;
      }
      if (existing) existing.remove();

      var li = document.createElement("li");
      li.className = "cre-t-293-nationwide-bullet";
      li.textContent = "Available to try at 150+ stores nationwide";
      benefitsList.appendChild(li);
    }

    function addNationwideBullet() {
      syncNationwideBullet();
      var panel = document.querySelector(".buybox-tabs-panel");
      if (!panel || panel.getAttribute("data-cre-t-293-observed")) return;
      panel.setAttribute("data-cre-t-293-observed", "1");
      var panelObserver = new MutationObserver(syncNationwideBullet);
      panelObserver.observe(panel, { childList: true, subtree: true });
    }

    function addStoreLink(store) {
      var freeShipping = document.querySelector(".order-form__payments-wrapper");
      if (!freeShipping) return;
      var alreadyExist = document.querySelector(".cre-t-293-store-link-wrapper");
      if (alreadyExist) return;

      var city = store.city;
      var labelText = store.count > 1
        ? store.count + " stores in " + city
        : store.displayName + ", " + city;

      var destination = "https://www.winkbeds.com/pages/store-locator?city=" +
        encodeURIComponent(city) + "&test=" + encodeURIComponent(variation_name);

      var storeHtml = `<div class="cre-t-293-store-link-wrapper"><div class="cre-t-293-store-link-container">
      <a class="cre-t-293-showroom-link" href="${destination}" title="${labelText}">
        <div class="cre-t-293-image-wrapper">
          <img src="https://v2.crocdn.com/Winkbed/WIN293/location_293.svg" class="cre-t-293-locationIcon" alt="locationIcon">
        </div>
        <span class="cre-t-293-bold-city">
        <span class="cre-t-293-displayText">On display at</span>
         <span class="cre-t-293-store-name">${labelText}</span> <span class="cre-t-293-icon-wrapper">
          <img src="https://v2.crocdn.com/Winkbed/WIN293/winArrow_293.svg" class="cre-t-293-arrowIcon" alt="arrowIcon">
        </span></span>
      </a>
      </div></div>`;

      insertBefore(freeShipping, storeHtml);
    }

    /* Variation Init */
    function init() {
      addClass("body", variation_name);
      
      if (/Macintosh|Mac OS/i.test(navigator.userAgent)) {
        addClass("body", variation_name + "-mac");
      }

      var matchedStore = window.winkbedMatchedStore293;
      if (!matchedStore && window.winkbedMatchedCity293) {
        matchedStore = { city: window.winkbedMatchedCity293, count: 1, displayName: "" };
      }
      if (!matchedStore) return;

      waitForElement(".buybox-tabs .tabs__tab.current", addNationwideBullet, 25, 25000);
      addStoreLink(matchedStore);

      if (debug) console.log(variation_name + " initialized", matchedStore);
    }

    /* Initialise variation */
    waitForElement(".order-form__payments-wrapper", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":50}]},{"id":"100351281","name":"Test #100351281","type":"deploy","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100311052"],"site_area":null,"audiences":["10036200"],"goals":[],"integrations":[{"provider":"crazyegg","enabled":false},{"provider":"google_analytics","enabled":true,"type":"ga4","measurementId":"G-9VJKTBGESY"}],"variations":[{"id":"1003186384","name":"Var #1003186384","key":null,"status":"running","changes":[{"id":1003191007,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003191006,"type":"customCode","data":{"css":"","js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-293-deploy";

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

    function getQueryParam(name) {
      var params = new URLSearchParams(window.location.search);
      return params.get(name);
    }

    function fillStockistSearch() {
      var test = getQueryParam("test");
      var city = getQueryParam("city");
      if (!test || !city) return;

      var filled = false;
      var cre293Interval;

      function fill() {
        var input = document.querySelector(".stockist-search-field");
        if (filled || !input) return;
        filled = true;
        clearInterval(cre293Interval);
        input.value = city;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        var searchButton = document.querySelector(".stockist-search-button button");
        if (searchButton) searchButton.click();
      }

      waitForElement(".stockist-search-field", fill);

      /* force interval as a backup in case waitForElement misses it (slow net) */
      cre293Interval = setInterval(fill, 100);
      setTimeout(function () {
        clearInterval(cre293Interval);
      }, 250000);
    }

    /* Variation Init */
    function init() {
      fillStockistSearch();
      if (debug) console.log(variation_name + " initialized");
    }

    /* Initialise variation */
    waitForElement("body", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":100}]},{"id":"100351337","name":"Test #100351337","type":"a\/b","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100311105"],"site_area":null,"audiences":["10036222"],"goals":["100321041","100335258","100335259","100324238","100327778"],"integrations":[{"provider":"crazyegg","enabled":false},{"provider":"google_analytics","enabled":true,"type":"ga4","measurementId":"G-9VJKTBGESY"}],"variations":[{"id":"1003186529","name":"Var #1003186529","key":null,"status":"running","changes":[{"id":1003191223,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003191222,"type":"customCode","data":{"css":"html body.cre-t-295-modal-open main.main,\nhtml body.cre-t-295-modal-open header.site-header,\nhtml body.cre-t-295-modal-open .desktop-promo-container {\n    filter: blur(5px);\n}\n\nhtml body .cre-t-295-modal-overlay {\n    position: fixed;\n    top: 0 !important;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    \/* background-color: rgb(0 0 0 \/ 60%); *\/\n    background: rgba(133, 130, 130, 0.6);\n    z-index: 2147483649 !important;\n}\n\nhtml body .cre-t-295-modal-container {\n    position: fixed;\n    top: 50%;\n    left: 50%;\n    transform: translate(-50%, -50%);\n    padding: 0;\n    z-index: 2147483650 !important;\n    text-align: center;\n    max-width: 674px;\n    width: calc(100% - 30px);\n    overflow: hidden;\n    transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);\n}\n\nhtml body.cre-t-295-modal-open .cre-t-295-modal-overlay {\n    display: block !important;\n}\n\nhtml body.cre-t-295-modal-open .cre-t-295-modal-container {\n    display: block !important;\n}\n\nhtml body .cre-t-295-modal-wrapper {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex-direction: column;\n    padding: 72px 25px 82px;\n    position: relative;\n    border-radius: 12px;\n    background: linear-gradient(180deg, #e8f1f5 0%, #eef5f7 50%, #f3f7f8 100%);\n    box-shadow:\n        0 20px 24px -4px rgba(16, 24, 40, 0.08),\n        0 8px 8px -4px rgba(16, 24, 40, 0.03);\n}\n\nhtml body .cre-t-295-modal-close {\n    width: 25px;\n    height: 25px;\n    min-width: 25px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    position: absolute;\n    right: 25px;\n    top: 24px;\n    cursor: pointer;\n}\n\nhtml body .cre-t-295-content {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex-direction: column;\n    max-width: 500px;\n    width: 100%;\n}\n\nhtml body .cre-t-295-content-wrap {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex-direction: column;\n    width: 100%;\n}\n\nhtml body .cre-t-295-eyebrow {\n    color: #000;\n    text-align: center;\n    font-family: inherit;\n    font-size: 18px;\n    font-style: normal;\n    font-weight: 700;\n    line-height: 37px;\n}\n\nhtml body .cre-t-295-title {\n    color: #000;\n    text-align: center;\n    font-family: inherit;\n    font-size: 31px;\n    font-style: normal;\n    font-weight: 700;\n    line-height: 40px;\n    margin-bottom: 19px;\n    max-width: 450px;\n}\n\nhtml body .cre-t-295-description {\n    color: #000;\n    text-align: center;\n    font-family: inherit;\n    font-size: 15px;\n    font-style: normal;\n    font-weight: 400;\n    line-height: 24px;\n    margin-bottom: 23px;\n    max-width: 450px;\n}\n\nhtml body .cre-t-295-description__bold {\n    font-weight: 700;\n}\n\nhtml body .cre-t-295-price-line {\n    color: #000;\n    font-family: inherit;\n    font-size: 19px;\n    font-style: normal;\n    font-weight: 700;\n    line-height: 24px;\n    margin-bottom: 35px;\n}\n\nhtml body .cre-t-295-price-line__strike {\n    text-decoration-line: line-through;\n}\n\nhtml body .cre-t-295-cta {\n    position: relative;\n    overflow: hidden;\n    display: flex;\n    width: 100%;\n    min-height: 61px;\n    padding: 17px 25px;\n    justify-content: center;\n    align-items: center;\n    gap: 7px;\n    border-radius: 8px;\n    background: #fe5f4c;\n    cursor: pointer;\n    transition:\n        background 0.6s cubic-bezier(0.165, 0.84, 0.44, 1),\n        color 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);\n}\n\nhtml body .cre-t-295-cta-text {\n    color: #fff;\n    text-align: center;\n    font-family: inherit;\n    font-size: 15px;\n    font-style: normal;\n    font-weight: 700;\n    line-height: normal;\n    letter-spacing: 0.6px;\n    transition:\n        background 0.6s cubic-bezier(0.165, 0.84, 0.44, 1),\n        color 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);\n}\n\nhtml body .cre-t-295-cta:hover {\n    background: #ce4b3c;\n    color: #fff;\n}\n\nhtml body .cre-t-295-cta:hover .cre-t-295-cta-text {\n    color: #fff;\n}\n\nhtml body .cre-t-295-snow-bg {\n    position: absolute;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    pointer-events: none;\n}\n\nhtml body .cre-t-295-snow-bg.cre-t-295-snow-top-left {\n    left: 10px;\n    top: 67px;\n    width: 28px;\n    min-width: 28px;\n    height: 30px;\n}\n\nhtml body .cre-t-295-snow-bg.cre-t-295-snow-top-large {\n    left: 45px;\n    top: 0;\n}\n\nhtml body .cre-t-295-snow-bg.cre-t-295-snow-top-right {\n    left: 140px;\n    top: 13px;\n    width: 45px;\n    min-width: 45px;\n    height: 48px;\n}\n\nhtml body .cre-t-295-snow-bg.cre-t-295-snow-bottom-large {\n    right: 37px;\n    bottom: 0;\n}\n\nhtml body .cre-t-295-snow-bg.cre-t-295-snow-bottom-right {\n    right: 11px;\n    bottom: 48px;\n    width: 28px;\n    min-width: 28px;\n    height: 30px;\n}\n\nhtml body .cre-t-295-snow-bg img {\n    width: 100%;\n    height: 100%;\n    -o-object-fit: contain;\n    object-fit: contain;\n}\n\n@media (max-width: 767px) {\n    html body .cre-t-295-title {\n        max-width: 500px;\n        font-size: 28px;\n        line-height: 34px;\n    }\n\n    html body .cre-t-295-cta {\n        padding: 12px;\n    }\n}\n\n\/* -------------------------------------------------------------- *\/\n\/* -------------------------------------------------------------- *\/\n\n@media (max-height: 550px) and (min-width: 768px) {\n    html body .cre-t-295-modal-container {\n        transform: translate(-50%, -50%) scale(0.9);\n    }\n}\n\n@media (max-height: 490px) and (min-width: 768px) {\n    html body .cre-t-295-modal-container {\n        transform: translate(-50%, -50%) scale(0.8);\n    }\n}\n\n@media (max-height: 435px) and (min-width: 768px) {\n    html body .cre-t-295-modal-container {\n        transform: translate(-50%, -50%) scale(0.7);\n    }\n}\n\n@media (max-height: 385px) and (min-width: 768px) {\n    html body .cre-t-295-modal-container {\n        transform: translate(-50%, -50%);\n        overflow: auto;\n        height: 90vh;\n    }\n}\n\n\/* -------------------------------------------------------------- *\/\n\/* -------------------------------------------------------------- *\/\n\n@media (max-height: 640px) and (max-width: 768px) {\n    html body .cre-t-295-modal-container {\n        transform: translate(-50%, -50%) scale(0.9);\n    }\n}\n\n@media (max-height: 570px) and (max-width: 768px) {\n    html body .cre-t-295-modal-container {\n        transform: translate(-50%, -50%) scale(0.8);\n    }\n}\n\n@media (max-height: 510px) and (max-width: 768px) {\n    html body .cre-t-295-modal-container {\n        transform: translate(-50%, -50%) scale(0.7);\n    }\n}\n\n@media (max-height: 450px) and (max-width: 768px) {\n    html body .cre-t-295-modal-container {\n        transform: translate(-50%, -50%);\n        overflow: auto;\n        height: 90vh;\n    }\n}\n\n\/* -------------------------------------------------------------- *\/\n\/* -------------------------------------------------------------- *\/\nhtml body .cre-t-295-spinner {\n    display: none;\n    width: 16px;\n    height: 16px;\n    border: 4px solid white;\n    border-top: 4px solid transparent;\n    border-radius: 50%;\n    animation: spin 1s linear infinite;\n}\n\nhtml body.cre-t-295-cta-clicked .cre-t-295-cta-text {\n    display: none;\n}\n\nhtml body.cre-t-295-cta-clicked .cre-t-295-spinner {\n    display: block;\n}\n\n@keyframes spin {\n    0% {\n        transform: rotate(0deg);\n    }\n\n    100% {\n        transform: rotate(360deg);\n    }\n}","js":function(convertContext){ 
(function () {
  try {
    var debug = 1;
    var variation_name = "cre-t-295-control";
    var GOAL_MODAL_FIRE = "100335258"; // WIN295 - Modal Fires
    var GOAL_CTA_CLICK = "100335259"; // WIN295 - Clicks on Modal CTA
    var DISCOUNT_URL = "https://www.winkbeds.com/discount/FROST8UYR31?redirect=/checkout";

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

    function insertBeforeEnd(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (typeof html === "string") {
        element.insertAdjacentHTML("beforeend", html);
      } else if (html && html.nodeType === 1) {
        element.insertAdjacentElement("beforeend", html);
      }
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

    async function upgradeWinkbedToFrostCooling() {
      const cart = await fetch("/cart.js").then((res) => res.json());
      const winkbedItems = cart.items.filter((item) => item.title.toLowerCase().includes("winkbed"));
      if (winkbedItems.length !== 1) {
        console.warn(`Found ${winkbedItems.length} WinkBed item(s) in cart. Aborting.`);
        return;
      }

      const item = winkbedItems[0];
      const firmnessMap = { softer: "Softer", "luxury firm": "Luxury Firm", firmer: "Firmer", plus: "Plus" };
      const titleLower = item.product_title.toLowerCase();
      const firmnessKey = Object.keys(firmnessMap).find((k) => titleLower.includes(k));
      if (!firmnessKey) {
        console.error("Could not determine firmness from product title:", item.product_title);
        return;
      }
      const firmness = firmnessMap[firmnessKey];
      const baseSize = item.variant_title.replace(/\s*with\s*frost\s*cooling\s*cover\s*$/i, "").trim();
      const quantity = item.quantity;

      await fetch("/cart/change.js", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.key, quantity: 0 }),
      }).then((res) => res.json());

      const { products } = await fetch("/products.json?limit=150", {
        credentials: "include",
        headers: { "Content-Type": "application/json", "X-Requested-With": "xmlhttprequest" },
        method: "GET",
      }).then((res) => res.json());

      const firmnessSlug = firmness.replace(/\s+/g, "-").toLowerCase();
      const product = products.find((p) => p.handle.toLowerCase().includes(firmnessSlug) && p.handle.toLowerCase().includes("winkbed"));
      if (!product) {
        console.error(`Could not find product for firmness "${firmness}". Cart is now missing this mattress.`);
        return;
      }

      const targetSize = `${baseSize} with Frost Cooling Cover`;
      const targetVariant = product.variants.find((v) => v.title.toLowerCase() === targetSize.toLowerCase());
      if (!targetVariant) {
        console.error(`Could not find variant "${targetSize}" on product "${product.handle}".`);
        return;
      }

      return await fetch("/cart/add.js", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: [{ id: targetVariant.id, quantity }] }),
      }).then((res) => res.json());
    }

    function modalInsertion() {
      var modalHtml = `
        <div class="cre-t-295-modal-overlay" role="dialog" aria-label="Free limited-time offer" style="display: none;"></div>
        <div class="cre-t-295-modal-container" role="dialog" aria-label="Free limited-time offer" style="display: none;">
          <div class="cre-t-295-modal-wrapper">
            <div class="cre-t-295-snow-bg cre-t-295-snow-top-left"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowTopLeft.svg" alt="Snowflake decoration1" /></div>
            <div class="cre-t-295-snow-bg cre-t-295-snow-top-large"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowTopLarge.svg" alt="Snowflake decoration2" /></div>
            <div class="cre-t-295-snow-bg cre-t-295-snow-top-right"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowTopRight.svg" alt="Snowflake decoration3" /></div>
            <div class="cre-t-295-snow-bg cre-t-295-snow-bottom-large"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowBottomLarge.svg" alt="Snowflake decoration4" /></div>
            <div class="cre-t-295-snow-bg cre-t-295-snow-bottom-right"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowBottomRight.svg" alt="Snowflake decoration5" /></div>
            <div class="cre-t-295-modal-close" role="button" tabindex="0"><img src="https://v2.crocdn.com/Winkbed/WIN257/Close.svg" alt="Close" /></div>
            <div class="cre-t-295-content">
              <div class="cre-t-295-content-wrap">
                <div class="cre-t-295-eyebrow" role="text">FREE LIMITED-TIME OFFER</div>
                <div class="cre-t-295-title" role="heading">We'll upgrade your mattress with Frost&trade; Cooling Fabric Free</div>
                <div class="cre-t-295-description" role="text">Complete your order today and we'll upgrade your mattress with our premium cooling fabric, designed to <span class="cre-t-295-description__bold">sleep up to 20% cooler</span> with advanced cooling fibers sewn directly into the cover.</div>
                <div class="cre-t-295-price-line" role="text">Regularly <span class="cre-t-295-price-line__strike">$125</span>. Yours free. Ends tonight at 11:59 PM.</div>
                <div class="cre-t-295-cta" role="button" tabindex="0">
                  <div class="cre-t-295-cta-text">UPGRADE MY MATTRESS FOR FREE</div>
                  <div class="cre-t-295-spinner"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      if (!document.querySelector(".cre-t-295-modal-overlay")) {
        insertBeforeEnd("body", modalHtml);
        window._conv_q = window._conv_q || [];
        _conv_q.push(["triggerConversion", GOAL_MODAL_FIRE]);
      }
    }

    function eventHandler() {
      live(".cre-t-295-modal-close", "click", function () {
        document.body.classList.remove("cre-t-295-modal-open");
      });
      live(".cre-t-295-modal-overlay", "click", function () {
        document.body.classList.remove("cre-t-295-modal-open");
      });
      live(".cre-t-295-cta", "click", async function () {
        document.body.classList.add("cre-t-295-cta-clicked");
        window._conv_q = window._conv_q || [];
        _conv_q.push(["triggerConversion", GOAL_CTA_CLICK]);
        await upgradeWinkbedToFrostCooling();
        window.location.href = DISCOUNT_URL;
      });
    }

    function showModal() {
      if (document.body.classList.contains(variation_name)) return;
      document.body.classList.add(variation_name);
      document.body.classList.add("cre-t-295-modal-open");
      modalInsertion();

      if (!window.cre295ControlEventHandler) {
        window.cre295ControlEventHandler = true;
        eventHandler();
      }
      if (window.CRE295_helpers.cameFromCheckout()) window.CRE295_helpers.removeCheckoutCookie();
    }

    function init() {
      console.log("Control Started WIN295");
      waitForHelpers(function () {
        // Only on the page load where activation just fired, never from a stale cookie
        if (!window.experiment295AlreadyActivated) return;
        if (window.CRE295_helpers.getActiveCohort() !== "1") return;
        showModal();
        console.log("Control showModal Started WIN295");
      });
    }

    waitForElement("body", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":50},{"id":"1003186530","name":"Var #1003186530","key":null,"status":"running","changes":[{"id":1003191217,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003191216,"type":"customCode","data":{"css":"html body.cre-t-295-modal-open main.main,\nhtml body.cre-t-295-modal-open header.site-header,\nhtml body.cre-t-295-modal-open .desktop-promo-container {\n    filter: blur(5px);\n}\n\nhtml body .cre-t-295-modal-overlay {\n    position: fixed;\n    top: 0 !important;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    \/* background-color: rgb(0 0 0 \/ 60%); *\/\n    background: rgba(133, 130, 130, 0.6);\n    z-index: 2147483649 !important;\n}\n\nhtml body .cre-t-295-modal-container {\n    position: fixed;\n    top: 50%;\n    left: 50%;\n    transform: translate(-50%, -50%);\n    padding: 0;\n    z-index: 2147483650 !important;\n    text-align: center;\n    max-width: 674px;\n    width: calc(100% - 30px);\n    overflow: hidden;\n    transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);\n}\n\nhtml body.cre-t-295-modal-open .cre-t-295-modal-overlay {\n    display: block !important;\n}\n\nhtml body.cre-t-295-modal-open .cre-t-295-modal-container {\n    display: block !important;\n}\n\nhtml body .cre-t-295-modal-wrapper {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex-direction: column;\n    padding: 72px 25px 82px;\n    position: relative;\n    border-radius: 12px;\n    background: linear-gradient(180deg, #e8f1f5 0%, #eef5f7 50%, #f3f7f8 100%);\n    box-shadow:\n        0 20px 24px -4px rgba(16, 24, 40, 0.08),\n        0 8px 8px -4px rgba(16, 24, 40, 0.03);\n}\n\nhtml body .cre-t-295-modal-close {\n    width: 25px;\n    height: 25px;\n    min-width: 25px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    position: absolute;\n    right: 25px;\n    top: 24px;\n    cursor: pointer;\n}\n\nhtml body .cre-t-295-content {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex-direction: column;\n    max-width: 500px;\n    width: 100%;\n}\n\nhtml body .cre-t-295-content-wrap {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex-direction: column;\n    width: 100%;\n}\n\nhtml body .cre-t-295-eyebrow {\n    color: #000;\n    text-align: center;\n    font-family: inherit;\n    font-size: 18px;\n    font-style: normal;\n    font-weight: 700;\n    line-height: 37px;\n}\n\nhtml body .cre-t-295-title {\n    color: #000;\n    text-align: center;\n    font-family: inherit;\n    font-size: 31px;\n    font-style: normal;\n    font-weight: 700;\n    line-height: 40px;\n    margin-bottom: 19px;\n    max-width: 450px;\n}\n\nhtml body .cre-t-295-description {\n    color: #000;\n    text-align: center;\n    font-family: inherit;\n    font-size: 15px;\n    font-style: normal;\n    font-weight: 400;\n    line-height: 24px;\n    margin-bottom: 23px;\n    max-width: 450px;\n}\n\nhtml body .cre-t-295-description__bold {\n    font-weight: 700;\n}\n\nhtml body .cre-t-295-price-line {\n    color: #000;\n    font-family: inherit;\n    font-size: 19px;\n    font-style: normal;\n    font-weight: 700;\n    line-height: 24px;\n    margin-bottom: 35px;\n}\n\nhtml body .cre-t-295-price-line__strike {\n    text-decoration-line: line-through;\n}\n\nhtml body .cre-t-295-cta {\n    position: relative;\n    overflow: hidden;\n    display: flex;\n    width: 100%;\n    min-height: 61px;\n    padding: 17px 25px;\n    justify-content: center;\n    align-items: center;\n    gap: 7px;\n    border-radius: 8px;\n    background: #fe5f4c;\n    cursor: pointer;\n    transition:\n        background 0.6s cubic-bezier(0.165, 0.84, 0.44, 1),\n        color 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);\n}\n\nhtml body .cre-t-295-cta-text {\n    color: #fff;\n    text-align: center;\n    font-family: inherit;\n    font-size: 15px;\n    font-style: normal;\n    font-weight: 700;\n    line-height: normal;\n    letter-spacing: 0.6px;\n    transition:\n        background 0.6s cubic-bezier(0.165, 0.84, 0.44, 1),\n        color 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);\n}\n\nhtml body .cre-t-295-cta:hover {\n    background: #ce4b3c;\n    color: #fff;\n}\n\nhtml body .cre-t-295-cta:hover .cre-t-295-cta-text {\n    color: #fff;\n}\n\nhtml body .cre-t-295-snow-bg {\n    position: absolute;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    pointer-events: none;\n}\n\nhtml body .cre-t-295-snow-bg.cre-t-295-snow-top-left {\n    left: 10px;\n    top: 67px;\n    width: 28px;\n    min-width: 28px;\n    height: 30px;\n}\n\nhtml body .cre-t-295-snow-bg.cre-t-295-snow-top-large {\n    left: 45px;\n    top: 0;\n}\n\nhtml body .cre-t-295-snow-bg.cre-t-295-snow-top-right {\n    left: 140px;\n    top: 13px;\n    width: 45px;\n    min-width: 45px;\n    height: 48px;\n}\n\nhtml body .cre-t-295-snow-bg.cre-t-295-snow-bottom-large {\n    right: 37px;\n    bottom: 0;\n}\n\nhtml body .cre-t-295-snow-bg.cre-t-295-snow-bottom-right {\n    right: 11px;\n    bottom: 48px;\n    width: 28px;\n    min-width: 28px;\n    height: 30px;\n}\n\nhtml body .cre-t-295-snow-bg img {\n    width: 100%;\n    height: 100%;\n    -o-object-fit: contain;\n    object-fit: contain;\n}\n\n@media (max-width: 767px) {\n    html body .cre-t-295-title {\n        max-width: 500px;\n        font-size: 28px;\n        line-height: 34px;\n    }\n\n    html body .cre-t-295-cta {\n        padding: 12px;\n    }\n}\n\n\/* -------------------------------------------------------------- *\/\n\/* -------------------------------------------------------------- *\/\n\n@media (max-height: 550px) and (min-width: 768px) {\n    html body .cre-t-295-modal-container {\n        transform: translate(-50%, -50%) scale(0.9);\n    }\n}\n\n@media (max-height: 490px) and (min-width: 768px) {\n    html body .cre-t-295-modal-container {\n        transform: translate(-50%, -50%) scale(0.8);\n    }\n}\n\n@media (max-height: 435px) and (min-width: 768px) {\n    html body .cre-t-295-modal-container {\n        transform: translate(-50%, -50%) scale(0.7);\n    }\n}\n\n@media (max-height: 385px) and (min-width: 768px) {\n    html body .cre-t-295-modal-container {\n        transform: translate(-50%, -50%);\n        overflow: auto;\n        height: 90vh;\n    }\n}\n\n\/* -------------------------------------------------------------- *\/\n\/* -------------------------------------------------------------- *\/\n\n@media (max-height: 640px) and (max-width: 768px) {\n    html body .cre-t-295-modal-container {\n        transform: translate(-50%, -50%) scale(0.9);\n    }\n}\n\n@media (max-height: 570px) and (max-width: 768px) {\n    html body .cre-t-295-modal-container {\n        transform: translate(-50%, -50%) scale(0.8);\n    }\n}\n\n@media (max-height: 510px) and (max-width: 768px) {\n    html body .cre-t-295-modal-container {\n        transform: translate(-50%, -50%) scale(0.7);\n    }\n}\n\n@media (max-height: 450px) and (max-width: 768px) {\n    html body .cre-t-295-modal-container {\n        transform: translate(-50%, -50%);\n        overflow: auto;\n        height: 90vh;\n    }\n}\n\n\/* -------------------------------------------------------------- *\/\n\/* -------------------------------------------------------------- *\/\nhtml body .cre-t-295-spinner {\n    display: none;\n    width: 16px;\n    height: 16px;\n    border: 4px solid white;\n    border-top: 4px solid transparent;\n    border-radius: 50%;\n    animation: spin 1s linear infinite;\n}\n\nhtml body.cre-t-295-cta-clicked .cre-t-295-cta-text {\n    display: none;\n}\n\nhtml body.cre-t-295-cta-clicked .cre-t-295-spinner {\n    display: block;\n}\n\n@keyframes spin {\n    0% {\n        transform: rotate(0deg);\n    }\n\n    100% {\n        transform: rotate(360deg);\n    }\n}","js":function(convertContext){ 
(function () {
  try {
    var debug = 1;
    var variation_name = "cre-t-295-variation";
    var GOAL_MODAL_FIRE = "100335258"; // WIN295 - Modal Fires
    var GOAL_CTA_CLICK = "100335259"; // WIN295 - Clicks on Modal CTA
    var DISCOUNT_URL = "https://www.winkbeds.com/discount/FROST8UYR31?redirect=/checkout";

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

    function insertBeforeEnd(selector, html) {
      var element = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!element) return;
      if (typeof html === "string") {
        element.insertAdjacentHTML("beforeend", html);
      } else if (html && html.nodeType === 1) {
        element.insertAdjacentElement("beforeend", html);
      }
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

    async function upgradeWinkbedToFrostCooling() {
      const cart = await fetch("/cart.js").then((res) => res.json());
      const winkbedItems = cart.items.filter((item) => item.title.toLowerCase().includes("winkbed"));
      if (winkbedItems.length !== 1) {
        console.warn(`Found ${winkbedItems.length} WinkBed item(s) in cart. Aborting.`);
        return;
      }

      const item = winkbedItems[0];
      const firmnessMap = { softer: "Softer", "luxury firm": "Luxury Firm", firmer: "Firmer", plus: "Plus" };
      const titleLower = item.product_title.toLowerCase();
      const firmnessKey = Object.keys(firmnessMap).find((k) => titleLower.includes(k));
      if (!firmnessKey) {
        console.error("Could not determine firmness from product title:", item.product_title);
        return;
      }
      const firmness = firmnessMap[firmnessKey];
      const baseSize = item.variant_title.replace(/\s*with\s*frost\s*cooling\s*cover\s*$/i, "").trim();
      const quantity = item.quantity;

      await fetch("/cart/change.js", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.key, quantity: 0 }),
      }).then((res) => res.json());

      const { products } = await fetch("/products.json?limit=150", {
        credentials: "include",
        headers: { "Content-Type": "application/json", "X-Requested-With": "xmlhttprequest" },
        method: "GET",
      }).then((res) => res.json());

      const firmnessSlug = firmness.replace(/\s+/g, "-").toLowerCase();
      const product = products.find((p) => p.handle.toLowerCase().includes(firmnessSlug) && p.handle.toLowerCase().includes("winkbed"));
      if (!product) {
        console.error(`Could not find product for firmness "${firmness}". Cart is now missing this mattress.`);
        return;
      }

      const targetSize = `${baseSize} with Frost Cooling Cover`;
      const targetVariant = product.variants.find((v) => v.title.toLowerCase() === targetSize.toLowerCase());
      if (!targetVariant) {
        console.error(`Could not find variant "${targetSize}" on product "${product.handle}".`);
        return;
      }

      return await fetch("/cart/add.js", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: [{ id: targetVariant.id, quantity }] }),
      }).then((res) => res.json());
    }

    function modalInsertion() {
      var modalHtml = `
        <div class="cre-t-295-modal-overlay" role="dialog" aria-label="Free limited-time offer" style="display: none;"></div>
        <div class="cre-t-295-modal-container" role="dialog" aria-label="Free limited-time offer" style="display: none;">
          <div class="cre-t-295-modal-wrapper">
            <div class="cre-t-295-snow-bg cre-t-295-snow-top-left"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowTopLeft.svg" alt="Snowflake decoration1" /></div>
            <div class="cre-t-295-snow-bg cre-t-295-snow-top-large"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowTopLarge.svg" alt="Snowflake decoration2" /></div>
            <div class="cre-t-295-snow-bg cre-t-295-snow-top-right"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowTopRight.svg" alt="Snowflake decoration3" /></div>
            <div class="cre-t-295-snow-bg cre-t-295-snow-bottom-large"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowBottomLarge.svg" alt="Snowflake decoration4" /></div>
            <div class="cre-t-295-snow-bg cre-t-295-snow-bottom-right"><img src="https://v2.crocdn.com/Winkbed/WIN257/snowBottomRight.svg" alt="Snowflake decoration5" /></div>
            <div class="cre-t-295-modal-close" role="button" tabindex="0"><img src="https://v2.crocdn.com/Winkbed/WIN257/Close.svg" alt="Close" /></div>
            <div class="cre-t-295-content">
              <div class="cre-t-295-content-wrap">
                <div class="cre-t-295-eyebrow" role="text">FREE LIMITED-TIME OFFER</div>
                <div class="cre-t-295-title" role="heading">We'll upgrade your mattress with Frost&trade; Cooling Fabric Free</div>
                <div class="cre-t-295-description" role="text">Complete your order today and we'll upgrade your mattress with our premium cooling fabric, designed to <span class="cre-t-295-description__bold">sleep up to 20% cooler</span> with advanced cooling fibers sewn directly into the cover.</div>
                <div class="cre-t-295-price-line" role="text">Regularly <span class="cre-t-295-price-line__strike">$125</span>. Yours free. Ends tonight at 11:59 PM.</div>
                <div class="cre-t-295-cta" role="button" tabindex="0">
                  <div class="cre-t-295-cta-text">UPGRADE MY MATTRESS FOR FREE</div>
                  <div class="cre-t-295-spinner"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      if (!document.querySelector(".cre-t-295-modal-overlay")) {
        insertBeforeEnd("body", modalHtml);
        window._conv_q = window._conv_q || [];
        _conv_q.push(["triggerConversion", GOAL_MODAL_FIRE]);
      }
    }

    function eventHandler() {
      live(".cre-t-295-modal-close", "click", function () {
        document.body.classList.remove("cre-t-295-modal-open");
      });
      live(".cre-t-295-modal-overlay", "click", function () {
        document.body.classList.remove("cre-t-295-modal-open");
      });
      live(".cre-t-295-cta", "click", async function () {
        document.body.classList.add("cre-t-295-cta-clicked");
        window._conv_q = window._conv_q || [];
        _conv_q.push(["triggerConversion", GOAL_CTA_CLICK]);
        await upgradeWinkbedToFrostCooling();
        window.location.href = DISCOUNT_URL;
      });
    }

    function showModal() {
      if (document.body.classList.contains(variation_name)) return;
      document.body.classList.add(variation_name);
      document.body.classList.add("cre-t-295-modal-open");
      modalInsertion();
      if (!window.cre295VariationEventHandler) {
        window.cre295VariationEventHandler = true;
        eventHandler();
      }
      if (window.CRE295_helpers.cameFromCheckout()) window.CRE295_helpers.removeCheckoutCookie();
    }

    function init() {
      console.log("Variation Started WIN295");
      waitForHelpers(function () {
        if (!window.experiment295AlreadyActivated) return;
        var cohort = window.CRE295_helpers.getActiveCohort();
        if (cohort === "1" || cohort === "2") showModal(); // no delay, exit intent already happened

        console.log("Variation showModal Started WIN295");
      });
    }

    waitForElement("body", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":50}]},{"id":"100351338","name":"Test #100351338","type":"deploy","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["10031829"],"site_area":null,"audiences":["10036222"],"goals":[],"integrations":[{"provider":"crazyegg","enabled":false},{"provider":"google_analytics","enabled":true,"type":"ga4","measurementId":"G-9VJKTBGESY"}],"variations":[{"id":"1003186531","name":"Var #1003186531","key":null,"status":"running","changes":[{"id":1003191218,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003191219,"type":"customCode","data":{"css":"","js":function(convertContext){ 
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
}}}],"traffic_allocation":100}]},{"id":"100351339","name":"Test #100351339","type":"deploy","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["10031829"],"site_area":null,"audiences":["10036222"],"goals":[],"integrations":[{"provider":"crazyegg","enabled":false},{"provider":"google_analytics","enabled":true,"type":"ga4","measurementId":"G-9VJKTBGESY"}],"variations":[{"id":"1003186532","name":"Var #1003186532","key":null,"status":"running","changes":[{"id":1003191220,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}},{"id":1003191221,"type":"customCode","data":{"css":"","js":function(convertContext){ 
(function () {
  try {
    var debug = 1;
    var variation_name = "cre-t-295-deployment";
    var ONE_HOUR_MS = 2 * 60 * 1000; // lower this while testing
    var MIN_ADD_AGE_MS = 10 * 1000;
    var ACTIVITY_THROTTLE_MS = 5000;
    var COOKIE_EXPIRY_DAYS = 30;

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

    function setSessionCookie(name, value) {
      document.cookie = name + "=" + value + "; path=/;";
    }

    function setPersistentCookie(name, value, days) {
      var expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
      document.cookie = name + "=" + value + "; expires=" + expires + "; path=/;";
    }

    function clearCookie(name) {
      document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    }

    function getCookie(name) {
      var value = "; " + document.cookie;
      var parts = value.split("; " + name + "=");
      if (parts.length === 2) return parts.pop().split(";").shift();
    }

    function getNum(name) {
      var v = getCookie(name);
      return v ? parseInt(v, 10) : null;
    }

    function setNum(name, value) {
      setPersistentCookie(name, String(value), COOKIE_EXPIRY_DAYS);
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

    /* ---------- cart eligibility: exactly one WinkBed, quantity 1, no Frost Cooling Cover ---------- */

    async function cartMeetsMattressCondition() {
      try {
        var cart = await fetch("/cart.js").then(function (res) {
          return res.json();
        });
        if (!cart || !cart.items || !cart.items.length) return false;

        var winkbedItems = cart.items.filter(function (item) {
          return item.title.toLowerCase().includes("winkbed");
        });
        if (winkbedItems.length !== 1) return false;

        var item = winkbedItems[0];
        if (item.quantity !== 1) return false;

        return !/frost\s*cooling\s*cover/i.test(item.variant_title);
      } catch (e) {
        if (debug) console.log(e, "error checking cart in " + variation_name);
        return false;
      }
    }

    /* ---------- session: new after 1h+ without mouse, key or scroll ---------- */
    // Every rule below compares a timestamp with session_start, so there are no flags to clear.
    // The gap is checked before last_active is overwritten, in the same function.

    function touchSession() {
      var now = Date.now();
      var last = getNum("cre295_last_active");
      var start = getNum("cre295_session_start");
      if (!start || !last || now - last >= ONE_HOUR_MS) setNum("cre295_session_start", now);
      setNum("cre295_last_active", now);
    }

    function thisSession(ts) {
      return !!ts && ts >= (getNum("cre295_session_start") || 0);
    }

    function isArmed() {
      return !!(getNum("cre295_cart_added_ts") || getNum("cre295_checkout_ts"));
    }

    function startSessionTracking() {
      if (window.cre295SessionTracking) return;
      window.cre295SessionTracking = true;

      var lastTick = 0;
      function onActivity() {
        var now = Date.now();
        if (now - lastTick < ACTIVITY_THROTTLE_MS) return;
        lastTick = now;
        touchSession();
      }
      ["mousemove", "keydown", "scroll"].forEach(function (evt) {
        window.addEventListener(evt, onActivity, { passive: true });
      });
    }

    /* ---------- signals ---------- */

    // Checkout click, same method as WIN257
    function trackCheckoutClick() {
      live('a[href="/checkout"]', "mousedown", function () {
        setSessionCookie("cre_295_checkout_visited", "true");
        touchSession();
        setNum("cre295_checkout_ts", Date.now());
        startSessionTracking();
      });
    }

    // Eligible mattress added to cart. /cart/add only, so background cart syncs never count.
    function onCartAdd(data) {
      var items = (data && data.items) || (data ? [data] : []);
      var addedMattress = items.some(function (i) {
        return /winkbed/i.test((i && i.title) || "");
      });
      if (!addedMattress) return;

      touchSession();
      if (thisSession(getNum("cre295_cart_added_ts"))) return; // already stamped this session

      cartMeetsMattressCondition().then(function (ok) {
        if (!ok) return;
        setNum("cre295_cart_added_ts", Date.now());
        startSessionTracking();
      });
    }

    function trackCartAdd() {
      var origFetch = window.fetch;
      window.fetch = function () {
        var args = arguments;
        var first = args[0];
        var url = typeof first === "string" ? first : (first && first.url) || "";
        var promise = origFetch.apply(this, args);

        if (url.indexOf("/cart/add") !== -1 || url.indexOf("/update.js") !== -1) {
          promise
            .then(function (res) {
              if (!res || !res.ok) return;
              return res.clone().json().then(onCartAdd);
            })
            .catch(function () { });
        }
        return promise;
      };
    }

    /* ---------- shared helpers ---------- */

    function cameFromCheckout() {
      return getCookie("cre_295_checkout_visited") === "true";
    }

    function removeCheckoutCookie() {
      clearCookie("cre_295_checkout_visited");
    }

    function isDesktop() {
      return window.matchMedia("(hover: hover) and (pointer: fine)").matches && window.innerWidth >= 1024;
    }

    function markActivated() {
      setNum("cre295_activated_ts", Date.now());
    }

    function getActiveCohort() {
      return getCookie("cre295_active_cohort") || null;
    }

    function setActiveCohort(cohort) {
      setSessionCookie("cre295_active_cohort", String(cohort));
    }

    // Cohort 1: WIN257 audience (checkout click, came back, eligible cart), once per session
    async function qualifiesCohort1() {
      if (!cameFromCheckout()) return false;
      return await cartMeetsMattressCondition();
    }

    // Cohort 2: exit intent. Cheap checks first, cart fetch last.
    async function qualifiesCohort2() {
      if (!isDesktop()) return false;

      var added = getNum("cre295_cart_added_ts");
      if (!thisSession(added)) return false; // added this session
      if (Date.now() - added < MIN_ADD_AGE_MS) return false; // 60s since the add

      if (thisSession(getNum("cre295_checkout_ts"))) return false; // no checkout this session

      if (thisSession(getNum("cre295_activated_ts"))) return false; // once per session

      return await cartMeetsMattressCondition();
    }

    function init() {
      if (window.cre_295_deployment_event) return;
      window.cre_295_deployment_event = true;

      console.log("Deployment Code Started WIN295");

      trackCheckoutClick();
      trackCartAdd();

      // Only visitors who already added a mattress or clicked checkout get session tracking
      if (isArmed()) {
        touchSession();
        startSessionTracking();
      }

      window.CRE295_helpers = {
        cameFromCheckout: cameFromCheckout,
        removeCheckoutCookie: removeCheckoutCookie,
        cartMeetsMattressCondition: cartMeetsMattressCondition,
        isDesktop: isDesktop,
        markActivated: markActivated,
        getActiveCohort: getActiveCohort,
        setActiveCohort: setActiveCohort,
        qualifiesCohort1: qualifiesCohort1,
        qualifiesCohort2: qualifiesCohort2,
      };

      if (debug) console.log(variation_name + " initialized");
    }

    waitForElement("body", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}}],"traffic_allocation":100}]},{"id":"100351351","name":"Test #100351351","type":"deploy","status":"active","global_js":null,"global_css":"","environment":"production","settings":{"min_order_value":0,"max_order_value":99999,"matching_options":{"audiences":"any","locations":"any"},"placeholders":[],"outliers":{"order_value":{"detection_type":"none"},"products_ordered_count":{"detection_type":"none"}}},"key":null,"version":12,"locations":["100310654"],"site_area":null,"audiences":["10034198"],"goals":[],"integrations":[{"provider":"crazyegg","enabled":false},{"provider":"google_analytics","enabled":true,"type":"ga4","measurementId":"G-9VJKTBGESY"}],"variations":[{"id":"1003186556","name":"Var #1003186556","key":null,"status":"running","changes":[{"id":1003191250,"type":"customCode","data":{"css":"","js":function(convertContext){ 
(function () {
  try {
    /* main variables */
    var debug = 0;
    var variation_name = "cre-t-268";

    /* quote images to move to the last positions, in this order */
    /* matched without file extension, because Shopify appends a size suffix such as _1600x */
    /* the People image only exists in the lightbox, not in the carousel */
    var quoteImageFiles = ["WC-2025-PDP", "Nap-lab-25", "Strat-25-PDP", "winkbed-people-2023"];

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

    /* reads the image source of a slide, whether the slide is an img or wraps one */
    function getSlideImageSource(slide) {
      if (slide.tagName === "IMG") {
        return slide.getAttribute("src");
      }

      var innerImage = slide.querySelector("img");
      if (innerImage) {
        return innerImage.getAttribute("src");
      }

      return "";
    }

    /* finds the slide in one slider wrapper that uses the given image file */
    function findSlideByImageFile(wrapper, fileName) {
      var slides = wrapper.children;
      var index;
      var imageSource;

      for (index = 0; index < slides.length; index++) {
        imageSource = getSlideImageSource(slides[index]);
        if (imageSource && imageSource.indexOf(fileName) > -1) {
          return slides[index];
        }
      }

      return null;
    }

    /* moves every listed quote slide to the end of one slider wrapper */
    function moveQuoteSlidesToEnd(wrapper) {
      if (!wrapper) return;
      if (wrapper.getAttribute("data-cre-t-268-quotes-moved") === "1") return;

      quoteImageFiles.forEach(function (fileName) {
        var quoteSlide = findSlideByImageFile(wrapper, fileName);
        if (quoteSlide) {
          wrapper.appendChild(quoteSlide);
        }
      });

      wrapper.setAttribute("data-cre-t-268-quotes-moved", "1");
    }

    /* tells Swiper to re-read the reordered slides */
    function refreshSwiperInstance(container) {
      if (!container) return;
      if (!container.swiper) return;

      container.swiper.update();
    }

    /* the slide element a slider is currently resting on, before any reorder */
    function getActiveSlide(container) {
      if (!container) return null;
      if (!container.swiper) return null;

      var swiperInstance = container.swiper;
      var activeSlide = swiperInstance.slides[swiperInstance.activeIndex];
      if (!activeSlide) return null;

      return activeSlide;
    }

    /* puts a slider back on the slide it was resting on, at its new position */
    function restoreActiveSlide(container, activeSlide) {
      if (!container) return;
      if (!container.swiper) return;
      if (!activeSlide) return;

      var swiperInstance = container.swiper;
      var slides = swiperInstance.slides;
      var newIndex = -1;
      var index;

      for (index = 0; index < slides.length; index++) {
        if (slides[index] === activeSlide) {
          newIndex = index;
          break;
        }
      }

      if (newIndex === -1) return;
      if (newIndex === swiperInstance.activeIndex) return;

      swiperInstance.slideTo(newIndex, 0);
    }

    /* reorders one slider, leaving the user on the same slide position */
    function reorderSlider(wrapperSelector, containerSelector) {
      var wrapper = document.querySelector(wrapperSelector);
      if (!wrapper) return;

      moveQuoteSlidesToEnd(wrapper);
      refreshSwiperInstance(document.querySelector(containerSelector));
    }

    /* the carousel is browsed by position, so the user stays on the slide number they moved to */
    function moveMainCarouselQuoteSlides() {
      reorderSlider("#gallery-top-images", ".prod-images .gallery-top");
    }

    function moveThumbnailQuoteSlides() {
      reorderSlider("#gallery-thumbs-images", ".prod-images .gallery-thumbs");
    }

    /* the grid buttons point at lightbox slides by index, so each one is paired with its slide */
    function getGridSlidePairs(wrapper) {
      var gridItems = document.querySelectorAll(".pdp-gallery-grid__item[data-slide]");
      var pairs = [];

      gridItems.forEach(function (gridItem) {
        var slideIndex = parseInt(gridItem.getAttribute("data-slide"), 10);
        var slide = wrapper.children[slideIndex];

        if (slide) {
          pairs.push({ gridItem: gridItem, slide: slide });
        }
      });

      return pairs;
    }

    /* rewrites each grid button to the index its image now sits at */
    function updateGridSlideIndexes(wrapper, pairs) {
      var slides = Array.prototype.slice.call(wrapper.children);

      pairs.forEach(function (pair) {
        var newIndex = slides.indexOf(pair.slide);

        if (newIndex > -1) {
          pair.gridItem.setAttribute("data-slide", newIndex);
        }
      });
    }

    /* the lightbox is opened on a chosen image, so it follows that image to its new position */
    function moveLightboxQuoteSlides() {
      var wrapper = document.querySelector("#lightbox-slider-wrapper");
      if (!wrapper) return;

      var container = document.querySelector(".lightbox-slider");
      var activeSlide = getActiveSlide(container);
      var gridPairs = getGridSlidePairs(wrapper);

      moveQuoteSlidesToEnd(wrapper);
      refreshSwiperInstance(container);
      restoreActiveSlide(container, activeSlide);
      updateGridSlideIndexes(wrapper, gridPairs);
    }

    /* Variation Init */
    function init() {
      if (document.body.classList.contains(variation_name)) return;
      document.body.classList.add(variation_name);

      moveMainCarouselQuoteSlides();
      waitForElement("#gallery-thumbs-images", moveThumbnailQuoteSlides, 50, 15000);
      waitForElement("#lightbox-slider-wrapper", moveLightboxQuoteSlides, 50, 15000);
    }

    /* Initialise variation */
    waitForElement("#gallery-top-images .swiper-slide", init, 50, 15000);
  } catch (e) {
    if (debug) console.log(e, "error in Test " + variation_name);
  }
})();
}}},{"id":1003191251,"type":"defaultCode","data":{"js":null,"css":"","custom_js":null}}],"traffic_allocation":100}]}],"audiences":[{"id":"10034198","name":"Audience #10034198","key":null,"rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"is_desktop","matching":{"match_type":"equals","negated":false},"value":true}]}]}]},"type":"permanent"},{"id":"10036016","name":"Audience #10036016","key":null,"rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"country","matching":{"match_type":"equals","negated":false},"value":"US"}]},{"OR_WHEN":[{"rule_type":"campaign","matching":{"match_type":"contains","negated":true},"value":"Cro284mode"}]}]}]},"type":"permanent"},{"id":"10036200","name":"Audience #10036200","key":null,"rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"campaign","matching":{"match_type":"contains","negated":false},"value":"Cro293mode"}]},{"OR_WHEN":[{"rule_type":"country","matching":{"match_type":"equals","negated":false},"value":"US"}]}]}]},"type":"transient"},{"id":"10036222","name":"Audience #10036222","key":null,"rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"campaign","matching":{"match_type":"contains","negated":false},"value":"Cro295mode"}]}]}]},"type":"permanent"},{"id":"10036229","name":"Audience #10036229","key":null,"rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"is_desktop","matching":{"match_type":"equals","negated":false},"value":true}]},{"OR_WHEN":[{"rule_type":"campaign","matching":{"match_type":"contains","negated":true},"value":"Cro295mode"}]}]}]},"type":"permanent"},{"id":"10036230","name":"Audience #10036230","key":null,"rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"campaign","matching":{"match_type":"contains","negated":true},"value":"Cro293mode"}]}]}]},"type":"transient"}],"segments":[{"id":"10033934","name":"Segment #10033934","key":null,"rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.seg_cretest_04 == 1));
}}]}]}]}}],"goals":[{"id":"100321041","name":"Goal #100321041","key":null,"type":"revenue","rules":[],"settings":{"triggering_type":"manual"}},{"id":"100324238","name":"Goal #100324238","key":null,"type":"visits_page","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url_with_query","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com\/cart"}]}]}]}},{"id":"100327778","name":"Goal #100327778","key":null,"type":"clicks_element","rules":[],"settings":{"selector":".order-form .order-form__add.button"}},{"id":"100334668","name":"Goal #100334668","key":null,"type":"code_trigger","rules":[]},{"id":"100334672","name":"Goal #100334672","key":null,"type":"visits_page","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url_with_query","matching":{"match_type":"regexMatches","negated":false},"value":"^https:\\\/\\\/www\\.winkbeds\\.com\\\/pages\\\/store-locator(?:[?&].*)?$"}]}]}]}},{"id":"100334673","name":"Goal #100334673","key":null,"type":"clicks_element","rules":[],"settings":{"selector":".cre-t-287-showroom-link"}},{"id":"100334680","name":"Goal #100334680","key":null,"type":"clicks_element","rules":[],"settings":{"selector":".cre-t-286-cta"}},{"id":"100334681","name":"Goal #100334681","key":null,"type":"clicks_element","rules":[],"settings":{"selector":".cre-t-286-side-button"}},{"id":"100334682","name":"Goal #100334682","key":null,"type":"clicks_element","rules":[],"settings":{"selector":".cre-t-286-side-button-close"}},{"id":"100334789","name":"Goal #100334789","key":null,"type":"code_trigger","rules":[]},{"id":"100334790","name":"Goal #100334790","key":null,"type":"code_trigger","rules":[]},{"id":"100334791","name":"Goal #100334791","key":null,"type":"code_trigger","rules":[]},{"id":"100334792","name":"Goal #100334792","key":null,"type":"code_trigger","rules":[]},{"id":"100334793","name":"Goal #100334793","key":null,"type":"code_trigger","rules":[]},{"id":"100334804","name":"Goal #100334804","key":null,"type":"code_trigger","rules":[]},{"id":"100334805","name":"Goal #100334805","key":null,"type":"code_trigger","rules":[]},{"id":"100335140","name":"Goal #100335140","key":null,"type":"code_trigger","rules":[]},{"id":"100335141","name":"Goal #100335141","key":null,"type":"code_trigger","rules":[]},{"id":"100335142","name":"Goal #100335142","key":null,"type":"code_trigger","rules":[]},{"id":"100335143","name":"Goal #100335143","key":null,"type":"code_trigger","rules":[]},{"id":"100335144","name":"Goal #100335144","key":null,"type":"code_trigger","rules":[]},{"id":"100335145","name":"Goal #100335145","key":null,"type":"code_trigger","rules":[]},{"id":"100335146","name":"Goal #100335146","key":null,"type":"code_trigger","rules":[]},{"id":"100335147","name":"Goal #100335147","key":null,"type":"code_trigger","rules":[]},{"id":"100335148","name":"Goal #100335148","key":null,"type":"code_trigger","rules":[]},{"id":"100335149","name":"Goal #100335149","key":null,"type":"code_trigger","rules":[]},{"id":"100335150","name":"Goal #100335150","key":null,"type":"code_trigger","rules":[]},{"id":"100335151","name":"Goal #100335151","key":null,"type":"code_trigger","rules":[]},{"id":"100335152","name":"Goal #100335152","key":null,"type":"code_trigger","rules":[]},{"id":"100335153","name":"Goal #100335153","key":null,"type":"code_trigger","rules":[]},{"id":"100335154","name":"Goal #100335154","key":null,"type":"code_trigger","rules":[]},{"id":"100335155","name":"Goal #100335155","key":null,"type":"code_trigger","rules":[]},{"id":"100335156","name":"Goal #100335156","key":null,"type":"code_trigger","rules":[]},{"id":"100335212","name":"Goal #100335212","key":null,"type":"visits_page","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url_with_query","matching":{"match_type":"regexMatches","negated":false},"value":"^https:\\\/\\\/www\\.winkbeds\\.com\\\/pages\\\/store-locator(?:[?&].*)?$"}]}]}]}},{"id":"100335213","name":"Goal #100335213","key":null,"type":"clicks_element","rules":[],"settings":{"selector":".cre-t-293-showroom-link, .cre-t-287-control-showroom-link"}},{"id":"100335258","name":"Goal #100335258","key":null,"type":"code_trigger","rules":[]},{"id":"100335259","name":"Goal #100335259","key":null,"type":"code_trigger","rules":[]}],"locations":[{"id":"100383","key":null,"name":"Location #100383","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.location.pathname == '/'));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100386","key":null,"name":"Location #100386","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.location.pathname == '/'));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"1003806","key":null,"name":"Location #1003806","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"1003976","key":null,"name":"Location #1003976","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"winkbeds.com"}]},{"OR_WHEN":[{"rule_type":"query_string","matching":{"match_type":"contains","negated":true},"value":"preview_theme_id=133243207867"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10031387","key":null,"name":"Location #10031387","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10031720","key":null,"name":"Location #10031720","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10031740","key":null,"name":"Location #10031740","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10031765","key":null,"name":"Location #10031765","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10031829","key":null,"name":"Location #10031829","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com\/"},{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10031839","key":null,"name":"Location #10031839","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/cart"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10031877","key":null,"name":"Location #10031877","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/cart"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10031938","key":null,"name":"Location #10031938","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.seg_cretest_04 == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10032088","key":null,"name":"Location #10032088","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com\/"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"regexMatches","negated":true},"value":"cart|checkouts"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10032127","key":null,"name":"Location #10032127","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10032145","key":null,"name":"Location #10032145","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_05Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10032295","key":null,"name":"Location #10032295","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com\/"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"regexMatches","negated":true},"value":"cart|checkouts"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10032316","key":null,"name":"Location #10032316","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10032335","key":null,"name":"Location #10032335","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10032374","key":null,"name":"Location #10032374","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10032775","key":null,"name":"Location #10032775","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10032776","key":null,"name":"Location #10032776","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_24Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10032847","key":null,"name":"Location #10032847","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10032869","key":null,"name":"Location #10032869","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10032871","key":null,"name":"Location #10032871","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10032887","key":null,"name":"Location #10032887","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.seg_cretest_28 == 1));
}}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":true},"value":"\/checkouts\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10032948","key":null,"name":"Location #10032948","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10032950","key":null,"name":"Location #10032950","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10033000","key":null,"name":"Location #10033000","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10033001","key":null,"name":"Location #10033001","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10033089","key":null,"name":"Location #10033089","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_24Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10033183","key":null,"name":"Location #10033183","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"startsWith","negated":false},"value":"https:\/\/www.winkbeds.com\/"}]},{"OR_WHEN":[{"rule_type":"url_with_query","matching":{"match_type":"contains","negated":false},"value":"\/checkouts\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10033214","key":null,"name":"Location #10033214","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed\/"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed\/"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10033288","key":null,"name":"Location #10033288","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10033325","key":null,"name":"Location #10033325","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"},{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.location.href === "https://www.winkbeds.com/pages/shop-winkbed"));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10033326","key":null,"name":"Location #10033326","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.location.href === "https://www.winkbeds.com/pages/shop-winkbed"));
}},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10033411","key":null,"name":"Location #10033411","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_39Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10033531","key":null,"name":"Location #10033531","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10033546","key":null,"name":"Location #10033546","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10033555","key":null,"name":"Location #10033555","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10033677","key":null,"name":"Location #10033677","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_47Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10033934","key":null,"name":"Location #10033934","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10033973","key":null,"name":"Location #10033973","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"startsWith","negated":false},"value":"https:\/\/www.winkbeds.com\/15799923\/checkouts"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10034041","key":null,"name":"Location #10034041","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10034043","key":null,"name":"Location #10034043","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10034082","key":null,"name":"Location #10034082","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"startsWith","negated":false},"value":"https:\/\/www.winkbeds.com\/15799923\/checkouts"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10034143","key":null,"name":"Location #10034143","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10034168","key":null,"name":"Location #10034168","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":true},"value":"\/checkouts\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10034210","key":null,"name":"Location #10034210","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":true},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((!window.location.href.includes("/shop-winkbed") && !window.location.href.includes("/checkouts/")));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10034659","key":null,"name":"Location #10034659","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10034768","key":null,"name":"Location #10034768","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"startsWith","negated":false},"value":"https:\/\/www.winkbeds.com\/"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"\/checkouts\/"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_74Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10034790","key":null,"name":"Location #10034790","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed\/"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10035162","key":null,"name":"Location #10035162","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_78Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10035389","key":null,"name":"Location #10035389","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10035399","key":null,"name":"Location #10035399","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_88Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10035451","key":null,"name":"Location #10035451","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com\/"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":true},"value":"\/cart"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":true},"value":"\/checkouts\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10035454","key":null,"name":"Location #10035454","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_86Experiment == 1));
}}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":true},"value":"\/checkouts\/"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":true},"value":"\/cart"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10035906","key":null,"name":"Location #10035906","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-gravitylux"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-ecocloud"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_92Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10035985","key":null,"name":"Location #10035985","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10036428","key":null,"name":"Location #10036428","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-the-winkbed-today"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10036720","key":null,"name":"Location #10036720","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_105Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10036865","key":null,"name":"Location #10036865","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.creT116TestActivated == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10036871","key":null,"name":"Location #10036871","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_108Experiment == 1));
}}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10036874","key":null,"name":"Location #10036874","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_114_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10036924","key":null,"name":"Location #10036924","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/winkbeds.com"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10036927","key":null,"name":"Location #10036927","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((
    (
    window.location.href.includes("utm_campaign=6309003126979") ||
    window.location.href.includes("utm_campaign=6589169058779") ||
    document.cookie.includes("WinkBeds_Retargeting=true")
)
));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10036929","key":null,"name":"Location #10036929","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((
    (
        window.location.href.includes("utm_campaign=6589130475179") ||
        window.location.href.includes("utm_campaign=6309000606779") ||
        
        document.cookie.includes("WinkBeds_Prospecting=true")
        )
));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10037449","key":null,"name":"Location #10037449","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10037460","key":null,"name":"Location #10037460","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_124Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10037767","key":null,"name":"Location #10037767","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_133_Experiment == 1));
}}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10037865","key":null,"name":"Location #10037865","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com\/"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":true},"value":"\/checkouts\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10038035","key":null,"name":"Location #10038035","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_146Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10038463","key":null,"name":"Location #10038463","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_158_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10038478","key":null,"name":"Location #10038478","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_160Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10038506","key":null,"name":"Location #10038506","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return (( window.test_154Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10038595","key":null,"name":"Location #10038595","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10038606","key":null,"name":"Location #10038606","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed\/"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_164Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10038647","key":null,"name":"Location #10038647","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_165Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10038810","key":null,"name":"Location #10038810","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_161V2Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10038862","key":null,"name":"Location #10038862","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_167Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10038990","key":null,"name":"Location #10038990","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com\/"},{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":true},"value":"\/cart"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10039015","key":null,"name":"Location #10039015","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_171Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10039077","key":null,"name":"Location #10039077","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_177Experiment ==1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10039134","key":null,"name":"Location #10039134","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com\/"},{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_179Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10039272","key":null,"name":"Location #10039272","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com\/"},{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com"}]},{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":true},"value":"\/cart"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10039300","key":null,"name":"Location #10039300","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return (( window.test_174Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10039549","key":null,"name":"Location #10039549","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10039552","key":null,"name":"Location #10039552","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_190Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10039564","key":null,"name":"Location #10039564","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_189_activated == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10039618","key":null,"name":"Location #10039618","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_199_activated == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10039631","key":null,"name":"Location #10039631","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_194_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10039632","key":null,"name":"Location #10039632","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_201_activated == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10039787","key":null,"name":"Location #10039787","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10039806","key":null,"name":"Location #10039806","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_211Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"10039959","key":null,"name":"Location #10039959","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_214Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310021","key":null,"name":"Location #100310021","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_216_activated == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310031","key":null,"name":"Location #100310031","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_226_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310088","key":null,"name":"Location #100310088","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_225_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310126","key":null,"name":"Location #100310126","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310131","key":null,"name":"Location #100310131","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/cart"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_230Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310157","key":null,"name":"Location #100310157","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_236_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310158","key":null,"name":"Location #100310158","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_238_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310174","key":null,"name":"Location #100310174","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310187","key":null,"name":"Location #100310187","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_241_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310212","key":null,"name":"Location #100310212","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_246_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310227","key":null,"name":"Location #100310227","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_247_activated = 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310241","key":null,"name":"Location #100310241","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310331","key":null,"name":"Location #100310331","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"},{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed\/"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310345","key":null,"name":"Location #100310345","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_249_activated == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310379","key":null,"name":"Location #100310379","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_252_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310414","key":null,"name":"Location #100310414","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/cart"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_259Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310429","key":null,"name":"Location #100310429","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_255_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310430","key":null,"name":"Location #100310430","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_254_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310431","key":null,"name":"Location #100310431","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com\/"}]},{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return (( window.test_257_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310465","key":null,"name":"Location #100310465","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_256_activated == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310481","key":null,"name":"Location #100310481","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_263_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310550","key":null,"name":"Location #100310550","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_258_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310551","key":null,"name":"Location #100310551","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310560","key":null,"name":"Location #100310560","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310600","key":null,"name":"Location #100310600","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310654","key":null,"name":"Location #100310654","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_268_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310664","key":null,"name":"Location #100310664","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_276_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310665","key":null,"name":"Location #100310665","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"contains","negated":false},"value":"https:\/\/www.winkbeds.com\/"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310730","key":null,"name":"Location #100310730","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_286_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310735","key":null,"name":"Location #100310735","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_287_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310745","key":null,"name":"Location #100310745","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/store-locator"},{"rule_type":"url_with_query","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/store-locator"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100310746","key":null,"name":"Location #100310746","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return (( window.test_284_activated == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100311010","key":null,"name":"Location #100311010","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/shop-winkbed"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100311051","key":null,"name":"Location #100311051","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_293_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100311052","key":null,"name":"Location #100311052","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"url","matching":{"match_type":"matches","negated":false},"value":"https:\/\/www.winkbeds.com\/pages\/store-locator"}]}]}]},"trigger":{"type":"upon_run"}},{"id":"100311105","key":null,"name":"Location #100311105","rules":{"OR":[{"AND":[{"OR_WHEN":[{"rule_type":"js_condition","matching":{"match_type":"equals","negated":false},"value":function(convertContext){ 
 return ((window.test_295_Experiment == 1));
}}]}]}]},"trigger":{"type":"upon_run"}}],"archived_experiences":[],"features":[],"_s_t":"2026-12-14 16:20:58Z","is_debug":false};!function(){var e;!function(){"use strict";var t={679:function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0}),t.isV3EditorControl=t.getV3IframeContainer=t.domRootId=t.VE_PARAMS=t.log=void 0;const o=r(355);t.log=function(e){console.log(`%cConvert VE: ${e}`,"border: 1px solid #40b040; border-radius: 10px; padding: 3px 8px 2px 8px; background: #00ff0030; color: #008000")},t.VE_PARAMS=["visualEditor","_conv_eignore","_conv_eforce","_conv_limited","convert_action","convert_e","convert_v"],t.domRootId="convert_root",t.getV3IframeContainer=function(){return document.getElementById(o.V3_IFRAME_ID)},t.isV3EditorControl=function(e){const t=document.getElementById(o.V3_IFRAME_CONTAINER_ID),r=document.getElementById(o.V3_IFRAME_TOGGLE_ID);return t&&([t,r].includes(e)||t.contains(e)||r.contains(e))}},295:function(e,t,r){var o;Object.defineProperty(t,"__esModule",{value:!0}),t.capitalizeString=void 0;const n=r(679),l=r(339);class i{static getNodeFromSelector(e){var t;return null!==(t=document.querySelector(e))&&void 0!==t?t:null}}t.default=i,o=i,i.convertStylesheetId="__convert_styles",i.getBodyChildNodes=(e=!0)=>{const t=e?document.querySelector("body").cloneNode(!0):document.querySelector("body");return e&&([...t.querySelectorAll("body *")].filter((e=>e.onclick||e.onmousedown||e.onmouseup)).forEach((e=>["onclick","onmousedown","onmouseup"].forEach((t=>{e[t]&&(e.setAttribute("conv_"+t,e.getAttribute(t)),e.removeAttribute(t))})))),[...t.querySelectorAll("body a")].filter((e=>e.getAttribute("href"))).forEach((e=>{e.setAttribute("conv_href",e.getAttribute("href")),e.removeAttribute("href")})),[...t.querySelectorAll("body *")].forEach((e=>e.addEventListener("click",(e=>{e.stopPropagation(),e.preventDefault()}),{capture:!0})))),[...t.children].filter((e=>"SCRIPT"!==e.tagName&&e.id!==n.domRootId))},i.removeCustomCss=()=>{document.querySelectorAll("#"+o.convertStylesheetId).forEach((e=>e.remove()))},i.applyCustomCss=e=>{const t=document.createElement("style");t.id=o.convertStylesheetId,t.innerHTML=e,document.head.appendChild(t)},i.setBodyChildren=(e,t=!1)=>{const r=document.querySelector("body");Array.from(r.children).forEach((e=>{var t;"SCRIPT"!==e.tagName&&e.id!==n.domRootId&&(null===(t=e.parentNode)||void 0===t||t.removeChild(e))})),e.forEach((e=>{r.appendChild(t?e:e.cloneNode(!0))}))},i.escapeCssSelector=(e,t=!1)=>null==e?void 0:e.replaceAll(/([^\\]?)\\+(\d+)/g,t?"$1\\\\$2":"$1\\$2"),i.selectorToStorageForm=l.selectorToStorageForm,i.selectorForDisplay=l.selectorForDisplay,i.selectorToQueryForm=l.selectorToQueryForm,t.capitalizeString=function(e){var t;return String(null!==(t=null==e?void 0:e[0])&&void 0!==t?t:"").toUpperCase()+String(null!=e?e:"").slice(1)}},964:function(e,t){Object.defineProperty(t,"__esModule",{value:!0})},339:function(e,t,r){var o;Object.defineProperty(t,"__esModule",{value:!0}),t.selectorToQueryForm=t.selectorForDisplay=t.selectorToStorageForm=t.STRUCTURAL_PSEUDO_NAMES=void 0;const n=r(679),l=r(355),i=r(305);var c=r(305);Object.defineProperty(t,"STRUCTURAL_PSEUDO_NAMES",{enumerable:!0,get:function(){return c.STRUCTURAL_PSEUDO_NAMES}}),Object.defineProperty(t,"selectorToStorageForm",{enumerable:!0,get:function(){return c.selectorToStorageForm}}),Object.defineProperty(t,"selectorForDisplay",{enumerable:!0,get:function(){return c.selectorForDisplay}}),Object.defineProperty(t,"selectorToQueryForm",{enumerable:!0,get:function(){return c.selectorToQueryForm}});class a{static getNodeFromSelector(e){var t;return null!==(t=document.querySelector(e))&&void 0!==t?t:null}}t.default=a,o=a,a.convertStylesheetId="__convert_styles",a.removeCustomCss=()=>{document.querySelectorAll("#"+o.convertStylesheetId).forEach((e=>e.remove()))},a.applyCustomCss=e=>{const t=document.createElement("style");t.id=o.convertStylesheetId,t.innerHTML=e,document.head.appendChild(t)},a.escapeCssSelector=(e,t=!1)=>null==e?void 0:e.replaceAll(/([^\\]?)\\+(\d+)/g,t?"$1\\\\$2":"$1\\$2"),a.selectorToStorageForm=i.selectorToStorageForm,a.selectorForDisplay=i.selectorForDisplay,a.selectorToQueryForm=i.selectorToQueryForm,a.kebabiseCamelCase=e=>e.replace(/([A-Z])/g,"-$1").toLowerCase(),a.capitalise=e=>e&&e[0].toUpperCase()+e.slice(1),a.queryByChangeId=e=>document.querySelectorAll(`[data-convert-change-id="${e}"]`),a.queryExtendedSelector=e=>{const t=document.querySelectorAll(a.selectorToQueryForm(e.value)),r=a.queryByChangeId(e.changeId),o=[...r.length>0?r:t],i=e.changeId?o.filter((t=>{var r;return!(null===(r=t.parentElement)||void 0===r?void 0:r.closest(`[data-convert-change-id="${e.changeId}"]`))})):o;return document.getElementById(l.V3_IFRAME_ID)?i.filter((e=>!(0,n.isV3EditorControl)(e))):i}},305:function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.selectorToQueryForm=t.getCleanedPageHtml=t.getElementsHtmlBySelector=t.selectorForDisplay=t.selectorToStorageForm=t.STRUCTURAL_PSEUDO_NAMES=void 0,t.STRUCTURAL_PSEUDO_NAMES=new Set(["active","after","any-link","before","blank","checked","current","default","defined","dir","disabled","drop","empty","enabled","first","first-child","first-of-type","fullscreen","future","focus","focus-visible","focus-within","has","host","host-context","hover","indeterminate","in-range","invalid","is","lang","last-child","last-of-type","left","link","local-link","marker","not","nth-child","nth-col","nth-last-child","nth-last-col","nth-last-of-type","nth-of-type","only-child","only-of-type","optional","out-of-range","past","placeholder","placeholder-shown","read-only","read-write","required","right","root","scope","selection","target","target-within","user-invalid","valid","visited","where"]);const r=/^:?([a-zA-Z][a-zA-Z0-9-]*)(?:\(|$|[^a-zA-Z0-9-])/;function o(e,o){const n=r.exec(e.slice(o+1));return!(!n||!t.STRUCTURAL_PSEUDO_NAMES.has(n[1]))}function n(e,t){let r=t+1;const o=e.length;for(;r<o&&"]"!==e[r];)if("\\"===e[r])r+=2;else if('"'===e[r]||"'"===e[r]){const t=e[r];for(r++;r<o&&e[r]!==t;)"\\"===e[r]&&r++,r++;r++}else r++;return r<o?r+1:r}t.selectorToStorageForm=function(e){return null==e?void 0:e.replaceAll(/\\([:|])/g,"$1")},t.selectorForDisplay=function(e){return null==e?void 0:e.replaceAll(/\\([^[\]0-9a-fA-F\s])/g,"$1")};const l=["script:not([src])","style",'link[rel="stylesheet"]',"#convert_root","[data-convert]",'[id^="convert-"]',"noscript",'iframe[style*="display: none"]','iframe[style*="display:none"]'].join(", ");t.getElementsHtmlBySelector=function(e){const t=document.querySelectorAll(e);let r="";return t.forEach((e=>{r+=e.outerHTML})),r.length>2e4&&(r=r.substring(0,2e4)+"\x3c!-- truncated --\x3e"),r||(r=`\x3c!-- no elements matched "${e}" --\x3e`),r},t.getCleanedPageHtml=function(){const e=document.body.cloneNode(!0);e.querySelectorAll(l).forEach((e=>e.remove())),e.querySelectorAll("script[src]").forEach((e=>{e.textContent=""})),e.querySelectorAll("svg").forEach((e=>{for(;e.firstChild;)e.removeChild(e.firstChild)}));let t=e.outerHTML.replace(/[^\S\n]+/g," ").replace(/\n[^\S\n]*/g,"\n").replace(/\n{2,}/g,"\n");return t.length>8e4&&(t=t.substring(0,8e4)+"\x3c!-- truncated --\x3e"),t},t.selectorToQueryForm=function(e){if(!e)return e;let t="",r=0;const l=e.length;for(;r<l;){const l=e[r];if("["!==l)"\\"!==l?":"!==l?"|"!==l?(t+=l,r++):(t+=String.raw`\|`,r++):(t+=o(e,r)?":":String.raw`\:`,r++):(t+=e.slice(r,r+2),r+=2);else{const o=n(e,r);t+=e.slice(r,o),r=o}}return t}},355:function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.OPACITY_TIMEOUT=t.V3_OVERLAY_HEADER_ID=t.V3_IFRAME_TOGGLE_ID=t.V3_IFRAME_CONTAINER_ID=t.V3_IFRAME_ID=void 0,t.V3_IFRAME_ID="convert-visual-editor-iframe",t.V3_IFRAME_CONTAINER_ID="convert-visual-editor-iframe-container",t.V3_IFRAME_TOGGLE_ID="convert-visual-editor-toggle-button",t.V3_OVERLAY_HEADER_ID="convert-visual-editor-overlay-header",t.OPACITY_TIMEOUT="0.4s"}},r={};function o(e){var n=r[e];if(void 0!==n)return n.exports;var l=r[e]={exports:{}};return t[e](l,l.exports,o),l.exports}var n={};!function(){var e=n;Object.defineProperty(e,"__esModule",{value:!0});const t=o(295);o(964);const r=o(679),l={rearrange(e,t){var r;const o=null==e?void 0:e.parentElement,n=t>[...o.children].findIndex((t=>t.id===e.id))?t+1:t;null===(r=null==e?void 0:e.setAttribute)||void 0===r||r.call(e,"data-convert",""),t<o.children.length-1?null==o||o.insertBefore(e,null==o?void 0:o.children.item(n)):null==o||o.appendChild(e)},safeSetAttribute(e,t,r){if(e){const o=document.querySelector(e);o&&(o[t]=r)}},replaceCustomVariables(e){return this.variables&&"object"==typeof this.variables?e.replaceAll(/{{(\w+)}}/g,((e,t)=>t in this.variables?this.variables[t]:e)):e},applyStyles(e,t,r,o){var n;if(r=JSON.parse(r),e){let l="";Object.keys(r).forEach((n=>{const i=n.replaceAll(/([A-Z])/g,(e=>"-"+e.toLowerCase()));if("backgroundImage"===n)if(o)l+="position: relative; overflow: hidden; ",this.insertAdjacentHTML(e,"beforeend",`<img data-selector="${t}" src="${r[n]}" alt="" style="position: absolute; left: 0; top: 0; width: 100%; z-index: 9999;" />`);else{l+=`${i}: `,l+=["none","unset"].includes(r[n])?`${r[n]}; `:`url('${r[n]}'); `}else{const e=r[n],t=["left","top","width","height","bottom","right"].includes(n)&&String(parseInt(e))===String(e)?"px":"";l+=`${i}: ${e}${t} ${["left","top","bottom","right"].includes(n)?"!important":""}; `}})),e.style.cssText+=l,null===(n=null==e?void 0:e.setAttribute)||void 0===n||n.call(e,"data-convert","")}return this},insertAdjacentHTML(e,t,r,o,n="html"){if(this.skipInsertedElements)return;const l=this._getExistingInsertedElement(e,o,t,n),i=this._addMarker(this.replaceCustomVariables(r),t,o,n);switch(l?l.outerHTML=i:null==e||e.insertAdjacentHTML(t,i),t){case"beforebegin":return null==e?void 0:e.previousElementSibling;case"afterbegin":return null==e?void 0:e.firstElementChild;case"beforeend":return null==e?void 0:e.lastElementChild;case"afterend":return null==e?void 0:e.nextElementSibling}},_getExistingInsertedElement(e,t,r,o){var n,l,i;if(!t||!r)return;const c=`[data-convert-insert-${r}-${o}="${(null!=t?t:"").replaceAll(/([\\"\]])/g,"\\$1")}"]`;switch(r){case"beforebegin":case"afterend":return null!==(l=null===(n=null==e?void 0:e.parentElement)||void 0===n?void 0:n.querySelector(c))&&void 0!==l?l:void 0;case"afterbegin":case"beforeend":return null!==(i=null==e?void 0:e.querySelector(c))&&void 0!==i?i:void 0}},_addMarker(e,t,r,o){if(!e)return"";const n=document.createElement("div");n.innerHTML=(null!=e?e:"").trim();const l=1===n.childElementCount?n.firstElementChild:n;return l.dataset[`convertInsert${this._capitalise(t)}${this._capitalise(o)}`]=r,l.dataset.convert="",l.outerHTML},_capitalise(e){return e&&e[0].toUpperCase()+e.slice(1)},matchUrl(e,t){const r=e.substring(0,e.indexOf("?")<0?e.length:e.indexOf("?"));if(r===t||e===t)return!0;try{if(t.startsWith("http://www.")||t.startsWith("https://www.")?(t.startsWith("http://www.")&&(t=t.replace("http://www.","http://(www.)?")),t.startsWith("https://www.")&&(t=t.replace("https://www.","https://(www.)?"))):t.startsWith("http://")?t=t.replace("http://","http://(www.)?"):t.startsWith("https://")&&(t=t.replace("https://","https://(www.)?")),t.endsWith("/")||(t+="/"),r.match(t+"?$"))return!0}catch(e){return!1}return!1},about(){return"I am T:v1"},applyChange(e,o,n,l){var i,c,a,s,d,u;const h=new URLSearchParams(location.search);r.VE_PARAMS.forEach((e=>h.delete(e)));const v=h.size?"?"+h.toString():"";if(n&&!this.matchUrl(window.location.origin+window.location.pathname+v+window.location.hash,n))return!0;if(o.lockToDevice&&((null!==(i=o.lockToDevice.minWidth)&&void 0!==i?i:0)>=window.innerWidth||(null!==(c=o.lockToDevice.maxWidth)&&void 0!==c?c:9e4)<window.innerWidth))return(0,r.log)(`change to <${e}> is ignored for the current device screen width (${window.innerWidth}px). Locked to ${JSON.stringify(o.lockToDevice)}`),!0;const p=o.originalSelector!==e&&o.originalSelector?o.originalSelector:e,m=[...null!==(a=document.querySelectorAll(p))&&void 0!==a?a:[]],f=l?m.filter((e=>{var t;return!(null===(t=e.parentElement)||void 0===t?void 0:t.closest(`[data-convert-change-id="${l}"]`))})):m;if(!window.__convertVisualEditorAppLoaded)switch(null===(s=o.popupTrigger)||void 0===s?void 0:s.type){case"click":case"load":f.forEach((e=>{var t;!function(e,t,r){var o;const n=String(null!==(o=e.getAttribute(t))&&void 0!==o?o:"").trim().replaceAll(new RegExp(String.raw`\s*(window\.)?convertPopups.open\('[^']+'\);?\s*`,"g"),"");e.setAttribute(t,`window.convertPopups.open('${r}'); ${n.trim()}`)}(e,"on"+(null===(t=o.popupTrigger)||void 0===t?void 0:t.type),o.popupTrigger.id)}));break;case"scroll":window.convertPopups.registerScrollTrigger(p,o.popupTrigger.id)}if(!f.length)return null;o.elementId&&(f[0].id=o.elementId,null===(u=null===(d=f[0])||void 0===d?void 0:d.setAttribute)||void 0===u||u.call(d,"data-convert","")),l&&f.forEach((e=>{e.dataset.convertChangeId!==String(l)&&(e.dataset.convertChangeId=String(l))})),o.outerHtml&&f.forEach(((e,t)=>{var r,n,i,c;if(!(null==e?void 0:e.parentNode))return;const a=e.parentNode,s=Array.from(a.children).indexOf(e),d=document.createElement("div"),u=this.replaceCustomVariables(o.outerHtml);d.innerHTML="<"===u.trim().slice(0,1)&&">"===u.trim().slice(-1)?u:`<div>${u}</div>`,(null!==(r=o.assignedElementId)&&void 0!==r?r:e.id)&&(d.children[0].id=null!==(n=o.assignedElementId)&&void 0!==n?n:e.id),null===(c=null===(i=d.childNodes[0])||void 0===i?void 0:i.setAttribute)||void 0===c||c.call(i,"data-convert",""),a.replaceChild(d.childNodes[0],e);const h=a.children[s];f[t]=h,l&&h&&(h.dataset.convertChangeId=String(l))})),o.innerText&&f.forEach((e=>{var t;const r=document.createElement("textarea");r.innerHTML=this.replaceCustomVariables(o.innerText),e.innerText=r.value,null===(t=null==e?void 0:e.setAttribute)||void 0===t||t.call(e,"data-convert",""),r.remove()}));const g=[];return o.insertHtml&&f.forEach((r=>{Object.keys(o.insertHtml).forEach((n=>{if(o.insertHtml[n]){const i=this.insertAdjacentHTML(r,n,o.insertHtml[n],e);if(!(i instanceof HTMLElement))return;i.dataset[`convertInsert${(0,t.capitalizeString)(n)}Html`]=e,l&&i.dataset.convertChangeId!==String(l)&&(i.dataset.convertChangeId=String(l)),g.push(i)}}))})),o.insertImage&&f.forEach((e=>{const t=this.insertAdjacentHTML(e,"afterbegin",o.insertImage);g.push(t)})),o.imageSourceSet&&f.forEach((e=>{const t=this.insertAdjacentHTML(e,"afterbegin",o.imageSourceSet);g.push(t)})),o.styles&&f.forEach((t=>{this.applyStyles(t,e,o.styles,o.setImageAsBadge)})),o.rearrange>=0&&this.rearrange(f[0],o.rearrange),{elements:f,insertedElements:g}}};e.default=l}(),e=n}(),window.convert_temp=window.convert_temp||{},convert_temp.toolkit=e.default}();
		
			
			window.convert = window.convert || {};
			if (window.convert_temp) {
				if (convert_temp.jQuery) convert.$ = convert_temp.jQuery;
				convert.T = window.convert_temp.toolkit;
				delete window.convert_temp;
			}
			
		
		const convertMap={"fire":"S","args":"D","err":"M","removeListeners":"C","experience":"L","variation":"N","match_type":"Wt","matching":"Qt","tld":"Zt","hosts":"Yt","splitTests":"Ae","enableVariation":"Ne","triggerExperimentVariation":"Te","triggerExperienceVariation":"Pe","variationId":"qe","assignVariation":"Ve","executeMissingDataExperiences":"Be","visitorId":"ze","triggerIntegrations":"Ge","checkExperiments":"He","checkExperiences":"We","doNotRunExperiences":"Qe","disableExperience":"Je","enableExperience":"Ke","disableVariation":"Ze","executeExperiment":"Ye","executeExperience":"Xe","executeExperienceLooped":"ii","experiences":"ni","breakExecution":"ai","isPreview":"ui","splitTest":"gi","debugData":"fi","global_js":"ki","variations":"Si","changes":"$i","placeholders":"Ci","settings":"Ei","project":"ji","putData":"Pi","bucketing":"qi","eventType":"Vi","runVariation":"Qi","locations":"Ki","trigger":"Zi","firstTime":"Yi","isQAOverlay":"Xi","previewExperience":"ts","isAudienceAgnostic":"es","decidedVariation":"ss","forcedExperience":"rs","selectVariationById":"us","visitorProperties":"gs","enableTracking":"ws","environment":"Is","experience_id":"xs","variation_id":"ks","experienceName":"Ss","experience_name":"$s","variationName":"Ds","global_css":"Es","split_original":"Ts","consentRequired":"Vs","traffic_allocation":"Bs","secure":"zs","forceCookieSecure":"Js","experiencesGoals":"Dr","goals":"Mr","currentData":"Er","domains":"Fr","geo":"Gr","weather":"Hr","sessionHash":"sn","archived_experiences":"cn","durable_visitor_id":"ln","returning":"un","activatedFirstTime":"Mn","activated_first_time":"Cn","isPreviewURL":"jn","segmentId":"Nn","selectCustomSegmentsByIds":"Tn","goalId":"Vn","goal_id":"Un","triggerConversion":"wo","customDimensions":"yo","triggerConversions":"Io","sendRevenue":"bo","fromAutoPickRevenue":"ko","forceMultiple":"So","pushRevenue":"$o","recheck_goals":"Do","recheckGoals":"Mo","processDone":"jo","tracked_items":"To","triggering_type":"zo","only_where_experience_runs":"Jo","ga_event":"th","bucketingData":"oh","goalData":"hh","min_order_value":"ah","max_order_value":"dh","account_id":"xh","contentSecurityPolicyNonce":"kh","setClientLevel":"Oh","customDomain":"Nh","isTrackingEnabled":"qh","getVisitorSegments":"Vh","pluginId":"Bh","releaseQueue":"zh","placeVisitorIntoSegment":"Kh","checkSegments":"Zh","checkSegmentLooped":"Xh","putSegments":"da","screenWidth":"ma","screenHeight":"_a","isRuleMatched":"La","OR":"Na","negated":"qa","AND":"Va","OR_WHEN":"Ba","rule_type":"Ga","utc_offset":"Ka","getUrl":"ec","getUrlWithQuery":"rc","getQueryString":"nc","getPageTagPageType":"hc","getPageTagCategoryId":"ac","getPageTagCategoryName":"lc","getPageTagProductSku":"dc","getPageTagProductName":"uc","getPageTagProductPrice":"gc","getPageTagCustomerId":"fc","getPageTagCustom1":"vc","getPageTagCustom2":"mc","getPageTagCustom3":"_c","getPageTagCustom4":"wc","getWeatherCondition":"yc","getJsCondition":"Ic","useSignals":"bc","getIsDesktop":"xc","getIsMobile":"kc","getIsTablet":"Sc","getUserAgent":"$c","getOs":"Dc","getBrowserVersion":"Mc","getBrowserName":"Cc","getProjectTimeMinuteOfHour":"Ec","getProjectTimeHourOfDay":"Oc","getProjectTimeDayOfWeek":"jc","getLocalTimeMinuteOfHour":"Ac","getLocalTimeHourOfDay":"Rc","getLocalTimeDayOfWeek":"Lc","getBucketedIntoSegment":"Nc","getBucketedIntoExperience":"Tc","getVisitsCount":"Pc","getVisitorType":"qc","getVisitorId":"Vc","getVisitorDataExists":"Uc","getCookie":"Bc","getVisitDuration":"Fc","getGoalTriggered":"zc","getPagesVisitedCount":"Gc","getLanguage":"Hc","getDaysSinceLastVisit":"Wc","getRegion":"Qc","getCountry":"Jc","getCity":"Kc","getAvgTimePage":"Zc","getSourceName":"Yc","getMedium":"Xc","getKeyword":"el","getCampaign":"il","redistribute":"gl","batchSize":"Il","releaseInterval":"bl","sdkKey":"Ol","enrichData":"Ll","visitors":"Nl","tracking":"Pl","disableTracking":"Wl","matchRulesByField":"ud","locationProperties":"gd","selectLocations":"yd","identityField":"Id","site_area":"bd","audiences":"xd","matching_options":"Sd","throttleChanges":"Cu","useMutationObserver":"Eu","showBody":"Ru","currentExperiences":"Wu","changeId":"Ju","renderComplete":"eg","usePolling":"og","useSPAOptimizations":"bg","currentUrl":"Sg","isRedirect":"$g","isEditor":"Dg","multipage_pages":"Bg","percentage":"Zg","allow_crossdomain_tracking":"ff","integrations":"Sf","google_analytics":"Cf","integration":"Lf","integrationVariables":"Tf","data_anonymization":"qf","isIntercepting":"rp","auto_revenue_tracking":"op","quantity":"hp","no_wait_pageview":"lp","measurementId":"fp","user_id":"wp","user_properties":"yp","_elevar_internal":"Ip","cookie_expires":"bp","getSegments":"Dp","identify":"sv","preventBodyAutoshow":"rv","resetData":"nv","fromApi":"ov","consentGiven":"hv","setIntegrationVariable":"av","triggerLocation":"cv","enablePreview":"lv","disablePreview":"dv","onAdditionalData":"uv","getAllVisitorData":"fv","getCurrentVisitorData":"vv","getUserData":"mv","getUrlParameter":"_v","crazyegg":"Fv","clicktale":"zv","hotjar":"Gv","baidu":"Hv","clicky":"Wv","cnzz":"Qv","econda":"Jv","eulerian":"Kv","gosquared":"Zv","heapanalytics":"Yv","mouseflow":"Xv","piwik":"tm","segmentio":"im","sitecatalyst":"sm","ysance":"rm","custom_domain":"am","preview":"lm","isLocationAgnostic":"dm","editor":"um","delayRun":"pm","do_not_track":"Mm","global_privacy_control":"Cm","runExperiences":"Rm","variables":"Tm","global_javascript":"qm","global_javascript_placeholders":"Hm","locationAgnostic":"Jm","audienceAgnostic":"Km","visitor_insights":"e_","sampling_rate":"i_","tracking_id":"s_","customDomainVersion":"r_","visitorInsightsId":"n_","nonCollectingExperiences":"o_","signals_enabled":"h_","delayContinuousActivation":"a_","interceptEventsEarly":"c_","customVariable":"l_","browsing":"u_","thisRun":"f_","kissmetrics":"dC","mixpanel":"kR","luckyorange":"Xk","googletagmanager":"Uf","microsoft_clarity":"We","twipla":"mr","woopra":"De","yandex":"ao"};const convertPlaceholders = {};(()=>{var t,e,i,s,r,n,o,h,a,c=Object.create,l=Object.defineProperty,d=Object.getOwnPropertyDescriptor,u=Object.getOwnPropertyNames,g=Object.getPrototypeOf,f=Object.prototype.hasOwnProperty,p=(t=function(t){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+t+'" is not supported')},typeof require<"u"?require:typeof Proxy<"u"?new Proxy(t,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):t),v=(e={o(t,e){!function(){let t=this,i=t=>(new TextEncoder).encode(t);function s(t,e){let s,r,n,o,h,a,c,l;for("string"==typeof t&&(t=i(t)),s=3&t.length,r=t.length-s,n=e,h=3432918353,a=461845907,l=0;l<r;)c=255&t[l]|(255&t[++l])<<8|(255&t[++l])<<16|(255&t[++l])<<24,++l,c=(65535&c)*h+(((c>>>16)*h&65535)<<16)&4294967295,c=c<<15|c>>>17,c=(65535&c)*a+(((c>>>16)*a&65535)<<16)&4294967295,n^=c,n=n<<13|n>>>19,o=5*(65535&n)+((5*(n>>>16)&65535)<<16)&4294967295,n=27492+(65535&o)+(((o>>>16)+58964&65535)<<16);switch(c=0,s){case 3:c^=(255&t[l+2])<<16;case 2:c^=(255&t[l+1])<<8;case 1:c^=255&t[l],c=(65535&c)*h+(((c>>>16)*h&65535)<<16)&4294967295,c=c<<15|c>>>17,c=(65535&c)*a+(((c>>>16)*a&65535)<<16)&4294967295,n^=c}return n^=t.length,n^=n>>>16,n=2246822507*(65535&n)+((2246822507*(n>>>16)&65535)<<16)&4294967295,n^=n>>>13,n=3266489909*(65535&n)+((3266489909*(n>>>16)&65535)<<16)&4294967295,n^=n>>>16,n>>>0}let r=s;if(r.v2=function(t,e){"string"==typeof t&&(t=i(t));let s,r=t.length,n=e^r,o=0;for(;r>=4;)s=255&t[o]|(255&t[++o])<<8|(255&t[++o])<<16|(255&t[++o])<<24,s=1540483477*(65535&s)+((1540483477*(s>>>16)&65535)<<16),s^=s>>>24,s=1540483477*(65535&s)+((1540483477*(s>>>16)&65535)<<16),n=1540483477*(65535&n)+((1540483477*(n>>>16)&65535)<<16)^s,r-=4,++o;switch(r){case 3:n^=(255&t[o+2])<<16;case 2:n^=(255&t[o+1])<<8;case 1:n^=255&t[o],n=1540483477*(65535&n)+((1540483477*(n>>>16)&65535)<<16)}return n^=n>>>13,n=1540483477*(65535&n)+((1540483477*(n>>>16)&65535)<<16),n^=n>>>15,n>>>0},r.v3=s,typeof e<"u")e.exports=r;else{let e=t.murmur;r.noConflict=function(){return t.murmur=e,r},t.murmur=r}}()}},function(){return i||(0,e[u(e)[0]])((i={exports:{}}).exports,i),i.exports}),m=class{constructor(t,{h:e}={}){this.u={},this.p={},this._=e,this.I=t?.k||(t=>t)}on(t,e){(this.u[t]=this.u[t]||[]).push(e),Object.hasOwnProperty.call(this.p,t)&&this.S(t,this.p[t].D,this.p[t].M)}C(t){Object.hasOwnProperty.call(this.u,t)&&delete this.u[t],Object.hasOwnProperty.call(this.p,t)&&delete this.p[t]}S(t,e=null,i=null,s=!1){for(let s of this.u[t]||[])if(Object.hasOwnProperty.call(this.u,t)&&"function"==typeof s)try{s.apply(null,[this.I(e),i])}catch{}s&&!Object.hasOwnProperty.call(this.p,t)&&(this.p[t]={D:e,M:i})}},_=((s=_||{}).O="convert.com_variation_not_decided",s),w=["events","Mr","xd","Ki","segments","ni","cn","experiences.variations","features","features.variables"],y={j:"Mr",A:"xd",location:"Ki",R:"segments",L:"ni",N:"experiences.variations",T:"features"},I="Unsupported response type",b=((r=b||{})[r.P=0]="TRACE",r[r.V=1]="DEBUG",r[r.U=2]="INFO",r[r.B=3]="WARN",r[r.ERROR=4]="ERROR",r[r.F=5]="SILENT",r),x=((n=x||{}).G="log",n.P="trace",n.V="debug",n.U="info",n.B="warn",n.ERROR="error",n),k=((o=k||{}).H="convert.com_no_data_found",o.W="convert.com_need_more_data",o),S=((h=S||{}).J="country",h.K="browser",h.Z="devices",h.Y="source",h.X="campaign",h.tt="visitorType",h.et="customSegments",h),$="data-convert",D="convert-hide-body",M="convert-css",C=["trace","debug","info","warn","error","log"],E=[{s:"google.",q:"q"},{s:"search.yahoo.",q:"p"},{s:"bing.com/search",q:"q"},{s:"search.about.com",q:"q"},{s:"alexa.com/search",q:"q"},{s:"ask.com",q:"q"},{s:"aol/search",q:"q"},{s:"yandsearch",q:"text"}],O={it:1,st:1,rt:1,nt:1,ot:1,ht:1,ct:1,lt:1,dt:1,ut:1,gt:1,ft:1,vt:1,_t:1,wt:1,yt:1,It:1,bt:1,xt:1,kt:1,St:1,$t:1,Dt:1,Mt:1,Ct:1,Et:1,Ot:1,jt:1},j={At:1,Rt:1,Lt:1},A=new Error("Aborting execution."),R=((a=R||{}).Nt="g",a.Tt="v",a);function L(t){return Array.isArray(t)&&t.length>0}function N(t,e,i,s=!1){try{if("object"==typeof t){let i=e.split(".").reduce((t,e)=>t[e],t);if(i||s&&(!1===i||0===i))return i}}catch{}return typeof i<"u"?i:null}function T(...t){let e=t=>t&&"object"==typeof t;return t.reduce((t,i)=>(Object.keys(i).forEach(s=>{let r=t[s],n=i[s];t[s]=Array.isArray(r)&&Array.isArray(n)?[...new Set([...n,...r])]:e(r)&&e(n)?T(r,n):n}),t),{})}function P(t){return"object"==typeof t&&null!==t&&Object.keys(t).length>0}var q=(t,e)=>{if(t===e)return!0;if("object"!=typeof t||"object"!=typeof e||null==t||null==e)return!1;let i=Object.keys(t),s=Object.keys(e);if(i.length!=s.length)return!1;for(let r of i){if(!s.includes(r))return!1;if("function"==typeof t[r]||"function"==typeof e[r]){if(t[r].toString()!=e[r].toString())return!1}else if(!q(t[r],e[r]))return!1}return!0},V=((t,e,i)=>(i=null!=t?c(g(t)):{},((t,e,i,s)=>{if(e&&"object"==typeof e||"function"==typeof e)for(let i of u(e))!f.call(t,i)&&void 0!==i&&l(t,i,{get:()=>e[i],enumerable:!(s=d(e,i))||s.enumerable});return t})(t&&t.Pt?i:l(i,"default",{value:t,enumerable:!0}),t)))(v());function U(t){return t.replace(/(?:^\w|[A-Z]|\b\w)/g,function(t,e){return 0===e?t.toLowerCase():t.toUpperCase()}).replace(/\s+/g,"")}function B(t,e=9999){return V.default.v3(String(t),e)}function F(t){if("number"==typeof t)return Number.isFinite(t);if("string"!=typeof t||!/^-?(?:(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?|\.\d+)$/.test(t))return!1;let e=parseFloat(t.replace(/,/g,""));return Number.isFinite(e)}function z(t){if("number"==typeof t)return t;let e=String(t).split(",");return parseFloat("0"==e[0]?String(t).replace(/,/g,"."):String(t).replace(/,/g,""))}var G=class{static equals(t,e,i){return Array.isArray(t)?this.qt(-1!==t.indexOf(e),i):P(t)?this.qt(-1!==Object.keys(t).indexOf(String(e)),i):(t=String(t),e=String(e),t=t.valueOf().toLowerCase(),e=e.valueOf().toLowerCase(),this.qt(t===e,i))}static less(t,e,i){return typeof(t=F(t)?z(t):t)==typeof(e=F(e)?z(e):e)&&this.qt(t<e,i)}static lessEqual(t,e,i){return typeof(t=F(t)?z(t):t)==typeof(e=F(e)?z(e):e)&&this.qt(t<=e,i)}static contains(t,e,i){return t=String(t),e=String(e),t=t.valueOf().toLowerCase(),0===(e=e.valueOf().toLowerCase()).replace(/^([\s]*)|([\s]*)$/g,"").length?this.qt(!0,i):this.qt(-1!==t.indexOf(e),i)}static isIn(t,e,i=!1,s="|"){let r=String(t).split(s).map(t=>String(t));"string"==typeof e&&(e=e.split(s)),Array.isArray(e)||(e=[]),e=e.map(t=>String(t).valueOf().toLowerCase());for(let t=0;t<r.length;t++)if(-1!==e.indexOf(r[t]))return this.qt(!0,i);return this.qt(!1,i)}static startsWith(t,e,i){return t=String(t).valueOf().toLowerCase(),e=String(e).valueOf().toLowerCase(),this.qt(0===t.indexOf(e),i)}static endsWith(t,e,i){return t=String(t).valueOf().toLowerCase(),e=String(e).valueOf().toLowerCase(),this.qt(-1!==t.indexOf(e,t.length-e.length),i)}static regexMatches(t,e,i){t=String(t).valueOf().toLowerCase(),e=String(e).valueOf();let s=new RegExp(e,"i");return this.qt(s.test(t),i)}static exists(t,e,i){return this.qt(null!=t&&""!==t,i)}static Vt(t,e,i){return this.qt(null==t||""===t,i)}static qt(t,e=!1){return e?!t:t}};G.equalsNumber=G.equals,G.matches=G.equals,G.doesNotExist=G.Vt;var H=G,W="ConvertAgent/1.0",Q=t=>!["GET","HEAD","DELETE","TRACE","OPTIONS"].includes(t.toUpperCase()),J=(t,e,i)=>{let s="";return P(t)&&!Q(e)&&(s="old-nodejs"!==i.runtime?Object.keys(t).map(e=>`${encodeURIComponent(e)}=${encodeURIComponent(t[e])}`).join("&"):i.Ut.stringify(t)),s&&`?${s}`},K={request(t){let e=t?.method?.toUpperCase()||"GET",i=t?.path?t.path.startsWith("/")?t.path:`/${t.path}`:"",s=t.Bt.endsWith("/")?t.Bt.slice(0,-1):t.Bt,r=t?.responseType||"json",n=(()=>{if(typeof window<"u")return{runtime:"browser"};if(typeof self<"u"&&"function"==typeof self?.importScripts)return{runtime:"browser"};if("function"==typeof fetch)return{runtime:"server-with-fetch"};try{return{runtime:"old-nodejs",url:p("url"),Ft:p("http"),zt:p("https"),Ut:p("querystring")}}catch{}return{runtime:"unknown"}})();return new Promise((o,h)=>{if("browser"===n.runtime||"server-with-fetch"===n.runtime){let a={method:e,keepalive:!0};t?.headers&&(a.headers=t.headers),"browser"!==n.runtime&&(a.headers||(a.headers={}),a.headers["Gt"]=W),t?.data&&Q(e)&&(a.body=JSON.stringify(t.data));let c=`${s}${i}${J(t?.data,e,n)}`;"post"===e.toLowerCase()&&typeof navigator<"u"&&navigator?.sendBeacon?navigator.sendBeacon(c,a.body)?o({data:!0,status:200,statusText:"The user agent successfully queued the data for transfer"}):h({message:I}):fetch(c,a).then(async t=>{if(200===t.status){let e={status:t.status,statusText:t.statusText,headers:t.headers,data:null};switch(r){case"json":e.data=await t.json();break;case"arraybuffer":e.data=await t.arrayBuffer();break;case"text":e.data=t;break;default:return void h({message:I})}o(e)}else h({message:t.statusText,status:t.status})}).catch(t=>{h({message:t?.message,status:t?.status,statusText:t?.statusText})})}else if("old-nodejs"===n.runtime){let a=n.url.parse(s);a.port||(a.port="https:"===a.protocol?"443":"80");let c=a.path.endsWith("/")?a.path.slice(0,-1):a.path,l="https:"===a.protocol?n.zt:n.Ft,d=[],u={hostname:a.hostname,path:`${c}${i}${J(t?.data,e,n)}`,port:a.port,method:e},g=t?.data&&Q(e)?JSON.stringify(t.data):null;t?.headers&&(u.headers=t.headers),u.headers||(u.headers={}),u.headers["Gt"]=W,g&&(u.headers["Ht"]=Buffer.byteLength(g));let f=l.request(u,t=>{t.on("data",t=>d.push(t)),t.on("end",()=>{if(200===t.statusCode){let e=Buffer.concat(d),i=e.toString(),s={status:t.statusCode,statusText:t.statusMessage,headers:t.headers,data:null};switch(r){case"json":s.data=i?JSON.parse(i):"";break;case"arraybuffer":s.data=e?.buffer;break;case"text":s.data=t;break;default:return void h({message:I})}o(s)}else h({message:t.statusMessage,status:t.statusCode})})});f.on("error",t=>{let e=t;h({message:e?.message,status:e?.code,statusText:e?.statusText})}),g&&f.write(g),f.end()}else h({message:"Unable to perform network request"})})}},Z=(t,e,i=!1)=>{if("regexMatches"===e?.Qt?.Wt){let e=new URL(t);return i||(e.search=""),e.toString()}let s=String(e?.value??""),r=new URL(t);if(!(t=>{if(t.startsWith("http"))return!1;try{return new RegExp(t,"i"),!0}catch{return!1}})(s)&&s)try{let t=new URL(s,r.origin),e=t.pathname.endsWith("/");if(e&&!r.pathname.endsWith("/")?r.pathname=`${r.pathname}/`:!e&&r.pathname.length>1&&r.pathname.endsWith("/")&&(r.pathname=r.pathname.slice(0,-1)),i){let e=t.pathname.endsWith("/")&&""!==t.search,i=!t.pathname.endsWith("/")&&""!==t.search;e&&!r.pathname.endsWith("/")?r.pathname+="/":i&&r.pathname.endsWith("/")&&(r.pathname=r.pathname.slice(0,-1))}else r.search=""}catch{i||(r.search="")}else i||(r.search="");return r.toString()},Y=(t,e=new WeakMap)=>{if("object"!=typeof t||null===t)return"function"==typeof t?t.toString():t;if(e.has(t))return e.get(t);if(Array.isArray(t)){let i=t.map(t=>Y(t,e));return e.set(t,i),i}if(P(t)){let i={};e.set(t,i);for(let s of Object.keys(t))Object.defineProperty(i,s,{get:()=>Y(t[s],e),set:e=>t[s]="function"==typeof t?e.toString():e,enumerable:!0,configurable:!0});try{return JSON.parse(JSON.stringify(i))}catch({}){}}return t},X=(t,e=!1)=>{if(typeof convertMap>"u")return t;if(e){for(let e in convertMap)if(convertMap[e]===t)return e;return t}return convertMap[t]||t},tt=(t,e=!1,i=new WeakMap)=>{if(typeof convertMap>"u"||"object"!=typeof t||null===t)return t;if(i.has(t))return i.get(t);if(Array.isArray(t)){let s=t.map(t=>tt(t,e,i));return i.set(t,s),s}if(P(t)){let s={};i.set(t,s);for(let r of Object.keys(t)){let n=X(r,e);Object.defineProperty(s,n,{get:()=>tt(t[r],e,i),set:e=>t[r]=e,enumerable:!0,configurable:!0})}return s}return t},et=(t,e)=>{if(t){for(let e in t)delete t[e],delete t[X(e)];for(let i in e)t[X(i)]=tt(e[i])}else typeof console<"u"&&console.error&&console.error("Object in scope must have a predefined value!")},it=t=>{if((t=>{if("object"!=typeof t||null===t)return!1;if(Array.isArray(t)){for(let e of t)if("function"==typeof e)return!1;return!0}let e=Object.getPrototypeOf(t);if(null!==e&&e!==Object.prototype)return!1;let i=Object.getOwnPropertyDescriptors(t);for(let t in i){let e=i[t];if(e.get||e.set||"function"==typeof e.value)return!1}return!0})(t))try{return structuredClone(t)}catch{}return"object"==typeof t&&null!==t?Array.isArray(t)?t.map(t=>it(t)):P(t)?Object.keys(t).reduce((e,i)=>(e[i]=it(t[i]),e),{}):Object.assign(Object.create(Object.getPrototypeOf(t)),t):t},st=(t,{Jt:e=!1,Kt:i}={})=>{if(e){if(!t||"object"!=typeof t||"function"==typeof t.then)return t;let e=it(t),i=t=>{if(Array.isArray(t))t.forEach(i);else if(t&&"object"==typeof t){void 0!==t.id&&void 0!==t.key&&delete t.key;for(let e of Object.keys(t))i(t[e])}};return i(e),e}return"string"==typeof t&&void 0!==i?t.replace(/[^a-zA-Z\-_.\s0-9]/g,"").slice(0,i):t},rt=(t,e)=>t.reduce((t,i,s)=>{let r;return r=P(i)?i[e]||s:i,t[r]=i||"",t},{}),nt=t=>t.filter((e,i)=>t.findIndex(t=>q(t,e))===i),ot=t=>{if("boolean"==typeof t)return t;switch(String(t).toLowerCase()){case"true":case"1":return!0}return!1};function ht(t,e=500){let i,s;return(...r)=>{let n=Date.now();i&&n<i+e?(s&&clearTimeout(s),s=setTimeout(()=>{i=Date.now(),t.apply(this,Array.prototype.slice.apply(r))},e-(n-i))):(i=n,t.apply(this,Array.prototype.slice.apply(r)))}}function at(t,e=100,i=!1){let s;return(...r)=>{let n=i&&!s;clearTimeout(s),s=setTimeout(()=>{s=null,i||t.apply(this,Array.prototype.slice.apply(r))},e),n&&t.apply(this,Array.prototype.slice.apply(r))}}var ct=(t,e)=>{let i=`www.${t}`,s=new RegExp(`^${e.replace(/\./g,"\\.").replace(/\?/g,"\\?").split("*").join(".*?")}$`);return s.test(i)||s.test(t)},lt=(t,e)=>{let i;if(t.find(({Zt:t})=>t===e))return`.${e}`;for(let{Zt:s,Yt:r}of t)if(r.find(t=>t.includes(e)||ct(e,t))){i=`.${s}`;break}return i||!1},dt=t=>JSON.stringify(t).replace(/,/g,"-").replace(/:/g,".").replace(/"/g,""),ut=t=>{if("string"!=typeof t)return{};try{return JSON.parse(t.replace(/-/g,",").replace(/\./g,":").replace(/([A-Za-z0-9]+):/g,'"$1":'))}catch({stack:e,message:i}){return typeof console<"u"&&console.error&&(console.error("Convert:",e||i),console.error("Convert:",t.replace(/-/g,",").replace(/\./g,":").replace(/([A-Za-z0-9]+):/g,'"$1":'))),{}}},gt=t=>{if(!t)return t;try{return decodeURIComponent(t.replace(/%(?![0-9a-fA-F]{2})/g,"%25"))}catch{return decodeURIComponent(t.replace(/%[0-9a-fA-F]{2}/g,"%20"))}},ft=t=>{try{return t!==decodeURIComponent(t)}catch{return!1}},pt=({url:t,attributes:e={}})=>new Promise((i,s)=>{let r=document.createElement("script");r.src=t;for(let t in e)r.setAttribute(t,e[t]);r.onload=()=>i(),r.onerror=t=>s(t);let n=document.getElementsByTagName("script")[0];n?n.parentNode.insertBefore(r,n):typeof console<"u"&&console.warn&&console.warn("Unable to find any script element in this document!")}),vt=t=>"function"==typeof t[Symbol.iterator],mt=(t,e)=>{"loading"!==document.readyState?setTimeout(()=>t(),1):document.addEventListener("DOMContentLoaded",()=>t(),{signal:e})},_t=(t,{scope:e=window,Xt:i=20,interval:s=300}={})=>{let r=0,n=async o=>{let h;h="function"==typeof t?await t():e?.[t],h?o(h):r<i?(r++,setTimeout(()=>n(o),s)):o()};return new Promise(t=>n(t))},wt=t=>{if(!t||"string"!=typeof t)return t;let e="",i=0,s=t.length,r=r=>{for(e+=r,i++;i<s&&t[i]!==r;)"\\"===t[i]&&i+1<s?(e+=t[i]+t[i+1],i+=2):(e+=t[i],i++);i<s&&(e+=t[i],i++)};for(;i<s;){let n=t[i],o=t[i+1];if("'"!==n&&'"'!==n&&"`"!==n)if("/"!==n||"/"!==o)if("/"!==n||"*"!==o)e+=n,i++;else for(i+=2;i<s-1;){if("*"===t[i]&&"/"===t[i+1]){i+=2;break}i++}else for(;i<s&&"\n"!==t[i]&&"\r"!==t[i];)i++;else r(n)}return e},yt=t=>"1"===String(t),It=["convert_action","reed_action","convert_e","convert_v","reed_a","_conv_eignore","_conv_eforce","conveforce","convert_disable","convert_log_level","convert_render","_conv_disable_spa_optimizations","convert_optout","convert_canceloptout","_conv_domtimeout","_conv_codecheck","reedge_codecheck","_conv_domain_id","visa_h","visa_d"],bt={v0:["REED_page_type","_conv_page_type"],v1:["REED_category_id","_conv_category_id"],v2:["REED_category_name","_conv_category_name"],v3:["REED_product_sku","_conv_product_sku"],v4:["REED_product_name","_conv_product_name"],v41:["REED_product_price","_conv_product_price"],v5:["REED_customer_id","_conv_customer_id"],cv1:["REED_custom_v1","_conv_custom_v1"],cv2:["REED_custom_v2","_conv_custom_v2"],cv3:["REED_custom_v3","_conv_custom_v3"],cv4:["REED_custom_v4","_conv_custom_v4"]},xt=class{constructor(t,e){this.te=e,this.href=t||document.location.href,e||(this.href=this.href.toLowerCase()),this.object=this.parse(t),this.query=this.getQuery(this.object?.query),this.hash=this.ee(this.object?.hash)}ie(){return`${this.object.protocol}//${this.object.host}${this.object.pathname}`}parse(t){if(t){let e=t.startsWith("http")?t:`${location.protocol}//${location.host}${t.startsWith("/")?t:`/${t}`}`,i=new URL(this.te?e:e.toLowerCase());return{hash:i.hash.slice(1),host:i.host,hostname:i.hostname,pathname:i.pathname,protocol:i.protocol,query:i.search.slice(1)}}return{hash:document.location.hash.slice(1),host:document.location.host,hostname:document.location.hostname,pathname:document.location.pathname,protocol:document.location.protocol,query:document.location.search.slice(1)}}create(t=[],{se:e=!1}={}){let i=this.ie(),s=Object.keys(this.query).filter(e=>!t.includes(e));s.length&&(i+=`?${s.map(t=>{let i=this.query[t];if(e){let e=this.re?.[t];if(void 0!==e&&this.ne(e)===i)return`${t}=${e}`}return`${t}=${ft(i)?i:encodeURIComponent(i)}`}).join("&")}`);let r=Object.keys(this.hash).filter(e=>!t.includes(e));return r.length&&(i+=`#${r.map(t=>{let e=this.hash[t];return`${t}${e?`=${ft(e)?e:encodeURIComponent(e)}`:""}`}).join("&")}`),i}ne(t){try{return gt((t??"").replace(/\+/g,"%20"))}catch{return String(t).replace(/\+/g," ")}}getQuery(t){if(this.query&&!t)return this.query;t||(t=this.object?.query);let e,i,s,r={},n={},o=t?.split("&")||[];for(i=0,s=o.length;i<s;i++){if(!o[i].trim())continue;e=o[i].split("=");let t=e.shift(),s=e.join("=");t.trim()&&(n[t]=s??"",r[t]=this.ne(s))}return this.query=r,this.re=n,r}ee(t){if(this.hash&&!t)return this.hash;if(!t)return{};let e,i,s,r={},n=(t||this.object?.hash||"").split("&");for(i=0,s=n.length;i<s;i++){e=n[i].split("=");let t=e.shift(),s=e.join("=");if(t.trim())try{r[t]=s?gt(s.replace(/\+/g,"%20")):""}catch{r[t]=s?String(s).replace(/\+/g," "):""}}return this.hash=r,r}},kt=class{constructor({config:t,data:e,state:i,oe:s,request:r,remote:n,he:o,ae:h,h:a,ce:c,le:l,de:d,ue:u,segments:g,visitor:f}){this.ge=t,this.fe=e,this.pe=i,this.ve=r,this.me=n,this._e=o,this._=a,this.we=s,this.ye=h,this.Ie=c,this.be=l,this.xe=d,this.ke=u,this.Se=g,this.$e=f,this.De=[],this.Me=!1,this.Ce=new Set,this.Ee=[],this.Oe={},this.je={},this.pe.Ae={},this.Re=2400,this.Le=!1,this.ye.on("convert.com_no_data_found",t=>{let{experienceId:e}=tt(t);this.De.push(e)}),this.ye.on("convert.com_need_more_data",t=>{let{experienceId:e}=tt(t);this.Ee.push(e)}),this.ye.on("enable_variation",(...t)=>this.Ne(tt(t,!0))),this._e.Te=this._e.Pe=(...t)=>{let[e]=t;if(P(e))this.Pe(e);else{let[e,i]=t;this.Pe({experienceId:e,qe:i})}},this._e.Ve=(...t)=>{let[e]=t;if(P(e))this.Ue({...e,force:!0});else{let[e,i]=t;this.Ue({experienceId:e,qe:i,force:!0})}},this._e.Be=(...t)=>{let[e]=t;if(P(e))this.Fe(e);else{let[e,i]=t;this.Fe({ze:i,Ge:e})}},this._e.He=this._e.We=(...t)=>{let[e]=t;if(P(e))this.Fe(e);else{let[e,i]=t;this.Fe({ze:i,Ge:e})}},this._e.Qe=()=>{this.Le=!0},this._e.Je=(...t)=>{let[e]=t;if(P(e))this.Je(e);else{let[e]=t;this.Je({experienceId:e})}},this._e.Ke=(...t)=>{let[e]=t;if(P(e))this.Ke(e);else{let[e]=t;this.Ke({experienceId:e})}},this._e.Ze=(...t)=>{let[e]=t;if(P(e))this.Ze(e);else{let[e,i]=t;this.Ze({experienceId:e,qe:i})}},this._e.Ne=(...t)=>{let[e]=t;if(P(e))this.Ne(e);else{let[e,i]=t;this.Ne({experienceId:e,qe:i})}},this._e.Ye=this._e.Xe=(...t)=>{let[e]=t;if(P(e))this.ti({...e,ei:!0});else{let[e,i,s,r]=t;this.ti({experienceId:e,ze:s,Ge:i,logLevel:r,ei:!0})}},this._e.ii=this._e.ii=(...t)=>{let[e]=t;if(P(e))this.ri(e);else{let[e,i,s]=t;this.ri({experienceId:e,ze:s,Ge:i})}},window.convert[X("executeExperiment",!0)]=window.convert[X("executeExperience",!0)]=this._e.Xe,window.convert[X("executeExperimentLooped",!0)]=window.convert[X("executeExperienceLooped",!0)]=this._e.ii}process({ni:t,Ge:e=!0}){if(this.Le)return void this.ye.S("process_experiences_complete",{ze:this.$e.id,oi:!0,Ge:e});let i=this.ve.url.query?._conv_eignore?.split?.(",")||[],s=!(!i.length||"all"!==i[0].toLowerCase());for(let{id:e,type:r,version:n}of t)i.includes(e)||s||(Number(n)<6||"split_url"===r)&&this.pe.Ae[e]||(this.hi({experienceId:e,ze:this.$e.id}),this.pe?.ai&&this.ai());this.De.length&&this.ye.S("get_additional_data",{ze:this.$e.id,Ge:e})}ci(){if(P(this.pe.Ae))return this.pe.Ae;this.pe.Ae=this.$e.cookies.getData("_conv_sptest")||{},P(this.pe.Ae)||(this.pe.Ae=this.we.get("conv_split_variation")||{});let t=!1;if(P(this.pe.Ae)||(this.pe.Ae=this.$e.li()||{},t=!!Object.keys(this.pe.Ae).length),P(this.pe.Ae)){for(let e in this.pe.Ae){String(this.ge.ni[e]?.type||"Split URL").toUpperCase();let i,s=new xt(this.ve.url.href).create(It);if("object"==typeof this.pe.Ae[e]){let{value:t,time:r=0,di:n}=this.pe.Ae[e]||{};if(r>=Date.now()&&(i=String(t)),n===B(s)){delete this.pe.Ae[e];continue}}else{let t=String(this.pe.Ae[e]);if(t.includes("+")){let[r,n]=t.split("+");if(F(n)&&Number(n)===B(s)){delete this.pe.Ae[e];continue}i=r}else i=t}if(i)if(i.includes("preview"))this.pe.ui=!0;else{if(this.fe?.fi?.ni?.gi===e&&this.me.log({v:i},{cookies:this.$e.cookies,request:this.ve,from:"splitTestCookie",visitor:this.$e}),this.pi(e,i)){delete this.pe.Ae[e];continue}this.mi({experienceId:e,qe:i,_i:t}),this.$e.wi({experienceId:e,qe:i})}else delete this.pe.Ae[e]}this.$e.cookies.deleteData("_conv_sptest"),this.we.delete("conv_split_variation"),this.$e.yi()}return this.pe.Ae}ai({force:t}={}){if(t||this.$e.cookies.enabled){for(let t in this.je)if(this.je[t])try{clearTimeout(this.je[t]),this.je[t]=null}catch({}){}throw this.ye.S("save_referrer",{}),A}}Ii({experienceId:t}){if(this.$e.bi||!1===this.pe.xi[t])return!1;let{ki:e,Si:i}=this.ge.ni[t],s=t=>t.replace(/[\r\n\s]/g,"").replace(/'/g,'"').includes('what:"identify"');return s(String(e))||!!Object.values(i).map(({$i:t})=>tt(t,!0)).flat().filter(({data:t})=>s(String(t?.custom_js))||s(String(t?.js))).length}Di({experienceId:t,Mi:e=!1}){let{Ci:i=[]}=this.ge.ni[t].Ei,s=this.ke.Oi().reduce((t,e)=>(t.push(e.key),t),[]);return(this.ge.ji.Ei?.Ci||[]).some(t=>i.includes(t)&&(e&&s.includes(t)||!e))}Ai(t){for(let e of t)!1!==this.pe.xi[e]&&(this.pe.xi[e]=!0)}Ri(){if(P(this.pe.xi))for(let t in this.pe.xi)!1!==this.pe.xi[t]&&(this.Di({experienceId:t,Mi:!0})&&(this.pe.xi[t]=!1),this.hi({experienceId:t}))}Li({ze:t,Ge:e=!0}){if(!this.Me&&this.De.length){this.Me=!0;for(let e=0,i=this.De.length;e<i;e++)this.hi({experienceId:this.De[e],ze:t}),this.pe?.ai&&this.ai();this.ye.S("process_locations",{Ge:e}),this.De=[],this.ye.S("process_experiences_complete",{ze:t,Ge:e})}}Ni({experienceId:t,qe:e,Ti:i}){let s={eData:{k1:"viewExp",k2:[t],k3:[e],...isNaN(i)?{}:{n1:i}}};this.me.log(s,{cookies:this.$e.cookies,request:this.ve,from:"trackRequest",visitor:this.$e})}mi({experienceId:t,qe:e,_i:i}){if(this.pe?.ui||!i&&this.$e.ni?.[t])return;this.be.Pi(this.$e.id,{qi:{[t]:String(e)}});let s={experienceId:String(t),qe:String(e)};this.me.track({Vi:"bucketing",data:s},{visitor:this.$e});let r=this.we.get("conv_traffic_allocation")||{},n=Number(r[this.$e.id]?.[t]);this.Ni({experienceId:t,qe:e,Ti:n}),this.Ui()}Je({experienceId:t}){let e=Array.isArray(t)?t:[t];if(!e.length)return;let i=Object.fromEntries(e.map(t=>[t,1]));for(let t of e)this.$e.Bi[t]&&delete this.$e.Bi[t],this.$e.Fi[t]&&delete this.$e.Fi[t],this.$e.zi({experienceId:t});P(this.$e.Bi)?this.we.set("enabled_experiences",this.$e.Bi):this.we.delete("enabled_experiences"),P(this.$e.Fi)?this.we.set("enabled_variations",this.$e.Fi):this.we.delete("enabled_variations"),this.$e.Gi=T(this.$e.Gi,i),this.we.set("disabled_experiences",this.$e.Gi),this.$e.cookies.save(),this.$e.process(),this.ye.S("process_experience_disabled",{ni:e})}Ke({experienceId:t}){let e=Array.isArray(t)?t:[t];if(e.length){for(let t of e)this.$e.Gi[t]&&delete this.$e.Gi[t],this.$e.Hi[t]&&delete this.$e.Hi[t];P(this.$e.Gi)?this.we.set("disabled_experiences",this.$e.Gi):this.we.delete("disabled_experiences"),P(this.$e.Hi)?this.we.set("disabled_variations",this.$e.Hi):this.we.delete("disabled_variations"),this.$e.Bi=T(this.$e.Bi,Object.fromEntries(e.map(t=>[t,1]))),this.we.set("enabled_experiences",this.$e.Bi),this.ye.S("process_experience_enabled",{ni:e});for(let t of e)this.ti({experienceId:t})}}Ze({experienceId:t,qe:e}){!t||!e||(this.$e.Fi[t]&&delete this.$e.Fi[t],P(this.$e.Fi[t])||delete this.$e.Fi[t],this.$e.Wi({experienceId:t,qe:e}),P(this.$e.Fi)?this.we.set("enabled_variations",this.$e.Fi):this.we.delete("enabled_variations"),this.$e.Hi[t]=e,this.we.set("disabled_variations",this.$e.Hi),this.$e.cookies.save(),this.$e.process(),this.ye.S("process_variation_disabled",{experienceId:t,qe:e}))}Ne({experienceId:t,qe:e,Qi:i=!0}){if(t&&e&&(this.$e.Gi[t]&&delete this.$e.Gi[t],this.$e.Hi[t]&&delete this.$e.Hi[t],P(this.$e.Gi)?this.we.set("disabled_experiences",this.$e.Gi):this.we.delete("disabled_experiences"),P(this.$e.Hi)?this.we.set("disabled_variations",this.$e.Hi):this.we.delete("disabled_variations"),this.$e.Fi[t]=e,this.we.set("enabled_variations",this.$e.Fi),this.ye.S("process_variation_enabled",{experienceId:t,qe:e}),i)){let i=this.Ji({experienceId:t});if(i)if("boolean"==typeof i)this.Pe({experienceId:t,qe:e});else if(Array.isArray(i))for(let t of i)this.ye.S("process_locations",{locationId:t})}}Ji({experienceId:t}){let e=!1,i=[];for(let s of this.ge.ni[t].Ki)this.ge.Ki[s]?.Zi&&"upon_run"!==this.ge.Ki[s]?.Zi?.type?"callback"===this.ge.Ki[s]?.Zi?.type&&i.push(s):e=!0;return e||!!i.length&&i}Ui(){Object.entries(this.$e.data.ni).filter(([t,{Yi:e}])=>e&&!this.Ce.has(t)).length===Object.keys(this.$e.ni).length&&(this.me.track({Vi:"testVisitor"},{visitor:this.$e}),this.me.log({eData:{k1:"tv"}},{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRequest"}))}hi({experienceId:t,ze:e}){if(!this.ge.ni[t]||this.pe.xi[t]||this.pe.Xi&&(this.$e.Gi[t]||this.$e.Hi[t]||!this.pe.ts?.[t])||yt(this.$e.ni[t]?.v)||this.$e.Gi[t])return;let i,s,r=this.Ie.getData({segments:this.Se,visitor:this.$e,experienceId:t});if(this.pe.ts[t]&&this.pe?.es)i=this.pe.ts[t];else if(this.pe.ts[t]||!this.pe.Xi)if(this.pe.ss[t])i=this.pe.ss[t],this.mi({experienceId:t,qe:i});else if(this.pe.rs[t]||this.ns(t)){let e=this.ke.hs({experienceId:t});this.pe.rs[t]||(s=this.ls({experienceId:t,ds:e}));let n=!("deploy"===this.ge.ni[t].type||"split_url"===this.ge.ni[t].type||"completed"===this.ge.ni[t].status||e),o=this.xe.us(this.$e.id,t,{gs:r,vs:!1,_s:this.pe.rs[t]||s,ws:n,ys:!0,Is:this.fe?.Is});if(o){if(Object.values(k).includes(o))return"convert.com_need_more_data"===o?this.De.push(t):"convert.com_no_data_found"===o&&this.Ee.push(t),!1;if(Object.values(_).includes(o))"convert.com_variation_not_decided"===o||(i=1);else{let s=o;if(!this.pi(t,s?.id)&&s){i=s.id,e&&!e.includes(i)?this.mi({experienceId:t,qe:i}):e&&!this.$e.ni?.[t]&&(this.pe.bs[t]=!0);let r=this.we.get("conv_traffic_allocation")||{};r[this.$e.id]||(r[this.$e.id]={}),!r[this.$e.id][t]&&s?.Ti&&(r[this.$e.id][t]=s.Ti,this.we.set("conv_traffic_allocation",r)),n&&!this.$e.ni?.[t]&&(this.Ni({experienceId:t,qe:i,Ti:s?.Ti}),this.Ui())}}}}if(!i||Number(i),i){if(this.je[t])try{clearTimeout(this.je[t]),this.je[t]=null}catch({}){}try{let e=this.ge.ni[t].name,s=1!==Number(i)&&i.toString(),r=this.ge.ni[t].Si[i]?.name;this.ye.S("experience.variation_decided",{data:{experienceId:String(t),xs:String(t),qe:s,ks:s,Ss:e,$s:e,Ds:r,variation_name:r}})}catch({}){}if(1!==Number(i)){if(this.ge.ni[t]?.ki&&(this.ke.Ms({code:this.ge.ni[t].ki}),this.$e.Cs&&!this.$e.bi))return void(this.pe.xi[t]=!0);this.ge.ni[t]?.Es&&this.ke.Os({As:this.ge.ni[t].Es});let r=Number(this.ge.ni[t]?.version),n=this.Qi({experienceId:t,Rs:r,qe:i,ze:e});if(n||this.pe.ai)this.ai({force:n});else{let e=!!s&&String(i)===String(s);e&&this.Ce.add(String(t)),this.$e.wi({experienceId:t,qe:i,Ls:e})}return!0}this.$e.Ns({experienceId:t}),this.$e.cookies.save()}return!1}Qi({experienceId:t,Rs:e,qe:i}){if(!this.pe.Xi||!this.$e.Gi[t]&&!this.$e.Hi[t]&&this.pe.ts?.[t]){if("split_url"===this.ge.ni[t]?.type){if(!this.pe.Ae[t])if(String(this.ge.ni[t].Ts?.id)!==String(i))try{return this.ke.Ps({experienceId:t,qe:i,Rs:e}),!0}catch({message:e}){this.me.log({msg:`${e} e: ${t} v: ${i}`},{cookies:this.$e.cookies,request:this.ve,from:"splitRunError",visitor:this.$e})}else try{return this.ke.Ps({experienceId:t,qe:i,Rs:e,qs:!0,Vs:!this.$e.cookies.enabled}),!1}catch({}){}}else try{this.ke.Ps({experienceId:t,qe:i,Rs:e})}catch({message:e}){this.me.log({msg:`${e} e: ${t} v: ${i}`},{cookies:this.$e.cookies,request:this.ve,from:"generalError",visitor:this.$e})}return this.pe.ai}}Ue({experienceId:t,qe:e,force:i}){this.pe.isDisabled||(i?(this.pe?.ss||(this.pe.ss={}),this.pe.ss[t]=e):(this.pe?.ts||(this.pe.ts={}),this.pe.ts[t]=e))}Fe({ze:t,Ge:e=!0}){if(this.pe.isDisabled)return;let i=[];for(let t=0,e=this.Ee.length;t<e;t++)i.push(this.Ee[t]);this.Ee=[];for(let e=0,s=i.length;e<s;e++)this.hi({experienceId:i[e],ze:t}),this.pe?.ai&&this.ai();this.ye.S("process_experiences_complete",{ze:t,Ge:e})}ti({experienceId:t,Ge:e=!0,ei:i=!1}){this.pe.isDisabled||this.pe.Xi&&!this.pe.ts?.[t]||!t||!this.ge.ni[t]||this.ye.S("process_locations",{experienceId:t,Ge:e,Us:i})}ns(t){for(let e in this.ge.ni[t]?.Si){let{status:i}=this.ge.ni[t].Si[e];if(!i||"running"===i)return!0}return!1}pi(t,e){return!!e&&"completed"===this.ge.ni[t]?.status&&!this.pe.rs[t]&&"stopped"===this.ge.ni[t]?.Si?.[e]?.status}ls({experienceId:t,ds:e}){let i=this.ge.ni[t];if("completed"!==i.status||"split_url"===i.type)return;let s=this.$e.ni[t]?.v;if("stopped"===i.Si[s]?.status)for(let t in i.Si){let s=i.Si[t];if(!(s.status&&"running"!==s.status||!(s.Bs>0||isNaN(s.Bs))||e?.includes(t)||tt(s?.$i,!0)?.some(({type:t})=>"defaultRedirect"===t)))return t}}ri({locationId:t,experienceId:e,ze:i,Ge:s=!0}={}){if(this.pe.isDisabled||!e&&!t||e&&!this.ns(e))return;let r=e?`exp-${e}`:`loc-${t}`;if(this.Oe[r]||(this.Oe[r]=0),this.je[r])try{clearTimeout(this.je[r]),this.je[r]=null}catch({}){}if(this.Oe[r]<this.Re){this.Oe[r]++;let n=this.Oe[r]%40==1;this.je[r]=setTimeout(()=>{e?this.ti({experienceId:e,ze:i,Ge:s,logLevel:n?5:this.fe?.logLevel||4}):this.ye.S("process_locations",{locationId:t,Ge:s})},50)}else this.Oe[r]=0}Pe({experienceId:t,qe:e}){if(this.pe.isDisabled||this.pe.Xi&&!this.pe.ts?.[t]||!t||!e||!this.ge.ni[t]||!this.ge.ni[t]?.Si?.[e])return;this.pe.ui=!0;let i=Number(this.ge.ni[t]?.version),s=this.Qi({experienceId:t,Rs:i,qe:e});this.pe.ai?this.ai({force:s}):this.$e.wi({experienceId:t,qe:e}),this.ke.start()}},St=["sc","pv"],$t=class t{constructor({request:t,state:e,domain:i,Fs:s,path:r,zs:n,enabled:o,ae:h,h:a,remote:c,he:l}){this.data={},this.enabled=o,this.ve=t,this.pe=e,this.Gs=i||"",this.Hs=s||15768e4,this.Ws=r||"/",this.Qs=n||!1,this.ye=h,this._=a,this.me=c,this._e=l,this.load(),this._e.Js=t=>this.Ks(t),window.convert[X("getCookie",!0)]=t=>this.get(t),window.convert[X("setCookie",!0)]=(t,e,i)=>this.set(t,e,i)}Zs(){return this.Gs}Ys(t){this.Gs=t}Xs(){return this.Hs}tr(t){this.Hs=t}er(){return this.Ws}ir(t){this.Ws=t}sr(){return this.Qs}Ks(t){this.pe.isDisabled||(this.Qs=t)}get(t){if(this.pe.isDisabled)return;let e=new URLSearchParams(String(document.cookie).replace(/; */g,"&")),i=Object.fromEntries(e.entries());if(i[t])try{return gt(i[t])}catch({message:e}){this.me.log({cname:t,cval:i[t],error:e},{cookies:this,from:"cookieDecodeError"})}return null}set(t,e,i){if(this.pe.isDisabled)return;let s=new Date,r=new Date;r.setTime(s.getTime()+1e3*(i||this.Hs));let n=this.Ws?`;path=${this.Ws}`:"",o=this.Gs?`;domain=${this.Gs}`:"",h=this.Qs?`;secure=${this.Qs}`:"";document.cookie=`${t}=${encodeURIComponent(e)};expires=${r.toUTCString()}${n}${o};SameSite=lax${h}`}delete(t){this.pe.isDisabled||this.set(t,"deleted",-1)}getData(t,e){return!!this.data[t]&&(e?this.data[t][e]:this.data[t])}rr(t){return(!this.data[t]||"object"!=typeof this.data[t])&&(this.data[t]={}),this.data[t]}setData(t,e,i){i?this.rr(t)[i]=e:this.data[t]=e}save(){this.saveData("_conv_sptest",15),this.enabled&&(this.saveData("_conv_v",15768e3),this.saveData("_conv_s",1200),this.saveData("_conv_r",15552e3),this.saveData("_conv_t",86400),this.ye.S("cookies.saved"))}saveData(t,e){if(this.data[t]){let i=this.nr(this.data[t]);this.set(t,i,e)}else this.data[t]&&delete this.data[t],this.set(t,"Deleted",-16e4)}nr(t={}){let e=[];if("string"==typeof t)return t;for(let i in t){let s=`${i}:${String(t[i]).replace(/:/g,"").replace(/\*/g," ").replace(/\|/g,"-")}`;e.push(s)}return e.join("*")}hr(t,e){if(e){let i=this.rr(t);i[e]?i[e]++:i[e]=1}else this.data[t]?this.data[t]++:this.data[t]=1}ar(t,e){if(e){let i=this.rr(t);i[e]?i[e]--:i[e]=0}else this.data[t]?this.data[t]--:this.data[t]=0}deleteData(t,e){e?this.data[t]&&"object"==typeof this.data[t]&&delete this.data[t][e]:delete this.data[t]}setEnabled(t){this.enabled=t}verify(){return!(!this.enabled||!this.get("_conv_v"))}test(){this.set("_conv_check_cookies",1);let t=!!this.get("_conv_check_cookies");return this.delete("_conv_check_cookies"),t}static cr(t){return"string"==typeof t&&""!==t&&"null"!==t&&"undefined"!==t}lr(e){let i=[t.cr(e)?gt(e):null,this.get("_conv_sptest")];for(let t of i)if(t&&(this.parse("_conv_sptest",t),P(this.data._conv_sptest)))return;delete this.data._conv_sptest}ur(){let e,{query:i,hash:s}=this.ve.url,r=[];for(let n of[i??{},s??{}]){let i=n._conv_ts,s=Date.now()-(/^\d+$/.test(i)?Number(i):NaN);Math.abs(s)<=12e4?r.push(n):(r.push({}),t.gr.some(e=>"_conv_ts"!==e&&t.cr(n[e]))&&!e&&(e={msg:"no timestamp"},Number.isFinite(s)&&(e.msg=s>0?"stale":"future",e.n1=Math.trunc(s/1e3))))}return{segments:r,pr:e}}vr(e,[i,s]){return t.cr(i[e])?i[e]:s[e]}load(){let{segments:e,pr:i}=this.ur(),s=this.vr("_conv_v",e),r=this.vr("_conv_s",e),n=this.vr("_conv_sptest",e),o=this.vr("_conv_r",e);if(t.cr(s)&&t.cr(r)?(this.parse("_conv_v",gt(s)),this.parse("_conv_s",gt(r)),t.cr(o)&&this.parse("_conv_r",gt(o))):(this.read("_conv_v"),this.read("_conv_s"),this.read("_conv_r"),this.read("_conv_t")),this.lr(n),this.read("_conv_prevent_tracking"),this.mr(),i){let t="crossDomainHandoffRejected";this.me.log({k1:t,...i},{cookies:this,from:t})}}static _r(e){if(!e)return null;let i=e.split("&"),s=[],r=i.filter(e=>{let i=e.indexOf("="),r=-1===i?e:e.slice(0,i),n=t.gr.includes(r);return n&&s.push(e),!n});return s.length?{wr:r.join("&"),yr:s}:null}static Ir(t,e){let i=[...e];return t.split("&").filter(t=>{let e=i.indexOf(t);return-1===e||(i.splice(e,1),!1)}).join("&")}static br(e){return e.every(e=>{let i=e.indexOf("="),s=-1===i?e:e.slice(0,i);return t.gr.includes(s)})}mr(){try{if(typeof window>"u"||!window.history?.replaceState)return;let{href:e,pathname:i,search:s,hash:r}=window.location,n=s.slice(1),o=r.slice(1),h=t._r(n),a=t._r(o);if(!h&&!a)return;let c=h?h.wr?`?${h.wr}`:"":s,l=a?a.wr?`#${a.wr}`:"":r,d=(!h||t.Ir(n,h.yr)===h.wr&&t.br(h.yr))&&(!a||t.Ir(o,a.yr)===a.wr&&t.br(a.yr)),u=new URL(e);if(u.search=c,u.hash=l,!d||u.href!==`${u.origin}${i}${c}${l}`)return void this.me.log({msg:"URL scrub declined: rebuild mismatch"},{from:"urlScrubDeclined"});window.history.replaceState(window.history.state,"",u.href)}catch{}}parse(t,e){this.data[t]={};let i="*";-1!=e.indexOf("|")&&(i="|");let s=e.split(i);for(let e=0,i=s.length;e<i;e++){let i=s[e].split(":");typeof i[1]<"u"?this.rr(t)[i[0]]=St.includes(i[0])?Number(i[1]):i[1]:this.data[t]=St.includes(t)?Number(i[0]):i[0]}}read(t){let e=this.get(t);e&&this.parse(t,e)}};$t.gr=["_conv_v","_conv_s","_conv_sptest","_conv_r","_conv_ts"];var Dt=$t,Mt=Object.values(R);function Ct(t,e){return/^[A-Za-z0-9]+$/.test(t)&&("boolean"==typeof e||"number"==typeof e&&Number.isInteger(e)&&e>=0)}var Et,Ot,jt,At=class{constructor({cookies:t}){this.kr=t,this.Se=ut(t.getData("_conv_v","seg"))||{}}Sr(){return this.kr}$r(){return ut(this.kr.getData("_conv_v","exp"))||{}}get(){let t={},e={},i={},s={},r=this.$r();for(let n in r){let o,h=r[n];t[n]=h.v;for(let t in h.g||{})e[n]||(e[n]={}),e[n][t]=!0,i[t]=!0;for(let t in h)Mt.includes(t)||Object.prototype.hasOwnProperty.call(h,t)&&Ct(t,h[t])&&(o=o||{},o[t]=h[t]);o&&(s[n]=o)}return{qi:t,Dr:e,Mr:i,Cr:s}}set(t,e){let i=this.visitor(e);this.kr.setData("_conv_v",dt(i),"exp");let{segments:s}=e||{};if(s){let t={},e=e=>t[e]=1;(s[X("customSegments")]||[]).forEach(e),this.kr.setData("_conv_v",dt({...this.Se,...t}),"seg")}}visitor(t={}){let{qi:e={},Dr:i,Cr:s={}}=this.get(),r={},n=(t,e,i={})=>{r[t]={...s[t]||{},v:e,g:i}},{qi:o}=t;return Object.keys(e).forEach(t=>{if(P(i[t])){let s=Object.keys(i[t]).reduce((t,e)=>(t[e]=1,t),{});n(t,e[t],s)}else n(t,e[t])}),o&&Object.keys(o).forEach(t=>{n(t,o[t],r[t]?r[t].g:{})}),r}},Rt=[/(^|\.)chatgpt\.com$/i,/(^|\.)claude\.ai$/i,/(^|\.)perplexity\.ai$/i,/(^|\.)poe\.com$/i,/(^|\.)gemini\.google\.com$/i,/(^|\.)bard\.google\.com$/i,/(^|\.)copilot\.microsoft\.com$/i],Lt=class{constructor({config:t,data:e,state:i,Er:s,Or:r,request:n,jr:o,remote:h,he:a,oe:c,ae:l,Ar:d,le:u,h:g}){this.Rr=!1,this.Lr=!1,this.Nr=!1,this.Tr=!1,this.Cs=!1,this.Pr={},this.ge=t,this.fe=e,this.qr={},this.Vr={},this.pe=i,this.Er=s,this.data=r,this.ve=n,this.Ur=o,this.me=h,this._e=a,this.we=c,this.ye=l,this.Br=d,this.be=u,this._=g}process(t){let e=!this.id,i=!t,s=this.ve.url.object.host.replace(/^www\./,"").replace(/:\d+$/,"");this.domain=lt(this.ge.ji.Fr,s)||"",this.cookies=t||new Dt({request:this.ve,state:this.pe,domain:this.domain,enabled:this.Ur,ae:this.ye,h:this._,remote:this.me,he:this._e}),this.device=this.device||tt(this.fe?.device||{},!0),"ipad"===this.ve.zr.os&&!0===this.device?.[X("desktop")]&&(this.device[X("desktop")]=!1,this.device[X("tablet")]=!0),this.Gr=this.Gr||tt(this.fe?.Gr||{},!0),this.Hr=this.Hr||tt(this.fe?.Hr||{},!0),this.source=this.source||"",this.Wr=this.Wr||"",this.Qr=this.Qr||"",this.campaign=this.campaign||"",this.content=this.content||"",this.Jr=this.cookies.getData("_conv_v","fs"),this.Kr=this.cookies.getData("_conv_v","cs"),this.Zr=this.cookies.getData("_conv_v","ps")||0,this.Yr=parseInt(this.cookies.getData("_conv_v","sc")||"0"),this.Xr=parseInt(this.cookies.getData("_conv_v","pv")||"1"),i&&this.Xr++,this.tn=parseInt(this.cookies.getData("_conv_s","pv")||"1"),i&&this.tn++,this.en=this.cookies.getData("_conv_s","si"),this.sn=this.cookies.getData("_conv_s","sh"),this.sn||(this.sn=this.rn(),this.cookies.setData("_conv_s",this.sn,"sh")),this.nn(e),this.segments=this.hn(ut(this.cookies.getData("_conv_v","seg")),"seg"),this.ni=this.hn(ut(this.cookies.getData("_conv_v","exp")),"exp"),"object"!=typeof this.ni&&(this.ni={});for(let t in this.ni)if(P(this.ni[t].g)){this.qr[t]||(this.qr[t]={});for(let e in this.ni[t].g)this.qr[t][e]=!1}this.an();let{cn:r=[]}=this.ge;if(r.length){let t=[];r.forEach(e=>{this.ni[e]&&(delete this.ni[e],t.push(e))})}this.Mr={};for(let t in this.ni)for(let e in this.ni[t].g)this.Mr[e]||(this.Mr[e]=1);let{ze:n}=this.fe;if(n)this.id=n;else{let t=this.cookies.getData("_conv_v","vi"),e=!1!==this.ge.ji?.Ei?.ln;this.id=!t||e&&"1"===t?e?this.rn():"1":t}if(i){if(this.dn=!1,!this.en){this.en=this.Yr?this.Yr+1:1,this.cookies.setData("_conv_s",this.en,"si"),this.cookies.hr("_conv_v","sc"),this.Yr++,this.Yr>1&&(this.Zr=this.Kr,this.cookies.setData("_conv_v",this.Zr,"ps"));let t=new Date;this.Kr=Math.round(t.getTime()/1e3),this.cookies.setData("_conv_v",this.Kr,"cs"),1===this.Yr&&!this.Jr&&typeof this.Jr<"u"&&(this.Jr=this.Kr,this.cookies.setData("_conv_v",this.Jr,"fs"))}this.un=1!==this.Yr}}gn(){this.Xr=parseInt(this.cookies.getData("_conv_v","pv")||"1",10),this.tn=parseInt(this.cookies.getData("_conv_s","pv")||"1",10)}get id(){return"1"===this.fn?this.sn:this.fn}set id(t){t&&(this.fn=t,this.cookies.setData("_conv_v",this.fn,"vi"))}an(){this.pe?.ui||this.we.pn(sessionStorage),this.Gi=this.we.get("disabled_experiences")||{},P(this.Gi)&&this.ye.S("process_experience_disabled",{ni:Object.keys(this.Gi),vn:!1}),this.Bi=this.we.get("enabled_experiences")||{},P(this.Bi)&&this.ye.S("process_experience_enabled",{ni:Object.keys(this.Bi),vn:!1}),this.Hi=this.we.get("disabled_variations")||{},P(this.Hi)&&Object.keys(this.Hi).forEach(t=>{this.ye.S("process_variation_disabled",{experienceId:t,qe:this.Hi[t],vn:!1})}),this.Fi=this.we.get("enabled_variations")||{},P(this.Fi)&&Object.keys(this.Fi).forEach(t=>{this.ye.S("process_variation_enabled",{experienceId:t,qe:this.Fi[t],vn:!1})});let{convert_e:t,convert_v:e}=this.ve.url.query,i=this.we.mn("convert_debug_token"),s=this.we.mn("convert_config"),r=(i||s)&&t&&e;P(this.Gi)||P(this.Bi)||P(this.Fi)||P(this.Hi)||r?(this.pe.Xi=!0,this.ye.S("enable_preview_mode",this.we.get("conv_qa_setting")||{}),r&&!this.Hi[t]?.[e]&&this.ye.S("enable_variation",{experienceId:t,qe:e,Qi:!1})):this.pe?.ui||this.we.pn(localStorage)}nn(t){let e=!!this.source,i=!!this.Wr,s=!!this.Qr,r=!!this.campaign,n=!!this.content,o=!!(e||i||s||r||n);if(o)return;if(this.en){let t=this.cookies.getData("_conv_r","s"),o=this.cookies.getData("_conv_r","m"),h=this.cookies.getData("_conv_r","t"),a=this.cookies.getData("_conv_r","c"),c=this.cookies.getData("_conv_r","cc");t&&(this.source=t,e=!0),o&&(this.Wr=o,i=!0),h&&(this.Qr=h,s=!0),a&&(this.campaign=a,r=!0),c&&(this.content=c,n=!0)}else this.ve._n?(this.source=this.ve.wn.object.host,this.Wr="organic",this.Qr=this.ve.yn,e=!0,i=!0,r=!0,""!=this.Qr&&(s=!0)):this.ve.In&&this.ve.wn.object.host!==this.ve.url.object.host&&(this.source=this.ve.wn.object.host,this.Wr="referral",this.Qr="",e=!0,i=!0,s=!0,r=!0);let{gclid:h,utm_source:a,utm_medium:c,utm_campaign:l,utm_term:d,utm_content:u}=this.ve.url.query;h?(this.source="google",this.Wr="cpc google"):(t=>{let e=[t.source||"",t.bn||""].filter(Boolean).map(t=>t.toLowerCase());for(let t of e)for(let e of Rt)if(e.test(t))return!0;return!1})({source:this.source,bn:this.ve.wn.object.host,userAgent:this.ve.userAgent})&&(this.Wr="ai tool"),o=!!(e||i||s||r||n),(!this.en||!o&&P(this.pe.rs))&&this.ve.xn&&(a&&(this.source=a,e=!0),c&&(this.Wr=c,i=!0),l&&(this.campaign=l,r=!0),d&&(this.Qr=d,s=!0),u&&(this.content=u,n=!0)),o=!!(e||i||s||r||n),o&&(this.cookies.setData("_conv_r",String(this.source).slice(0,64),"s"),this.cookies.setData("_conv_r",String(this.Wr).slice(0,64),"m"),this.cookies.setData("_conv_r",String(this.Qr).slice(0,64),"t"),this.cookies.setData("_conv_r",String(this.campaign).slice(0,64),"c"),this.cookies.setData("_conv_r",String(this.content).slice(0,64),"cc"))}hn(t,e){let i=it(t);switch(e){case"seg":for(let e in t)this.ge.segments[e]||delete i[e];break;case"exp":for(let e in t)if(this.ge.ni[e]){for(let s in t[e])if(!Object.values(R).includes(s)){delete i[e][s];continue}}else delete i[e]}return i}static kn(){return{ni:{},Dr:{},Mr:{}}}rn(){return`${Date.now()}-${Math.random()}`}Sn({experienceId:t,$n:e}){this.ni[t]=e,this.cookies.setData("_conv_v",dt(this.ni),"exp")}Dn({data:t}){let e=this.hn(ut(this.cookies.getData("_conv_v","exp")),"exp");"object"!=typeof e&&(e={});let i=t.exp;for(let t in e)i[t]||(i[t]=e[t]);this.cookies.setData("_conv_v",dt(i),"exp"),this.cookies.setData("_conv_v",t.vi,"vi"),this.cookies.save()}wi({experienceId:t,qe:e,Ls:i=!1}){if(!this.ge.ni[t]||this.Gi[t]||this.Hi[t]?.[e])return;let s=()=>{try{let i=this.ge.ni[t].name,s=this.ge.ni[t].Si[e]?.name,r=String(this.ni[t]?.v)!==String(e);this.ye.S("experience.activated",{data:{experienceId:String(t),xs:String(t),qe:String(e),ks:String(e),Ss:i,$s:i,Ds:s,variation_name:s,Mn:r,Cn:r}})}catch({}){}};if(this.data.ni[t]={Yi:String(this.ni[t]?.v)!==String(e),N:this.ge.ni[t].Si[e]},this.data.ni[t].N.$i.length||this.data.ni[t].N.$i.push({name:this.data.ni[t].N.name}),!this.data.ni[t].Yi)return this.Er.ni[t]=it(this.data.ni[t]),void s();"deploy"!==this.ge.ni[t].type&&(this.dn=!0),this.Er.ni[t]=it(this.data.ni[t]),s(),this.ni[t]={v:e,g:i&&this.ni[t]?.g||{}},this.cookies.setData("_conv_v",dt(this.ni),"exp"),this.cookies.save()}li(){return{...this.Pr}}En({experienceId:t,qe:e}){this.Pr[t]=e}yi(){this.Pr={}}On({experienceId:t,qe:e}){return this.cookies.nr({[String(t)]:`${e}${this.pe?.jn?"preview":""}`})}An({experienceId:t,qe:e,Rn:i}){if(!t||!e)return;let s=new xt(this.ve.url.href).create(It),r=((t,e)=>{let i;try{i=new xt(t).create(It)}catch{i=t}return t!==e&&i!==e})(i,s)?B(s):null;this.cookies.setData("_conv_sptest",`${e}${this.pe?.jn?"preview":""}${r?`+${r}`:""}`,String(t)),(t=>{try{return document.location.hostname===new URL(t).hostname}catch{return!1}})(i)&&(this.we.set("conv_split_variation",{[t]:{value:e,time:Date.now()+7e3,di:r}}),setTimeout(()=>this.we.delete("conv_split_variation"),7e3)),this.cookies.ar("_conv_s","pv"),this.cookies.ar("_conv_v","pv"),(!this.ni[t]||this.pe?.bs?.[t])&&(delete this.ni[t],this.zi({experienceId:t}),this.be.reset()),this.cookies.save()}zi({experienceId:t}){let e=this.hn(ut(this.cookies.getData("_conv_v","exp")),"exp");"object"!=typeof e&&(e={}),delete e[t],delete this.Er.ni[t],delete this.Er.Dr[t],delete this.data.ni[t],delete this.data.Dr[t],this.cookies.setData("_conv_v",dt(e),"exp")}Wi({experienceId:t,qe:e}){let i=this.hn(ut(this.cookies.getData("_conv_v","exp")),"exp");"object"!=typeof i&&(i={}),String(i[t]?.v)===String(e)&&delete i[t].v,delete this.Er.ni[t],delete this.Er.Dr[t],delete this.data.ni[t],delete this.data.Dr[t],this.cookies.setData("_conv_v",dt(i),"exp")}Ns({experienceId:t}){this.ni[t]={v:"1",g:{}},this.cookies.setData("_conv_v",dt(this.ni),"exp")}Ln({Nn:t}){this.segments[t]=1,this.Br.Tn(this.id,[t]),this.cookies.setData("_conv_v",dt(this.segments),"seg")}Pn({Nn:t}){return!!this.segments[t]}qn({Vn:t,experienceId:e}){if(!this.Gi[e]&&"deploy"!==this.ge.ni[e]?.type){this.fe?.fi?.projectId===this.ge.ji.id&&this.me.log({g:t},{cookies:this.cookies,request:this.ve,from:"userDidGoal",visitor:this});for(let i in this.ni){let s=e||i,r=this.ni[s].v;if(this.Hi[s]?.[r])continue;let n=String(e)===String(i);if(this.ni[s]&&this.ge.ni[s]&&"deploy"!==this.ge.ni[s]?.type&&!yt(this.ni[s].v)){if(this.qr[s]||(this.qr[s]={}),this.ni[s].g[t])this.qr[s][t]=!1;else{this.ni[s].g[t]=1,this.Mr[t]||(this.Mr[t]=1),this.qr[s][t]=!0,this.data.Dr[s]||(this.data.Dr[s]={}),this.data.Dr[s][t]||(this.data.Dr[s][t]=Date.now()),this.Er.Dr[s]||(this.Er.Dr[s]={}),this.Er.Dr[s][t]=this.data.Dr[s][t],this.data.Mr[t]=1,this.Er.Mr[t]=this.data.Mr[t];try{this.ye.S("goal.triggered",{data:{xs:String(s),ks:String(r),Un:String(t),$s:this.ge.ni[s].name,variation_name:this.ge.ni[s].Si[r].name}})}catch({}){}}if(n)break}else if(n)break}this.cookies.setData("_conv_v",dt(this.ni),"exp")}}},Nt=((jt=Nt||{}).Bn="experience_impression",jt),Tt=((Ot=Tt||{}).Fn="gtm.js",Ot.zn="gtm.dom",Ot.Gn="gtm.load",Ot.Hn="gtm.timer",Ot),Pt=((Et=Pt||{}).Wn="convert-trigger-experience",Et),qt={Qn:"advanced",Jn:"dom_interaction",Kn:"scroll_percentage",Zn:"code_trigger",Yn:"revenue",Xn:"ga_import",eo:"clicks_link",io:"clicks_element",so:"submits_form",ro:"visits_page"},Vt=class{constructor(){this.no=[]}get clone(){return[].concat(this.no)}get size(){return this.no.length}get oo(){return 0===this.no.length}get ho(){return this.no[0]}enqueue(t,e){(-1===this.no.findIndex(e=>q(e,t))||e)&&this.no.push(t)}ao(){return this.no.shift()}remove(t){let e=this.no.findIndex(e=>q(e,t));if(-1!==e)return this.no.splice(e,1)}},Ut=class{constructor({config:t,data:e,state:i,request:s,remote:r,he:n,ae:o,h:h,ce:a,ue:c,segments:l,visitor:d}){this.ge=t,this.fe=e,this.pe=i,this.ve=s,this.me=r,this._e=n,this._=h,this.ye=o,this.Ie=a,this.ke=c,this.Se=l,this.$e=d,this.co=new Vt,this.lo=!1,this.De=[],this.Me=!1,this.do=[],this.uo=[],this.fo={},this.po=!1,this.vo={},this.mo=[],this._o=!1,this.ye.on("convert.com_no_data_found",t=>{let{Vn:e}=tt(t);this.De.push(e)}),this._e.wo=(...t)=>{let[e]=t;if(P(e))this.Zi(e);else{let[e,i,s,r,n,o,h]=t;this.Zi({Vn:e,experienceId:i,yo:[s,r,n,o,h]})}},this._e.Io=(...t)=>{let[e]=t;if(P(e))this.Zi(e);else{let[e,i,s,r,n,o,h]=t;this.Zi({Vn:e,experienceId:i,yo:[s,r,n,o,h]})}},this._e.bo=(...t)=>{let[e]=t;if(P(e))this.xo({...e,ko:"sendRevApi"});else{let[e,i,s,r,n=!1,o,h,a,c,l]=t;this.xo({Vn:r,transactionId:e,amount:i,productsCount:s,ko:"sendRevApi",So:n,yo:[o,h,a,c,l]})}},this._e.$o=(...t)=>{let[e]=t;if(P(e))this.xo({...e,ko:"sendRevApi"});else{let[e,i,s,r=!1,n,o,h,a,c,l]=t;this.xo({Vn:s,transactionId:n,amount:e,productsCount:i,ko:"sendRevApi",So:r,yo:[o,h,a,c,l]})}},this._e.Do=()=>{this.pe.isDisabled||(this.ve.process(),this.process())},this._e.Mo=()=>{this.pe.isDisabled||(this.ve.process(),this.process())}}process({Ge:t=!0}={}){this.co.enqueue(()=>this.Co({Ge:t})),this.Eo()}Eo(){this.lo||0===this.co.size||(this.lo=!0,this.co.ao()(),this.lo=!1,this.co.size&&setTimeout(()=>this.Eo(),0))}Co({Ge:t=!0}={}){for(let t in this.ge.Mr)this.Oo({Vn:t,ze:this.$e.id});this.De.length?this.ye.S("get_additional_data",{ze:this.$e.id,Ge:t}):(this.ye.S("process_goals_complete",{ze:this.$e.id,Ge:t}),this.pe?.jo||(this.pe.jo={}),this.pe.jo.Mr=!0),this.Ao(),this.Ro(),this.Lo()}Ao({No:t}={}){if(!t)try{let t=nt(this.do);for(let e of t){let{To:t}=this.ge.Mr[e]?.Ei||{},{href:i}=this.ge.Mr[e]?.Ei||{},{selector:s}=this.ge.Mr[e]?.Ei||{},{action:r}=this.ge.Mr[e]?.Ei||{};if(Array.isArray(t))for(let{selector:i,event:s}of t)this.ke.Po({selector:i,event:s,Vn:e,qo:()=>this.Zi({Vn:e})});else{let t=r?"submit":"click";this.ke.Po({selector:s||this.ke.Vo({action:r,href:i}),event:t,Vn:e,qo:()=>this.Zi({Vn:e})})}}}catch({}){}}Ro(){this.ke.Uo({Mr:this.uo,qo:({Vn:t})=>this.Zi({Vn:t})})}Bo(t="purchase"){try{let e=nt(this.fo[t]||[]),[i,...s]=e;if(i)return this.$e.qn({Vn:i}),this.$e.cookies.save(),i}catch({}){}}Fo(t){let e=[];try{for(let i in this.$e.Er.Mr){let s=this.ge.Mr[i];s&&s.type===qt.Yn&&s?.Ei?.zo===t&&e.push(i)}}catch({}){}return e}Go(t){try{if(this.fo[t]){let e=nt(this.fo[t]);return this.Zi({Vn:e})}t&&!Object.values(Nt).includes(t)&&!Object.values(Tt).includes(t)&&Object.values(Pt).some(e=>String(t).includes(e))}catch({}){}return!1}Ho(t){return!!this.$e.Er.ni[t]}Wo(t){return!!this.Ho(t)||this._o&&!!this.$e.Vr?.[t]}Qo(t){let e=!0;if(this.ge.Mr[t]?.Ei?.Jo){e=!1;for(let i in this.ge.ni)if(this.Wo(i)&&this.ge.ni[i].Mr.includes(t)){e=!0;break}}return e}Ko(t){let e=this.ge.Mr[t]?.type;return e===qt.Jn||e===qt.io||e===qt.eo||e===qt.so||e===qt.Kn}Zo(t){if(!this.ge.Mr[t]?.Ei?.Jo)return!1;for(let e in this.ge.ni){let i=this.ge.ni[e];if(i?.Mr?.includes(t)&&!this.Ho(e))for(let t of i.Ki||[]){let e=this.ge.Ki[t]?.Zi?.type;if("callback"===e||"dom_element"===e)return!0}}return!1}Yo(t){let e=`${t.Vn}|${t.experienceId??""}`,i=this.mo.find(t=>`${t.Vn}|${t.experienceId??""}`===e);if(i){if(t.yo?.length){i.yo=i.yo??[];for(let e=0;e<t.yo.length;e++){let s=t.yo[e];if(!Array.isArray(s)||!s.length)continue;let r=i.yo[e];i.yo[e]=Array.isArray(r)?r.concat(s):s}}}else this.mo.push(t)}Lo(){if(!this.mo.length)return;let t=this.mo.splice(0);this._o=!0;try{for(let e of t)this.Zi(e)}finally{this._o=!1}}Oo({Vn:t}){let e;for(let i in this.$e.ni)if(!yt(this.$e.ni[i].v)&&!this.$e.ni[i].g[t]&&this.ge.ni[i]){e=!0;break}let i,s=this.ge.ji.Fr.reduce((t,{Yt:e})=>t+e.length,0);if(e||!(s<2)){if(P(this.ge.Mr[t].rules)){if(i=this.Ie.process({Xo:`Goal #${t}`,rules:this.ge.Mr[t].rules,segments:this.Se,visitor:this.$e}),Object.values(k).includes(i))return"convert.com_need_more_data"===i&&this.De.push(t),!1}else i=!0;if(this.Ko(t)||this.Qo(t))switch(this.ge.Mr[t].type){case qt.Zn:break;case qt.Jn:case qt.io:case qt.eo:case qt.so:case qt.Kn:i&&Object.values(qt).includes(this.ge.Mr[t].type)&&(this.ge.Mr[t].type===qt.Jn||this.ge.Mr[t].type===qt.io||this.ge.Mr[t].type===qt.eo||this.ge.Mr[t].type===qt.so?this.do.push(t):this.ge.Mr[t].type===qt.Kn&&this.uo.push(t));break;case qt.Xn:if(this.ge.Mr[t]?.Ei?.th){let{th:e}=this.ge.Mr[t].Ei;this.fo[e]||(this.fo[e]=[]),this.fo[e].push(t)}break;default:i&&(this.ge.Mr[t].type===qt.Yn&&"manual"===this.ge.Mr[t]?.Ei?.zo||this.$e.qn({Vn:t}))}}}Li({ze:t,Ge:e=!0}){if(!this.Me&&this.De.length){this.Me=!0;for(let e=0,i=this.De.length;e<i;e++)this.Oo({Vn:this.De[e],ze:t});this.Ao({No:!0}),this.De=[],this.ye.S("process_goals_complete",{ze:t,Ge:e}),this.pe?.jo||(this.pe.jo={}),this.pe.jo.Mr=!0}}Zi({Vn:t,experienceId:e,yo:i,ze:s}){if(this.pe.isDisabled||Array.isArray(t)&&!t.length)return!1;let r=Array.isArray(t)?t:[t],n=[];for(let t of r)this.Qo(t)?n.push(t):this.Zo(t)&&this.Yo({Vn:t,experienceId:e,yo:i,ze:s});if(!n.length)return!1;for(let t of n)this.$e.qn({Vn:t,experienceId:e});return this.eh({yo:i})}ih({index:t,rh:e}){return Array.isArray(e)?(e=e.slice(0,0===t?20:5)).filter(t=>"string"==typeof t).map(t=>t.slice(0,32)):null}nh({yo:t}){let e=["customDimension1","customDimension2","customDimension3","customDimension4","customDimension5"],i=[];if(t.length)for(let s=0;s<t.length;s++){let r=this.ih({index:s,rh:t[s]});r&&e[s]&&i.push({key:e[s],value:r})}return i}eh({yo:t=[]}={}){this.$e.cookies.save();let e=!1,i=P(this.$e.data.ni),s=P(this.$e.data.Mr);if((i||s)&&(this.$e.dn||s)){let i=[],s=0,r=0;for(let t in this.$e.ni){if(!this.ge.ni[t]||"deploy"===this.ge.ni[t].type)continue;let e={experienceId:t,qe:this.$e.ni[t].v,Mr:[]};if(this.$e.ni[t].g)for(let i in this.$e.ni[t].g)this.$e.data.Dr?.[t]?.[i]||e.Mr.push(i);this.$e.data.ni?.[t]?.Yi?(i.unshift(e),s++):i.push(e)}for(let i in this.$e.Mr)if(this.$e.data.Mr[i]){r++;let s={Vn:String(i),oh:{}},n=this.nh({yo:t});n.length&&(s.hh=n);for(let t in this.$e.data.Dr)this.$e.data.Dr[t][i]&&(s.oh[t]=String(this.$e.ni[t].v));P(s.oh)&&(this.me.track({Vi:"conversion",data:s},{visitor:this.$e}),e=!0,this.me.log({eData:{k1:"hitGoal",k2:Object.keys(s.oh),k3:Object.values(s.oh),k4:[s.Vn],k8:s.hh}},{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRequest"}))}}return this.$e.data=Lt.kn(),e}xo({Vn:t,yo:e=[],transactionId:i,amount:s,productsCount:r,ko:n,So:o}){if(this.pe.isDisabled||t&&!this.ge.Mr[t])return;let h="number"==typeof s?s:z(s);if(o&&(t?this.vo[t]=!1:this.po=!1),this.vo[t]||this.po)return;let a={apr:n,td:this.po},c=t=>{try{let e=this.ge.ni[t]?.Ei?.ah||this.ge.ji?.Ei?.ah||0,i=this.ge.ni[t]?.Ei?.dh||this.ge.ji?.Ei?.dh||0;if(h<e||h>i)return this.me.log({...a,oMin:e,oMax:i},{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRevenueOutlier"}),!0}catch({}){}return!1},l=!1,d={},u=!1;for(let t in this.$e.ni)this.ge.ni[t]&&"deploy"!==this.ge.ni[t].type&&(c(t)?u=!0:d[t]=String(this.$e.ni[t].v));if(!P(d))return;if(t&&(this.$e.qn({Vn:t}),1===this.$e.data.Mr[t])){let i={Vn:String(t),oh:{}},s=this.nh({yo:e});s.length&&(i.hh=s);for(let e in this.$e.data.Dr)this.$e.data.Dr[e][t]&&(i.oh[e]=String(this.$e.ni[e].v));P(i.oh)||delete i.oh,this.me.track({Vi:"conversion",data:i},{visitor:this.$e}),this.me.log({eData:{k1:"hitGoal",k2:Object.keys(i.oh),k3:Object.values(i.oh),k4:[i.Vn],k8:i.hh}},{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRequest"}),this.$e.data=Lt.kn()}let g=[];if(t)(this.$e.Er.Mr[t]||i&&this.$e.Mr[t])&&g.push(t);else for(let t in this.$e.Mr)this.$e.Er.Mr[t]&&!g.includes(t)&&g.push(t);if(t&&o&&(g=[t]),0!==g.length){{this.$e.cookies.save(),t?this.vo[t]=!0:this.po=!0;let e=[],s=t=>{let s={Vn:String(t),hh:[{key:"amount",value:h},{key:"productsCount",value:F(r)?Number(r):0},{key:"transactionId",value:i}],oh:d},n={Vi:"conversion",data:s};e.push(n),this.me.track(n,{visitor:this.$e}),l=!0,this.me.log({eData:{k1:"tr",k2:Object.keys(s.oh),k3:Object.values(s.oh),k4:[s.Vn],k5:s.hh[0].transactionId,n1:s.hh[0].amount,n2:s.hh[0].productsCount}},{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRequest"})};for(let t of g)s(t)}return l}this.me.log(a,{cookies:this.$e.cookies,request:this.ve,visitor:this.$e,from:"trackRevenueIgnored"})}},Bt=class{constructor({key:t,uh:e,enabled:i=!0}={}){this.fe={},!(typeof localStorage>"u")&&(this.gh=t||"convert.com",this.fh=e||localStorage,this.ph=i)}getData(){return JSON.parse(this.fh.getItem(this.gh)||"{}")}pn(t){this.fh=t}setEnabled(t){this.ph=t}mn(t){return this.fh.getItem(t)}get(t){let e=this.getData();return t?e[t]||this.fe[t]:e}set(t,e){if(this.ph)if(t&&e){let i=this.getData();i[t]=e,this.fh.setItem(this.gh,JSON.stringify(i))}else P(this.fe)&&this.fh.setItem(this.gh,JSON.stringify(this.fe));else t&&e&&(this.fe[t]=e)}delete(t){delete this.fe[t];let e=this.getData();if(e[t]){if(delete e[t],!this.ph)return;P(e)?this.fh.setItem(this.gh,JSON.stringify(e)):this.fh.removeItem(this.gh)}}destroy(){this.fe={},this.fh.removeItem(this.gh)}},Ft=class{constructor({config:t,data:e,state:i,h:s}){this.ge=t,this.fe=e,this.pe=i,this._=s,this.mh=new AbortController;try{if(this._h=window===window?.parent,window?._conv_editor)return;window.addEventListener("message",this.onMessage.bind(this),{signal:this.mh.signal}),window?.parent?.postMessage?.(JSON.stringify({type:"helloWebsite",msg:{}}),"*")}catch({stack:t,message:e}){typeof console<"u"&&console.error&&console.error("Convert:",t||e)}}wh(){this.mh.abort()}onMessage({origin:t,data:e}){try{if("string"==typeof e&&e.startsWith("!_{"))return;if(this.yh&&Date.now(),/^https{0,1}:\/\/.*?\.convert\.com(:[0-9]+){0,1}$/.test(t)){let{type:t,msg:i}=P(e)?e:JSON.parse(e||"{}"),{env:s=null,experienceId:r=null,version:n=null}=i||{};switch(t){case"ackEdFilesLoad":this.Ih({Is:s,version:n});break;case"ackEdFilesLoadV2":this.bh({Is:s});break;case"loadVisualEditor":if(!r||!this._h)return;{let t=new Bt({key:"convertLoadVisualEditor",uh:sessionStorage});for(let e in i)t.set(e,i[e]);t.set("accountId",this.ge.xh),t.set("projectId",this.ge.ji.id)}this.bh({Is:s,force:!0})}}else this.yh||(this.yh=Date.now())}catch({}){}}Ih({Is:t,version:e}={Is:"app",version:Math.random()}){if(!this._h)try{pt({url:"//editor.[env].convert.com/sys/[version]/js/neweditor/bundle-editor-iframe.js".replace("[env]",t).replace("[version]",String(e)),attributes:{nonce:this.pe?.kh,"data-cfasync":"false",async:"true"}})}catch({}){}}bh({Is:t,force:e=!1}){if(!this._h||e)try{pt({url:"https://[env].convert.com/static/_editor_frame_files/bundle.js".replace("[env]",t),attributes:{nonce:this.pe?.kh,"data-cfasync":"false",async:"true"}})}catch({}){}}},zt=class{constructor(t=console,e=0,i){this.Sh={log:"log",debug:"debug",info:"info",warn:"warn",error:"error",trace:"trace"},this.$h=[],this.Dh(t,e,i)}Mh(t){return Object.values(b).includes(t)}Ch(t){return Object.values(x).includes(t)}Eh(t,e,...i){this.$h.forEach(s=>{if(e>=s.level&&5!==e){let e=s.uh[s.k[t]];e?e.call(s.uh,...i):(console.log(`Info: Unable to find method "${t}()" in client sdk:`,s.uh?.constructor?.name),console[t](...i))}})}log(t,...e){this.Mh(t)?this.Eh("log",t,...e):console.error("Invalid Log Level")}trace(...t){this.Eh("trace",0,...t)}debug(...t){this.Eh("debug",1,...t)}info(...t){this.Eh("info",2,...t)}warn(...t){this.Eh("warn",3,...t)}error(...t){this.Eh("error",4,...t)}Dh(t=console,e=0,i){if(!t)return void console.error("Invalid Client SDK");if(!this.Mh(e))return void console.error("Invalid Log Level");let s={...this.Sh};i&&Object.keys(i).filter(this.Ch).forEach(t=>{s[t]=i[t]}),this.$h.push({uh:t,level:e,k:s})}Oh(t,e){if(this.Mh(t))if(e){let i=this.$h.findIndex(({uh:t})=>t===e);if(-1===i)return void console.error("Client SDK not found");this.$h[i].level=t}else for(let e=0,i=this.$h.length;e<i;e++)this.$h[e].level=t;else console.error("Invalid Log Level")}},Gt=class{constructor({config:t,state:e,jh:i,h:s}={}){this.ge=t||{},this.pe=e||{},i&&(this.Ah=i),s&&(this._=s),this.Rh=[],this.Lh=[];let{domain:r,version:n="v0"}=this.pe?.Nh||{};this.Th=r&&"v0"!==n?`https://${r}/metrics/v1/log`:"https://logs.convertexperiments.com/v1/log",window.convert[X("sendLog",!0)]=(t,e)=>this.log(t,{from:e})}Ph(t){this.Se=t}log(t,{from:e,cookies:i,request:s,visitor:r}){if(this.pe?.isDisabled||this.pe?.ui)return;if(!(r&&r.cookies.enabled||i&&i.enabled||!r&&!i)||!this.pe?.qh)return void this.Lh.push(t);let n=this.pe?this.Se?.Vh()??{}:{};if("cookieSave"===e&&"SF"!==n.browser)return;let o=tt(it(t),!0);if(o.tmsp=Date.now(),o.from=e,o.s="v1",o.runHash=this.pe?.runHash,o.cid=this.ge?.xh,o.pid=this.ge?.ji?.id,o[X("seg",!0)]=n,r&&(o.vData=this.Uh(r.ni),o.vid=r.id,r.sn&&(o.sh=r.sn),this.pe?.Bh&&1===r.Yr&&(o.plgn=this.pe.Bh)),i&&(o.vcookie=i.get("_conv_v"),o.scookie=i.get("_conv_s")),s){o.dl=s.url.href,o.dr=s.wn.href,o.ua=s.userAgent;for(let t in s.Fh)s.Fh[t]&&(o[`t_${t}`]=s.Fh[t])}this.Ah?this.Rh.push(o):this.sendBeacon(this.Th,o),10===this.Rh.length?this.zh("size"):1===this.Rh.length&&this.Gh()}track(t,{visitor:e}){this.pe?.ui||this.Ah.enqueue(e.id,t,this.Se?.Vh()??{})}zh(t){this.Rh.length&&(this.Hh(),this.sendBeacon(this.Th,this.Rh.slice()),this.Rh=[])}Hh(){clearTimeout(this.Wh)}Gh(){this.Wh=setTimeout(()=>{this.zh("timeout")},500)}Uh(t){return Object.fromEntries(Object.entries(t).map(([t,e],i)=>[`exp${i+1}`,{i:t,v:e.v,g:Object.keys(e.g)}]))}sendBeacon(t,e){navigator.sendBeacon(t,JSON.stringify(it(e)))||this.Qh(t,{...e,error:1})}Qh(t,e){let i=document.createElement("img");i.width=1,i.height=1;try{i.src=`${t}?plain=${encodeURIComponent(JSON.stringify(e))}`}catch(s){i.src=`${t}?plain=${encodeURIComponent(`{"senderror":"${e?.from||""}-${s}"}`)}`}}},Ht=class{constructor({config:t,data:e,state:i,request:s,remote:r,he:n,ae:o,Ar:h,h:a,ce:c,visitor:l}){this.ge=t,this.fe=e,this.pe=i,this.ve=s,this.me=r,this._e=n,this._=a,this.ye=o,this.Br=h,this.Ie=c,this.$e=l,this.Jh={},this.De=[],this.Me=!1,this.Ee=[],this.Oe={},this.Re=2400,this.ye.on("convert.com_no_data_found",t=>{let{Nn:e}=tt(t);this.De.push(e)}),this.ye.on("convert.com_need_more_data",t=>{let{Nn:e}=tt(t);this.Ee.push(e)}),this._e.Kh=(...t)=>{let[e]=t;if(P(e))this.Kh(e);else{let[e,i]=t;this.Kh({Nn:e,ze:i})}},this._e.Zh=(...t)=>{let[e]=t;if(P(e))this.Yh(e);else{let[e]=t;this.Yh({ze:e})}},this._e.Xh=(...t)=>{let[e]=t;if(P(e))this.Xh(e);else{let[e,i]=t;this.Xh({Nn:e,ze:i})}},window.convert[X("getDefaultSegments",!0)]=()=>Y(this.ta()),window.convert[X("getVisitorSegments",!0)]=()=>Y(this.Vh())}ta(){if(!this.pe.isDisabled){try{this.ea(),this.ia(),this.sa(),this.ra(),this.na(),this.oa(),this.ha(),this.aa()}catch({}){}return this.Jh}}Vh(){if(this.pe.isDisabled)return;let t=P(this.Jh)?this.Jh:this.ta();t.customSegments=[];for(let e in this.$e.segments)t.customSegments.push(e);return t}process(){for(let t in this.ge.segments)this.ca({Nn:t,ze:this.$e.id});this.ye.S(this.De.length?"get_additional_data":"snippet.segments_evaluated",{ze:this.$e.id})}la({ze:t}){if(!this.Me&&this.De.length){this.Me=!0;for(let e=0,i=this.De.length;e<i;e++)if(this.ca({Nn:this.De[e],ze:t}),this.pe?.ai)throw this.ye.S("save_referrer",{}),A;this.De=[],this.ye.S("snippet.segments_evaluated",{ze:t})}}ca({Nn:t}){if(this.$e.Pn({Nn:t})||!this.ge.segments[t])return;let e=this.Ie.process({Xo:`Segments #${t}`,rules:this.ge.segments[t].rules,segments:this,visitor:this.$e});if(Object.values(k).includes(e))return"convert.com_need_more_data"===e?this.De.push(t):"convert.com_no_data_found"===e&&this.Ee.push(t),!1;e&&(this.$e.Ln({Nn:t}),this.$e.cookies.save()),this.Br.da(this.$e.id,this.Vh())}Kh({Nn:t}){this.pe.isDisabled||this.ge.segments[t]&&(this.$e.Ln({Nn:t}),this.$e.cookies.save(),this.Br.da(this.$e.id,this.Vh()))}Yh({ze:t}){if(this.pe.isDisabled)return;let e=[];for(let t=0,i=this.Ee.length;t<i;t++)e.push(this.Ee[t]);this.Ee=[];for(let i=0,s=e.length;i<s;i++)this.ca({Nn:e[i],ze:t});this.ye.S("snippet.segments_evaluated")}Xh({Nn:t,ze:e}){this.pe.isDisabled||(this.Oe[t]||(this.Oe[t]=0),this.Oe[t]<this.Re?(this.Oe[t]++,setTimeout(()=>{this.ca({Nn:t,ze:e})},50)):this.Oe[t]=0)}ea(){switch(this.ve.zr.browser){case"EDG":this.Jh.browser="EDG";break;case"IE":this.Jh.browser="IE";break;case"CH":this.Jh.browser="CH";break;case"FF":this.Jh.browser="FF";break;case"OP":this.Jh.browser="OP";break;case"SF":this.Jh.browser="SF";break;default:this.Jh.browser="OTH"}}ia(){this.Jh.devices=[],this.$e.device?.[X("mobile")]&&!this.$e.device?.[X("tablet")]&&this.Jh.devices.push("ALLPH"),this.$e.device?.[X("mobile")]&&/iPhone/.test(navigator.userAgent)&&!window.MSStream&&this.Jh.devices.push("IPH"),this.$e.device?.[X("mobile")]&&!this.$e.device?.[X("tablet")]&&!(/iPhone/.test(navigator.userAgent)&&!window.MSStream)&&this.Jh.devices.push("OTHPH"),this.$e.device?.[X("tablet")]&&this.Jh.devices.push("ALLTAB"),this.$e.device?.[X("tablet")]&&"ipad"===this.ve.zr.os&&this.Jh.devices.push("IPAD"),this.$e.device?.[X("tablet")]&&"ipad"!==this.ve.zr.os&&this.Jh.devices.push("OTHTAB"),this.$e.device?.[X("desktop")]&&this.Jh.devices.push("DESK"),!this.$e.device?.[X("desktop")]&&!this.$e.device?.[X("mobile")]&&!this.$e.device?.[X("tablet")]&&this.Jh.devices.push("OTHDEV")}sa(){this.Jh.source="cpc google"==this.$e.Wr||""!==this.$e.campaign?"campaign":"organic"==this.$e.Wr?"search":"referral"==this.$e.Wr?"referral":"ai tool"==this.$e.Wr?"ai_tool":"direct"}ra(){this.Jh.campaign=this.$e.campaign}na(){this.Jh.content=this.$e.content}ha(){this.Jh.visitorType=this.$e.un?"returning":"new"}aa(){this.Jh.country=this.$e.Gr?.[X("country")]}oa(){}},Wt=[{string:navigator?.userAgent,fa:"Trident/",identity:"IE",pa:"rv",va:"Internet Explorer"},{string:navigator?.userAgent,fa:"Edge/",identity:"EDG",pa:"Edge",va:"Microsoft Edge"},{string:navigator.userAgent,fa:"Edg/",identity:"EDG",pa:"Edg",va:"Microsoft Edge"},{string:navigator.userAgent,fa:"EdgiOS/",identity:"EDG",pa:"EdgiOS",va:"Microsoft Edge"},{string:navigator.userAgent,fa:"EdgA/",identity:"EDG",pa:"EdgA",va:"Microsoft Edge"},{string:navigator?.userAgent,fa:"Chrome",identity:"CH",va:"Google Chrome",pa:"Chrome"},{string:navigator?.userAgent,fa:"OmniWeb",pa:"OmniWeb/",identity:"OW",va:"OmniWeb"},{string:navigator?.userAgent,fa:"CriOS",pa:"CriOS/",identity:"CH",va:"Chrome"},{string:navigator?.vendor,fa:"Apple",identity:"SF",pa:"Version/",va:"Safari"},{prop:window?.opera,identity:"OP",pa:"Version",va:"Opera"},{string:navigator?.vendor,fa:"iCab",identity:"IB",pa:"iCab",va:"iCab"},{string:navigator?.vendor,fa:"KDE",identity:"KO",pa:"Konqueror",va:"Konqueror"},{string:navigator?.userAgent,fa:"Firefox",identity:"FF",va:"Firefox",pa:"Firefox"},{string:navigator?.vendor,fa:"Camino",identity:"CO",pa:"Camino",va:"Camino"},{string:navigator?.userAgent,fa:"Netscape",identity:"NS",pa:"Netscape",va:"Netscape"},{string:navigator?.userAgent,fa:"MSIE",identity:"IE",pa:"MSIE",va:"Internet Explorer"},{string:navigator?.userAgent,fa:"Gecko",identity:"MO",pa:"rv",va:"Gecko Browsers"},{string:navigator?.userAgent,fa:"Mozilla",identity:"NS",pa:"Mozilla",va:"Netscape"}],Qt=[{string:navigator?.userAgent,fa:"Android",identity:"Va",va:"Android"},{string:navigator?.platform,fa:"Win",identity:"WIN",va:"Microsoft Windows"},{string:navigator?.userAgent,fa:"iPhone",identity:"IPH",va:"IPhone"},{string:navigator?.userAgent,fa:"iPad",identity:"IPA",va:"IPad"},{string:navigator?.userAgent,fa:"iPod",identity:"IPO",va:"IPod"},{string:navigator?.platform,fa:"Mac",identity:"MAC",va:"MacOS"},{string:navigator?.platform,fa:"Linux",identity:"LIN",va:"Linux OS"}],Jt=class{getInfo(){let{name:t,browser:e,version:i,os:s}=this.detect(),{screen:{width:r,height:n}}=window,o={name:t,browser:e,version:i,os:s,ma:r,_a:n};return typeof navigator<"u"&&(o.lang=navigator?.language??navigator?.userLanguage,"string"==typeof o.lang&&(o.lang=o.lang.split("-")[0])),o}detect(){let t=this.wa(Wt)||"An unknown browser",e=this.ya(t),i=this.Ia(navigator?.appVersion)||this.Ia(navigator?.userAgent)||"an unknown version",s=this.ba(this.wa(Qt));return"macos"===s&&navigator.maxTouchPoints>0&&(s="ipad"),{name:e,browser:t,version:i,os:s}}ya(t){switch(t){case"EDG":return"microsoft_edge";case"IE":return"microsoft_ie";case"CH":return"chrome";case"FF":return"firefox";case"OP":return"opera";case"SF":return"safari";case"MO":case"NS":return"mozilla";default:return"other"}}ba(t){switch(t){case"WIN":return"windows";case"MAC":return"macos";case"Va":return"android";case"IPH":return"iphone";case"IPA":return"ipad";case"IPO":return"ipod";case"LIN":return"linux";default:return"other"}}wa(t){for(let e=0;e<t.length;e++){let i=t[e].string,s=t[e].prop;if(this.xa=t[e].pa||t[e].identity,i){if(-1!=i.indexOf(t[e].fa))return t[e].identity}else if(s)return t[e].identity}}Ia(t){try{if(!t)return;let e=t.indexOf(this.xa);if(-1==e)return;let i=parseFloat(t.substring(e+this.xa.length+1)).toString();return-1==i.indexOf(".")&&(i+=".0"),i}catch({stack:t,message:e}){typeof console<"u"&&console.error&&console.error("Convert:",t||e)}}},Kt=class{process({ka:t}={}){this.Wr="",this.Sa=document?.referrer??"",this.In=!!this.Sa,this.zr=(new Jt).getInfo(),this.url=new xt(null,t),this.requestTime=Math.round(Date.now()/1e3),this.xn=!!(this.url.query?.utm_source||this.url.query?.utm_medium||this.url.query?.utm_campaign||this.url.query?.utm_content||this.url.query?.utm_term),this.wn=new xt(this.Sa),this.userAgent=navigator?.userAgent;for(let t=0,e=E.length;t<e;t++)if(-1!==this.Sa.indexOf(E[t]?.s)){this._n=!0,this.wn.query[E[t]?.q]&&(this.yn=this.wn.query[E[t]?.q]);break}this._n&&(this.Wr="organic"),this.Fh={v0:this.$a(bt.v0),v1:this.$a(bt.v1),v2:this.$a(bt.v2),v3:this.$a(bt.v3),v4:this.$a(bt.v4),v41:this.$a(bt.v41),v5:this.$a(bt.v5),cv1:this.$a(bt.cv1),cv2:this.$a(bt.cv2),cv3:this.$a(bt.cv3),cv4:this.$a(bt.cv4)}}Da(t){let e=this.$a(bt[t]);return this.Fh[t]=e,e}$a(t=[]){let e;for(let i=t.length-1;i>=0;i--)if(typeof window[t[i]]<"u"){e=window[t[i]];break}return e}},Zt=!0,Yt=class{constructor(t,{h:e}={}){this.Ma=H,this.Ca="!",this.Ea=Zt,this._=e,this.Ma=t?.rules?.Oa||H,this.Ca=String(t?.rules?.ja||"!"),this.Ea=t?.rules?.Aa||Zt,this.I=t?.k||(t=>t)}set Oa(t){this.Ma=t}get Oa(){return this.Ma}Ra(){return Object.getOwnPropertyNames(this.Ma).filter(t=>"function"==typeof this.Ma[t])}La(t,e,i){let s;if(Object.prototype.hasOwnProperty.call(e,"Na")&&L(e?.Na)){for(let i=0,r=e.Na.length;i<r;i++){if(s=this.Ta(t,e.Na[i]),!0===s)return s;Object.values(k).includes(s)}if(!1!==s)return s}return!1}Pa(t){if(!(Object.prototype.hasOwnProperty.call(t,"Qt")&&"object"==typeof t.Qt&&Object.prototype.hasOwnProperty.call(t.Qt,"Wt")&&"string"==typeof t.Qt.Wt&&Object.prototype.hasOwnProperty.call(t.Qt,"qa")&&"boolean"==typeof t.Qt.qa))return!1;let e=t.Qt.Wt;return"exists"===e||"doesNotExist"===e||Object.prototype.hasOwnProperty.call(t,"value")}Ta(t,e){let i;if(Object.prototype.hasOwnProperty.call(e,"Va")&&L(e?.Va)){for(let s=0,r=e.Va.length;s<r;s++)if(i=this.Ua(t,e.Va[s]),!0!==i)return i;return!0}return!1}Ua(t,e){let i;if(Object.prototype.hasOwnProperty.call(e,"Ba")&&L(e?.Ba)){for(let s=0,r=e.Ba.length;s<r;s++)if(i=this.Fa(t,e.Ba[s]),!0===i)return i;if(!1!==i)return i}return!1}Fa(t,e){if(this.Pa(e))try{let i=e.Qt.qa||!1,s=e.Qt.Wt;if(-1!==this.Ra().indexOf(s)&&t&&"object"==typeof t){if(this.za(t)){if(e?.Ga)for(let r of Object.getOwnPropertyNames(t.constructor.prototype)){if("constructor"===r)continue;let n=U(`get ${e.Ga.replace(/_/g," ")}`);if(r===n||t?.k?.(r)===n){let n=t[r](e);return Object.values(k).includes(n)||"js_condition"===e.Ga?n:this.Ma[s](n,e.value,i)}}}else if(P(t))for(let r of Object.keys(t))if((this.Ea?r:r.toLowerCase())===(this.Ea?e.key:String(e.key).toLowerCase()))return this.Ma[s](t[r],e.value,i);if("exists"===s||"doesNotExist"===s)return this.Ma[s](void 0,e.value,i);!P(t)&&this.za(t)}}catch{}return!1}za(t){return P(t)&&Object.prototype.hasOwnProperty.call(t,"name")&&"RuleData"===t.name}},Xt="convert";function te(){return new Promise((t,e)=>{try{let i=indexedDB.open(Xt,1);i.onupgradeneeded=t=>{let e=t.target.result;e.objectStoreNames.contains("config")||e.createObjectStore("config",{keyPath:"id",autoIncrement:!0}),e.objectStoreNames.contains("signals")||e.createObjectStore("signals",{keyPath:"id",autoIncrement:!0})},i.onsuccess=e=>t(e.target.result),i.onerror=t=>e(t.target.error)}catch(t){e(t)}})}var ee=({key:t,data:e,store:i="signals"})=>te().then(s=>new Promise((r,n)=>{try{let o=s.transaction([i],"readwrite").objectStore(i).add(t?{...e,id:t}:e);o.onsuccess=()=>r(o.result),o.onerror=t=>n(t.target.error)}catch(t){n(t)}})),ie=({key:t,store:e="signals"}={})=>te().then(i=>new Promise((s,r)=>{try{let n=i.transaction([e],"readonly").objectStore(e),o=t?n.get(t):n.getAll();o.onsuccess=t=>s(t.target.result),o.onerror=t=>r(t.target.error)}catch(t){r(t)}})),se=({key:t,data:e,store:i="signals"})=>te().then(s=>new Promise((r,n)=>{try{let o=s.transaction([i],"readwrite").objectStore(i).put({...e,id:t});o.onsuccess=t=>r(t.target.result),o.onerror=t=>n(t.target.error)}catch(t){n(t)}})),re=class{constructor({config:t,data:e,request:i,segments:s,visitor:r,experienceId:n,locationId:o,ae:h,h:a}){this.name="RuleData",this.ge=t,this.fe=e,this.ve=i,this.Se=s,this.$e=r,this.ye=h,this._=a,this.Ha=n,this.Wa=o,this.Qa=new Date,this.Ja=this.Qa.getDay(),0===this.Ja&&(this.Ja=7);let c=this.Qa.getTime()+6e4*this.Qa.getTimezoneOffset()+1e3*t.ji.Ka;(t=>{let e=new Date,i=new Date(e.getFullYear(),0,1),s=new Date(e.getFullYear(),6,1),r=Math.max(i.getTimezoneOffset(),s.getTimezoneOffset());return t.getTimezoneOffset()<r})(this.Qa)&&(c+=36e5),this.Za=new Date(c),this.Xa=this.Za.getDay(),0===this.Xa&&(this.Xa=7),this.k=t=>X(t,!0)}tc(t){let e=t?.Qt?.Wt;return"exists"===e||"doesNotExist"===e}get(){return this.Se.Vh()}ec(t){let e=Z(this.ve.url.href,t,!1);return new xt(e).ie()}rc(t){return Z(this.ve.url.href,t,!0)}nc(t){return this.ve.url.object.query}oc(t){U(`get ${t.replace(/_/g," ")}`)}hc(t){let e=this.ve.Da("v0");return typeof e>"u"?(this.oc("page_tag_page_type"),"convert.com_no_data_found"):e}ac(t){let e=this.ve.Da("v1");return typeof e>"u"?(this.oc("page_tag_category_id"),"convert.com_no_data_found"):e}lc(t){let e=this.ve.Da("v2");return typeof e>"u"?(this.oc("page_tag_category_name"),"convert.com_no_data_found"):e}dc(t){let e=this.ve.Da("v3");return typeof e>"u"?(this.oc("page_tag_product_sku"),"convert.com_no_data_found"):e}uc(t){let e=this.ve.Da("v4");return typeof e>"u"?(this.oc("page_tag_product_name"),"convert.com_no_data_found"):e}gc(t){let e=this.ve.Da("v41");return typeof e>"u"?(this.oc("page_tag_product_price"),"convert.com_no_data_found"):e}fc(t){let e=this.ve.Da("v5");return typeof e>"u"?(this.oc("page_tag_customer_id"),"convert.com_no_data_found"):e}vc(t){let e=this.ve.Da("cv1");return typeof e>"u"?(this.oc("page_tag_custom_1"),"convert.com_no_data_found"):e}mc(t){let e=this.ve.Da("cv2");return typeof e>"u"?(this.oc("page_tag_custom_2"),"convert.com_no_data_found"):e}_c(t){let e=this.ve.Da("cv3");return typeof e>"u"?(this.oc("page_tag_custom_3"),"convert.com_no_data_found"):e}wc(t){let e=this.ve.Da("cv4");return typeof e>"u"?(this.oc("page_tag_custom_4"),"convert.com_no_data_found"):e}yc(t){let e=this.$e.Hr?.[X("current")]?.[X("condition")]?.[X("text")];return e||"convert.com_need_more_data"}Ic(t){let e;try{let i=t?.value,convertContext={experienceId:this.Ha,locationId:this.Wa};switch(typeof i){case"string":i=this.Ha||this.Wa?i.replace(/convert_recheck_(experiment|experience)[\s]*\([\s]*\)/g,`convert.executeExperienceLooped(${this.Ha?`{experienceId: '${this.Ha}'}`:`{locationId: '${this.Wa}'}`})`).replace(/convert_trigger_(experiment|experience)[\s]*\([\s]*\)/g,`convert.executeExperience(${this.Ha?`{experienceId: '${this.Ha}'}`:`{locationId: '${this.Wa}'}`})`):i.replace(/convert_recheck_(experiment|experience)[\s]*\([\s]*\).*[;]?/g,"").replace(/convert_trigger_(experiment|experience)[\s]*\([\s]*\).*[;]?/g,""),e=Function(`return ${i}`)(),"function"==typeof e&&(e=e(convertContext));break;case"function":e=i(convertContext)}}catch({stack:i,message:s}){if(e=!1,this.fe?.bc){let e={data:{type:0,experienceId:this.Ha,locationId:this.Wa,code:String(t?.value),stack:i,message:s}};ee(e),this.ye.S("signal.detected",e)}}return e}xc(t){return this.$e.device?.[X("desktop")]}kc(t){return this.$e.device?.[X("mobile")]}Sc(t){return this.$e.device?.[X("tablet")]}$c(t){return this.ve.userAgent}Dc(t){return this.ve.zr.os}Mc(t){return this.ve.zr.version}Cc(t){return this.ve.zr.name}Ec(t){return this.Za.getMinutes()}Oc(t){return this.Za.getHours()}jc(t){return this.Xa}Ac(t){return this.Qa.getMinutes()}Rc(t){return this.Qa.getHours()}Lc(t){return this.Ja}Nc(t){return this.$e.segments}Tc(t){let e=!1;for(let t in this.$e.ni)if(this.$e.ni[t]&&!yt(this.$e.ni[t].v)&&"deploy"!==this.ge.ni[t]?.type&&t!==this.Ha&&this.ge.ni[t]){e=!0;break}return e}Pc(t){return this.$e.Yr}qc(t){return this.$e.un?"returning":"new"}Vc(t){let e=t?.value,i=String(e).trim().toLowerCase();return(""===i||"0"===i)&&(e=!1),["true","false"].includes(i)&&(e="true"===i),"boolean"==typeof e?this.$e.Rr:this.$e.id}Uc(t){return this.$e.bi}Bc(t){return this.$e.cookies.get(t.key)}Fc(t){return Math.round((new Date).getTime()/1e3)-this.$e.Kr}zc(t){return this.$e.Mr}Gc(t){return this.$e.Xr}Hc(t){return this.ve.zr.lang}Wc(t){return this.$e.Zr?(this.ve.requestTime-this.$e.Zr)/86400:0}Qc(t){return"string"==typeof this.$e.Gr?.[X("state")]?this.$e.Gr?.[X("state")]:"convert.com_need_more_data"}Jc(t){return"string"==typeof this.$e.Gr?.[X("country")]?this.$e.Gr?.[X("country")]:"convert.com_need_more_data"}Kc(t){return"string"==typeof this.$e.Gr?.[X("city")]?this.$e.Gr?.[X("city")]:"convert.com_need_more_data"}Zc(t){return Math.round((this.ve.requestTime-this.$e.Jr)/this.$e.Xr)}Yc(t){return this.$e.source}Xc(t){return this.$e.Wr}el(t){return this.$e.Qr}il(t){return this.$e.campaign}},ne=class{constructor({config:t,data:e,request:i,sl:s,ae:r,h:n}){this.ge=t,this.fe=e,this.ve=i,this.rl=s,this.ye=r,this._=n}getData({segments:t,visitor:e,experienceId:i,locationId:s}){return new re({config:this.ge,data:this.fe,request:this.ve,segments:t,visitor:e,experienceId:i,locationId:s,ae:this.ye,h:this._})}process({rules:t,segments:e,visitor:i,experienceId:s,locationId:r,Xo:n}){if(!t)return!1;let o=this.getData({segments:e,visitor:i,experienceId:s,locationId:r}),h=Array.isArray(t)?t:[t];for(let t of h){let e=this.rl.La(o,t,n);if(!1!==e)return e}return!1}},oe=1e4,he=class{constructor(t,{h:e}={}){this.nl=oe,this.ol=9999,this._=e,this.nl=t?.qi?.hl||oe,this.ol=t?.qi?.al||9999}cl(t,e,i=0){let s=null,r=0;return Object.keys(t).some(n=>(r+=100*t[n]+i,e<r&&(s=n,!0))),s||null}ll(t,e){let{seed:i=this.ol,experienceId:s=""}=e||{},r=B(s+String(t),i)/4294967296*this.nl;return parseInt(String(r),10)}ul(t,e,i){let s=this.ll(e,i),r=this.cl(t,s,i?.gl);return r?{qe:r,Ti:s}:null}fl(t){let e=t.reduce((t,{pl:e})=>t+e,0),i=[];if(e<=0)return i;let s=0;return t.forEach(({id:t,pl:r,active:n})=>{i.push({id:t,anchor:s/e*oe,width:n?100*r:0}),s+=r}),i}vl(t,e){let i=null;return t.some(({id:t,anchor:s,width:r})=>e>=s&&e<s+r&&(i=t,!0)),i}ml(t,e,i){let s=this.ll(e,i),r=this.vl(this.fl(t),s);return r?{qe:r,Ti:s}:null}},ae={"Content-Type":"application/json"},ce="https://cdn-4.convertexperiments.com/api/v1/config-js",le="https://[project_id].metrics.convertexperiments.com/v1",de=new Map,ue=class{constructor(t,{ae:e,h:i}={}){this._l=ce,this.wl=le,this.yl=ae,this.Il=10,this.bl=1e4,this._=i,this.ye=e,this._l=t?.xl?.endpoint?.config||ce,this.wl=t?.xl?.endpoint?.track||le,this.fe=N(t,"data"),this.kl=!N(t,"dataStore"),this.Sl=t?.Is,this.I=t?.k||(t=>t),this.Il=Number(t?.events?.$l)||10,this.bl=Number(t?.events?.Dl)||1e4,this.Ml=this.fe?.xh,this.Cl=this.fe?.ji?.id,this.El=t?.Ol||`${this.Ml}/${this.Cl}`,t?.jl&&(this.yl.Al=`Bearer ${t?.jl}`),this.Rl={Ll:this.kl,accountId:this.Ml,projectId:this.Cl,Nl:[]},this.Tl=t?.ql?.Pl,this.Vl=t?.ql?.source||"js-sdk",this.Ul=t?.ql?.Bl,this.Fl=t?.zl,this.Rh={length:0,items:[],push(t,e,i){let s=this.items.findIndex(e=>e.ze===t);if(-1!==s)this.items[s].events.push(e);else{let s={ze:t,events:[e]};i&&(s.segments=i),this.items.push(s)}this.length++},reset(){this.items=[],this.length=0}}}async request(t,e,i={},s={}){let r={...this.yl,...s};return K.request({method:t,path:e.Gl,Bt:e.Hl,headers:r,data:i,responseType:"json"})}enqueue(t,e,i){this.Rh.push(t,e,i),this.Tl&&(1===this.Rh.length?this.Gh():this.Rh.length===this.Il&&this.zh("size").then())}zh(t){if(!this.Rh.length)return;this.Hh();let e=this.Rl;return e.Nl=this.Rh.items.slice(),e.source=this.Vl,this.request("post",{Hl:this.wl.replace("[project_id]",this.Cl.toString()),Gl:`/track/${this.El}`},this.I(e)).then(i=>{this.Rh.reset(),this.ye?.S?.("api.queue.released",{reason:t,result:i,Nl:e.Nl})}).catch(e=>{this.Gh(),this.ye?.S?.("api.queue.released",{reason:t},e)})}Hh(){clearTimeout(this.Wh)}Gh(){this.Wh=setTimeout(()=>{this.zh("timeout")},this.bl)}ws(){this.Tl=!0,this.zh("trackingEnabled")}Wl(){this.Tl=!1}setData(t){this.fe=t,this.Ml=t?.xh,this.Cl=t?.ji?.id,this.Rl.accountId=this.Ml,this.Rl.projectId=this.Cl}Ql(){let t=[];this.Sl&&t.push(`environment=${encodeURIComponent(this.Sl)}`),("low"===this.Ul||this.Fl)&&t.push("_conv_low_cache=1"),this.Fl&&t.push(`debug_token=${encodeURIComponent(this.Fl)}`);let e=t.length?`?${t.join("&")}`:"";return new Promise((t,i)=>{this.request("get",{Hl:this._l,Gl:`/config/${this.El}${e}`}).then(({data:e})=>t(e)).catch(i)})}Jl(t){let e=`${this.El}:${t}`,i=de.get(e);if(i&&Date.now()<i.Kl)return i.promise;let s=[];this.Sl&&s.push(`environment=${encodeURIComponent(this.Sl)}`),s.push(`exp=${encodeURIComponent(t)}`),s.push("_conv_low_cache=1"),this.Fl&&s.push(`debug_token=${encodeURIComponent(this.Fl)}`);let r=`?${s.join("&")}`,n=new Promise((t,e)=>{this.request("get",{Hl:this._l,Gl:`/config/${this.El}${r}`}).then(({data:e})=>t(e)).catch(e)}),o=Date.now();for(let[t,e]of de)o>=e.Kl&&de.delete(t);return de.set(e,{promise:n,Kl:o+6e4}),n.catch(()=>{de.get(e)?.promise===n&&de.delete(e)}),n}},ge=class{constructor(t,{oe:e,ae:i,h:s}={}){this.Il=1,this.bl=5e3,this._=s,this.ye=i,this.Il=Number(t?.events?.$l)||1,this.bl=Number(t?.events?.Dl)||5e3,this.oe=e,this.I=t?.k||(t=>t),this.Rh={}}set(t,e){try{this.oe?.set?.(t,e)}catch{}}get(t){try{return this.oe?.get?.(t)}catch{}return null}enqueue(t,e){let i={};i[t]=e,this.Rh=T(this.Rh,i),Object.keys(this.Rh).length>=this.Il?this.zh("size"):1===Object.keys(this.Rh).length&&this.Gh()}zh(t){this.Hh();for(let t in this.Rh)this.set(t,this.Rh[t]);this.ye?.S?.("datastore.queue.released",{reason:t||""})}Hh(){clearTimeout(this.Wh)}Gh(){this.Wh=setTimeout(()=>{this.zh("timeout")},this.bl)}set oe(t){t&&this.Zl(t)&&(this.we=t)}get oe(){return this.we}Zl(t){return"object"==typeof t&&"function"==typeof t.get&&"function"==typeof t.set}},fe=class{constructor(t,{Yl:e,sl:i,ae:s,jh:r,h:n},{Xl:o=!0}={}){this.ed=w,this.sd=1e4,this.rd=new Map,this.Sl=t?.Is,this.Ah=r,this.nd=e,this.rl=i,this._=n,this.ye=s,this.ge=t,this.I=t?.k||(t=>t),this.od=o,this.fe=N(t,"data"),this.Ml=this.fe?.xh,this.Cl=this.fe?.ji?.id,this.hd=t?.oe}set data(t){this.ad(t)&&(this.fe=t,this.Ml=t?.xh,this.Cl=t?.ji?.id)}get data(){return this.fe}set hd(t){this.ld=null,t&&(this.ld=new ge(this.ge,{oe:t,ae:this.ye,h:this._}))}get hd(){return this.ld}dd(t){this.ld=null,t&&(this.ld=new ge(this.ge,{oe:t,ae:this.ye,h:this._}))}ud(t,e,i="key",s){let{gs:r,gd:n,ys:o,fd:h=!0,Is:a=this.Sl,pd:c=!1}=s,l=this.vd(e,"ni",i);if(!l||this.md("cn").find(t=>String(l?.id)===String(t))||l?.Is&&l.Is!==a)return null;let d=[],{qi:u}=this.getData(t)||{},{[l.id.toString()]:g}=u||{},f=!1;g&&this._d(l.id,String(g))&&(f=!0);let p=!0===o;if(!p&&n)if(Array.isArray(l?.Ki)&&l.Ki.length){let e=[],s=this.wd(l.Ki,"Ki");if(s.length&&(e=this.yd(t,s,{gd:n,Id:i,fd:h,pd:c}),d=e.filter(t=>Object.values(k).includes(t)),d.length))return d[0];p=!!e.length}else if(l?.bd){if(p=this.rl.La(n,l.bd,"SiteArea"),Object.values(k).includes(p))return p}else p=!0;if(!p)return null;let v=[],m=[],_=[],w=[],y=[],I=!1,b=!1;if(r)if(Array.isArray(l?.xd)&&l.xd.length)if(v=this.wd(l.xd,"xd"),y=v.filter(t=>!(f&&"permanent"===t.type)),y.length){if(_=this.kd(y,r,"audience",i,t),d=_.filter(t=>Object.values(k).includes(t)),d.length)return d[0];if(_.length)for(let t of _);I="all"===l.Ei.Sd.xd?_.length===y.length:!!_.length}else I=!0;else I=!0;if(m=this.wd(l.xd,"segments"),m.length){if(w=this.$d(m,t),w.length)for(let t of w);b=!!w.length}else b=!0;return I&&b&&l?.Si&&l?.Si?.length?l:null}Dd(t,e,i="key",s){let{gs:r,gd:n,vs:o,_s:h,ws:a=!0,fd:c=!0,ys:l,Is:d=this.Sl,pd:u=!1}=s,g=this.ud(t,e,i,{gs:r,gd:n,ys:l,fd:c,Is:d,pd:u});return g?Object.values(k).includes(g)?g:this.Md(t,r,o,g,h,a,c):null}Cd(t){return t.filter(t=>!t?.status||"running"===t.status).filter(t=>t?.Bs>0||isNaN(t?.Bs)).reduce((t,e)=>(e?.id&&(t[e.id]=e?.Bs||100),t),{})}Ed(t){return t.reduce((t,e)=>{if(!e?.id)return t;let i=e.Bs;return t.push({id:e.id,pl:isNaN(i)?100:Number(i),active:(!e.status||"running"===e.status)&&(i>0||isNaN(i))}),t},[])}Md(t,e,i,s,r,n=!0,o=!0){if(!t||!s||!s?.id)return null;let h,a,c=null,l=null;this.Od(t),r&&(c=this._d(s.id,String(r)))&&(h=r);let{qi:d,segments:u}=this.getData(t)||{},{[s.id.toString()]:g}=d||{};if(!g||h&&String(h)!==String(g)||!(c=this._d(s.id,String(g)))){let r,l,d=Number(s.version)>11,g=this.ge?.qi?.jd?null:{experienceId:s.id.toString()};if(d?(r=this.Ed(s.Si),l=this.nd.ml(r,t,g)):(r=this.Cd(s.Si),l=this.nd.ul(r,t,g)),h=h||l?.qe,a=l?.Ti,!h)return"convert.com_variation_not_decided";if(o&&this.Pi(t,i?{qi:{[s.id.toString()]:h},...e?{segments:e}:{}}:{qi:{[s.id.toString()]:h}}),n){let i={Vi:"bucketing",data:{experienceId:s.id.toString(),qe:h.toString()}},r=this.rl.za(e)?e?.get?.()||{}:u;this.Ah.enqueue(t,i,r)}c=this._d(s.id,String(h))}else h=g;return c&&(l={experienceId:s?.id,Ss:s?.name,Ad:s?.key,Ti:a,...c}),l}_d(t,e){return this.Rd("ni",t,"Si",e,"id","id")}reset(){this.rd=new Map}Pi(t,e={}){let i=this.Od(t),s=this.getData(t)||{};if(!q(s,e)){let t=T(s,e);if(this.rd.set(i,t),this.rd.size>this.sd)for(let[t]of this.rd){this.rd.delete(t);break}if(this.hd){let{segments:r={},...n}=s,{segments:o={}}=this.Ld(r),{segments:h}=this.Ld(e?.segments||{});h?this.od?this.hd.enqueue(i,T(n,{segments:{...o,...h}})):this.hd.set(i,T(n,{segments:{...o,...h}})):this.od?this.hd.enqueue(i,t):this.hd.set(i,t)}}}getData(t){let e=this.Od(t),i=this.rd.get(e)||null;if(this.hd){let t=this.hd.get(e)||null;return i||t?T(i||{},t||{}):null}return i}Od(t){return`${this.Ml}-${this.Cl}-${t}`}yd(t,e,i){let s,{gd:r,Id:n="key",Nd:o,fd:h=!0,pd:a=!1}=i,{Ki:c=[]}=this.getData(t)||{},l=h?c:[...c],d=[];if(L(e))for(let i=0,h=e.length;i<h;i++){if(!e?.[i]?.rules)continue;s=this.rl.La(r,e[i].rules,`ConfigLocation #${e[i][n]}`);let h=e?.[i]?.[n]?.toString?.();if(!0===s)(!l.includes(h)||o)&&(a||this.ye.S("location.activated",{ze:t,location:{id:e?.[i]?.id,key:e?.[i]?.key,name:e?.[i]?.name}},null,!0)),l.includes(h)||l.push(h),d.push(e[i]);else if(!1!==s)d.push(s);else if(!1===s&&l.includes(h)){a||this.ye.S("location.deactivated",{ze:t,location:{id:e?.[i]?.id,key:e?.[i]?.key,name:e?.[i]?.name}},null,!0);let s=l.findIndex(t=>t===h);l.splice(s,1)}}return h&&this.Pi(t,{Ki:l}),d}Td(t,e,i){return this.Dd(t,e,"key",i)}Pd(t,e,i){return this.Dd(t,e,"id",i)}qd(t,e){let i=t?.Si?.find(t=>String(t?.id)===String(e));return i?{experienceId:t?.id,Ss:t?.name,Ad:t?.key,...i}:null}convert(t,e,i,s,r,n){let o="string"==typeof e?this.Vd(e,"Mr"):this.Ud(e,"Mr");if(!o?.id)return;if(i){if(!o?.rules)return;let t=this.rl.La(i,o.rules,`ConfigGoal #${e}`);if(Object.values(k).includes(t))return t;if(!t)return}let h=n?.forceMultipleTransactions,{qi:a,Mr:{[e.toString()]:c}={}}=this.getData(t)||{};return!c||h?(this.Pi(t,{Mr:{[e.toString()]:!0}}),c||function(){let e={Vn:o.id};a&&(e.oh=a),this.Ah.enqueue(t,{Vi:"conversion",data:e},r)}.call(this),s&&(!c||h)&&function(){let e={Vn:o.id,hh:s};a&&(e.oh=a),this.Ah.enqueue(t,{Vi:"conversion",data:e},r)}.call(this),!0):void 0}Bd(t){if(!L(t?.Na))return null;for(let e of t.Na)if(L(e?.Va))for(let t of e.Va)if(L(t?.Ba))for(let e of t.Ba)if("bucketed_into_experience_key"===e?.Ga)return e;return null}Fd(t,e){let i=this.Vd(t.value,"ni"),s=!1;if(i){let{qi:t}=this.getData(e)||{};s=!!(t||{})[String(i.id)]}return t.Qt?.qa?!s:s}kd(t,e,i,s="id",r){let n,o=[];if(L(t))for(let h=0,a=t.length;h<a;h++){if(!t?.[h]?.rules)continue;let a=this.Bd(t[h].rules);n=a?this.Fd(a,r):this.rl.La(e,t[h].rules,`${U(i)} #${t[h][s]}`),!0===n?o.push(t[h]):!1!==n&&o.push(n)}return o}$d(t,e){let{segments:{customSegments:i=[]}={}}=this.getData(e)||{},s=[];if(L(t))for(let e=0,r=t.length;e<r;e++)t?.[e]?.id&&i.includes(t[e].id)&&s.push(t[e]);return s}Ld(t){let e=Object.values(S).map(t=>t),i={},s={};for(let r in t)e.includes(r)?i[r]=t[r]:s[r]=t[r];return{properties:Object.keys(s).length?s:null,segments:Object.keys(i).length?i:null}}md(t){let e=[],i=y[t]||t;return-1!==this.ed.indexOf(i)&&(e=N(this.fe,i)||[]),e}zd(t,e="id"){return this.md(t).reduce((t,i)=>(t[i[e]]=i,t),{})}vd(t,e,i="key"){let s=this.md(y[e]||e);if(L(s))for(let e=0,r=s.length;e<r;e++)if(s[e]&&String(s[e]?.[i])===String(t))return s[e];return null}Vd(t,e){return this.vd(t,e,"key")}Gd(t,e){return this.Hd(t,e)}Ud(t,e){return this.vd(t,e,"id")}Wd(t,e){return this.wd(t,e)}Hd(t,e){let i=this.md(e),s=[];if(L(i))for(let e=0,r=i.length;e<r;e++)-1!==t.indexOf(i[e]?.key)&&s.push(i[e]);return s}wd(t,e){let i=[];if(L(t)){let s=this.md(e);if(L(s))for(let e=0,r=s.length;e<r;e++)-1!==t.indexOf(s[e]?.id)&&i.push(s[e])}return i}Rd(t,e,i,s,r,n){let o=this.vd(e,t,r);for(let t of o[i])if(t[n]===s)return t;return null}ad(t){return P(t)&&(!!t?.xh&&!!t?.ji?.id||!!t.error)}},pe=class{constructor(t,{le:e,h:i}){this.be=e,this._=i}Qd(){return this.be.md("ni")}Jd(t){return this.be.Vd(t,"ni")}Kd(t){return this.be.Ud(t,"ni")}Zd(t){return this.be.Hd(t,"ni")}Yd(t,e,i){return this.be.Td(t,e,i)}us(t,e,i){return this.be.Pd(t,e,i)}Xd(t,e){return this.Qd().map(i=>this.Yd(t,i?.key,e)).filter(t=>t&&!Object.values(k).includes(t)&&!Object.values(_).includes(t))}tu(t,e){return this.be.Rd("ni",t,"Si",e,"key","key")}eu(t,e){return this.be.Rd("ni",t,"Si",e,"id","id")}},ve={get(t=0){return this.element?(Array.isArray(this.element)&&(this.element=this.element[t]),this):this},find(t){let e=P(this)?document:this;if("object"==typeof t)this.element=t;else{t.startsWith(">")&&(t=`* ${t}`);try{this.element=Array.prototype.slice.apply(e.querySelectorAll(t))}catch({message:e}){typeof console<"u"&&console.warn&&console.warn("Convert:",`jQueryLight.find(): Invalid selector "${t}": ${e}`),this.element=[]}}return Array.isArray(this.element)&&(this.element=1===this.element.length?this.element[0]:this.element),this},filter(t){return this.element?"function"==typeof t?(this.element=Array.prototype.filter.call(this,t),this):this.find(t):this},after(t){return this.element?(Array.isArray(this.element)||this.element.insertAdjacentHTML("afterend",t),this):this},before(t){return Array.isArray(this.element)||this.element.insertAdjacentHTML("beforebegin",t),this},clone(){return this.element?(Array.isArray(this.element)||(this.element=this.element?.cloneNode?.(!0),this.element?.getAttribute?.("id")&&this.element.setAttribute("id",`${this.element.getAttribute("id")}-${performance.now()}`),this.element?.getAttribute?.("name")&&this.element.setAttribute("name",`${this.element.getAttribute("name")}-${performance.now()}`)),this):this},empty(){if(!this.element)return this;if(Array.isArray(this.element))return this;for(;this.element.firstChild;)this.element.removeChild(this.element.firstChild);return this},each(t,e){if(!this.element)return this;if(Array.isArray(t))t.forEach((t,i)=>e(i,t));else{if(Array.isArray(this.element))return this;Array.prototype.forEach.call(this.element,(e,i)=>t(i,e))}return this},next(){return this.element?(Array.isArray(this.element)||(this.element=this.element.nextElementSibling),this):this},prev(){return this.element?(Array.isArray(this.element)||(this.element=this.element.previousElementSibling),this):this},parent(){return this.element?(this.element=this.element.parentNode,this):this},append(t){return this.element?(Array.isArray(this.element)||("string"==typeof t?this.element.insertAdjacentHTML("beforeend",t):this.element.appendChild(t)),this):this},prepend(t){return this.element?(Array.isArray(this.element)||("string"==typeof t?this.element.insertAdjacentHTML("afterbegin",t):this.element.insertBefore(t,this.element.firstChild)),this):this},iu(t){if(!this.element)return this;if(Array.isArray(this.element))return this;let e=this.find("string"==typeof t?t:t?.element);return e?(Array.isArray(e)||("string"==typeof t?e.insertAdjacentHTML("afterbegin",t):e.insertBefore(this.element,e.firstChild)),this):this},remove(){return this.element?(Array.isArray(this.element)||this.element.parentNode?.removeChild?.(this),this):this},html(t){return this.element?Array.isArray(this.element)?this:t?(this.element.innerHTML=t,this):this.element.innerHTML:this},text(t){return this.element?Array.isArray(this.element)?this:t?(this.element.textContent=t,this):this.element.textContent:this},val(t){return this.element?Array.isArray(this.element)?this:t?(this.element.value=t,this):this.element.value:this},addClass(t){return this.element?(Array.isArray(this.element)||this.element.classList.add(t),this):this},removeClass(t){return this.element?(Array.isArray(this.element)||this.element.classList.remove(t),this):this},hasClass(t){return this.element?Array.isArray(this.element)?this:this.element.classList.contains(t):this},toggleClass(t){return this.element?(Array.isArray(this.element)||this.element.classList.toggle(t),this):this},replaceWith(t){return this.element?(Array.isArray(this.element)||(this.element.outerHTML=t),this):this},show(){return this.element?(Array.isArray(this.element)||(this.element.style.display="initial"),this):this},hide(){return this.element?(Array.isArray(this.element)||(this.element.style.display="none"),this):this},prop(t,e){return this.element?Array.isArray(this.element)?this:e?(this.element[t]=e,this):this.element[t]:this},attr(t,e){return this.element?Array.isArray(this.element)?this:e?(this.element.setAttribute(t,e),this):this.element.getAttribute(t):this},removeAttr(t){return this.element?(Array.isArray(this.element)||this.element.removeAttribute(t),this):this},css(t,e){if(!this.element)return this;if(Array.isArray(this.element))return this;if(e){if("cssText"===t){let t=Object.fromEntries(e.split(";").map(t=>t.split(":").map(t=>t.trim())).filter(t=>2===t.length)),i=this.element.getAttribute("style")||"";i.endsWith(";")&&(i=i.slice(0,-1));for(let e in t)new RegExp(`${e}:(\\s+|\\s)?${t[e]}`,"i").test(i)||this.element.setAttribute("style",`${i?`${i};`:""}${e}: ${t[e]}`)}else this.element.style[U(t)]=e;return this}return getComputedStyle(this.element)[t]},height(t){return this.element?Array.isArray(this.element)?this:t?("function"==typeof t?t():this.element.style.height="string"==typeof t?t:`${t}px`,this):parseFloat(getComputedStyle(this.element,null).height.replace(/(px|em|rem)/g,"")):this},width(t){return this.element?Array.isArray(this.element)?this:t?("function"==typeof t?t():this.element.style.width="string"==typeof t?t:`${t}px`,this):parseFloat(getComputedStyle(this.element,null).width.replace(/(px|em|rem)/g,"")):this},outerHeight(t){if(!this.element)return this;if(Array.isArray(this.element))return this;if(t){let t=this.element.offsetHeight,e=getComputedStyle(this.element);return t+=parseInt(e.marginTop)+parseInt(e.marginBottom),t}return this.element.offsetHeight},outerWidth(t){if(!this.element)return this;if(Array.isArray(this.element))return this;if(t){let t=this.element.offsetWidth,e=getComputedStyle(this.element);return t+=parseInt(e.marginLeft)+parseInt(e.marginRight),t}return this.element.offsetWidth},ready(t){return"loading"!==document.readyState?t():document.addEventListener("DOMContentLoaded",t),this}};function me(t){return"function"==typeof t?(ve.ready(t),this):ve.find(t)}Object.assign(me,ve);var _e,we=((_e=we||{}).su="in_view",_e.CHANGE="change",_e),ye=.15,Ie={attributes:!0,childList:!0,subtree:!0,characterData:!0},be=class{constructor({config:t,data:e,state:i,oe:s,request:r,visitor:n,Er:o,ru:h,remote:a,he:c,ae:l,h:d}){this.nu=new Map,this.ou=new Map,this.hu=[],this.ge=t,this.fe=e,this.we=s,this.pe=i,this.ve=r,this.$e=n,this.au=o,this.cu=h,this.me=a,this._e=c,this.ye=l,this._=d,this.reset(),this.lu=!0,this.du=null,this.uu=0,this.gu=!1,this.fu=!1,this.pu=Date.now(),this.vu=0,this.mu={_u:[],wu:[]},this.yu=[],this.Iu=!1,this.bu=1,this.xu={},this.ku={},this.Su={};let{_conv_domtimeout:u=2500}=this.ve.url.query;this.$u=Number(u),this.Du=[],this.mh=new AbortController,this.Mu=this.fe?.Cu||50,this.fe?.Eu&&!this.pe.isDisabled&&(this.Ou=!1,this.ju=new MutationObserver(t=>this.Au(t))),window.convert?.$||(window.convert.$=window?.jQuery||me),window.convert._$=this.query.bind(this),this._e.Ru=()=>this.Ru({force:!0}),this._e.redirect=(t,e)=>this.redirect({url:t,ka:e}),this._e.refresh=t=>this.refresh({Vs:t}),window.convert[X("redirect",!0)]=this._e.redirect,window.convert[X("refresh",!0)]=this._e.refresh}query(t){!window.convert.$?.fn&&!this.Iu&&(this.Iu=!0,this.me.log({sel:t},{from:"legacyChangesWithoutjQuery"}));let e,i=window.convert.$;if(!t)return i;if(t.startsWith("none_"))e=i;else try{e=i(t)}catch({}){}return e}Lu(t,e,{label:i="Invalid selector"}){try{return t()}catch({}){return e}}Nu(t){let[,e]=/convert\.T\.applyChange\(\s*['"]([^'"]+)['"]/.exec(t)||[],[,i]=/"originalSelector"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(t)||[];return i!==e&&i?i:e}Tu(t){return JSON.parse(`"${t}"`)}reset({Pu:t}={}){if(this.qu)for(let{node:t}of this.qu)t?.remove?.();if(this.hu=[],this.qu=[],this.Vu={},this.Uu={},this.Bu={},this.mu={_u:[],wu:[]},this.yu=[],this.Fu=new Vt,this.zu=new Vt,this.Gu=new Vt,this.Hu=new Vt,!t)try{if(P(this.pe.Wu)){this.stop();let t=Array.from(document?.querySelectorAll?.(`head style[${$}]`)||[]);for(let e of t){let t=e.getAttribute($);if(this.Qu({Ju:t}))try{e?.remove?.()}catch{}}this.Ku()&&this.start()}}catch{}}Zu(){this.du=!0;let t=document.querySelector(`style#${D}`);if(this.Yu=setTimeout(()=>this.Ru({force:!0}),this.$u),!window?._conv_prevent_bodyhide&&!t){let e=document.querySelectorAll("script")?.[0];if(e){e.insertAdjacentHTML("afterend",`<style id="${D}" type="text/css" media="all" ${$} ${this.pe?.kh?`nonce="${this.pe.kh}"`:""}>body{position:relative;overflow:hidden}body::after{position:absolute;top:0;bottom:0;left:0;right:0;content:"";background:#fff;z-index:2147483647}</style>`);let i=new AbortController;this.Du.push(i),mt(()=>{if(t){let e=getComputedStyle(document.body).getPropertyValue("background-color");t.textContent+=`body::after{background:${e}}`}},i.signal)}}}Ru({force:t,delay:e}={}){if((t||!P(this.pe.xi))&&(this.Yu&&(clearTimeout(this.Yu),this.Yu=null),t||this.lu)&&(!this.Ku()||t)){(this.Fu.size||this.zu.size||this.Gu.size||this.Hu.size)&&(i.call(this),this.Xu());let t=[];for(let e in this.Vu)for(let i in this.Vu[e])for(let s of this.Vu[e][i]){let{selector:e,tg:i}=s;i||t.push(e)}if(t.length)for(let e of t);i.call(this),this.pe.eg(),this.ye.S("render.complete");try{if(!this.ig){this.ig=!0;let t=Array.from(this.ou.values()).filter(({end:t})=>t>0).reduce((t,{start:e,end:i})=>t+i-e,0);if(t&&this.fe?.bc){let e={data:{type:13,element:{id:document?.body?.id,cls:document?.body?.classList?.value,tgn:document?.body?.tagName,rnd:t}}};ee(e),this.ye.S("signal.detected",e)}}}catch({}){}}function i(){if(document.querySelector(`style#${D}`)&&!this.sg){e?(this.sg=!0,setTimeout(()=>{document.querySelector(`style#${D}`)?.remove?.()},e)):document.querySelector(`style#${D}`)?.remove?.();try{if(this.du){let t=Date.now()-this.pu;if(t&&this.fe?.bc){let e={data:{type:14,element:{id:document?.body?.id,cls:document?.body?.classList?.value,tgn:document?.body?.tagName,shw:t}}};ee(e),this.ye.S("signal.detected",e)}}}catch({}){}this.du=!1}}}Ku(){return!this.du}rg(){let t=0,e=()=>{if("complete"===document.readyState||t>=3e3||this.gu)return this.gu=!0,clearTimeout(this.ng),void(this.ng=null);this.process(),t+=50,this.ng=setTimeout(e,50)};e()}restart(){this.stop(),this.start()}start(){if(!this.fu){if(this.fu=!0,this.fe?.Eu&&(void 0===this.ng&&!this.gu&&this.rg(),!this.Ku()&&!this.Ou)){this.ju.observe(document,Ie),this.Ou=!0;let t=new AbortController;this.Du.push(t),mt(()=>this.process(),t.signal)}this.process()}}stop(){if(this.fu){this.fu=!1,this.uu=0,this.pu=Date.now(),this.fe?.og&&this.hg&&(clearTimeout(this.hg),this.hg=null);for(let t in this.Uu)for(let e in this.Uu[t])for(let i of this.Uu[t][e]){let{event:e,qo:s}=i;this.ag({selector:t,event:e,qo:s})}}}destroy(){try{this.stop(),this.fe?.Eu&&this.ju.disconnect(),this.reset();for(let t of this.Du)t.abort();this.mh.abort()}catch({}){}}cg({selector:t,event:e,qo:i}){"submit"===e?document.removeEventListener(e,e=>this.lg({selector:t,event:e,qo:i}),!0):document.removeEventListener(e,e=>this.lg({selector:t,event:e,qo:i}))}dg({selector:t,event:e,qo:i,ug:s}){let r=`${t}-${e}`;this.nu.has(r)||this.nu.set(r,new Set),!this.nu.get(r).has(i)&&(this.nu.get(r).add(i),document.addEventListener(e,e=>this.lg({selector:t,event:e,qo:i,ug:s}),!!this.gg))}lg({selector:t,event:e,qo:i,ug:s="Delegated event listener"}){let r=e.target;r.nodeType===Node.TEXT_NODE&&(r=r.parentElement);let n=[];if("function"==typeof e.composedPath)n=e.composedPath();else{let t=r;for(;t;)n.push(t),t=t.parentElement}let o=!1,h=(t,e)=>{try{return t()}catch({}){return o||(o=!0),e}};for(let e of n)if(e instanceof HTMLElement){if(h(()=>!(!e.matches||!e.matches(t)),!1))return void i();if(e.shadowRoot&&h(()=>Array.from(e.shadowRoot.querySelectorAll(t)),[]).length>0)return void i()}}ag({selector:t,event:e,qo:i}){Object.values(we).includes(e)?this.fg({selector:t,event:e,qo:i}):this.cg({selector:t,event:e,qo:i})}pg({selector:t,event:e,qo:i,ug:s}){Object.values(we).includes(e)?this.vg({selector:t,event:e,qo:i,ug:s}):this.dg({selector:t,event:e,qo:i,ug:s})}mg(){this._g&&(document.removeEventListener("scroll",this._g),document.addEventListener("scroll",this._g,{passive:!0,signal:this.mh.signal}))}wg(t){if(!t)return!1;let e=t.getBoundingClientRect();if(0===e.width||0===e.height)return!1;let i=window.innerHeight||document.documentElement.clientHeight,s=window.innerWidth||document.documentElement.clientWidth;if(e.top>=i||e.left>=s)return!1;if(e.bottom<=0)return!0;let r=Math.min(e.bottom,i)-Math.max(e.top,0),n=Math.min(e.right,s)-Math.max(e.left,0),o=Math.max(0,r)*Math.max(0,n),h=e.width*e.height;return h>0&&o/h>=ye}vg({selector:t,event:e,qo:i,ug:s="Custom event listener"}){let r=this.Lu(()=>document.querySelector(t),null,{tag:`${this.name}.addCustomEventListeners()`,selector:t,label:`${s}: Invalid selector`});if(r)switch(e){case"in_view":if(this.xu[t]instanceof IntersectionObserver&&this.Su[t]===r){this.ku[t]=this.ku[t]||[],this.ku[t].includes(i)||this.ku[t].push(i);break}this.xu[t]?.disconnect?.(),this.ku[t]=[i],this.xu[t]=new IntersectionObserver(e=>{e.forEach(e=>{"loading"===document.readyState||this.du||e.intersectionRatio<ye||this.ku[t]?.forEach(t=>t())})},{threshold:ye}),this.wg(r)&&i(),this.xu[t].observe(r),this.Su[t]=r;break;case"change":if(this.xu[t]instanceof MutationObserver&&this.Su[t]===r)break;this.xu[t]?.disconnect?.(),this.xu[t]=new MutationObserver(()=>{"complete"!==document.readyState||this.du||i()}),this.xu[t].observe(r,Ie),this.Su[t]=r}}fg({selector:t,event:e}){switch(e){case"in_view":case"change":this.xu[t]?.disconnect?.(),delete this.xu[t],delete this.Su[t],delete this.ku[t]}}yg({Ju:t,selector:e,element:i}){let s=`${t}-${e}`;if(this.ou.has(s)||this.ou.set(s,{start:performance.now(),end:0}),this.ou.get(s).end)return;let r=i;if(void 0===i&&(r=this.Lu(()=>document.querySelector(e),null,{tag:`${this.name}.measureTime()`,selector:e})),!r)return;this.ou.get(s).end=performance.now();let{start:n,end:o}=this.ou.get(s),h=o-n;if(h)try{if(this.fe?.bc){let e={data:{type:12,element:{id:r.id,cls:r.classList.value,tgn:r.tagName,Ju:t,rnd:h}}};ee(e),this.ye.S("signal.detected",e)}}catch({}){}}Ig(){let{_u:t,wu:e}=this.mu,i=!1;for(let t of this.yu){if(!i&&(t?.querySelector?.("body")||document.body===t)){i=!0,this.mg();for(let t in this.Uu)for(let e in this.Uu[t])for(let i of this.Uu[t][e]){let{event:e,qo:s}=i;this.pg({selector:t,event:e,qo:s,ug:"DOM Goals Tracking"})}for(let t in this.Bu)for(let e in this.Bu[t])for(let i of this.Bu[t][e]){let{event:e,qo:s}=i;"change"===e&&("complete"===document.readyState||!this.du)&&s(),this.pg({selector:t,event:e,qo:s,ug:"DOM Location Trigger"})}}for(let e in this.Vu)for(let i in this.Vu[e])for(let s of this.Vu[e][i]){let{selector:e}=s,i=this.Lu(()=>document.querySelector(e),null,{tag:`${this.name}.processChanges()`,selector:e}),r=this.Lu(()=>t?.querySelector?.(e),null,{tag:`${this.name}.processChanges()`,selector:e}),n=this.Lu(()=>t?.parentNode?.querySelector?.(e),null,{tag:`${this.name}.processChanges()`,selector:e}),o=!!(r||i===t||n||t?.nodeType===Node.TEXT_NODE&&i===t?.parentNode);"loading"!==document.readyState&&i&&o&&(!i?.hasAttribute($)||i===t||r)&&i&&s.update?.()}}for(let{Ju:e,experienceId:i,qe:s,code:r}of t)this.Ms({Ju:e,experienceId:i,qe:s,code:r});for(let t of e)document.head.insertAdjacentHTML("beforeend",t);this.mu={_u:[],wu:[]},this.yu=[]}Qu({Ju:t}){for(let e in this.pe.Wu){let{Si:i}=this.ge.ni[e];for(let e in i)for(let{id:s}of i[e].$i)if(String(s)===String(t))return!0}return!1}Au(t){if(this.fe?.bg&&this.xg(),this.fu&&!this.pe.isDisabled){let e=Date.now();if(this.fe?.bg){for(let e of t)"childList"===e.type&&(e.removedNodes.length&&e.removedNodes.forEach(t=>{let e="STYLE"===t.nodeName?t:null;if(e?.id===D&&!this.du)return;if(e?.hasAttribute?.($)){let t=e.getAttribute($);if(this.Qu({Ju:t}))return void this.mu.wu.push(e.outerHTML)}let i=this.qu.filter(({html:e})=>String(t?.outerHTML||"").includes(e));if(i.length)this.mu._u.push(...i);else{if(t?.hasAttribute?.($))return;this.yu.push(t)}}),e.addedNodes.length&&e.addedNodes.forEach(t=>{t?.hasAttribute?.($)||this.yu.push(t)})),"attributes"===e.type&&!e.target?.hasAttribute?.($)&&this.yu.push(e.target);this.yu.length||(this.gu=!0)}e-this.vu>=this.Mu&&(this.kg?at(()=>this.Ig(),this.kg):this.Ig(),this.process(),this.vu=e)}}xg(){location.href.toLowerCase()!==String(this.pe.Sg).toLowerCase()&&!this.pe?.$g&&!this.pe?.Dg&&this.ye.S("url.changed",{to:location.href,from:this.pe.Sg})}process(){this.pe?.jo?.ni&&0===this.Fu.size&&0===this.zu.size&&this.Ru(),(0!==this.Fu.size||0!==this.zu.size||0!==this.Gu.size||0!==this.Hu.size)&&(this.fe?.og&&(this.hg&&(clearTimeout(this.hg),this.hg=null),this.uu++),this.Xu(),this.zu.size>0||this.Fu.size>0||this.Gu.size>0||this.Hu.size>0?this.fe?.Eu?"loading"!==document.readyState&&this.du&&this.Ru({delay:500}):this.fe?.og?"loading"!==document.readyState?(this.uu++,this.Xu()):(Date.now()-this.pu>this.$u&&this.Ru(),this.hg=setTimeout(()=>this.process(),50)):this.Ru():this.Ru())}Xu(){let t=this.zu.clone,e=this.Fu.clone,i=[];for(let{experienceId:e,qe:s,code:r,url:n}of t)i.push(...this.Mg({experienceId:e,qe:s,code:r,url:n,version:"legacy"}));for(let{Ju:t,experienceId:s,qe:r,code:n,selector:o,Cg:h,url:a}of e)i.push(...this.Mg({Ju:t,experienceId:s,qe:r,selector:o,Cg:h,code:n,url:a}));let s=[];for(let{experienceId:e,qe:r,code:n,url:o}of t)this.Eg({Og:i,experienceId:e,code:n,url:o})&&s.push({experienceId:e,qe:r,code:n,url:o});if(s.length)for(let{experienceId:t,qe:e,code:i,url:r}of s)this.Ms({experienceId:t,qe:e,code:i,url:r})&&this.zu.remove({experienceId:t,qe:e,code:i,url:r});let r=[];for(let{Ju:t,experienceId:s,qe:n,code:o,selector:h,Cg:a,url:c}of e)this.Eg({Og:i,experienceId:s,code:o,selector:h,Cg:a,url:c})&&r.push({Ju:t,experienceId:s,qe:n,code:o,selector:h,Cg:a,url:c});if(r.length)for(let t of r){let{Ju:e,experienceId:i,qe:s,code:r,Cg:n,url:o}=t;this.Ms({Ju:e,experienceId:i,qe:s,code:r,url:o})&&(this.yg({Ju:e,selector:n}),this.Fu.remove(t))}let n=[];for(let t of this.Gu.clone){let{selector:e,event:i,Vn:s,qo:r}=t;try{n.push({selector:e,event:i,Vn:s});let o=this.jg({selector:e,event:i,Vn:s,qo:r});this.pg({selector:e,event:i,qo:o,ug:"DOM Goals Tracking"}),this.Gu.remove(t)}catch{this.Gu.remove(t)}}if(n.length)for(let{}of n);let o=[];for(let t of this.Hu.clone){let{selector:e,event:i,locationId:s,qo:r}=t;if(this.Lu(()=>document.querySelector(e),null,{tag:`${this.name}.processQueue()`,selector:e,label:"DOM Location Trigger: Invalid selector"})){o.push({selector:e,event:i,locationId:s});let n=this.Ag({selector:e,event:i,locationId:s,qo:r});this.pg({selector:e,event:i,qo:n,ug:"DOM Location Trigger"}),this.Hu.remove(t)}}if(o.length)for(let{}of o);}Eg({Og:t,experienceId:e,code:i,selector:s,Cg:r,url:n}){if(t.some(({experienceId:t,code:s,url:r})=>e===t&&i.toString()===s.toString()&&n===r))return!0;if((r||s)&&this.Rg(i)){let t=this.Nu(String(i));if(t&&this.Lu(()=>document.querySelector(this.Tu(t)),null,{tag:`${this.name}.isElementReady()`,selector:t}))return!0}return!1}Lg({Ju:t,experienceId:e,qe:i,code:s,selector:r,url:n,version:o,Ng:h=!1}){let a={ue:this,Ju:t,experienceId:e,qe:i,selector:r,code:s,url:n,version:o,tg:!1};return h||(a.update=function(){this.ue.Ms({Ju:this.Ju,experienceId:this.experienceId,qe:this.qe,code:this.code,url:this.url})}),a}Tg({selector:t,experienceId:e,Ju:i,qe:s,code:r,url:n,version:o,Ng:h=!1}){this.Vu[t]||(this.Vu[t]={}),this.Vu[t][e]||(this.Vu[t][e]=[]);let a=this.Vu[t][e].find(({selector:e,code:i,url:s})=>t===e&&r.toString()===i.toString()&&n===s);return a||(a=this.Lg({Ju:i,experienceId:e,qe:s,selector:t,code:r,url:n,version:o,Ng:h}),this.Vu[t][e].push(a)),a}Pg({selector:t,Cg:e,experienceId:i,code:s,url:r}){!t||t===e||!this.Vu[t]?.[i]||(this.Vu[t][i]=this.Vu[t][i].filter(t=>!(!t.update&&s.toString()===t.code.toString()&&r===t.url)),this.Vu[t][i].length||delete this.Vu[t][i])}Mg({Ju:t,experienceId:e,qe:i,code:s,selector:r,Cg:n,url:o,version:h="latest"}){if(!s)return[];if(!this.ge.ni[e])for(let t in this.Vu)this.Vu[t][e]&&delete this.Vu[t][e];if(this.Rg(s)&&(n||r)){if(n){let a=this.Lu(()=>document.querySelector(n),null,{tag:`${this.name}.recordChanges()`,selector:n});this.yg({Ju:t,selector:n,element:a});let c=this.Tg({selector:n,experienceId:e,Ju:t,qe:i,code:s,url:o,version:h});if(a)return c.tg=!0,this.Pg({selector:r,Cg:n,experienceId:e,code:s,url:o}),[{element:a,experienceId:e,code:s,url:o}]}return r&&this.Tg({selector:r,experienceId:e,Ju:t,qe:i,code:s,url:o,version:h,Ng:!0}),[]}if(r){let n=this.Lu(()=>document.querySelector(r),null,{tag:`${this.name}.recordChanges()`,selector:r});this.yg({Ju:t,selector:r,element:n});let a=this.Tg({selector:r,experienceId:e,Ju:t,qe:i,code:s,url:o,version:h});if(n)return a.tg=!0,[{element:n,experienceId:e,code:s,url:o}]}else{let t=this.qg(s.toString());if(t.length){let r=[];for(let n of t){let t=this.Tg({selector:n,experienceId:e,qe:i,code:s,url:o,version:h}),a=this.Lu(()=>document.querySelector(n),null,{tag:`${this.name}.recordChanges()`,selector:n});a&&(t.tg=!0,r.push({element:a,experienceId:e,code:s,url:o}))}return r}}return[]}jg({selector:t,event:e,Vn:i,qo:s}){this.Uu[t]||(this.Uu[t]={}),this.Uu[t][i]||(this.Uu[t][i]=[]);let r=this.Uu[t][i].find(({event:t,qo:i})=>e===t&&s.toString()===i.toString());return r||(r={event:e,qo:()=>{s(i)}},this.Uu[t][i].push(r)),r.qo}Ag({selector:t,event:e,locationId:i,qo:s}){this.Bu[t]||(this.Bu[t]={}),this.Bu[t][i]||(this.Bu[t][i]=[]);let r=this.Bu[t][i].find(({event:t,qo:i})=>e===t&&s.toString()===i.toString());return r||(r={event:e,qo:()=>{s(i)}},this.Bu[t][i].push(r)),r.qo}hs({experienceId:t}){let e=[];for(let i in this.ge.ni[t].Si){let s=tt(this.ge.ni[t].Si[i].$i,!0),r=!1;for(let{data:t}of s)if(t){for(let e of["js","custom_js"]){let i=t[e];if(!i)continue;let s=wt(String(i));(s.includes("convert.redirect")||s.includes("convert.refresh"))&&(r=!0)}if(r)break}r&&e.push(i)}return e.length?e:null}Ps({experienceId:t,qe:e,Rs:i=1,qs:s,Vs:r}){if(this.Vg={experienceId:t,qe:e},this.bu=i,s){if(String(e)===String(this.$e.ni[t]?.v))return;return void this.Ug({Vs:r})}let n=tt(this.ge.ni[t].Si[e].$i,!0);for(let{id:i,data:s,type:r}of n)if(s){if(Object.keys(s).includes("css")&&this.Os({experienceId:t,qe:e,Ju:i,As:s.css,url:this.ge.ni[t].Bg[s.page_id]?.url}),"defaultRedirect"===r)this.Ug({Fg:s.original_pattern,N:s.variation_pattern,ka:s.case_sensitive});else if((Object.keys(s).includes("custom_js")||"customCode"===r)&&(this.Ms({Ju:i,experienceId:t,qe:e,code:s.custom_js||s.js,url:this.ge.ni[t].Bg[s.page_id]?.url}),this.$e.Cs&&!this.$e.bi))return void(this.pe.xi[t]=!0);if(Object.keys(s).includes("js")&&"customCode"!==r){let n=s.selector,o=s.js,h=this.ge.ni[t].Bg[s.page_id]?.url;if(!o)continue;let a=this.Rg(o),c=a?this.Nu(String(o)):n,l=c;c&&a&&(l=this.Lu(()=>this.Tu(c),null,{tag:`${this.name}.runChanges()`,selector:c})),l&&this.Lu(()=>document.querySelector(l),null,{tag:`${this.name}.runChanges()`,selector:l})&&"richStructure"===r?(this.Mg({Ju:i,experienceId:t,qe:e,selector:n,Cg:l,code:o,url:h}),this.Ms({Ju:i,experienceId:t,qe:e,code:o,url:h}),this.yg({Ju:i,selector:l})):this.zg({Ju:i,experienceId:t,qe:e,type:r,code:o,selector:n,Cg:l,url:h})}}}zg({Ju:t,experienceId:e,qe:i,type:s,code:r,selector:n,Cg:o,url:h}){if(r&&r?.toString?.()){if("richStructure"===s)this.Fu.enqueue({Ju:t,experienceId:e,qe:i,code:r,selector:n,Cg:o,url:h});else if(this.Ku()||!this.fe?.og&&!this.fe?.Eu){let t=new AbortController;this.Du.push(t),mt(()=>this.Ms({experienceId:e,qe:i,code:r,url:h}),t.signal)}else this.zu.enqueue({experienceId:e,qe:i,code:r,url:h});this.du||this.Xu()}}Ug({Fg:t,N:e,Vs:i,ka:s}){try{if(t||e){this.ve.process({ka:s});let i=new xt(this.ve.url.href,s).create(It,{se:!0}),r=new RegExp(t,"i");i=r.test(i)?i.replace(r,e):e;let n=i.indexOf("#"),o=n>=0?i.slice(0,n):i,h=n>=0?i.slice(n):"",a=o.indexOf("?");if(a<0)i=o+h;else{let t=o.slice(0,a),e=o.slice(a+1),s=e.indexOf("?"),r=(s>=0?e.slice(0,s):e).split("&").filter(Boolean).join("&");i=t+(r?`?${r}`:"")+h}i.match(new RegExp("http|https"))||(i=`${this.ve.url.object.protocol}${i}`),this.redirect({url:i,ka:s})}else this.refresh({Vs:i})}catch({stack:t,message:e}){typeof console<"u"&&console.error&&console.error("Convert:",t||e)}}redirect({url:t,ka:e}){if(this.pe.isDisabled)return;let{experienceId:i,qe:s}=this.Vg||{};if(this.pe.Ae[i])return;let r=this.we.get("conv_traffic_allocation")||{},n=Number(r[this.$e.id]?.[i]);this.ve.process({ka:e});let o=new xt(this.ve.url.href,e).create(It,{se:!0}),h=this.cu.Gg({url:new xt(t,e).create(It,{se:!0}),Hg:!0,Wg:this.$e.On(this.Vg)});if(o!==h){if(this.pe.ai=!0,this.pe.$g=!0,!(this.pe?.Dg||window?.convertcom_insideApp||window?.Reed_designer)){this.$e.An({...this.Vg,Rn:h}),setTimeout(()=>{this.me.log({msg:`failed to redirect to: ${t}`,eData:{k2:[i],k3:[s],...isNaN(n)?{}:{n1:n}}},{request:this.ve,from:"redirectFailed"})},5e3);try{window.stop()}catch{}document.head.insertAdjacentHTML("afterbegin",`<meta http-equiv="refresh" content="0;URL='${h}'">`),location.replace(h)}}else this.pe.ai&&(this.pe.ai=!1);o===h&&this.me.log({msg:"failed to redirect destination URL same as current URL",eData:{k2:[i],k3:[s],...isNaN(n)?{}:{n1:n}}},{request:this.ve,from:"redirectFailed"})}refresh({Vs:t}={}){if(this.pe.isDisabled||this.pe?.ui)return;let{experienceId:e,qe:i}=this.Vg||{};if(this.pe.Ae[e])return;let s=this.we.get("conv_traffic_allocation")||{},r=Number(s[this.$e.id]?.[e]);if(!(this.pe?.Dg||window?.convertcom_insideApp||window?.Reed_designer)){let s=new xt(this.ve.url.href).create(It);if(t)return void this.$e.En(this.Vg);this.$e.An({...this.Vg,Rn:s}),this.pe.ai=!0,setTimeout(()=>{this.me.log({msg:"failed to refresh page",eData:{k2:[e],k3:[i],...isNaN(r)?{}:{n1:r}}},{request:this.ve,from:"refreshFailed"})},5e3);try{window.stop()}catch{}location.reload()}}Qg(t){try{let e=new xt(this.ve.url.href).create(It),i=new xt(e),s=i.ie(),r=new xt(t).create(It),n=new xt(r);if(i.href===n.href)return!0;let o=n.ie();if(o.startsWith("http://www.")||o.startsWith("https://www.")?(o.startsWith("http://www.")&&(o=o.replace("http://www.","http://(www.)?")),o.startsWith("https://www.")&&(o=o.replace("https://www.","https://(www.)?"))):o.startsWith("http://")?o=o.replace("http://","http://(www.)?"):o.startsWith("https://")&&(o=o.replace("https://","https://(www.)?")),o.endsWith("/")||(o+="/"),s.match(o+"?$"))return!0}catch{return!1}return!1}Ms({code:t,url:e,Ju:i,experienceId:s,qe:r,qo:n,Jg:o}){try{if(!t||!t?.toString?.())return;if(e&&!this.Qg(e)||this.bu>10&&String(t).includes("convert._$"))return!0;this.Rg(t);let h=!1;this.qu.some(t=>String(t.Ju)===String(i))&&(h=!!document.querySelectorAll(`[${$}="${i}"]`).length);let a,c=t=>`function(){Object.assign(convert.T,{skipInsertedElements:${h},variables:${JSON.stringify(convertPlaceholders)}});return ${t}}`;if("function"==typeof t)a=t({[X("skipInsertedElements",!0)]:h,[X("Tm",!0)]:convertPlaceholders,[X("experienceId",!0)]:s,[X("variationId",!0)]:r});else if(t){let e=t.trim().replace(/;+\s*$/,""),i=/^(?:async\s+)?function\b/.test(e)||/^(?:async\s*)?\(\s*[^)]*\)\s*=>/.test(e)||/^(?:async\s*)?[A-Za-z_$][\w$]*\s*=>/.test(e),s=null;if(i)try{let t=Function(`return (${e})`)();"function"==typeof t&&(s=t)}catch{}if(s)a=s;else{let e=this.Rg(t)?c(t):`function(activate, options){\n              ${t}\n            }`;a=Function(`return ${e}`)()}}if("function"==typeof a&&(a=a(n||tt({experienceId:s,qe:r},!0),tt(o,!0))),void 0===a)return!0;if(a){let{insertedElements:e=[]}=a;for(let s of e)s&&(i&&s.setAttribute($,i),this.qu.push({code:t,Ju:String(i),html:s?.outerHTML||"",node:s}))}return a}catch({stack:n,message:o}){if(this.fe?.bc){let h={data:{type:0,experienceId:s,qe:r,Ju:i,code:String(t),url:e,stack:n,message:o}};ee(h),this.ye.S("signal.detected",h)}typeof console<"u"&&console.error&&console.error("Convert:",n||o)}return!1}Os({As:t,url:e,experienceId:i,qe:s,Ju:r}){try{if(!t||!t?.toString?.()||e&&!this.Qg(e))return;if("function"==typeof t)return t();{let e=i?` class="${M} ${M}-${i}"`:"",s=this.pe?.kh?` nonce="${this.pe.kh}"`:"";t=this.Kg(t);let n="";n=t.includes('<style type="text/css" media="screen"')?t.replace('<style type="text/css" media="screen"',`<style type="text/css" media="screen"${e}${s}`):`<style type="text/css" media="screen" ${$}="${r}" ${e}${s}>${t}</style>`,document.head.insertAdjacentHTML("beforeend",n)}}catch({stack:r,message:n}){if(this.fe?.bc){let o={data:{type:0,experienceId:i,qe:s,sty:String(t),url:e,stack:r,message:n}};ee(o),this.ye.S("signal.detected",o)}typeof console<"u"&&console.error&&console.error("Convert:",r||n)}}Kg(t){return convertPlaceholders&&"object"==typeof convertPlaceholders?t.replaceAll(/{{(\w+)}}/g,(t,e)=>e in convertPlaceholders?convertPlaceholders[e]:t):t}Po({selector:t,event:e,Vn:i,qo:s}){this.Gu.enqueue({selector:t,event:e,Vn:i,qo:s}),setTimeout(()=>{this.Xu()},0)}Uo({Mr:t,qo:e}){let i=[];(()=>{this.mh.abort(),this.mh=new AbortController})(),this._g=ht(()=>{let s=Math.ceil(100*Math.abs(window.scrollY/(document.body.scrollHeight-window.innerHeight)));try{let r=nt(t);for(let t of r){let{Zg:e}=this.ge.Mr[t]?.Ei||{};(s>=e||document.body.scrollHeight<=window.innerHeight&&e<=100)&&!i.includes(t)&&i.push(t)}e({Vn:i})}catch({}){}},200),this.mg()}Yg({selector:t,event:e,locationId:i,qo:s}){this.Hu.enqueue({selector:t,event:this.Xg(e),locationId:i,qo:s}),this.Xu()}Xg(t){switch(t){case"hover":return"mouseover";case"change":return"change";case"in_view":return"in_view";default:return t}}Vo({action:t,href:e}){return t?`form[action="${t.replace(/"/g,'\\"')}"]`:e?`a[href*="${e.replace(/"/g,'\\"')}"]`:void 0}qg(t){let e,i=/_\$\(['|"](.*?)['|"]\)/gm,s=[];for(;null!==(e=i.exec(t));){e.index===i.lastIndex&&i.lastIndex++;let[,t]=e;s.push(t)}return nt(s)}Rg(t){return String(t).includes("convert.T.applyChange")}Oi(){return this.hu}tf(t){this.hu=t}},xe=class t{constructor(t){this.ef=!1,this.if=new WeakMap,this.sf=new WeakSet,this.rf=new WeakMap,this.nf=t=>{if("auxclick"===t.type&&1!==t.button)return;let e=t.composedPath().find(t=>"a"===t.localName&&t.hasAttribute("href"));if(!e)return;if(!this.hf)return void this.restore(e,"href");let i=this.af(e,"href");!i||!this.cf(i)||this.lf(e,"href",i)},this.Du=new AbortController,this.df(t)}df({config:t,state:e,uf:i,cookies:s,request:r,ae:n,h:o,remote:h,he:a}){this.ge=t,this.pe=e,this.Tl=i,this.ve=r,this.ye=n,this._=o,this.me=h,this._e=a,this.gf=this.ve.url.object.host.replace(/^www\./,""),this.kr=s,window.convert[X("cookieUrl",!0)]=t=>this.Gg({url:t})}get hf(){return!(!this.ge.ji?.Ei?.ff||this.pe.isDisabled)}static byteLength(t){return(new TextEncoder).encode(t).length}pf(t){let e=window.location.origin;return t.startsWith(e)?t.replace(e,""):t}vf(t,e={}){return t.map(t=>[t,e[t]||this.kr.get(t)]).filter(([,t])=>Dt.cr(t))}cf(t){if("string"==typeof t){if(this.ge.ji.Fr.reduce((t,{Yt:e})=>t+e.length,0)>1){if(t.startsWith("#"))return!1;let{object:e}=new xt(t),i=e.host.replace(/^www\./,""),s=this.ge.ji.Fr.find(({Yt:t})=>t.includes(this.gf)),r=this.ge.ji.Fr.find(({Yt:t})=>t.includes(i));return!(!r||!s||r.Zt===s.Zt||this.gf===i)}return!1}}mf(t){if("string"!=typeof t||t.startsWith("#"))return!1;let{object:e}=new xt(t),i=e.host.replace(/^www\./,"");if(i===this.gf)return!1;let s=this.ge.ji.Fr.reduce((t,{Yt:e})=>t.concat(e),[]),r=t=>s.some(e=>e===t||ct(t,e));return r(this.gf)&&r(i)}_f(t){return lt(this.ge.ji.Fr,t.replace(/^www\./,"").replace(/:\d+$/,""))}wf(t){let e=new xt(t).object.host,i=this._f(this.ve.url.object.host);return!!i&&i===this._f(e)}lf(t,e,i){let s=t.getAttribute(e),r=this.if.get(t),n=this.Gg({url:i});return"string"==typeof n&&""!==n?(this.if.set(t,{Fg:void 0!==r&&s===r.yf?r.Fg:s,yf:n}),t.setAttribute(e,n),!0):(this.restore(t,e),!1)}restore(t,e){let i=this.if.get(t);i&&(t.getAttribute(e)===i.yf&&t.setAttribute(e,i.Fg),this.if.delete(t))}af(t,e){let i=t.getAttribute(e),s=this.if.get(t);return s&&i===s.yf?s.Fg:i}If(t){for(let e of this.rf.get(t)??[])e.remove();this.rf.delete(t)}bf(t){this.If(t);let e=this.vf(["_conv_v","_conv_s","_conv_r"]).map(([t,e])=>[t,encodeURI(e)]);if(!e.length)return;e.push(["_conv_ts",String(Date.now())]);let i=e.map(([e,i])=>{let s=t.ownerDocument.createElement("input");return s.type="hidden",s.name=e,s.value=i,t.appendChild(s),s});this.rf.set(t,i),setTimeout(()=>this.If(t),0)}xf(t,e){let i=e?.hasAttribute("formmethod")?e.getAttribute("formmethod"):t.method,s="string"==typeof i?i.toLowerCase():"";return"post"===s||"dialog"===s?"POST":"GET"}kf(t,e){let i=e.submitter??null,[s,r]=i?.hasAttribute("formaction")?[i,"formaction"]:[t,"action"];if(!this.hf)return this.restore(t,"action"),i&&this.restore(i,"formaction"),void this.If(t);let n=this.af(s,r),o=!!n&&this.cf(n);if("GET"===this.xf(t,i))return this.restore(s,r),void(o?this.bf(t):this.If(t));o&&this.lf(s,r,n)}process(){if(this.ge.ji?.Ei?.ff&&!this.ef){this.ef=!0;for(let t of["click","auxclick"])document.addEventListener(t,this.nf,!0)}this.Du.signal.aborted&&(this.Du=new AbortController),mt(()=>at(()=>{if(!this.ge.ji?.Ei?.ff)return;let t=Array.prototype.slice.apply(document.querySelectorAll("form"));for(let e of t)this.sf.has(e)||(e.addEventListener("submit",t=>this.kf(e,t)),this.sf.add(e))},200)(),this.Du.signal)}Gg({url:e,Wg:i,Hg:s}){if(this.pe.isDisabled||"string"!=typeof e)return;let r=e.indexOf("#"),n=-1===r?"":e.slice(r+1),o=-1===r?e:e.slice(0,r);s||(o=this.pf(o));let h=this.cf(e),a=!h&&!!i&&this.mf(e);if(h||a){let s=o.indexOf("?"),r=-1===s?null:Dt._r(o.slice(s+1));r&&(o=`${o.slice(0,s)}${r.wr?`?${r.wr}`:""}`),n=Dt._r(n)?.wr??n;let h=["_conv_v","_conv_s","_conv_r","_conv_sptest"],c=a&&this.wf(e)?["_conv_sptest"]:h,l=this.vf(c,{_conv_sptest:i}).map(([t,e])=>`${t}=${encodeURI(e)}`).join("&"),d=l?`${l}&_conv_ts=${Date.now()}`:"";if(d){let e=`${o}${o.includes("?")?"&":"?"}${d}`,i=`${e}#${n?`${n}&${d}`:d}`;return t.byteLength(i)>2e3?(this.me.log({msg:"Decorated URL exceeds 2000 bytes; emitting query only"},{from:"decoratedUrlByteFloor"}),`${e}${n?`#${n}`:""}`):i}}return`${o}${n?`#${n}`:""}`}wh(){this.Du.abort()}},ke=class{constructor({config:t,state:e,Sf:i,h:s}){this.ge=t,this.pe=e,this.$f=i,this._=s,this.Df=new AbortController}static isEnabled(t){return!!P(t)&&(void 0===t.enabled||!0===t.enabled)}Zi({experienceId:t}={}){if(!this.pe?.ui&&!this.Df.signal.aborted){try{let e=this.$f.googletagmanager;e?.Mf(t),e?.process()}catch(t){t instanceof Error||String(t)}mt(()=>{let e;this.$f.Cf.Mf(t);for(let t in this.ge.ni)if(e=this.$f.Cf.Ef({experienceId:t}),e)break;if(e)try{this.$f.Cf.process()}catch(t){t instanceof Error||String(t)}let i=this.$f.Cf,s=this.$f.googletagmanager;for(let e of Object.keys(this.$f)){let r=this.$f[e];if(r&&r!==i&&r!==s)try{r.Mf(t),r.process()}catch(t){t instanceof Error||String(t)}}},this.Df.signal)}}wh(){this.Df.abort()}},Se=class{constructor({config:t,data:e,Er:i,state:s,request:r,remote:n,visitor:o,ni:h,ae:a,h:c}){this.ge=t,this.au=i,this.pe=s,e&&(this.fe=e),r&&(this.ve=r),n&&(this.me=n),o&&(this.$e=o),h&&(this.Of=h),a&&(this.ye=a),this._=c,this.jf=new Set,this.Af=""}Rf({Lf:t,Nf:e}){let i=this.pe?.Tf?.[X(t)];if(i){if(e)return String(i);switch(typeof i){case"string":return window[i];case"object":return i;case"function":return i();default:return}}}Pf(t,e){return t?this.ge.ji?.Ei?.qf?e:st(t,{Kt:40}):""}Mf(t){this.Vf=t}Uf({Lf:t,experienceId:e,qe:i}){return`${t}:${e}:${i}`}Bf({Lf:t,Ff:e,zf:i,Gf:s,force:r}){if(this.pe?.ui)return;let n=typeof window<"u"&&window.location?.href||this.ve?.url?.href||"";n!==this.Af&&(this.jf.clear(),this.Af=n),e&&e();for(let e in this.au.ni){if(this.Vf&&e!==this.Vf||this.$e.Gi[e])continue;let n="kissmetrics"===t;if(n&&!r&&!ke.isEnabled(this.ge.ji?.Ei?.Sf?.[X(t)])||!n&&!r&&!ke.isEnabled(this.ge.ni[e].Sf[X(t)]))continue;let o=this.au.ni[e].N.id;if(this.$e.Hi[e]?.[o])continue;let h=this.Pf(this.ge.ni[e]?.name||"unknown experience name",e),a=this.Pf(this.au.ni[e].N.name||"unknown variation name",o),c=`Convert: ${h} - ${a}`,l=this.Uf({Lf:t,experienceId:e,qe:o});if(this.jf.has(l)){if(s)return}else if(i&&i({experienceId:e,Ss:h.replace("Test #","Test "),qe:o,Ds:a.replace("Var #","ExperienceVariationConfig "),Hf:c}),this.jf.add(l),s)return}}},$e=class extends Se{constructor({config:t,Er:e,ni:i,visitor:s,h:r}){super({config:t,Er:e,ni:i,visitor:s,h:r})}process(){(async()=>{await _t("ClickTaleEvent",{Xt:35}),await _t("ClickTaleField",{Xt:35}),"function"==typeof window?.ClickTaleEvent&&"function"==typeof window?.ClickTaleField&&this.Bf({Lf:"clicktale",zf:({experienceId:t,qe:e,Hf:i})=>{let s=`${t}_${e}`;try{window.ClickTaleEvent(i),window.ClickTaleField("convert_e",s)}catch({}){}},Gf:!0})})()}Wf(){(async()=>{await _t("ClickTaleIsPlayback",{Xt:35}),await _t("ClickTaleContext",{Xt:35}),"function"==typeof window?.ClickTaleIsPlayback&&window?.ClickTaleIsPlayback()&&("object"==typeof window?.ClickTaleContext||"function"==typeof window?.ClickTaleContext?.getRecordingContextAsync)&&window?.ClickTaleContext?.getRecordingContextAsync("1.1",t=>{if(typeof t?.Qf?.convert_e<"u"){let[e,i]=t.Qf.convert_e.split("_");return void this.Of.Pe({experienceId:e,qe:i})}})})()}},De=class extends Se{constructor({config:t,data:e,Er:i,state:s,remote:r,visitor:n,ae:o,h:h}){if(super({config:t,data:e,Er:i,state:s,remote:r,visitor:n,ae:o,h:h}),this.transactions={},this.customEvents={},this.Jf={},this.Kf={},this.Zf=[],this.configure(),this.Yf(),!(typeof performance>"u"))try{this.ju=new PerformanceObserver(t=>{for(let e of t.getEntries())e.name.includes("/collect")&&this.Xf({request:e.name})}),this.ju.observe({type:"resource",buffered:!0})}catch{}}configure(){this.tp=this.Rf({Lf:"google_analytics",Nf:!0})||"dataLayer",window[this.tp]=window[this.tp]||[],this.gtag=function(){window[this.tp].push(arguments)}}intercept({enable:t}){if(!(typeof Proxy>"u"&&typeof Reflect>"u")){if(this.ep=t,this.configure(),window[this.tp]){for(let t of window[this.tp])this.ip(t,"GA");window[this.tp].push=new Proxy(window[this.tp].push,{apply:(t,e,i)=>{try{let t=i?.[0];t&&this.ip(t,"GA")}catch({}){}return Reflect.apply(t,e,i)}}),_t("google_tag_manager").then(t=>{t&&_t(()=>{return t=window.google_tag_manager,new Promise(e=>{let i=0,s=[{sp:t,path:[]}],r=()=>{let t=0;for(;s.length>0&&t<100;){let{sp:r,path:n}=s.shift();if(t++,i++,i>=1e3)return void e("");if(r&&("object"==typeof r||Array.isArray(r))){if(r.messageContext)return void e(n.join("."));if(Array.isArray(r)){let t=n.length>0?n[n.length-1]:"";for(let e=0;e<r.length;e++){let i=[...n];i.length>0?i[i.length-1]=`${t}[${e}]`:i.push(`[${e}]`),s.push({sp:r[e],path:i})}}else for(let t in r){let e=[...n,t];s.push({sp:r[t],path:e})}}}s.length>0?setTimeout(r,0):e("")};r()});var t},{Xt:35}).then(t=>{if(t){let[e,i]=t.replace(/\[\d+\]/g,"").split(".");e&&i&&_t(e,{scope:window.google_tag_manager}).then(()=>{_t(i,{scope:window.google_tag_manager[e]}).then(()=>{for(let{message:t}of window.google_tag_manager[e][i])"object"==typeof t&&"event"===t[0]&&this.ip(t,"GTM");window.google_tag_manager[e][i].push=new Proxy(window.google_tag_manager[e][i].push,{apply:(t,e,i)=>{try{let{message:t}=i[0];"object"==typeof t&&"event"===t[0]&&this.ip(t,"GTM")}catch({}){}return Reflect.apply(t,e,i)}})})})}})})}this.pe.rp=!0}}ip(t,e){if(this.ep)try{let e,s=t=>!t||Object.values(Nt).includes(t)||Object.values(Tt).includes(t)||Object.values(Pt).some(e=>String(t).includes(e)),r=(t,i,s,r,n)=>{(n&&this.np(n)||!n)&&(i&&F(s)&&parseFloat(String(s))>0?this.ge.ji?.Ei?.Sf?.Cf?.op&&(e=t,this.transactions[i]={amount:s,productsCount:r}):"purchase"===t||(this.customEvents[t]=t))},n=(t=[])=>t.reduce((t,e)=>t+("hp"in e?Number(e.hp):1),0);if(vt(i=t)&&"[object Arguments]"===Object.prototype.toString.call(i)){let[e,i,o]=t;if("consent"===e&&"update"===i)tt(o);else if("event"===e){let{transaction_id:t,value:e,items:h=[],send_to:a=""}=tt(o)||{},c=z(e);if(s(i))return;r(i,t,c,n(h),a)}}else if(P(t)){let{event:e=null,ecommerce:i=null,ap:o}=tt(t)||{},{transaction_id:h,value:a,items:c=[],send_to:l=""}=i||{},d=z(a||o);if(s(e))return;r(e,h,d,n(c),l)}P(this.transactions)&&e&&this.ye.S("goal.revenue_intercepted",{transactions:it(this.transactions),event:e}),P(this.customEvents)&&this.ye.S("goal.custom_event_intercepted",{customEvents:it(this.customEvents)})}catch({}){}var i}Yf(){this.cp=[];for(let t in this.ge.ni){let e=this.Ef({experienceId:t});e&&(this.cp.includes(e)||this.cp.push(e))}}np(t=""){let[e=""]=String(t).toUpperCase().match(/G-/)||[];return Array.isArray(t)?!!e&&t.some(t=>this.cp.includes(t)):!!e&&this.cp.includes(String(t))}Xf({request:t}){if(!t||this.ge.ji.Ei.Sf.Cf?.lp||this.dp)return;let e=new xt(t).query,i=String(e[X("tid")]).toUpperCase(),s=String(e[X("en")]).toLowerCase();this.np(i)&&!this.Kf[i]&&"page_view"===s&&(this.dp=!0,this.Kf[i]=!0,this.ep&&this.up(i))}up(t){if(!this.Zf.length)return;let e=nt(this.Zf).filter(({gp:t})=>!t);if(e.length)for(let{experienceId:i,qe:s,fp:r}of e)(r===t||!t)&&this.pp({experienceId:i,qe:s,fp:r})}pp({experienceId:t,qe:e,fp:i}){let s=this.Zf.find(s=>s.fp===i&&s.experienceId===t&&s.qe===e);if(s?.gp)return;if(this.vp()&&this.mp(t))return void(s&&(s.gp=!0));if(this.gtag("event","experience_impression",i?{send_to:i,exp_variant_string:`CONV-${t}-${e}`}:{exp_variant_string:`CONV-${t}-${e}`}),s&&(s.gp=!0),this.vp()&&this._p(t),this.fe?.fi?.projectId!==this.ge.ji.id)return;let r=window[this.tp]||[],n=tt(r.find(t=>"config"===t[0]&&t[1]===i)?.[2])?.wp||tt(r.find(t=>"Ip"in tt(t)))?.yp?.wp||tt(r.find(t=>"wp"in tt(t)))?.wp,o=tt(r.find(t=>"config"===t[0]&&t[1]===i)?.[2])?.bp;this.me.log({eData:{k1:"ga",k2:[t],k3:[e],k4:[i],k5:this.$e.cookies.get("_ga"),k6:n,k7:o}},{cookies:this.$e.cookies,request:this.ve,from:"trackIntegration",visitor:this.$e})}vp(){return!!this.ge.ji?.Ei?.Sf?.Cf?.[X("track_first_exposure_only")]}xp(){let t=this.$e?.cookies?.getData("_conv_v","gai");return t?String(t).split(".").filter(Boolean):[]}mp(t){return this.xp().includes(String(t))}_p(t){let e=this.xp();e.includes(String(t))||(e.push(String(t)),this.$e?.cookies?.setData("_conv_v",e.join("."),"gai"),this.$e?.cookies?.save())}Ef({experienceId:t}={}){let e,i,s=t=>{let s=this.ge.ni[t]?.Sf?.[X("google_analytics")];e=s?.enabled,e&&(i=s?.fp)};if(t)s(t);else for(let t in this.ge.ni)if(s(t),i)break;return i?String(i).toUpperCase():null}process(){for(let t in this.ge.ni){if(this.Vf&&t!==this.Vf)continue;let e=this.Ef({experienceId:t});if(!e||!this.au.ni[t])continue;let{N:{id:i}}=this.au.ni[t];try{this.ge.ji.Ei.Sf.Cf?.lp||this.Kf[String(e).toUpperCase()]&&this.ep?(this.up(e),this.pp({experienceId:t,qe:i,fp:e})):this.Zf.some(s=>s.fp===e&&s.experienceId===t&&s.qe===i)||this.Zf.push({fp:e,experienceId:t,qe:i,gp:!1})}catch({}){}}}stop(){this.ju?.disconnect?.()}},Me=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window._kmq=window._kmq||[]}process(){this.Bf({Lf:"kissmetrics",zf:({experienceId:t,Ds:e})=>{window._kmq.push(["set",{[`CONVERT-${t}`]:e}])},Gf:!0})}},Ce=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{await _t("mixpanel",{Xt:35}),await _t("track",{Xt:35,scope:window?.mixpanel}),"function"==typeof window?.mixpanel?.track&&this.Bf({Lf:"mixpanel",zf:({Ss:t,Ds:e})=>{try{window.mixpanel.track("View_Convert_Experience",{[`CONVERT - ${t}`]:e})}catch({}){}}})})()}},Ee=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){this.Bf({Lf:"crazyegg",zf:({Hf:t})=>{window.CE_SNAPSHOT_NAME=t},Gf:!0})}},Oe=class extends Se{constructor({config:t,Er:e,request:i,visitor:s,h:r}){super({config:t,Er:e,request:i,visitor:s,h:r})}process(){this.Bf({Lf:"luckyorange",zf:({experienceId:t})=>{try{let e=`${this.ve.url.ie()}${J({...this.ve.url.query,convert_action:"convert_vpreview",convert_e:t,convert_v:this.au.ni[t].N.id},"get",{runtime:"browser"})}`;window.__wtw_lucky_override_save_url=e}catch({}){}},Gf:!0})}},je=class extends Se{constructor({config:t,Er:e,state:i,visitor:s,h:r}){super({config:t,Er:e,state:i,visitor:s,h:r})}process(){let t=this.Rf({Lf:"googletagmanager"}),e=window;!t&&!e.dataLayer&&(e.dataLayer=[]);let i=t||e.dataLayer;this.Bf({force:!0,Lf:"googletagmanager",zf:({experienceId:t,Ds:e})=>{i.push({event:`convert-trigger-experience-${t}`,experienceId:t,experiment_id:t,Ds:e,variation_name:e})}})}},Ae=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window.hj=window.hj||function(){(window.hj.q=window.hj.q||[]).push(arguments)}}process(){(async()=>{if(await _t("hj",{Xt:35}),await _t("eventStream",{Xt:35,scope:window?.hj}),window?.hj?.eventStream){let t=[];this.Bf({Lf:"hotjar",zf:({experienceId:e,qe:i,Hf:s})=>{let r=s.replace(e,`****${e.slice(4)}`).replace(i,`****${i.slice(4)}`);t.push(r)}});try{for(let e of t)window.hj("event",e)}catch({}){}}})()}},Re=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{await _t("clarity",{Xt:35}),"function"==typeof window?.clarity&&this.Bf({Lf:"microsoft_clarity",zf:({experienceId:t,Ss:e,qe:i,Ds:s})=>{let r=`Convert ${t} ${e}`.slice(0,255),n=`${i} ${s}`.slice(0,255);try{window.clarity("set",r,n)}catch({}){}}})})()}},Le=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window._hmt=window._hmt||[]}process(){let t=!1;this.Bf({Lf:"baidu",zf:({experienceId:e,Ss:i,Ds:s})=>{let r=this.ge.ni[e].Sf[X("baidu")]?.kp;window._hmt.push(["_setCustomVar",r,i,s,1]),t=!0}})}},Ne=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window?.clicky_custom&&(window.clicky_custom.visitor={},window.clicky_custom.visitor_keys_cookie=[])}process(){this.Bf({Lf:"clicky",zf:({Ss:t,Ds:e})=>{window?.clicky_custom&&(window.clicky_custom.visitor[`test${t}`]=t,window.clicky_custom.visitor[`variation${e}`]=e,window.clicky_custom.visitor_keys_cookie.push(`test${t}`),window.clicky_custom.visitor_keys_cookie.push(`variation${e}`))}})}},Te=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window._czc=window._czc||[]}process(){let t=!1;this.Bf({Lf:"cnzz",zf:({experienceId:e,Ss:i,Ds:s})=>{let r=this.ge.ni[e].Sf[X("cnzz")]?.kp;window._czc.push(["_setCustomVar",r,i,s,1]),t=!0}})}},Pe=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window?.emosGlobalProperties||(window.emosGlobalProperties={}),window?.emosGlobalProperties?.abtest||(window.emosGlobalProperties.abtest=[])}process(){this.Bf({Lf:"econda",zf:({Ss:t,Ds:e})=>{window.emosGlobalProperties.abtest.push([t,e,1])}}),window.emosGlobalProperties.abtest.length&&"function"==typeof window?.emosPropertiesEvent&&window.emosPropertiesEvent({})}},qe=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{await _t("_oEa"),"function"==typeof window?._oEa?.uparam&&this.Bf({Lf:"eulerian",zf:({experienceId:t,Ds:e})=>{window._oEa.uparam({[t]:e})}})})()}},Ve=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{if(await _t("_gs"),"function"==typeof window?._gs){let t={};this.Bf({Lf:"gosquared",zf:({experienceId:e,Ds:i})=>{t[`Test${e}`]=i}}),P(t)&&window._gs("set","visitor",t)}})()}},Ue=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{if(await _t("heap"),"function"==typeof window?.heap?.track){let t={};this.Bf({Lf:"heapanalytics",zf:({experienceId:e,Ds:i})=>{t[`Test${e}`]=i}}),P(t)&&window.heap.track("Convert Event",t)}})()}},Be=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{await _t("_mfq"),"function"==typeof window?._mfq?.push&&this.Bf({Lf:"mouseflow",zf:({experienceId:t,Ds:e})=>{window._mfq.push(["setVariable",`Test${t}`,e])}})})()}},Fe=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window._paq=window._paq||[]}process(){let t=!1;this.Bf({Lf:"piwik",zf:({experienceId:e,Ss:i,Ds:s})=>{let r=this.ge.ni[e].Sf[X("piwik")]?.kp;window._paq.push(["setCustomVariable",r,i,s,"visit"]),t=!0}}),t&&window._paq.push(["trackPageView"])}},ze=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{if(await _t("analytics"),"function"==typeof window?.analytics?.track){let t={};this.Bf({Lf:"segmentio",zf:({experienceId:e,Ds:i})=>{t[`Test${e}`]=i}}),P(t)&&window.analytics.track("Convert Event",t)}})()}},Ge=class extends Se{constructor({config:t,Er:e,state:i,visitor:s,h:r}){super({config:t,Er:e,state:i,visitor:s,h:r})}process(){(async()=>{let t=this.Rf({Lf:"sitecatalyst"})||await _t("s",{Xt:35});if("function"==typeof t?.tl){let e=!1;this.Bf({Lf:"sitecatalyst",zf:({experienceId:i,Ss:s,Ds:r})=>{let n=this.ge.ni[i].Sf[X("sitecatalyst")]?.Sp;t[`eVar${n}`]=`Convert - ${s} - ${r}`,e=!0}}),e&&t?.tl()}})()}},He=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s})}process(){(async()=>{if(await _t("woopra"),"function"==typeof window?.woopra?.track){let t={};this.Bf({Lf:"woopra",zf:({experienceId:e,Ds:i})=>{t[`Test${e}`]=i}}),P(t)&&window.woopra.track("Convert Event",t)}})()}},We=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window._wt1Q=window._wt1Q||[]}process(){this.Bf({Lf:"ysance",zf:({experienceId:t,Ss:e,Ds:i})=>{let s=this.ge.ni[t].Sf[X("ysance")]?.kp;window._wt1Q.push(["setCustomData",s,`${e}-${i}`])}})}},Qe=class extends Se{constructor({config:t,Er:e,visitor:i,h:s}){super({config:t,Er:e,visitor:i,h:s}),window.yaParams=window.yaParams||{},window.ym=window.ym||function(){(window.ym.a=window.ym.a||[]).push(arguments)}}process(){let t="",e=[];this.Bf({Lf:"yandex",zf:({experienceId:i,Ss:s,qe:r,Ds:n})=>{t+=`${t?", ":""}[${i}] ${s} - [${r}] ${n}`,e.push(`CONV-${i}-${r}`)}}),window.yaParams.convert_experiences=t,(async()=>{if(await _t("Ya",{Xt:35}),window?.Ya){let t=this.$p();if(t)for(let i of e)window.ym(t,"params",{exp_variant_string:i})}})()}$p(){for(let t in window)if(t.startsWith("yaCounter"))return t.replace("yaCounter","")}},Je=class{constructor(t,{le:e,sl:i,h:s}){this.be=e,this.rl=i,this._=s,this.fe=N(t,"data")}Dp(t){let e=this.be.getData(t)||{},{segments:i}=this.be.Ld(e?.segments);return i}da(t,e,i=!0){let{segments:s}=this.be.Ld(e);s&&i&&this.be.Pi(t,{segments:s})}Mp(t,e,i,s=!0){let r,n=this.be.getData(t)||{},{segments:{customSegments:o=[]}={}}=n,h=[],a=!1;for(let t of e){if(i&&!a&&(a=this.rl.La(i,t?.rules,`ConfigSegment #${t?.id}`),Object.values(k).includes(a)))return a;if(!i||a){let e=t?.id?.toString();o.includes(e)||h.push(e)}}return h.length&&(r={...n.segments||{},customSegments:[...o,...h]},this.da(t,r,s)),r}Cp(t,e,i,s=!0){let r=this.be.Gd(e,"segments");return this.Mp(t,r,i,s)}Tn(t,e,i){let s=this.be.Wd(e,"segments");return this.Mp(t,s,i)}},Ke={level:2,Ep:C,Op(t){if(Object.values(b).includes(t))this.level=t;else switch(t){case"debug":this.level=1;break;case"info":this.level=2;break;case"warn":this.level=3;break;case"error":this.level=4;break;default:this.level=0}switch(this.level){case 1:this.Ep=["debug","info","warn","error","log"];break;case 2:this.Ep=["info","warn","error","log"];break;case 3:this.Ep=["warn","error"];break;case 4:this.Ep=["error"];break;default:this.Ep=["trace","debug","info","warn","error","log"]}},label:"Convert",jp(t){t&&(this.label=t)},Ap:{Rp:{Lp:"#da275a",background:"rgba(218,39,90,0.2)"},Np:{Lp:"#788797"}},Tp({Lp:t,background:e}={}){t&&(this.Ap.Rp.Lp=t),e&&(this.Ap.Rp.background=e)},Pp(){return[`color: ${this.Ap.Rp.Lp}`,`background: ${this.Ap.Rp.background}`,`border: 1px solid ${this.Ap.Rp.Lp}`,"border-radius: 4px","padding: 2px 4px","margin-right: 4px"].join(";")},qp(){return[`color: ${this.Ap.Np.Lp}`,`border: 1px solid ${this.Ap.Np.Lp}`,"border-radius: 4px","padding: 2px 4px","margin-right: 4px"].join(";")},Vp(){return[`color: ${this.Ap.Np.Lp}`].join(";")}},Ze=performance.now();typeof window<"u"&&!window.convert?.console&&(()=>{if(typeof window>"u")return;let t=[],e=!0;window.convert.console={};for(let i of C)String(console[i])===`function ${i}() { [native code] }`?window.convert.console[i]=console[i]:(e=!1,window.convert.console[i]=(...e)=>t.push({method:i,D:e}));e||mt(()=>{let e=document.createElement("iframe");if(e.setAttribute($,""),e.style.display="none",document.body.appendChild(e),window.convert.console=e.contentWindow.console,t.length)for(let{method:e,D:i}of t)window.convert.console[e](...i);t=null})})();for(let t of Object.getOwnPropertyNames(typeof window<"u"?window.convert.console:console))Ke[t]=(e,...i)=>{if(Ke.Ep.includes(t)){let s=e?.toString?.()||"",r=s.endsWith("()"),n=Number((performance.now()-Ze)/1e3).toFixed(3).toString().padStart(2,"0"),o=[];for(let t of[...i])o.push("object"==typeof t?Y(t):t);typeof window<"u"&&window?.isEmulator?(typeof window<"u"?window.convert.console:console)[t](`${Ke.label} [${n} sec]`,`${s}${P(o)?":":""}`,...o):Ke.level<=1?(typeof window<"u"?window.convert.console:console)[t](`%c${Ke.label}%c[${n} sec] ${r?`%c${s}`:s}`,Ke.Pp(),Ke.Vp(),...r?[Ke.qp()]:[],...o):(typeof window<"u"?window.convert.console:console)[t](`%c${Ke.label}%c[${n} sec]${r||!s?"":` ${s}`}`,Ke.Pp(),Ke.Vp(),...o)}};var Ye=class t{constructor({config:e,data:i}){if(this.Up="1.7.0",this.Bp=null,this.Fp=!0,this.zp=!0,!e)return void console.error("Missing Convert Configuration!");if(!i)return void console.error("Missing Convert Data!");this.we=new Bt,this.ve=new Kt,this.ve.process(),this.fe=i?tt(it(i)):{},this.fe?.logLevel&&Ke.Op(this.fe.logLevel);let{convert_log_level:s}=this.ve.url.query;s&&Ke.Op(s),this.Gp=Ke.level,this._=new zt(Ke,this.Gp),this.co=new Vt,this._e={},this.Sl=this.fe?.Is,this.Hp=!this.fe?.Hr,this.ge={},this.Wp={};let r=this.Qp(e);if(this.Jp(r),this.au=Lt.kn(),this.Kp=Lt.kn(),this.Zp={},this.Yp=new AbortController,this.Xp=new AbortController,!this.initialize())return;this.pe.isDisabled||this.ke.Zu(),this.fe?.og||this.fe?.Eu?this.ke.start():this.ke.Ru(),document.addEventListener("visibilitychange",()=>{"hidden"===document.visibilityState&&!this.pe?.ui&&!this.pe?.$g&&!this.pe?.ai&&this.ge.ql.Pl&&this.Ah.zh("beforeunload")}),this.tv("activeLocations",new Promise(t=>this.ev=t)),this.tv("historicalData",this.iv.bind(this)),this.tv("data",this.ge?.data),this.tv("currentData",()=>this.au),this.tv("isRedirect",()=>this.pe.$g),this.tv("version",()=>this.Up),this._e.sv=({ze:t})=>this.sv({ze:t}),this._e.rv=()=>{this.pe.isDisabled||this.ke&&(this.ke.lu=!1)},this._e.run=ht(({config:t,nv:e}={})=>this.run({config:t,nv:e,ov:!0}),500),this._e.Vs=this.Vs.bind(this),this._e.hv=this.hv.bind(this),this._e.setParameters=this.setParameters.bind(this),this._e.av=this.av.bind(this),this._e.cv=(t={})=>this.cv({...t,ei:!0}),this._e.lv=this.lv.bind(this),this._e.dv=this.dv.bind(this),this._e.destroy=this.destroy.bind(this),this._e.disable=this.disable.bind(this),window.convert[X("runPreview",!0)]=()=>{},window.convert[X("ready",!0)]=this.ready.bind(this),window.convert[X("onAditionalDataReturn",!0)]=window.convert[X("onAdditionalData",!0)]=this.uv.bind(this),window.convert[X("getCspNonce",!0)]=()=>this.gv(),window.convert[X("getAllVisitorData",!0)]=()=>Y(this.fv()),window.convert[X("getCurrentVisitorData",!0)]=()=>Y(this.vv()),window.convert[X("getUserData",!0)]=()=>Y(this.mv()),window.convert[X("getUrlParameter",!0)]=t=>this._v(t);let{"convert-token":n,"multi-domain":o}=this.ve.url.query;if(n)throw"true"===o&&(this.$e.cookies.setData("_conv_t",n),this.$e.cookies.save()),this.wv(),A;if(!t.yv()){let t=this.$e.cookies.getData("_conv_t");if(t){let e=new URL(location.href);throw e.searchParams.set("convert-token",t),e.searchParams.set("navigation","crossdomain"),location.replace(e.toString()),A}}if(window._conv_q&&Array.isArray(window._conv_q)){let t=["sendRevenue","pushRevenue","triggerConversion","recheckGoals","consentGiven","recheck_goals"];for(let e of window._conv_q)this.Iv(e,{bv:t})}window[X("_conv_q",!0)]={push:(...t)=>{if(vt(t))for(let e of t)this.Iv(e)}}}initialize(){let{_conv_disable_signals:t}=this.ve.url.query;this.fe.bc=!(ot(t)||!1===this.fe?.bc||window.self!==window.top),this.zp=this.fe.bc;let{convert_render:e}=this.ve.url.query;e&&(this.fe.og=!0,this.fe.Eu=!1),this.fe?.og&&!this.fe?.Eu&&(this.fe.og=!(!this.fe?.og&&"IE"===this.ve.zr.browser&&!window?._conv_notag),this.fe.og||(this.fe.Eu=!0)),this.xv(),this.kv=new Promise(t=>this.pe.eg=t),this.ye=new m(this.ge,{h:this._}),this.rl=new Yt(this.ge,{h:this._}),this.Ie=new ne({config:this.Wp,data:this.fe,request:this.ve,sl:this.rl,ae:this.ye,h:this._}),this.nd=new he(this.ge,{h:this._}),this.Ah=new ue(this.ge,{ae:this.ye,h:this._}),this.be=new fe(this.ge,{Yl:this.nd,sl:this.rl,ae:this.ye,jh:this.Ah,h:this._},{Xl:!1}),this.xe=new pe(this.ge,{le:this.be,h:this._}),this.Br=new Je(this.ge,{le:this.be,sl:this.rl,h:this._}),this.Sv=new Ft({config:this.Wp,data:this.fe,state:this.pe,h:this._}),this.me=new Gt({config:this.Wp,state:this.pe,jh:this.Ah,h:this._}),this.$e=new Lt({config:this.Wp,data:this.fe,state:this.pe,oe:this.we,Or:this.Kp,Er:this.au,request:this.ve,jr:this.ge.ql.Pl||this.pe?.ui,ae:this.ye,Ar:this.Br,le:this.be,h:this._,remote:this.me,he:this._e}),this.$e.process(),this.$v||(this.$v=this.$e.cookies.getData("_conv_prevent_tracking"),this.$v&&(this.ge.ql.Pl=!1)),this.Dv=new At({cookies:this.$e.cookies}),this.be.dd(this.Dv);let i={config:this.Wp,state:this.pe,uf:this.ge.ql.Pl,cookies:this.$e.cookies,request:this.ve,ae:this.ye,h:this._,remote:this.me,he:this._e};if(this.cu?this.cu.df(i):this.cu=new xe(i),this.ke||(this.ke=new be({config:this.Wp,data:this.fe,state:this.pe,oe:this.we,request:this.ve,visitor:this.$e,Er:this.au,ru:this.cu,remote:this.me,he:this._e,ae:this.ye,h:this._})),this.check({Mv:!1}))return this.ye.on("get_additional_data",this.Cv.bind(this)),this.ye.on("save_referrer",this.Ev.bind(this)),this.ye.on("process_locations",this.Ov.bind(this)),this.ye.on("process_experiences_complete",this.jv.bind(this)),this.ye.on("enable_preview_mode",this.lv.bind(this)),this.ye.on("process_experience_disabled",this.Av.bind(this)),this.ye.on("process_experience_enabled",this.Rv.bind(this)),this.ye.on("process_variation_disabled",this.Lv.bind(this)),this.ye.on("process_variation_enabled",this.Nv.bind(this)),this.ye.on("process_goals_complete",this.Tv.bind(this)),this.ye.on("goal.revenue_intercepted",this.Pv.bind(this)),this.ye.on("goal.custom_event_intercepted",this.qv.bind(this)),this.ye.on("url.changed",this.Vv.bind(this)),this.ye.on("api.queue.released",this.Uv.bind(this)),this.Se=new Ht({config:this.Wp,data:this.fe,state:this.pe,request:this.ve,remote:this.me,he:this._e,ae:this.ye,Ar:this.Br,h:this._,ce:this.Ie,visitor:this.$e}),this.me.Ph(this.Se),this.Of=new kt({config:this.Wp,data:this.fe,state:this.pe,oe:this.we,request:this.ve,remote:this.me,he:this._e,ae:this.ye,h:this._,ce:this.Ie,le:this.be,de:this.xe,ue:this.ke,segments:this.Se,visitor:this.$e}),this.Bv=new Ut({config:this.Wp,data:this.fe,state:this.pe,request:this.ve,remote:this.me,he:this._e,ae:this.ye,h:this._,ce:this.Ie,ue:this.ke,segments:this.Se,visitor:this.$e}),this.$f={Cf:new De({config:this.Wp,data:this.fe,Er:this.au,state:this.pe,remote:this.me,visitor:this.$e,ae:this.ye,h:this._}),kissmetrics:new Me({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),mixpanel:new Ce({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Fv:new Ee({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),luckyorange:new Oe({config:this.Wp,Er:this.au,request:this.ve,visitor:this.$e,h:this._}),zv:new $e({config:this.Wp,Er:this.au,ni:this.Of,visitor:this.$e,h:this._}),googletagmanager:new je({config:this.Wp,Er:this.au,state:this.pe,visitor:this.$e,h:this._}),Gv:new Ae({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),microsoft_clarity:new Re({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Hv:new Le({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Wv:new Ne({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Qv:new Te({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Jv:new Pe({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Kv:new qe({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Zv:new Ve({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Yv:new Ue({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),Xv:new Be({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),tm:new Fe({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),im:new ze({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),sm:new Ge({config:this.Wp,Er:this.au,state:this.pe,visitor:this.$e,h:this._}),woopra:new He({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),rm:new We({config:this.Wp,Er:this.au,visitor:this.$e,h:this._}),yandex:new Qe({config:this.Wp,Er:this.au,visitor:this.$e,h:this._})},this.nm=new ke({config:this.Wp,state:this.pe,Sf:this.$f,h:this._}),!0}Qp(t){let e=[],i=tt(t);for(let t=0,s=i.ni.length;t<s;t++){let s=i.ni[t];if(s?.Is&&!this.Sl&&delete s.Is,!s.Ki.length&&s?.bd){let r=`site-area-${s.id}`,n={id:r,name:`Site Area ${s.id}`,key:r,Zi:{type:"upon_run"},rules:s?.bd};e.push(n),i.Ki.push(n),i.ni[t].Ki=[r],delete i.ni[t].bd}}return i}Jp(t){let{domain:e,version:i="v0"}=this.om(t)||{},s=e?`https://${e}${"v0"===i?"":"/metrics"}/v1`:"https://[project_id].metrics.convertexperiments.com/v1";et(this.ge,{Is:this.Sl,data:it(t),xl:{endpoint:{track:s}},ql:{Pl:!("Pl"in this.fe)||this.fe.Pl,source:"v1"},events:{$l:this.fe?.Il||1,Dl:this.fe?.bl||1},k:t=>tt(t,!0)}),et(this.Wp,this.hm(this.ge.data))}hm(t){let e=it(t);function i(t){if("split_url"===t.type)return t.Si.find(({$i:t})=>{let{data:e={}}=t.find(({type:t})=>"defaultRedirect"===t)||{};return e.original_pattern===e.variation_pattern})}return t.xd&&(e.xd=rt(t.xd,"id")),t.Ki&&(e.Ki=rt(t.Ki,"id")),t.segments&&(e.segments=rt(t.segments,"id")),t.Mr&&(e.Mr=rt(t.Mr,"id")),t.features&&(e.features=rt(t.features,"id")),t.ni&&(e.ni=rt(t.ni.map(t=>({...t,Ts:i(t),Si:rt(t.Si.map(({$i:t,...e})=>({$i:t.sort((t,e)=>t.id-e.id),...e})),"id"),Sf:rt(t.Sf,"provider"),Bg:t[X("multipage_pages")]?rt(t[X("multipage_pages")],"id"):{}})),"id")),e}om(t){let e="string"==typeof t.ji?.am?t.ji?.am:t.ji?.am?.domain,i=t.ji?.am?.version;return{domain:e,version:i}}xv(){let{convert_action:t,reed_action:e}=this.ve.url.query,{convert_disable:i}=this.ve.url.query,{_conv_eignore:s}=this.ve.url.query,{_conv_disable_spa_optimizations:r}=this.ve.url.query;if(!this.$v){let{_conv_prevent_tracking:t}=this.ve.url.query;this.$v=t,this.$v&&(this.ge.ql.Pl=!1)}this.fe.bg=!ot(r)&&this.fe?.bg,this.pe||(this.pe={});let n=this.pe?.jn||"convert_vpreview"===t||"reed_apreview"===e,o=this.pe?.ui||this.fe?.lm||n;o&&(this.ge.ql.Pl=!1),et(this.pe,{Sg:this.ve.url.href,eg:this.pe?.eg,isDisabled:this.fe?.disabled||!!i,ui:o,jn:n,Xi:this.pe?.Xi,dm:n||this.pe?.dm,es:n||this.pe?.es,$g:!1,Dg:this.fe?.um||!!s,qh:this.ge.ql.Pl,runHash:Math.random(),kh:this.gv(),ai:!1,jo:{},ts:this.pe?.ts||this.gm()||{},rs:this.pe?.rs||this.fm(),ss:this.pe?.ss||{},rp:this.pe?.rp,pm:this.pe?.pm,Bh:this.pe?.Bh||this.vm(),Ae:this.pe?.Ae||{},Tf:this.pe?.Tf||{},Wu:{},xi:{},bs:this.pe?.bs||{},Nh:this.pe?.Nh||this.om(this.ge.data)})}static yv(){try{return JSON.parse(sessionStorage.getItem("convert_config")||"false")}catch{return}}wv(){try{let t=document.createElement("script");t.id="convert-ts-qa-overlay-loader",t.setAttribute("tokens",JSON.stringify([Number(this.Wp.ji.id)])),t.src="https://app.convert.com/static/_editor_frame_files/qaOverlayLoader.bundle.js",document.head.append(t)}catch({message:t,stack:e}){console.trace("Convert:",e||t)}}gv(){if(!this.pe.isDisabled)try{let t=document.querySelector("[nonce]");if(t)return t.nonce||t.getAttribute("nonce")}catch({}){}}gm(){let{convert_v:t,reed_a:e,convert_e:i}=this.ve.url.query,{convert_v:s,reed_a:r,convert_e:n}=this.ve.url.hash,o=i||n,h=t||e||s||r;if(o&&h)return{[String(o)]:String(h)}}fm(){let t=(this.ve.url.query?._conv_eforce||this.ve.url.query?.conveforce)?.split?.(",")||[],e={};for(let i of t){let[t,s]=i?.split?.(".")||[];t&&s&&(e[t]=s)}return e}vm(){return window._conv_plugin_id||window.REED_plugin_id}Cv(t){let{ze:e,Ge:i=!0}=tt(t);if(this._m&&this.uv({...this._m,ze:e,Ge:i}),!this.wm){this.wm=!0;try{let{domain:t,version:e="v0"}=this.pe?.Nh||{};pt({url:`${t&&"v0"!==e?`https://${t}`:"https://cdn-3.convertexperiments.com"}/getjs/extra/data.js?vid=${this.$e.id}${this.Hp?"&iw=1":""}`,attributes:{nonce:this.pe?.kh}})}catch({}){}}}uv(t){if(this.pe.isDisabled)return;let e=tt(t),i=e?.ze,s=!1!==e?.Ge;this._m={Gr:tt(e?.Gr||{},!0),Hr:tt(e?.Hr||{},!0)},this.Hp&&(this.Hp=!e?.Hr),this.wm=!1;for(let t in this._m.Gr)this.$e.Gr[t]=this._m.Gr[t];for(let t in this._m.Hr)this.$e.Hr[t]=this._m.Hr[t];this.Se.la({ze:i}),this.Of.Li({ze:i,Ge:s}),this.Bv.Li({ze:i,Ge:s}),this.$e.cookies.save()}Ev(){try{this.we.set("conv_split_referrer",{timestamp:Date.now()+1e4,data:document.referrer})}catch({}){}}Im({bm:t,locationId:e,experienceId:i,Ge:s=!0,ei:r}){if(t?.Zi?.js){let n={locationId:e,isActive:!!this.Zp[e]};this.ke.Ms({code:t.Zi.js,qo:()=>{this.xm({bm:t,locationId:e,experienceId:i,Jg:n,Ge:s,ei:r}),this.Bv.process({Ge:s})},Jg:n})}else this.xm({bm:t,locationId:e,experienceId:i,Ge:s,ei:r})}Ov(t={}){let{locationId:e,experienceId:i,Ge:s=!0,Us:r=!1}=tt(t),n=[];if(e)n=[this.Wp.Ki[e]];else if(i)n=this.ge.data.Ki.filter(t=>this.Wp.ni[i]?.Ki?.includes?.(t.id)).filter(t=>!t?.Zi||"callback"===t?.Zi?.type||"upon_run"===t?.Zi?.type);else{let t=this.ge.data.Ki.filter(t=>"dom_element"===t?.Zi?.type);for(let{id:e,Zi:i}of t){let t=i?.events||[];for(let s of t)this.ke.Yg({locationId:e,selector:i.selector,event:s,qo:()=>this.cv({locationId:e,ei:!0})})}n=this.ge.data.Ki.filter(t=>!t?.Zi||"callback"===t?.Zi?.type||"upon_run"===t?.Zi?.type)}if(n.length){for(let t=0,e=n.length;t<e;t++){let e=n[t].id,s=this.Wp.Ki[e];!s&&!this.pe?.ui||(this.pe?.jn?(Object.keys(this.pe.ts).some(t=>this.Wp.ni[t]?.Ki?.includes?.(e))||r)&&this.Im({bm:s,locationId:e,experienceId:i}):this.Im({bm:s,locationId:e,experienceId:i}))}i?r?this.Bv.process({Ge:s}):this.$e.cookies.enabled&&s&&this.nm.Zi({experienceId:i}):e&&!this.Zp[e]||(this.km(),this.ye.S("process_experiences_complete",{ze:this.$e.id,Ge:s}))}else!i&&!e&&(this.km(),this.ye.S("process_experiences_complete",{ze:this.$e.id,Ge:s}))}km(){this.ev(Object.values(this.Zp).map(t=>({id:t?.id,name:t?.name})))}jv(t={}){let{oi:e,Ge:i=!0}=tt(t);e||this.ye.S("snippet.experiences_evaluated",{ze:this.$e.id}),this.$e.cookies.save(),this.pe?.jo||(this.pe.jo={}),this.pe.jo.ni=!0,this.Bv.process({Ge:i})}Av(t){let{ni:e,vn:i=!0}=tt(t);for(let t of e){let e=this.ge.data.ni.find(({id:e})=>String(e)===String(t));if(e)for(let{id:i}of e.Si)this.Lv({experienceId:t,qe:i,vn:!1})}i&&(this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize())}Rv(t){let{ni:e,vn:i=!0}=tt(t);for(let t of e){let e=this.ge.data.ni.find(({id:e})=>String(e)===String(t));if(e)for(let{id:i}of e.Si)this.Nv({experienceId:t,qe:i,vn:!1})}i&&(this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize())}Lv(t){let{experienceId:e,qe:i,vn:s=!0}=tt(t);if(!this.Wp.ni[e])return;let r=this.ge.data.ni.findIndex(({id:t})=>String(t)===String(e));if(-1===r)return;this.pe?.ts?.[e]===i&&delete this.pe.ts[e];let n=this.ge.data.ni[r].Si.findIndex(({id:t})=>String(t)===String(i));-1!==n&&(this.ge.data.ni[r].Si[n].status="stopped",s&&(this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize()))}Nv(t){let{experienceId:e,qe:i,vn:s=!0}=tt(t);if(!this.Wp.ni[e])return;let r=this.ge.data.ni.findIndex(({id:t})=>String(t)===String(e));if(-1===r)return;this.Of.Ue({experienceId:e,qe:i});let n=this.ge.data.ni[r].Si.findIndex(({id:t})=>String(t)===String(i));-1!==n&&(this.ge.data.ni[r].Si[n].status="running",s&&(this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize()))}Tv(t={}){let{oi:e,Ge:i=!0}=tt(t);e||this.ye.S("snippet.goals_evaluated",{ze:this.$e.id}),this.Bv.eh(),this.Xu(),this.$e.cookies.enabled&&i&&this.nm.Zi(),this.intercept({enable:this.$e.cookies.enabled&&i})}Pv(t){let{transactions:e,event:i}=tt(t);if(!this.pe.isDisabled&&P(e)){let t=[],s=this.Bv.Bo(i);s&&t.push(s);let r=this.Bv.Fo("ga");for(let e of r)t.includes(e)||t.push(e);if(t.length)for(let i in e){let{amount:s,productsCount:r,version:n}=e[i];Array.isArray(this.$f.Cf.transactions[i].Mr)||(this.$f.Cf.transactions[i].Mr=[]);for(let e of t)this.$f.Cf.transactions[i].Mr.includes(String(e))||this.Bv.xo({Vn:e,transactionId:i,amount:s,productsCount:r,ko:`ga_v${n}`})&&this.$f.Cf.transactions[i].Mr.push(String(e))}}}qv(t){let{customEvents:e}=tt(t);if(!this.pe.isDisabled)for(let t in e)this.Bv.Go(t)&&delete this.$f.Cf.customEvents[t]}Sm(){let t={};for(let e in this.au.ni){let i=this.Wp.ni[e]?.Ki||[];i.length&&i.every(t=>{let e=this.Wp.Ki[t]?.Zi?.type;return"callback"===e||"dom_element"===e})&&(t[e]=!0)}return t}Vv(t){let{to:e}=tt(t);this.pe.Sg=e,this.pe.isDisabled||(this.$m=!1,this.run())}Uv(t,e){e&&this.ye.S("tracking.blocked",{reason:"network_error",details:e?.message||"Unknown network error"})}Dm({doNotTrack:t,globalPrivacyControl:e}){return t&&1===Number(navigator?.doNotTrack)||1===Number(navigator?.msDoNotTrack)||1===Number(window?.doNotTrack)?this.Wp.ji?.Ei?.Mm:e&&navigator?.globalPrivacyControl?this.Wp.ji?.Ei?.Cm:void 0}check({Mv:t}={Mv:!0}){if(this.pe.isDisabled&&t)return;let e=this.Dm({doNotTrack:!0})||this.Dm({globalPrivacyControl:!0});if(e&&("Worldwide"===e||"EEA ONLY"===e&&(O[this.fe?.Gr?.[X("country")]]||j[this.fe?.Gr?.[X("country")]])||"EU ONLY"===e&&O[this.fe?.Gr?.[X("country")]]))return;let{reedge_codecheck:i,reedge_domain_id:s,_conv_codecheck:r,_conv_domain_id:n}=this.ve.url.query;if(i||r)return void(window.parent[`codefound_${s||n}`]=!0);let{convert_canceloptout:o,noconfirm:h}=this.ve.url.query;o&&(this.$e.cookies.delete("convert_optout"),"1"!==String(h)&&t&&alert(`Congratulations, you are not anymore opt-out for any tracking initiated by Convert.com scripts on ${this.ve.url.object.host} domain.`));let{convert_optout:a,noconfirm:c}=this.ve.url.query;if(a)return this.$e.cookies.set("convert_optout",1,15768e4),void("1"!==String(c)&&t&&alert(`You've been opted out for any tracking initiated by Convert.com scripts on ${this.ve.url.object.host} domain.\nIf you want to cancel the opt-out, just clear your browser's cookies or follow the instructions at http://www.convert.com/opt-out`));let l=this.$e.cookies.get("convert_optout");if("1"!==String(l))return!(!this.$e.domain||window.convertcom_insideApp)||void 0;this.$e.cookies.set("convert_optout",1,15768e4)}Em(){this.ev?.([]),this.ke.Ru()}async run({config:t,nv:e,ov:i}={}){if(P(t)){let e=this.Qp(t);if(e?.xh!==this.Wp.xh||e?.ji?.id!==this.Wp.ji.id)return this.pe.isDisabled=!0,this.Em(),void this.me.log({error:{accountId:t?.xh,projectId:t?.ji?.id}},{from:"hijackedConfig"});this.Jp(e),this.tv("data",this.ge.data)}if(!this.check())return this.pe.isDisabled=!0,void this.Em();if(this.fe?.bc&&!this.Fp&&this.Om(),this.ke.reset({Pu:this.Fp}),i&&this.jm)return void(this.jm=!1);if(this.Fp=!1,this.ve.process(),!this.pe?.ui||e){let t=e?{}:this.Sm();et(this.au,Lt.kn()),et(this.Kp,Lt.kn()),this.$e.Vr=t,this.$e.qr={}}if(e?(this.$e.cookies.deleteData("_conv_s"),this.$e.cookies.deleteData("_conv_v"),this.$e.cookies.save(),this.$e.process()):this.$e.process(this.Dv.Sr()),!this.$e?.id)return void this.Em();if(this.xv(),this.pe?.ui&&this.pe?.jn&&!this.Am){let t=this.gm();if(!t)return;{let[[e,i]]=Object.entries(t);if(!F(e)||!F(i))return;if(!this.Wp.ni?.[e]){let{domain:t,version:i="v0"}=this.pe?.Nh||{},s="https://cdn-4.convertexperiments.com/api/v1/config-js";t&&"v0"!==i&&(s=s.replace("cdn-4.convertexperiments.com",t));let r=`${s}/${this.Wp.xh}/${this.Wp.ji.id}?exp=${e}&_conv_low_cache=true`;try{let t=await fetch(r).then(t=>t.text()),i=tt(Function(`${t} return convertConfig;`)()),s=i?.ni?.find(t=>String(t.id)===String(e));if(s){this.ge.data.ni.push(s);for(let t of i?.Ki||[])this.ge.data.Ki.some(e=>String(e.id)===String(t.id))||this.ge.data.Ki.push(t);for(let t of i?.xd||[])this.ge.data.xd.some(e=>String(e.id)===String(t.id))||this.ge.data.xd.push(t);for(let t of i?.Mr||[])this.ge.data.Mr.some(e=>String(e.id)===String(t.id))||this.ge.data.Mr.push(t);this.Jp(this.Qp(this.ge.data))}}catch{}}this.Am=!0}}(this.ke.Ku()||e)&&this.ke.restart(),this.fe?.ze&&(this.$e.id=this.fe.ze,this.$e.Rr=!0,this.$e.Lr=!0);let{_conv_vid:s}=this.ve.url.query;s&&(this.$e.id=s,this.$e.Rr=!0,this.$e.Nr=!0),!this.$e.cookies.test()&&!this.$e.Rr&&(this.ye.S("tracking.blocked",{reason:"cookies_blocked"}),this.Vs({Rm:!1},{Lm:!0})),e||(this.$e.cookies.hr("_conv_v","pv"),this.$e.cookies.hr("_conv_s","pv"),this.$e.gn()),this.Nm(),P(this.fe?.Tm)&&this.Pm(this.fe.Tm),this.Wp.ji.qm&&this.Vm(),this.$e.Cs&&(this.$e.Cs=!1,this.$e.Tr=!0),this.$e.Nr&&this.Um(),this.$e.cookies.save(),this.$e.cookies.verify()||this.$e.cookies.setEnabled(!1),this.setSignals(),this.pe.pm?this.ev?.([]):(this.Se.ta(),this.Br.da(this.$e.id,this.Se.Vh()),this.Se.process(),this.Bm(),this.Zp={},this.Ov(),this.$e.cookies.save(),this.Wp.ji?.Ei?.ff&&this.cu.process(),(()=>{this.Xp.abort(),this.Xp=new AbortController})(),mt(()=>{try{this.$f.zv.Wf()}catch({}){}setTimeout(()=>{let t=this.ge.data.Mr.find(t=>"decrease-bouncerate"===t?.key);t&&this.Bv.Zi({Vn:t.id})},1e4)},this.Xp.signal))}Vm(){this.jm=!0,this.ke.Ms({code:this.Wp.ji.qm})}Fm(){let t=this.Wp.ji.Ei?.Ci||[];return!(this.pe?.Dg||this.fe?.ze||P(this.fe?.Tm)||!t.length)}Nm(){if(!this.Fm())return;let t=this.ge.data.ni.filter(({id:t})=>this.Of.Di({experienceId:t})&&(this.$e.Nr||this.$e.Tr||!this.Of.Ii({experienceId:t}))).map(({id:t})=>t);t.length&&this.Of.Ai(t)}Um(){this.Fm()&&this.zm()}zm(){this.Gm&&this.Gm.abort(),this.Gm=new AbortController;let{domain:t,version:e="v0"}=this.pe?.Nh||{},i="https://cdn-4.convertexperiments.com/api/v1/visitor-data";t&&"v0"!==e&&(i=i.replace("cdn-4.convertexperiments.com",t)),fetch(`${i}/${this.Wp.xh}/${this.Wp.ji.id}/${this.$e.id}`,{signal:this.Gm.signal}).then(t=>t.json()).then((t={})=>this.Pm(t)).catch(({})=>{})}Pm(t){this.$e.bi=P(t?.data||{});let e={...t?.default||{},...t?.data||{}};et(convertPlaceholders,e);let i=Object.entries(e).map(([t,e])=>({key:t,value:String(e)}));if(!i.length)return;this.ke.tf(i),this.Of.Ri();let{Hm:s=[]}=this.Wp.ji.Ei;s.length&&!this.$m&&(this.Vm(),this.$m=!0)}Bm({Wm:t}={}){let e=this.Of.ci();if(P(e)){let i=Object.keys(e).map(t=>this.Wp.ni[t]).filter(t=>!!t);this.Of.process({ni:i}),t||this.Qm()}}Qm(){try{let t=this.we.get("conv_split_referrer");t?.timestamp>Date.now()&&t?.data&&(window?.gtag?window.gtag("set","page_referrer",t.data):this.$f.Cf.gtag("set","page_referrer",t.data))}catch({}){}}lv(t={}){if(this.pe.ui)return;this.pe.ui=!0;let{ws:e,Jm:i,Km:s=!0}=tt(t);if(this.pe.dm=i,this.pe.es=s,this.we.pn(sessionStorage),this.fe.Pl=!!e,this.we.set("conv_qa_setting",{ws:e,Jm:i,Km:s}),s){this.Zm=this.Zm||it(this.ge.data);for(let t of this.ge.data.ni)t.xd=[];this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize()}}dv(){this.pe.ui&&(this.pe.ui=!1,this.pe.dm=this.pe?.jn,this.pe.es=this.pe?.jn,this.we.delete("disabled_experiences"),this.we.delete("enabled_experiences"),this.we.delete("disabled_variations"),this.we.delete("enabled_variations"),this.we.pn(localStorage),this.fe.Pl=!this.$v,this.Zm&&(this.ge.data=it(this.Zm),this.Jp(this.ge.data),this.tv("data",this.ge.data),this.initialize(),this.Zm=null))}Ym(){return parseFloat(String(this.Up||"").split("_")[0].replace("v",""))}iv({Xm:t}={}){let e={ni:{}};for(let t in this.$e.ni){if(yt(this.$e.ni[t].v))continue;let i=String(this.$e.ni[t].v),s=this.Wp.ni[t]?.Si?.[i]?.name;e.ni[t]={variation_name:s,Ds:s,ks:i,qe:i,Mr:this.$e.ni[t].g||{}}}return t?e:Y(e)}Iv(t,{bv:e}={bv:[]}){let i;if(P(t),Array.isArray(t)){let[e,...s]=t;e&&(this.co.enqueue({what:e,params:s}),i=e)}else if(t){let e="what"in t?t.what:null;e&&(this.co.enqueue(t),i=e)}e.includes(i)||this.Xu({bv:e})}Xu({bv:t}={bv:[]}){if(!this.pe?.ai)for(let e of this.co.clone){let{what:i,params:s,logLevel:r=2}=e;try{if(t.includes(String(i)))continue;if(this.co.remove(e),"function"==typeof i)i();else if("string"==typeof i)if("addListener"===i){if(!P(s))continue;let{event:t,handler:e}=s||{};if("string"!=typeof t||"function"!=typeof e)continue;this.ye.on(t,e)}else"function"!=typeof this.t_(i)||(Array.isArray(s)?this.t_(i).apply(this,tt(s)):this.t_(i)(tt(s)))}catch({message:t,stack:e}){if(this.pe?.ai)continue;if(this.fe?.bc){let r={data:{type:0,what:String(i),params:s,stack:e,message:t}};ee(r),this.ye.S("signal.detected",r)}this.me.log({error:{message:t,stack:e,what:String(i),params:s}},{from:"queueError"})}}}tv(t,e){let i=()=>this.Wp?.ji?.Ei?.qf;Object.defineProperty(window.convert,X(t,!0),{get:()=>Y(tt(st("function"==typeof e?e():e,{Jt:i()}),!0)),configurable:!0,enumerable:!0})}t_(t){return this._e[X(t)]}intercept({enable:t}){if(!this.pe?.ui&&this.$f.Cf.Ef())try{this.pe.rp?(this.$f.Cf.ep=t,t&&this.$f.Cf.up()):this.$f.Cf.intercept({enable:t})}catch({}){}}async setSignals(){if(!this.fe?.bc)return;let t="convert-signals";if(!document.getElementById(t))try{let e=(()=>{let t=document.currentScript.src,e=document.createElement("a");return e.href=t,e.host})(),i=((t={})=>{let{query:e={},hash:i={}}=t||{};return!(!e?.visa_h&&!i?.visa_h||!e?.visa_d&&!i?.visa_d)})(this.ve.url),{domain:s,version:r="v0"}=this.pe?.Nh||{},n="https://cdn-4.convertexperiments.com/api/v1/project-optional-settings";s&&"v0"!==r&&(n=n.replace("cdn-4.convertexperiments.com",s));let{e_:{enabled:o,i_:h,s_:a}={}}=await fetch(`${n}/${this.Wp.xh}/${this.Wp.ji.id}`).then(t=>t.json()).then(tt);if(!o)return;if(!(i&&a||this.nd.ul({1:h},this.$e.id)?.qe))return;await this.Om();let c=/^\d+\.\d+\.\d+$/.test(String(this.Up))?`/v-${this.Up}`:"";await pt({url:`//${e}/static/v1${c}/signals.observer.min.js`,attributes:{id:t}})}catch({}){}}async Om(){return this.Bp||(this.Bp=(async()=>{let t=await ie({key:1,store:"config"}),e={sn:this.$e.sn,ze:this.$e.id,accountId:this.Wp.xh,projectId:this.Wp.ji.id,Nh:this.pe.Nh?.domain,r_:this.pe.Nh?.version,n_:this.Wp.ji.Ei.Sf?.e_?.s_,browser:this.ve.zr.browser,Ki:Object.keys(this.Zp),url:this.ve.url.href,o_:(i=this.Wp.ni,Object.keys(i||{}).filter(t=>!(t=>{let e=t?.e_;return!e||"object"!=typeof e||!1!==e.h_})(i[t])))};var i;t?await se({key:1,data:e,store:"config"}):await ee({key:1,data:e,store:"config"}),this.Bp=null})()),this.Bp}Vs(t={},{Lm:e}={}){if(this.pe.isDisabled)return;let i=!("Rm"in t)||"boolean"!=typeof t.Rm||t.Rm;this.pe.pm=!i,this.fe.bc=!(!i||!this.zp),this.ge.ql.Pl=!1,this.pe.qh=!1,this.$e.cookies.setEnabled(!1),this.we.setEnabled(!1),this.Ah.Wl(),this.pe.pm&&this.ke.Ru(),e||this.ye.S("tracking.blocked",{reason:"cookies_consent"})}hv(){if(!this.pe.isDisabled){this.Bm({Wm:!0}),this.ge.ql.Pl=!this.$v,this.pe.qh=!this.$v,this.$e.cookies.setEnabled(!0),this.$e.cookies.save(),this.we.setEnabled(!0),this.we.set(),this.Ah.ws();for(let t of this.me.Lh)this.me.log(t,{cookies:this.$e.cookies,request:this.ve,from:"trackRequest",visitor:this.$e});this.me.Lh=[],this.pe.pm?(this.pe.pm=!1,this.fe.bc=this.zp,this.run()):(this.nm.Zi(),this.intercept({enable:!0}))}}setParameters(t){P(t)&&(et(this.fe,{...this.fe,...t}),"Cu"in t&&(this.ke.Mu=t.Cu),"a_"in t&&(this.ke.kg=t.a_),"c_"in t&&(this.ke.gg=t.c_),"Is"in t&&(this.Sl=this.ge.Is=t.Is),"logLevel"in t&&(Ke.Op(t.logLevel),this.Gp=Ke.level,this._=new zt(Ke,this.Gp)),this.ge.ql.Pl=!("Pl"in this.fe)||this.fe.Pl)}av({Lf:t,l_:e}){this.pe.Tf[X(t)]=X(e)}cv(t){let{locationId:e,Ge:i=!0,ei:s}=tt(t),r=this.ge.data.Ki.find(({id:t})=>String(t)===String(e));r&&this.Im({bm:r,locationId:e,Ge:i,ei:s})}xm({bm:t,locationId:e,experienceId:i,Jg:s,Ge:r=!0,ei:n}){if(!e)return;if(this.Zp[e])P(s)&&(s.isActive=!0);else if(!this.pe?.dm){let[r]=this.be.yd(this.$e.id.toString(),[t],{gd:this.Ie.getData({segments:this.Se,visitor:this.$e,experienceId:i,locationId:e}),Id:"id",Nd:!0});if(!r||Object.values(k).includes(r))return;this.Zp[e]=r,this.fe?.bc&&this.Om(),P(s)&&(s.isActive=!0)}let o=this.d_([this.Wp.Ki[e]]).filter(({id:t})=>String(t)===String(i)||!this.pe.Wu[t]);if(o.length){for(let{id:t}of o)this.pe.Wu[t]=!0,n&&this.$e.cookies.enabled&&r&&this.nm.Zi({experienceId:t});this.Of.process({ni:o,Ge:r})}}d_(t){return this.ge.data.ni.filter(({Ki:i})=>e.call(this,t,i));function e(t,e){let i=new Set(t.map(t=>t.id));for(let t of e)if(i.has(t))return!0;return!1}}isDisabled(){return this.pe.isDisabled}disable(){this.pe.isDisabled=!0,this.destroy()}destroy(){document.querySelector("head .convertcomcss")?.remove(),this.ke?.destroy?.(),this.$f?.Cf?.stop?.(),this.nm?.wh?.(),this.cu?.wh?.(),this.Sv?.wh?.(),this.ye?.C?.("get_additional_data"),this.ye?.C?.("save_referrer"),this.ye?.C?.("process_experiences_complete"),this.ye?.C?.("process_goals_complete"),this.ye?.C?.("convert.com_need_more_data"),this.ye?.C?.("convert.com_no_data_found"),this.ye?.C?.("goal.revenue_intercepted"),this.ye?.C?.("goal.custom_event_intercepted"),this.ye?.C?.("url.changed"),this.ye?.C?.("api.queue.released"),this.kv=null}async ready(){return await this.kv,new Promise(t=>t())}sv({ze:t}){this.pe.isDisabled||t&&(this.$e.Nr||(this.$e.id=t,this.$e.Rr=!0,this.$e.Cs=!0,this.Um(),this.$e.cookies.save()))}mv(){if(!this.pe.isDisabled)return tt({Gr:this.$e.Gr,system:this.ve.zr,u_:{un:this.$e.un}},!0)}g_({experienceId:t}){if(!this.$e.qr[t])return[];let e=[];for(let i in this.$e.qr[t])e.push({Vn:i,f_:this.$e.qr[t][i],timestamp:this.au.Dr[t]?.[i]});return e.sort((t,e)=>t.timestamp-e.timestamp)}fv(){if(this.pe.isDisabled)return;let t=[],e=this.iv({Xm:!0});for(let i in e.ni)t.push({experienceId:i,qe:e.ni[i].qe,Yi:!1,Mr:Object.keys(e.ni[i].Mr).map(t=>({Vn:t,f_:!1}))});let i=this.vv({Xm:!0});return i.qi=T(i.qi,t),tt({qi:t,segments:this.Se.Vh(),ze:this.$e.id},!0)}vv({Xm:t}={}){if(this.pe.isDisabled)return;let e=[];for(let t in this.au.ni)e.push({experienceId:t,qe:this.au.ni[t].N.id,Yi:this.au.ni[t].Yi,Mr:this.g_({experienceId:t})});let i={qi:e,segments:this.Se.Vh(),ze:this.$e.id};return t?i:tt(i,!0)}_v(t){if(!this.pe.isDisabled)return this.ve.url.query[t]}};(async()=>{if(typeof convertError<"u")console.error("Convert Error:",convertError);else try{let t=Ye.yv(),e=t||convertConfig,i=new Ye({config:e,data:convertData});(async()=>{await i.run()})(),t&&i.wv()}catch({message:t,stack:e}){String(t).toLowerCase().includes("aborting execution")?console.warn("Convert:",t):console.error("Convert:",e||t),document.querySelector(`style#${D}`)?.remove?.();try{(new Gt).log({error:{message:t,stack:e}},{from:"generalError"})}catch({message:t,stack:e}){console.trace("Convert:",e||t)}document.querySelector(`style#${D}`)?.remove?.();try{(new Gt).log({error:{message:t,stack:e}},{from:"generalError"})}catch({message:t,stack:e}){console.trace("Convert:",e||t)}}})()})();
})();
