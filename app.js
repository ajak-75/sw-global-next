/* ==========================================================================
   SW GLOBAL — next concept
   i18n (KO/EN instant switch) · header · mobile menu · inquiry dialog · GSAP motion
   ========================================================================== */
(function () {
  "use strict";

  var STORE_KEY = "swglobal.next.lang";

  /* ------------------------------------------------------------------------
     I18N
     ------------------------------------------------------------------------ */
  var I18N = {
    ko: {
      "meta.title": "SW GLOBAL — 세계를 잇는 미래지식산업의 기준",
      "meta.desc": "SW GLOBAL은 중국 현지 20년 네트워크 위에 중국 소싱 지원, SNS 광고·웹 제작 대행, AI·플랫폼 개발, K-컬처 IP·콘텐츠의 네 사업부를 세우는 브랜드 홀딩스입니다.",
      "skip": "본문으로 건너뛰기",
      "nav.aria": "주요 메뉴",
      "nav.about": "소개",
      "nav.divisions": "사업 분야",
      "nav.process": "프로세스",
      "nav.contact": "문의",
      "menu.open": "메뉴 열기",
      "menu.close": "메뉴 닫기",

      "hero.eyebrow": "미래지식산업 · FUTURE KNOWLEDGE INDUSTRIES",
      "hero.l1": "세계를 잇는",
      "hero.l2": "미래지식산업의",
      "hero.l3": "기준",
      "hero.lead": "중국 현지 20년 네트워크 위에 소싱·디지털·AI 플랫폼·K-컬처 IP를 세우는 브랜드 홀딩스.",
      "index.label": "4개 사업부",
      "index.aria": "사업부 바로가기",
      "index.1": "중국 소싱 지원",
      "index.2": "SNS 광고 · 웹 제작 대행",
      "index.3": "AI · 플랫폼 개발",
      "index.4": "K-컬처 IP · 콘텐츠",
      "meta.korea": "REPUBLIC OF KOREA",
      "meta.divisions": "04 DIVISIONS",
      "scroll.hint": "SCROLL",
      "scroll.aria": "아래로 스크롤",

      "about.a1": "이미 알아 두신",
      "about.a2": "중국 소싱처,",
      "about.a3": "그다음의 복잡한",
      "about.a4": "소통과 현장 확인부터",
      "about.a5": "편하게",
      "about.quote": "고객이 정하신 소싱처, 20년 현지 네트워크로 현장에서 함께 확인합니다.",
      "about.lead": "소기업부터 중소·강소·대기업까지 — 언어, 현지 확인, 담당자 조율처럼 번거로운 과정을 20년 중국 현지 네트워크로 부담 없이 함께 풀어 갑니다.",
      "about.r1t": "스펙·조건 소통",
      "about.r1d": "메신저·번역기만으로는 미묘하게 어긋나는 질문과 답변 정리",
      "about.r2t": "현지 확인 지원",
      "about.r2d": "매번 출장 가기 부담스러울 때, 고객이 정하신 소싱처의 현장 상황 확인 보조",
      "about.r3t": "규모에 맞춘 대응",
      "about.r3d": "소량·첫 거래가 막막한 소기업부터 일정이 중요한 중견·대기업까지",
      "about.r4t": "꾸준한 연락 창구",
      "about.r4d": "한 번의 문의로 끝나지 않는, 지속적인 현지 커뮤니케이션 지원",
      "about.m1k": "ESTABLISHED",
      "about.m2k": "HEADQUARTERS",
      "about.m2v": "대한민국",
      "about.m3k": "BUSINESS DIVISIONS",
      "about.m4k": "PLATFORMS",

      "divisions.note": "네 개의 사업부, 하나의 기준.",
      "d1.kicker": "GLOBAL B2B SOURCING SUPPORT",
      "d1.t1": "중국 소싱",
      "d1.t2": "지원",
      "d1.desc": "고객이 이미 찾아 둔 중국 산업기계·피지컬 AI·설비·제품 소싱처의 현장 확인과 소통을 20년 현지 네트워크로 편하게 돕는 지원 사업입니다. 소기업·중소·강소·대기업 모두, 언어와 담당자 조율 같은 번거로운 과정을 부담 없이 함께 풉니다.",
      "d1.alt": "산업기계 설비가 늘어선 밝은 공장 내부",
      "d2.kicker": "DIGITAL ADS & WEB AGENCY",
      "d2.t1": "SNS 광고 ·",
      "d2.t2": "웹 제작 대행",
      "d2.desc": "인스타그램 · 틱톡 · 유튜브 쇼츠 · 스레드 · 샤오홍슈(중국) 다국어 SNS 광고·콘텐츠 제작과 브랜드·영업 홈페이지 제작까지 한 번에 연결하는 디지털 마케팅 에이전시입니다.",
      "d2.alt": "Ajak Lounge 유튜브 썸네일 — 눈 내린 거리의 재즈 카페",
      "d2.alt2": "SW GLOBAL 반응형 웹사이트",
      "d2.capt": "다국어 SNS 광고·콘텐츠 제작",
      "d3.kicker": "AI & PLATFORM DEVELOPMENT",
      "d3.t1": "AI · 플랫폼",
      "d3.t2": "개발",
      "d3.desc": "AjakStudio, ABI, K-Sajoo, SnapRate 등 — 실전 AI 웹·앱·게임 솔루션을 기획부터 개발·운영까지 직접 구축하는 사업부입니다. 그 운영 노하우는 소싱과 콘텐츠의 디지털 전환으로 이어집니다.",
      "d3.alt": "ABI 앱 홈 화면 — AI 직원이 하는 일 목록",
      "d3.stackLabel": "STACK",
      "d4.kicker": "K-CULTURE IP & CONTENT",
      "d4.t1": "K-컬처 IP ·",
      "d4.t2": "콘텐츠",
      "d4.desc": "KOMI & MOMO 캐릭터와 자개 디지털 굿즈, Ajak Lounge의 글로벌 음악·영상 IP까지. 한국을 소재로 한 캐릭터와 콘텐츠를 세계의 팬과 잇고, 글로벌 IP로 키우는 사업부입니다.",
      "d4.alt": "달항아리와 자개 상자",
      "rail.1": "중국 소싱 지원",
      "rail.2": "SNS 광고 · 웹 제작 대행",
      "rail.3": "AI · 플랫폼 개발",
      "rail.4": "K-컬처 IP · 콘텐츠",

      "process.t1": "문의에서 운영까지,",
      "process.t2": "세 단계",
      "process.lead": "현장 확인이 필요하든, 디지털이 필요하든 — 시작은 늘 편한 한 번의 문의입니다.",
      "step.1t": "문의 및 현황 공유",
      "step.1d": "찾아 두신 소싱처, 조건, 지금의 상황을 편하게 나눠 주세요.",
      "step.2t": "맞춤 실행 설계",
      "step.2d": "규모와 일정에 맞춰 소통, 현지 확인, 제작의 범위를 설계합니다.",
      "step.3t": "현장·디지털 운영",
      "step.3d": "현장 확인부터 SNS, 웹, 플랫폼 운영까지 꾸준히 함께합니다.",

      "contact.t1": "다음 비즈니스를",
      "contact.t2": "함께 설계할",
      "contact.t3": "준비가 되셨습니다",
      "contact.lead": "중국 소싱 소통부터 SNS 광고·웹 제작, 사업 제휴와 미디어·협업까지 — 편하게 문의해 주세요. 보내주신 메일에는 직접 답장드립니다.",
      "contact.mailLabel": "EMAIL — DIRECT",
      "contact.copyBtn": "메일 주소 복사",
      "contact.copied": "메일 주소를 복사했습니다.",
      "contact.inquiryBtn": "문의 작성하기",
      "contact.m1k": "LOCATION",
      "contact.m1v": "대한민국 (Republic of Korea)",
      "contact.m2k": "INQUIRY",
      "contact.m2v": "중국 소싱 소통 · SNS 광고·웹 · 제휴",
      "contact.m3k": "LANGUAGE",
      "contact.m3v": "한국어 · English",

      "footer.tag": "미래지식산업의 기준",

      "modal.kicker": "INQUIRY — 문의 작성",
      "modal.closeAria": "닫기",
      "modal.title": "편하게 남겨 주세요.",
      "modal.nameLabel": "성함 / 회사",
      "modal.namePh": "성함 또는 회사명",
      "modal.emailLabel": "이메일",
      "modal.emailPh": "name@company.com",
      "modal.topicLabel": "관심 분야",
      "modal.opt1": "중국 소싱 지원",
      "modal.opt2": "SNS 광고 · 웹 제작 대행",
      "modal.opt3": "AI · 플랫폼 개발",
      "modal.opt4": "K-컬처 IP · 콘텐츠",
      "modal.opt5": "기타",
      "modal.msgLabel": "문의 내용",
      "modal.msgPh": "궁금하신 점이나 진행 중인 건을 편하게 적어 주세요.",
      "modal.submit": "메일 문안 만들기",
      "modal.note": "입력하신 내용은 어디에도 전송되지 않고, 메일 문안으로만 정리됩니다.",
      "modal.resultTitle": "메일 문안이 준비되었습니다.",
      "modal.resultDesc": "아래 버튼을 누르면 메일 앱이 열립니다. 메일 앱이 없다면 swglobal.group.hq@gmail.com 으로 직접 보내 주세요.",
      "modal.openMail": "메일 앱으로 열기",
      "modal.copy": "문안 복사",
      "modal.again": "다시 작성",
      "modal.errName": "성함 또는 회사명을 적어 주세요.",
      "modal.errEmail": "이메일 형식을 확인해 주세요.",
      "modal.errMsg": "문의 내용을 10자 이상 적어 주세요.",
      "modal.copied": "복사되었습니다.",
      "modal.copyFail": "복사가 되지 않으면 문안을 직접 선택해 복사해 주세요.",
      "modal.subject": "SW GLOBAL 문의",
      "modal.bodyHead": "SW GLOBAL 문의",
      "modal.fName": "성함 / 회사",
      "modal.fEmail": "이메일",
      "modal.fTopic": "관심 분야",
      "modal.fMsg": "문의 내용"
    },

    en: {
      "meta.title": "SW GLOBAL — The Standard for Future Knowledge Industries",
      "meta.desc": "SW GLOBAL is a brand holding company building China sourcing support, digital ads and web production, AI platforms and K-culture IP on twenty years of local network in China.",
      "skip": "Skip to content",
      "nav.aria": "Primary",
      "nav.about": "ABOUT",
      "nav.divisions": "DIVISIONS",
      "nav.process": "PROCESS",
      "nav.contact": "CONTACT",
      "menu.open": "Open menu",
      "menu.close": "Close menu",

      "hero.eyebrow": "미래지식산업 · FUTURE KNOWLEDGE INDUSTRIES",
      "hero.l1": "The Standard",
      "hero.l2": "for Future",
      "hero.l3": "Knowledge Industries",
      "hero.lead": "A brand holding company building sourcing, digital, AI platforms and K-culture IP on twenty years of local network in China.",
      "index.label": "04 DIVISIONS",
      "index.aria": "Division index",
      "index.1": "Global B2B Sourcing Support",
      "index.2": "Digital Ads & Web Agency",
      "index.3": "AI & Platform Development",
      "index.4": "K-Culture IP & Content",
      "meta.korea": "REPUBLIC OF KOREA",
      "meta.divisions": "04 DIVISIONS",
      "scroll.hint": "SCROLL",
      "scroll.aria": "Scroll down",

      "about.a1": "The China sourcing contacts",
      "about.a2": "you already know —",
      "about.a3": "the next conversation,",
      "about.a4": "the on-site check:",
      "about.a5": "we make it easy",
      "about.quote": "The supplier you choose — we confirm it together on site, through twenty years of local network.",
      "about.lead": "From small businesses to mid-sized, hidden-champion and large enterprises — language, on-site verification and supplier coordination: we work through the cumbersome steps together, comfortably, on twenty years of local network in China.",
      "about.r1t": "Specs & conditions",
      "about.r1d": "Sorting out the questions and answers that slip subtly out of step over messengers and translation apps alone.",
      "about.r2t": "On-site check support",
      "about.r2d": "When another trip feels like too much, we help confirm the on-site situation at the supplier you have chosen.",
      "about.r3t": "Right-sized response",
      "about.r3d": "From small businesses facing a first small order to mid-sized and large enterprises working to a schedule.",
      "about.r4t": "A steady point of contact",
      "about.r4d": "Ongoing local communication support — not a single reply and done.",
      "about.m1k": "ESTABLISHED",
      "about.m2k": "HEADQUARTERS",
      "about.m2v": "Republic of Korea",
      "about.m3k": "BUSINESS DIVISIONS",
      "about.m4k": "PLATFORMS",

      "divisions.note": "Four divisions, one standard.",
      "d1.kicker": "GLOBAL B2B SOURCING SUPPORT",
      "d1.t1": "Global B2B",
      "d1.t2": "Sourcing Support",
      "d1.desc": "A support division that, on twenty years of local network in China, helps you comfortably verify on site — and communicate with — the Chinese industrial machinery, physical AI, equipment and product sources you have already identified. From small businesses to mid-sized, hidden-champion and large enterprises, we work through language, supplier coordination and the other cumbersome steps together, without burden.",
      "d1.alt": "Bright factory floor lined with industrial machinery",
      "d2.kicker": "DIGITAL ADS & WEB AGENCY",
      "d2.t1": "Digital Ads &",
      "d2.t2": "Web Agency",
      "d2.desc": "A digital marketing agency connecting multilingual SNS advertising and content across Instagram, TikTok, YouTube Shorts, Threads and Xiaohongshu (China) with brand and sales website production — all in one place.",
      "d2.alt": "Ajak Lounge YouTube thumbnail — a jazz café on a snowy street",
      "d2.alt2": "SW GLOBAL responsive website",
      "d2.capt": "Multilingual SNS advertising & content",
      "d3.kicker": "AI & PLATFORM DEVELOPMENT",
      "d3.t1": "AI & Platform",
      "d3.t2": "Development",
      "d3.desc": "AjakStudio, ABI, K-Sajoo, SnapRate and more: practical AI web, app and game solutions planned, built and operated in-house. That operating know-how carries into the digital side of sourcing and content.",
      "d3.alt": "ABI app home — a list of what the AI staff does",
      "d3.stackLabel": "STACK",
      "d4.kicker": "K-CULTURE IP & CONTENT",
      "d4.t1": "K-Culture IP &",
      "d4.t2": "Content",
      "d4.desc": "KOMI & MOMO characters, jade digital goods, and the global music and video IP of Ajak Lounge. Korean-rooted characters and content, connected to fans around the world and grown into global IP.",
      "d4.alt": "A white moon jar and a mother-of-pearl inlay box",
      "rail.1": "Global Sourcing",
      "rail.2": "Ads & Web Agency",
      "rail.3": "AI & Platforms",
      "rail.4": "K-Culture IP",

      "process.t1": "Three steps,",
      "process.t2": "from inquiry to operations",
      "process.lead": "Whether it is an on-site check or a digital build — it always starts with one comfortable message.",
      "step.1t": "Inquiry & status sharing",
      "step.1d": "Share the supplier you have in mind, the terms, and where things stand today.",
      "step.2t": "Tailored execution design",
      "step.2d": "We design the scope of communication, on-site checks and production around your scale and schedule.",
      "step.3t": "On-site & digital operations",
      "step.3d": "From on-site verification to SNS, web and platform operations — steadily, together.",

      "contact.t1": "Ready to design",
      "contact.t2": "the next business",
      "contact.t3": "together",
      "contact.lead": "From China sourcing communication to SNS advertising and web production, partnerships, media and collaboration — feel free to reach out. Every message gets a reply from us.",
      "contact.mailLabel": "EMAIL — DIRECT",
      "contact.copyBtn": "Copy email address",
      "contact.copied": "Email address copied.",
      "contact.inquiryBtn": "Start an inquiry",
      "contact.m1k": "LOCATION",
      "contact.m1v": "Republic of Korea",
      "contact.m2k": "INQUIRY",
      "contact.m2v": "China sourcing · SNS ads & web · Partnerships",
      "contact.m3k": "LANGUAGE",
      "contact.m3v": "Korean · English",

      "footer.tag": "The Standard for Future Knowledge Industries",

      "modal.kicker": "INQUIRY",
      "modal.closeAria": "Close",
      "modal.title": "Tell us what you need.",
      "modal.nameLabel": "Name / Company",
      "modal.namePh": "Your name or company",
      "modal.emailLabel": "Email",
      "modal.emailPh": "name@company.com",
      "modal.topicLabel": "Topic",
      "modal.opt1": "China sourcing support",
      "modal.opt2": "SNS ads · Web production",
      "modal.opt3": "AI · Platform development",
      "modal.opt4": "K-culture IP · Content",
      "modal.opt5": "Other",
      "modal.msgLabel": "Message",
      "modal.msgPh": "Tell us what you are curious about, or what you are working on.",
      "modal.submit": "Compose email",
      "modal.note": "Nothing you type is sent anywhere — it is only arranged into an email draft.",
      "modal.resultTitle": "Your email draft is ready.",
      "modal.resultDesc": "Press the button below to open your mail app. Without one, write to swglobal.group.hq@gmail.com directly.",
      "modal.openMail": "Open in mail app",
      "modal.copy": "Copy message",
      "modal.again": "Edit again",
      "modal.errName": "Please add your name or company.",
      "modal.errEmail": "Please check the email address format.",
      "modal.errMsg": "Please write at least 10 characters.",
      "modal.copied": "Copied.",
      "modal.copyFail": "If copying fails, select the draft text and copy it directly.",
      "modal.subject": "SW GLOBAL inquiry",
      "modal.bodyHead": "SW GLOBAL inquiry",
      "modal.fName": "Name / Company",
      "modal.fEmail": "Email",
      "modal.fTopic": "Topic",
      "modal.fMsg": "Message"
    }
  };

  var currentLang = "ko";
  var docEl = document.documentElement;
  var langButtons = Array.prototype.slice.call(document.querySelectorAll("[data-lang]"));

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el && value != null) el.setAttribute("content", value);
  }

  function applyLang(lang) {
    lang = lang === "en" ? "en" : "ko";
    currentLang = lang;
    docEl.lang = lang;
    var t = I18N[lang];

    document.title = t["meta.title"];
    setMeta('meta[name="description"]', t["meta.desc"]);
    setMeta('meta[property="og:title"]', t["meta.title"]);
    setMeta('meta[property="og:description"]', t["meta.desc"]);
    setMeta('meta[property="og:locale"]', lang === "en" ? "en_US" : "ko_KR");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (t[k] != null) el.textContent = t[k];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (t[k] != null) el.setAttribute("aria-label", t[k]);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-alt");
      if (t[k] != null) el.setAttribute("alt", t[k]);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-placeholder");
      if (t[k] != null) el.setAttribute("placeholder", t[k]);
    });

    langButtons.forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    updateMenuAria();

    try { window.localStorage.setItem(STORE_KEY, lang); } catch (e) {}

    if (typeof window.__swgAfterLang === "function") {
      window.__swgAfterLang(lang);
    }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });

  /* read stored language */
  var stored = null;
  try { stored = window.localStorage.getItem(STORE_KEY); } catch (e) {}
  applyLang(stored === "en" ? "en" : "ko");

  /* ------------------------------------------------------------------------
     HEADER SCROLL STATE
     ------------------------------------------------------------------------ */
  var header = document.getElementById("siteHeader");
  function onHeaderScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onHeaderScroll, { passive: true });
  onHeaderScroll();

  /* ------------------------------------------------------------------------
     MOBILE MENU
     ------------------------------------------------------------------------ */
  var menuBtn = document.getElementById("menuBtn");
  var mobileMenu = document.getElementById("mobileMenu");
  var body = document.body;

  function updateMenuAria() {
    if (!menuBtn) return;
    var open = body.classList.contains("menu-open");
    var t = I18N[currentLang];
    menuBtn.setAttribute("aria-label", t[open ? "menu.close" : "menu.open"]);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  function openMenu() {
    if (!mobileMenu) return;
    body.classList.add("menu-open");
    mobileMenu.hidden = false;
    updateMenuAria();
  }
  function closeMenu() {
    if (!mobileMenu) return;
    body.classList.remove("menu-open");
    mobileMenu.hidden = true;
    updateMenuAria();
  }
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      if (body.classList.contains("menu-open")) closeMenu(); else openMenu();
    });
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { closeMenu(); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && body.classList.contains("menu-open")) closeMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 980 && body.classList.contains("menu-open")) closeMenu();
    });
  }

  /* ------------------------------------------------------------------------
     COPY EMAIL
     ------------------------------------------------------------------------ */
  var copyMail = document.getElementById("copyMail");
  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    } else {
      done(fallbackCopy(text));
    }
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  if (copyMail) {
    var copyMailTimer = null;
    copyMail.addEventListener("click", function () {
      var original = I18N[currentLang]["contact.copyBtn"];
      copyText("swglobal.group.hq@gmail.com", function (ok) {
        copyMail.textContent = ok ? I18N[currentLang]["contact.copied"] : original;
        if (copyMailTimer) clearTimeout(copyMailTimer);
        copyMailTimer = setTimeout(function () { copyMail.textContent = I18N[currentLang]["contact.copyBtn"]; }, 2200);
      });
    });
  }

  /* ------------------------------------------------------------------------
     INQUIRY DIALOG (client-side validation only — no network request)
     ------------------------------------------------------------------------ */
  var dlg = document.getElementById("inquiryDialog");
  var inquiryOpen = document.getElementById("inquiryOpen");
  var inquiryClose = document.getElementById("inquiryClose");
  var formStep = document.getElementById("inquiryFormStep");
  var resultStep = document.getElementById("inquiryResultStep");
  var inqForm = document.getElementById("inquiryForm");
  var inqName = document.getElementById("inqName");
  var inqEmail = document.getElementById("inqEmail");
  var inqTopic = document.getElementById("inqTopic");
  var inqMsg = document.getElementById("inqMsg");
  var errName = document.getElementById("errName");
  var errEmail = document.getElementById("errEmail");
  var errMsg = document.getElementById("errMsg");
  var preview = document.getElementById("inquiryPreview");
  var mailtoGo = document.getElementById("inquiryMailto");
  var inqCopy = document.getElementById("inquiryCopy");
  var inqAgain = document.getElementById("inquiryAgain");
  var inqCopyStatus = document.getElementById("inquiryCopyStatus");

  function setFieldError(input, errEl, message) {
    var field = input.closest(".field");
    if (field) field.classList.toggle("is-invalid", !!message);
    errEl.textContent = message || "";
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }
  function resetInquiry(keepValues) {
    if (!inqForm) return;
    formStep.hidden = false;
    resultStep.hidden = true;
    inqCopyStatus.textContent = "";
    setFieldError(inqName, errName, "");
    setFieldError(inqEmail, errEmail, "");
    setFieldError(inqMsg, errMsg, "");
    if (!keepValues) inqForm.reset();
  }
  if (dlg && inquiryOpen) {
    inquiryOpen.addEventListener("click", function () {
      resetInquiry(true);
      if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    });
    inquiryClose.addEventListener("click", function () {
      if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open");
    });
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) {
        if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open");
      }
    });

    var lastMail = null;

    inqForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var t = I18N[currentLang];
      var name = inqName.value.trim();
      var email = inqEmail.value.trim();
      var msg = inqMsg.value.trim();
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
      var ok = true;

      setFieldError(inqName, errName, name ? "" : t["modal.errName"]);
      setFieldError(inqEmail, errEmail, emailOk ? "" : t["modal.errEmail"]);
      setFieldError(inqMsg, errMsg, msg.length >= 10 ? "" : t["modal.errMsg"]);
      if (!name) ok = false;
      if (!emailOk) ok = false;
      if (msg.length < 10) ok = false;

      if (!ok) {
        var firstInvalid = inqForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var topicLabel = inqTopic.options[inqTopic.selectedIndex].textContent;
      var subject = t["modal.subject"] + " — " + topicLabel + " · " + name;
      var bodyText = [
        t["modal.bodyHead"],
        "",
        t["modal.fName"] + ": " + name,
        t["modal.fEmail"] + ": " + email,
        t["modal.fTopic"] + ": " + topicLabel,
        "",
        t["modal.fMsg"] + ":",
        msg
      ].join("\n");
      lastMail = { subject: subject, body: bodyText, full: subject + "\n\n" + bodyText };

      preview.textContent = lastMail.full;
      mailtoGo.setAttribute("href", "mailto:swglobal.group.hq@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(bodyText));
      inqCopyStatus.textContent = "";
      formStep.hidden = true;
      resultStep.hidden = false;
      mailtoGo.focus();
    });

    inqCopy.addEventListener("click", function () {
      if (!lastMail) return;
      copyText(lastMail.full, function (ok) {
        inqCopyStatus.textContent = ok ? I18N[currentLang]["modal.copied"] : I18N[currentLang]["modal.copyFail"];
      });
    });
    inqAgain.addEventListener("click", function () {
      formStep.hidden = false;
      resultStep.hidden = true;
      inqName.focus();
    });
  }

  /* ------------------------------------------------------------------------
     MOTION — GSAP + ScrollTrigger
     ------------------------------------------------------------------------ */
  if (!window.gsap || !window.ScrollTrigger) return; // graceful offline/no-cdn fallback

  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return; // default CSS is the fully-visible fallback

  var EASE = "expo.out";

  /* -- HERO INTRO ---------------------------------------------------------- */
  var heroLines = gsap.utils.toArray(".hero-title .ln-in");
  gsap.set(heroLines, { yPercent: 112 });
  gsap.set(".hero-eyebrow", { autoAlpha: 0 });
  gsap.set(".hero-eyebrow-rule", { scaleX: 0 });
  gsap.set(".hero-lead", { autoAlpha: 0, y: 16 });
  gsap.set(".hero-index-head", { autoAlpha: 0 });
  gsap.set(".hero-index-line", { scaleX: 0 });
  gsap.set(".hero-index-item", { autoAlpha: 0, y: 14 });
  gsap.set(".hero-meta li", { autoAlpha: 0, y: 10 });
  gsap.set(".hero-scroll", { autoAlpha: 0 });

  var heroTl = gsap.timeline({ paused: true, defaults: { ease: EASE } });
  heroTl
    .to(".hero-eyebrow", { autoAlpha: 1, duration: 0.8 }, 0.05)
    .to(".hero-eyebrow-rule", { scaleX: 1, duration: 1.1 }, 0.05)
    .to(heroLines, { yPercent: 0, duration: 1.3, stagger: 0.1 }, 0.18)
    .to(".hero-index-head", { autoAlpha: 1, duration: 0.8 }, 0.5)
    .to(".hero-index-line", { scaleX: 1, duration: 1.1 }, 0.5)
    .to(".hero-index-item", { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.09 }, 0.58)
    .to(".hero-lead", { autoAlpha: 1, y: 0, duration: 1.0 }, 0.85)
    .to(".hero-meta li", { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.06 }, 0.95)
    .to(".hero-scroll", { autoAlpha: 1, duration: 0.9 }, 1.0);

  function playHero() { heroTl.play(); }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(playHero);
    setTimeout(playHero, 1200);
  } else {
    playHero();
  }

  /* -- SECTION REVEALS (outside the pinned divisions) --------------------- */
  gsap.utils.toArray("[data-lines]").forEach(function (root) {
    var ins = root.querySelectorAll(".ln-in");
    gsap.set(ins, { yPercent: 112 });
    ScrollTrigger.create({
      trigger: root,
      start: "top 84%",
      once: true,
      onEnter: function () {
        gsap.to(ins, { yPercent: 0, duration: 1.25, stagger: 0.09, ease: EASE });
      }
    });
  });

  gsap.utils.toArray(".rule-draw").forEach(function (el) {
    if (el.closest(".divisions")) return;
    gsap.set(el, { scaleX: 0 });
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: function () {
        gsap.to(el, { scaleX: 1, duration: 1.4, ease: EASE });
      }
    });
  });

  gsap.utils.toArray(".fade-in").forEach(function (el) {
    gsap.set(el, { autoAlpha: 0 });
    ScrollTrigger.create({
      trigger: el,
      start: "top 92%",
      once: true,
      onEnter: function () {
        gsap.to(el, { autoAlpha: 1, duration: 1.1, ease: "power2.out" });
      }
    });
  });

  /* -- PROCESS: scrubbed hairline draw ------------------------------------ */
  var band = document.querySelector(".process-band");
  var trackFill = document.querySelector(".process-track-fill");
  if (band && trackFill) {
    gsap.fromTo(trackFill, { scaleX: 0 }, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: band,
        start: "top 82%",
        end: "bottom 42%",
        scrub: true,
        invalidateOnRefresh: true
      }
    });
  }

  /* -- CONTACT: magnetic CTA (fine pointers only) ------------------------- */
  var contactMail = document.getElementById("contactMail");
  if (contactMail && window.matchMedia("(pointer: fine)").matches) {
    var mmx = gsap.quickTo(contactMail, "x", { duration: 0.5, ease: "power3.out" });
    var mmy = gsap.quickTo(contactMail, "y", { duration: 0.5, ease: "power3.out" });
    contactMail.addEventListener("pointermove", function (e) {
      var r = contactMail.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      mmx(dx * 22);
      mmy(dy * 10);
    });
    contactMail.addEventListener("pointerleave", function () {
      mmx(0);
      mmy(0);
    });
  }

  /* -- DIVISIONS: signature scroll-linked 01–04 showcase ------------------ */
  var sec = document.getElementById("divisions");

  function setupShowcase() {
    sec.classList.add("is-showcase");
    var items = gsap.utils.toArray(".div-item", sec);
    var figs = items.map(function (it) { return it.querySelector(".div-fig-inner"); });
    var imgs = items.map(function (it) { return it.querySelector(".parallax"); });
    var copies = items.map(function (it) { return it.querySelector(".div-copy"); });
    var rules = items.map(function (it) { return it.querySelector(".div-rule"); });
    var lns = items.map(function (it) { return it.querySelectorAll(".ln-in"); });
    var nowEl = sec.querySelector("#divNow");
    var fill = sec.querySelector(".div-rail-fill");
    var marks = gsap.utils.toArray(".div-rail-labels li", sec);
    var L = 4;
    var cur = -1;

    // initial states
    figs.forEach(function (f, i) { if (i > 0) gsap.set(f, { clipPath: "inset(0% 0% 0% 100%)" }); });
    imgs.forEach(function (img) { if (img) gsap.set(img, { scale: 1.08 }); });
    copies.forEach(function (c, i) { if (i > 0) gsap.set(c, { autoAlpha: 0, y: 26 }); });
    rules.forEach(function (r, i) { if (i > 0) gsap.set(r, { scaleX: 0 }); });
    lns.forEach(function (set, i) { if (i > 0) gsap.set(set, { yPercent: 112 }); });
    if (fill) gsap.set(fill, { scaleX: 0 });

    function setActive(i) {
      if (i === cur) return;
      cur = i;
      if (nowEl) {
        nowEl.textContent = "0" + (i + 1);
        gsap.fromTo(nowEl, { yPercent: 46, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.55, ease: EASE, overwrite: true });
      }
      marks.forEach(function (m, k) { m.classList.toggle("is-active", k === i); });
    }

    var tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: sec,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        invalidateOnRefresh: true,
        onUpdate: function (self) {
          var p = self.progress * L;
          var i = Math.max(0, Math.min(3, Math.floor(p + 0.0001)));
          setActive(i);
        }
      }
    });

    if (fill) tl.to(fill, { scaleX: 1, duration: L, ease: "none" }, 0);
    imgs.forEach(function (img, i) { if (img) tl.to(img, { scale: 1, duration: 1, ease: "none" }, i); });

    // 01 -> 02 -> 03 -> 04 transitions
    for (var i = 1; i < 4; i++) {
      tl.to(figs[i], { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: "power2.inOut" }, i);
      tl.to(copies[i - 1], { autoAlpha: 0, y: -22, duration: 0.26, ease: "power2.in" }, i);
      tl.to(copies[i], { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" }, i + 0.2);
      tl.to(lns[i], { yPercent: 0, duration: 0.7, stagger: 0.07, ease: EASE }, i + 0.28);
      tl.to(rules[i], { scaleX: 1, duration: 0.45, ease: "power2.out" }, i + 0.3);
    }

    setActive(0);
  }

  function cleanupShowcase() {
    sec.classList.remove("is-showcase");
    var marks = gsap.utils.toArray(".div-rail-labels li", sec);
    marks.forEach(function (m) { m.classList.remove("is-active"); });
    var nowEl = sec.querySelector("#divNow");
    if (nowEl) nowEl.textContent = "01";
  }

  function setupStacked() {
    var items = gsap.utils.toArray(".div-item", sec);
    items.forEach(function (item) {
      var fig = item.querySelector(".div-fig-inner");
      var img = item.querySelector(".parallax");
      var copy = item.querySelector(".div-copy");
      var rule = item.querySelector(".div-rule");
      var lns = item.querySelectorAll(".ln-in");

      gsap.set(fig, { clipPath: "inset(0% 0% 0% 100%)" });
      gsap.set(copy, { autoAlpha: 0 });
      gsap.set(lns, { yPercent: 112 });
      gsap.set(rule, { scaleX: 0 });

      var wipe = gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: "top 90%",
          end: "top 45%",
          scrub: 0.3,
          invalidateOnRefresh: true
        }
      });
      wipe.to(fig, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" }, 0);
      if (img) wipe.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 1, ease: "none" }, 0);

      ScrollTrigger.create({
        trigger: item,
        start: "top 78%",
        once: true,
        onEnter: function () {
          gsap.to(copy, { autoAlpha: 1, duration: 0.8, ease: "power2.out" });
          gsap.to(lns, { yPercent: 0, duration: 1.0, stagger: 0.07, ease: EASE, delay: 0.06 });
          gsap.to(rule, { scaleX: 1, duration: 0.9, ease: EASE, delay: 0.12 });
        }
      });
    });
  }

  if (sec && window.gsap.matchMedia) {
    var mm = gsap.matchMedia();
    mm.add("(min-width: 981px)", function () {
      setupShowcase();
      return function () { cleanupShowcase(); };
    });
    mm.add("(max-width: 980px)", function () {
      setupStacked();
    });
  }

  /* -- DIVISION JUMP: hero index rows + showcase rail ---------------------- */
  function jumpToDivision(i) {
    if (!sec) return;
    if (sec.classList.contains("is-showcase")) {
      var rect = sec.getBoundingClientRect();
      var top = rect.top + window.pageYOffset;
      var dist = sec.offsetHeight - window.innerHeight;
      // land inside the settled part of division i's pinned window
      // (its wipe/copy transition runs from i/4 and finishes ~0.55 later)
      var frac = (i + 0.8) / 4;
      window.scrollTo({ top: top + dist * frac + 1, behavior: "smooth" });
    } else {
      var item = sec.querySelector('.div-item[data-div="' + i + '"]');
      if (!item) return;
      var hd = document.getElementById("siteHeader");
      var off = (hd ? hd.offsetHeight : 64) + 16;
      var y = item.getBoundingClientRect().top + window.pageYOffset - off;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  }

  if (sec) {
    gsap.utils.toArray(".div-rail-labels button", sec).forEach(function (btn) {
      btn.addEventListener("click", function () {
        jumpToDivision(parseInt(btn.getAttribute("data-go"), 10) || 0);
      });
    });
  }

  gsap.utils.toArray(".hero-index-row").forEach(function (row) {
    row.addEventListener("click", function (e) {
      if (!sec) return;
      e.preventDefault();
      jumpToDivision(parseInt(row.getAttribute("data-go"), 10) || 0);
    });
  });

  /* -- REFRESH hooks ------------------------------------------------------ */
  window.__swgAfterLang = function () {
    requestAnimationFrame(function () { ScrollTrigger.refresh(); });
  };
  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  }
})();
