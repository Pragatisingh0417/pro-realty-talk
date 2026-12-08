(function () {
  "use strict";
  var PHONE = "917905921080";
  var TEL = "tel:+917905921080";

  function wa(text) {
    window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  }
  function $(id) { return document.getElementById(id); }
  function params() { return new URLSearchParams(window.location.search); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function imageUrl(file) {
    return /^(https?:)?\/\//i.test(file) || file.indexOf("assets/") === 0 || file.charAt(0) === "/"
      ? file
      : IMG_BASE + file;
  }
  function imageAlt(p, index) {
    return p.imageAlts && p.imageAlts[index] ? p.imageAlts[index] : p.name + " photo " + (index + 1);
  }

  /* ---------- Shared: close mobile menu after choosing a link ---------- */
  document.querySelectorAll("#mobileNav a").forEach(function (a) {
    a.addEventListener("click", function () {
      var c = window.bootstrap && bootstrap.Collapse.getInstance($("mobileNav"));
      if (c) c.hide();
    });
  });

  /* ---------- Home: hero search goes to the properties page ---------- */
  var sf = $("searchForm");
  if (sf) {
    sf.addEventListener("submit", function (e) {
      e.preventDefault();
      var mode = (sf.querySelector('input[name="mode"]:checked') || {}).value || "buy";
      if (mode === "sell") { window.location.href = "contact.html?interest=sell"; return; }
      var q = new URLSearchParams();
      if (mode === "rent") q.set("mode", "rent");
      if ($("sType").value) q.set("type", $("sType").value);
      if ($("sLoc").value) q.set("location", $("sLoc").value);
      if ($("sBudget").value) q.set("budget", $("sBudget").value);
      window.location.href = "properties.html" + (q.toString() ? "?" + q.toString() : "");
    });
  }

  /* ---------- Enquiry forms (home, contact, property detail) send to WhatsApp ---------- */
  var ef = $("enquiryForm");
  if (ef) {
    var pre = params().get("interest");
    if (pre && $("cInterest")) { $("cInterest").value = pre === "sell" ? "Sell my property" : pre === "rent" ? "Rent a property" : "Buy a property"; }
    ef.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (id) { return $(id) ? $(id).value.trim() : ""; };
      var text = "Hi, I am " + v("cName") + " (" + v("cPhone") + ").";
      if (ef.dataset.property) text += " I am interested in " + ef.dataset.property + ".";
      if ($("cInterest")) text += " I want to " + $("cInterest").value.toLowerCase() + ".";
      if ($("cBudget")) text += " Budget: " + $("cBudget").value + ".";
      if (v("cMsg")) text += " " + v("cMsg");
      wa(text);
    });
  }

  /* ---------- Property cards ---------- */
  function meta(p) {
    return p.beds ? p.beds + " Beds · " + p.baths + " Baths · " + p.sqft.toLocaleString("en-IN") + " sq.ft" : p.type;
  }
  function card(p) {
    return '<div class="col-md-6 col-lg-4"><a class="listing" href="property.html?id=' + p.id + '">' +
      '<div class="ph-wrap"><div class="ph"><img src="' + esc(imageUrl(p.images[0])) + '" alt="' + esc(imageAlt(p, 0)) + '" loading="lazy"></div><span class="tag">' + esc(p.status || "For sale") + '</span></div>' +
      "<h3>" + esc(p.name) + '</h3><div class="loc">' + esc(p.short) + "</div>" +
      '<div class="row-meta"><span class="pr">' + esc(p.price) + '</span><span class="sm">' + esc(meta(p)) + "</span></div></a></div>";
  }

  var newProjectsGrid = $("newProjectsGrid");
  if (newProjectsGrid && typeof PROPERTIES !== "undefined") {
    newProjectsGrid.innerHTML = PROPERTIES.filter(function (p) { return p.featured; }).map(card).join("");
  }

  document.querySelectorAll(".project-video").forEach(function (card) {
    var video = card.querySelector("video");
    var playButton = card.querySelector(".project-video-play");
    var status = card.querySelector(".project-video-status");
    if (!video || !playButton || !status) return;

    playButton.addEventListener("click", function () {
      status.textContent = "";
      video.controls = true;
      playButton.hidden = true;
      card.classList.add("is-playing");
      var playback = video.play();
      if (playback && typeof playback.catch === "function") {
        playback.catch(function (error) {
          video.controls = false;
          playButton.hidden = false;
          card.classList.remove("is-playing");
          status.textContent = "This video could not start. Please try again.";
          if (error.name !== "NotAllowedError" && error.name !== "AbortError") {
            console.error("Project video playback failed:", error);
          }
        });
      }
    });

    video.addEventListener("ended", function () {
      video.controls = false;
      video.currentTime = 0;
      playButton.hidden = false;
      card.classList.remove("is-playing");
    });
  });

  function budgetOk(lakh, label) {
    if (!label) return true;
    if (lakh === null) return false;
    if (label.indexOf("Under") === 0) return lakh < 70;
    if (label.indexOf("and above") > 0) return lakh >= 100;
    return lakh >= 70 && lakh < 100;
  }

  /* ---------- Properties page ---------- */
  var grid = $("grid");
  if (grid && typeof PROPERTIES !== "undefined") {
    var P = params();
    if (P.get("mode") === "sell") { window.location.replace("contact.html?interest=sell"); return; }

    var fQ = $("fQ"), fType = $("fType"), fLoc = $("fLoc"), fBudget = $("fBudget"), fSort = $("fSort");
    fQ.value = P.get("q") || "";
    fType.value = P.get("type") || "";
    fLoc.value = P.get("location") || "";
    fBudget.value = P.get("budget") || "";
    fSort.value = P.get("sort") || "new";

    if (P.get("mode") === "rent") {
      $("modeNote").innerHTML = '<div class="notice mt-4">Our online listings are for sale. For rentals, call <a href="' + TEL + '">+91 79059 21080</a> or message us on WhatsApp and we will share what is available.</div>';
    }

    var apply = function () {
      var q = fQ.value.trim().toLowerCase();
      var list = PROPERTIES.filter(function (p) {
        var hay = (p.name + " " + p.address + " " + p.short).toLowerCase();
        if (q && hay.indexOf(q) === -1) return false;
        if (fType.value && p.type !== fType.value) return false;
        if (fLoc.value && hay.indexOf(fLoc.value.toLowerCase()) === -1) return false;
        return budgetOk(p.lakh, fBudget.value);
      });
      var s = fSort.value;
      list.sort(function (a, b) {
        if (s === "low" || s === "high") {
          var av = a.lakh === null ? Infinity : a.lakh, bv = b.lakh === null ? Infinity : b.lakh;
          if (av === Infinity && bv === Infinity) return 0;
          if (av === Infinity) return 1;
          if (bv === Infinity) return -1;
          return s === "low" ? av - bv : bv - av;
        }
        return b.id - a.id;
      });

      grid.innerHTML = list.map(card).join("");
      $("count").textContent = list.length + (list.length === 1 ? " property" : " properties");
      $("empty").classList.toggle("d-none", list.length !== 0);

      var title = (fType.value ? fType.value + "s" : "Properties") + " in " + (fLoc.value || "Lucknow");
      $("pageTitle").textContent = title;
      document.title = title + " | Pro Realty Talk";

      var q2 = new URLSearchParams();
      if (fQ.value.trim()) q2.set("q", fQ.value.trim());
      if (fType.value) q2.set("type", fType.value);
      if (fLoc.value) q2.set("location", fLoc.value);
      if (fBudget.value) q2.set("budget", fBudget.value);
      if (fSort.value !== "new") q2.set("sort", fSort.value);
      if (P.get("mode") === "rent") q2.set("mode", "rent");
      history.replaceState(null, "", "properties.html" + (q2.toString() ? "?" + q2.toString() : ""));
    };

    [fQ, fType, fLoc, fBudget, fSort].forEach(function (el) { el.addEventListener(el === fQ ? "input" : "change", apply); });
    $("filters").addEventListener("submit", function (e) { e.preventDefault(); });
    $("reset").addEventListener("click", function () {
      fQ.value = ""; fType.value = ""; fLoc.value = ""; fBudget.value = ""; fSort.value = "new"; apply();
    });
    apply();
  }

  /* ---------- Property detail page ---------- */
  var app = $("app");
  if (app && typeof PROPERTIES !== "undefined") {
    var id = parseInt(params().get("id"), 10);
    var p = PROPERTIES.filter(function (x) { return x.id === id; })[0];

    if (!p) {
      app.innerHTML = '<div class="empty"><h2 class="h1">We could not find that property</h2><p class="mx-auto">It may have been sold or the link is incorrect.</p><a class="btn btn-blue" href="properties.html">See all properties</a></div>';
    } else {
      document.title = p.name + " | Pro Realty Talk";

      var specs = p.beds
        ? '<div><strong>' + p.beds + "</strong><span>Bedrooms</span></div><div><strong>" + p.baths + "</strong><span>Bathrooms</span></div><div><strong>" + p.sqft.toLocaleString("en-IN") + "</strong><span>Sq.ft</span></div>"
        : "<div><strong>" + esc(p.type) + "</strong><span>Type</span></div><div><strong>" + esc(p.price) + "</strong><span>Rate</span></div>";

      var desc = p.description
        ? esc(p.description)
        : p.beds
          ? esc(p.name) + " is a " + p.beds + "-bedroom, " + p.baths + "-bathroom " + p.type.toLowerCase() + " of " + p.sqft.toLocaleString("en-IN") + " sq.ft at " + esc(p.address) + ". Ask us for the brochure, current availability and to book a site visit."
          : esc(p.name) + " is listed at " + esc(p.price) + " in " + esc(p.address) + ". Call or message us for sizes, current availability and a site visit.";

      var others = PROPERTIES.filter(function (x) { return x.id !== p.id; }).slice(0, 3).map(card).join("");
      var projectFacts = (p.projectFacts || []).map(function (fact) {
        return '<div class="project-fact"><dt>' + esc(fact.label) + '</dt><dd>' + esc(fact.value) + "</dd></div>";
      }).join("");
      var documents = (p.documents || []).map(function (doc) {
        return '<article class="property-document"><div><div class="document-label">' + esc(doc.label) + '</div><h3>' + esc(doc.title) + '</h3></div>' +
          '<div class="document-actions"><a class="btn btn-outline-blue" href="' + esc(doc.url) + '" target="_blank" rel="noopener noreferrer">View PDF</a>' +
          '<a class="btn btn-blue" href="' + esc(doc.url) + '" download>Download</a></div></article>';
      }).join("");
      var documentNote = p.documentNote ? '<p class="small text-muted mt-3 mb-0">' + esc(p.documentNote) + "</p>" : "";
      var documentRequests = p.documentRequest
        ? '<div class="document-actions mt-3"><a class="btn btn-outline-blue" href="https://wa.me/' + PHONE + '?text=' + encodeURIComponent("Hi, I am interested in " + p.name + ". Please share the latest brochure.") + '" target="_blank" rel="noopener noreferrer">Request brochure</a>' +
          '<a class="btn btn-blue" href="https://wa.me/' + PHONE + '?text=' + encodeURIComponent("Hi, I am interested in " + p.name + ". Please share the latest payment plan.") + '" target="_blank" rel="noopener noreferrer">Request payment plan</a></div>'
        : "";

      app.innerHTML =
        '<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="properties.html">Properties</a> / ' + esc(p.name) + "</nav>" +
        '<div class="row g-5"><div class="col-lg-8">' +
          '<section class="property-gallery" aria-labelledby="galleryTitle"><div class="kicker">Gallery</div><h2 class="h3 mb-2" id="galleryTitle">' + esc(p.name) + " images</h2>" +
          (p.galleryNote ? '<p class="gallery-note">' + esc(p.galleryNote) + "</p>" : "") +
          '<div class="gal-stage" id="stage"></div><div class="gal-thumbs" id="thumbs"></div></section>' +
          '<div class="mt-5"><div class="kicker">' + esc(p.status || "For sale") + " · " + esc(p.type) + "</div>" +
          '<h1 class="detail-title">' + esc(p.name) + "</h1>" +
          '<p class="mt-2"><i class="bi bi-geo-alt text-primary me-1"></i>' + esc(p.address) + "</p>" +
          '<div class="specs">' + specs + "</div>" +
          '<h2 class="h3 mb-3">About this property</h2><p>' + desc + "</p>" +
          (projectFacts ? '<section class="project-overview mt-5" aria-labelledby="project-overview-title"><h2 class="h3 mb-3" id="project-overview-title">Project overview</h2><dl class="project-facts">' + projectFacts + '</dl><p class="project-note">Project dates, plot availability, dimensions, RERA registration and pricing should be confirmed with the developer before booking.</p></section>' : "") +
          "</div>" +
        "</div>" +
        '<div class="col-lg-4"><aside class="enq" aria-label="Enquire about this property">' +
          '<div class="price-big">' + esc(p.price) + "</div>" +
          '<p class="mt-2 mb-4 small">Send your details and we will reply on WhatsApp or call you back.</p>' +
          '<form id="enquiryForm" data-property="' + esc(p.name + " (" + p.price + ")") + '">' +
            '<div class="field"><label for="cName">Your name</label><input class="form-control" id="cName" required autocomplete="name"></div>' +
            '<div class="field"><label for="cPhone">Phone number</label><input class="form-control" id="cPhone" type="tel" required autocomplete="tel"></div>' +
            '<div class="field"><label for="cMsg">Message</label><textarea class="form-control" id="cMsg" rows="2" placeholder="Preferred visit day and time"></textarea></div>' +
            '<button class="btn btn-blue w-100" type="submit"><i class="bi bi-whatsapp me-2"></i>Send on WhatsApp</button>' +
          "</form>" +
          '<a class="btn btn-outline-blue w-100 mt-2" href="' + TEL + '"><i class="bi bi-telephone me-2"></i>Call +91 79059 21080</a>' +
          (documents || p.documentRequest ? '<div class="property-documents mt-4"><h2 class="h4 mb-3">Brochure &amp; project documents</h2>' + documents + documentRequests + documentNote + '</div>' : "") +
        "</aside></div></div>" +
        '<div class="mt-6 pt-5"><div class="kicker">More to explore</div><h2 class="mb-4">Other properties</h2><div class="row g-5">' + others + "</div></div>";

      // Gallery
      var stage = $("stage"), thumbs = $("thumbs"), items = [];
      p.images.forEach(function (f, i) { items.push({ type: "img", src: imageUrl(f), alt: imageAlt(p, i) }); });
      if (p.video) items.push({ type: "video", src: p.video });

      var show = function (i) {
        var it = items[i];
        stage.innerHTML = it.type === "img"
          ? '<img src="' + esc(it.src) + '" alt="' + esc(it.alt) + '">'
          : '<video controls playsinline preload="metadata" src="' + it.src + '"></video>';
        thumbs.querySelectorAll(".gal-thumb").forEach(function (b, j) { b.classList.toggle("active", j === i); b.setAttribute("aria-pressed", j === i); });
      };
      items.forEach(function (it, i) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "gal-thumb";
        b.setAttribute("aria-label", it.type === "img" ? "Show " + it.alt : "Play video");
        b.innerHTML = it.type === "img" ? '<img src="' + esc(it.src) + '" alt="">' : '<img src="' + esc(imageUrl(p.images[0])) + '" alt=""><span class="play"><i class="bi bi-play-fill"></i></span>';
        b.addEventListener("click", function () { show(i); });
        thumbs.appendChild(b);
      });
      if (items.length < 2) thumbs.classList.add("d-none");
      show(0);

      // Re-bind the enquiry form that was just created
      var f2 = $("enquiryForm");
      f2.addEventListener("submit", function (e) {
        e.preventDefault();
        var text = "Hi, I am " + $("cName").value.trim() + " (" + $("cPhone").value.trim() + "). I am interested in " + f2.dataset.property + ". " + $("cMsg").value.trim();
        wa(text.trim());
      });
    }
  }
})();
