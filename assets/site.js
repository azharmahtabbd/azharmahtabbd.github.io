(function(){
  "use strict";
  var EMAIL = "azharmahtabbd@gmail.com";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;

  /* ---------- language: English default, বাংলা toggle ---------- */
  var lang = document.documentElement.lang === "bn" ? "bn" : "en";
  function isBn(){ return lang === "bn"; }
  function bnNum(n){
    return isBn() ? String(n).replace(/\d/g, function(d){ return "০১২৩৪৫৬৭৮৯"[+d]; }) : String(n);
  }
  var BN_UI = { preview:"প্রিভিউ", order:"অর্ডার", orderByEmail:"ইমেইলে অর্ডার করুন",
                close:"বন্ধ করুন", available:"এখন পাওয়া যাচ্ছে", soon:"শীঘ্রই আসছে" };
  var BN_TEXT = {
    "Web Developer & Social Media Security and Recovery Expert":"ওয়েব ডেভেলপার ও সোশ্যাল মিডিয়া সিকিউরিটি অ্যান্ড রিকভারি এক্সপার্ট",
    "— Web Developer & Social Media Security and Recovery Expert":"— ওয়েব ডেভেলপার ও সোশ্যাল মিডিয়া সিকিউরিটি অ্যান্ড রিকভারি এক্সপার্ট",
    "Services":"সেবাসমূহ", "My Work":"আমার কাজ", "Skills":"দক্ষতা", "Contact":"যোগাযোগ",
    "Email Me":"ইমেইল করুন", "DEVELOPER":"ডেভেলপার", "WORK":"কাজ", "SKILLS":"দক্ষতা",
    "Web Developer":"ওয়েব ডেভেলপার", "&":"ও",
    "Social Media Security and Recovery Expert":"সোশ্যাল মিডিয়া সিকিউরিটি অ্যান্ড রিকভারি এক্সপার্ট",
    "I build all kinds of websites for businesses and companies.":"আমি ব্যবসা ও কোম্পানির জন্য সব ধরনের ওয়েবসাইট তৈরি করি।",
    "View All Themes":"সব থিম দেখুন",
    "Bangla & English Support":"বাংলা ও ইংরেজি সাপোর্ট", "Fast":"দ্রুত", "Mobile-Friendly":"মোবাইল-বান্ধব",
    "What I":"আমি যা", "Do":"করি",
    "Websites":"ওয়েবসাইট",
    "All kinds of websites — fast, modern and mobile-friendly, for businesses and companies.":"সব ধরনের ওয়েবসাইট — ব্যবসা ও কোম্পানির জন্য দ্রুত, আধুনিক ও মোবাইল-বান্ধব।",
    "Business":"ব্যবসা", "Company":"কোম্পানি", "E-commerce":"ই-কমার্স", "Responsive":"রেসপন্সিভ",
    "WordPress Themes & Plugins":"ওয়ার্ডপ্রেস থিম ও প্লাগিন",
    "Custom themes and plugins with an easy admin panel you control.":"সহজ অ্যাডমিন প্যানেলসহ কাস্টম থিম ও প্লাগিন, যা আপনি নিজেই নিয়ন্ত্রণ করতে পারবেন।",
    "Custom Theme":"কাস্টম থিম", "Custom Plugin":"কাস্টম প্লাগিন", "Admin Panel":"অ্যাডমিন প্যানেল",
    "Social Media Security & Recovery":"সোশ্যাল মিডিয়া সিকিউরিটি ও রিকভারি",
    "Protecting your accounts and recovering access when you are locked out.":"আপনার অ্যাকাউন্ট সুরক্ষিত রাখা এবং লক হয়ে গেলে অ্যাক্সেস ফিরিয়ে আনা।",
    "Account Recovery":"অ্যাকাউন্ট রিকভারি", "Security":"সিকিউরিটি", "Management":"ম্যানেজমেন্ট",
    "My Themes":"আমার থিম", "& Work":"ও কাজ",
    "See every theme on my work page — preview the screenshots and order the one you like by email.":"আমার কাজের পেজে প্রতিটি থিম দেখুন — স্ক্রিনশট প্রিভিউ করুন এবং পছন্দেরটি ইমেইলে অর্ডার করুন।",
    "9 Themes & Projects":"৯টি থিম ও প্রজেক্ট", "Preview Screenshots":"স্ক্রিনশট প্রিভিউ",
    "Order by Email":"ইমেইলে অর্ডার করুন",
    "My Skills":"আমার দক্ষতা", "Skills &":"দক্ষতা ও", "Expertise":"অভিজ্ঞতা",
    "Web design and development, WordPress themes, and social media management, security and account recovery.":"ওয়েব ডিজাইন ও ডেভেলপমেন্ট, ওয়ার্ডপ্রেস থিম, এবং সোশ্যাল মিডিয়া ম্যানেজমেন্ট, সিকিউরিটি ও অ্যাকাউন্ট রিকভারি।",
    "Web Design":"ওয়েব ডিজাইন", "Web Development":"ওয়েব ডেভেলপমেন্ট",
    "WordPress Theme Development":"ওয়ার্ডপ্রেস থিম ডেভেলপমেন্ট",
    "Social Media Management":"সোশ্যাল মিডিয়া ম্যানেজমেন্ট", "Social Media Security":"সোশ্যাল মিডিয়া সিকিউরিটি",
    "How to Order":"অর্ডার প্রক্রিয়া", "How to":"কীভাবে", "Order":"অর্ডার করবেন",
    "Preview":"প্রিভিউ দেখুন", "Look through the screenshots and features.":"স্ক্রিনশট ও ফিচারগুলো দেখে নিন।",
    "Send your company name and mobile number.":"আপনার কোম্পানির নাম ও মোবাইল নম্বর পাঠান।",
    "Setup & Handover":"সেটআপ ও হস্তান্তর",
    "I set it up with your details and walk you through the panel.":"আপনার তথ্য দিয়ে সেটআপ করে প্যানেলটি বুঝিয়ে দেব।",
    "Me":"করুন", "Email":"ইমেইল", "Location":"অবস্থান", "Bangladesh":"বাংলাদেশ",
    "Send a Message":"বার্তা পাঠান",
    "Fill this in and click — your email app opens with the message ready.":"এটি পূরণ করে ক্লিক করুন — আপনার ইমেইল অ্যাপে বার্তাটি তৈরি হয়ে খুলবে।",
    "Company name":"কোম্পানির নাম", "Company email":"কোম্পানির ইমেইল",
    "I will reply to this email.":"আমি এই ইমেইলে উত্তর দেব।",
    "Your message":"আপনার বার্তা", "Send by Email":"ইমেইলে পাঠান",
    "Back":"ফিরে যান", "All Themes & Work":"সব থিম ও কাজ", "All My":"আমার সব", "Themes":"থিম",
    "Every theme and project in one place. Hover a card to Preview or Order. New themes are added regularly.":"সব থিম ও প্রজেক্ট এক জায়গায়। কার্ডে হোভার করে প্রিভিউ বা অর্ডার করুন। নিয়মিত নতুন থিম যোগ হয়।",
    "All":"সব", "WordPress Themes":"ওয়ার্ডপ্রেস থিম",
    "Available Now":"এখন পাওয়া যাচ্ছে", "Coming Soon":"শীঘ্রই আসছে",
    "Like a theme, or need a different kind of website?":"কোনো থিম পছন্দ হয়েছে, নাকি অন্য ধরনের ওয়েবসাইট দরকার?",
    "Close":"বন্ধ করুন"
  };
  var BN_ATTR = {
    "Web Design":"ওয়েব ডিজাইন", "Web Development":"ওয়েব ডেভেলপমেন্ট",
    "WordPress Theme Development":"ওয়ার্ডপ্রেস থিম ডেভেলপমেন্ট",
    "Social Media Management":"সোশ্যাল মিডিয়া ম্যানেজমেন্ট", "Social Media Security":"সোশ্যাল মিডিয়া সিকিউরিটি",
    "Account Recovery":"অ্যাকাউন্ট রিকভারি",
    "e.g. Your Company Ltd.":"যেমন: আপনার কোম্পানি লিমিটেড",
    "e.g. company@example.com":"যেমন: company@example.com",
    "Tell me what you need...":"আপনার কী প্রয়োজন বলুন...",
    "Back to top":"উপরে ফিরুন", "Filter work":"কাজ ফিল্টার করুন",
    "Search work… e.g. Business":"কাজ খুঁজুন… যেমন: Business", "Search work":"কাজ খুঁজুন",
    "Close":"বন্ধ করুন", "Previous image":"আগের ছবি", "Next image":"পরের ছবি",
    "Email Me":"ইমেইল করুন", "Language":"ভাষা"
  };
  /* Bengali text for each theme; theme names stay in English */
  var BN_PROJECTS = {
    "Islamic Kindergarten Website":{
      desc:"অনলাইন ভর্তি, শিক্ষার্থী লগইন, QR আইডি কার্ড, ফি ও ফলাফলসহ সম্পূর্ণ ওয়েবসাইট সিস্টেম — সবকিছু একটি সহজ অ্যাডমিন প্যানেল থেকে পরিচালনা করা যায়।",
      features:["অনলাইন ভর্তি ফরম","শিক্ষার্থী লগইন পোর্টাল","QR কোড আইডি কার্ড","ফি ও ইনভয়েস","পরীক্ষার ফলাফল","উপস্থিতি ও রুটিন","শিক্ষক ও কমিটির পেজ","সহজ অ্যাডমিন প্যানেল"],
      caps:["হোমপেজ","শিক্ষার্থী সেবা ও লগইন","QR কোডসহ শিক্ষার্থীর আইডি কার্ড","শিক্ষকবৃন্দ","অনলাইন ভর্তি"]},
    "Company Website Theme":{
      desc:"পরিষ্কার-পরিচ্ছন্ন কোম্পানি ওয়েবসাইট থিম — সার্ভিস, টিম, গ্যালারি ও যোগাযোগ, একটি অ্যাডমিন প্যানেল থেকে পরিচালিত।",
      features:["সার্ভিস ও টিম","গ্যালারি","যোগাযোগ ফরম"], caps:[]},
    "Business Website Theme":{
      desc:"দোকান ও ছোট ব্যবসার জন্য পরিষ্কার, দ্রুত ওয়েবসাইট থিম — সার্ভিস, গ্যালারি ও যোগাযোগসহ।",
      features:["সার্ভিস ও গ্যালারি","যোগাযোগ ফরম","মোবাইল-বান্ধব"], caps:[]},
    "Online Shop Theme":{
      desc:"পণ্য, অর্ডার ও ক্যাশ অন ডেলিভারিসহ অনলাইন শপ থিম।",
      features:["পণ্যের তালিকা","সহজ অর্ডার","ক্যাশ অন ডেলিভারি"], caps:[]},
    "Service Company Website":{
      desc:"সার্ভিস কোম্পানির জন্য ওয়েবসাইট — সার্ভিস, মূল্য ও অনলাইন বুকিং অনুসন্ধান।",
      features:["সার্ভিস ও মূল্য","অনলাইন অনুসন্ধান","অ্যাডমিন প্যানেল"], caps:[]},
    "Portfolio Website Theme":{
      desc:"আপনার কাজ সুন্দরভাবে উপস্থাপনের পোর্টফোলিও থিম — ডিজাইনার, ডেভেলপার ও ফ্রিল্যান্সারদের জন্য।",
      features:["কাজের গ্যালারি","পরিচিতি অংশ","যোগাযোগ ফরম"], caps:[]},
    "Corporate Website Theme":{
      desc:"পেশাদার কর্পোরেট ওয়েবসাইট থিম — পরিচিতি, সার্ভিস, টিম ও সংবাদ, সহজ অ্যাডমিন প্যানেলসহ।",
      features:["পরিচিতি ও সার্ভিস","টিম ও সংবাদ","অ্যাডমিন প্যানেল"], caps:[]},
    "Restaurant Website Theme":{
      desc:"মেনু, গ্যালারি ও অনলাইন টেবিল বুকিং অনুসন্ধানসহ রেস্টুরেন্ট ওয়েবসাইট থিম।",
      features:["মেনু ও গ্যালারি","বুকিং অনুসন্ধান","মোবাইল-বান্ধব"], caps:[]},
    "Agency Website Theme":{
      desc:"সার্ভিস, কাজ ও ক্লায়েন্টের ফলাফল সুন্দরভাবে দেখানোর এজেন্সি ওয়েবসাইট থিম।",
      features:["সার্ভিস ও কাজ","ক্লায়েন্টের ফলাফল","যোগাযোগ ফরম"], caps:[]}
  };
  function projBn(p){ return BN_PROJECTS[p.title] || null; }
  function pDesc(p){ var b = projBn(p); return isBn() && b ? b.desc : p.desc; }
  function pFeatures(p){ var b = projBn(p); return isBn() && b ? b.features : p.features; }
  function pCat(p){
    if (!isBn()) return p.catLabel;
    return p.catLabel === "WordPress Theme + Plugin" ? "ওয়ার্ডপ্রেস থিম + প্লাগিন" : "ওয়ার্ডপ্রেস থিম";
  }
  function pCap(p, i){
    var b = projBn(p);
    return isBn() && b && b.caps[i] ? b.caps[i] : p.shots[i].cap;
  }

  /* collect static text/attributes once, so toggling swaps them in place */
  var staticTexts = [];
  (function collectTexts(){
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function(node){
        var el = node.parentElement;
        if (!el) return NodeFilter.FILTER_REJECT;
        if (el.closest("script,style,#allThemeGrid,#workCount")) return NodeFilter.FILTER_REJECT;
        if (el.closest("#modalCat,#modalTitle,#modalAddr,#modalDesc,#modalFeat,#galCap,#galCount,#galStage,#modalBuy")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var node;
    while ((node = walker.nextNode())){
      var raw = node.nodeValue, key = raw.trim().replace(/\s+/g, " ");
      if (Object.prototype.hasOwnProperty.call(BN_TEXT, key)){
        staticTexts.push({ node: node, en: raw, bn: raw.replace(key, BN_TEXT[key]) });
      }
    }
  })();
  var staticAttrs = [];
  document.querySelectorAll("[placeholder],[aria-label]").forEach(function(el){
    ["placeholder", "aria-label"].forEach(function(attr){
      var v = el.getAttribute(attr);
      if (v && Object.prototype.hasOwnProperty.call(BN_ATTR, v)){
        staticAttrs.push({ el: el, attr: attr, en: v, bn: BN_ATTR[v] });
      }
    });
  });

  function applyLang(next, save){
    lang = next === "bn" ? "bn" : "en";
    document.documentElement.lang = lang;
    staticTexts.forEach(function(it){ it.node.nodeValue = isBn() ? it.bn : it.en; });
    staticAttrs.forEach(function(it){ it.el.setAttribute(it.attr, isBn() ? it.bn : it.en); });
    document.querySelectorAll("[data-set-lang]").forEach(function(b){
      var on = b.getAttribute("data-set-lang") === lang;
      b.classList.toggle("active", on);
      if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    if (typeof renderWork === "function") renderWork();
  }

  /* ============================================================
     My work list — to add a website/theme, add one block here.
     Put screenshots in assets/ and list them in shots; leave
     shots empty for a "Coming Soon" card.
     status: "available" / "soon"
     cat: "wordpress"
     ============================================================ */
  var PROJECTS = [
    {
      title: "Islamic Kindergarten Website",
      cat: "wordpress", catLabel: "WordPress Theme + Plugin",
      status: "available", featured: true,
      desc: "A complete website system with online admission, student login, QR ID cards, fees and results — everything managed from one easy admin panel.",
      features: ["Online Admission Form","Student Login Portal","QR Code ID Card","Fees & Invoices","Exam Results","Attendance & Routine","Teachers & Committee Pages","Easy Admin Panel"],
      shots: [
        {src:"/assets/work/islamic-kindergarten-website-homepage.jpg", cap:"Homepage"},
        {src:"/assets/work/islamic-kindergarten-student-services-login.jpg", cap:"Student Services & Login"},
        {src:"/assets/work/islamic-kindergarten-student-id-card-qr-code.jpg", cap:"Student ID Card with QR Code"},
        {src:"/assets/work/islamic-kindergarten-teachers-page.jpg", cap:"Teachers"},
        {src:"/assets/work/islamic-kindergarten-online-admission.jpg", cap:"Online Admission"}
      ],
      icon:"cap", hue:"linear-gradient(150deg,#3a0d12,#160507 55%,#0a0a0c)"
    },
    {
      title: "Company Website Theme",
      cat: "wordpress", catLabel: "WordPress Theme",
      status: "soon",
      desc: "A clean company website theme — services, team, gallery and contact, managed from one admin panel.",
      features: ["Services & Team","Gallery","Contact Form"],
      shots: [], icon:"building", hue:"linear-gradient(150deg,#2a0d16,#12060a 55%,#0a0a0c)"
    },
    {
      title: "Business Website Theme",
      cat: "wordpress", catLabel: "WordPress Theme",
      status: "soon",
      desc: "A clean, fast website theme for shops and small businesses — services, gallery and contact included.",
      features: ["Services & Gallery","Contact Form","Mobile-Friendly"],
      shots: [], icon:"building", hue:"linear-gradient(150deg,#1c1030,#0d0718 55%,#0a0a0c)"
    },
    {
      title: "Online Shop Theme",
      cat: "wordpress", catLabel: "WordPress Theme",
      status: "soon",
      desc: "An online shop theme with products, ordering and cash on delivery.",
      features: ["Product Listings","Easy Ordering","Cash on Delivery"],
      shots: [], icon:"cart", hue:"linear-gradient(150deg,#052a22,#03120e 55%,#0a0a0c)"
    },
    {
      title: "Service Company Website",
      cat: "wordpress", catLabel: "WordPress Theme",
      status: "soon",
      desc: "A website for service companies — services, pricing and online booking enquiries.",
      features: ["Services & Pricing","Online Enquiries","Admin Panel"],
      shots: [], icon:"building", hue:"linear-gradient(150deg,#0a1e38,#050f1e 55%,#0a0a0c)"
    },
    {
      title: "Portfolio Website Theme",
      cat: "wordpress", catLabel: "WordPress Theme",
      status: "soon",
      desc: "A portfolio theme to present your work beautifully — for designers, developers and freelancers.",
      features: ["Work Gallery","About Section","Contact Form"],
      shots: [], icon:"user", hue:"linear-gradient(150deg,#30081c,#18040e 55%,#0a0a0c)"
    },
    {
      title: "Corporate Website Theme",
      cat: "wordpress", catLabel: "WordPress Theme",
      status: "soon",
      desc: "A professional corporate website theme — about, services, team and news, with an easy admin panel.",
      features: ["About & Services","Team & News","Admin Panel"],
      shots: [], icon:"building", hue:"linear-gradient(150deg,#10263f,#071423 55%,#0a0a0c)"
    },
    {
      title: "Restaurant Website Theme",
      cat: "wordpress", catLabel: "WordPress Theme",
      status: "soon",
      desc: "A restaurant website theme with menu, gallery and online table booking enquiries.",
      features: ["Menu & Gallery","Booking Enquiries","Mobile-Friendly"],
      shots: [], icon:"book", hue:"linear-gradient(150deg,#3a1c05,#1c0e03 55%,#0a0a0c)"
    },
    {
      title: "Agency Website Theme",
      cat: "wordpress", catLabel: "WordPress Theme",
      status: "soon",
      desc: "An agency website theme to showcase services, work and client results beautifully.",
      features: ["Services & Work","Client Results","Contact Form"],
      shots: [], icon:"cap", hue:"linear-gradient(150deg,#2b0a2e,#150517 55%,#0a0a0c)"
    }
  ];

  var ICONS = {
    cap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 9 12 4 2 9l10 5 10-5Z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/></svg>',
    phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M12 18h.01"/></svg>',
    building:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/><path d="M9 10h.01M15 10h.01M12 13h.01"/></svg>',
    cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1.6"/><circle cx="19" cy="21" r="1.6"/><path d="M2.5 3h2l2.6 12.5a2 2 0 0 0 2 1.5h8.7a2 2 0 0 0 2-1.6L21.5 7H6"/></svg>',
    book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
    user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4.5"/><path d="M4 21c1.2-4 4.4-6 8-6s6.8 2 8 6"/></svg>',
    eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>'
  };
  function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
  function mailto(subject){ return "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject); }

  function soonArt(p){
    return '<div class="soon-art" style="background:' + p.hue + '">' +
      '<div class="mock"><span class="m-ic" style="background:var(--grad)">' + (ICONS[p.icon] || ICONS.cap) + '</span>' +
      '<div class="bar w82"></div><div class="bar w60"></div><div class="bar w45"></div><div class="bar red"></div></div></div>';
  }

  /* ---------- render work grid ---------- */
  var grid = document.getElementById("allThemeGrid");
  var countEl = document.getElementById("workCount");

  function cardHTML(p, i){
    var hasShots = p.shots && p.shots.length;
    var media = hasShots
      ? '<img src="' + p.shots[0].src + '" alt="' + esc(p.title) + (isBn() ? ' প্রিভিউ' : ' Preview') + '" width=969" height="550" loading="lazy">'
      : soonArt(p);
    var subject = p.status === "available" ? "I want to order: " + p.title : "Question about: " + p.title;
    return '<article class="theme-card" data-tilt data-card="' + i + '">' +
      '<div class="theme-media">' + media + '</div>' +
      '<span class="preview-label">' + ICONS.eye + (isBn() ? BN_UI.preview : 'Preview') + '</span>' +
      '<h3 class="theme-title">' + esc(p.title) + '</h3>' +
      '<div class="card-overlay">' +
        '<button class="btn btn-primary" data-preview="' + i + '" aria-label="' + (isBn() ? esc(p.title) + ' প্রিভিউ করুন' : 'Preview ' + esc(p.title)) + '">' + ICONS.eye + (isBn() ? BN_UI.preview : 'Preview') + '</button>' +
        '<a class="btn btn-glass" href="' + mailto(subject) + '" aria-label="' + (isBn() ? 'ইমেইলে ' + esc(p.title) + ' অর্ডার করুন' : 'Order ' + esc(p.title) + ' by email') + '">' + ICONS.mail + (isBn() ? BN_UI.order : 'Order') + '</a>' +
      '</div></article>';
  }

  var activeFilter = "all", searchTerm = "";
  function renderWork(){
    if (!grid || !countEl) return;
    var shown = [];
    PROJECTS.forEach(function(p, i){
      var matchFilter = activeFilter === "all" || p.cat === activeFilter || p.status === activeFilter;
      var bn = projBn(p);
      var hay = (p.title + " " + p.catLabel + " " + p.desc + " " + p.features.join(" ") +
        (bn ? " " + bn.desc + " " + bn.features.join(" ") : "")).toLowerCase();
      var matchSearch = !searchTerm || hay.indexOf(searchTerm) !== -1;
      if (matchFilter && matchSearch) shown.push({p:p, i:i});
    });
    if (!shown.length){
      grid.innerHTML = isBn()
        ? '<div class="empty-state"><b>কিছু পাওয়া যায়নি</b>অন্য শব্দ দিয়ে চেষ্টা করুন, অথবা উপরে “সব” ক্লিক করুন।</div>'
        : '<div class="empty-state"><b>Nothing found</b>Try another word, or click “All” above.</div>';
    } else {
      grid.innerHTML = shown.map(function(s){ return cardHTML(s.p, s.i); }).join("");
    }
    countEl.textContent = isBn()
      ? bnNum(PROJECTS.length) + "টি প্রজেক্টের মধ্যে " + bnNum(shown.length) + "টি দেখানো হচ্ছে"
      : "Showing " + shown.length + " of " + PROJECTS.length + " projects";
    bindCards(grid);
  }

  function bindCards(container){
    bindTilt(container.querySelectorAll("[data-tilt]"));
    container.querySelectorAll("[data-preview]").forEach(function(el){
      el.addEventListener("click", function(e){ e.stopPropagation(); openPreview(+el.getAttribute("data-preview")); });
    });
    container.querySelectorAll("[data-card]").forEach(function(el){
      el.addEventListener("click", function(e){
        if (e.target.closest("a")) return;
        openPreview(+el.getAttribute("data-card"));
      });
    });
  }

  /* ---------- all themes separate page ---------- */
  var allPage = document.getElementById("allThemesPage");
  var allLastFocus = null;
  function renderAllThemes(){ renderWork(); }
  function openAllThemes(){
    allLastFocus = document.activeElement;
    renderAllThemes();
    allPage.classList.add("open");
    allPage.scrollTop = 0;
    document.body.style.overflow = "hidden";
    document.getElementById("allThemesBack").focus();
  }
  function closeAllThemes(){
    allPage.classList.remove("open");
    if (!modal || !modal.classList.contains("open")) document.body.style.overflow = "";
    if (allLastFocus && allLastFocus.focus) allLastFocus.focus();
  }
  var viewAllBtn = document.getElementById("viewAllThemes");
  if (viewAllBtn && allPage) viewAllBtn.addEventListener("click", openAllThemes);
  document.querySelectorAll("[data-open-themes]").forEach(function(el){
    el.addEventListener("click", function(e){ e.preventDefault(); openAllThemes(); });
  });
  var allBack = document.getElementById("allThemesBack");
  if (allBack && allPage) allBack.addEventListener("click", closeAllThemes);

  document.querySelectorAll(".filter-btn").forEach(function(b){
    b.addEventListener("click", function(){
      document.querySelectorAll(".filter-btn").forEach(function(x){ x.classList.remove("active"); });
      b.classList.add("active");
      activeFilter = b.getAttribute("data-filter");
      renderWork();
    });
  });
  var workSearchEl = document.getElementById("workSearch");
  if (workSearchEl) workSearchEl.addEventListener("input", function(e){
    searchTerm = e.target.value.trim().toLowerCase();
    renderWork();
  });

  /* ---------- preview modal / gallery ---------- */
  var modal = document.getElementById("previewModal");
  var stage = document.getElementById("galStage");
  var capEl = document.getElementById("galCap");
  var countGal = document.getElementById("galCount");
  var thumbs = document.getElementById("galThumbs");
  var current = null, idx = 0, lastFocus = null;

  function showShot(i){
    if (!current || !current.shots.length) return;
    idx = (i + current.shots.length) % current.shots.length;
    var s = current.shots[idx];
    stage.innerHTML = '<img src="' + s.src + '" alt="' + esc(current.title + ' — ' + pCap(current, idx)) + '">';
    capEl.textContent = pCap(current, idx);
    countGal.textContent = (idx + 1) + " / " + current.shots.length;
    Array.prototype.forEach.call(thumbs.children, function(b, j){
      b.classList.toggle("active", j === idx);
    });
  }

  function openPreview(i){
    if (!modal) return;
    current = PROJECTS[i];
    lastFocus = document.activeElement;
    document.getElementById("modalCat").textContent = pCat(current) + " · " +
      (current.status === "available"
        ? (isBn() ? BN_UI.available : "Available Now")
        : (isBn() ? BN_UI.soon : "Coming Soon"));
    document.getElementById("modalTitle").textContent = current.title;
    document.getElementById("modalAddr").textContent = current.title;
    document.getElementById("modalDesc").textContent = pDesc(current);
    document.getElementById("modalFeat").innerHTML =
      pFeatures(current).map(function(f){ return "<li>" + ICONS.check + esc(f) + "</li>"; }).join("");
    var buy = document.getElementById("modalBuy");
    buy.textContent = isBn() ? BN_UI.orderByEmail : "Order by Email";
    buy.href = mailto(current.status === "available"
      ? "I want to order: " + current.title
      : "Question about: " + current.title);

    var multi = current.shots.length > 1;
    document.getElementById("galPrev").style.display = multi ? "" : "none";
    document.getElementById("galNext").style.display = multi ? "" : "none";
    thumbs.innerHTML = "";
    if (current.shots.length){
      current.shots.forEach(function(s, j){
        var b = document.createElement("button");
        b.setAttribute("aria-label", pCap(current, j));
        b.innerHTML = '<img src="' + s.src + '" alt="" loading="lazy">';
        b.addEventListener("click", function(){ showShot(j); });
        thumbs.appendChild(b);
      });
      thumbs.style.display = multi ? "" : "none";
      showShot(0);
    } else {
      stage.innerHTML = soonArt(current);
      capEl.textContent = isBn() ? BN_UI.soon : "Coming Soon";
      countGal.textContent = "";
      thumbs.style.display = "none";
    }
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    document.getElementById("modalClose").focus();
  }
  function closePreview(){
    if (!modal) return;
    modal.classList.remove("open");
    if (!allPage || !allPage.classList.contains("open")) document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  var modalCloseEl = document.getElementById("modalClose");
  if (modalCloseEl) modalCloseEl.addEventListener("click", closePreview);
  var modalClose2El = document.getElementById("modalClose2");
  if (modalClose2El) modalClose2El.addEventListener("click", closePreview);
  var galPrevEl = document.getElementById("galPrev"), galNextEl = document.getElementById("galNext");
  if (galPrevEl) galPrevEl.addEventListener("click", function(){ showShot(idx - 1); });
  if (galNextEl) galNextEl.addEventListener("click", function(){ showShot(idx + 1); });
  if (modal) modal.addEventListener("click", function(e){ if (e.target === modal) closePreview(); });
  document.addEventListener("keydown", function(e){
    if (!modal || !modal.classList.contains("open")){
      if (e.key === "Escape" && allPage && allPage.classList.contains("open")) closeAllThemes();
      return;
    }
    if (e.key === "Escape") closePreview();
    if (e.key === "ArrowLeft") showShot(idx - 1);
    if (e.key === "ArrowRight") showShot(idx + 1);
  });
  var touchX = null;
  var galMainEl = document.getElementById("galMain");
  if (galMainEl) galMainEl.addEventListener("touchstart", function(e){
    touchX = e.changedTouches[0].clientX;
  }, {passive:true});
  if (galMainEl) galMainEl.addEventListener("touchend", function(e){
    if (touchX === null || !current || current.shots.length < 2) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 42) showShot(idx + (dx < 0 ? 1 : -1));
    touchX = null;
  }, {passive:true});

  if (grid && grid.children.length) bindCards(grid);
  applyLang(lang, false);

  /* ---------- 3D tilt + spotlight ---------- */
  function bindTilt(els){
    if (!finePointer || reduced) return;
    els.forEach(function(el){
      if (el.dataset.tiltBound) return;
      el.dataset.tiltBound = "1";
      el.addEventListener("pointermove", function(e){
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", (px * 100) + "%");
        el.style.setProperty("--my", (py * 100) + "%");
        el.style.transform = "perspective(1100px) rotateX(" + ((0.5 - py) * 7).toFixed(2) +
          "deg) rotateY(" + ((px - 0.5) * 9).toFixed(2) + "deg) translateY(-4px)";
      });
      el.addEventListener("pointerleave", function(){ el.style.transform = ""; });
    });
  }
  bindTilt(document.querySelectorAll(".service[data-tilt]"));

  /* photo card stronger 3D */
  var photoCard = document.getElementById("photoCard");
  if (finePointer && !reduced && photoCard){
    var side = photoCard.parentElement;
    side.addEventListener("pointermove", function(e){
      var r = side.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width;
      var py = (e.clientY - r.top) / r.height;
      photoCard.style.transform = "rotateX(" + ((0.5 - py) * 11).toFixed(2) +
        "deg) rotateY(" + ((px - 0.5) * 13).toFixed(2) + "deg)";
      photoCard.style.setProperty("--mx", (px * 100) + "%");
      photoCard.style.setProperty("--my", (py * 100) + "%");
    });
    side.addEventListener("pointerleave", function(){ photoCard.style.transform = ""; });
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, {threshold: 0.12, rootMargin: "0px 0px -40px 0px"});
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add("in"); });
  }

  /* ---------- scroll progress, back-to-top, parallax, cursor glow ---------- */
  var progress = document.getElementById("progress");
  var toTop = document.getElementById("toTop");
  var orbs = document.querySelectorAll("[data-parallax]");
  var ticking = false;
  function onScroll(){
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    toTop.classList.toggle("show", window.scrollY > 700);
    if (!reduced){
      orbs.forEach(function(o){
        o.style.transform = "translateY(" + (window.scrollY * (+o.dataset.parallax) / 900) + "px)";
      });
    }
    ticking = false;
  }
  window.addEventListener("scroll", function(){
    if (!ticking){ ticking = true; requestAnimationFrame(onScroll); }
  }, {passive:true});
  onScroll();
  toTop.addEventListener("click", function(){ window.scrollTo({top:0, behavior: reduced ? "auto" : "smooth"}); });

  if (finePointer && !reduced){
    var glow = document.getElementById("cursorGlow");
    window.addEventListener("pointermove", function(e){
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    }, {passive:true});
  }

  /* ---------- skill bars animate + count up ---------- */
  var skillEls = document.querySelectorAll(".skill");
  function runSkill(el){
    el.classList.add("in");
    var pct = el.querySelector(".skill-pct");
    var target = +pct.getAttribute("data-count");
    if (reduced){ pct.textContent = target + "%"; return; }
    var start = null;
    function tick(ts){
      if (!start) start = ts;
      var t = Math.min((ts - start) / 1500, 1);
      pct.textContent = Math.round(target * (1 - Math.pow(1 - t, 3))) + "%";
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window && !reduced){
    var sio = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ runSkill(en.target); sio.unobserve(en.target); }
      });
    }, {threshold: 0.35});
    skillEls.forEach(function(el){ sio.observe(el); });
  } else {
    skillEls.forEach(runSkill);
  }

  /* ---------- contact form -> email app ---------- */
  var msgForm = document.getElementById("msgForm");
  if (msgForm) msgForm.addEventListener("submit", function(e){
    e.preventDefault();
    var name = document.getElementById("fName").value.trim();
    var companyEmail = document.getElementById("fEmail").value.trim();
    var msg = document.getElementById("fMsg").value.trim();
    var subject = "Website Inquiry" + (name ? " — " + name : "");
    var body = "Hello Azhar,\n\n" + msg +
      "\n\n---\nCompany Name: " + (name || "-") +
      "\nCompany Email: " + companyEmail + " (please reply to this email)";
    window.location.href = "mailto:" + EMAIL + "?subject=" +
      encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
})();
