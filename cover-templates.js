/* Folio Cover Studio — template registry and cover renderer */
(function () {
  "use strict";

  const DOC_TYPES = {
    assignment: { en: "Assignment", bn: "অ্যাসাইনমেন্ট", by: "bySubmitted", to: "toInstructor" },
    lab: { en: "Lab Report", bn: "ল্যাব রিপোর্ট", by: "bySubmitted", to: "toInstructor" },
    project: { en: "Project Report", bn: "প্রজেক্ট রিপোর্ট", by: "bySubmitted", to: "toInstructor" },
    thesis: { en: "Thesis", bn: "থিসিস", by: "byResearcher", to: "toSupervisor" },
    research: { en: "Research Paper", bn: "রিসার্চ পেপার", by: "byAuthor", to: "toSupervisor" },
    presentation: { en: "Presentation", bn: "প্রেজেন্টেশন", by: "byPresented", to: "toInstructor" },
    case: { en: "Case Study", bn: "কেস স্টাডি", by: "byPrepared", to: "toFaculty" },
    term: { en: "Term Paper", bn: "টার্ম পেপার", by: "bySubmitted", to: "toInstructor" }
  };

  const THEMES = [
    { id: "navy", name: "Navy", bn: "নেভি", color: "oklch(38% 0.095 250)", hex: "#1e3a5f" },
    { id: "forest", name: "Forest", bn: "ফরেস্ট", color: "oklch(41% 0.078 158)", hex: "#245c45" },
    { id: "oxblood", name: "Oxblood", bn: "অক্সব্লাড", color: "oklch(39% 0.105 18)", hex: "#7a2f3a" },
    { id: "slate", name: "Slate", bn: "স্লেট", color: "oklch(41% 0.021 250)", hex: "#3d4650" },
    { id: "teal", name: "Teal", bn: "টিল", color: "oklch(42% 0.072 195)", hex: "#0d5f63" },
    { id: "cobalt", name: "Cobalt", bn: "কোবাল্ট", color: "oklch(44% 0.165 264)", hex: "#254bb3" },
    { id: "plum", name: "Plum", bn: "প্লাম", color: "oklch(37% 0.095 325)", hex: "#5c2d5d" },
    { id: "terracotta", name: "Terracotta", bn: "টেরাকোটা", color: "oklch(49% 0.118 44)", hex: "#9a4d2d" },
    { id: "mustard", name: "Mustard", bn: "মাস্টার্ড", color: "oklch(52% 0.1 86)", hex: "#8f6a1f" },
    { id: "graphite", name: "Graphite", bn: "গ্রাফাইট", color: "oklch(31% 0.006 250)", hex: "#2b2b2f" }
  ];

  const FONT_PAIRS = [
    {
      id: "scholar", name: "Source Serif · Instrument Sans",
      head: '"Source Serif 4", Georgia, serif', body: '"Instrument Sans", sans-serif',
      specimen: '"Source Serif 4", Georgia, serif',
      note: { en: "Warm, scholarly, and quietly confident.", bn: "উষ্ণ, পাণ্ডিত্যপূর্ণ এবং প্রশান্ত।" }
    },
    {
      id: "editorial", name: "Playfair Display · DM Sans",
      head: '"Playfair Display", Georgia, serif', body: '"DM Sans", sans-serif',
      specimen: '"Playfair Display", Georgia, serif',
      note: { en: "Editorial contrast with a modern finish.", bn: "আধুনিক পরিসরের সঙ্গে সম্পাদকীয় বৈপরীত্য।" }
    },
    {
      id: "modern", name: "Instrument Sans · Instrument Sans",
      head: '"Instrument Sans", sans-serif', body: '"Instrument Sans", sans-serif',
      specimen: '"Instrument Sans", sans-serif',
      note: { en: "Precise, neutral, software-native.", bn: "স্পষ্ট, নিরপেক্ষ, সফটওয়্যার-ঘেঁষা।" }
    },
    {
      id: "technical", name: "IBM Plex Sans · IBM Plex Mono",
      head: '"IBM Plex Sans", sans-serif', body: '"IBM Plex Sans", sans-serif',
      specimen: '"IBM Plex Sans", sans-serif',
      note: { en: "Engineered detail with a lab-report edge.", bn: "ল্যাব-রিপোর্টের ছোঁয়ায় প্রকৌশলী বিস্তার।" }
    },
    {
      id: "bangla-serif", name: "Noto Serif Bengali · Noto Sans Bengali",
      head: '"Noto Serif Bengali", serif', body: '"Noto Sans Bengali", sans-serif',
      specimen: '"Noto Serif Bengali", serif',
      note: { en: "A formal Bengali pairing, set with care.", bn: "যত্নে সাজানো আনুষ্ঠানিক বাংলা ফন্ট জোড়া।" }
    },
    {
      id: "bangla-sans", name: "Noto Sans Bengali · Instrument Sans",
      head: '"Noto Sans Bengali", sans-serif', body: '"Instrument Sans", "Noto Sans Bengali", sans-serif',
      specimen: '"Noto Sans Bengali", sans-serif',
      note: { en: "Clean Bengali display with a neutral body.", bn: "নিরপেক্ষ বডির সঙ্গে পরিচ্ছন্ন বাংলা শিরোনাম।" }
    }
  ];

  const TEMPLATES = [
    {
      id: "classic", name: "Classic Border", bn: "ক্লাসিক বর্ডার", note: "Serif · Framed", noteBn: "সেরিফ · ফ্রেম", defaultBorder: "double",
      layout: (x, d) => `
        <div class="cv-content">
          ${x.head({ variant: "stack" })}
          <div class="cv-hero">${x.titleBlock({ center: true })}</div>
          <div class="cv-rule"></div>
          ${x.meta()}
          ${x.people()}
        </div>
        ${x.footer()}`
    },
    {
      id: "minimal", name: "Modern Minimal", bn: "মডার্ন মিনিমাল", note: "Airy · Left-set", noteBn: "খোলামেলা · বাম", defaultBorder: "none",
      layout: (x, d) => `
        <span class="cv-accent-block" aria-hidden="true"></span>
        <div class="cv-content">
          <div class="cv-topline">${x.head()}${x.kicker()}</div>
          <div class="cv-hero">${x.titleBlock({ kicker: false })}</div>
          ${x.meta()}
          ${x.people()}
        </div>
        ${x.footer()}`
    },
    {
      id: "corporate", name: "Corporate Header", bn: "কর্পোরেট হেডার", note: "Structured · Bold", noteBn: "সুশৃঙ্খল · বোল্ড", defaultBorder: "none",
      layout: (x, d) => `
        <div class="cv-corp-band" aria-hidden="true"></div>
        <span class="cv-corp-mark">${esc(d.docLabel)}</span>
        ${x.head()}
        <div class="cv-content">
          <div class="cv-hero">${x.titleBlock()}</div>
          ${x.meta()}
          ${x.people()}
        </div>
        ${x.footer()}`
    },
    {
      id: "sidebar", name: "Sidebar Accent", bn: "সাইডবার অ্যাকসেন্ট", note: "Vertical · Editorial", noteBn: "উল্লম্ব · সম্পাদকীয়", defaultBorder: "none",
      layout: (x, d) => `
        <aside class="cv-rail">
          ${x.logoMark()}
          <span class="cv-rail-mark" aria-hidden="true"></span>
          <span class="cv-rail-word">${esc(d.railWord)}</span>
          <div class="cv-rail-bottom"><span class="cv-rail-line"></span><span class="cv-rail-year">${esc(d.year)}</span></div>
        </aside>
        <div class="cv-content">
          ${x.head({ noLogo: true })}
          <div class="cv-hero">${x.titleBlock()}</div>
          ${x.meta()}
          ${x.people()}
        </div>
        ${x.footer()}`
    },
    {
      id: "academic", name: "Academic Formal", bn: "অ্যাকাডেমিক ফর্মাল", note: "Seal · Centered", noteBn: "সিল · কেন্দ্র", defaultBorder: "ornamental",
      layout: (x, d) => `
        <div class="cv-content">
          ${x.seal()}
          <div class="cv-head cv-head-stack">
            <div class="cv-identity">
              ${d.f.university ? `<span class="cv-university">${esc(d.f.university)}</span>` : ""}
              ${d.f.department ? `<span class="cv-department">${esc(d.f.department)}</span>` : ""}
            </div>
          </div>
          <div class="cv-hero">${x.titleBlock({ center: true })}</div>
          <div class="cv-diamond-rule" aria-hidden="true"><i></i></div>
          ${x.meta()}
          ${x.people()}
        </div>
        ${x.footer()}`
    },
    {
      id: "gradient", name: "Gradient Banner", bn: "গ্রেডিয়েন্ট ব্যানার", note: "Bold · Layered", noteBn: "সাহসী · স্তরিত", defaultBorder: "none",
      layout: (x, d) => `
        <div class="cv-banner">
          ${x.head()}
          ${x.kicker()}
        </div>
        <div class="cv-card">${x.titleBlock({ kicker: false })}</div>
        <div class="cv-lower">
          ${x.meta()}
          ${x.people()}
        </div>
        ${x.footer()}`
    },
    {
      id: "geometric", name: "Geometric", bn: "জিওমেট্রিক", note: "Shapes · Modern", noteBn: "আকৃতি · আধুনিক", defaultBorder: "single",
      layout: (x, d) => `
        <div class="cv-shape shape-a" aria-hidden="true"></div>
        <div class="cv-shape shape-b" aria-hidden="true"></div>
        <div class="cv-shape shape-c" aria-hidden="true"></div>
        <div class="cv-shape shape-d" aria-hidden="true"></div>
        <div class="cv-content">
          ${x.head()}
          <div class="cv-hero">${x.titleBlock()}</div>
          ${x.meta()}
          ${x.people()}
        </div>
        ${x.footer()}`
    },
    {
      id: "dark", name: "Dark Elegant", bn: "ডার্ক এলিগ্যান্ট", note: "Nocturne · Gold", noteBn: "রাত্রিকালীন · সোনালি", defaultBorder: "single",
      layout: (x, d) => `
        <div class="cv-glow" aria-hidden="true"></div>
        <div class="cv-content">
          ${x.head()}
          <div class="cv-hero">${x.titleBlock({ center: true })}</div>
          ${x.meta()}
          ${x.people()}
        </div>
        ${x.footer()}`
    }
  ];


  const esc = (value) => String(value == null ? "" : value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const clean = (value) => String(value == null ? "" : value).trim();
  const initials = (value) => {
    const words = clean(value).split(/\s+/).filter((w) => w && !/^(of|and|the|for|at|in)$/i.test(w));
    return words.slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "FU";
  };
  const acronym = (value) => {
    const words = clean(value).split(/\s+/)
      .filter((w) => w && !/^(of|and|the|for|at|in|department|dept\.?|&)$/i.test(w));
    return words.map((w) => w[0]).join("").toUpperCase().slice(0, 6) || clean(value).slice(0, 12);
  };
  const formatDate = (iso, lang) => {
    if (!clean(iso)) return "";
    const date = new Date(iso + "T12:00:00");
    if (Number.isNaN(date.getTime())) return clean(iso);
    try {
      return new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-GB", {
        day: "numeric", month: "long", year: "numeric"
      }).format(date);
    } catch (_) { return iso; }
  };

  function buildData(state, t, qrSrc) {
    const f = state.fields || {};
    const doc = DOC_TYPES[state.docType] || DOC_TYPES.assignment;
    const lang = state.lang === "bn" ? "bn" : "en";
    const members = (state.members || []).filter((m) => clean(m.name));
    const course = [clean(f.courseId), clean(f.courseName)].filter(Boolean).join(" — ");
    const meta = [];
    if (clean(f.semester)) meta.push({ k: t("semesterMeta"), v: f.semester });
    if (state.docType === "lab" && clean(f.expNo)) meta.push({ k: t("experimentMeta"), v: f.expNo });
    if (state.docType === "lab" && clean(f.labPartner)) meta.push({ k: t("partnerMeta"), v: f.labPartner });
    const hasUniversity = clean(f.university) || clean(f.department) || state.logo;
    const hasBy = state.submitMode === "group" ? members.length > 0 : clean(f.submitterName);
    const hasTo = clean(f.instructor) || clean(f.designation) || clean(f.instructorDept);
    const empty = !clean(f.title) && !clean(f.subtitle) && !course && !hasUniversity && !hasBy && !hasTo;
    return {
      f, doc, lang, members, course, meta, empty,
      docLabel: lang === "bn" ? doc.bn : doc.en,
      byLabel: t(doc.by), toLabel: t(doc.to),
      dateLabel: formatDate(f.date, lang),
      year: clean(f.date).slice(0, 4) || String(new Date().getFullYear()),
      title: clean(f.title), subtitle: clean(f.subtitle),
      titleClass: clean(f.title).length > 104 ? "title-xs" : clean(f.title).length > 67 ? "title-sm" : "",
      qrSrc: qrSrc || "",
      railWord: clean(f.department)
        ? (clean(f.department).length > 28 ? acronym(f.department) : clean(f.department))
        : (lang === "bn" ? doc.bn : doc.en),
      hasUniversity, hasBy, hasTo
    };
  }

  function render(state, t, qrSrc) {
    const d = buildData(state, t, qrSrc);
    const tpl = TEMPLATES.find((x) => x.id === state.template) || TEMPLATES[0];
    if (!tpl) return "";
    const f = d.f;

    const logoMark = (opts = {}) => {
      if (opts.noLogo) return "";
      if (state.logo) return `<img class="cv-logo" src="${state.logo}" alt="">`;
      return "";
    };

    const head = (opts = {}) => {
      const logo = logoMark(opts);
      const identity = (clean(f.university) || clean(f.department))
        ? `<div class="cv-identity">
            ${clean(f.university) ? `<span class="cv-university">${esc(f.university)}</span>` : ""}
            ${clean(f.department) ? `<span class="cv-department">${esc(f.department)}</span>` : ""}
          </div>` : "";
      if (!logo && !identity) return "";
      const variant = opts.variant === "stack" ? "cv-head-stack" : "cv-head-row";
      return `<header class="cv-head ${variant}">${logo}${identity}</header>`;
    };

    const kicker = () => `<span class="cv-kicker">${esc(d.docLabel)}</span>`;

    const titleBlock = (opts = {}) => {
      const showKicker = opts.kicker !== false;
      const showCourse = opts.course !== false;
      const bits = [];
      if (showKicker) bits.push(kicker());
      if (d.title) bits.push(`<h1 class="cv-title">${esc(d.title)}</h1>`);
      if (d.subtitle) bits.push(`<p class="cv-subtitle">${esc(d.subtitle)}</p>`);
      if (showCourse && d.course) {
        const rows = [["courseCodeLabel", clean(f.courseId)], ["courseNameLabel", clean(f.courseName)]]
          .filter((row) => row[1])
          .map(([key, value]) => `<span><b>${esc(t(key))}:</b> ${esc(value)}</span>`);
        bits.push(`<p class="cv-course">${rows.join("")}</p>`);
      }
      return `<div class="cv-titleblock${opts.center ? " cv-center" : ""}">${bits.join("")}</div>`;
    };

    const members = () => {
      if (state.memberLayout === "list") {
        return `<div class="cv-members cv-members-list">${d.members.map((m) => `
          <div class="cv-member-row">
            <span class="cv-member-main"><strong>${esc(m.name)}</strong><small>${[m.id, m.batch].filter(Boolean).map(esc).join(" · ")}</small></span>
            ${m.role ? `<span class="cv-member-role">${esc(m.role)}</span>` : ""}
          </div>`).join("")}</div>`;
      }
      if (state.memberLayout === "card") {
        return `<div class="cv-members cv-members-cards">${d.members.map((m) => `
          <div class="cv-member-card">
            <strong>${esc(m.name)}</strong>
            <small>${[m.id, m.batch].filter(Boolean).map(esc).join(" · ")}</small>
            ${m.role ? `<em>${esc(m.role)}</em>` : ""}
          </div>`).join("")}</div>`;
      }
      return `<div class="cv-members cv-members-table"><table>
        <thead><tr><th>${esc(t("nameShort"))}</th><th>${esc(t("idShort"))}</th><th>${esc(t("batchShort"))}</th><th>${esc(t("roleShort"))}</th></tr></thead>
        <tbody>${d.members.map((m) => `<tr>
          <td class="mem-name">${esc(m.name)}</td><td>${esc(m.id)}</td><td>${esc(m.batch)}</td><td>${esc(m.role)}</td>
        </tr>`).join("")}</tbody>
      </table></div>`;
    };

    const people = () => {
      if (!d.hasBy && !d.hasTo) return "";
      const by = () => {
        if (state.submitMode === "group") return members();
        const p = [];
        if (clean(f.submitterName)) p.push(`<span class="cv-person-name">${esc(f.submitterName)}</span>`);
        const detail = [f.submitterId, f.batch].filter(Boolean).map(esc).join(" · ");
        if (detail) p.push(`<span class="cv-person-meta">${detail}</span>`);
        return p.join("");
      };
      const to = () => {
        const p = [];
        if (clean(f.instructor)) p.push(`<span class="cv-person-name">${esc(f.instructor)}</span>`);
        if (clean(f.designation)) p.push(`<span class="cv-person-meta">${esc(f.designation)}</span>`);
        if (clean(f.instructorDept)) p.push(`<span class="cv-person-meta">${esc(f.instructorDept)}</span>`);
        return p.join("");
      };
      const items = [];
      if (d.hasBy) items.push(`<div class="cv-submit"><span class="cv-label">${esc(d.byLabel)}</span>${by()}</div>`);
      if (d.hasTo) items.push(`<div class="cv-submit"><span class="cv-label">${esc(d.toLabel)}</span>${to()}</div>`);
      const wide = state.submitMode === "group" && state.memberLayout === "table" && d.members.length > 0;
      const cls = items.length === 1 ? " single" : wide ? " people-wide" : "";
      return `<div class="cv-people${cls}">${items.join("")}</div>`;
    };

    const meta = () => {
      if (!d.meta.length) return "";
      return `<div class="cv-meta${d.meta.length === 1 ? " one" : ""}">${d.meta.map((m) => `
        <div class="cv-meta-item"><span class="cv-meta-k">${esc(m.k)}</span><span class="cv-meta-v">${esc(m.v)}</span></div>
      `).join("")}</div>`;
    };

    const qr = () => {
      if (!state.showQR || !d.qrSrc) return "";
      return `<div class="cv-qr"><img src="${d.qrSrc}" alt=""><span>${esc(t("scanDetails"))}</span></div>`;
    };

    const footer = () => {
      const q = qr();
      if (!d.dateLabel && !q) return "";
      return `<footer class="cv-footer">
        <div class="cv-date">${d.dateLabel ? `<span class="cv-date-k">${esc(t("dateMeta"))}</span><span class="cv-date-v">${esc(d.dateLabel)}</span>` : ""}</div>
        ${q}
      </footer>`;
    };

    const seal = () => {
      if (state.logo) return `<div class="cv-seal"><img class="cv-logo" src="${state.logo}" alt=""></div>`;
      return "";
    };

    const x = { head, logoMark, kicker, titleBlock, meta, people, footer, qr, seal };
    if (d.empty) {
      const mark = state.logo
        ? `<img class="cv-logo cv-empty-logo" src="${state.logo}" alt="">`
        : `<div class="cv-empty-mark" aria-hidden="true"></div>`;
      return `<div class="cv-empty">
        ${mark}
        ${kicker()}
        <h1>${esc(t("emptyTitle"))}</h1>
        <p>${esc(t("emptyBody"))}</p>
        <span class="cv-empty-meta">A4 · 210 × 297 mm</span>
      </div>`;
    }
    return tpl.layout(x, d);
  }

  window.FolioTemplates = { DOC_TYPES, THEMES, FONT_PAIRS, TEMPLATES, render, initials, formatDate };
})();
