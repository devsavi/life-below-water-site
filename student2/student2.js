                                                                            

                                                              
(function splashOnReload() {
  var timing = window.performance;
  var entries = timing && typeof timing.getEntriesByType === "function"
    ? timing.getEntriesByType("navigation")
    : [];
  var isReload = entries.length
    ? entries[0].type === "reload"
    : !!(timing && timing.navigation && timing.navigation.type === 1);

  if (!isReload) return;

  var script = document.currentScript;
  if (script) {
    window.location.replace(new URL("../student1/splash.html", script.src).href);
  }
})();

(function nav() {
  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("main-nav");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();

                                                                              
(function feedback() {
  var form = document.getElementById("feedback-form");
  if (!form) return;

  var preview = document.getElementById("preview");
  var confirmation = document.getElementById("confirmation");
  var ratingGroup = document.getElementById("rating");
  var ratingLabel = document.getElementById("rating-label");
  var comment = document.getElementById("fb-comment");
  var counter = document.getElementById("comment-count");
  var ratingValue = 0;

  function setError(name, invalid) {
    var input = form.elements[name];
    var wrap = input.closest(".field");
    wrap.classList.toggle("invalid", invalid);
    input.setAttribute("aria-invalid", invalid ? "true" : "false");
  }

               
  ratingGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-star]");
    if (!btn) return;
    ratingValue = Number(btn.getAttribute("data-star"));
    ratingLabel.textContent = ratingValue + " of 5";

    Array.prototype.forEach.call(ratingGroup.querySelectorAll("[data-star]"), function (b) {
      var on = Number(b.getAttribute("data-star")) <= ratingValue;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.textContent = on ? "\u2605" : "\u2606";
    });

    document.getElementById("err-rating").style.display = "none";
  });

  comment.addEventListener("input", function () {
    counter.textContent = comment.value.length;
    if (comment.closest(".field").classList.contains("invalid")) {
      setError("comment", comment.value.trim().length < 12);
    }
  });

  form.elements.name.addEventListener("blur", function () {
    setError("name", form.elements.name.value.trim().length < 2);
  });

  form.elements.email.addEventListener("blur", function () {
    setError("email", !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.elements.email.value.trim()));
  });

  function validate() {
    var okName = form.elements.name.value.trim().length > 1;
    var okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.elements.email.value.trim());
    var okComment = comment.value.trim().length >= 12;

    setError("name", !okName);
    setError("email", !okEmail);
    setError("comment", !okComment);
    document.getElementById("err-rating").style.display = ratingValue ? "none" : "block";

    if (!(okName && okEmail && okComment && ratingValue)) {
      var firstBad = form.querySelector(".field.invalid input, .field.invalid textarea");
      if (firstBad) firstBad.focus();
      return false;
    }
    return true;
  }

  function stars(n) {
    var out = "";
    for (var i = 1; i <= 5; i++) out += i <= n ? "\u2605" : "\u2606";
    return out;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validate()) return;

    document.getElementById("pv-name").textContent = form.elements.name.value.trim();
    document.getElementById("pv-email").textContent = form.elements.email.value.trim();
    document.getElementById("pv-category").textContent = form.elements.category.value;
    document.getElementById("pv-subject").textContent = form.elements.subject.value.trim() || "\u2014";
    document.getElementById("pv-rating").textContent = stars(ratingValue) + " (" + ratingValue + " of 5)";
    document.getElementById("pv-comment").textContent = comment.value.trim();

    form.hidden = true;
    preview.hidden = false;
    preview.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.getElementById("edit-btn").addEventListener("click", function () {
    preview.hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });

  document.getElementById("send-btn").addEventListener("click", function () {
    document.getElementById("confirm-name").textContent = form.elements.name.value.trim();
    preview.hidden = true;
    confirmation.hidden = false;
    confirmation.scrollIntoView({ behavior: "smooth", block: "center" });

                               
    form.reset();
    ratingValue = 0;
    counter.textContent = "0";
    ratingLabel.textContent = "No rating yet";
    Array.prototype.forEach.call(ratingGroup.querySelectorAll("[data-star]"), function (b) {
      b.classList.remove("is-on");
      b.setAttribute("aria-pressed", "false");
      b.textContent = "\u2606";
    });
  });

  document.getElementById("again-btn").addEventListener("click", function () {
    confirmation.hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });
})();
