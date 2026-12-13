                                                                                 

                                         
(function nav() {
  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("main-nav");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();

                                                             
                                                              
                                                                
(function profile() {
  var promptArea = document.getElementById("prompts");
  if (!promptArea) return;

  var steps = [
    {
      title: "Who you are",
      blurb: "Four prompts. Skip anything you would rather not share.",
      prompts: [
        { key: "name", label: "What should we call you?", type: "text", placeholder: "Your name" },
        { key: "username", label: "Pick a username", type: "text", placeholder: "e.g. tide_watcher" },
        { key: "role", label: "Which describes you best?", type: "select", options: ["Student", "Diver", "Teacher", "Researcher", "Just curious"] },
        { key: "region", label: "Where is your nearest coast?", type: "text", placeholder: "e.g. Brighton, UK" }
      ]
    },
    {
      title: "Your ocean",
      blurb: "Four prompts about the water you know.",
      prompts: [
        { key: "habitat", label: "Which habitat interests you most?", type: "select", options: ["Coral reef", "Kelp forest", "Open ocean", "Intertidal", "Deep sea"] },
        { key: "species", label: "A marine species you would protect", type: "text", placeholder: "e.g. Green turtle" },
        { key: "experience", label: "How much time do you spend in the water?", type: "select", options: ["None yet", "Snorkelling", "Open water diver", "Freediver"] },
        { key: "visits", label: "How often do you visit the coast?", type: "select", options: ["Weekly", "Monthly", "A few times a year", "Not yet"] }
      ]
    },
    {
      title: "What you would protect",
      blurb: "The last four prompts — these shape what we show you.",
      prompts: [
        { key: "concern", label: "Which issue worries you most?", type: "select", options: ["Plastic pollution", "Overfishing", "Coral loss", "Ocean warming"] },
        { key: "action", label: "How would you like to help?", type: "select", options: ["Beach clean-up", "Donate", "Learn and share", "Volunteer"] },
        { key: "pledge", label: "One thing you will do this month", type: "text", placeholder: "e.g. Switch to reef-safe sunscreen" },
        { key: "content", label: "What should this site cover more of?", type: "select", options: ["Stories", "Gallery", "Shop", "Data and reports"] }
      ]
    }
  ];

  var allPrompts = steps.reduce(function (acc, s) { return acc.concat(s.prompts); }, []);
  var answers = {};
  var skippedSteps = [];
  var current = 0;

  var stepTitle = document.getElementById("step-title");
  var stepBlurb = document.getElementById("step-blurb");
  var stepButtons = document.querySelectorAll(".step");
  var backBtn = document.getElementById("back-btn");
  var nextBtn = document.getElementById("next-btn");
  var skipBtn = document.getElementById("skip-btn");
  var stepArea = document.getElementById("step-area");
  var finished = document.getElementById("finished");

  function renderPrompts() {
    var step = steps[current];
    stepTitle.textContent = "Step " + (current + 1) + " \u00b7 " + step.title;
    stepBlurb.textContent = step.blurb;

    promptArea.innerHTML = step.prompts.map(function (p) {
      var input;
      if (p.type === "select") {
        input = "<select id=\"p-" + p.key + "\" data-key=\"" + p.key + "\"><option value=\"\">Select an option</option>" +
          p.options.map(function (o) { return "<option>" + o + "</option>"; }).join("") + "</select>";
      } else {
        input = "<input id=\"p-" + p.key + "\" data-key=\"" + p.key + "\" type=\"text\" placeholder=\"" + p.placeholder + "\">";
      }
      return "<div class=\"field\"><label for=\"p-" + p.key + "\">" + p.label +
        "<span class=\"optional\">optional</span></label>" + input + "</div>";
    }).join("");

                                       
    step.prompts.forEach(function (p) {
      var el = document.getElementById("p-" + p.key);
      if (answers[p.key]) el.value = answers[p.key];
      el.addEventListener("input", function () {
        answers[p.key] = el.value;
        updateProfile();
      });
      el.addEventListener("change", function () {
        answers[p.key] = el.value;
        updateProfile();
      });
    });

    backBtn.disabled = current === 0;
    nextBtn.textContent = current === steps.length - 1 ? "Finish" : "Continue";
    updateSteps();
  }

  function updateSteps() {
    Array.prototype.forEach.call(stepButtons, function (btn, i) {
      var done = steps[i].prompts.every(function (p) { return answers[p.key]; });
      btn.classList.toggle("is-current", i === current && finished.hidden);
      btn.classList.toggle("is-done", done);
      btn.classList.toggle("is-skipped", skippedSteps.indexOf(i) !== -1 && !done);
    });
  }

  function updateProfile() {
    var answered = allPrompts.filter(function (p) { return answers[p.key]; });
    var pct = Math.round((answered.length / allPrompts.length) * 100);

    document.getElementById("pct").textContent = pct + "%";
    document.getElementById("progress-bar").style.width = pct + "%";
    document.getElementById("progress").setAttribute("aria-valuenow", pct);
    document.getElementById("progress-label").textContent =
      answered.length + " of " + allPrompts.length + " prompts answered";
    document.getElementById("card-name").textContent = answers.name || "Unnamed visitor";

    var output = document.getElementById("output");
    if (answered.length === 0) {
      output.innerHTML = '<p class="profile__empty">Answer the first prompt and your profile will begin to fill in here.</p>';
    } else {
      output.innerHTML = answered.map(function (p) {
        return "<div><dt>" + p.label + "</dt><dd>" + answers[p.key] + "</dd></div>";
      }).join("");
    }
    updateSteps();
  }

  function showStep(i) {
    current = i;
    finished.hidden = true;
    stepArea.hidden = false;
    renderPrompts();
    updateProfile();
  }

  function finish() {
    stepArea.hidden = true;
    finished.hidden = false;
    var answered = allPrompts.filter(function (p) { return answers[p.key]; }).length;
    document.getElementById("finished-summary").textContent =
      "You have answered " + answered + " of " + allPrompts.length +
      " prompts. Nothing was required \u2014 anything you skipped is still open below.";

    var box = document.getElementById("skipped-steps");
    if (skippedSteps.length === 0) {
      box.innerHTML = '<p style="font-size:13px;">No steps were skipped. You can still go back and change any answer.</p>';
    } else {
      box.innerHTML = "<p class=\"eyebrow\">Steps you skipped</p>" +
        skippedSteps.map(function (i) {
          return "<p><button class=\"btn\" type=\"button\" data-return=\"" + i + "\">Return to step " + (i + 1) + ": " + steps[i].title + "</button></p>";
        }).join("");
    }
    updateSteps();
  }

  nextBtn.addEventListener("click", function () {
    if (current === steps.length - 1) finish();
    else showStep(current + 1);
  });

  backBtn.addEventListener("click", function () {
    if (current > 0) showStep(current - 1);
  });

  skipBtn.addEventListener("click", function () {
    if (skippedSteps.indexOf(current) === -1) skippedSteps.push(current);
    if (current === steps.length - 1) finish();
    else showStep(current + 1);
  });

  Array.prototype.forEach.call(stepButtons, function (btn) {
    btn.addEventListener("click", function () {
      showStep(Number(btn.getAttribute("data-step")));
    });
  });

  finished.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-return]");
    if (btn) showStep(Number(btn.getAttribute("data-return")));
  });

  document.getElementById("restart-btn").addEventListener("click", function () {
    answers = {};
    skippedSteps = [];
    showStep(0);
  });

  showStep(0);
})();

                                                             
                                                      
                                                                
(function team() {
  var grid = document.getElementById("team-grid");
  if (!grid) return;

  var members = [
    {
      name: "Member 1",
      role: "Splash screen &amp; shop",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
      alt: "Portrait representing Member 1",
      summary: "Built the four-second splash entry with the site mission and loader, then the shop: product grid, options, basket and validated checkout.",
      tasks: ["Created the welcome screen and introduced the project", "Built the online shop, including product browsing, basket and checkout"]
    },
    {
      name: "Member 2",
      role: "Home page, template &amp; feedback",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      alt: "Portrait representing Member 2",
      summary: "Set the visual language of the site with a consistent design, navigation, home page and feedback form.",
      tasks: ["Designed the site's overall look and page layouts", "Created the home page and navigation", "Built the feedback form with preview and validation"]
    },
    {
      name: "Member 3",
      role: "Profile &amp; team",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
      alt: "Portrait representing Member 3",
      summary: "Designed the progressive profile — twelve prompts across three steps, skippable, with live completion feedback — and the team page over the background video.",
      tasks: ["Created an interactive profile builder with step-by-step questions", "Designed the team page and interactive member cards"]
    },
    {
      name: "Member 4",
      role: "Gallery &amp; sitemap",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
      alt: "Portrait representing Member 4",
      summary: "Built the interactive gallery with expandable detail views and colour/type customisation, and the accessible SVG sitemap with keyboard navigation.",
      tasks: ["Built an interactive gallery for exploring ocean imagery", "Created an accessible sitemap to help visitors find their way around"]
    }
  ];

  grid.innerHTML = members.map(function (m, i) {
    return [
      '<article class="member" tabindex="0" data-member="' + i + '">',
      '<img src="' + m.img + '" alt="' + m.alt + '" loading="lazy">',
      '<div class="member__overlay">',
      '<span class="member__number">' + ("0" + (i + 1)).slice(-2) + "</span>",
      '<p class="member__role">' + m.role + "</p>",
      '<h2 class="member__name">' + m.name + "</h2>",
      '<div class="member__details">',
      "<p>" + m.summary + "</p>",
      "<ul>" + m.tasks.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>",
      '<a href="../editors/member' + (i + 1) + '.html" target="_blank" rel="noopener">More about this contribution &#8599;</a>',
      "</div>",
      "</div>",
      '<button class="member__toggle" type="button" aria-expanded="false">Show details</button>',
      "</article>"
    ].join("");
  }).join("");

  grid.addEventListener("focusin", function (e) {
    var card = e.target.closest(".member");
    if (card && !e.target.closest(".member__toggle")) card.classList.add("is-open");
  });

  grid.addEventListener("focusout", function (e) {
    var card = e.target.closest(".member");
    if (!card || card.contains(e.relatedTarget)) return;
    var toggle = card.querySelector(".member__toggle");
    if (!toggle || toggle.getAttribute("aria-expanded") !== "true") {
      card.classList.remove("is-open");
    }
  });

  grid.addEventListener("click", function (e) {
    var btn = e.target.closest(".member__toggle");
    if (!btn) return;
    var card = btn.closest(".member");
    var open = card.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? "Hide details" : "Show details";
  });
})();
