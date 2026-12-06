/*
  Theme switcher: Light (the default), Dark or Auto (follow the device setting).
  Loaded in <head> so the saved theme is applied before the page is drawn,
  which avoids a flash of the wrong colors. The choice is saved in
  localStorage so it carries across pages and visits.
*/
(function () {
  "use strict";

  var STORAGE_KEY = "chasing-the-sky-theme";
  var root = document.documentElement;
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  var ICONS = { light: "#icon-sun", dark: "#icon-moon", auto: "#icon-auto" };

  // Tell the stylesheet that JavaScript is running (enables the menu button and theme switcher).
  root.classList.add("js");

  function getChoice() {
    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      // Storage can be blocked (for example in private browsing); fall back to Light.
    }
    return saved === "dark" || saved === "auto" ? saved : "light";
  }

  function saveChoice(choice) {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch (e) {
      // Ignore: the theme still changes for this page.
    }
  }

  function applyTheme(choice) {
    var resolved = choice === "auto" ? (systemDark.matches ? "dark" : "light") : choice;
    root.setAttribute("data-theme", resolved);
  }

  applyTheme(getChoice());

  // In Auto mode, follow the device if it switches between light and dark.
  systemDark.addEventListener("change", function () {
    if (getChoice() === "auto") {
      applyTheme("auto");
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("theme-toggle");
    var menu = document.getElementById("theme-menu");
    if (!toggle || !menu) {
      return;
    }
    var options = menu.querySelectorAll("[data-theme-value]");
    var toggleIcon = toggle.querySelector("use");

    function updateControls(choice) {
      options.forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.getAttribute("data-theme-value") === choice));
      });
      toggle.setAttribute("aria-label", "Change color theme (currently " + choice + ")");
      if (toggleIcon) {
        toggleIcon.setAttribute("href", ICONS[choice]);
      }
    }

    function openMenu() {
      menu.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      var current = menu.querySelector('[aria-pressed="true"]') || options[0];
      current.focus();
    }

    function closeMenu(returnFocus) {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      if (returnFocus) {
        toggle.focus();
      }
    }

    updateControls(getChoice());

    toggle.addEventListener("click", function () {
      if (menu.hidden) {
        openMenu();
      } else {
        closeMenu(false);
      }
    });

    options.forEach(function (button) {
      button.addEventListener("click", function () {
        var choice = button.getAttribute("data-theme-value");
        saveChoice(choice);
        applyTheme(choice);
        updateControls(choice);
        closeMenu(true);
      });
    });

    // Close with Escape, or by clicking anywhere outside the switcher.
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !menu.hidden) {
        closeMenu(true);
      }
    });
    document.addEventListener("click", function (event) {
      if (!menu.hidden && !toggle.parentElement.contains(event.target)) {
        closeMenu(false);
      }
    });
  });
})();
