                                                                                

                                         
(function nav() {
  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("main-nav");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();

                                                             
                                                             
                                                                
(function gallery() {
  var grid = document.getElementById("gallery-grid");
  if (!grid) return;

  var items = [
    { title: "Surface light", tag: "Open ocean", img: "https://images.pexels.com/photos/11384417/pexels-photo-11384417.jpeg", caption: "Sunlight refracting through the first ten metres of open water." },
    { title: "Kelp canopy", tag: "Coastal", img: "https://images.pexels.com/photos/12829684/pexels-photo-12829684.jpeg", caption: "A kelp forest holds carbon and shelters juvenile fish in its fronds." },
    { title: "Reef shelf", tag: "Reef", img: "https://images.pexels.com/photos/3041870/pexels-photo-3041870.jpeg", caption: "Hard coral colonies on a shallow shelf, the most biodiverse habitat in the sea." },
    { title: "Blue water", tag: "Open ocean", img: "https://images.pexels.com/photos/5867586/pexels-photo-5867586.jpeg", caption: "Beyond the shelf the seabed drops away and the water turns an unbroken blue." },
    { title: "Sea turtle", tag: "Species", img: "https://images.pexels.com/photos/20443161/pexels-photo-20443161.jpeg", caption: "A green turtle crossing the reef flat — a species that returns to the beach it hatched on." },
    { title: "Tide line", tag: "Coastal", img: "https://images.pexels.com/photos/15861668/pexels-photo-15861668.jpeg", caption: "The intertidal zone, where the sea meets the land twice a day." },
    { title: "Under the swell", tag: "Open ocean", img: "https://images.pexels.com/photos/20903755/pexels-photo-20903755.jpeg", caption: "The view from below the breaking wave, where the sand is still moving." },
    { title: "Jelly drift", tag: "Species", img: "https://images.pexels.com/photos/30116600/pexels-photo-30116600.png", caption: "Gelatinous plankton drifting with the current — a food source for turtles and sunfish." }
  ];

  grid.innerHTML = items.map(function (item, i) {
    var thumbnail = item.img + "?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop&q=75";
    return [
      '<button class="thumb" type="button" data-index="' + i + '" aria-label="Open extended view: ' + item.title + '">',
      '<img src="' + thumbnail + '" alt="' + item.caption + '" loading="lazy" decoding="async" width="700" height="500">',
      '<span class="thumb__caption">',
      '<span class="thumb__tag">' + item.tag + "</span>",
      '<span class="thumb__title">' + item.title + "</span>",
      '<span class="thumb__text">' + item.caption + "</span>",
      "</span>",
      "</button>"
    ].join("");
  }).join("");

  var box = document.getElementById("lightbox");
  var panel = document.getElementById("lb-panel");
  var image = document.getElementById("lb-image");
  var title = document.getElementById("lb-title");
  var caption = document.getElementById("lb-caption");
  var tag = document.getElementById("lb-tag");
  var currentIndex = 0;
  var lastFocus = null;

  function show(index) {
    currentIndex = (index + items.length) % items.length;
    var item = items[currentIndex];
    image.src = item.img + "?auto=compress&cs=tinysrgb&w=1400&h=1000&fit=crop&q=80";
    image.alt = item.caption;
    title.textContent = item.title;
    caption.textContent = item.caption;
    tag.textContent = item.tag;
  }

  function open(index) {
    lastFocus = document.activeElement;
    show(index);
    box.classList.add("is-open");
    document.body.style.overflow = "hidden";
    document.getElementById("lb-close").focus();
  }

  function close() {
    box.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  grid.addEventListener("click", function (e) {
    var btn = e.target.closest(".thumb");
    if (btn) open(Number(btn.getAttribute("data-index")));
  });

  document.getElementById("lb-close").addEventListener("click", close);
  document.getElementById("lb-previous").addEventListener("click", function () {
    show(currentIndex - 1);
  });
  document.getElementById("lb-next").addEventListener("click", function () {
    show(currentIndex + 1);
  });

  box.addEventListener("click", function (e) {
    if (e.target === box) close();
  });

  document.addEventListener("keydown", function (e) {
    if (!box.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      show(currentIndex - 1);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      show(currentIndex + 1);
    }
  });

                                                             
  panel.addEventListener("click", function (e) {
    var swatch = e.target.closest(".swatch");
    if (swatch) {
      panel.setAttribute("data-theme", swatch.getAttribute("data-theme"));
      Array.prototype.forEach.call(panel.querySelectorAll(".swatch"), function (b) {
        var on = b === swatch;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }

    var fontBtn = e.target.closest(".font-btn");
    if (fontBtn) {
      panel.setAttribute("data-font", fontBtn.getAttribute("data-font"));
      Array.prototype.forEach.call(panel.querySelectorAll(".font-btn"), function (b) {
        var on = b === fontBtn;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }
  });
})();
