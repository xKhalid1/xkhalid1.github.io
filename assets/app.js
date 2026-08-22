/* ============================================================
   KAL-25 · Flight Plan CV — interactions
   1) Bilingual EN/AR engine   2) Journey flight-path
   3) Hero parallax + telemetry   4) Pothole Patrol canvas demo
   No dependencies. Degrades gracefully.
   ============================================================ */
(function () {
  "use strict";

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- 1. I18N ---------------- */
  var I18N = {
    en: {
      "a11y.skip": "Skip to flight plan",
      "nav.flight": "Flight Plan", "nav.systems": "Systems", "nav.missions": "Missions",
      "nav.sim": "Demo", "nav.contact": "Contact", "nav.cv": "CV ↓",
      "hero.eyebrow": "UAV SOFTWARE · ROBOTICS · COMPUTER VISION — RIYADH, SAUDI ARABIA",
      "hero.name": "Khalid Alomar",
      "hero.sub": "Computer Science graduate flying autonomous missions with PX4, MAVSDK, ROS 2 & Gazebo — building the software that lets drones inspect roads, detect defects, and come home.",
      "hero.cta_plan": "View Flight Plan", "hero.cta_cv": "Download CV", "hero.scroll": "SCROLL ▾",
      "journ.kicker": "// FLIGHT PLAN", "journ.title": "The Journey So Far",
      "journ.sub": "Every career is a route. Mine has waypoints — follow the drone down the line.",
      "wp1.tag": "TAKEOFF", "wp1.title": "Bachelor of Computer Science",
      "wp1.meta": "2019 – 2025 · Qassim University",
      "wp1.body": "Built the foundations: algorithms, databases, networks and software engineering — graduated June 2025.",
      "wp2.tag": "GRAD PROJECT", "wp2.title": "AI Quranic Verses Translation",
      "wp2.meta": "2025 · Graduation Project",
      "wp2.body": "OCR + machine learning to extract and translate Quranic verses from images, with a Flutter app for capture and results.",
      "wp3.tag": "GROUND SCHOOL", "wp3.title": "Certifications", "wp3.meta": "2024 – 2025 · SDAIA · Udemy",
      "wp3.body": "Fundamentals of AI (SDAIA), Full-Stack Web Development bootcamp (SDAIA), Android & Kotlin masterclass — breadth before flight.",
      "wp4.tag": "FIRST SORTIE", "wp4.title": "Software Developer Trainee",
      "wp4.meta": "Sep 2025 – Mar 2026 · Qassim University",
      "wp4.body": "Built multi-step web forms and approval workflows that automated data collection and cut manual handling.",
      "wp5.tag": "FLIGHT SCHOOL", "wp5.title": "Unmanned Systems Technologies Bootcamp",
      "wp5.meta": "May – Aug 2026 · Tuwaiq Academy",
      "wp5.body": "Autonomous drone software: ROS 2 nodes with QoS, Gazebo worlds, PX4/MAVSDK waypoint missions, flight-log analysis, SITL → HITL validation.",
      "wp6.tag": "● CURRENT MISSION", "wp6.title": "Autonomous Road Inspection — Pothole Detection",
      "wp6.meta": "2026 · Bootcamp Capstone",
      "wp6.body": "The drone flies a waypoint route over a road and captures frames; a YOLO detector flags potholes. Dataset assembled and annotated by me; pipeline validated end-to-end in SITL/HITL. Code is public.",
      "wp7.tag": "NEXT DESTINATION", "wp7.title": "Your team?",
      "wp7.body": "Seeking UAV operations, robotics software, and defense/security roles across Saudi Arabia. This is where you come in.",
      "wp7.cta": "Establish contact",
      "sys.kicker": "// SYSTEMS CHECK", "sys.title": "Payload & Avionics",
      "sys.sub": "The stacks I fly with — grouped like mission modules.",
      "mod1.t": "Flight Stack", "mod1.d": "The full autonomous loop — from launch files to landing logic.",
      "mod2.t": "Software", "mod2.d": "Languages and tooling I build with every day.",
      "mod3.t": "Perception & AI", "mod3.d": "Turning aerial frames into structured inspection data.",
      "mod4.t": "Ops & Web", "mod4.d": "The supporting systems: automation, forms, documentation.",
      "mis.kicker": "// MISSION DOSSIERS", "mis.title": "Selected Missions",
      "mis.sub": "Two builds that show the full loop: plan → fly → sense → report.",
      "m1.status": "DEMO VALIDATED", "m1.name": "Autonomous Road Inspection — Pothole Detection",
      "m1.obj": "Fly an autonomous waypoint survey over road infrastructure, detect potholes from captured frames, and log a repeatable inspection record.",
      "m1.b1": "Assembled & annotated a drone-captured road-frame dataset for object detection.",
      "m1.b2": "Trained a YOLO detector to localize potholes from aerial imagery.",
      "m1.b3": "Integrated detection into the mission pipeline (ROS 2).",
      "m1.b4": "Validated end-to-end via SITL and HITL demos.", "m1.demo": "Run live demo",
      "m2.status": "SHIPPED", "m2.name": "AI Quranic Verses Meaning Translation",
      "m2.obj": "Graduation project — extract Quranic verses from images with OCR and machine learning, then translate their meanings inside a Flutter app.",
      "m2.b1": "OCR pipeline with easyOCR for verse extraction.",
      "m2.b2": "ML classification + external translation API integration.",
      "m2.b3": "Flutter interface for image input and results display.",
      "sim.kicker": "// INTERACTIVE", "sim.title": "Pothole Patrol — Live Demo",
      "sim.sub": "A 60-second taste of my capstone loop: fly the route, scan the road, flag every defect. The real system runs headless in Gazebo with PX4 + ROS 2 — this one runs in your browser.",
      "sim.defects": "DEFECTS", "sim.dist": "DISTANCE",
      "sim.start": "START MISSION", "sim.pause": "RESUME", "sim.restart": "FLY AGAIN",
      "sim.ready": "MISSION READY",
      "sim.ready_body": "Scan the road from above. Fly close to each defect to flag it.",
      "sim.paused_title": "MISSION PAUSED", "sim.paused_body": "The drone is holding position.",
      "sim.done_title": "MISSION COMPLETE",
      "sim.done_body": "All defects logged. That's the job: systematic coverage, honest data.",
      "sim.hint": "MOVE: MOUSE / TOUCH / WASD / ARROWS",
      "sim.note": "EDUCATIONAL MINI-SIM INSPIRED BY MY CAPSTONE — NOT THE ACTUAL PIPELINE.",
      "sim.reduced_body": "Motion is reduced by your system settings — press start to fly manually.",
      "con.kicker": "// UPLINK", "con.title": "Establish Contact",
      "con.sub": "Open to UAV operations, robotics software, and defense/security roles — Riyadh and beyond.",
      "con.email_label": "EMAIL", "con.copy": "COPY", "con.copied": "COPIED ✓",
      "con.phone_label": "PHONE", "con.location_label": "LOCATION",
      "con.location_value": "Riyadh, Saudi Arabia", "con.links_label": "LINKS",
      "con.cv_btn": "Download CV (PDF)",
      "foot.l1": "KAL-25 · STATIC SITE — NO TRACKERS, NO LOGIN, NO COOKIES.",
      "foot.l2": "HAND-BUILT WITH HTML / CSS / JS · © 2026 KHALID ALOMAR"
    },
    ar: {
      "a11y.skip": "انتقل إلى خطة الطيران",
      "nav.flight": "خطة الطيران", "nav.systems": "الأنظمة", "nav.missions": "المهمات",
      "nav.sim": "تجربة حية", "nav.contact": "تواصل", "nav.cv": "السيرة ↓",
      "hero.eyebrow": "برمجيات الطائرات المسيّرة · الروبوتات · الرؤية الحاسوبية — الرياض، السعودية",
      "hero.name": "خالد العُمَر",
      "hero.sub": "خريج علوم حاسب، أبني مهام طيران ذاتية التحكم باستخدام PX4 وMAVSDK وROS 2 وGazebo — أطوّر برمجيات تتيح للطائرات المسيّرة فحص الطرق وكشف العيوب والعودة بأمان.",
      "hero.cta_plan": "استعرض خطة الطيران", "hero.cta_cv": "حمّل السيرة الذاتية", "hero.scroll": "مرّر ▾",
      "journ.kicker": "// خطة الطيران", "journ.title": "الرحلة حتى الآن",
      "journ.sub": "كل مسيرة مهنية هي خط طيران، وهذه محطاتي على الخريطة — تابع الطائرة على الخط.",
      "wp1.tag": "الإقلاع", "wp1.title": "بكالوريوس علوم الحاسب",
      "wp1.meta": "2019 – 2025 · جامعة القصيم",
      "wp1.body": "بناء الأساسات: الخوارزميات، قواعد البيانات، الشبكات، وهندسة البرمجيات — وتخرّجت في يونيو 2025.",
      "wp2.tag": "مشروع التخرج", "wp2.title": "الترجمة الذكية لمعاني الآيات القرآنية",
      "wp2.meta": "2025 · مشروع التخرج",
      "wp2.body": "OCR وتعلّم آلي لاستخراج الآيات القرآنية من الصور وترجمتها، مع تطبيق Flutter للتصوير وعرض النتائج.",
      "wp3.tag": "التأهيل الأساسي", "wp3.title": "الشهادات والدورات", "wp3.meta": "2024 – 2025 · سدايا · Udemy",
      "wp3.body": "أساسيات الذكاء الاصطناعي (سدايا)، معسكر تطوير الويب المتكامل (سدايا)، وماستر أندرويد وكوتلن — اتساعٌ قبل الإقلاع.",
      "wp4.tag": "أول مهمة عمل", "wp4.title": "متدرب تطوير برمجيات",
      "wp4.meta": "سبتمبر 2025 – مارس 2026 · جامعة القصيم",
      "wp4.body": "بناء نماذج ويب متعددة الخطوات وسير عمل للموافقات، لأتمتة جمع البيانات وتقليل المعالجة اليدوية.",
      "wp5.tag": "التأهيل الجوي", "wp5.title": "معسكر تقنيات الأنظمة غير المأهولة",
      "wp5.meta": "مايو – أغسطس 2026 · أكاديمية طويق",
      "wp5.body": "برمجيات الطائرات المسيّرة الذاتية: عقد ROS 2 مع QoS، بناء بيئات Gazebo، مهام جوية عبر نقاط المسار باستخدام PX4 وMAVSDK، تحليل سجلات الطيران، والتحقق عبر SITL وHITL.",
      "wp6.tag": "● المهمة الحالية", "wp6.title": "الفحص الجوي الذاتي للطرق — كشف الحفر",
      "wp6.meta": "2026 · مشروع تخرج المعسكر",
      "wp6.body": "تطير الطائرة مساراً محدداً فوق الطريق وتلتقط الإطارات، وكاشف YOLO يحدد الحفر تلقائياً. جهّزت وسمّيت مجموعة البيانات بنفسي، وتحققت من المهمة كاملة عبر SITL وHITL. الكود منشور للعامة.",
      "wp7.tag": "الوجهة التالية", "wp7.title": "فريقك؟",
      "wp7.body": "أبحث عن فرص في تشغيل الطائرات المسيّرة، وبرمجيات الروبوتات، وتقنيات الدفاع والأمن في المملكة — وقد يكون فريقكم هو المحطة القادمة.",
      "wp7.cta": "لنبدأ التواصل",
      "sys.kicker": "// فحص الأنظمة",       "sys.title": "الحمولة وأنظمة الطيران",
      "sys.sub": "التقنيات التي أعتمد عليها في كل مهمة — مجمّعة كوحدات.",
      "mod1.t": "منظومة الطيران", "mod1.d": "الحلقة الذاتية الكاملة — من ملفات الإطلاق إلى منطق الهبوط.",
      "mod2.t": "البرمجيات", "mod2.d": "اللغات والأدوات التي أبني بها كل يوم.",
      "mod3.t": "الإدراك والذكاء الاصطناعي", "mod3.d": "تحويل الإطارات الجوية إلى بيانات فحص منظمة.",
      "mod4.t": "العمليات والويب", "mod4.d": "الأنظمة المساندة: الأتمتة، النماذج، والتوثيق.",
      "mis.kicker": "// سجلات المهمات", "mis.title": "مهمات مختارة",
      "mis.sub": "مشروعان يوضحان الحلقة الكاملة: خطِّط، ثم حلِّق، ثم استشعِر، ثم أبلِغ.",
      "m1.status": "تم التحقق", "m1.name": "الفحص الجوي الذاتي للطرق — كشف الحفر",
      "m1.obj": "تنفيذ مسح جوي ذاتي عبر نقاط مسار محددة فوق البنية التحتية للطرق، وكشف الحفر من الإطارات الملتقطة، وتوثيق سجل فحص قابل للتكرار.",
      "m1.b1": "تجهيز ووسم مجموعة بيانات من إطارات طرق ملتقطة جواً لكشف الأجسام.",
      "m1.b2": "تدريب كاشف YOLO لتحديد مواقع الحفر من الصور الجوية.",
      "m1.b3": "دمج الكشف في خط سير المهمة (ROS 2).",
      "m1.b4": "التحقق الشامل عبر محاكاتي SITL وHITL.", "m1.demo": "جرّب العرض الحي",
      "m2.status": "منجز", "m2.name": "الترجمة الذكية لمعاني الآيات القرآنية",
      "m2.obj": "مشروع التخرج — استخراج الآيات القرآنية من الصور عبر OCR وتعلّم آلي، ثم ترجمة معانيها داخل تطبيق Flutter.",
      "m2.b1": "خط معالجة OCR باستخدام easyOCR لاستخراج الآيات.",
      "m2.b2": "تصنيف بتقنيات تعلم آلي + دمج واجهات ترجمة خارجية.",
      "m2.b3": "واجهة Flutter لإدخال الصور وعرض النتائج.",
      "sim.kicker": "// تفاعلي", "sim.title": "دورية الحفر — عرض حي",
      "sim.sub": "لمحة خلال دقيقة عن فكرة مشروع تخرجي: طيّر المسار، افحص الطريق، وحدّد كل عيب. النسخة الحقيقية تعمل في بيئة Gazebo مع PX4 وROS 2 — وهذه تعمل في متصفحك مباشرة.",
      "sim.defects": "العيوب", "sim.dist": "المسافة",
      "sim.start": "ابدأ المهمة", "sim.pause": "استئناف", "sim.restart": "طيران مجدد",
      "sim.ready": "المهمة جاهزة",
      "sim.ready_body": "افحص الطريق من الجو. اقترب من كل عيب لتحديده.",
      "sim.paused_title": "المهمة متوقفة مؤقتاً", "sim.paused_body": "الطائرة تحافظ على موقعها.",
      "sim.done_title": "اكتملت المهمة",
      "sim.done_body": "رُصدت جميع العيوب. هذه هي المهمة: تغطية منهجية وبيانات صادقة.",
      "sim.hint": "التحرك: الفأرة / اللمس / WASD / الأسهم",
      "sim.note": "محاكاة مصغّرة تعليمية مستوحاة من مشروعي — ليست النظام الفعلي.",
      "sim.reduced_body": "الحركة مخفّضة حسب إعدادات نظامك — اضغط زر البدء للطيران يدوياً.",
      "con.kicker": "// للتواصل", "con.title": "تواصل معي",
      "con.sub": "متاح لفرص في تشغيل الطائرات المسيّرة، وبرمجيات الروبوتات، وتقنيات الدفاع والأمن — في الرياض وعبر مناطق المملكة.",
      "con.email_label": "البريد الإلكتروني", "con.copy": "انسخ", "con.copied": "تم النسخ ✓",
      "con.phone_label": "الجوال", "con.location_label": "الموقع",
      "con.location_value": "الرياض، المملكة العربية السعودية", "con.links_label": "الروابط",
      "con.cv_btn": "حمّل السيرة الذاتية (PDF)",
      "foot.l1": "كال-25 · موقع ثابت — بدون تتبع أو تسجيل دخول أو كوكيز.",
      "foot.l2": "مبني يدوياً باستخدام HTML / CSS / JS · © 2026 خالد العُمَر"
    }
  };

  var htmlEl = document.documentElement;
  var langBtn = $("#langToggle");
  var currentLang = "en";

  function applyLang(lang) {
    currentLang = lang;
    var dict = I18N[lang];
    htmlEl.setAttribute("lang", lang);
    htmlEl.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] != null) el.textContent = dict[k];
    });
    langBtn.textContent = lang === "ar" ? "EN" : "عربي";
    try { localStorage.setItem("kal25_lang", lang); } catch (e) {}
    if (window.SimTextBridge) window.SimTextBridge();
  }

  var saved = null;
  try { saved = localStorage.getItem("kal25_lang"); } catch (e) {}
  var navLang = (navigator.language || "").toLowerCase();
  applyLang(saved || (navLang.indexOf("ar") === 0 ? "ar" : "en"));

  langBtn.addEventListener("click", function () {
    applyLang(currentLang === "ar" ? "en" : "ar");
  });

  /* ---------------- 2. NAV ---------------- */
  var menuBtn = $("#menuBtn"), mobileNav = $("#mobileNav");
  menuBtn.addEventListener("click", function () {
    var open = mobileNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $$("a", mobileNav).forEach(function (a) {
    a.addEventListener("click", function () {
      mobileNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  var sections = ["journey", "systems", "missions", "simulator", "contact"]
    .map(function (id) { return document.getElementById(id); }).filter(Boolean);

  function markActive() {
    var pos = window.scrollY + window.innerHeight * 0.35, best = null;
    sections.forEach(function (s) { if (s.offsetTop <= pos) best = s; });
    $$(".nav a").forEach(function (a) {
      a.classList.toggle("active", !!best && a.getAttribute("href") === "#" + best.id);
    });
  }

  /* ---------------- 3. HERO ---------------- */
  var stage = $("#droneStage");
  if (stage && !REDUCED && window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
    var tx = 0, ty = 0, cx = 0, cy = 0, rafOn = false;
    window.addEventListener("pointermove", function (e) {
      tx = (e.clientX / window.innerWidth - 0.5) * 14;
      ty = (e.clientY / window.innerHeight - 0.5) * 10;
      if (!rafOn) { rafOn = true; requestAnimationFrame(stepParallax); }
    }, { passive: true });
    function stepParallax() {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      stage.style.transform = "translate(" + cx.toFixed(1) + "px," + cy.toFixed(1) +
        "px) rotate(" + (cx * 0.18).toFixed(2) + "deg)";
      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) requestAnimationFrame(stepParallax);
      else rafOn = false;
    }
  }

  var tAlt = $("#tAlt"), tBat = $("#tBat");
  if (tAlt && !REDUCED) {
    setInterval(function () {
      if (document.hidden) return;
      tAlt.textContent = 505 + Math.floor(Math.random() * 15);
      var b = parseInt(tBat.textContent, 10) - 1;
      tBat.textContent = (b < 87 ? 98 : b) + "%";
    }, 2400);
  }

  /* ---------------- 4. JOURNEY PATH ---------------- */
  var track = $("#journeyTrack"), pathBase = $("#pathBase"),
      pathLive = $("#pathLive"), pathDrone = $("#pathDrone");

  function buildPath() {
    if (!track || !pathBase) return;
    var tRect = track.getBoundingClientRect();
    var pts = $$(".wp-dot", track).map(function (d) {
      var r = d.getBoundingClientRect();
      return { x: r.left - tRect.left + r.width / 2, y: r.top - tRect.top + r.height / 2 };
    });
    if (pts.length < 2) return;
    var bow = Math.min(56, tRect.width * 0.055);
    var d = "M" + pts[0].x.toFixed(1) + " " + pts[0].y.toFixed(1);
    for (var i = 1; i < pts.length; i++) {
      var p0 = pts[i - 1], p1 = pts[i];
      var my = (p0.y + p1.y) / 2;
      var off = (i % 2 ? 1 : -1) * bow;
      d += " C" + (p0.x + off).toFixed(1) + " " + my.toFixed(1) + " " +
           (p1.x + off).toFixed(1) + " " + my.toFixed(1) + " " +
            p1.x.toFixed(1) + " " + p1.y.toFixed(1);
    }
    pathBase.setAttribute("d", d);
    pathLive.setAttribute("d", d);
    var len = pathLive.getTotalLength();
    pathLive.style.strokeDasharray = String(len);
    pathLive.style.strokeDashoffset = String(len);
    journeyLen = len;
    updateJourney();
  }

  var journeyLen = 0, ticking = false;

  function updateJourney() {
    if (!track || !journeyLen) return;
    var rect = track.getBoundingClientRect();
    var focus = window.innerHeight * 0.55;
    var p = clamp((focus - rect.top) / rect.height, 0, 1);
    pathLive.style.strokeDashoffset = String(journeyLen * (1 - p));
    var pt = pathLive.getPointAtLength(journeyLen * p);
    pathDrone.setAttribute("transform", "translate(" + pt.x.toFixed(1) + "," + pt.y.toFixed(1) + ")");
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(function () { updateJourney(); markActive(); ticking = false; });
    }
  }, { passive: true });

  var resizeT;
  window.addEventListener("resize", function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(buildPath, 180);
  });

  // Waypoint activation
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-active", "reached");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.35 });
    $$(".wp").forEach(function (w) { io.observe(w); });
  } else {
    $$(".wp").forEach(function (w) { w.classList.add("is-active", "reached"); });
  }

  // Build once fonts/layout settle, and again on load
  setTimeout(buildPath, 60);
  window.addEventListener("load", buildPath);

  /* ---------------- 5. COPY EMAIL ---------------- */
  var copyBtn = $("#copyEmail");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var done = function () {
        copyBtn.textContent = I18N[currentLang]["con.copied"];
        setTimeout(function () { copyBtn.textContent = I18N[currentLang]["con.copy"]; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText("khalidalomar25@gmail.com").then(done, done);
      } else {
        var ta = document.createElement("textarea");
        ta.value = "khalidalomar25@gmail.com";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
        done();
      }
    });
  }

  /* ---------------- 6. POTHOLE PATROL ---------------- */
  var canvas = $("#simCanvas");
  if (canvas && canvas.getContext) {

    var ctx = canvas.getContext("2d");
    var overlay = $("#simOverlay"), ovTitle = $("#simOverlayTitle"),
        ovBody = $("#simOverlayBody"), simBtn = $("#simBtn"),
        scoreEl = $("#simScore"), distEl = $("#simDist");

    var W = 0, H = 0, DPR = 1;
    var state = "idle";               // idle | running | paused | done
    var drone = { x: 0, y: 0, tx: 0, ty: 0, vx: 0 };
    var potholes = [], effects = [], keys = {};
    var score = 0, distM = 0, speed = 150, spawnT = 0, lastTs = 0, rafId = null;
    var MISSION_M = 2000;

    var T = function (k) { return I18N[currentLang][k] || k; };

    window.SimTextBridge = function () {
      if (state === "idle") { ovTitle.textContent = T("sim.ready"); ovBody.textContent = T("sim.ready_body"); simBtn.textContent = T("sim.start"); }
      if (state === "paused") { ovTitle.textContent = T("sim.paused_title"); ovBody.textContent = T("sim.paused_body"); simBtn.textContent = T("sim.pause"); }
      if (state === "done") { ovTitle.textContent = T("sim.done_title"); ovBody.textContent = T("sim.done_body"); simBtn.textContent = T("sim.restart"); }
    };

    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      if (state === "idle") drawStatic();
    }

    function roadBounds() {
      var rw = Math.max(200, W * 0.52);
      return { l: (W - rw) / 2, r: (W + rw) / 2, w: rw };
    }

    function reset() {
      score = 0; distM = 0; speed = 150; spawnT = 0;
      potholes = []; effects = [];
      drone.x = W / 2; drone.y = H * 0.72; drone.tx = drone.x; drone.ty = drone.y; drone.vx = 0;
      scoreEl.textContent = "00"; distEl.textContent = "0000";
    }

    function spawnPothole() {
      var rb = roadBounds();
      var pad = 26;
      potholes.push({
        x: rb.l + pad + Math.random() * (rb.w - pad * 2),
        y: -24,
        r: 9 + Math.random() * 8,
        seed: Math.random() * 6.28,
        det: false
      });
    }

    function update(dt) {
      distM += speed * dt * 0.28;
      speed = Math.min(240, 150 + distM / 30);
      var rb = roadBounds();

      // keyboard steering
      var kx = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      var ky = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
      if (kx || ky) {
        drone.tx = clamp(drone.tx + kx * 340 * dt, 14, W - 14);
        drone.ty = clamp(drone.ty + ky * 300 * dt, H * 0.28, H - 20);
      }
      var px = drone.x;
      drone.x += (drone.tx - drone.x) * Math.min(1, dt * 7);
      drone.y += (drone.ty - drone.y) * Math.min(1, dt * 7);
      drone.vx = (drone.x - px) / Math.max(dt, 0.001);

      spawnT -= dt;
      if (spawnT <= 0) { spawnPothole(); spawnT = clamp(0.85 - distM / 9000, 0.34, 0.85); }

      for (var i = potholes.length - 1; i >= 0; i--) {
        var ph = potholes[i];
        ph.y += speed * dt;
        if (!ph.det) {
          var dx = ph.x - drone.x, dy = ph.y - drone.y;
          if (dx * dx + dy * dy < 48 * 48) {
            ph.det = true; score++;
            scoreEl.textContent = (score < 10 ? "0" : "") + score;
            effects.push({ x: ph.x, y: ph.y, t: 0 });
          }
        }
        if (ph.y > H + 30) potholes.splice(i, 1);
      }
      for (var j = effects.length - 1; j >= 0; j--) {
        effects[j].t += dt;
        if (effects[j].t > 0.7) effects.splice(j, 1);
      }

      distEl.textContent = ("0000" + Math.floor(distM)).slice(-4);
      if (distM >= MISSION_M) finish();
    }

    function drawRoad() {
      var rb = roadBounds();
      ctx.fillStyle = "#0c1322";                    // desert night
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#151d30";                    // asphalt
      ctx.fillRect(rb.l, 0, rb.w, H);
      ctx.strokeStyle = "#2a3854"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(rb.l, 0); ctx.lineTo(rb.l, H);
      ctx.moveTo(rb.r, 0); ctx.lineTo(rb.r, H); ctx.stroke();
      // moving lane dashes
      var off = (distM * 1.6) % 64;
      ctx.strokeStyle = "#43537a"; ctx.lineWidth = 4;
      for (var y = -64 + off; y < H + 64; y += 64) {
        ctx.beginPath(); ctx.moveTo(W / 2, y); ctx.lineTo(W / 2, y + 30); ctx.stroke();
      }
      // shoulder texture
      ctx.fillStyle = "rgba(126,168,255,0.05)";
      for (var sy = (distM * 1.1) % 90 - 90; sy < H; sy += 90) {
        ctx.fillRect(rb.l - 26, sy, 4, 44);
        ctx.fillRect(rb.r + 22, sy + 40, 4, 44);
      }
    }

    function drawPothole(ph) {
      ctx.save();
      ctx.translate(ph.x, ph.y);
      ctx.rotate(ph.seed);
      ctx.fillStyle = "#04070d";
      ctx.beginPath();
      ctx.ellipse(0, 0, ph.r, ph.r * 0.72, 0, 0, 6.283);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,122,110,0.35)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, ph.r + 2, ph.r * 0.72 + 2, 0, 0, 6.283);
      ctx.stroke();
      ctx.restore();
      if (ph.det) {
        var s = ph.r + 8;
        ctx.strokeStyle = "#ffb454"; ctx.lineWidth = 1.6;
        // corner brackets
        [[-s,-s,1,1],[s,-s,-1,1],[-s,s,1,-1],[s,s,-1,-1]].forEach(function (c) {
          ctx.beginPath();
          ctx.moveTo(ph.x + c[0], ph.y + c[1] + c[3] * 7);
          ctx.lineTo(ph.x + c[0], ph.y + c[1]);
          ctx.lineTo(ph.x + c[0] + c[2] * 7, ph.y + c[1]);
          ctx.stroke();
        });
        ctx.fillStyle = "#ffb454";
        ctx.font = "10px ui-monospace, Consolas, monospace";
        var conf = (0.86 + (ph.seed % 0.13)).toFixed(2);
        ctx.fillText("POTHOLE " + conf, ph.x + s + 4, ph.y - s + 2);
      }
    }

    function drawDrone() {
      var tilt = clamp(drone.vx / 900, -0.3, 0.3);
      ctx.save();
      ctx.translate(drone.x, drone.y);
      ctx.rotate(tilt);
      ctx.strokeStyle = "rgba(83,224,196,0.5)";
      ctx.lineWidth = 1.4;
      [[-13,-9],[13,-9],[-13,9],[13,9]].forEach(function (p) {
        ctx.beginPath(); ctx.arc(p[0], p[1], 6.5, 0, 6.283); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(p[0]*0.45, p[1]*0.45); ctx.lineTo(p[0], p[1]); ctx.stroke();
      });
      ctx.fillStyle = "#101b30";
      ctx.strokeStyle = "#53e0c4"; ctx.lineWidth = 2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(-10, -8, 20, 16, 5);
      else ctx.rect(-10, -8, 20, 16);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffb454";
      ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, 6.283); ctx.fill();
      // scan radius
      ctx.strokeStyle = "rgba(83,224,196,0.22)";
      ctx.setLineDash([4, 6]);
      ctx.beginPath(); ctx.arc(0, 0, 48, 0, 6.283); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    function drawEffects() {
      effects.forEach(function (ef) {
        var k = ef.t / 0.7;
        ctx.strokeStyle = "rgba(83,224,196," + (1 - k).toFixed(2) + ")";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(ef.x, ef.y, 10 + k * 34, 0, 6.283); ctx.stroke();
      });
    }

    function render() {
      drawRoad();
      potholes.forEach(drawPothole);
      drawEffects();
      drawDrone();
      // progress bar
      var pw = W * 0.5, px0 = (W - pw) / 2, py = H - 12;
      ctx.fillStyle = "rgba(126,168,255,0.18)";
      ctx.fillRect(px0, py, pw, 4);
      ctx.fillStyle = "#53e0c4";
      ctx.fillRect(px0, py, pw * clamp(distM / MISSION_M, 0, 1), 4);
    }

    function drawStatic() {
      reset();
      drawRoad();
      [{ x: W * 0.42, y: H * 0.3, r: 13 }, { x: W * 0.58, y: H * 0.52, r: 10 }, { x: W * 0.47, y: H * 0.74, r: 15 }]
        .forEach(function (ph) { ph.det = true; ph.seed = 1; drawPothole(ph); });
      drone.x = W / 2; drone.y = H * 0.62; drone.vx = 0;
      drawDrone();
    }

    function loop(ts) {
      rafId = null;
      if (state !== "running") return;
      var dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
      lastTs = ts;
      update(dt);
      render();
      if (state === "running") rafId = requestAnimationFrame(loop);
    }

    function showOverlay(titleKey, bodyKey, btnKey) {
      ovTitle.textContent = T(titleKey);
      ovBody.textContent = T(bodyKey);
      simBtn.textContent = T(btnKey);
      overlay.classList.remove("hidden");
    }

    function start() {
      reset();
      state = "running";
      overlay.classList.add("hidden");
      lastTs = performance.now();
      if (!rafId) rafId = requestAnimationFrame(loop);
    }

    function pause(auto) {
      if (state !== "running") return;
      state = "paused";
      showOverlay("sim.paused_title", "sim.paused_body", "sim.pause");
    }

    function finish() {
      state = "done";
      showOverlay("sim.done_title", "sim.done_body", "sim.restart");
    }

    simBtn.addEventListener("click", function () {
      if (state === "idle" || state === "done") start();
      else if (state === "paused") {
        state = "running";
        overlay.classList.add("hidden");
        lastTs = performance.now();
        if (!rafId) rafId = requestAnimationFrame(loop);
      }
    });

    // pointer / touch
    canvas.addEventListener("pointermove", function (e) {
      if (state !== "running") return;
      var r = canvas.getBoundingClientRect();
      drone.tx = clamp(e.clientX - r.left, 14, W - 14);
      drone.ty = clamp(e.clientY - r.top, H * 0.28, H - 20);
    }, { passive: true });
    canvas.addEventListener("touchmove", function (e) {
      if (state !== "running") return;
      e.preventDefault();
      var t = e.touches[0]; if (!t) return;
      var r = canvas.getBoundingClientRect();
      drone.tx = clamp(t.clientX - r.left, 14, W - 14);
      drone.ty = clamp(t.clientY - r.top, H * 0.28, H - 20);
    }, { passive: false });

    // keyboard
    var KEYMAP = { ArrowLeft: "left", a: "left", A: "left", ArrowRight: "right", d: "right", D: "right",
                   ArrowUp: "up", w: "up", W: "up", ArrowDown: "down", s: "down", S: "down" };
    document.addEventListener("keydown", function (e) {
      if (state !== "running") return;
      var k = KEYMAP[e.key];
      if (k) { keys[k] = true; if (e.key.indexOf("Arrow") === 0) e.preventDefault(); }
    });
    document.addEventListener("keyup", function (e) {
      var k = KEYMAP[e.key];
      if (k) keys[k] = false;
    });

    // auto-pause off-screen / tab hidden
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (!en.isIntersecting) pause(true); });
      }, { threshold: 0.15 }).observe(canvas);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) pause(true);
    });

    window.addEventListener("resize", function () { resize(); });

    resize();
    reset();
    if (REDUCED) {
      drawStatic();
      showOverlay("sim.ready", "sim.reduced_body", "sim.start");
    } else {
      drawStatic();
      showOverlay("sim.ready", "sim.ready_body", "sim.start");
    }
  }

  /* ---------------- init ---------------- */
  markActive();
})();
