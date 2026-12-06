/*
 * Support button: a small floating button that offers two ways to support the author,
 * GitHub Sponsors or Buy Coffee, with no dependencies.
 *
 * It sits right above the accessibility panel button, on the same side, and opens a short
 * card with the two links. It never opens by itself and never comes back after being
 * closed, so it stays an offer, not a nag.
 * Add it with <script src="/support/support-button.js" defer></script>, next to
 * support-button.css. Language follows <html lang>. On the script tag,
 * data-position="right" moves it (match the accessibility panel), data-lift="0" puts it
 * in the corner when a site has no accessibility panel, and data-github / data-buycoffee
 * change the links.
 *
 * Master copy: github.com/dawidolko/dawidolko/tree/main/shared/support. Sites hold copies.
 */
(function () {
  var script = document.currentScript;
  var base = script ? script.src.replace(/[^/]*$/, "") : "/support/";
  var data = (script && script.dataset) || {};
  var side = data.position === "right" ? "right" : "left";
  var lifted = data.lift !== "0";
  /* Only plain https links are accepted, since the value ends up inside markup. */
  function link(value, fallback) {
    return /^https:\/\/[^"'<>\s]+$/.test(value || "") ? value : fallback;
  }
  var GITHUB = link(data.github, "https://github.com/sponsors/dawidolko");
  var COFFEE = link(data.buycoffee, "https://buycoffee.to/dawidolko");

  var STRINGS = {
    en: {
      open: "Support the author",
      close: "Close",
      title: "Like this project?",
      note: "It's free and open source. If it helped you, you can support further work. Pick whichever suits you.",
      github: "GitHub Sponsors",
      githubNote: "monthly or one-time, in any currency",
      coffee: "Buy Coffee",
      coffeeNote: "a one-time tip in PLN, BLIK or card",
      thanks: "Thank you! 💛",
    },
    pl: {
      open: "Wesprzyj autora",
      close: "Zamknij",
      title: "Podoba Ci się ten projekt?",
      note: "Jest darmowy i otwarty. Jeśli Ci się przydał, możesz wesprzeć dalszą pracę. Wybierz, co Ci wygodniej.",
      github: "GitHub Sponsors",
      githubNote: "co miesiąc lub jednorazowo, w dowolnej walucie",
      coffee: "Buy Coffee",
      coffeeNote: "jednorazowo w złotówkach, BLIK lub kartą",
      thanks: "Dziękuję! 💛",
    },
  };

  var ICONS = {
    heart:
      '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.3 2.4h2c.7-1.3 2.2-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>',
    github:
      '<svg viewBox="0 0 16 16" width="22" height="22" aria-hidden="true" focusable="false"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
    coffee:
      '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M4 8h13v5a6 6 0 01-6 6h-1a6 6 0 01-6-6V8zm13 1h1.5a2.5 2.5 0 010 5H17v-2h1.5a.5.5 0 000-1H17V9zM7 2.5c.8.8.8 1.7 0 2.5M10.5 2.5c.8.8.8 1.7 0 2.5M14 2.5c.8.8.8 1.7 0 2.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  };

  function strings() {
    var lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    return STRINGS[lang] || STRINGS.en;
  }

  function ensureStyles() {
    if (document.querySelector('link[data-support-button], link[href$="support-button.css"]')) return;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = base + "support-button.css";
    link.setAttribute("data-support-button", "");
    document.head.appendChild(link);
  }

  function option(href, cls, icon, label, note) {
    return (
      '<a class="supb__option supb__option--' + cls + '" href="' + href +
      '" target="_blank" rel="noopener">' + icon +
      '<span class="supb__text"><strong>' + label + "</strong><small>" + note +
      "</small></span></a>"
    );
  }

  function build() {
    if (document.querySelector(".supb")) return;
    ensureStyles();
    var t = strings();
    var root = document.createElement("div");
    root.className = "supb supb--" + side + (lifted ? " supb--lifted" : "");
    root.innerHTML =
      '<div class="supb__panel" id="supb-panel" role="dialog" aria-labelledby="supb-title" hidden>' +
      '<div class="supb__head"><h2 class="supb__title" id="supb-title">' + t.title + "</h2>" +
      '<button type="button" class="supb__close" aria-label="' + t.close + '">' + ICONS.close + "</button></div>" +
      '<p class="supb__note">' + t.note + "</p>" +
      option(GITHUB, "github", ICONS.github, t.github, t.githubNote) +
      option(COFFEE, "coffee", ICONS.coffee, t.coffee, t.coffeeNote) +
      '<p class="supb__thanks">' + t.thanks + "</p></div>" +
      '<button type="button" class="supb__toggle" aria-expanded="false" aria-controls="supb-panel" aria-label="' +
      t.open + '" title="' + t.open + '">' + ICONS.heart + "</button>";
    document.body.appendChild(root);

    var toggle = root.querySelector(".supb__toggle");
    var panel = root.querySelector(".supb__panel");

    function setOpen(open, returnFocus) {
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      if (open) panel.querySelector(".supb__option").focus();
      else if (returnFocus) toggle.focus();
    }

    toggle.addEventListener("click", function () {
      setOpen(panel.hidden, false);
    });
    root.querySelector(".supb__close").addEventListener("click", function () {
      setOpen(false, true);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) setOpen(false, true);
    });
    /* A click anywhere else, the accessibility button included, closes the card,
       so the two floating panels never cover each other. */
    document.addEventListener("click", function (e) {
      if (!panel.hidden && !root.contains(e.target)) setOpen(false, false);
    });

  }

  function start() {
    build();
    /* Single-page apps change <html lang> without a reload, so the texts follow it. */
    new MutationObserver(function () {
      var old = document.querySelector(".supb");
      if (old) old.remove();
      build();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
