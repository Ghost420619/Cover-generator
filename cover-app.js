/* Folio Cover Studio — application logic */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const clone = (value) => JSON.parse(JSON.stringify(value));
  const clean = (v) => String(v == null ? "" : v).trim();
  const pad = (n) => String(n).padStart(2, "0");
  const todayISO = () => {
    const d = new Date();
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  };
  const DATA = window.FolioTemplates;
  const STORE_KEY = "folio.cover.state.v2";
  const PROFILE_KEY = "folio.cover.profiles.v2";
  const UI_KEY = "folio.cover.ui.v2";

  const I18N = {
    en: {
      shuffle: "Shuffle", export: "Export", download: "Download", localOnly: "Stays on your device",
      courseCodeLabel: "Course Code", courseNameLabel: "Course Name",
      exportPdf: "Print-ready PDF", exportPdfHint: "A4 · exact preview", exportPng: "High-resolution PNG",
      exportPngHint: "2.5× · transparent-free", exportDocx: "Editable Word file", exportDocxHint: "Text version, ready to edit",
      print: "Print preview", printHint: "Open the browser print dialog", edit: "Edit", preview: "Preview",
      content: "Content", design: "Design", extras: "Extras", savedLocally: "Saved locally",
      shortcuts: "Keyboard shortcuts", undo: "Undo", redo: "Redo", closeMenus: "Close menus", done: "Done",
      privacyNote: "Your logo, profiles, and document details never leave this browser.",
      document: "Document", coverDetails: "Cover details", coverHint: "Fill in the brief. The page composes itself on the right.",
      theDocument: "The document", documentType: "Document type", title: "Title",
      titlePlaceholder: "e.g. Comparative Analysis of Sorting Algorithms", subtitle: "Subtitle", optional: "optional",
      subtitlePlaceholder: "A short supporting line", date: "Date of submission", semester: "Semester / term",
      semesterPlaceholder: "Fall 2026", course: "Course", courseId: "Course ID", courseName: "Course name",
      institution: "Institution", university: "University name", department: "Department",
      submittedBy: "Submitted by", single: "Single", group: "Group", fullName: "Full name", studentId: "Student ID",
      batch: "Batch / section", members: "Group members", addMember: "Add member", memberLayout: "Layout on the cover",
      layoutTable: "Table", layoutList: "List", layoutCards: "Cards", submittedTo: "Submitted to",
      instructor: "Instructor / supervisor", designation: "Designation", instructorDept: "Department / affiliation",
      labDetails: "Lab details", labReport: "Lab report", experimentNo: "Experiment no.", labPartner: "Lab partner",
      visualDirection: "Visual direction", designStudio: "Design studio", designHint: "Pick a structure, then tune the voice of the page.",
      template: "Template", colorTheme: "Color theme", customColor: "Custom color", customColorHint: "Pick any accent",
      typography: "Typography", fontPairing: "Font pairing", layout: "Layout", borderStyle: "Border style",
      borderNone: "None", borderSingle: "Single", borderDouble: "Double", ornamental: "Ornamental",
      spacing: "Spacing", compact: "Compact", balanced: "Balanced", airy: "Airy", textAlignment: "Text alignment",
      alignLeft: "Left", alignCenter: "Center", logo: "University logo", uploadLogo: "Drop a logo or browse",
      logoHint: "Download your university's logo, then add it here · PNG, JPG, WebP, SVG", logoSize: "Logo size", logoPosition: "Logo position",
      left: "Left", center: "Center", right: "Right", finishingTouches: "Finishing touches", watermark: "Watermark",
      watermarkHint: "A faint mark across the page", watermarkText: "Watermark text", qrCode: "QR code",
      qrHint: "Generated locally from the cover details", qrContent: "QR content",
      qrPlaceholder: "Auto · institution, document, submitter", workflow: "Workflow", extrasTitle: "Finishing desk",
      extrasHint: "Reuse details, stitch a document, and take the page with you.", profiles: "Saved profiles",
      profilesHint: "Keep institution, course, and people details ready for the next submission.",
      savedProfiles: "Your profiles", loadProfile: "Load profile", saveProfile: "Save current details",
      fileExport: "File & export", fileName: "File name", stitch: "Stitch a PDF",
      stitchHint: "Attach your existing report. The cover is placed first, then the original pages follow.",
      attachPdf: "Attach an existing PDF", attachPdfHint: "Read locally · never uploaded", workspace: "Workspace",
      loadSample: "Load sample cover", newCover: "Start a blank cover", fit: "Fit", file: "File",
      previewNote: "Nothing uploaded", page: "page", pages: "pages", dateMeta: "Date of submission",
      semesterMeta: "Semester", experimentMeta: "Experiment", partnerMeta: "Lab partner", scanDetails: "Scan for details",
      nameShort: "Name", idShort: "ID", batchShort: "Batch", roleShort: "Role",
      bySubmitted: "Submitted by", byResearcher: "Researcher", byAuthor: "Author", byPresented: "Presented by",
      byPrepared: "Prepared by", toInstructor: "Submitted to", toSupervisor: "Supervisor", toFaculty: "Faculty",
      emptyTitle: "Your cover starts here.", emptyBody: "Add a title, your name, and your institution on the left. The page will come to life as you type.",
      profileNamePrompt: "Name this profile", profileName: "Profile name", profileNamePlaceholder: "e.g. CSE 2204 · Fall 2026", deleteProfile: "Delete this profile?", noProfiles: "No saved profiles yet",
      profileSaved: "Profile saved locally", profileLoaded: "Profile loaded", noProfile: "Save a profile first",
      stitchError: "That PDF could not be read. Please try another file.", stitchReady: "PDF attached · cover will be merged first",
      stitchRemoved: "Attached PDF removed", exporting: "Preparing your file…", pdfReady: "PDF ready",
      pngReady: "PNG ready", docxReady: "DOCX ready", exportError: "Export failed. Check your connection and try again.",
      qrUnavailable: "QR library could not load.", cleared: "Blank cover ready", sampleLoaded: "Sample cover loaded",
      fileNameAuto: "File name regenerated", imageTooLarge: "That image is too large. Try one under 8 MB.",
      logoReady: "Logo added", logoRemoved: "Logo removed", storageFull: "Browser storage is full. The last change was not saved.",
      merged: "merged", coverOnly: "Cover exported without the attached PDF", pdfReadError: "The attached PDF could not be merged.",
      close: "Close", addFirstMember: "Add at least one member", profileNameEmpty: "Profile name cannot be empty",
      memberRemoved: "Member removed", restore: "Restore", darkMode: "Dark interface", lightMode: "Light interface",
      docxNote: "A clean, editable text version is generated from your cover details.",
      invalidFile: "Please choose a PDF file.", profileDelete: "Profile deleted",
      copyName: "Copy", copied: "File name copied", noName: "cover-page"
    },
    bn: {
      shuffle: "এলোমেলো", export: "এক্সপোর্ট", download: "ডাউনলোড", localOnly: "আপনার ডিভাইসেই থাকে",
      courseCodeLabel: "কোর্স কোড", courseNameLabel: "কোর্সের নাম",
      exportPdf: "প্রিন্ট-রেডি পিডিএফ", exportPdfHint: "A4 · হুবহু প্রিভিউ", exportPng: "উচ্চ রেজোলিউশন PNG",
      exportPngHint: "২.৫× · স্বচ্ছ নয়", exportDocx: "সম্পাদনযোগ্য Word ফাইল", exportDocxHint: "টেক্সট সংস্করণ, সম্পাদনার জন্য প্রস্তুত",
      print: "প্রিভিউ প্রিন্ট", printHint: "ব্রাউজারের প্রিন্ট ডায়ালগ খুলুন", edit: "সম্পাদনা", preview: "প্রিভিউ",
      content: "বিষয়বস্তু", design: "ডিজাইন", extras: "অতিরিক্ত", savedLocally: "লোকালি সংরক্ষিত",
      shortcuts: "কীবোর্ড শর্টকাট", undo: "আনডু", redo: "রিডু", closeMenus: "মেনু বন্ধ করুন", done: "সম্পন্ন",
      privacyNote: "আপনার লোগো, প্রোফাইল ও নথির তথ্য কখনও এই ব্রাউজার ছেড়ে যায় না।",
      document: "নথি", coverDetails: "কভারের বিবরণ", coverHint: "তথ্যগুলো লিখুন। ডান পাশে পৃষ্ঠাটি নিজে থেকে সাজবে।",
      theDocument: "নথি", documentType: "নথির ধরন", title: "শিরোনাম",
      titlePlaceholder: "যেমন: Sorting Algorithms-এর তুলনামূলক বিশ্লেষণ", subtitle: "উপশিরোনাম", optional: "ঐচ্ছিক",
      subtitlePlaceholder: "সংক্ষিপ্ত সহায়ক লাইন", date: "জমাদানের তারিখ", semester: "সেমিস্টার / টার্ম",
      semesterPlaceholder: "Fall 2026", course: "কোর্স", courseId: "কোর্স আইডি", courseName: "কোর্সের নাম",
      institution: "প্রতিষ্ঠান", university: "বিশ্ববিদ্যালয়ের নাম", department: "বিভাগ",
      submittedBy: "জমা দিয়েছেন", single: "একক", group: "দল", fullName: "পূর্ণ নাম", studentId: "শিক্ষার্থী আইডি",
      batch: "ব্যাচ / সেকশন", members: "দলের সদস্য", addMember: "সদস্য যোগ করুন", memberLayout: "কভারে বিন্যাস",
      layoutTable: "টেবিল", layoutList: "তালিকা", layoutCards: "কার্ড", submittedTo: "জমা দেওয়া হয়েছে",
      instructor: "শিক্ষক / সুপারভাইজার", designation: "পদবি", instructorDept: "বিভাগ / সংশ্লিষ্টতা",
      labDetails: "ল্যাবের বিবরণ", labReport: "ল্যাব রিপোর্ট", experimentNo: "পরীক্ষা নম্বর", labPartner: "ল্যাব পার্টনার",
      visualDirection: "ভিজ্যুয়াল দিক", designStudio: "ডিজাইন স্টুডিও", designHint: "একটি কাঠামো বেছে নিন, তারপর পৃষ্ঠার ভঙ্গি ঠিক করুন।",
      template: "টেমপ্লেট", colorTheme: "রঙের থিম", customColor: "কাস্টম রঙ", customColorHint: "যেকোনো অ্যাকসেন্ট বেছে নিন",
      typography: "টাইপোগ্রাফি", fontPairing: "ফন্ট জোড়া", layout: "লেআউট", borderStyle: "বর্ডার স্টাইল",
      borderNone: "নেই", borderSingle: "একক", borderDouble: "দ্বিগুণ", ornamental: "অলংকৃত",
      spacing: "স্পেসিং", compact: "ঘন", balanced: "ভারসাম্যপূর্ণ", airy: "খোলামেলা", textAlignment: "টেক্সট অ্যালাইনমেন্ট",
      alignLeft: "বাম", alignCenter: "কেন্দ্র", logo: "বিশ্ববিদ্যালয়ের লোগো", uploadLogo: "লোগো ফেলুন বা ব্রাউজ করুন",
      logoHint: "বিশ্ববিদ্যালয়ের লোগো ডাউনলোড করে এখানে যোগ করুন · PNG, JPG, WebP, SVG", logoSize: "লোগোর আকার", logoPosition: "লোগোর অবস্থান",
      left: "বাম", center: "কেন্দ্র", right: "ডান", finishingTouches: "শেষ স্পর্শ", watermark: "ওয়াটারমার্ক",
      watermarkHint: "পৃষ্ঠাজুড়ে হালকা ছাপ", watermarkText: "ওয়াটারমার্ক টেক্সট", qrCode: "কিউআর কোড",
      qrHint: "কভারের তথ্য থেকে লোকালি তৈরি", qrContent: "কিউআর কনটেন্ট",
      qrPlaceholder: "অটো · প্রতিষ্ঠান, নথি, জমাদাতা", workflow: "ওয়ার্কফ্লো", extrasTitle: "ফিনিশিং ডেস্ক",
      extrasHint: "তথ্য পুনরায় ব্যবহার করুন, নথি জোড়া দিন এবং পৃষ্ঠাটি নিয়ে যান।", profiles: "সংরক্ষিত প্রোফাইল",
      profilesHint: "পরবর্তী জমাদানের জন্য প্রতিষ্ঠান, কোর্স ও ব্যক্তির তথ্য প্রস্তুত রাখুন।",
      savedProfiles: "আপনার প্রোফাইল", loadProfile: "প্রোফাইল লোড", saveProfile: "বর্তমান তথ্য সংরক্ষণ",
      fileExport: "ফাইল ও এক্সপোর্ট", fileName: "ফাইলের নাম", stitch: "পিডিএফ জোড়া দিন",
      stitchHint: "আপনার বিদ্যমান রিপোর্ট সংযুক্ত করুন। আগে কভার, তারপর মূল পৃষ্ঠাগুলো বসবে।",
      attachPdf: "বিদ্যমান পিডিএফ সংযুক্ত করুন", attachPdfHint: "লোকালি পড়া হয় · আপলোড হয় না", workspace: "ওয়ার্কস্পেস",
      loadSample: "নমুনা কভার লোড", newCover: "ফাঁকা কভার শুরু", fit: "ফিট", file: "ফাইল",
      previewNote: "কিছু আপলোড হয় না", page: "পৃষ্ঠা", pages: "পৃষ্ঠা", dateMeta: "জমাদানের তারিখ",
      semesterMeta: "সেমিস্টার", experimentMeta: "পরীক্ষা", partnerMeta: "ল্যাব পার্টনার", scanDetails: "বিস্তারিত দেখুন",
      nameShort: "নাম", idShort: "আইডি", batchShort: "ব্যাচ", roleShort: "ভূমিকা",
      bySubmitted: "জমা দিয়েছেন", byResearcher: "গবেষক", byAuthor: "লেখক", byPresented: "উপস্থাপন করেছেন",
      byPrepared: "প্রস্তুত করেছেন", toInstructor: "জমা দেওয়া হয়েছে", toSupervisor: "সুপারভাইজার", toFaculty: "শিক্ষক",
      emptyTitle: "আপনার কভার এখানেই শুরু।", emptyBody: "বাঁ দিকে শিরোনাম, নাম ও প্রতিষ্ঠান লিখুন। টাইপ করার সঙ্গে সঙ্গে পৃষ্ঠাটি জীবন্ত হয়ে উঠবে।",
      profileNamePrompt: "প্রোফাইলের নাম দিন", profileName: "প্রোফাইলের নাম", profileNamePlaceholder: "যেমন: CSE 2204 · Fall 2026", deleteProfile: "এই প্রোফাইলটি মুছবেন?", noProfiles: "এখনও কোনো প্রোফাইল নেই",
      profileSaved: "প্রোফাইল লোকালি সংরক্ষিত", profileLoaded: "প্রোফাইল লোড হয়েছে", noProfile: "আগে একটি প্রোফাইল সংরক্ষণ করুন",
      stitchError: "পিডিএফটি পড়া যায়নি। অন্য ফাইল চেষ্টা করুন।", stitchReady: "পিডিএফ সংযুক্ত · কভার আগে বসবে",
      stitchRemoved: "সংযুক্ত পিডিএফ সরানো হয়েছে", exporting: "ফাইল প্রস্তুত হচ্ছে…", pdfReady: "পিডিএফ প্রস্তুত",
      pngReady: "PNG প্রস্তুত", docxReady: "DOCX প্রস্তুত", exportError: "এক্সপোর্ট ব্যর্থ হয়েছে। সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।",
      qrUnavailable: "কিউআর লাইব্রেরি লোড হয়নি।", cleared: "ফাঁকা কভার প্রস্তুত", sampleLoaded: "নমুনা কভার লোড হয়েছে",
      fileNameAuto: "ফাইলের নাম নতুন করে তৈরি", imageTooLarge: "ছবিটি খুব বড়। ৮ MB-এর কম ছবি ব্যবহার করুন।",
      logoReady: "লোগো যোগ হয়েছে", logoRemoved: "লোগো সরানো হয়েছে", storageFull: "ব্রাউজার স্টোরেজ পূর্ণ। সর্বশেষ পরিবর্তন সংরক্ষিত হয়নি।",
      merged: "যোগ হয়েছে", coverOnly: "সংযুক্ত পিডিএফ ছাড়া কভার এক্সপোর্ট হয়েছে", pdfReadError: "সংযুক্ত পিডিএফ যোগ করা যায়নি।",
      close: "বন্ধ", addFirstMember: "অন্তত একজন সদস্য যোগ করুন", profileNameEmpty: "প্রোফাইলের নাম খালি রাখা যাবে না",
      memberRemoved: "সদস্য সরানো হয়েছে", restore: "পুনরুদ্ধার", darkMode: "ডার্ক ইন্টারফেস", lightMode: "লাইট ইন্টারফেস",
      docxNote: "কভারের তথ্য থেকে পরিষ্কার, সম্পাদনযোগ্য টেক্সট সংস্করণ তৈরি হয়।",
      invalidFile: "একটি পিডিএফ ফাইল বেছে নিন।", profileDelete: "প্রোফাইল মুছে ফেলা হয়েছে",
      copyName: "কপি", copied: "ফাইলের নাম কপি হয়েছে", noName: "cover-page"
    }
  };
  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  const tplName = (tpl) => state.lang === "bn" ? (tpl.bn || tpl.name) : tpl.name;
  const tplNote = (tpl) => state.lang === "bn" ? (tpl.noteBn || tpl.note) : tpl.note;
  const themeName = (theme) => state.lang === "bn" ? (theme.bn || theme.name) : theme.name;

  const SAMPLE_FIELDS = {
    title: "Comparative Analysis of Sorting Algorithms",
    subtitle: "A study of time complexity and practical performance",
    date: "2026-12-01", semester: "Fall 2026",
    courseId: "CSE 2204", courseName: "Data Structures & Algorithms",
    instructor: "Dr. Farhana Ahmed", designation: "Associate Professor",
    instructorDept: "Department of Computer Science & Engineering",
    university: "Northfield University", department: "Department of Computer Science & Engineering",
    submitterName: "Ayaan Rahman", submitterId: "2021-1-60-042", batch: "CSE 60",
    expNo: "03", labPartner: "Nusrat Jahan"
  };
  const EMPTY_FIELDS = {
    title: "", subtitle: "", date: todayISO(), semester: "", courseId: "", courseName: "",
    instructor: "", designation: "", instructorDept: "", university: "", department: "",
    submitterName: "", submitterId: "", batch: "", expNo: "", labPartner: ""
  };

  // The built-in logo comes from default-logo.js; an uploaded one overrides it.
  const activeLogo = () => state.logo || window.FOLIO_DEFAULT_LOGO || "";

  function defaultState() {
    return {
      docType: "lab", template: "classic", theme: "navy", customColor: "#1e3a5f",
      fontPair: "scholar", border: "double", density: "balanced", align: "center",
      logo: "", logoName: "", logoSize: 76, logoPos: "center",
      showWatermark: false, watermarkText: "DRAFT", showQR: false, qrText: "",
      submitMode: "single", memberLayout: "table",
      members: [
        { name: "Ayaan Rahman", id: "2021-1-60-042", batch: "CSE 60", role: "Lead" },
        { name: "Nusrat Jahan", id: "2021-1-60-057", batch: "CSE 60", role: "Co-author" }
      ],
      fields: clone(SAMPLE_FIELDS),
      fileName: "", fileNameTouched: false, lang: "en", uiTheme: "light"
    };
  }

  function mergeState(base, saved) {
    if (!saved || typeof saved !== "object") return base;
    const out = Object.assign({}, base, saved);
    out.fields = Object.assign({}, base.fields, saved.fields || {});
    out.members = Array.isArray(saved.members) ? saved.members.slice(0, 12) : base.members;
    if (!DATA.DOC_TYPES[out.docType]) out.docType = base.docType;
    if (!DATA.TEMPLATES.some((x) => x.id === out.template)) out.template = base.template;
    if (!DATA.THEMES.some((x) => x.id === out.theme) && out.theme !== "custom") out.theme = base.theme;
    if (!DATA.FONT_PAIRS.some((x) => x.id === out.fontPair)) out.fontPair = base.fontPair;
    if (!/^#[0-9a-f]{6}$/i.test(out.customColor || "")) out.customColor = base.customColor;
    out.logoSize = Math.max(40, Math.min(140, Number(out.logoSize) || 76));
    out.lang = out.lang === "bn" ? "bn" : "en";
    out.uiTheme = out.uiTheme === "dark" ? "dark" : "light";
    return out;
  }

  let state;
  try {
    state = mergeState(defaultState(), JSON.parse(localStorage.getItem(STORE_KEY) || "null"));
  } catch (_) { state = defaultState(); }
  let profiles = [];
  try { profiles = JSON.parse(localStorage.getItem(PROFILE_KEY) || "[]"); } catch (_) { profiles = []; }
  if (!Array.isArray(profiles)) profiles = [];
  let stitchFile = null;
  let stitchPages = 0;
  let history = [];
  let historyIndex = -1;
  let historyTimer = 0;
  let saveTimer = 0;
  let currentTab = "content";
  let toastTimer = 0;

  const currentTheme = () => DATA.THEMES.find((x) => x.id === state.theme) || { color: state.customColor, hex: state.customColor };
  const themeColor = () => state.theme === "custom" ? state.customColor : currentTheme().color;
  const themeHex = () => state.theme === "custom" ? state.customColor : (currentTheme().hex || "#1e3a5f");
  const fontPair = () => DATA.FONT_PAIRS.find((x) => x.id === state.fontPair) || DATA.FONT_PAIRS[0];
  const template = () => DATA.TEMPLATES.find((x) => x.id === state.template) || DATA.TEMPLATES[0];
  const docType = () => DATA.DOC_TYPES[state.docType] || DATA.DOC_TYPES.assignment;

  const dom = {
    panelScroll: $("#panelScroll"), panelContent: $("#panel-content"), panelDesign: $("#panel-design"), panelExtras: $("#panel-extras"),
    docType: $("#docType"), templateGrid: $("#templateGrid"), swatchGrid: $("#swatchGrid"), fontPair: $("#fontPair"),
    memberList: $("#memberList"), singleSubmitter: $("#singleSubmitter"), groupSubmitter: $("#groupSubmitter"), labFields: $("#labFields"),
    coverPage: $("#coverPage"), previewType: $("#previewType"), pageCount: $("#pageCount"), previewStage: $("#previewStage"),
    sheetScale: $("#sheetScale"), zoomValue: $("#zoomValue"), fitBtn: $("#fitBtn"), fileName: $("#fileName"), fileNameBottom: $("#fileNameBottom"),
    fileExt: $("#fileExt"), autoNameBtn: $("#autoNameBtn"), saveStatus: $("#saveStatus"), toast: $("#toast"), busy: $("#busy"),
    busyLabel: $("#busyLabel"), logoInput: $("#logoInput"), logoDrop: $("#logoDrop"), logoControls: $("#logoControls"),
    logoThumb: $("#logoThumb"), logoName: $("#logoName"), logoSize: $("#logoSize"), logoSizeOut: $("#logoSizeOut"),
    customColor: $("#customColor"), customColorValue: $("#customColorValue"), themeName: $("#themeName"), templateName: $("#templateName"),
    specimenDisplay: $("#specimenDisplay"), specimenName: $("#specimenName"), specimenLine: $("#specimenLine"),
    watermarkField: $("#watermarkField"), qrField: $("#qrField"), profileSelect: $("#profileSelect"), profileCount: $("#profileCount"),
    profileName: $("#profileName"),
    pdfInput: $("#pdfInput"), pdfDrop: $("#pdfDrop"), stitchInfo: $("#stitchInfo"), stitchName: $("#stitchName"), stitchPages: $("#stitchPages"),
    undoBtn: $("#undoBtn"), redoBtn: $("#redoBtn"), exportMenu: $("#exportMenu"), exportBtn: $("#exportBtn"),
    uiThemeBtn: $("#uiThemeBtn"), langBtn: $("#langBtn"), langLabel: $("#langLabel")
  };

  const getPath = (obj, path) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
  function setPath(obj, path, value) {
    const keys = path.split(".");
    const last = keys.pop();
    const target = keys.reduce((o, k) => o[k], obj);
    target[last] = value;
  }
  const esc = (v) => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const sanitizeName = (value) => clean(value).replace(/[\\/:*?"<>|]+/g, "-").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").slice(0, 82);

  function buildDocTypes() {
    dom.docType.innerHTML = Object.entries(DATA.DOC_TYPES).map(([id, dt]) =>
      `<option value="${id}">${esc(state.lang === "bn" ? dt.bn : dt.en)}</option>`
    ).join("");
    dom.docType.value = state.docType;
  }
  function buildFonts() {
    dom.fontPair.innerHTML = DATA.FONT_PAIRS.map((f) => `<option value="${f.id}">${esc(f.name)}</option>`).join("");
    dom.fontPair.value = state.fontPair;
  }
  function buildTemplates() {
    const thumb = `<span class="tt tt-uni"></span><span class="tt tt-dept"></span><span class="tt tt-seal"></span><span class="tt tt-title"></span><span class="tt tt-rule"></span><span class="tt tt-meta"></span>`;
    dom.templateGrid.innerHTML = DATA.TEMPLATES.map((tpl) => `
      <button type="button" class="tpl-card" role="option" data-template="${tpl.id}" aria-selected="${tpl.id === state.template}" aria-label="${esc(tplName(tpl))}" data-od-id="template-card-${tpl.id}">
        <span class="tpl-thumb thumb-${tpl.id}" aria-hidden="true">${thumb}</span>
        <span class="tpl-label"><strong>${esc(tplName(tpl))}</strong><span>${esc(tplNote(tpl))}</span></span>
      </button>`).join("");
  }
  function buildThemes() {
    dom.swatchGrid.innerHTML = DATA.THEMES.map((theme) => `
      <button type="button" class="swatch" data-theme="${theme.id}" aria-label="${esc(themeName(theme))}" aria-pressed="${state.theme === theme.id}" title="${esc(themeName(theme))}">
        <span class="swatch-color" style="background:${theme.color}"></span>
      </button>`).join("");
  }
  function buildProfiles() {
    if (!profiles.length) {
      dom.profileSelect.innerHTML = `<option value="">${esc(t("noProfiles"))}</option>`;
    } else {
      dom.profileSelect.innerHTML = profiles.map((p, i) => `<option value="${i}">${esc(p.name)}</option>`).join("");
    }
    dom.profileCount.textContent = profiles.length ? `${profiles.length}` : "0";
  }
  function buildMembers() {
    if (!state.members.length) {
      dom.memberList.innerHTML = `<div class="empty-members">${esc(t("addFirstMember"))}</div>`;
      return;
    }
    dom.memberList.innerHTML = state.members.map((m, i) => `
      <div class="member-card" data-od-id="member-${i}">
        <div class="member-card-head"><span class="member-index">MEMBER ${pad(i + 1)}</span>
          <button type="button" class="member-remove" data-remove-member="${i}" aria-label="Remove member ${i + 1}"><svg><use href="#i-x"/></svg></button>
        </div>
        <div class="member-fields">
          <div class="field wide"><label for="member-${i}-name">${esc(t("fullName"))}</label><input class="input" id="member-${i}-name" data-member-index="${i}" data-member-field="name" value="${esc(m.name)}" placeholder="Member name"></div>
          <div class="field"><label for="member-${i}-id">${esc(t("studentId"))}</label><input class="input" id="member-${i}-id" data-member-index="${i}" data-member-field="id" value="${esc(m.id)}" placeholder="ID"></div>
          <div class="field"><label for="member-${i}-batch">${esc(t("batch"))}</label><input class="input" id="member-${i}-batch" data-member-index="${i}" data-member-field="batch" value="${esc(m.batch)}" placeholder="Batch"></div>
          <div class="field wide"><label for="member-${i}-role">${esc(t("roleShort"))}</label><input class="input" id="member-${i}-role" data-member-index="${i}" data-member-field="role" value="${esc(m.role)}" placeholder="Role"></div>
        </div>
      </div>`).join("");
  }

  function autoFileName() {
    const f = state.fields;
    const person = state.submitMode === "group" ? (state.members.find((m) => clean(m.name)) || {}).name : f.submitterName;
    const parts = [docType().en, f.title, person, f.date].map(clean).filter(Boolean);
    return sanitizeName(parts.join("-")) || t("noName");
  }
  function syncFileName(force = false) {
    if (!state.fileName || (!state.fileNameTouched && !force)) state.fileName = autoFileName();
    if (force) state.fileName = autoFileName();
    dom.fileName.value = state.fileName;
    dom.fileNameBottom.value = state.fileName;
  }
  const extFor = (kind) => kind === "png" ? ".png" : kind === "docx" ? ".docx" : ".pdf";
  const fileNameFor = (kind) => {
    const base = clean(state.fileName) || autoFileName();
    return base.replace(/\.(pdf|png|docx)$/i, "") + extFor(kind);
  };

  let qrCache = { key: "", value: "" };
  function qrPayload() {
    const f = state.fields;
    if (clean(state.qrText)) return clean(state.qrText);
    const person = state.submitMode === "group" ? (state.members.find((m) => clean(m.name)) || {}).name : f.submitterName;
    return [f.university, docType().en, f.title, person].filter(Boolean).join(" · ");
  }
  function qrSource() {
    if (!state.showQR) return "";
    const key = qrPayload();
    if (!key) return "";
    if (qrCache.key === key && qrCache.value) return qrCache.value;
    if (!window.qrcode) { loadExportLibrary("qrcode").then(() => renderCover()).catch(() => {}); return ""; }
    try {
      const qr = window.qrcode(0, "M");
      qr.addData(key); qr.make();
      qrCache = { key, value: qr.createDataURL(5, 1) };
      return qrCache.value;
    } catch (_) { return ""; }
  }

  let lastCoverMarkup = "";
  function renderCover() {
    const pair = fontPair();
    const tpl = template();
    const classes = ["cover", `tpl-${tpl.id}`, `density-${state.density}`, `align-${state.align}`, `logo-${state.logoPos}`, `border-${state.border}`];
    if (state.lang === "bn") classes.push("lang-bn");
    const titleLength = clean(state.fields.title).length;
    if (titleLength > 104) classes.push("title-xs"); else if (titleLength > 67) classes.push("title-sm");
    if (state.submitMode === "group" && state.members.length > 4) classes.push("many-members");
    dom.coverPage.className = classes.join(" ");
    dom.coverPage.style.setProperty("--accent", themeColor());
    dom.coverPage.style.setProperty("--cv-head", pair.head);
    dom.coverPage.style.setProperty("--cv-body", pair.body);
    dom.coverPage.style.setProperty("--cv-mono", '"IBM Plex Mono", ui-monospace, monospace');
    dom.coverPage.style.setProperty("--logo-size", state.logoSize + "px");
    let inner = DATA.render(Object.assign({}, state, { logo: activeLogo() }), t, qrSource());
    if (state.showWatermark && clean(state.watermarkText)) {
      inner += `<div class="cv-watermark" aria-hidden="true"><span>${esc(state.watermarkText)}</span></div>`;
    }
    const markup = `<div class="cv-edge" aria-hidden="true"></div>${inner}`;
    // Only touch the DOM when the composed page actually changed — a theme,
    // border, alignment, or density switch is pure CSS and must not rebuild
    // the sheet (rebuilding it is what makes the preview look like it reloads).
    if (markup !== lastCoverMarkup) {
      dom.coverPage.innerHTML = markup;
      lastCoverMarkup = markup;
    }
    fitCoverContent();
    dom.previewType.textContent = state.lang === "bn" ? docType().bn : docType().en;
    const total = 1 + (stitchPages || 0);
    dom.pageCount.textContent = total === 1 ? `1 ${t("page")}` : `1 + ${stitchPages} ${t("pages")}`;
    dom.previewType.setAttribute("data-doc", state.docType);
    syncFileName(false);
  }

  // Step the type down only when the larger sizes would run into the footer.
  function fitCoverContent() {
    const page = dom.coverPage;
    page.classList.remove("tight", "tighter");
    const overflows = () => {
      const blocks = page.querySelectorAll(".cv-people, .cv-meta, .cv-titleblock");
      const footer = page.querySelector(".cv-footer");
      const limit = footer ? footer.getBoundingClientRect().top : page.getBoundingClientRect().bottom;
      return Array.from(blocks).some((el) => el.getBoundingClientRect().height && el.getBoundingClientRect().bottom > limit - 2);
    };
    if (overflows()) page.classList.add("tight");
    if (overflows()) page.classList.add("tighter");
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang === "bn" ? "bn" : "en";
    document.body.classList.toggle("lang-bn", state.lang === "bn");
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.getAttribute("data-i18n-ph")); });
    dom.langLabel.textContent = state.lang === "en" ? "বাংলা" : "English";
    buildDocTypes(); buildFonts(); buildTemplates(); buildThemes(); buildMembers(); buildProfiles();
    syncControls();
    renderCover();
    fitPreview();
  }

  function applyUITheme() {
    document.documentElement.dataset.theme = state.uiTheme;
    const dark = state.uiTheme === "dark";
    dom.uiThemeBtn.innerHTML = `<svg><use href="#i-${dark ? "sun" : "moon"}"/></svg>`;
    dom.uiThemeBtn.setAttribute("aria-label", dark ? t("lightMode") : t("darkMode"));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#14171d" : "#f7f8fb");
  }

  function syncControls() {
    $$("[data-bind]").forEach((el) => {
      const value = getPath(state, el.getAttribute("data-bind"));
      if (el.type === "checkbox") el.checked = !!value;
      else if (el.type === "range") el.value = value;
      else if (document.activeElement !== el) el.value = value == null ? "" : value;
    });
    $$("[data-set]").forEach((el) => {
      el.setAttribute("aria-pressed", String(getPath(state, el.getAttribute("data-set")) === el.getAttribute("data-value")));
    });
    $$(".tpl-card").forEach((el) => el.setAttribute("aria-selected", String(el.getAttribute("data-template") === state.template)));
    $$(".swatch").forEach((el) => el.setAttribute("aria-pressed", String(el.getAttribute("data-theme") === state.theme)));
    const pair = fontPair();
    dom.themeName.textContent = state.theme === "custom" ? t("customColor") : themeName(currentTheme());
    dom.templateName.textContent = tplName(template());
    dom.customColor.value = themeHex();
    dom.customColorValue.textContent = themeHex().toUpperCase();
    dom.customColor.closest(".custom-color").style.setProperty("--custom-color", themeHex());
    dom.specimenDisplay.style.fontFamily = pair.specimen;
    dom.specimenName.textContent = pair.name;
    dom.specimenLine.textContent = pair.note[state.lang] || pair.note.en;
    dom.singleSubmitter.hidden = state.submitMode !== "single";
    dom.groupSubmitter.hidden = state.submitMode !== "group";
    dom.labFields.hidden = state.docType !== "lab";
    const byHeading = $("#sec-by h2"), toHeading = $("#sec-to h2");
    if (byHeading) byHeading.textContent = t(docType().by);
    if (toHeading) toHeading.textContent = t(docType().to);
    dom.watermarkField.dataset.disabled = String(!state.showWatermark);
    dom.qrField.dataset.disabled = String(!state.showQR);
    $("#showWatermark").checked = state.showWatermark;
    $("#showQR").checked = state.showQR;
    dom.logoSizeOut.textContent = state.logoSize + " px";
    dom.logoControls.hidden = !activeLogo();
    $("#removeLogoBtn").hidden = !state.logo;
    if (activeLogo()) {
      dom.logoThumb.src = activeLogo();
      dom.logoName.textContent = state.logo ? state.logoName || "logo.png" : "Default logo";
    }
    if (dom.docType.value !== state.docType) dom.docType.value = state.docType;
    if (dom.fontPair.value !== state.fontPair) dom.fontPair.value = state.fontPair;
    dom.fileExt.textContent = ".pdf";
    dom.pageCount.textContent = stitchPages ? `1 + ${stitchPages} ${t("pages")}` : `1 ${t("page")}`;
    dom.stitchInfo.hidden = !stitchFile;
    if (stitchFile) {
      dom.stitchName.textContent = stitchFile.name;
      dom.stitchPages.textContent = stitchPages ? `${stitchPages} ${t("pages")} · ${t("stitchReady")}` : t("stitchReady");
    }
    applyUITheme();
    updateHistoryButtons();
  }

  function fitPreview() {
    const stage = dom.previewStage;
    if (!stage || !stage.clientWidth || !stage.clientHeight) return;
    const scale = Math.max(0.22, Math.min((stage.clientWidth - 40) / 794, (stage.clientHeight - 40) / 1123, 1.2));
    dom.sheetScale.style.width = `${794 * scale}px`;
    dom.sheetScale.style.height = `${1123 * scale}px`;
    dom.sheetScale.style.transform = `scale(${scale})`;
    dom.zoomValue.textContent = `${Math.round(scale * 100)}%`;
  }

  function saveNow() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
      dom.saveStatus.textContent = t("savedLocally");
    } catch (_) {
      dom.saveStatus.textContent = t("storageFull");
    }
  }
  function queueSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 220);
  }
  function updateHistoryButtons() {
    dom.undoBtn.disabled = historyIndex <= 0;
    dom.redoBtn.disabled = historyIndex < 0 || historyIndex >= history.length - 1;
  }
  function pushHistory() {
    const snap = clone(state);
    const same = historyIndex >= 0 && JSON.stringify(history[historyIndex]) === JSON.stringify(snap);
    if (same) return;
    history = history.slice(0, historyIndex + 1);
    history.push(snap);
    if (history.length > 60) history.shift();
    historyIndex = history.length - 1;
    updateHistoryButtons();
  }
  function queueHistory() {
    clearTimeout(historyTimer);
    historyTimer = setTimeout(pushHistory, 420);
  }
  function flushHistory() {
    if (historyTimer) { clearTimeout(historyTimer); historyTimer = 0; pushHistory(); }
  }
  function resetHistory() {
    history = [clone(state)]; historyIndex = 0; updateHistoryButtons();
  }
  function applySnapshot(snap) {
    const keepLang = state.lang, keepTheme = state.uiTheme;
    state = mergeState(defaultState(), clone(snap));
    state.lang = keepLang; state.uiTheme = keepTheme;
    buildDocTypes(); buildFonts(); buildTemplates(); buildThemes(); buildMembers(); buildProfiles();
    syncControls(); renderCover(); fitPreview(); queueSave();
  }

  function toast(message, kind = "ok", duration = 2600) {
    clearTimeout(toastTimer);
    dom.toast.textContent = message;
    dom.toast.dataset.kind = kind;
    dom.toast.hidden = false;
    toastTimer = setTimeout(() => { dom.toast.hidden = true; }, duration);
  }
  function setBusy(on, label) {
    dom.busy.hidden = !on;
    if (label) dom.busyLabel.textContent = label;
  }
  function switchTab(name, keepScroll) {
    currentTab = name;
    $$(".panel-tabs button").forEach((btn) => {
      const active = btn.getAttribute("data-tab") === name;
      btn.setAttribute("aria-selected", String(active));
      btn.tabIndex = active ? 0 : -1;
    });
    [["content", dom.panelContent], ["design", dom.panelDesign], ["extras", dom.panelExtras]].forEach(([id, el]) => {
      el.hidden = id !== name;
    });
    if (!keepScroll) dom.panelScroll.scrollTop = 0;
    saveUI();
    requestAnimationFrame(fitPreview);
  }
  function switchMobileView(view) {
    document.body.dataset.view = view;
    $$(".mobile-switch button").forEach((b) => b.setAttribute("aria-selected", String(b.getAttribute("data-view") === view)));
    if (view === "preview") requestAnimationFrame(fitPreview);
    saveUI();
  }

  // The preview pane re-mounts the page when the host refreshes it, so the
  // workspace (tab, mobile view, scroll) is stored and restored on load.
  let uiHydrating = true;
  function saveUI() {
    if (uiHydrating) return;
    try {
      localStorage.setItem(UI_KEY, JSON.stringify({
        tab: currentTab,
        view: document.body.dataset.view || "edit",
        scroll: dom.panelScroll ? dom.panelScroll.scrollTop : 0
      }));
    } catch (_) {}
  }
  function readUI() {
    try { return JSON.parse(localStorage.getItem(UI_KEY) || "null") || {}; } catch (_) { return {}; }
  }

  function loadLibrary(name) {
    return loadExportLibrary(name);
  }

  // Interactions are bound once, after the first render.
  function refreshAfterChange(options = {}) {
    if (options.sync) syncControls();
    renderCover();
    if (options.language) applyLanguage();
    queueSave();
    if (!options.noHistory) queueHistory();
    requestAnimationFrame(fitPreview);
  }

  function updateFromControl(el) {
    const path = el.getAttribute("data-bind");
    if (!path) return false;
    let value;
    if (el.type === "checkbox") value = el.checked;
    else if (el.type === "range" || el.type === "number") value = Number(el.value);
    else value = el.value;
    setPath(state, path, value === undefined ? "" : value);
    if (path === "fields.title" || path === "fields.submitterName" || path === "fields.date" || path === "fields.university") {
      if (!state.fileNameTouched) {
        state.fileName = autoFileName();
        dom.fileName.value = state.fileName;
        dom.fileNameBottom.value = state.fileName;
      }
    }
    if (path === "logoSize") dom.logoSizeOut.textContent = value + " px";
    const needsSync = ["docType", "submitMode", "showWatermark", "showQR", "logoPos", "border", "density", "align", "memberLayout", "fontPair"].includes(path);
    if (path === "showQR" && value) {
      loadLibrary("qrcode").then(() => renderCover()).catch(() => toast(t("qrUnavailable"), "error"));
    }
    refreshAfterChange({ sync: needsSync });
    return true;
  }

  function updateMember(el) {
    const index = Number(el.getAttribute("data-member-index"));
    const field = el.getAttribute("data-member-field");
    if (!state.members[index] || !field) return;
    state.members[index][field] = el.value;
    if (!state.fileNameTouched) {
      state.fileName = autoFileName();
      dom.fileName.value = state.fileName;
      dom.fileNameBottom.value = state.fileName;
    }
    renderCover(); queueSave(); queueHistory();
  }

  function undo() {
    flushHistory();
    if (historyIndex > 0) {
      historyIndex--;
      applySnapshot(history[historyIndex]);
      updateHistoryButtons();
    }
  }
  function redo() {
    flushHistory();
    if (historyIndex < history.length - 1) {
      historyIndex++;
      applySnapshot(history[historyIndex]);
      updateHistoryButtons();
    }
  }

  function shuffleDesign() {
    const pick = (arr, avoid) => {
      const options = arr.filter((x) => x !== avoid);
      return options[Math.floor(Math.random() * options.length)];
    };
    state.template = pick(DATA.TEMPLATES.map((x) => x.id), state.template);
    state.theme = pick(DATA.THEMES.map((x) => x.id), state.theme);
    state.fontPair = pick(DATA.FONT_PAIRS.map((x) => x.id), state.fontPair);
    state.border = pick(["none", "single", "double", "ornamental"], state.border);
    state.density = pick(["compact", "balanced", "airy"], state.density);
    state.align = pick(["left", "center"], state.align);
    state.memberLayout = pick(["table", "list", "card"], state.memberLayout);
    state.template = pick(DATA.TEMPLATES.map((x) => x.id), state.template);
    syncControls(); renderCover(); queueSave(); queueHistory();
  }

  function compressLogo(file) {
    return new Promise((resolve, reject) => {
      if (!file.type.startsWith("image/")) return reject(new Error("image"));
      if (file.size > 8 * 1024 * 1024) return reject(new Error("large"));
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const max = 800;
          const w = img.width || max, h = img.height || max;
          const vector = file.type === "image/svg+xml";
          const scale = vector ? max / Math.max(w, h) : Math.min(1, max / Math.max(w, h));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(w * scale));
          canvas.height = Math.max(1, Math.round(h * scale));
          const ctx = canvas.getContext("2d");
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          let data;
          try { data = canvas.toDataURL("image/webp", 0.92); } catch (_) { data = canvas.toDataURL("image/png"); }
          if (!data || data.length < 40) data = reader.result;
          resolve({ data, name: file.name });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function handleLogoFile(file) {
    if (!file) return;
    compressLogo(file).then(({ data, name }) => {
      state.logo = data; state.logoName = name;
      syncControls(); renderCover(); queueSave(); queueHistory(); toast(t("logoReady"));
    }).catch((err) => {
      toast(err && err.message === "large" ? t("imageTooLarge") : t("invalidFile"), "error");
    });
  }

  function bindDropzone(zone, input, handler) {
    zone.addEventListener("click", () => input.click());
    zone.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.click(); } });
    ["dragenter", "dragover"].forEach((type) => zone.addEventListener(type, (e) => { e.preventDefault(); zone.classList.add("is-over"); }));
    ["dragleave", "drop"].forEach((type) => zone.addEventListener(type, (e) => { e.preventDefault(); zone.classList.remove("is-over"); }));
    zone.addEventListener("drop", (e) => {
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handler(file);
    });
    input.addEventListener("change", () => { if (input.files && input.files[0]) handler(input.files[0]); input.value = ""; });
  }

  function handlePdfFile(file) {
    if (!file) return;
    if (file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)) { toast(t("invalidFile"), "error"); return; }
    stitchFile = file; stitchPages = 0;
    syncControls(); renderCover();
    loadLibrary("pdfLib").then(async (PDFLib) => {
      const bytes = await file.arrayBuffer();
      const pdf = await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true });
      stitchPages = pdf.getPageCount();
      syncControls(); renderCover();
      toast(t("stitchReady"));
    }).catch(() => {
      stitchPages = 0;
      syncControls(); renderCover();
      toast(t("stitchError"), "error", 3600);
    });
  }

  function applyProfile(profile) {
    if (!profile || !profile.data) return;
    if (profile.data.fields) state.fields = Object.assign({}, state.fields, profile.data.fields);
    if (Array.isArray(profile.data.members)) state.members = profile.data.members.slice(0, 12);
    if (profile.data.submitMode) state.submitMode = profile.data.submitMode;
    if (profile.data.memberLayout) state.memberLayout = profile.data.memberLayout;
    if (!state.fileNameTouched) state.fileName = autoFileName();
    buildMembers(); syncControls(); renderCover(); queueSave(); queueHistory();
  }

  function saveProfile() {
    const suggested = clean(state.fields.university) || clean(state.fields.submitterName) || "My profile";
    const name = clean(dom.profileName.value) || suggested;
    const data = {
      fields: clone(state.fields), members: clone(state.members),
      submitMode: state.submitMode, memberLayout: state.memberLayout
    };
    const existing = profiles.findIndex((p) => clean(p.name).toLowerCase() === clean(name).toLowerCase());
    const item = { name: clean(name), data, updated: Date.now() };
    if (existing >= 0) profiles[existing] = item; else profiles.unshift(item);
    profiles = profiles.slice(0, 20);
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles)); } catch (_) { toast(t("storageFull"), "error"); }
    buildProfiles();
    dom.profileSelect.value = String(Math.max(0, profiles.findIndex((p) => p.name === item.name)));
    dom.profileName.value = "";
    toast(t("profileSaved"));
  }

  function loadProfile() {
    const idx = Number(dom.profileSelect.value);
    if (!profiles[idx]) { toast(t("noProfile"), "error"); return; }
    applyProfile(profiles[idx]);
    toast(t("profileLoaded"));
  }

  function deleteProfile() {
    const idx = Number(dom.profileSelect.value);
    if (!profiles[idx]) return;
    if (!window.confirm(t("deleteProfile"))) return;
    profiles.splice(idx, 1);
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles)); } catch (_) {}
    buildProfiles(); toast(t("profileDelete"));
  }

  function resetToSample() {
    state.fields = clone(SAMPLE_FIELDS);
    state.members = [
      { name: "Ayaan Rahman", id: "2021-1-60-042", batch: "CSE 60", role: "Lead" },
      { name: "Nusrat Jahan", id: "2021-1-60-057", batch: "CSE 60", role: "Co-author" }
    ];
    state.submitMode = "single";
    state.fileNameTouched = false; state.fileName = autoFileName();
    buildMembers(); syncControls(); renderCover(); queueSave(); queueHistory(); toast(t("sampleLoaded"));
  }
  function blankCover() {
    state.fields = Object.assign({}, EMPTY_FIELDS, { date: todayISO() });
    state.members = [{ name: "", id: "", batch: "", role: "" }];
    state.submitMode = "single"; state.fileNameTouched = false;
    state.logo = ""; state.logoName = "";
    state.showWatermark = false; state.showQR = false;
    state.fileName = autoFileName();
    buildMembers(); syncControls(); renderCover(); queueSave(); queueHistory(); toast(t("cleared"));
  }

  function bindEvents() {
    document.addEventListener("input", (e) => {
      if (e.target.matches("[data-member-field]")) { updateMember(e.target); return; }
      if (e.target.matches("[data-bind]")) { updateFromControl(e.target); return; }
      if (e.target === dom.fileName || e.target === dom.fileNameBottom) {
        state.fileName = e.target.value; state.fileNameTouched = true;
        if (e.target === dom.fileName) dom.fileNameBottom.value = e.target.value; else dom.fileName.value = e.target.value;
        queueSave(); queueHistory();
      }
    });
    document.addEventListener("change", (e) => {
      if (e.target.matches("select[data-bind]")) updateFromControl(e.target);
    });

    document.addEventListener("click", (e) => {
      const setBtn = e.target.closest("[data-set]");
      if (setBtn) {
        const key = setBtn.getAttribute("data-set");
        setPath(state, key, setBtn.getAttribute("data-value"));
        refreshAfterChange({ sync: true });
        return;
      }
      const tplBtn = e.target.closest(".tpl-card[data-template]");
      if (tplBtn) {
        const next = DATA.TEMPLATES.find((x) => x.id === tplBtn.getAttribute("data-template"));
        if (!next) return;
        state.template = next.id;
        state.border = next.defaultBorder;
        refreshAfterChange({ sync: true });
        return;
      }
      const swatch = e.target.closest(".swatch[data-theme]");
      if (swatch) {
        state.theme = swatch.getAttribute("data-theme");
        refreshAfterChange({ sync: true });
        return;
      }
      const removeMember = e.target.closest("[data-remove-member]");
      if (removeMember) {
        const idx = Number(removeMember.getAttribute("data-remove-member"));
        state.members.splice(idx, 1);
        buildMembers(); renderCover(); queueSave(); queueHistory(); toast(t("memberRemoved"));
        return;
      }
      const exportBtn = e.target.closest("[data-export]");
      if (exportBtn) {
        closeExportMenu();
        const kind = exportBtn.getAttribute("data-export");
        if (kind === "print") window.print();
        else runExport(kind);
      }
    });

    dom.addMemberBtn = $("#addMemberBtn");
    dom.addMemberBtn.addEventListener("click", () => {
      state.members.push({ name: "", id: "", batch: "", role: "" });
      buildMembers(); syncControls(); renderCover(); queueSave(); queueHistory();
      const last = dom.memberList.querySelector(".member-card:last-child input");
      if (last) last.focus();
    });

    dom.customColor.addEventListener("input", () => {
      state.customColor = dom.customColor.value;
      state.theme = "custom";
      refreshAfterChange({ sync: true });
    });

    bindDropzone(dom.logoDrop, dom.logoInput, handleLogoFile);
    bindDropzone(dom.pdfDrop, dom.pdfInput, handlePdfFile);
    $("#removeLogoBtn").addEventListener("click", () => {
      state.logo = ""; state.logoName = "";
      syncControls(); renderCover(); queueSave(); queueHistory(); toast(t("logoRemoved"));
    });
    $("#removeStitchBtn").addEventListener("click", () => {
      stitchFile = null; stitchPages = 0;
      syncControls(); renderCover(); toast(t("stitchRemoved"));
    });

    dom.undoBtn.addEventListener("click", undo);
    dom.redoBtn.addEventListener("click", redo);
    $("#shuffleBtn").addEventListener("click", shuffleDesign);
    $("#langBtn").addEventListener("click", () => {
      state.lang = state.lang === "en" ? "bn" : "en";
      applyLanguage(); queueSave();
    });
    dom.uiThemeBtn.addEventListener("click", () => {
      state.uiTheme = state.uiTheme === "dark" ? "light" : "dark";
      applyUITheme(); queueSave();
    });
    dom.fitBtn.addEventListener("click", fitPreview);
    dom.autoNameBtn.addEventListener("click", () => {
      state.fileNameTouched = false; syncFileName(true); queueSave(); toast(t("fileNameAuto"));
    });
    dom.exportBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = dom.exportMenu.hidden;
      dom.exportMenu.hidden = !open;
      dom.exportBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".export-wrap")) closeExportMenu();
    });
    $("#saveProfileBtn").addEventListener("click", saveProfile);
    $("#loadProfileBtn").addEventListener("click", loadProfile);
    $("#deleteProfileBtn").addEventListener("click", deleteProfile);
    $("#sampleBtn").addEventListener("click", resetToSample);
    $("#newCoverBtn").addEventListener("click", blankCover);

    $$(".panel-tabs button").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
      btn.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        const tabs = $$(".panel-tabs button");
        const idx = tabs.indexOf(btn);
        const next = e.key === "ArrowRight" ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
        tabs[next].focus(); switchTab(tabs[next].getAttribute("data-tab"));
      });
    });
    $$(".mobile-switch button").forEach((btn) => btn.addEventListener("click", () => switchMobileView(btn.getAttribute("data-view"))));

    $("#helpBtn").addEventListener("click", () => openHelp(true));
    $("#helpClose").addEventListener("click", () => openHelp(false));
    $("#helpDone").addEventListener("click", () => openHelp(false));
    $("#helpDialog").addEventListener("click", (e) => { if (e.target === $("#helpDialog")) openHelp(false); });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target === dom.profileName) {
        e.preventDefault(); saveProfile(); return;
      }
      if (e.key === "Escape") {
        closeExportMenu(); openHelp(false);
      }
      const inField = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
      if (!inField && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) redo(); else undo();
      }
    });
    // Never register beforeunload: the preview host swaps the frame document
    // via srcdoc, and a beforeunload handler makes that swap abort (net::ERR_ABORTED)
    // and get retried — the visible "it keeps refreshing" loop. pagehide and
    // visibilitychange both run on teardown without blocking the navigation.
    const persistNow = () => { clearTimeout(saveTimer); saveNow(); saveUI(); };
    window.addEventListener("pagehide", persistNow);
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") persistNow(); });

    let fitQueued = false;
    const queueFit = () => {
      if (fitQueued) return;
      fitQueued = true;
      requestAnimationFrame(() => { fitQueued = false; fitPreview(); });
    };
    new ResizeObserver(queueFit).observe(dom.previewStage);
    window.addEventListener("resize", queueFit);

    let uiTimer = 0;
    dom.panelScroll.addEventListener("scroll", () => {
      if (uiTimer) return;
      uiTimer = setTimeout(() => { uiTimer = 0; saveUI(); }, 350);
    }, { passive: true });
  }

  function closeExportMenu() {
    dom.exportMenu.hidden = true;
    dom.exportBtn.setAttribute("aria-expanded", "false");
  }
  function openHelp(open) {
    const dialog = $("#helpDialog");
    dialog.hidden = !open;
    if (open) { setTimeout(() => $("#helpDone").focus(), 20); }
    else { $("#helpBtn").focus(); }
  }

  // Export and initialization follow.
  const exportLibraryUrls = {
    image: "https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js",
    pdfLib: "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js",
    docx: "https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js",
    qrcode: "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js"
  };
  const exportGlobals = { image: "htmlToImage", pdfLib: "PDFLib", docx: "docx", qrcode: "qrcode" };
  const exportPromises = {};
  const exportFailures = {};
  function loadExportLibrary(name) {
    if (window[exportGlobals[name]]) return Promise.resolve(window[exportGlobals[name]]);
    if (exportPromises[name]) return exportPromises[name];
    // A blocked CDN must not be retried on every render/keystroke.
    if (Date.now() - (exportFailures[name] || 0) < 30000) return Promise.reject(new Error(name));
    exportPromises[name] = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = exportLibraryUrls[name];
      script.async = true;
      script.onload = () => window[exportGlobals[name]] ? resolve(window[exportGlobals[name]]) : reject(new Error(name));
      script.onerror = () => { exportFailures[name] = Date.now(); reject(new Error(name)); };
      document.head.appendChild(script);
    }).catch((err) => {
      delete exportPromises[name];
      exportFailures[name] = Date.now();
      throw err;
    });
    return exportPromises[name];
  }
  function downloadBlob(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  // The export is drawn from an isolated SVG, which cannot see the page's web
  // fonts. Embed the faces the cover actually uses, or the file will not match.
  const fontCache = new Map();
  async function toDataUrl(url) {
    if (!fontCache.has(url)) {
      const res = await fetch(url);
      if (!res.ok) throw new Error("font");
      const blob = await res.blob();
      fontCache.set(url, await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      }));
    }
    return fontCache.get(url);
  }
  async function coverFontCss(node) {
    const link = document.querySelector('link[rel="stylesheet"][href*="fonts.googleapis.com"]');
    if (!link) return "";
    const res = await fetch(link.href);
    if (!res.ok) throw new Error("font");
    const css = await res.text();
    const families = new Set();
    [node, ...node.querySelectorAll("*")].forEach((el) => {
      getComputedStyle(el).fontFamily.split(",").forEach((f) => families.add(f.trim().replace(/["']/g, "")));
    });
    const text = node.textContent + node.textContent.toUpperCase();
    const codes = Array.from(new Set(Array.from(text, (c) => c.codePointAt(0))));
    const used = (css.match(/@font-face\s*{[^}]*}/g) || []).filter((block) => {
      const family = (block.match(/font-family:\s*['"]?([^;'"]+)/) || [])[1];
      if (!families.has(family)) return false;
      const range = (block.match(/unicode-range:\s*([^;}]+)/) || [])[1];
      if (!range) return true;
      return range.split(",").some((part) => {
        const [lo, hi] = part.trim().slice(2).split("-");
        const min = parseInt(lo.replace(/\?/g, "0"), 16), max = parseInt(hi || lo.replace(/\?/g, "F"), 16);
        return codes.some((c) => c >= min && c <= max);
      });
    });
    const faces = await Promise.all(used.map(async (block) => {
      const url = (block.match(/url\(['"]?([^'")]+)/) || [])[1];
      return url ? block.replace(url, await toDataUrl(url)) : block;
    }));
    return faces.join("\n");
  }

  async function renderCoverCanvas() {
    const imageLib = await loadExportLibrary("image");
    await document.fonts.ready;
    const holder = document.createElement("div");
    holder.className = "export-holder";
    const copy = dom.coverPage.cloneNode(true);
    copy.removeAttribute("id");
    copy.style.width = "794px";
    copy.style.height = "1123px";
    copy.style.transform = "none";
    copy.style.boxShadow = "none";
    holder.appendChild(copy);
    document.body.appendChild(holder);
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    try {
      const fontEmbedCSS = await coverFontCss(copy);
      const canvas = await imageLib.toCanvas(copy, {
        fontEmbedCSS,
        width: 794, height: 1123, pixelRatio: 2.5, backgroundColor: null,
        skipAutoScale: true
      });
      return canvas;
    } finally {
      holder.remove();
    }
  }

  async function makePdfBlob() {
    const PDFLib = await loadExportLibrary("pdfLib");
    const canvas = await renderCoverCanvas();
    const pngData = canvas.toDataURL("image/png");
    const pdf = await PDFLib.PDFDocument.create();
    pdf.setTitle(clean(state.fields.title) || docType().en);
    pdf.setAuthor(clean(state.fields.submitterName) || "Folio Cover Studio");
    pdf.setCreator("Folio Cover Studio");
    pdf.setProducer("Folio Cover Studio");
    const page = pdf.addPage([595.28, 841.89]);
    const image = await pdf.embedPng(pngData);
    page.drawImage(image, { x: 0, y: 0, width: 595.28, height: 841.89 });
    let merged = false, mergeFailed = false;
    if (stitchFile) {
      try {
        const bytes = await stitchFile.arrayBuffer();
        const source = await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true });
        const pages = await pdf.copyPages(source, source.getPageIndices());
        pages.forEach((p) => pdf.addPage(p));
        merged = true;
      } catch (err) {
        console.warn("Stitch failed", err);
        mergeFailed = true;
      }
    }
    const bytes = await pdf.save();
    return { blob: new Blob([bytes], { type: "application/pdf" }), merged, mergeFailed };
  }

  async function makePngBlob() {
    const canvas = await renderCoverCanvas();
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("png")), "image/png");
    });
  }

  async function makeDocxBlob() {
    const D = await loadExportLibrary("docx");
    const { Document, Packer, Paragraph, TextRun, AlignmentType, BorderStyle, Table, TableRow, TableCell, WidthType, ShadingType } = D;
    const f = state.fields;
    const lang = state.lang;
    const headFont = state.fontPair.includes("bangla") ? "Noto Serif Bengali" : state.fontPair === "editorial" ? "Georgia" : state.fontPair === "technical" ? "Arial" : "Georgia";
    const bodyFont = lang === "bn" ? "Noto Sans Bengali" : "Arial";
    const accent = themeHex().replace("#", "");
    const P = (text, opts = {}) => new Paragraph({
      alignment: opts.align || AlignmentType.LEFT,
      spacing: { after: opts.after == null ? 120 : opts.after, before: opts.before || 0 },
      children: [new TextRun({ text: text || "", bold: !!opts.bold, italics: !!opts.italics, size: opts.size || 21, color: opts.color || "222222", font: opts.font || bodyFont, allCaps: !!opts.caps, characterSpacing: opts.spacing || 0 })]
    });
    const children = [];
    if (f.university) children.push(P(f.university, { size: 32, bold: true, align: AlignmentType.CENTER, after: 40, font: "Georgia" }));
    if (f.department) children.push(P(f.department, { size: 18, align: AlignmentType.CENTER, color: "666666", after: 260, caps: true, spacing: 20 }));
    children.push(P(state.lang === "bn" ? docType().bn : docType().en, { size: 18, bold: true, color: accent, align: AlignmentType.CENTER, after: 180, caps: true, spacing: 30 }));
    if (f.title) children.push(P(f.title, { size: 42, bold: true, align: AlignmentType.CENTER, after: 140, font: headFont }));
    if (f.subtitle) children.push(P(f.subtitle, { size: 23, italics: true, align: AlignmentType.CENTER, color: "555555", after: 160 }));
    if (f.courseId || f.courseName) children.push(P([f.courseId, f.courseName].filter(Boolean).join(" — "), { size: 20, align: AlignmentType.CENTER, color: accent, after: 260 }));
    const meta = [];
    if (f.semester) meta.push([t("semesterMeta"), f.semester]);
    if (state.docType === "lab" && f.expNo) meta.push([t("experimentMeta"), f.expNo]);
    if (state.docType === "lab" && f.labPartner) meta.push([t("partnerMeta"), f.labPartner]);
    if (f.date) meta.push([t("dateMeta"), DATA.formatDate(f.date, lang)]);
    if (meta.length) {
      children.push(new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: meta.map(([k, v]) => new TableRow({
          children: [
            new TableCell({ width: { size: 35, type: WidthType.PERCENTAGE }, children: [P(k, { size: 17, color: "666666", caps: true, spacing: 10 })] }),
            new TableCell({ width: { size: 65, type: WidthType.PERCENTAGE }, children: [P(v, { size: 20, bold: true })] })
          ]
        }))
      }));
      children.push(P("", { after: 120 }));
    }
    children.push(P("", { after: 120, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "DDDDDD" } } }));
    if (state.submitMode === "single" && f.submitterName) {
      children.push(P(t(docType().by), { size: 17, color: accent, caps: true, spacing: 15, after: 40 }));
      children.push(P(f.submitterName, { size: 26, bold: true, after: 25, font: headFont }));
      if (f.submitterId || f.batch) children.push(P([f.submitterId, f.batch].filter(Boolean).join(" · "), { size: 18, color: "666666", after: 180 }));
    } else if (state.submitMode === "group" && state.members.some((m) => clean(m.name))) {
      children.push(P(t("members"), { size: 17, color: accent, caps: true, spacing: 15, after: 60 }));
      const rows = [new TableRow({ tableHeader: true, children: [t("nameShort"), t("idShort"), t("batchShort"), t("roleShort")].map((h) => new TableCell({ children: [P(h, { size: 16, bold: true, color: "555555" })], shading: { type: ShadingType.CLEAR, fill: "F4F4F2" } })) })];
      state.members.filter((m) => clean(m.name)).forEach((m) => {
        rows.push(new TableRow({ children: [m.name, m.id, m.batch, m.role].map((v) => new TableCell({ children: [P(v, { size: 18 })] })) }));
      });
      children.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows }));
      children.push(P("", { after: 120 }));
    }
    if (f.instructor || f.designation) {
      children.push(P(t(docType().to), { size: 17, color: accent, caps: true, spacing: 15, after: 40 }));
      if (f.instructor) children.push(P(f.instructor, { size: 26, bold: true, after: 25, font: headFont }));
      if (f.designation) children.push(P(f.designation, { size: 18, color: "555555", after: 20 }));
      if (f.instructorDept) children.push(P(f.instructorDept, { size: 18, color: "555555" }));
    }
    const doc = new Document({
      creator: "Folio Cover Studio",
      title: clean(f.title) || docType().en,
      description: "Cover page generated with Folio Cover Studio",
      styles: { default: { document: { run: { font: bodyFont, size: 21, color: "222222" } } } },
      sections: [{
        properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, right: 1134, bottom: 1134, left: 1134 } } },
        children
      }]
    });
    return Packer.toBlob(doc);
  }

  async function runExport(kind) {
    setBusy(true, t("exporting"));
    try {
      if (kind === "pdf") {
        const result = await makePdfBlob();
        downloadBlob(result.blob, fileNameFor("pdf"));
        if (result.mergeFailed) toast(t("coverOnly"), "error", 4200);
        else toast(result.merged ? `${t("pdfReady")} · ${t("merged")}` : t("pdfReady"));
      } else if (kind === "png") {
        const blob = await makePngBlob();
        downloadBlob(blob, fileNameFor("png"));
        toast(t("pngReady"));
      } else if (kind === "docx") {
        const blob = await makeDocxBlob();
        downloadBlob(blob, fileNameFor("docx"));
        toast(t("docxReady"));
      }
    } catch (err) {
      console.error(err);
      toast(t("exportError"), "error", 4200);
    } finally {
      setBusy(false);
    }
  }

  function init() {
    buildDocTypes(); buildFonts(); buildTemplates(); buildThemes(); buildProfiles(); buildMembers();
    if (!state.fileName) state.fileName = autoFileName();
    syncFileName(false);
    applyUITheme();
    applyLanguage();
    bindEvents();
    const ui = readUI();
    switchTab(ui.tab === "design" || ui.tab === "extras" ? ui.tab : "content", true);
    switchMobileView(ui.view === "preview" ? "preview" : "edit");
    uiHydrating = false;
    if (typeof ui.scroll === "number" && ui.scroll > 0) {
      const restore = ui.scroll;
      requestAnimationFrame(() => { dom.panelScroll.scrollTop = restore; });
    }
    resetHistory();
    document.fonts.addEventListener("loadingdone", fitCoverContent);
    requestAnimationFrame(fitPreview);
    setTimeout(fitPreview, 260);
    setTimeout(fitPreview, 900);
    if (state.showQR) loadExportLibrary("qrcode").then(() => renderCover()).catch(() => {});
  }

  window.FolioApp = {
    get state() { return state; }, t, DATA, themeColor, fontPair, template,
    undo, redo, shuffle: shuffleDesign, renderCover, fitPreview
  };
  init();
})();



