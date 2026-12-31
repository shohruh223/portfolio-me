/* Site translations: English, Uzbek (Latin), Russian.
 * Elements use:
 *   data-i18n="key"        -> textContent
 *   data-i18n-html="key"   -> innerHTML (only for our own strings with <strong>/<li>)
 *   data-i18n-ph="key"     -> placeholder
 *   data-i18n-title="key"  -> title attribute
 */
(function () {
  "use strict";

  var T = {
    en: {
      pj_katta: "School website · HTML · CSS · JS",
      c_cv_sub: "PDF · 1 page",
      c_phone: "Phone",
      c_email: "Email",
      cta_cv: "Download CV",
      li_school: "<li>Teaching Python to students.</li><li>Creating Python learning content as a content maker.</li>",
      theme_toggle: "Dark / light mode",
      page_title: "Shohruh Abdurahmon — Python Backend Developer",
      page_desc: "Python Backend Developer, Django, FastAPI, REST API",
      nav_home: "Home", nav_skills: "Skills", nav_resume: "Resume", nav_projects: "Projects", nav_contact: "Contact",
      role: "// Python Backend Dev",
      loc: "Tashkent, UZ", open: "Open to collaboration",
      menu_open: "Open menu", lang_label: "Language",
      hello: "Hello, world! 👋",
      typed: ["Python Backend Developer", "Data Analysis Specialist", "Backend Mentor", "API Architect"],
      st_years: "Years", st_projects: "Projects", st_companies: "Companies",
      cta_projects: "View Projects", cta_contact: "Contact Me",
      about_label: "// about me",
      about1: "Backend developer with <strong>4+ years</strong> building REST APIs, database models, and scalable web platforms.",
      about2: "Deep expertise in <strong>Django, DRF &amp; FastAPI</strong> &mdash; from project setup to production deployment.",
      about3: "Proficient with <strong>PostgreSQL, Docker &amp; CI/CD</strong> &mdash; clean architecture and reliable infrastructure.",
      about4: "Also builds <strong>data dashboards</strong> with Power BI and mentors junior Python backend developers.",
      sk_tag: "// skills", sk_h: "Technical Skills", sk_p: "Technologies and tools organized by domain.",
      sk_db: "Databases", sk_api: "API & Testing", sk_async: "Async & Data", sk_tools: "Tools & Other",
      tag_qo: "Query Optimization", tag_et: "Endpoint Testing", tag_md: "Model Design",
      rs_tag: "// resume", rs_h: "Experience & Education", rs_p: "My work experience and education.",
      rs_edu: "Education", rs_exp: "Experience", rs_lang: "Languages",
      pdp_role: "Python Full Stack Developer",
      pdp_desc: "Also completed a Data Analysis & Power BI course.",
      d_junior: "August 2023 – 2027", d_novalab: "June 2023 – November 2023",
      d_itcity: "October 2022 – August 2023", d_free: "January 2022 – October 2022",
      d_school: "2026 – Present",
      freelancer: "Freelancer",
      li_junior: "<li>Built the PDP Junior website backend from scratch (Django, PostgreSQL).</li><li>Designed models, REST APIs and business logic.</li><li>Connected it to app.pdp.uz as a microservice.</li><li>Mentored Python backend students.</li>",
      li_novalab: "<li>Developed the Edunest platform backend (Django, DRF).</li><li>Wrote API endpoints for the frontend and tested them.</li>",
      li_itcity: "<li>Built backend features for Oleo Butter and other projects (Django, DRF).</li><li>Taught Python backend development.</li>",
      li_free: "<li>Built REST APIs and Telegram bots for small and mid-size projects (Django, Flask, FastAPI).</li><li>Projects: MyShop, Kanban, Polo.</li>",
      li_lang: "<li>🇬🇧 English — Intermediate</li><li>🇺🇿 Uzbek — Native</li>",
      pj_tag: "// projects", pj_h: "My Projects", pj_p: "Selected work I've built and contributed to.",
      pj_pdp: "IT school website · Django · PostgreSQL", visit: "Visit Site",
      ct_tag: "// get in touch", ct_h: "Let's work together",
      ct_p: "Write to me on Telegram — it's the fastest way to reach me.",
      ct_phone: "Phone number", ct_email: "Email", ct_subject: "Subject", ct_msg: "Message",
      ph_subject: "Project / collaboration / question", ph_msg: "Write your message...",
      ct_send: "Send Message", ct_sending: "Sending...",
      ct_ok: "Your message has been sent ✅",
      ct_err: "The message was not sent. Please try again later.",
      footer: "Designed & built by <strong>Shohruh Abdurahmon</strong> · <span class=\"sa-year\">2026</span>"
    },

    uz: {
      pj_katta: "Maktab sayti · HTML · CSS · JS",
      c_cv_sub: "PDF · 1 sahifa",
      c_phone: "Telefon",
      c_email: "Email",
      cta_cv: "CV yuklab olish",
      li_school: "<li>O‘quvchilarga Python bo‘yicha dars beraman.</li><li>Python bo‘yicha kontent maker sifatida o‘quv materiallari tayyorlayman.</li>",
      theme_toggle: "Tungi / kunduzgi rejim",
      page_title: "Shohruh Abdurahmon — Python backend dasturchi",
      page_desc: "Python backend dasturchi: Django, FastAPI, REST API",
      nav_home: "Bosh sahifa", nav_skills: "Ko‘nikmalar", nav_resume: "Rezyume", nav_projects: "Loyihalar", nav_contact: "Aloqa",
      role: "// Python backend dasturchi",
      loc: "Toshkent, UZ", open: "Hamkorlikka ochiq",
      menu_open: "Menyuni ochish", lang_label: "Til",
      hello: "Salom, dunyo! 👋",
      typed: ["Python backend dasturchi", "Ma’lumotlar tahlili mutaxassisi", "Backend mentori", "API arxitektori"],
      st_years: "Yil tajriba", st_projects: "Loyiha", st_companies: "Kompaniya",
      cta_projects: "Loyihalarni ko‘rish", cta_contact: "Bog‘lanish",
      about_label: "// men haqimda",
      about1: "<strong>4+ yillik</strong> tajribaga ega backend dasturchiman: REST API, ma’lumotlar bazasi modellari va kengayuvchan veb-platformalar yarataman.",
      about2: "<strong>Django, DRF va FastAPI</strong> bo‘yicha chuqur tajriba &mdash; loyihani sozlashdan productionga chiqarishgacha.",
      about3: "<strong>PostgreSQL, Docker va CI/CD</strong> bilan erkin ishlayman &mdash; toza arxitektura va ishonchli infratuzilma.",
      about4: "Power BI’da <strong>ma’lumotlar dashboardlari</strong> yarataman va boshlovchi Python backend dasturchilarga mentorlik qilaman.",
      sk_tag: "// ko‘nikmalar", sk_h: "Texnik ko‘nikmalar", sk_p: "Yo‘nalishlar bo‘yicha texnologiyalar va vositalar.",
      sk_db: "Ma’lumotlar bazalari", sk_api: "API va testlash", sk_async: "Asinxronlik va ma’lumotlar", sk_tools: "Vositalar va boshqalar",
      tag_qo: "So‘rovlarni optimallashtirish", tag_et: "Endpointlarni testlash", tag_md: "Modellarni loyihalash",
      rs_tag: "// rezyume", rs_h: "Tajriba va ta’lim", rs_p: "Ish tajribam va ta’limim.",
      rs_edu: "Ta’lim", rs_exp: "Ish tajribasi", rs_lang: "Tillar",
      pdp_role: "Python Full Stack dasturchi",
      pdp_desc: "Qo‘shimcha ravishda Data Analysis va Power BI kursini tamomladim.",
      d_junior: "2023-yil avgust – 2027", d_novalab: "2023-yil iyun – 2023-yil noyabr",
      d_itcity: "2022-yil oktabr – 2023-yil avgust", d_free: "2022-yil yanvar – 2022-yil oktabr",
      d_school: "2026 – hozirgacha",
      freelancer: "Frilanser",
      li_junior: "<li>PDP Junior saytining backend qismini noldan yaratdim (Django, PostgreSQL).</li><li>Modellar, REST API va biznes-mantiqni loyihaladim.</li><li>Saytni app.pdp.uz platformasiga mikroservis sifatida uladim.</li><li>Python backend o‘quvchilariga mentorlik qildim.</li>",
      li_novalab: "<li>Edunest platformasining backend qismini ishlab chiqdim (Django, DRF).</li><li>Frontend uchun API endpointlar yozdim va ularni testladim.</li>",
      li_itcity: "<li>Oleo Butter va boshqa loyihalar uchun backend funksiyalar yaratdim (Django, DRF).</li><li>Python backenddan dars berdim.</li>",
      li_free: "<li>Kichik va o‘rta loyihalar uchun REST API va Telegram botlar yaratdim (Django, Flask, FastAPI).</li><li>Loyihalar: MyShop, Kanban, Polo.</li>",
      li_lang: "<li>🇬🇧 Ingliz tili — o‘rta daraja</li><li>🇺🇿 O‘zbek tili — ona tili</li>",
      pj_tag: "// loyihalar", pj_h: "Mening loyihalarim", pj_p: "Men yaratgan va ishtirok etgan tanlangan loyihalar.",
      pj_pdp: "IT maktab sayti · Django · PostgreSQL", visit: "Saytni ochish",
      ct_tag: "// bog‘laning", ct_h: "Birga ishlaylik",
      ct_p: "Telegram’da yozing — bu men bilan bog‘lanishning eng tez yo‘li.",
      ct_phone: "Telefon raqami", ct_email: "Email", ct_subject: "Mavzu", ct_msg: "Xabar",
      ph_subject: "Loyiha / hamkorlik / savol", ph_msg: "Xabaringizni yozing...",
      ct_send: "Xabar yuborish", ct_sending: "Yuborilmoqda...",
      ct_ok: "Xabaringiz yuborildi ✅",
      ct_err: "Xabar yuborilmadi. Iltimos, keyinroq urinib ko‘ring.",
      footer: "Dizayn va ishlab chiqish: <strong>Shohruh Abdurahmon</strong> · <span class=\"sa-year\">2026</span>"
    },

    ru: {
      pj_katta: "Сайт школы · HTML · CSS · JS",
      c_cv_sub: "PDF · 1 страница",
      c_phone: "Телефон",
      c_email: "Email",
      cta_cv: "Скачать CV",
      li_school: "<li>Преподаю Python студентам.</li><li>Создаю учебный контент по Python как контент-мейкер.</li>",
      theme_toggle: "Тёмная / светлая тема",
      page_title: "Shohruh Abdurahmon — Python backend-разработчик",
      page_desc: "Python backend-разработчик: Django, FastAPI, REST API",
      nav_home: "Главная", nav_skills: "Навыки", nav_resume: "Резюме", nav_projects: "Проекты", nav_contact: "Контакты",
      role: "// Python backend-разработчик",
      loc: "Ташкент, UZ", open: "Открыт к сотрудничеству",
      menu_open: "Открыть меню", lang_label: "Язык",
      hello: "Привет, мир! 👋",
      typed: ["Python backend-разработчик", "Специалист по анализу данных", "Backend-ментор", "API-архитектор"],
      st_years: "Лет опыта", st_projects: "Проектов", st_companies: "Компании",
      cta_projects: "Смотреть проекты", cta_contact: "Связаться",
      about_label: "// обо мне",
      about1: "Backend-разработчик с опытом <strong>4+ года</strong>: создаю REST API, модели баз данных и масштабируемые веб-платформы.",
      about2: "Глубокий опыт в <strong>Django, DRF и FastAPI</strong> &mdash; от настройки проекта до вывода в продакшн.",
      about3: "Уверенно работаю с <strong>PostgreSQL, Docker и CI/CD</strong> &mdash; чистая архитектура и надёжная инфраструктура.",
      about4: "Также создаю <strong>дашборды данных</strong> в Power BI и менторю начинающих Python backend-разработчиков.",
      sk_tag: "// навыки", sk_h: "Технические навыки", sk_p: "Технологии и инструменты по направлениям.",
      sk_db: "Базы данных", sk_api: "API и тестирование", sk_async: "Асинхронность и данные", sk_tools: "Инструменты и прочее",
      tag_qo: "Оптимизация запросов", tag_et: "Тестирование эндпоинтов", tag_md: "Проектирование моделей",
      rs_tag: "// резюме", rs_h: "Опыт и образование", rs_p: "Мой опыт работы и образование.",
      rs_edu: "Образование", rs_exp: "Опыт работы", rs_lang: "Языки",
      pdp_role: "Python Full Stack-разработчик",
      pdp_desc: "Также окончил курс Data Analysis и Power BI.",
      d_junior: "Август 2023 – 2027", d_novalab: "Июнь 2023 – ноябрь 2023",
      d_itcity: "Октябрь 2022 – август 2023", d_free: "Январь 2022 – октябрь 2022",
      d_school: "2026 – настоящее время",
      freelancer: "Фрилансер",
      li_junior: "<li>С нуля создал backend сайта PDP Junior (Django, PostgreSQL).</li><li>Спроектировал модели, REST API и бизнес-логику.</li><li>Подключил сайт к app.pdp.uz как микросервис.</li><li>Был ментором студентов Python backend.</li>",
      li_novalab: "<li>Разрабатывал backend платформы Edunest (Django, DRF).</li><li>Писал API-эндпоинты для фронтенда и тестировал их.</li>",
      li_itcity: "<li>Создавал backend-функции для Oleo Butter и других проектов (Django, DRF).</li><li>Преподавал Python backend.</li>",
      li_free: "<li>Создавал REST API и Telegram-ботов для малых и средних проектов (Django, Flask, FastAPI).</li><li>Проекты: MyShop, Kanban, Polo.</li>",
      li_lang: "<li>🇬🇧 Английский — средний уровень</li><li>🇺🇿 Узбекский — родной</li>",
      pj_tag: "// проекты", pj_h: "Мои проекты", pj_p: "Избранные проекты, которые я создал или в которых участвовал.",
      pj_pdp: "Сайт IT-школы · Django · PostgreSQL", visit: "Открыть сайт",
      ct_tag: "// связаться", ct_h: "Давайте работать вместе",
      ct_p: "Пишите в Telegram — так быстрее всего со мной связаться.",
      ct_phone: "Номер телефона", ct_email: "Email", ct_subject: "Тема", ct_msg: "Сообщение",
      ph_subject: "Проект / сотрудничество / вопрос", ph_msg: "Напишите ваше сообщение...",
      ct_send: "Отправить", ct_sending: "Отправка...",
      ct_ok: "Ваше сообщение отправлено ✅",
      ct_err: "Сообщение не отправлено. Пожалуйста, попробуйте позже.",
      footer: "Дизайн и разработка: <strong>Shohruh Abdurahmon</strong> · <span class=\"sa-year\">2026</span>"
    }
  };

  var LANGS = ["en", "uz", "ru"];
  var KEY = "sa_lang";
  var current = "en";

  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && LANGS.indexOf(q) > -1) return q;
    try { var s = localStorage.getItem(KEY); if (s && LANGS.indexOf(s) > -1) return s; } catch (e) {}
    var nav = (navigator.languages || [navigator.language || "en"]).map(function (l) { return String(l).slice(0, 2).toLowerCase(); });
    for (var i = 0; i < nav.length; i++) if (LANGS.indexOf(nav[i]) > -1) return nav[i];
    return "en";
  }

  function t(key) {
    var d = T[current] || T.en;
    return d[key] !== undefined ? d[key] : T.en[key];
  }

  function restartTyped() {
    var el = document.querySelector(".typed");
    if (!el || typeof Typed === "undefined") return;
    var items = t("typed");
    el.setAttribute("data-typed-items", items.join(","));
    if (window.saTyped && typeof window.saTyped.destroy === "function") window.saTyped.destroy();
    window.saTyped = new Typed(".typed", { strings: items, loop: true, typeSpeed: 100, backSpeed: 50, backDelay: 2000 });
  }

  function apply(lang) {
    current = LANGS.indexOf(lang) > -1 ? lang : "en";
    document.documentElement.lang = current;
    document.documentElement.setAttribute("data-lang", current);
    document.title = t("page_title");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("page_desc"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) { el.setAttribute("title", t(el.getAttribute("data-i18n-title"))); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });

    document.querySelectorAll(".sa-lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === current));
    });

    document.querySelectorAll(".sa-year").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
    restartTyped();
    try { localStorage.setItem(KEY, current); } catch (e) {}
  }

  window.saT = t;
  window.saSetLang = apply;

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".sa-lang-switch button");
    if (b) { e.preventDefault(); apply(b.getAttribute("data-lang")); }
  });

  current = pick();
  document.documentElement.lang = current;
  document.documentElement.setAttribute("data-lang", current);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { apply(current); });
  else apply(current);
})();
