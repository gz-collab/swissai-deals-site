(function () {
  "use strict";
  var CFG = window.WISH_CONFIG || {};
  var API = (CFG.api || "").replace(/\/$/, "");
  var SHARE_URL = "https://swissai.deals/wish/";

  var T = {
    en: {
      title: "Make a wish for 2027 · SWISS.Ai",
      greet: function (n) { return n ? "Welcome, " + n : "Welcome"; },
      headline: "Make a wish for 2027",
      intro: "Thank you for being part of our 2026. Your trust, your questions and the projects we worked on together meant a great deal to us. Before the year ends, we would love to hear one wish for your business in 2027, and offer a small idea in return.",
      cue: "Make your wish",
      question: "What is one thing you wish your business had more of in 2027?",
      hint: "Pick a wish or write your own.",
      label: "Your wish",
      placeholder: "Your wish for 2027…",
      submit: "Create my 2027 card",
      working: "Writing your card…",
      empty: "Please pick a wish or write one first.",
      cardTitle: "Your 2027 card",
      cardNote: "Keep it, or share it with someone who might like it.",
      kicker: "My wish for 2027",
      ideaLabel: "A practical idea",
      festive: "Merry Christmas and a Happy New Year 2027",
      download: "Download as image",
      copyLink: "Copy share link",
      copyText: "Copy text",
      again: "Make another wish",
      copied: "Copied.",
      copyFail: "Copying didn't work here. You can select the text instead.",
      downloaded: "Your card has been downloaded.",
      globeTitle: "The snow globe of wishes",
      globeText: "Wishes from businesses across Switzerland and beyond, floating together. Yours joins them, anonymously.",
      shareTitle: "Share this page",
      shareText: "Know someone who would enjoy making a wish for 2027?",
      nativeShare: "Share…",
      copyPage: "Copy link",
      shareMsg: "Make a wish for 2027: a small New Year greeting from SWISS.Ai.",
      close: "Merry Christmas and a Happy New Year 2027 — Gregor Zebic and the SWISS.Ai team",
      cta: "Let's talk in January",
      step: function (n) { return "Step " + n + " of 3"; },
      st1: "Pick or write a wish", st2: "Get your 2027 card", st3: "Share and see the globe",
      ready: "Step 2 of 3 · Your card is ready",
      heroCta: "Make your wish",
      toGlobe: "Next: see the snow globe of wishes ↓",
      toShare: "Share this page ↓",
      ownLabel: "Or write your own wish",
      privacy: "Privacy: SWISS.Ai (AI Powerhouse Swiss AG, Zug) stores your wish, the idea on your card, the language, the time and, if your link contains them, your first name and recipient code, for this seasonal campaign and to improve our work. Your wish may appear anonymously in the snow globe. IP addresses are kept only as salted hashes to limit misuse.",
      privacy2: "You can ask for deletion at any time via", privacyLink: "Privacy Policy", privacyHref: "https://swiss.ai/privacy",
    },
    de: {
      title: "Wünschen Sie sich etwas für 2027 · SWISS.Ai",
      greet: function (n) { return n ? "Willkommen, " + n : "Willkommen"; },
      headline: "Wünschen Sie sich etwas für 2027",
      intro: "Vielen Dank, dass Sie 2026 an unserer Seite waren. Ihr Vertrauen, Ihre Fragen und die gemeinsamen Projekte haben uns viel bedeutet. Bevor das Jahr zu Ende geht, würden wir gerne einen Wunsch für Ihr Unternehmen im Jahr 2027 hören und Ihnen als kleines Dankeschön eine Idee mitgeben.",
      cue: "Wünschen Sie sich etwas",
      question: "Was wünschen Sie Ihrem Unternehmen für 2027 am meisten?",
      hint: "Wählen Sie einen Wunsch oder schreiben Sie Ihren eigenen.",
      label: "Ihr Wunsch",
      placeholder: "Ihr Wunsch für 2027…",
      submit: "Meine 2027-Karte erstellen",
      working: "Ihre Karte wird erstellt…",
      empty: "Bitte wählen Sie zuerst einen Wunsch oder schreiben Sie einen.",
      cardTitle: "Ihre 2027-Karte",
      cardNote: "Behalten Sie sie, oder teilen Sie sie mit jemandem, dem sie gefallen könnte.",
      kicker: "Mein Wunsch für 2027",
      ideaLabel: "Eine praktische Idee",
      festive: "Frohe Weihnachten und ein glückliches neues Jahr 2027",
      download: "Als Bild herunterladen",
      copyLink: "Link zum Teilen kopieren",
      copyText: "Text kopieren",
      again: "Noch einen Wunsch äussern",
      copied: "Kopiert.",
      copyFail: "Kopieren hat hier nicht funktioniert. Sie können den Text stattdessen markieren.",
      downloaded: "Ihre Karte wurde heruntergeladen.",
      globeTitle: "Die Schneekugel der Wünsche",
      globeText: "Wünsche von Unternehmen aus der Schweiz und darüber hinaus, die gemeinsam schweben. Ihrer gesellt sich anonym dazu.",
      shareTitle: "Diese Seite teilen",
      shareText: "Kennen Sie jemanden, der sich gerne etwas für 2027 wünschen würde?",
      nativeShare: "Teilen…",
      copyPage: "Link kopieren",
      shareMsg: "Wünschen Sie sich etwas für 2027: ein kleiner Neujahrsgruss von SWISS.Ai.",
      close: "Frohe Weihnachten und ein glückliches neues Jahr 2027 — Gregor Zebic und das SWISS.Ai Team",
      cta: "Lassen Sie uns im Januar sprechen",
      step: function (n) { return "Schritt " + n + " von 3"; },
      st1: "Wunsch wählen oder schreiben", st2: "Ihre 2027-Karte erhalten", st3: "Teilen und Schneekugel ansehen",
      ready: "Schritt 2 von 3 · Ihre Karte ist bereit",
      heroCta: "Wünschen Sie sich etwas",
      toGlobe: "Weiter: die Schneekugel der Wünsche ansehen ↓",
      toShare: "Diese Seite teilen ↓",
      ownLabel: "Oder schreiben Sie Ihren eigenen Wunsch",
      privacy: "Datenschutz: SWISS.Ai (AI Powerhouse Swiss AG, Zug) speichert Ihren Wunsch, die Idee auf Ihrer Karte, die Sprache, den Zeitpunkt und, falls Ihr Link sie enthält, Ihren Vornamen und Empfängercode für diese saisonale Aktion und zur Verbesserung unserer Arbeit. Ihr Wunsch kann anonym in der Schneekugel erscheinen. IP-Adressen werden nur als gesalzene Hashwerte gespeichert, um Missbrauch zu begrenzen.",
      privacy2: "Sie können jederzeit die Löschung verlangen über", privacyLink: "Datenschutzerklärung", privacyHref: "https://swiss.ai/de/datenschutz",
    }
  };

  // Wish templates (one tap fills the box, editable)
  var TEMPLATES = [
    { id: "time", en: "More time for my customers instead of admin", de: "Mehr Zeit für meine Kunden statt für Administration", cat: "time" },
    { id: "bookings_sleep", en: "Bookings that come in while I sleep", de: "Buchungen, die eingehen, während ich schlafe", cat: "bookings" },
    { id: "invoices", en: "Invoices that write themselves", de: "Rechnungen, die sich von selbst schreiben", cat: "invoices" },
    { id: "answers", en: "Answers to customer questions in seconds", de: "Antworten auf Kundenfragen in Sekunden", cat: "answers" },
    { id: "numbers", en: "One clear view of all my numbers", de: "Ein klarer Überblick über alle meine Zahlen", cat: "data" },
    { id: "team", en: "A team that spends its time on what matters", de: "Ein Team, das seine Zeit für das Wesentliche einsetzt", cat: "team" },
    { id: "emails", en: "Fewer emails, more decisions", de: "Weniger E-Mails, mehr Entscheidungen", cat: "email" },
    { id: "quotes", en: "Quotes out the same day", de: "Offerten, die noch am selben Tag rausgehen", cat: "quotes" },
    { id: "planning", en: "A schedule that plans itself around my team", de: "Ein Einsatzplan, der sich nach meinem Team richtet", cat: "planning" },
    { id: "growth", en: "More of the right customers finding us", de: "Mehr passende Kunden, die uns finden", cat: "growth" }
  ];

  // Client-side idea mapping (fallback when the AI service is unavailable)
  var IDEAS = {
    time: { en: "Let an assistant collect incoming requests, sort them and prepare the routine replies and forms. You review and approve, and spend the saved time with customers.", de: "Lassen Sie einen Assistenten eingehende Anfragen sammeln, sortieren und Routineantworten und Formulare vorbereiten. Sie prüfen und geben frei und verbringen die gewonnene Zeit mit Ihren Kunden." },
    bookings: { en: "An online booking assistant can answer availability questions and confirm appointments around the clock, and send reminders automatically. You see the confirmed bookings in the morning.", de: "Ein Online-Buchungsassistent kann rund um die Uhr Fragen zur Verfügbarkeit beantworten, Termine bestätigen und automatisch Erinnerungen senden. Am Morgen sehen Sie die bestätigten Buchungen." },
    invoices: { en: "Invoices can be created automatically from orders, timesheets or completed jobs, checked against your rules and prepared for sending. You only look at the exceptions.", de: "Rechnungen können automatisch aus Aufträgen, Stundenrapporten oder abgeschlossenen Arbeiten erstellt, nach Ihren Regeln geprüft und zum Versand vorbereitet werden. Sie kümmern sich nur um die Ausnahmen." },
    answers: { en: "An assistant trained on your own information can draft accurate answers to common customer questions in seconds, by email, chat or phone transcript. Your team handles the questions that need a person.", de: "Ein Assistent, der mit Ihren eigenen Informationen arbeitet, kann Antworten auf häufige Kundenfragen in Sekunden vorbereiten, per E-Mail, Chat oder Telefonprotokoll. Ihr Team übernimmt die Fragen, die einen Menschen brauchen." },
    data: { en: "Connect your sales, finance and operations data to one simple dashboard that updates itself. A short weekly summary in plain words tells you what changed and what needs attention.", de: "Verbinden Sie Ihre Verkaufs-, Finanz- und Betriebsdaten in einem einfachen Dashboard, das sich selbst aktualisiert. Eine kurze wöchentliche Zusammenfassung in klaren Worten zeigt Ihnen, was sich verändert hat und wo Handlungsbedarf besteht." },
    team: { en: "Hand recurring tasks such as data entry, summaries and status reports to an assistant. Your team gets time back for customers, quality and the work only people can do.", de: "Übergeben Sie wiederkehrende Aufgaben wie Dateneingabe, Zusammenfassungen und Statusberichte an einen Assistenten. Ihr Team gewinnt Zeit für Kunden, Qualität und die Arbeit, die nur Menschen leisten können." },
    email: { en: "An assistant can sort your inbox, summarise long threads and prepare reply drafts with the decision you need to make at the top. You decide faster and write less.", de: "Ein Assistent kann Ihren Posteingang sortieren, lange Verläufe zusammenfassen und Antwortentwürfe vorbereiten, mit der nötigen Entscheidung zuoberst. Sie entscheiden schneller und schreiben weniger." },
    quotes: { en: "From a short request, an assistant can prepare a quote draft using your prices and templates, ready for you to check. Most quotes can then go out the same day.", de: "Aus einer kurzen Anfrage kann ein Assistent mit Ihren Preisen und Vorlagen einen Offertentwurf erstellen, bereit zur Prüfung. So können die meisten Offerten noch am selben Tag rausgehen." },
    planning: { en: "A planning assistant can suggest schedules based on availability, skills and travel time, and adjust them when something changes. Your team sees the plan on their phones.", de: "Ein Planungsassistent kann Einsatzpläne nach Verfügbarkeit, Fähigkeiten und Wegzeiten vorschlagen und anpassen, wenn sich etwas ändert. Ihr Team sieht den Plan auf dem Smartphone." },
    growth: { en: "An assistant can help you describe clearly who you serve and keep your website, profiles and follow-ups up to date, so the right customers find you and hear back quickly.", de: "Ein Assistent kann Ihnen helfen, klar zu beschreiben, für wen Sie da sind, und Ihre Website, Profile und Nachfassaktionen aktuell zu halten, damit die richtigen Kunden Sie finden und schnell eine Antwort erhalten." },
    documents: { en: "Documents such as contracts, delivery notes and forms can be read automatically, with the key details entered into your systems. Your team checks instead of typing.", de: "Dokumente wie Verträge, Lieferscheine und Formulare können automatisch gelesen und die wichtigsten Angaben in Ihre Systeme übertragen werden. Ihr Team prüft, statt abzutippen." },
    generic: { en: "Start with one task that repeats every week and takes time without adding much value. An AI assistant can prepare that work, and your team reviews and approves the result.", de: "Beginnen Sie mit einer Aufgabe, die sich jede Woche wiederholt und Zeit kostet, ohne viel Mehrwert zu schaffen. Ein KI-Assistent kann diese Arbeit vorbereiten, und Ihr Team prüft und gibt das Ergebnis frei." }
  };
  var KEYWORDS = [
    ["bookings", ["book", "appointment", "reservation", "sleep", "buchung", "termin", "reserv", "schlafe"]],
    ["invoices", ["invoice", "billing", "payment", "accounting", "rechnung", "buchhaltung", "zahlung"]],
    ["quotes", ["quote", "offer", "proposal", "offerte", "angebot"]],
    ["answers", ["answer", "question", "response", "support", "reply", "antwort", "frage", "kundendienst"]],
    ["data", ["number", "data", "overview", "report", "dashboard", "figure", "zahl", "daten", "überblick", "überblick", "bericht", "kennzahl"]],
    ["team", ["team", "staff", "employee", "colleague", "mitarbeit", "personal"]],
    ["email", ["email", "e-mail", "mail", "inbox", "decision", "posteingang", "entscheidung"]],
    ["planning", ["schedule", "plan", "shift", "roster", "einsatzplan", "schicht", "planung"]],
    ["growth", ["customer", "client", "lead", "sale", "growth", "find", "kunde", "kund", "auftrag", "wachstum", "umsatz"]],
    ["documents", ["document", "paper", "contract", "form", "dokument", "papier", "vertrag", "formular"]],
    ["time", ["time", "admin", "routine", "zeit", "administration", "büro"]]
  ];

  var STARTER = [
    { en: "More time for my customers", de: "Mehr Zeit für meine Kunden" },
    { en: "Bookings that come in overnight", de: "Buchungen, die über Nacht eingehen" },
    { en: "Invoices without typing", de: "Rechnungen ohne Abtippen" },
    { en: "Faster answers to customers", de: "Schnellere Antworten an Kunden" },
    { en: "One clear view of all my numbers", de: "Ein klarer Überblick über alle Zahlen" },
    { en: "A happier, calmer team", de: "Ein zufriedeneres, gelasseneres Team" },
    { en: "Fewer emails in the inbox", de: "Weniger E-Mails im Posteingang" },
    { en: "Quotes out the same day", de: "Offerten noch am selben Tag" },
    { en: "Less paperwork", de: "Weniger Papierkram" },
    { en: "A schedule that fits everyone", de: "Ein Plan, der für alle passt" },
    { en: "More returning customers", de: "Mehr Stammkunden" },
    { en: "Clearer processes", de: "Klarere Abläufe" },
    { en: "Time for new ideas", de: "Zeit für neue Ideen" },
    { en: "Fewer errors in orders", de: "Weniger Fehler bei Bestellungen" },
    { en: "Reminders that send themselves", de: "Erinnerungen, die sich selbst versenden" },
    { en: "Better follow-ups", de: "Besseres Nachfassen" },
    { en: "Calm Mondays", de: "Ruhige Montage" },
    { en: "More time with family", de: "Mehr Zeit mit der Familie" },
    { en: "Documents found in seconds", de: "Dokumente in Sekunden finden" },
    { en: "A website that answers questions", de: "Eine Website, die Fragen beantwortet" }
  ];

  var $ = function (id) { return document.getElementById(id); };
  var qs = new URLSearchParams(location.search);
  var lang = "en";
  var name = cleanName(qs.get("name") || "");
  var code = (qs.get("c") || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 32);
  var chosenTemplate = "custom";
  var templateFilledText = "";
  var current = null; // { wish, idea, category }
  var globeWishes = [];

  function cleanName(s) {
    s = s.replace(/[^\p{L}\p{M} '\-]/gu, "").trim().slice(0, 30);
    if (!s) return "";
    return s.charAt(0).toLocaleUpperCase() + s.slice(1);
  }
  function t() { return T[lang]; }

  function detectLang() {
    var l = (qs.get("lang") || "").toLowerCase();
    if (l === "de" || l === "en") return l;
    return (navigator.language || "").toLowerCase().indexOf("de") === 0 ? "de" : "en";
  }

  function applyLang() {
    var s = t();
    document.documentElement.lang = lang;
    document.title = s.title;
    $("greeting").textContent = s.greet(name);
    $("t-headline").textContent = s.headline;
    $("t-intro").textContent = s.intro;
    $("t-cue").textContent = s.cue;
    $("t-question").textContent = s.question;
    $("t-hint").textContent = s.hint;
    $("t-label").textContent = s.label;
    $("wishText").placeholder = s.placeholder;
    $("submitWish").textContent = s.submit;
    $("t-card-title").textContent = s.cardTitle;
    $("t-card-note").textContent = s.cardNote;
    $("c-kicker").textContent = s.kicker;
    $("c-idea-label").textContent = s.ideaLabel;
    $("c-festive").textContent = s.festive;
    $("downloadCard").textContent = s.download;
    $("copyCardLink").textContent = s.copyLink;
    $("copyCardText").textContent = s.copyText;
    $("again").textContent = s.again;
    $("t-globe-title").textContent = s.globeTitle;
    $("t-globe-text").textContent = s.globeText;
    $("t-share-title").textContent = s.shareTitle;
    $("t-share-text").textContent = s.shareText;
    $("nativeShare").textContent = s.nativeShare;
    $("copyPageLink").textContent = s.copyPage;
    $("t-close").textContent = s.close;
    $("t-cta").textContent = s.cta;
    $("t-privacy").textContent = s.privacy;
    $("t-privacy2").textContent = s.privacy2;
    $("privacyLink").textContent = s.privacyLink; $("privacyLink").href = s.privacyHref;
    ["st1", "st2", "st3"].forEach(function (k) { $(k).textContent = s[k]; $(k.replace("st", "how")).textContent = s[k]; });
    $("tag1").textContent = s.step(1); $("tag2").textContent = s.ready; $("tag3").textContent = s.step(3);
    $("heroCta").textContent = s.heroCta; $("stickyBtn").textContent = s.heroCta;
    $("toGlobe").textContent = s.toGlobe; $("toShare").textContent = s.toShare;
    $("t-label").textContent = s.ownLabel;
    $("steps").setAttribute("aria-label", lang === "de" ? "Schritte" : "Steps");
    document.querySelectorAll(".lang button").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (chosenTemplate !== "custom" && $("wishText").value === templateFilledText) {
      var tp0 = TEMPLATES.filter(function (x) { return x.id === chosenTemplate; })[0];
      if (tp0) { $("wishText").value = tp0[lang]; templateFilledText = tp0[lang]; updateCounter(); }
    }
    renderTemplates();
    if (current) { $("c-festive").textContent = s.festive; requestAnimationFrame(fitCard); }
    renderGlobe();
    setupShareLinks();
  }

  function renderTemplates() {
    var box = $("templates");
    box.innerHTML = "";
    TEMPLATES.forEach(function (tp) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip" + (chosenTemplate === tp.id ? " on" : "");
      b.textContent = tp[lang]; b.setAttribute("data-id", tp.id);
      b.addEventListener("click", function () {
        $("wishText").value = tp[lang];
        templateFilledText = tp[lang];
        chosenTemplate = tp.id;
        updateCounter();
        renderTemplates();
        $("wishText").focus();
      });
      box.appendChild(b);
    });
  }

  function updateCounter() { $("counter").textContent = $("wishText").value.length + " / 200"; }

  function classify(text, templateId) {
    if (templateId && templateId !== "custom") {
      var tp = TEMPLATES.filter(function (x) { return x.id === templateId; })[0];
      if (tp) return tp.cat;
    }
    var low = text.toLowerCase();
    for (var i = 0; i < KEYWORDS.length; i++) {
      for (var j = 0; j < KEYWORDS[i][1].length; j++) if (low.indexOf(KEYWORDS[i][1][j]) !== -1) return KEYWORDS[i][0];
    }
    return "generic";
  }

  function localIdea(text, templateId) {
    var cat = classify(text, templateId);
    return { idea: (IDEAS[cat] || IDEAS.generic)[lang], category: cat, source: "local" };
  }

  function apiPost(path, body) {
    return fetch(API + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { j._status = r.status; return j; }); });
  }
  function withTimeout(p, ms) {
    return new Promise(function (resolve, reject) {
      var to = setTimeout(function () { reject(new Error("timeout")); }, ms);
      p.then(function (v) { clearTimeout(to); resolve(v); }, function (e) { clearTimeout(to); reject(e); });
    });
  }

  function submitWish() {
    var text = $("wishText").value.replace(/\s+/g, " ").trim().slice(0, 200);
    if (!text) { $("wishStatus").textContent = t().empty; $("wishText").focus(); return; }
    var edited = chosenTemplate !== "custom" && text !== templateFilledText;
    if (edited) chosenTemplate = "custom-edited:" + chosenTemplate;
    var btn = $("submitWish"); btn.disabled = true; btn.classList.add("loading"); btn.setAttribute("aria-busy", "true");
    var label = btn.textContent; btn.textContent = t().working;
    $("wishStatus").textContent = t().working;
    var fallback = localIdea(text, edited ? "custom" : chosenTemplate);
    var got = Promise.resolve(fallback);
    if (API) {
      got = withTimeout(apiPost("/api/idea", { wish: text, lang: lang }), 9000).then(function (j) {
        if (j && j.idea) return { idea: String(j.idea).slice(0, 400), category: j.category || fallback.category, source: "ai" };
        return fallback;
      }).catch(function () { return fallback; });
    }
    got.then(function (res) {
      current = { wish: text, idea: res.idea, category: res.category, source: res.source };
      $("c-wish").textContent = "“" + text + "”";
      if (lang === "de") $("c-wish").textContent = "«" + text + "»";
      $("c-idea").textContent = res.idea;
      requestAnimationFrame(fitCard);
      $("result").hidden = false;
      $("wishStatus").textContent = "";
      btn.disabled = false; btn.classList.remove("loading"); btn.removeAttribute("aria-busy"); btn.textContent = t().submit;
      addMineToGlobe(text);
      submitted = true; document.body.classList.add("submitted");
      setStep(2);
      updateSticky();
      goTo($("result"));
      if (API) {
        apiPost("/api/wishes", { wish: text, lang: lang, template: chosenTemplate, category: res.category, idea: res.idea, idea_source: res.source, name: name, c: code })
          .then(function (j) { if (j && j.globe) loadGlobe(); }).catch(function () {});
      } else {
        try { var k = "wish_local"; var arr = JSON.parse(localStorage.getItem(k) || "[]"); arr.push({ wish: text, lang: lang, template: chosenTemplate, ts: new Date().toISOString() }); localStorage.setItem(k, JSON.stringify(arr.slice(-50))); } catch (e) {}
      }
    });
  }

  // Globe
  function loadGlobe() {
    if (!API) { globeWishes = STARTER.slice(); renderGlobe(); return; }
    fetch(API + "/api/globe").then(function (r) { return r.json(); }).then(function (j) {
      var list = (j && j.wishes) || [];
      globeWishes = list.map(function (w) { return { text: w.text, lang: w.lang }; }).concat(STARTER).slice(0, 40);
      renderGlobe();
    }).catch(function () { globeWishes = STARTER.slice(); renderGlobe(); });
  }
  var mine = null;
  function addMineToGlobe(text) { mine = text; renderGlobe(); }
  function renderGlobe() {
    var box = $("globeWishes");
    box.innerHTML = "";
    var items = [];
    if (mine) items.push({ text: mine, mine: true });
    (globeWishes.length ? globeWishes : STARTER).forEach(function (w) { items.push({ text: w.text || w[lang] || w.en }); });
    items = items.slice(0, 14);
    var lanes = [8, 30, 52, 74];
    items.forEach(function (it, i) {
      var d = document.createElement("div");
      d.className = "gw" + (it.mine ? " mine" : "");
      d.textContent = it.text;
      var lane = lanes[i % lanes.length];
      d.style.left = (22 + (i % 3) * 6) + "%";
      var dur = 16 + (i % 5) * 3;
      d.style.animationDuration = dur + "s";
      d.style.animationDelay = (-(i * dur) / items.length) + "s";
      box.appendChild(d);
    });
  }

  // Card download (PNG 1080x1350)
  function loadImg(src) { return new Promise(function (res, rej) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = rej; im.src = src; }); }
  function wrap(ctx, text, maxW) {
    var words = text.split(" "), lines = [], line = "";
    words.forEach(function (w) {
      var test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }
  function drawCard() {
    var W = 1080, H = 1350;
    var cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    var ctx = cv.getContext("2d");
    return Promise.all([loadImg("assets/card-bg.jpg"), loadImg("assets/logo-white.png")]).then(function (imgs) {
      var bg = imgs[0], logo = imgs[1];
      var s = Math.max(W / bg.width, H / bg.height);
      ctx.drawImage(bg, (W - bg.width * s) / 2, (H - bg.height * s) / 2, bg.width * s, bg.height * s);
      var lw = 300, lh = lw * logo.height / logo.width;
      ctx.drawImage(logo, (W - lw) / 2, 120, lw, lh);
      ctx.textAlign = "center";
      var serif = '"Cormorant Garamond", "Palatino Linotype", Palatino, Georgia, serif';
      var sans = '-apple-system, "Segoe UI", Inter, Helvetica, Arial, sans-serif';
      ctx.fillStyle = "#c9d2e3"; ctx.font = "500 26px " + sans;
      ctx.fillText(t().kicker.toUpperCase(), W / 2, 300);
      var wish = $("c-wish").textContent;
      var size = wish.length > 90 ? 52 : wish.length > 50 ? 60 : 70;
      ctx.fillStyle = "#fff"; ctx.font = "500 " + size + "px " + serif;
      var wl = wrap(ctx, wish, 800), y = 380;
      wl.forEach(function (l) { ctx.fillText(l, W / 2, y); y += size * 1.2; });
      y += 20; ctx.fillStyle = "#ee3638"; ctx.fillRect(W / 2 - 40, y, 80, 3); y += 70;
      ctx.fillStyle = "#c9d2e3"; ctx.font = "500 24px " + sans;
      ctx.fillText(t().ideaLabel.toUpperCase(), W / 2, y); y += 56;
      ctx.fillStyle = "#e6eaf2"; ctx.font = "400 34px " + sans;
      wrap(ctx, current.idea, 820).forEach(function (l) { ctx.fillText(l, W / 2, y); y += 50; });
      ctx.fillStyle = "#fff"; ctx.font = "italic 500 40px " + serif;
      ctx.fillText(t().festive, W / 2, 1170);
      return cv;
    });
  }
  function downloadCard() {
    if (!current) return;
    drawCard().then(function (cv) {
      cv.toBlob(function (blob) {
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = "SWISS.Ai-wish-2027.png";
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
        $("cardStatus").textContent = t().downloaded;
      }, "image/png");
    });
  }

  function copy(text, statusEl) {
    var done = function () { statusEl.textContent = t().copied; };
    var fail = function () { statusEl.textContent = t().copyFail; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text) ? done() : fail(); });
    else fallbackCopy(text) ? done() : fail();
  }
  function fallbackCopy(text) {
    try { var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); var ok = document.execCommand("copy"); ta.remove(); return ok; } catch (e) { return false; }
  }
  function cardShareUrl() {
    if (!current) return SHARE_URL;
    var p = new URLSearchParams(); p.set("w", current.wish); if (lang === "de") p.set("lang", "de");
    return SHARE_URL + "?" + p.toString();
  }
  function cardText() {
    if (!current) return "";
    return t().kicker + ": " + current.wish + "\n\n" + t().ideaLabel + ": " + current.idea + "\n\n" + t().festive + " · SWISS.Ai\n" + cardShareUrl();
  }

  function setupShareLinks() {
    var u = encodeURIComponent(SHARE_URL), m = encodeURIComponent(t().shareMsg);
    $("shareLinkedIn").href = "https://www.linkedin.com/sharing/share-offsite/?url=" + u;
    $("shareX").href = "https://x.com/intent/post?url=" + u + "&text=" + m;
    $("shareFacebook").href = "https://www.facebook.com/sharer/sharer.php?u=" + u;
    $("shareWhatsApp").href = "https://wa.me/?text=" + m + "%20" + u;
  }

  // Shared wish link (?w=) shows that card again
  function restoreShared() {
    var w = (qs.get("w") || "").replace(/\s+/g, " ").trim().slice(0, 200);
    if (!w) return;
    $("wishText").value = w; updateCounter();
    submitWish();
  }

  // Light snowfall layer on top
  function snowfall() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cv = $("snow"), ctx = cv.getContext("2d"), flakes = [], W, H;
    function resize() { W = cv.width = window.innerWidth; H = cv.height = window.innerHeight; }
    resize(); window.addEventListener("resize", resize);
    var n = Math.min(70, Math.floor(window.innerWidth / 18));
    for (var i = 0; i < n; i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: 0.6 + Math.random() * 1.8, s: 0.3 + Math.random() * 0.8, d: Math.random() * Math.PI * 2, o: 0.25 + Math.random() * 0.45 });
    function tick() {
      ctx.clearRect(0, 0, W, H);
      flakes.forEach(function (f) {
        f.y += f.s; f.d += 0.01; f.x += Math.sin(f.d) * 0.3;
        if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
        ctx.beginPath(); ctx.fillStyle = "rgba(255,255,255," + f.o + ")"; ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      });
      requestAnimationFrame(tick);
    }
    tick();
  }

  // Keep the card text inside the card: shrink the idea (then the wish) until it fits above the festive line
  function fitCard() {
    var card = $("card"), idea = $("c-idea"), wish = $("c-wish");
    idea.style.fontSize = ""; wish.style.fontSize = "";
    var limit = function () { return $("c-festive").getBoundingClientRect().top - 10; };
    var size = parseFloat(getComputedStyle(idea).fontSize);
    while (idea.getBoundingClientRect().bottom > limit() && size > 9) { size -= 0.5; idea.style.fontSize = size + "px"; }
    var ws = parseFloat(getComputedStyle(wish).fontSize);
    while (idea.getBoundingClientRect().bottom > limit() && ws > 14) { ws -= 1; wish.style.fontSize = ws + "px"; }
  }
  var fitTimer;
  window.addEventListener("resize", function () { clearTimeout(fitTimer); fitTimer = setTimeout(function () { if (current) fitCard(); }, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (current) fitCard(); });

  // Guided flow
  var submitted = false;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function goTo(el) {
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    setTimeout(function () { try { el.focus({ preventScroll: true }); } catch (e) {} }, reduceMotion ? 0 : 650);
  }
  function setStep(n) {
    document.body.classList.remove("step-1", "step-2", "step-3");
    document.body.classList.add("step-" + n);
    document.querySelectorAll(".steps li").forEach(function (li) {
      var k = +li.getAttribute("data-step");
      li.classList.toggle("current", k === n);
      li.classList.toggle("done", k < n);
      li.classList.toggle("locked", k > 1 && !submitted);
      li.querySelector("button").setAttribute("aria-current", k === n ? "step" : "false");
    });
  }
  function stepTarget(n) {
    if (n === 1) return $("wish");
    if (n === 2) return submitted ? $("result") : null;
    return submitted ? $("globeSection") : null;
  }
  document.querySelectorAll(".steps li").forEach(function (li) {
    li.querySelector("button").addEventListener("click", function () {
      var el = stepTarget(+li.getAttribute("data-step"));
      if (el) { goTo(el); if (el === $("wish")) setTimeout(function () { $("wishText").focus({ preventScroll: true }); }, 700); }
    });
  });
  function toWish(e) {
    if (e) e.preventDefault();
    goTo($("wish"));
    setTimeout(function () { $("wishText").focus({ preventScroll: true }); }, reduceMotion ? 0 : 700);
  }
  $("heroCta").addEventListener("click", toWish);
  $("cue").addEventListener("click", toWish);
  $("stickyBtn").addEventListener("click", toWish);
  $("toGlobe").addEventListener("click", function (e) { e.preventDefault(); setStep(3); goTo($("globeSection")); });
  $("toShare").addEventListener("click", function (e) { e.preventDefault(); goTo($("share")); });

  // Sticky CTA on small screens: visible while the wish panel is below the fold and no wish is submitted yet
  var sticky = $("stickyCta");
  function updateSticky() {
    var small = window.innerWidth <= 1023;
    if (!small || submitted) { sticky.hidden = true; return; }
    var fr = document.querySelector("footer").getBoundingClientRect();
    sticky.hidden = fr.top < window.innerHeight;
  }
  window.addEventListener("scroll", updateSticky, { passive: true });
  window.addEventListener("resize", updateSticky);

  // Highlight the step in view
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        if (id === "hero") setStep(submitted ? 2 : 1);
        else if (id === "result") setStep(2);
        else if (id === "globeSection" || id === "share") setStep(submitted ? 3 : 1);
      });
    }, { rootMargin: "-40% 0px -50% 0px" });
    ["hero", "result", "globeSection", "share"].forEach(function (id) { io.observe($(id)); });
  }

  // Events
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { lang = b.getAttribute("data-lang"); applyLang(); });
  });
  $("wishText").addEventListener("input", function () {
    updateCounter();
    if (chosenTemplate !== "custom" && $("wishText").value !== templateFilledText) { /* marked on submit */ }
  });
  $("wishText").addEventListener("keydown", function (e) { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) submitWish(); });
  $("submitWish").addEventListener("click", submitWish);
  $("downloadCard").addEventListener("click", downloadCard);
  $("copyCardLink").addEventListener("click", function () { copy(cardShareUrl(), $("cardStatus")); });
  $("copyCardText").addEventListener("click", function () { copy(cardText(), $("cardStatus")); });
  $("again").addEventListener("click", function () { $("wishText").value = ""; chosenTemplate = "custom"; templateFilledText = ""; updateCounter(); renderTemplates(); submitted = false; document.body.classList.remove("submitted"); updateSticky(); setStep(1); goTo($("wish")); setTimeout(function () { $("wishText").focus({ preventScroll: true }); }, 700); });
  $("copyPageLink").addEventListener("click", function () { copy(SHARE_URL, $("shareStatus")); });
  if (navigator.share) {
    $("nativeShare").hidden = false;
    $("nativeShare").addEventListener("click", function () { navigator.share({ title: t().title, text: t().shareMsg, url: SHARE_URL }).catch(function () {}); });
  }
  var v = $("heroVideo");
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.removeAttribute("autoplay"); v.pause(); }
  v.addEventListener("error", function () { v.style.display = "none"; });

  lang = detectLang();
  applyLang();
  updateCounter();
  loadGlobe();
  snowfall();
  setStep(1);
  updateSticky();
  restoreShared();
})();
