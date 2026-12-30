(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function initTopbar() {
    var bar = $("[data-topbar]");
    var close = $("[data-topbar-close]");
    if (!bar || !close) return;
    close.addEventListener("click", function () {
      bar.classList.add("is-hidden");
    });
  }

  function initMobileNav() {
    var btn = $("[data-menu-btn]");
    var nav = $("[data-mobile-nav]");
    if (!btn || !nav) return;
    var openIcon = $(".menu-open-icon", btn);
    var closeIcon = $(".menu-close-icon", btn);
    var setOpen = function (open) {
      nav.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (openIcon) openIcon.style.display = open ? "none" : "";
      if (closeIcon) closeIcon.style.display = open ? "" : "none";
    };
    btn.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });
    $$("a", nav).forEach(function (link) {
      link.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  function initStepTabs() {
    var tabs = $$("[data-step-tab]");
    var panes = $$("[data-step-pane]");
    if (!tabs.length || !panes.length) return;
    function activate(id) {
      tabs.forEach(function (tab) {
        var on = tab.getAttribute("data-step-tab") === id;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.setAttribute("tabindex", on ? "0" : "-1");
      });
      panes.forEach(function (pane) {
        var on = pane.getAttribute("data-step-pane") === id;
        pane.classList.toggle("is-active", on);
        pane.hidden = !on;
      });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { activate(tab.getAttribute("data-step-tab")); });
      tab.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
        e.preventDefault();
        var next = (i + (e.key === "ArrowDown" ? 1 : -1) + tabs.length) % tabs.length;
        tabs[next].focus();
        activate(tabs[next].getAttribute("data-step-tab"));
      });
    });
    activate(tabs[0].getAttribute("data-step-tab"));
  }

  function initCourseFilters() {
    var chips = $$("[data-filter]");
    var cards = $$(".course-card[data-cat]");
    if (!chips.length || !cards.length) return;
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var filter = chip.getAttribute("data-filter");
        chips.forEach(function (c) {
          var active = c === chip;
          c.classList.toggle("is-active", active);
          c.setAttribute("aria-pressed", active ? "true" : "false");
        });
        cards.forEach(function (card) {
          var cats = (card.getAttribute("data-cat") || "").split(/\s+/);
          var show = filter === "all" || cats.indexOf(filter) !== -1;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  function initLeadForms() {
    $$("form[data-lead-form]").forEach(function (form) {
      var success = $(".form-success", form);
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
        var nameField = form.querySelector("input[name='name']");
        var first = nameField && nameField.value.trim() ? nameField.value.trim().split(/\s+/)[0] : "there";
        if (success) {
          var text = success.getAttribute("data-success") || "Thanks, {name}!";
          success.textContent = "";
          var strong = document.createElement("span");
          strong.textContent = text.replace("{name}", first);
          success.appendChild(strong);
          success.classList.add("is-visible");
        }
        form.reset();
      });
    });
  }

  function initFaq() {
    var items = $$(".faq-list details");
    items.forEach(function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) return;
        items.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initIcons();
    initTopbar();
    initMobileNav();
    initStepTabs();
    initCourseFilters();
    initLeadForms();
    initFaq();
  });
})();
