/* Interacciones compartidas por las páginas de Tajibo. */
(function () {
  "use strict";

  var themeKey = "tajibo-theme";
  var themeButtons = document.querySelectorAll("[data-theme-toggle]");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeButtons.forEach(function (button) {
      var isDark = theme === "dark";
      button.setAttribute("aria-label", isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
      button.innerHTML = isDark
        ? '<i class="bi bi-sun" aria-hidden="true"></i>'
        : '<i class="bi bi-moon-stars" aria-hidden="true"></i>';
    });
  }

  var savedTheme = localStorage.getItem(themeKey);
  applyTheme(savedTheme === "dark" ? "dark" : "light");

  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var nextTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem(themeKey, nextTheme);
      applyTheme(nextTheme);
    });
  });

  document.querySelectorAll("[data-current-year]").forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });

  var backToTop = document.querySelector("[data-back-to-top]");
  if (backToTop) {
    var updateBackToTop = function () {
      backToTop.classList.toggle("is-visible", window.scrollY > 420);
    };
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  }

  var serviceModalElement = document.getElementById("serviceModal");
  if (serviceModalElement && window.bootstrap) {
    var serviceModal = new bootstrap.Modal(serviceModalElement);
    var serviceTitle = document.getElementById("serviceModalTitle");
    var serviceBody = document.getElementById("serviceModalBody");
    document.querySelectorAll("[data-service-modal]").forEach(function (button) {
      button.addEventListener("click", function () {
        serviceTitle.textContent = button.getAttribute("data-title");
        serviceBody.textContent = button.getAttribute("data-detail");
        serviceModal.show();
      });
    });
  }

  var contactForm = document.getElementById("contactForm");
  var confirmationElement = document.getElementById("confirmationModal");
  if (contactForm && confirmationElement && window.bootstrap) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();
      contactForm.classList.add("was-validated");
      if (!contactForm.checkValidity()) {
        var firstInvalid = contactForm.querySelector(":invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var confirmationMessage = document.getElementById("confirmationMessage");
      var nameField = document.getElementById("nombre");
      confirmationMessage.textContent = "Gracias, " + nameField.value.trim() + ". Tu consulta quedó lista. En una implementación con backend se enviaría al equipo de Tajibo.";
      bootstrap.Modal.getOrCreateInstance(confirmationElement).show();
      contactForm.reset();
      contactForm.classList.remove("was-validated");
    });
  }

  var galleryModalElement = document.getElementById("galleryModal");
  if (galleryModalElement && window.bootstrap) {
    var galleryModal = new bootstrap.Modal(galleryModalElement);
    var galleryImage = document.getElementById("galleryModalImage");
    var galleryCaption = document.getElementById("galleryModalCaption");
    document.querySelectorAll("[data-gallery-image]").forEach(function (image) {
      image.addEventListener("click", function () {
        galleryImage.src = image.src;
        galleryImage.alt = image.alt;
        galleryCaption.textContent = image.getAttribute("data-caption") || image.alt;
        galleryModal.show();
      });
    });
    galleryModalElement.addEventListener("hidden.bs.modal", function () {
      galleryImage.removeAttribute("src");
    });
  }
}());
