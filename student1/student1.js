                                                                     

                                                             
                                                            
                                                                
(function splash() {
  var loader = document.getElementById("loader");
  if (!loader) return; 

  var bar = document.getElementById("loader-bar");
  var text = document.getElementById("loader-text");
  var skip = document.getElementById("skip-link");
  var destination = "../student2/home.html";
  var duration = 4000;
  var start = Date.now();

  var tick = setInterval(function () {
    var pct = Math.min(100, ((Date.now() - start) / duration) * 100);
    bar.style.width = pct + "%";
    loader.setAttribute("aria-valuenow", Math.round(pct));
    var left = Math.max(0, Math.ceil((duration - (Date.now() - start)) / 1000));
    text.textContent = "Entering the site in " + left + " second" + (left === 1 ? "" : "s") + "\u2026";
  }, 80);

  var timer = setTimeout(function () {
    window.location.href = destination;
  }, duration);

  skip.addEventListener("click", function () {
    clearInterval(tick);
    clearTimeout(timer);
  });
})();

                                                             
                                                
                                                                
(function shop() {
  var grid = document.getElementById("product-grid");
  if (!grid) return; 

  var IMG = "../images/";
  function image(name) { return IMG + encodeURIComponent(name); }
  var products = [
    { id: "p1", name: "Coral Coast Dive Mask", category: "Dive Gear", price: 19500, img: image("Coral Coast Dive Mask.jpeg"), blurb: "Low-volume tempered-glass mask with a soft silicone skirt.", option: "Lens", values: ["Clear", "Tinted", "Prescription"] },
    { id: "p2", name: "Abyssal 3mm Wetsuit", category: "Dive Gear", price: 59000, img: image("Abyssal 3mm Wetsuit.jpeg"), blurb: "Neoprene-free suit built from recycled ocean nylon.", option: "Size", values: ["S", "M", "L", "XL"] },
    { id: "p3", name: "Reef Snorkel Kit", category: "Dive Gear", price: 14900, img: image("Reef Snorkel Kit.jpeg"), blurb: "Dry-top snorkel, travel fins and mesh bag in one case.", option: "Colour", values: ["Kelp", "Abyss", "Coral"] },
    { id: "p4", name: "Tide Pool Shell Set", category: "Coastal Treasures", price: 6500, img: image("Tide Pool Shell Set.jpeg"), blurb: "Twelve ethically beach-cast shells, labelled and boxed.", option: "Set", values: ["Study box", "Display frame"] },
    { id: "p5", name: "Life Below Water Field Guide", category: "Marine Literature", price: 7500, img: image("Life Below Water Field Guide.jpeg"), blurb: "224 pages on the species of the shallow shelf.", option: "Format", values: ["Paperback", "Hardback"] },
    { id: "p6", name: "Ocean Plastics: A Field Report", category: "Marine Literature", price: 5500, img: image("Ocean Plastics A Field Report.jpeg"), blurb: "Ten years of shoreline surveys, mapped and photographed.", option: "Format", values: ["Paperback", "E-book"] },
    { id: "p7", name: "Sea Glass Pendant", category: "Coastal Treasures", price: 9900, img: image("Sea Glass Pendant.jpeg"), blurb: "Hand-set sea glass on recycled silver.", option: "Chain", values: ["45cm", "55cm", "Cord"] },
    { id: "p8", name: "Long-Blade Freedive Fins", category: "Dive Gear", price: 32500, img: image("Long-Blade Freedive Fins.jpeg"), blurb: "Fibreglass blades with a replaceable foot pocket.", option: "Stiffness", values: ["Soft", "Medium", "Hard"] },
    { id: "p9", name: "Coral Nursery Kit", category: "Conservation", price: 3900, img: image("Coral Nursery Kit.jpeg"), blurb: "Funds one coral fragment through a nursery season.", option: "Gift", values: ["Digital", "Printed card"] },
    { id: "p10", name: "Waterproof Dry Bag 20L", category: "Conservation", price: 11900, img: image("Waterproof Dry Bag 20L.jpeg"), blurb: "Roll-top bag welded from rescued sailcloth.", option: "Size", values: ["10L", "20L", "40L"] },
    { id: "p11", name: "Recycled Ocean Tote", category: "Conservation", price: 6500, img: image("Recycled Ocean Tote.jpeg"), blurb: "Woven from recovered fishing net and PET.", option: "Colour", values: ["Sand", "Deep", "Cyan"] },
    { id: "p12", name: "Dive Log & Notebook", category: "Marine Literature", price: 4500, img: image("Dive Log & Notebook.jpeg"), blurb: "Water-resistant pages, depth tables and checklists.", option: "Cover", values: ["Kelp", "Abyss"] },
    { id: "p13", name: "Kelp Forest Print", category: "Coastal Treasures", price: 8500, img: image("Kelp Forest Print.jpeg"), blurb: "Archival gicl\u00e9e of the canopy at first light.", option: "Size", values: ["A3", "A2", "A1"] }
  ];

  var cart = [];
  var currentFilter = "All";

  function money(n) { return "LKR " + Math.round(n).toLocaleString("en-US"); }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function renderProducts() {
    var list = products.filter(function (p) {
      return currentFilter === "All" || p.category === currentFilter;
    });

    document.getElementById("product-count").textContent =
      list.length + " product" + (list.length === 1 ? "" : "s");

    grid.innerHTML = list.map(function (p) {
      var opts = p.values.map(function (v) {
        return "<option>" + esc(v) + "</option>";
      }).join("");

      return [
        '<article class="product">',
        '<div class="product__image">',
        '<img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy">',
        '<span class="product__tag">' + esc(p.category) + "</span>",
        "</div>",
        '<div class="product__body">',
        '<div class="product__head">',
        '<h3 class="product__name">' + esc(p.name) + "</h3>",
        '<span class="product__price">' + money(p.price) + "</span>",
        "</div>",
        '<p class="product__blurb">' + esc(p.blurb) + "</p>",
        '<div class="product__option">',
        '<label for="opt-' + p.id + '">' + esc(p.option) + "</label>",
        '<select id="opt-' + p.id + '" data-option-for="' + p.id + '">' + opts + "</select>",
        "</div>",
        '<button class="btn" type="button" data-add="' + p.id + '">Add to basket</button>',
        "</div>",
        "</article>"
      ].join("");
    }).join("");
  }

  function findProduct(id) {
    for (var i = 0; i < products.length; i++) {
      if (products[i].id === id) return products[i];
    }
    return null;
  }

  function subtotal() {
    return cart.reduce(function (s, l) { return s + l.price * l.qty; }, 0);
  }

  function renderCart() {
    var items = document.getElementById("basket-items");
    var empty = document.getElementById("basket-empty");
    var totals = document.getElementById("basket-totals");

    empty.hidden = cart.length > 0;
    totals.hidden = cart.length === 0;

    items.innerHTML = cart.map(function (line) {
      return [
        "<li>",
        '<img src="' + line.img + '" alt="' + esc(line.name) + '">',
        "<div>",
        '<p class="item-name">' + esc(line.name) + "</p>",
        '<p class="item-option">' + esc(line.option) + "</p>",
        '<span class="qty">',
        '<button type="button" data-qty="' + line.key + '" data-delta="-1" aria-label="Decrease quantity">\u2212</button>',
        "<span>" + line.qty + "</span>",
        '<button type="button" data-qty="' + line.key + '" data-delta="1" aria-label="Increase quantity">+</button>',
        "</span>",
        "</div>",
        '<button class="item-remove" type="button" data-remove="' + line.key + '" aria-label="Remove item">\u00d7</button>',
        "</li>"
      ].join("");
    }).join("");

    var sub = subtotal();
    document.getElementById("subtotal").textContent = money(sub);
    document.getElementById("donation").textContent = money(sub * 0.05);
    document.getElementById("total").textContent = money(sub * 1.05);
  }

  function addToCart(id) {
    var p = findProduct(id);
    var select = document.querySelector('[data-option-for="' + id + '"]');
    var option = select ? select.value : p.values[0];
    var key = p.id + "-" + option;
    var existing = null;

    cart.forEach(function (l) { if (l.key === key) existing = l; });

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ key: key, id: p.id, name: p.name, price: p.price, img: p.img, option: option, qty: 1 });
    }

    renderCart();

    var msg = document.getElementById("basket-message");
    msg.style.color = "#2dd4bf";
    msg.textContent = p.name + " added to your basket.";
    setTimeout(function () { msg.textContent = ""; }, 2200);
  }

  grid.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-add]");
    if (btn) addToCart(btn.getAttribute("data-add"));
  });

  document.getElementById("filters").addEventListener("click", function (e) {
    var btn = e.target.closest(".filter");
    if (!btn) return;
    currentFilter = btn.getAttribute("data-filter");
    Array.prototype.forEach.call(this.querySelectorAll(".filter"), function (b) {
      var on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    renderProducts();
  });

  document.getElementById("basket-items").addEventListener("click", function (e) {
    var qtyBtn = e.target.closest("[data-qty]");
    if (qtyBtn) {
      var key = qtyBtn.getAttribute("data-qty");
      var delta = Number(qtyBtn.getAttribute("data-delta"));
      cart.forEach(function (l) { if (l.key === key) l.qty += delta; });
      cart = cart.filter(function (l) { return l.qty > 0; });
      renderCart();
      return;
    }

    var removeBtn = e.target.closest("[data-remove]");
    if (removeBtn) {
      var rk = removeBtn.getAttribute("data-remove");
      cart = cart.filter(function (l) { return l.key !== rk; });
      renderCart();
    }
  });

  var checkoutSection = document.getElementById("checkout");

  document.getElementById("checkout-btn").addEventListener("click", function () {
    var msg = document.getElementById("basket-message");
    if (cart.length === 0) {
      msg.style.color = "#ff9c9c";
      msg.textContent = "Your basket is empty \u2014 please select at least one product before checkout.";
      return;
    }
    msg.textContent = "";
    checkoutSection.hidden = false;
    checkoutSection.scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("co-name").focus();
  });

  var form = document.getElementById("checkout-form");
  var rules = {
    name: function (v) { return v.trim().length > 1; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
    phone: function (v) { return /^[\d\s()+-]{7,}$/.test(v.trim()); },
    address: function (v) { return v.trim().length > 4; },
    city: function (v) { return v.trim().length > 1; },
    postcode: function (v) { return v.trim().length > 2; }
  };

  function validateField(name) {
    var input = form.elements[name];
    var wrap = input.closest(".field");
    var ok = rules[name](input.value);
    wrap.classList.toggle("invalid", !ok);
    input.setAttribute("aria-invalid", ok ? "false" : "true");
    return ok;
  }

  Object.keys(rules).forEach(function (name) {
    form.elements[name].addEventListener("blur", function () { validateField(name); });
    form.elements[name].addEventListener("input", function () {
      if (form.elements[name].closest(".field").classList.contains("invalid")) validateField(name);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var valid = Object.keys(rules).map(validateField).every(Boolean);
    var msg = document.getElementById("checkout-message");

    if (!valid) {
      msg.style.color = "#ff9c9c";
      msg.textContent = "Please correct the highlighted fields before completing your order.";
      var firstBad = form.querySelector(".field.invalid input");
      if (firstBad) firstBad.focus();
      return;
    }

    var ref = "LBW-" + Math.floor(100000 + Math.random() * 899999);
    var total = subtotal() * 1.05;
    msg.textContent = "";

    document.getElementById("confirmation-text").textContent =
      "Thank you, " + form.elements.name.value.trim() + ". Your order reference is " + ref +
      " and a confirmation has been sent to " + form.elements.email.value.trim() +
      ". Total paid: " + money(total) + ", including a 5% contribution to the reef fund.";

    document.getElementById("confirmation").hidden = false;
    form.hidden = true;

    cart = [];
    renderCart();
  });

  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("main-nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  renderProducts();
  renderCart();
})();
