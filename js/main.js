/*
  Chasing the Sky: page behavior
  1. Mobile navigation menu button
  2. Gallery lightbox (gallery.html)
  3. Storm report form: validation, character counter and summary (contact.html)
  Each part checks that its elements exist, so one file serves every page.
*/
(function () {
  "use strict";

  /* 1. Mobile navigation ------------------------------------------------- */

  var navToggle = document.querySelector(".nav-toggle");
  var navMenu = document.getElementById("site-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navMenu.classList.toggle("is-open", !isOpen);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
        navToggle.focus();
      }
    });
  }

  /* 2. Gallery lightbox -------------------------------------------------- */

  var lightbox = document.getElementById("lightbox");

  if (lightbox && typeof lightbox.showModal === "function") {
    var lightboxImg = document.getElementById("lightbox-img");
    var lightboxCaption = document.getElementById("lightbox-caption");
    var closeButton = lightbox.querySelector(".lightbox-close");

    document.querySelectorAll(".photo-btn").forEach(function (button) {
      button.addEventListener("click", function () {
        var thumb = button.querySelector("img");
        lightboxImg.src = button.getAttribute("data-full");
        lightboxImg.width = Number(button.getAttribute("data-width"));
        lightboxImg.height = Number(button.getAttribute("data-height"));
        lightboxImg.alt = thumb.alt;
        lightboxCaption.textContent = button.getAttribute("data-title");
        lightbox.showModal(); // the browser traps focus and closes it on Escape
      });
    });

    closeButton.addEventListener("click", function () {
      lightbox.close();
    });

    // Clicking the dark backdrop (outside the photo) also closes it.
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });
  }

  /* 3. Storm report form ------------------------------------------------- */

  var form = document.getElementById("report-form");

  if (form) {
    var status = document.getElementById("form-status");
    var message = form.elements.message;
    var counter = document.getElementById("message-count");
    var dateInput = form.elements.date;
    var MAX_CHARS = Number(message.getAttribute("maxlength"));
    var MIN_CHARS = 20;
    var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    // Browser validation bubbles are replaced by the messages below.
    form.setAttribute("novalidate", "");

    // A storm report cannot be dated in the future.
    var today = new Date();
    var todayString = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0")
    ].join("-");
    dateInput.max = todayString;

    function updateCounter() {
      counter.textContent = message.value.length + " of " + MAX_CHARS + " characters";
    }
    message.addEventListener("input", updateCounter);
    updateCounter();

    function setError(field, text) {
      var errorBox = document.getElementById(field.id + "-error");
      if (text) {
        field.setAttribute("aria-invalid", "true");
      } else {
        field.removeAttribute("aria-invalid");
      }
      errorBox.textContent = text;
    }

    // Returns an error message for a field, or "" when it is valid.
    function check(field) {
      var value = field.value.trim();
      switch (field.name) {
        case "name":
          if (!value) { return "Please enter your name."; }
          if (value.length < 2) { return "Your name should be at least 2 characters."; }
          return "";
        case "email":
          if (!value) { return "Please enter your email address."; }
          if (!EMAIL_PATTERN.test(value)) { return "Please enter an email address like name@example.com."; }
          return "";
        case "location":
          return value ? "" : "Please tell us where you saw the storm.";
        case "date":
          if (value && value > todayString) { return "The date cannot be in the future."; }
          return "";
        case "event":
          return value ? "" : "Please choose the type of weather you saw.";
        case "message":
          if (!value) { return "Please describe what you saw."; }
          if (value.length < MIN_CHARS) {
            return "Please add a little more detail (at least " + MIN_CHARS + " characters).";
          }
          return "";
        default:
          return "";
      }
    }

    var fieldsToCheck = ["name", "email", "location", "date", "event", "message"].map(function (name) {
      return form.elements[name];
    });

    // Re-check a field when the visitor leaves it, once it has been flagged.
    fieldsToCheck.forEach(function (field) {
      field.addEventListener("blur", function () {
        if (field.getAttribute("aria-invalid") === "true") {
          setError(field, check(field));
        }
      });
    });

    function addRow(list, label, value) {
      var dt = document.createElement("dt");
      var dd = document.createElement("dd");
      dt.textContent = label;
      dd.textContent = value; // textContent keeps typed text from being read as HTML
      list.appendChild(dt);
      list.appendChild(dd);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      status.textContent = "";

      var firstInvalid = null;
      fieldsToCheck.forEach(function (field) {
        var error = check(field);
        setError(field, error);
        if (error && !firstInvalid) {
          firstInvalid = field;
        }
      });

      if (firstInvalid) {
        var count = fieldsToCheck.filter(function (f) {
          return f.getAttribute("aria-invalid") === "true";
        }).length;
        status.textContent = "Please fix " + count + (count === 1 ? " field" : " fields") + " marked below.";
        firstInvalid.focus();
        return;
      }

      // Everything is valid: show a summary of the report.
      var eventLabel = form.elements.event.options[form.elements.event.selectedIndex].text;
      var summary = document.createElement("div");
      summary.className = "summary";
      var heading = document.createElement("h2");
      heading.textContent = "Thanks, " + form.elements.name.value.trim() + "!";
      var intro = document.createElement("p");
      intro.textContent = "Here is a summary of your storm report:";
      var list = document.createElement("dl");
      addRow(list, "Weather", eventLabel);
      addRow(list, "Where", form.elements.location.value.trim());
      addRow(list, "When", dateInput.value || "Not given");
      addRow(list, "Email", form.elements.email.value.trim());
      addRow(list, "Updates", form.elements.updates.checked ? "Yes, email me new photos" : "No");
      addRow(list, "Details", message.value.trim());

      summary.appendChild(heading);
      summary.appendChild(intro);
      summary.appendChild(list);
      status.appendChild(summary);

      form.reset();
      updateCounter();
      status.setAttribute("tabindex", "-1");
      status.focus();
    });

    form.addEventListener("reset", function () {
      fieldsToCheck.forEach(function (field) {
        setError(field, "");
      });
      // Wait for the browser to clear the fields before recounting.
      window.setTimeout(updateCounter, 0);
    });
  }
})();
