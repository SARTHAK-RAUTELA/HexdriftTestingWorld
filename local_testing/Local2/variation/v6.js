(function() {
  try {
    var debug=0;
    var variation_name="cre-t-38";
    var CART_SELECTOR="#afp-cart-header";
    var GRID_SELECTOR="#gridSubmitAppCart";

    var lastSignature="";
    var updateTimer=null;
    var observer=null;

    function waitForElement(selector,trigger,delayInterval=50,delayTimeout=15000) {
      var elapsed=0;
      var interval=setInterval(function() {
        elapsed+=delayInterval;
        var el=document.querySelector(selector);
        if(el||elapsed>=delayTimeout) {
          clearInterval(interval);
          if(el) trigger(el);
        }
      },delayInterval);
    }

    function live(selector,event,callback) {
      document.addEventListener(event,function(e) {
        var el=e.target&&e.target.closest? e.target.closest(selector):null;
        if(el) callback.call(el,e);
      });
    }

    function escapeHtml(str) {
      var div=document.createElement("div");
      div.textContent=str;
      return div.innerHTML.replace(/"/g,"&quot;");
    }

    function textOf(el) {
      return el? el.textContent.replace(/\s+/g," ").trim():"";
    }

    function money(text) {
      if(!text) return "";
      var num=parseFloat(String(text).replace(/[^0-9.\-]/g,""));
      if(isNaN(num)) return "$"+text;
      var whole=Math.round(num*100)%100===0;
      var out=Math.abs(num).toLocaleString("en-US",{
        minimumFractionDigits: whole? 0:2,
        maximumFractionDigits: whole? 0:2
      });
      return (num<0? "-":"")+"$"+out;
    }

    function readRows() {
      var trs=document.querySelectorAll(GRID_SELECTOR+" tr");
      if(!trs.length) return null;

      var col={item: -1,qty: -1,net: -1};
      for(var i=0;i<trs[0].children.length;i++) {
        var head=textOf(trs[0].children[i]).toLowerCase();
        if(head==="item") col.item=i;
        if(head==="quantity") col.qty=i;
        if(head==="net total") col.net=i;
      }
      if(col.item<0) return null;

      var rows=[];
      for(var n=1;n<trs.length;n++) {
        if(trs[n].querySelector("th")) continue;
        var cells=trs[n].children;
        var remove=trs[n].querySelector("a.iconpro-remove");
        rows.push({
          item: textOf(cells[col.item]),
          qty: col.qty>-1? textOf(cells[col.qty]).replace(/\.0+$/,""):"",
          net: col.net>-1? textOf(cells[col.net]):"",
          removeId: remove? remove.id:""
        });
      }
      return rows;
    }

    function readTotals() {
      var total=textOf(document.querySelector("#inv_nettotal"))||textOf(document.querySelector("#inv_total"));
      var lines=[];
      var names=[["Discount","#inv_discount"],["Tax","#inv_tax"],["Shipping","#inv_shipping"]];
      for(var i=0;i<names.length;i++) {
        var value=textOf(document.querySelector(names[i][1]));
        if(value&&parseFloat(value.replace(/[^0-9.\-]/g,""))) {
          lines.push({label: names[i][0],value: value});
        }
      }
      return {total: total,lines: lines};
    }

    function readDiscountMessage() {
      var parts=[];
      var error=false;

      var siteErrors=document.querySelectorAll("#LabelMessageTop.DataFormLabelErrorMessage, #LabelMessage.DataFormLabelErrorMessage");
      for(var s=0;s<siteErrors.length;s++) {
        var siteError=textOf(siteErrors[s]);
        var isDiscountError=!!siteError&&/discount|coupon|promo|code/i.test(siteError);
        siteErrors[s].classList.toggle("cre-t-38-site-error-hidden",isDiscountError);
        if(isDiscountError) {
          if(parts.indexOf(siteError)===-1) parts.push(siteError);
          error=true;
        }
      }

      var box=document.querySelector("#ExtensionDiscountCodeTextBox");
      var scope=box&&(box.closest(".control-group")||box.parentElement);
      if(scope) {
        var nodes=scope.querySelectorAll('[id*="essage"], [id*="rror"], [id*="Status"], .text-error, .text-success, .alert, [role="alert"]');
        for(var i=0;i<nodes.length;i++) {
          var t=textOf(nodes[i]);
          if(t&&parts.indexOf(t)===-1) parts.push(t);
          if(t&&(/rror/.test(nodes[i].id)||nodes[i].classList.contains("text-error"))) error=true;
        }
      }
      return {text: parts.join(" "),error: error};
    }

    function findOriginalByText(regex) {
      var nodes=document.querySelectorAll("form#eWebForm a, form#eWebForm button, form#eWebForm input[type='submit'], form#eWebForm input[type='button']");
      for(var i=0;i<nodes.length;i++) {
        if(nodes[i].closest(".cre-t-38-cart")) continue;
        var label=(nodes[i].value||"")+" "+textOf(nodes[i])+" "+(nodes[i].getAttribute("title")||"");
        if(regex.test(label)) return nodes[i];
      }
      return null;
    }

    function clickOriginal(el) {
      if(el) el.click();
    }

    var removeIcon='<img src="https://v2.crocdn.com/AFP/test38/delete.svg" alt="" width="14" height="16" aria-hidden="true">';

    function rowHtml(row) {
      var removeBtn="";
      if(row.removeId) {
        removeBtn='<button type="button" class="cre-t-38-remove" data-cre-t-38-remove-id="'+escapeHtml(row.removeId)+'" aria-label="Remove '+escapeHtml(row.item)+'">'+removeIcon+'</button>';
      }
      return `
<tr class="cre-t-38-row">
  <td class="cre-t-38-cell cre-t-38-cell-item">${escapeHtml(row.item)}</td>
  <td class="cre-t-38-cell cre-t-38-cell-qty">${escapeHtml(row.qty)}</td>
  <td class="cre-t-38-cell cre-t-38-cell-amount">${escapeHtml(money(row.net))}</td>
  <td class="cre-t-38-cell cre-t-38-cell-remove">${removeBtn}</td>
</tr>`;
    }

    var shellHTML=`
<section class="cre-t-38-cart" aria-labelledby="cre-t-38-title">
  <h2 class="cre-t-38-title" id="cre-t-38-title">Your cart</h2>
  <p class="cre-t-38-empty-text">Your shopping cart is empty.</p>
  <div class="cre-t-38-card">
  <table class="cre-t-38-table">
    <thead>
      <tr class="cre-t-38-head">
        <th scope="col" class="cre-t-38-th cre-t-38-th-item">Item</th>
        <th scope="col" class="cre-t-38-th cre-t-38-th-qty">Quantity</th>
        <th scope="col" class="cre-t-38-th cre-t-38-th-amount">Amount</th>
        <th scope="col" class="cre-t-38-th cre-t-38-th-remove"><span class="cre-t-38-sr">Remove</span></th>
      </tr>
    </thead>
    <tbody class="cre-t-38-body"></tbody>
  </table>
  <div class="cre-t-38-totals" aria-live="polite"></div>
  </div>
  <div class="cre-t-38-alert" role="region" aria-label="AFP Membership">
    <p class="cre-t-38-alert-title">Not an AFP member or need to renew?</p>
    <p class="cre-t-38-alert-text">Add membership to see your updated cart total with any eligible member discounts. Get 12 months of benefits for $545, including webinars, workshop recordings and research.</p>
    <div class="cre-t-38-alert-actions">
      <button type="button" class="cre-t-38-add-membership">Add AFP membership &middot; $545</button>
      <a class="cre-t-38-benefits" href="https://www.financialprofessionals.org/membership/explore-membership/join" target="_blank" rel="noopener">View membership benefits <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true" focusable="false"><path d="M1 9L9 1M3 1h6v6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>
    </div>
  </div>
  <div class="cre-t-38-discount">
    <button type="button" class="cre-t-38-discount-toggle" aria-expanded="false" aria-controls="cre-t-38-discount-field">Have a discount code?</button>
    <div class="cre-t-38-discount-field" id="cre-t-38-discount-field" hidden>
      <label class="cre-t-38-sr" for="cre-t-38-code">Discount code</label>
      <input type="text" class="cre-t-38-code-input" id="cre-t-38-code" autocomplete="off">
      <button type="button" class="cre-t-38-apply">Apply</button>
    </div>
    <p class="cre-t-38-message" role="status"></p>
  </div>
  <button type="button" class="cre-t-38-checkout">Continue to checkout</button>
</section>`;

    var helpHTML=`
<div class="cre-t-38-help">
  <p class="cre-t-38-help-title">Need help?</p>
  <p class="cre-t-38-help-contact">Email <a href="mailto:customerservice@financeprofessionals.org">customerservice@financeprofessionals.org</a> or call <a href="tel:+13019072862">+1 301-907-2862</a></p>
  <div class="cre-t-38-help-hours">
    <p>Customer service hours (ET):</p>
    <p>Monday&ndash;Thursday: 8:30 a.m. to 5:00 p.m.</p>
    <p>Friday: 8:30 a.m. to 1:00 p.m.</p>
    <p>Closed on U.S. federal holidays.</p>
  </div>
</div>`;

    function hideSources() {
      var list=["#inv_total","#inv_discount","#inv_tax","#inv_shipping","#inv_nettotal","#LEGEND_0","#ExtensionDiscountCodeTextBox","#ExtensionApplyDiscountButton","#Bottom_4","#Bottom_0","#TEXT_0","#TEXT_1","#LEGEND_1"];
      for(var i=0;i<list.length;i++) {
        var el=document.querySelector(list[i]);
        if(el) (el.closest(".control-group")||el).classList.add("cre-t-38-source");
      }
    }

    function isCartEmpty() {
      return !document.querySelector(GRID_SELECTOR+" tr")&&/empty/i.test(textOf(document.querySelector("#TEXT_0")));
    }

    function update() {
      try {
        var empty=isCartEmpty();
        var rows=empty? []:readRows();
        var cart=document.querySelector(CART_SELECTOR);
        if(!rows||!cart) return;

        if(observer) observer.disconnect();

        var wrapper=document.querySelector(".cre-t-38-cart");
        if(!wrapper) {
          cart.insertAdjacentHTML("beforebegin",shellHTML);
          wrapper=document.querySelector(".cre-t-38-cart");
          lastSignature="";
        }
        hideSources();
        renameAccountLinks();

        var footer=document.querySelector(".footer-content");
        if(footer&&!document.querySelector(".cre-t-38-help")) {
          footer.insertAdjacentHTML("afterend",helpHTML);
        }

        var totals=readTotals();
        var message=readDiscountMessage();
        var hasMembership=rows.some(function(r) {return /membership/i.test(r.item);});

        var signature=JSON.stringify([rows,totals,message,hasMembership,empty]);
        if(signature!==lastSignature) {
          lastSignature=signature;
          wrapper.classList.toggle("cre-t-38-is-empty",empty);

          wrapper.querySelector(".cre-t-38-body").innerHTML=rows.map(rowHtml).join("");

          var totalsHtml="";
          totals.lines.forEach(function(l) {
            totalsHtml+='<p class="cre-t-38-total-line"><span>'+escapeHtml(l.label)+'</span><span>'+escapeHtml(money(l.value))+'</span></p>';
          });
          if(totals.total) {
            totalsHtml+='<p class="cre-t-38-total-main"><span>Total (USD)</span><span>'+escapeHtml(money(totals.total))+'</span></p>';
          }
          wrapper.querySelector(".cre-t-38-totals").innerHTML=totalsHtml;

          wrapper.querySelector(".cre-t-38-alert").hidden=hasMembership;
          var messageEl=wrapper.querySelector(".cre-t-38-message");
          messageEl.textContent=message.text;
          messageEl.classList.toggle("cre-t-38-message-error",message.error);
          if(message.error) {
            wrapper.querySelector(".cre-t-38-discount-field").hidden=false;
            wrapper.querySelector(".cre-t-38-discount-toggle").setAttribute("aria-expanded","true");
          }
        }

        var original=document.querySelector("#ExtensionDiscountCodeTextBox");
        var mine=wrapper.querySelector(".cre-t-38-code-input");
        if(original&&original.value&&!mine.value&&document.activeElement!==mine) {
          mine.value=original.value;
        }
      } catch(e) {
        if(debug) console.log(e,"update error in Test "+variation_name);
      }
      startObserver();
    }

    function startObserver() {
      if(!observer) {
        observer=new MutationObserver(function() {
          clearTimeout(updateTimer);
          updateTimer=setTimeout(update,100);
        });
      }
      observer.observe(document.body,{childList: true,subtree: true,characterData: true});
    }

    function bindEvents() {
      live(".cre-t-38-remove","click",function() {
        var id=this.getAttribute("data-cre-t-38-remove-id");
        clickOriginal(id? document.getElementById(id):null);
      });

      live(".cre-t-38-checkout","click",function() {
        clickOriginal(document.querySelector("#Bottom_4"));
      });

      live(".cre-t-38-discount-toggle","click",function() {
        var field=document.querySelector(".cre-t-38-discount-field");
        var willOpen=field.hidden;
        field.hidden=!willOpen;
        this.setAttribute("aria-expanded",willOpen? "true":"false");
        if(willOpen) field.querySelector(".cre-t-38-code-input").focus();
      });

      function applyCode() {
        var mine=document.querySelector(".cre-t-38-code-input");
        var original=document.querySelector("#ExtensionDiscountCodeTextBox");
        if(mine&&original) original.value=mine.value;
        clickOriginal(document.querySelector("#ExtensionApplyDiscountButton"));
      }

      live(".cre-t-38-apply","click",applyCode);

      live(".cre-t-38-code-input","input",function() {
        var original=document.querySelector("#ExtensionDiscountCodeTextBox");
        if(original) original.value=this.value;
      });

      live(".cre-t-38-code-input","keydown",function(e) {
        if(e.key==="Enter") {
          e.preventDefault();
          applyCode();
        }
      });

      live(".cre-t-38-add-membership","click",function() {
        clickOriginal(document.querySelector('a[title="Logged in Membership"]'));
      });

    }

    var accountToggleHTML='<span class="cre-t-38-account-text">My Account</span><span class="cre-t-38-account-icon" aria-hidden="true"></span>';

    function updateAccountToggle() {
      var toggle=document.querySelector(".more-nav.desktopHide .dropdown > .dropdown-toggle");
      if(!toggle||toggle.querySelector(".cre-t-38-account-text")) return;
      toggle.innerHTML=accountToggleHTML;
    }

    var accountLinkNames={
      "my info": "My profile",
      "my email preferences": "Email preferences",
      "transactions": "My purchases"
    };

    function renameAccountLinks() {
      var links=document.querySelectorAll(".mobile-content-wrapper .nav-more-links.dropdown .dropdown-menu a");
      for(var i=0;i<links.length;i++) {
        var current=textOf(links[i]);
        var next=accountLinkNames[current.toLowerCase()];
        if(next&&current!==next) links[i].textContent=next;
        if(next) links[i].classList.add("cre-t-38-account-link");
      }
    }

    function init() {
      if(document.body.classList.contains(variation_name)) return;
      document.body.classList.add(variation_name);

      waitForElement(".more-nav.desktopHide .dropdown > .dropdown-toggle",updateAccountToggle);
      waitForElement('[aria-label="Open Mobile Menu"] img',function(img) {
        var menuIcon="https://v2.crocdn.com/AFP/test38/cart.svg";
        if(img.getAttribute("src")!==menuIcon) img.setAttribute("src",menuIcon);
      });

      update();
      if(!document.querySelector(".cre-t-38-cart")) {
        document.body.classList.remove(variation_name);
        if(observer) observer.disconnect();
        return;
      }

      if(!window.cre_t_38_events_bound) {
        window.cre_t_38_events_bound=true;
        bindEvents();
      }

      if(window.Sys&&Sys.WebForms&&Sys.WebForms.PageRequestManager) {
        Sys.WebForms.PageRequestManager.getInstance().add_endRequest(update);
      }
    }

    waitForElement('[value="Check-Out"]',init);

  } catch(e) {
    if(debug) console.log(e,"error in Test "+variation_name);
  }
})();
