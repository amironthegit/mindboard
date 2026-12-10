/* RTL Mindmap — افزونه‌ی Obsidian */
const { Plugin, PluginSettingTab, Setting, MarkdownRenderer, MarkdownRenderChild, Notice, Menu, setIcon } = require("obsidian");
const { Prec, RangeSetBuilder } = require("@codemirror/state");
const { keymap, ViewPlugin, Decoration } = require("@codemirror/view");

const I18N = {
  fa: {
    langName: "فارسی",
    shapes: { rounded: "مستطیل گوشه‌گرد", rect: "مستطیل", pill: "قرصی", circle: "دایره / بیضی", diamond: "لوزی", none: "بدون کادر" },
    lines: { curve: "منحنی", straight: "مستقیم", elbow: "زانویی" },
    dirs: { rtl: "راست به چپ", ltr: "چپ به راست", ttb: "بالا به پایین", btt: "پایین به بالا" },
    colorModes: {
      branch: "هر شاخه یک رنگ",
      level: "هر سطح یک رنگ",
      sibling: "به ترتیب هم‌سطح‌ها (اولی رنگ ۱، دومی رنگ ۲، ...)",
    },
    brackets: { curly: "آکولاد", square: "کروشه", line: "خط ساده" },
    arrows: {
      thin: "کشیده",
      equal: "دو خطی (⇐)",
      implies: "دو خطی پر (⟸)",
      bar: "با خط ابتدا (↤)",
      sleek: "تیز",
      dart: "تیر",
      bold: "ضخیم",
    },
    aligns: {
      center: "وسط‌چین",
      right: "راست‌چین",
      left: "چپ‌چین",
      justify: "تراز از دو طرف (جاستیفای)",
    },
    braceNotes: { ignore: "نادیده بگیر (فقط باکس اصلی)", include: "لحاظ کن (باکس + توضیحات و خط‌های ادامه)" },
    commands: {
      insertMindmap: "درج بلاک مایندمپ (Insert mindmap)",
      insertBracket: "درج بلاک کروشه / نتیجه‌گیری (Insert bracket)",
      ribbonMindmap: "درج مایندمپ",
      ribbonBracket: "درج کروشه / نتیجه‌گیری",
      cycleShape: "تغییر شکل گره‌ها (چرخشی)",
      cycleLine: "تغییر نوع خط‌ها (چرخشی)",
      cycleColor: "تغییر حالت رنگ‌بندی (چرخشی)",
      cycleBracket: "تغییر نوع کروشه (چرخشی)",
      cycleArrow: "تغییر نوع فلش عنوان (چرخشی)",
      cycleAlign: "تغییر تراز متن (چرخشی)",
      toggleDir: "تغییر جهت (RTL / LTR)",
      noticePrefix: "مایندمپ: ",
    },
    tools: {
      exportBtn: "خروجی گرفتن (SVG / PNG / JPG)",
      exportSvg: "خروجی SVG",
      exportPng: "خروجی PNG",
      exportJpg: "خروجی JPG",
      toggleNotes: "نمایش / عدم نمایش توضیحات (::) در نمودار و خروجی",
      optShape: "شکل گره‌ها در این بلاک",
      optLine: "نوع خط‌ها در این بلاک",
      optColor: "رنگ‌بندی در این بلاک",
      optDir: "جهت نمودار در این بلاک",
      optBracket: "نوع آکولاد / کروشه در این بلاک",
      optArrow: "نوع فلش عنوان در این بلاک",
      optAlign: "تراز متن در این بلاک",
      defaultOpt: (name) => `پیش‌فرض (${name || "پیش‌فرض"})`,
      optWidthMindmap: "تنظیم حداکثر عرض گره‌ها در این بلاک",
      optWidthBracket: "تنظیم حداکثر عرض خطوط کروشه در این بلاک",
      popupTitleMindmap: "تنظیم حداکثر عرض گره‌های مایندمپ",
      popupTitleBracket: "تنظیم حداکثر عرض خطوط کروشه",
      rootLabel: "عنوان اصلی (ریشه):",
      nodeLabel: "سایر گره‌ها:",
      blockLabel: "حداکثر عرض خطوط:",
      btnReset: "پیش‌فرض",
      btnResetTitle: (v) => `بازنشانی به پیش‌فرض (${v}em)`,
      btnCancel: "لغو",
      btnSave: "ذخیره در بلاک",
      defaultBadge: (v) => `پیش‌فرض (${v}em)`,
      emptyMindmap: "مایندمپ خالی است",
      emptyBracket: "بلاک خالی است",
      exportNotReady: "نمودار هنوز آماده نیست.",
      exportSaved: "خروجی ذخیره شد: ",
      exportFailed: "ساخت خروجی ناموفق بود",
      exportTrySvg: "؛ خروجی SVG را امتحان کنید.",
    },
    settings: {
      languageName: "زبان افزونه (Language)",
      languageDesc: "زبان رابط کاربری و تنظیمات را انتخاب کنید.",
      shapeName: "شکل گره‌ها",
      shapeDesc: "در بلاک: @shape=pill | در CSS: --mm-shape: pill",
      lineName: "نوع خط‌ها",
      lineDesc: "در بلاک: @line=elbow | در CSS: --mm-line-style: elbow",
      colorName: "رنگ‌بندی",
      colorDesc: "در بلاک: @color=level | در CSS: --mm-color-mode: level",
      bracketName: "نوع آکولاد / کروشه",
      bracketDesc: "در بلاک: @bracket=square | در CSS: --mm-bracket-style: square",
      arrowName: "نوع فلش عنوان",
      arrowDesc: "در بلاک: @arrow=curve | در CSS: --mm-arrow-style: curve",
      alignName: "تراز متن داخل گره‌ها",
      alignDesc: "در بلاک: @align=center | در CSS: --mm-text-align: center",
      rootWidthName: "حداکثر عرض عنوان اصلی (ریشه) مایندمپ",
      rootWidthDesc: "بر حسب em — در CSS: --mm-root-max-width",
      nodeWidthName: "حداکثر عرض سایر گره‌های مایندمپ",
      nodeWidthDesc: "بر حسب em — در CSS: --mm-node-max-width",
      blockWidthName: "حداکثر عرض خطوط در بلاک کروشه",
      blockWidthDesc: "بر حسب em — در CSS: --mm-block-max-width",
      leadersName: "خط‌چین راهنما",
      leadersDesc: "اتصال آیتم‌ها به آکولاد با خط‌چین کمرنگ (در مایندمپ و کروشه). در بلاک: @leader=off",
      dirName: "جهت کلی نمودار",
      dirDesc: "راست‌به‌چپ، چپ‌به‌راست، بالا‌به‌پایین یا پایین‌به‌بالا. در بلاک: @dir=ttb",
      groupBraceNotesName: "توضیحات در ارتفاع آکولاد گروهی (حالت افقی)",
      groupBraceNotesDesc: "فقط در حالت راست‌به‌چپ / چپ‌به‌راست: آکولاد گروهی از نظر عمودی توضیحات (::) و خط‌های ادامه‌دار (%%) رو لحاظ کنه یا نادیده بگیره؟ «نادیده بگیر» ارتفاع آکولاد رو فقط با باکس اصلی حساب می‌کنه (رفتار فعلی). «لحاظ کن» ارتفاع آکولاد رو با کل باکس حساب می‌کنه. روی حالت بالا‌به‌پایین / پایین‌به‌بالا و روی وسط‌چین شدن گره‌ها اثری نداره.",
      markerNoteName: "نشانه‌ی توضیح کمرنگ",
      markerNoteDesc: "متن بین دو نشانه (جفت باز و بسته)، کمرنگ زیر گره می‌آید. نشانه باید جفتی استفاده شود؛ اگه تکی بزنید خودش دوتایی می‌شه. با بقیه‌ی نشانه‌ها یکی نباشه.",
      markerTitleName: "نشانه‌ی عنوان",
      markerTitleDesc: "متن بین دو نشانه (جفت باز و بسته)، با فلش جلوی گره می‌آید. نشانه باید جفتی استفاده شود؛ اگه تکی بزنید خودش دوتایی می‌شه. با بقیه‌ی نشانه‌ها یکی نباشه.",
      markerGroupName: "نشانه‌ی آکولاد گروهی",
      markerGroupDesc: "آخر چند قسمی که در خروجی کنار هم‌اند (هم‌سطح یا غیرهم‌سطح) بگذارید؛ متن بین دو نشانه‌ی جفت، نتیجه‌ی آکولاد است. نشانه باید جفتی باشد؛ اگه تکی بزنید خودش دوتایی می‌شه. لایه‌ی ۲ و ۳ از همین نشانه ساخته می‌شن: حرف اول + عدد + حرف اول (مثلاً @@ می‌شه @2@ و $$ می‌شه $2$). @2@ قدیمی هم هنوز کار می‌کنه. بلاک‌های باز را یک‌بار ببندید و باز کنید.",
      markerNestedName: "نشانه‌ی نمودار داخل نمودار",
      markerNestedDesc: "دوتایی و حتماً دوکاراکتری (مثل &&). نشانه آخر خط = باز شدن نمودار تو در تو، و نشانه تنها توی یه خط = بسته شدن. فقط مایندمپ. اگه تکی بزنید خودش دوتایی می‌شه. با بقیه‌ی نشانه‌ها یکی نباشه.",
      markerContName: "نشانه‌ی خط ادامه‌دار",
      markerContDesc: "دوتایی (مثل %%). هر جا %% بیاد، از همون‌جا یه خط ادامه‌دار جدید با فرورفتگی (2em) شروع می‌شه؛ هر خط ادامه‌دار می‌تونه :: و ## خودش رو داشته باشه. % تکی یعنی درصد و حساب نمی‌شه. فقط مایندمپ.",
      markerBreakName: "نشانه‌ی رفتن به خط بعد (بدون فرورفتگی)",
      markerBreakDesc: "دوتایی (مثل ^^). هر جا ^^ بیاد، همون‌جا می‌ره خط بعد، توی همون باکس و هم‌تراز با خط اول (بدون فرورفتگی)، و قسمت دوم :: و ## جدا نداره. همه‌جا کار می‌کنه (متن، توضیح، عنوان، نتیجه‌ی آکولاد، براکت). ^ تکی حساب نمی‌شه.",
      cssHint: "اگر در CSS یکی از متغیرهای بالا را تعیین کنید، بر تنظیم سراسری اولویت دارد (اما @... داخل بلاک از همه بالاتر است).",
    }
  },
  en: {
    langName: "English",
    shapes: { rounded: "Rounded rectangle", rect: "Rectangle", pill: "Pill", circle: "Circle / Oval", diamond: "Diamond", none: "No border" },
    lines: { curve: "Curved", straight: "Straight", elbow: "Elbow" },
    dirs: { rtl: "Right to Left (RTL)", ltr: "Left to Right (LTR)", ttb: "Top to Bottom", btt: "Bottom to Top" },
    colorModes: {
      branch: "Color per branch",
      level: "Color per level",
      sibling: "Order of siblings (1st color 1, 2nd color 2, ...)",
    },
    brackets: { curly: "Curly brace", square: "Square bracket", line: "Straight line" },
    arrows: {
      thin: "Thin",
      equal: "Double line (⇐)",
      implies: "Double solid (⟸)",
      bar: "With start bar (↤)",
      sleek: "Sleek",
      dart: "Dart",
      bold: "Bold",
    },
    aligns: {
      center: "Center",
      right: "Right",
      left: "Left",
      justify: "Justify",
    },
    braceNotes: { ignore: "Ignore (main box only)", include: "Include (box + notes and continuation lines)" },
    commands: {
      insertMindmap: "Insert mindmap block",
      insertBracket: "Insert bracket / conclusion block",
      ribbonMindmap: "Insert mindmap",
      ribbonBracket: "Insert bracket / conclusion",
      cycleShape: "Cycle node shape",
      cycleLine: "Cycle line style",
      cycleColor: "Cycle color mode",
      cycleBracket: "Cycle bracket style",
      cycleArrow: "Cycle title arrow style",
      cycleAlign: "Cycle text alignment",
      toggleDir: "Toggle direction (RTL / LTR)",
      noticePrefix: "Mindmap: ",
    },
    tools: {
      exportBtn: "Export diagram (SVG / PNG / JPG)",
      exportSvg: "Export SVG",
      exportPng: "Export PNG",
      exportJpg: "Export JPG",
      toggleNotes: "Toggle notes (::) in diagram and export",
      optShape: "Node shape in this block",
      optLine: "Line style in this block",
      optColor: "Color mode in this block",
      optDir: "Diagram direction in this block",
      optBracket: "Bracket style in this block",
      optArrow: "Title arrow in this block",
      optAlign: "Text alignment in this block",
      defaultOpt: (name) => `Default (${name || "Default"})`,
      optWidthMindmap: "Adjust node max width in this block",
      optWidthBracket: "Adjust bracket line max width in this block",
      popupTitleMindmap: "Mindmap Node Max Width",
      popupTitleBracket: "Bracket Line Max Width",
      rootLabel: "Main root node:",
      nodeLabel: "Other nodes:",
      blockLabel: "Line max width:",
      btnReset: "Default",
      btnResetTitle: (v) => `Reset to default (${v}em)`,
      btnCancel: "Cancel",
      btnSave: "Save to block",
      defaultBadge: (v) => `Default (${v}em)`,
      emptyMindmap: "Mindmap is empty",
      emptyBracket: "Block is empty",
      exportNotReady: "Diagram is not ready yet.",
      exportSaved: "Export saved to: ",
      exportFailed: "Export failed",
      exportTrySvg: "; try exporting as SVG instead.",
    },
    settings: {
      languageName: "Language",
      languageDesc: "Choose the interface and settings display language.",
      shapeName: "Node Shape",
      shapeDesc: "In block: @shape=pill | In CSS: --mm-shape: pill",
      lineName: "Line Style",
      lineDesc: "In block: @line=elbow | In CSS: --mm-line-style: elbow",
      colorName: "Color Mode",
      colorDesc: "In block: @color=level | In CSS: --mm-color-mode: level",
      bracketName: "Bracket / Brace Style",
      bracketDesc: "In block: @bracket=square | In CSS: --mm-bracket-style: square",
      arrowName: "Title Arrow Style",
      arrowDesc: "In block: @arrow=curve | In CSS: --mm-arrow-style: curve",
      alignName: "Text Alignment inside Nodes",
      alignDesc: "In block: @align=center | In CSS: --mm-text-align: center",
      rootWidthName: "Max Width of Root Node",
      rootWidthDesc: "In em units — In CSS: --mm-root-max-width",
      nodeWidthName: "Max Width of Other Mindmap Nodes",
      nodeWidthDesc: "In em units — In CSS: --mm-node-max-width",
      blockWidthName: "Max Width of Lines in Bracket Block",
      blockWidthDesc: "In em units — In CSS: --mm-block-max-width",
      leadersName: "Guide Leader Lines",
      leadersDesc: "Connect items to braces with faint dashed lines (mindmap and bracket). In block: @leader=off",
      dirName: "General Diagram Direction",
      dirDesc: "Right-to-Left, Left-to-Right, Top-to-Bottom, or Bottom-to-Top. In block: @dir=ttb",
      groupBraceNotesName: "Notes in Group Brace Height (horizontal mode)",
      groupBraceNotesDesc: "Only in RTL / LTR: should the group brace vertically include notes (::) and continuation lines (%%), or ignore them? \"Ignore\" sizes the brace by the main box only (current behaviour). \"Include\" sizes it by the whole box. No effect on TTB / BTT or on node centering.",
      markerNoteName: "Subtle Note Marker",
      markerNoteDesc: "Text between a PAIR of markers (open + close) appears muted below node. Marker must be used in pairs; a single char is doubled automatically. Keep it distinct from other markers.",
      markerTitleName: "Title Marker",
      markerTitleDesc: "Text between a PAIR of markers (open + close) appears with an arrow before node. Marker must be used in pairs; a single char is doubled automatically. Keep it distinct from other markers.",
      markerGroupName: "Group Brace Marker",
      markerGroupDesc: "Place at end of adjacent items; text between a PAIR of markers is the bracket conclusion. Marker must be used in pairs; a single char is doubled automatically. Layers 2/3 are built from this marker: first char + number + first char (@@ -> @2@, $$ -> $2$). Legacy @2@ still works. Reopen blocks once.",
      markerNestedName: "Nested Diagram Marker",
      markerNestedDesc: "Paired, exactly 2 characters (e.g. &&). Marker at end of line = open nested diagram, marker alone on a line = close. Mindmap only. A single char is doubled automatically. Keep it distinct from other markers.",
      markerContName: "Continuation Line Marker",
      markerContDesc: "Paired (e.g. %%). Each %% starts a new continuation line with indent (2em); each continuation line can have its own :: and ##. A single % means percent and is ignored. Mindmap only.",
      markerBreakName: "Line Break Marker (no indent)",
      markerBreakDesc: "Paired (e.g. ^^). Each ^^ breaks to the next visual line inside the same box, aligned with the first line (no indent), and the second part has no separate :: / ##. Works everywhere (text, note, title, group result, bracket). A single ^ is ignored.",
      cssHint: "Specifying any of the above variables in CSS takes precedence over global settings (block-level @options take highest priority).",
    }
  }
};

const LANGUAGES = { fa: "فارسی (Persian)", en: "English" };

const DEFAULTS = {
  language: "fa",
  shape: "rounded", line: "curve", dir: "rtl", colorMode: "branch", bracket: "curly", arrow: "thin",
  align: "center",
  rootMaxWidth: 16,
  nodeMaxWidth: 36,
  blockMaxWidth: 34,
  marker: "::", titleMarker: "##", groupMarker: "@@",
  nestedMarker: "&&", contMarker: "%%", breakMarker: "^^", bracketLeaders: true,
  groupBraceNotes: "ignore",
};
const PALETTE = 8;
const NS = "http://www.w3.org/2000/svg";
const SPECIAL = /[\[\]*_`$~|^\<>#]|==/;

const ARROW_DEFS = {
  thin: [["M28 6H4"], ["M8.5 2L4 6l4.5 4"]],
  equal: [["M27 4.4H9"], ["M27 7.6H9"], ["M10.5 1.4L4 6l6.5 4.6"]],
  implies: [["M27 4.4H10"], ["M27 7.6H10"], ["M2.5 6L10.5 1.6V10.4Z", { f: 1 }]],
  bar: [["M27 6H4"], ["M8.5 2L4 6l4.5 4"], ["M28.5 2.6V9.4"]],
  sleek: [["M27 6H9"], ["M2.5 6L10.5 2.2L8.6 6L10.5 9.8Z", { f: 1 }]],
  dart: [["M28 6L10 4.4V2.2L2.5 6L10 9.8V7.6Z", { f: 1 }]],
  bold: [["M27 6H5", { w: 2.4 }], ["M10 1.8L4.5 6l5.5 4.2", { w: 2.4 }]],
};

function renderArrow(span, type) {
  span.dataset.type = type;
  while (span.firstChild) span.removeChild(span.firstChild);
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 30 12");
  for (const [d, o] of ARROW_DEFS[type] || ARROW_DEFS.thin) {
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", d);
    if (o && o.f) p.setAttribute("class", "fill");
    if (o && o.w) p.setAttribute("stroke-width", o.w);
    svg.appendChild(p);
  }
  span.appendChild(svg);
}

function makeArrow(type) {
  const span = document.createElement("span");
  span.className = "mm-arrow";
  renderArrow(span, type);
  return span;
}

function tokenize(body, M) {
  const out = { text: "", title: "", notes: [], group: false, groupId: 1, result: "", groups: [] };
  const kinds = [["t", M.t], ["n", M.n], ["g", M.g]];
  const groupAt = (j) => {
    if (M.g && body.startsWith(M.g, j)) return { m: M.g, id: 1 };
    // Layers 2/3/... are built from the group marker: first char + number + first char.
    // e.g. @@ -> @2@, $$ -> $2$. Legacy @N@ still works for old documents.
    const fc = M.g ? M.g[0] : "@";
    if (fc) {
      const esc = fc.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const derived = body.slice(j).match(new RegExp("^" + esc + "(\\d+)" + esc));
      if (derived) return { m: derived[0], id: parseInt(derived[1], 10) };
    }
    const legacy = body.slice(j).match(/^@(\d+)@/);
    if (legacy) return { m: legacy[0], id: parseInt(legacy[1], 10) };
    return null;
  };
  let buf = "";
  let i = 0;
  while (i < body.length) {
    let kind = null, m = "", curGroupId = 1;
    for (const [k, s] of kinds) if (s && body.startsWith(s, i)) { kind = k; m = s; break; }
    if (!kind) {
      const ga = groupAt(i);
      if (ga) { kind = "g"; m = ga.m; curGroupId = ga.id; }
    }
    if (!kind) { buf += body[i]; i++; continue; }
    if (kind === "t" || kind === "n") {
      const start = i + m.length;
      const end = body.indexOf(m, start);
      let content;
      if (end < 0) { content = body.slice(start); i = body.length; }
      else { content = body.slice(start, end); i = end + m.length; }
      content = content.trim();
      if (kind === "t") { if (content) out.title = content; }
      else if (content) out.notes.push(content);
      continue;
    }
    const start = i + m.length;
    let nextPos = -1, nextMarker = null, nextId = null;
    for (let j = start; j < body.length; j++) {
      const g = groupAt(j);
      if (g) { nextPos = j; nextMarker = g.m; nextId = g.id; break; }
    }
    let content, nextI;
    if (nextPos < 0) { content = body.slice(start); nextI = body.length; }
    else if (nextId === curGroupId) { content = body.slice(start, nextPos); nextI = nextPos + nextMarker.length; }
    else { content = body.slice(start, nextPos); nextI = nextPos; }
    content = content.trim();
    const existing = out.groups.find((g) => g.id === curGroupId);
    if (existing) { if (content) existing.result = content; }
    else out.groups.push({ id: curGroupId, result: content });
    out.group = true;
    i = nextI;
  }
  out.text = buf.replace(/\s+/g, " ").trim();
  if (out.groups.length) { out.groupId = out.groups[0].id; out.result = out.groups[0].result; }
  return out;
}

function tokenizeMindmap(body, M) {
  const out = { text: "", title: "", notes: [], group: false, groupId: 1, result: "", groups: [], lines: [] };
  const _cont = M.cont || "%%";
  const tokens = [];
  const kinds = [["t", M.t], ["n", M.n], ["g", M.g]];
  const groupAt = (j) => {
    if (M.g && body.startsWith(M.g, j)) return { m: M.g, id: 1 };
    // Layers 2/3/... are built from the group marker: first char + number + first char.
    // e.g. @@ -> @2@, $$ -> $2$. Legacy @N@ still works for old documents.
    const fc = M.g ? M.g[0] : "@";
    if (fc) {
      const esc = fc.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const derived = body.slice(j).match(new RegExp("^" + esc + "(\\d+)" + esc));
      if (derived) return { m: derived[0], id: parseInt(derived[1], 10) };
    }
    const legacy = body.slice(j).match(/^@(\d+)@/);
    if (legacy) return { m: legacy[0], id: parseInt(legacy[1], 10) };
    return null;
  };
  let buf = "";
  let i = 0;
  const flushBuf = () => { if (buf) { tokens.push({ kind: "text", content: buf }); buf = ""; } };
  while (i < body.length) {
    let kind = null, m = "", curGroupId = 1;
    for (const [k, s] of kinds) if (s && body.startsWith(s, i)) { kind = k; m = s; break; }
    if (!kind) {
      const ga = groupAt(i);
      if (ga) { kind = "g"; m = ga.m; curGroupId = ga.id; }
    }
    // Continuation split %% (mindmap only). Checked AFTER t/n/g so a
    // collision keeps old behaviour. %% inside ::...:: / ##...## /
    // @@...@@ is consumed as content there, not seen here.
    // Single % (e.g. 50%) is literal text, never a split.
    if (!kind && _cont && body.startsWith(_cont, i)) {
      flushBuf();
      tokens.push({ kind: "split" });
      i += _cont.length;
      continue;
    }
    if (!kind) { buf += body[i]; i++; continue; }
    if (kind === "t" || kind === "n") {
      const start = i + m.length;
      const end = body.indexOf(m, start);
      let content;
      if (end < 0) { content = body.slice(start); i = body.length; }
      else { content = body.slice(start, end); i = end + m.length; }
      content = content.trim();
      flushBuf();
      tokens.push({ kind: kind === "t" ? "title" : "note", content });
      continue;
    }
    flushBuf();
    const start = i + m.length;
    let nextPos = -1, nextMarker = null, nextId = null;
    for (let j = start; j < body.length; j++) {
      const g = groupAt(j);
      if (g) { nextPos = j; nextMarker = g.m; nextId = g.id; break; }
    }
    let content, nextI;
    if (nextPos < 0) { content = body.slice(start); nextI = body.length; }
    else if (nextId === curGroupId) { content = body.slice(start, nextPos); nextI = nextPos + nextMarker.length; }
    else { content = body.slice(start, nextPos); nextI = nextPos; }
    content = content.trim();
    const existing = out.groups.find((g) => g.id === curGroupId);
    if (existing) { if (content) existing.result = content; }
    else out.groups.push({ id: curGroupId, result: content });
    out.group = true;
    i = nextI;
  }
  flushBuf();
  const lines = [];
  let cur = { text: "", title: "", notes: [] };
  lines.push(cur);
  let curHasText = false;
  let curHasMarker = false;
  for (const tok of tokens) {
    if (tok.kind === "split") {
      cur = { text: "", title: "", notes: [] };
      lines.push(cur);
      curHasText = false;
      curHasMarker = false;
    } else if (tok.kind === "text") {
      const txt = tok.content.replace(/\s+/g, " ").trim();
      if (!txt) continue;
      if (curHasText && curHasMarker) {
        cur = { text: txt, title: "", notes: [] };
        lines.push(cur);
        curHasText = true;
        curHasMarker = false;
      } else if (!curHasText) {
        cur.text = txt;
        curHasText = true;
      } else {
        cur.text = (cur.text + " " + txt).trim();
      }
    } else if (tok.kind === "title") {
      if (tok.content) cur.title = tok.content;
      curHasMarker = true;
    } else if (tok.kind === "note") {
      if (tok.content) cur.notes.push(tok.content);
      curHasMarker = true;
    }
  }
  const kept = lines.filter((l) => l.text || l.title || l.notes.length);
  const finalLines = kept.length ? kept : [{ text: "", title: "", notes: [] }];
  out.lines = finalLines;
  out.text = finalLines[0].text || "";
  out.title = finalLines[0].title || "";
  out.notes = finalLines[0].notes || [];
  if (out.groups.length) { out.groupId = out.groups[0].id; out.result = out.groups[0].result; }
  return out;
}

function parse(source, M, _isNested) {
  const opts = {};
  const roots = [];
  const stack = [];
  let last = null;
  const rawLines = source.split("\n");
  const _nest = M.nested || "&&";
  let idx = 0;
  const countOcc = (str, sub) => {
    if (!sub) return 0;
    let c = 0, pos = 0;
    while ((pos = str.indexOf(sub, pos)) !== -1) { c++; pos += sub.length; }
    return c;
  };
  const findClosing = (from) => {
    let depth = 1;
    for (let j = from; j < rawLines.length; j++) {
      const tt = rawLines[j].replace(/\t/g, "    ").trim();
      if (!tt) continue;
      if (_nest && tt.startsWith(_nest)) {
        depth--;
        if (depth === 0) return j;
        continue;
      }
      if (_nest && tt.endsWith(_nest)) {
        const _b = tt.slice(0, -_nest.length).trim();
        if (M.t && countOcc(_b, M.t) % 2 === 1) continue;
        if (M.n && countOcc(_b, M.n) % 2 === 1) continue;
        depth++;
      }
    }
    return -1;
  };
  const openingOuter = (raw) => {
    const expanded = raw.replace(/\t/g, "    ");
    const trimmed = expanded.trim();
    if (!_nest || !trimmed.endsWith(_nest)) return null;
    const before = trimmed.slice(0, -_nest.length).trim();
    if (M.t && countOcc(before, M.t) % 2 === 1) return null;
    if (M.n && countOcc(before, M.n) % 2 === 1) return null;
    return before;
  };
  const parseNested = (nestedRaw) => {
    let minIndent = Infinity;
    for (const l of nestedRaw) {
      if (!l.trim()) continue;
      const exp = l.replace(/\t/g, "    ");
      const ind = exp.match(/^ */)[0].length;
      if (ind < minIndent) minIndent = ind;
    }
    if (minIndent === Infinity) minIndent = 0;
    const dedented = nestedRaw.map((l) => l.replace(/\t/g, "    ").slice(minIndent)).join("\n");
    const res = parse(dedented, M, true);
    return res.roots;
  };
  const ensureNesteds = (line) => { if (!line.nesteds) line.nesteds = []; return line.nesteds; };
  const appendGroupToNode = (node, tk) => {
    if (!tk.group) return;
    node.group = true;
    if (!Array.isArray(node.groups)) node.groups = [];
    for (const g of tk.groups || []) {
      const ex = node.groups.find((x) => x.id === g.id);
      if (ex) { if (g.result) ex.result = g.result; }
      else node.groups.push({ id: g.id, result: g.result });
    }
    if (node.groups.length) { node.groupId = node.groups[0].id; node.result = node.groups[0].result; }
  };
  const appendLinesToNode = (node, tk) => {
    if (!tk.text) {
      const _lastLines = node.lines || [{ text: node.text, title: node.title, notes: node.notes }];
      if (!node.lines) node.lines = _lastLines;
      const _target = _lastLines[_lastLines.length - 1];
      const _srcLine = (tk.lines && tk.lines[0]) || { title: tk.title, notes: tk.notes };
      if (_srcLine.title) { _target.title = _srcLine.title; if (_target === _lastLines[0]) node.title = _srcLine.title; }
      if (_srcLine.notes && _srcLine.notes.length) _target.notes.push(..._srcLine.notes);
      appendGroupToNode(node, tk);
      return _lastLines.length - 1;
    }
    const _new = (tk.lines || [{ text: tk.text, title: tk.title, notes: tk.notes }]).map((l) => ({ text: l.text, title: l.title, notes: [...(l.notes || [])], nesteds: [] }));
    if (!node.lines) node.lines = [{ text: node.text, title: node.title, notes: node.notes, nesteds: [] }];
    for (const l of _new) node.lines.push(l);
    appendGroupToNode(node, tk);
    return node.lines.length - 1;
  };
  while (idx < rawLines.length) {
    const raw = rawLines[idx];
    if (!_isNested) {
      const _outerBefore = openingOuter(raw);
      if (_outerBefore !== null) {
        const _closing = findClosing(idx + 1);
        if (_closing !== -1) {
          const _nestedRaw = rawLines.slice(idx + 1, _closing);
          const _nestedRoots = parseNested(_nestedRaw);
          let _owner = null, _lineIdx = -1;
          const _rawIndent = raw.replace(/\t/g, "    ").match(/^ */)[0].length;
          if (_outerBefore !== "") {
            const _tkO = tokenizeMindmap(_outerBefore, M);
            if (!_tkO.text) {
              if (last) {
                const _li = appendLinesToNode(last, _tkO);
                _owner = last; _lineIdx = _li;
              }
            } else {
              const _lines = (_tkO.lines || [{ text: _tkO.text, title: _tkO.title, notes: _tkO.notes }]).map((l) => ({ text: l.text, title: l.title, notes: [...(l.notes || [])], nesteds: [] }));
              const _node = { text: _lines[0].text, title: _lines[0].title, notes: _lines[0].notes, lines: _lines, group: _tkO.group, groupId: _tkO.groupId, result: _tkO.result, groups: (_tkO.groups || []).map((g) => ({ id: g.id, result: g.result })), children: [] };
              while (stack.length && stack[stack.length - 1].indent >= _rawIndent) stack.pop();
              if (stack.length) stack[stack.length - 1].node.children.push(_node);
              else roots.push(_node);
              stack.push({ indent: _rawIndent, node: _node });
              last = _node;
              _owner = _node; _lineIdx = _lines.length - 1;
            }
          } else {
            if (last) { _owner = last; _lineIdx = (last.lines ? last.lines.length - 1 : 0); }
          }
          if (_owner && _lineIdx >= 0 && _nestedRoots.length) {
            ensureNesteds(_owner.lines[_lineIdx]).push({ roots: _nestedRoots });
          }
          let _closingRaw = rawLines[_closing];
          let _trailing = _closingRaw.replace(/\t/g, "    ").trim().slice(_nest.length).trim();
          idx = _closing + 1;
          while (_trailing !== "" && _owner) {
            const _trailOuter = openingOuter(_trailing);
            if (_trailOuter !== null) {
              const _nextClosing = findClosing(idx);
              if (_nextClosing === -1) {
                const _tkT = tokenizeMindmap(_trailing, M);
                appendLinesToNode(_owner, _tkT);
                break;
              }
              const _nextRaw = rawLines.slice(idx, _nextClosing);
              const _nextRoots = parseNested(_nextRaw);
              let _tIdx = -1;
              if (_trailOuter !== "") {
                const _tkT = tokenizeMindmap(_trailOuter, M);
                _tIdx = appendLinesToNode(_owner, _tkT);
              } else {
                _tIdx = _owner.lines.length - 1;
              }
              if (_tIdx >= 0 && _nextRoots.length) ensureNesteds(_owner.lines[_tIdx]).push({ roots: _nextRoots });
              const _ncRaw = rawLines[_nextClosing];
              _trailing = _ncRaw.replace(/\t/g, "    ").trim().slice(_nest.length).trim();
              idx = _nextClosing + 1;
              continue;
            } else {
              const _tkT = tokenizeMindmap(_trailing, M);
              appendLinesToNode(_owner, _tkT);
              break;
            }
          }
          continue;
        }
      }
    }
    idx++;
    if (!raw.trim()) continue;
    if (_isNested) {
      const _tt = raw.replace(/\t/g, "    ").trim();
      if (_tt === _nest) continue;
      if (_nest && _tt.endsWith(_nest)) {
        const _stripped = _tt.slice(0, -_nest.length).trim();
        if (_stripped) {
          const _line2 = raw.replace(/\t/g, "    ");
          const _indent2 = _line2.match(/^ */)[0].length;
          const _tk2 = tokenizeMindmap(_stripped, M);
          if (!_tk2.text) continue;
          const _lines2 = (_tk2.lines || [{ text: _tk2.text, title: _tk2.title, notes: _tk2.notes }]).map((l) => ({ text: l.text, title: l.title, notes: [...(l.notes || [])], nesteds: [] }));
          const _node2 = { text: _lines2[0].text, title: _lines2[0].title, notes: _lines2[0].notes, lines: _lines2, group: _tk2.group, groupId: _tk2.groupId, result: _tk2.result, groups: (_tk2.groups || []).map((g) => ({ id: g.id, result: g.result })), children: [] };
          while (stack.length && stack[stack.length - 1].indent >= _indent2) stack.pop();
          if (stack.length) stack[stack.length - 1].node.children.push(_node2);
          else roots.push(_node2);
          stack.push({ indent: _indent2, node: _node2 });
          last = _node2;
          continue;
        } else {
          continue;
        }
      }
    }
    if (!roots.length && !_isNested) {
      const m = raw.match(/^\s*@(\w+)\s*[=:]\s*(\S+)\s*$/);
      if (m) { opts[m[1].toLowerCase()] = m[2].toLowerCase(); continue; }
    }
    const line = raw.replace(/\t/g, "    ");
    const indent = line.match(/^ */)[0].length;
    const tk = tokenizeMindmap(line.trim(), M);
    // Continuation line starting with %%: append its lines to the previous
    // node, do NOT create a new node. e.g. "%% متن دوم" under "قسم اول".
    // (%% inside one physical line is already split by tokenizeMindmap.)
    const _contM = M.cont || "%%";
    if (_contM && line.trim().startsWith(_contM) && last) {
      const _newLines = (tk.lines || []).filter((l) => l.text || l.title || (l.notes && l.notes.length)).map((l) => ({ text: l.text, title: l.title, notes: [...(l.notes || [])], nesteds: [] }));
      if (!last.lines) last.lines = [{ text: last.text, title: last.title, notes: last.notes, nesteds: [] }];
      for (const l of _newLines) last.lines.push(l);
      appendGroupToNode(last, tk);
      continue;
    }
    if (!tk.text) {
      if (last) {
        const _lastLines = last.lines || [{ text: last.text, title: last.title, notes: last.notes, nesteds: [] }];
        if (!last.lines) last.lines = _lastLines;
        const _target = _lastLines[_lastLines.length - 1];
        if (!_target.nesteds) _target.nesteds = [];
        const _srcLine = (tk.lines && tk.lines[0]) || { title: tk.title, notes: tk.notes };
        if (_srcLine.title) {
          _target.title = _srcLine.title;
          if (_target === _lastLines[0]) last.title = _srcLine.title;
        }
        if (_srcLine.notes && _srcLine.notes.length) _target.notes.push(..._srcLine.notes);
        if (tk.group) {
          last.group = true;
          if (!Array.isArray(last.groups)) last.groups = [];
          for (const g of tk.groups || []) {
            const ex = last.groups.find((x) => x.id === g.id);
            if (ex) { if (g.result) ex.result = g.result; }
            else last.groups.push({ id: g.id, result: g.result });
          }
          if (last.groups.length) { last.groupId = last.groups[0].id; last.result = last.groups[0].result; }
        }
      }
      continue;
    }
    const _lines = (tk.lines || [{ text: tk.text, title: tk.title, notes: tk.notes }]).map((l) => ({ text: l.text, title: l.title, notes: [...(l.notes || [])], nesteds: [] }));
    const node = { text: _lines[0].text, title: _lines[0].title, notes: _lines[0].notes, lines: _lines, group: tk.group, groupId: tk.groupId, result: tk.result, groups: (tk.groups || []).map((g) => ({ id: g.id, result: g.result })), children: [] };
    while (stack.length && stack[stack.length - 1].indent >= indent) stack.pop();
    if (stack.length) stack[stack.length - 1].node.children.push(node);
    else roots.push(node);
    stack.push({ indent, node });
    last = node;
  }
  return { opts, roots };
}

function indentWidth(raw) {
  return raw.match(/^[\t ]*/)[0].replace(/\t/g, "    ").length;
}

function parseBracket(source, M) {
  const opts = {};
  const groups = [];
  let pending = {};
  let seq = 0;
  let started = false;
  let last = null;
  const flush = () => {
    const all = [];
    for (const k of Object.keys(pending)) all.push(...pending[k]);
    all.sort((a, b) => a.seq - b.seq);
    if (all.length === 1) groups.push(all[0]);
    else if (all.length > 1) {
      const top = Math.max(...all.map((n) => n.level)) + 4;
      groups.push({ text: "", title: "", notes: [], placeholder: true, level: top, seq: seq++, children: all });
    }
    pending = {};
  };
  for (const raw of source.split("\n")) {
    if (!raw.trim()) { flush(); continue; }
    if (!started) {
      const m = raw.match(/^\s*@(\w+)\s*[=:]\s*(\S+)\s*$/);
      if (m) { opts[m[1].toLowerCase()] = m[2].toLowerCase(); continue; }
    }
    started = true;
    const level = indentWidth(raw);
    const tk = tokenize(raw.trim(), M);
    if (!tk.text) {
      if (last) { if (tk.title) last.title = tk.title; last.notes.push(...tk.notes); }
      continue;
    }
    const node = { text: tk.text, title: tk.title, notes: tk.notes, level, seq: seq++, children: [] };
    last = node;
    const lower = Object.keys(pending).map(Number).filter((k) => k < level && pending[k].length);
    if (lower.length) {
      const kids = [];
      for (const k of lower) { kids.push(...pending[k]); pending[k] = []; }
      kids.sort((a, b) => a.seq - b.seq);
      node.children = kids;
    }
    (pending[level] = pending[level] || []).push(node);
  }
  flush();
  return { opts, groups };
}

function bracePath(w, h, style) {
  const x0 = 1, xm = w / 2, xt = w - 1, y = h / 2;
  if (style === "square") return `M${x0} 1H${xm}V${h - 1}H${x0}M${xm} ${y}H${xt}`;
  if (style === "line") return `M${xm} 1V${h - 1}M${xm} ${y}H${xt}`;
  const r = Math.max(0, Math.min(w / 2, (h - 2) / 4));
  return `M${x0} 1Q${xm} 1 ${xm} ${1 + r}L${xm} ${y - r}Q${xm} ${y} ${xt} ${y}` +
         `Q${xm} ${y} ${xm} ${y + r}L${xm} ${h - 1 - r}Q${xm} ${h - 1} ${x0} ${h - 1}`;
}

function layoutTree(root, gut, gapS, gapB, orient = "h") {
  // چیدمان عمودی کروشه (ttb / btt): ستون‌ها ردیف می‌شوند و آکولاد افقی کشیده می‌شود.
  if (orient === "ttb" || orient === "btt") {
    const all = [];
    const col = new Map();
    const calc = (n) => {
      all.push(n);
      if (!n.children.length) { col.set(n, 0); return 0; }
      const m = Math.max(...n.children.map(calc));
      col.set(n, m + 1);
      return m + 1;
    };
    const D = calc(root);
    const colOf = (n) => col.get(n);
    const colH = Array(D + 1).fill(0);
    for (const n of all) { const c = colOf(n); colH[c] = Math.max(colH[c], n.h); }
    const y = Array(D + 1).fill(0);
    if (orient === "ttb") {
      for (let i = 0; i < D; i++) y[i + 1] = y[i] + colH[i] + gut;
    } else {
      for (let i = D; i > 0; i--) y[i - 1] = y[i] + colH[i] + gut;
    }
    const shift = (n, dx) => {
      n.x += dx;
      if (n.span) n.span = [n.span[0] + dx, n.span[1] + dx];
      n.children.forEach((c) => shift(c, dx));
    };
    const place = (n) => {
      if (!n.children.length) { n.x = 0; return [0, n.w]; }
      let end = null, prevLeaf = false, lo = Infinity, hi = -Infinity;
      for (const c of n.children) {
        let e = place(c);
        const leaf = !c.children.length;
        const start = end === null ? 0 : end + (prevLeaf && leaf ? gapS : gapB);
        const dx = start - e[0];
        shift(c, dx);
        e = [e[0] + dx, e[1] + dx];
        end = e[1]; prevLeaf = leaf;
        lo = Math.min(lo, e[0]); hi = Math.max(hi, e[1]);
      }
      const x0 = Math.min(...n.children.map((c) => c.x));
      const x1 = Math.max(...n.children.map((c) => c.x + c.w));
      n.span = [x0, x1];
      n.x = (x0 + x1) / 2 - n.w / 2;
      return [Math.min(lo, n.x), Math.max(hi, n.x + n.w)];
    };
    place(root);
    const minX = Math.min(...all.map((n) => n.x));
    const maxX = Math.max(...all.map((n) => n.x + n.w));
    const H = (orient === "ttb" ? y[D] + colH[D] : y[0] + colH[0]);
    const braces = [], leaders = [];
    for (const n of all) {
      n.x -= minX;
      n.y = y[colOf(n)];
      n.fw = n.w;
    }
    for (const n of all) {
      if (!n.children.length) continue;
      const cc = Math.max(...n.children.map(colOf));
      const gapTop = orient === "ttb" ? y[cc] + colH[cc] : y[cc + 1] + colH[cc + 1];
      braces.push({ x0: n.span[0] - minX, x1: n.span[1] - minX, y: gapTop });
      for (const k of n.children) {
        if (orient === "ttb") leaders.push({ x: k.x + k.w / 2, y1: k.y + k.h, y2: gapTop });
        else leaders.push({ x: k.x + k.w / 2, y1: k.y, y2: gapTop });
      }
    }
    return { braces, leaders, W: maxX - minX, H };
  }
  const all = [];
  const col = new Map();
  const calc = (n) => {
    all.push(n);
    if (!n.children.length) { col.set(n, 0); return 0; }
    const m = Math.max(...n.children.map(calc));
    col.set(n, m + 1);
    return m + 1;
  };
  const D = calc(root);
  const colOf = (n) => col.get(n);
  const colW = Array(D + 1).fill(0);
  for (const n of all) { const c = colOf(n); colW[c] = Math.max(colW[c], n.w); }
  const x = [0];
  for (let i = 0; i <= D; i++) x[i + 1] = x[i] + colW[i] + gut;

  const shift = (n, dy) => {
    n.y += dy;
    if (n.span) n.span = [n.span[0] + dy, n.span[1] + dy];
    n.children.forEach((c) => shift(c, dy));
  };
  const place = (n) => {
    if (!n.children.length) { n.y = 0; return [0, n.h]; }
    let end = null, prevLeaf = false, lo = Infinity, hi = -Infinity;
    for (const c of n.children) {
      let e = place(c);
      const leaf = !c.children.length;
      const start = end === null ? 0 : end + (prevLeaf && leaf ? gapS : gapB);
      const dy = start - e[0];
      shift(c, dy);
      e = [e[0] + dy, e[1] + dy];
      end = e[1]; prevLeaf = leaf;
      lo = Math.min(lo, e[0]); hi = Math.max(hi, e[1]);
    }
    const y0 = Math.min(...n.children.map((c) => c.y));
    const y1 = Math.max(...n.children.map((c) => c.y + c.h));
    n.span = [y0, y1];
    n.y = (y0 + y1) / 2 - n.h / 2;
    return [Math.min(lo, n.y), Math.max(hi, n.y + n.h)];
  };
  place(root);
  const minY = Math.min(...all.map((n) => n.y));
  const maxY = Math.max(...all.map((n) => n.y + n.h));
  const braces = [], leaders = [];
  for (const n of all) {
    n.y -= minY;
    const c = colOf(n);
    n.x = x[c];
    n.fw = colW[c];
  }
  for (const n of all) {
    if (!n.children.length) continue;
    const cc = Math.max(...n.children.map(colOf));
    braces.push({ x: x[cc] + colW[cc], y0: n.span[0] - minY, y1: n.span[1] - minY });
    for (const k of n.children) {
      const ck = colOf(k);
      if (ck < cc) leaders.push({ x1: x[ck] + colW[ck], x2: x[cc] + colW[cc], y: k.y + k.h / 2 });
    }
  }
  return { braces, leaders, W: x[D] + colW[D], H: maxY - minY };
}

function computeGroups(roots) {
  const groups = [];
  let idx = 0;
  const mark = (n) => {
    if (!n.children.length) { n.ext = [idx, idx]; idx++; }
    else { n.children.forEach(mark); n.ext = [n.children[0].ext[0], n.children[n.children.length - 1].ext[1]]; }
  };
  const nodeGroups = (n) => {
    if (Array.isArray(n.groups) && n.groups.length) return n.groups;
    if (n.group) return [{ id: n.groupId ?? 1, result: n.result || "" }];
    return [];
  };
  const resultFor = (n, id) => {
    const g = nodeGroups(n).find((x) => x.id === id);
    return g ? g.result || "" : "";
  };
  const layerFor = (n, id) => {
    const ix = nodeGroups(n).findIndex((x) => x.id === id);
    return ix >= 0 ? ix : 0;
  };
  const maximalForId = (nodes, id, out) => {
    for (const n of nodes) {
      if (nodeGroups(n).some((g) => g.id === id)) out.push(n);
      else maximalForId(n.children, id, out);
    }
    return out;
  };
  for (const r of roots) {
    mark(r);
    const ids = [];
    const collectIds = (nodes) => {
      for (const n of nodes) {
        for (const g of nodeGroups(n)) if (!ids.includes(g.id)) ids.push(g.id);
        collectIds(n.children);
      }
    };
    collectIds(r.children);
    for (const id of ids) {
      const mf = maximalForId(r.children, id, []);
      mf.sort((a, b) => a.ext[0] - b.ext[0]);
      let cur = [];
      const close = () => {
        if (cur.length) {
          const result = cur.map((m) => resultFor(m, id)).filter(Boolean).pop() || "";
          const depth = Math.max(...cur.map((m) => layerFor(m, id)));
          groups.push({ members: cur, result, groupId: id, depth });
        }
        cur = [];
      };
      for (const m of mf) {
        if (cur.length && m.ext[0] === cur[cur.length - 1].ext[1] + 1) cur.push(m);
        else { close(); cur = [m]; }
      }
      close();
    }
  }
  groups.sort((a, b) => (a.depth - b.depth) || (a.members[0].ext[0] - b.members[0].ext[0]));
  return groups;
}

function fitWidth(scroll, inner) {
  inner.style.transform = "";
  scroll.style.height = "";
  const cs = getComputedStyle(scroll);
  const avail = scroll.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
  // Natural width = union of all descendants' boxes (not just offsetWidth).
  // offsetWidth misses nested diagrams whose branch width was fixed before
  // nested layout grew, and braces/results that overflow the tree.
  const tr0 = inner.getBoundingClientRect();
  let minL = tr0.left, maxR = tr0.right;
  let nat = inner.offsetWidth;
  try {
    for (const el of inner.querySelectorAll("*")) {
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      if (r.left < minL) minL = r.left;
      if (r.right > maxR) maxR = r.right;
    }
    const unionW = maxR - minL;
    if (unionW > nat) nat = unionW;
  } catch (e) {}
  if (avail <= 0 || nat <= 0 || nat <= avail + 0.5) return 1;
  const s = avail / nat;
  inner.style.transform = `scale(${s})`;
  scroll.style.height = Math.ceil(inner.offsetHeight * s) + "px";
  return s;
}

const FENCE_LANG = /^[\s>]*(?:`{3,}|~{3,})\s*(mindmap|bracket)\b/i;
const ANY_FENCE = /^[\s>]*(?:`{3,}|~{3,})/;

function blockLang(state) {
  const doc = state.doc;
  const cur = doc.lineAt(state.selection.main.head);
  if (ANY_FENCE.test(cur.text)) return null;
  for (let n = cur.number - 1; n >= 1; n--) {
    const t = doc.line(n).text;
    if (ANY_FENCE.test(t)) {
      const m = FENCE_LANG.exec(t);
      return m ? m[1].toLowerCase() : null;
    }
  }
  return null;
}

function selectedLines(state) {
  const seen = new Set();
  const lines = [];
  for (const r of state.selection.ranges) {
    const a = state.doc.lineAt(r.from).number;
    const b = state.doc.lineAt(r.to).number;
    for (let n = a; n <= b; n++) if (!seen.has(n)) { seen.add(n); lines.push(state.doc.line(n)); }
  }
  return lines;
}

function changeIndent(view, dir) {
  const changes = [];
  for (const line of selectedLines(view.state)) {
    if (dir > 0) changes.push({ from: line.from, insert: "\t" });
    else {
      const m = /^(\t| {1,4})/.exec(line.text);
      if (m) changes.push({ from: line.from, to: line.from + m[0].length });
    }
  }
  if (changes.length) {
    const changeSet = view.state.changes(changes);
    const selection = view.state.selection.map(changeSet, 1);
    view.dispatch({ changes: changeSet, selection, userEvent: dir > 0 ? "input.indent" : "delete.dedent" });
  }
  return true;
}

function enterKeepIndent(view) {
  const { state } = view;
  const sel = state.selection.main;
  const line = state.doc.lineAt(sel.from);
  const indent = /^[\t ]*/.exec(line.text)[0].slice(0, sel.from - line.from);
  view.dispatch({
    changes: { from: sel.from, to: sel.to, insert: "\n" + indent },
    selection: { anchor: sel.from + 1 + indent.length },
    userEvent: "input",
  });
  return true;
}

function buildDecorations(view, plugin) {
  const b = new RangeSetBuilder();
  const doc = view.state.doc;
  const defaultDir = plugin.settings.dir || (plugin.settings.language === "en" ? "ltr" : "rtl");

  const decoRtl = Decoration.line({
    class: "mm-edit-line mm-edit-rtl",
    attributes: { dir: "rtl", style: "direction: rtl; text-align: right;" }
  });
  const decoLtr = Decoration.line({
    class: "mm-edit-line mm-edit-ltr",
    attributes: { dir: "ltr", style: "direction: ltr; text-align: left;" }
  });

  let inBlock = false;
  let blockLines = [];
  let blockDir = defaultDir;

  const flushBlock = () => {
    if (!blockLines.length) return;
    const deco = (blockDir === "ltr") ? decoLtr : decoRtl;
    for (const line of blockLines) {
      b.add(line.from, line.from, deco);
    }
    blockLines = [];
    blockDir = defaultDir;
  };

  for (let n = 1; n <= doc.lines; n++) {
    const line = doc.line(n);
    if (ANY_FENCE.test(line.text)) {
      if (!inBlock) {
        if (FENCE_LANG.test(line.text)) {
          inBlock = true;
          blockLines = [];
          blockDir = defaultDir;
        }
      } else {
        flushBlock();
        inBlock = false;
      }
      continue;
    }
    if (inBlock) {
      const m = line.text.match(/^\s*@dir\s*[=:]\s*(\S+)/i);
      if (m) {
        const val = m[1].toLowerCase();
        if (val === "ltr" || val === "rtl") {
          blockDir = val;
        }
      }
      blockLines.push(line);
    }
  }
  flushBlock();
  return b.finish();
}

class MindmapChild extends MarkdownRenderChild {
  constructor(el, cleanup) { super(el); this.cleanup = cleanup; }
  onunload() { this.cleanup(); }
}

module.exports = class RtlMindmapPlugin extends Plugin {
  async onload() {
    this.settings = Object.assign({}, DEFAULTS, await this.loadData());
    this.instances = new Set();
    this.notesState = new Map();
    this.versionCounter = 0;
    const plugin = this;

    const rtlPlugin = ViewPlugin.fromClass(
      class {
        constructor(view) {
          this.version = plugin.versionCounter;
          this.decorations = buildDecorations(view, plugin);
        }
        update(u) {
          if (u.docChanged || u.viewportChanged || this.version !== plugin.versionCounter) {
            this.version = plugin.versionCounter;
            this.decorations = buildDecorations(u.view, plugin);
          }
        }
      },
      { decorations: (v) => v.decorations }
    );
    this.registerEditorExtension(rtlPlugin);
    this.registerEditorExtension(
      Prec.highest(keymap.of([
        { key: "Enter", run: (v) => (blockLang(v.state) ? enterKeepIndent(v) : false) },
        {
          key: "Tab",
          run: (v) => {
            const l = blockLang(v.state);
            return l ? changeIndent(v, 1) : false;
          },
        },
        {
          key: "Shift-Tab",
          run: (v) => {
            const l = blockLang(v.state);
            return l ? changeIndent(v, -1) : false;
          },
        },
      ]))
    );

    this.registerMarkdownCodeBlockProcessor("mindmap", (src, el, ctx) => this.render(src, el, ctx));
    this.registerMarkdownCodeBlockProcessor("bracket", (src, el, ctx) => this.renderBracket(src, el, ctx));

    const insert = (editor, lang) => {
      editor.focus();
      const sel = editor.getSelection();
      const cur = editor.getCursor("from");
      const prefix = editor.getLine(cur.line).trim() && !sel ? "\n" : "";
      editor.replaceSelection(prefix + "```" + lang + "\n" + sel + "\n```");
      if (!sel) editor.setCursor({ line: cur.line + (prefix ? 2 : 1), ch: 0 });
      editor.focus();
    };
    const withEditor = (lang) => () => {
      const ed = this.app.workspace.activeEditor?.editor;
      if (ed) insert(ed, lang);
    };

    const t = this.t();
    this.addCommand({ id: "insert-mindmap", name: t.commands.insertMindmap, editorCallback: (ed) => insert(ed, "mindmap") });
    this.addCommand({ id: "insert-bracket", name: t.commands.insertBracket, editorCallback: (ed) => insert(ed, "bracket") });
    this.addRibbonIcon("network", t.commands.ribbonMindmap, withEditor("mindmap"));
    this.addRibbonIcon("curly-braces", t.commands.ribbonBracket, withEditor("bracket"));

    this.addCommand({ id: "cycle-shape", name: t.commands.cycleShape, callback: () => this.cycle("shape", this.t().shapes) });
    this.addCommand({ id: "cycle-line", name: t.commands.cycleLine, callback: () => this.cycle("line", this.t().lines) });
    this.addCommand({ id: "cycle-color", name: t.commands.cycleColor, callback: () => this.cycle("colorMode", this.t().colorModes) });
    this.addCommand({ id: "cycle-bracket", name: t.commands.cycleBracket, callback: () => this.cycle("bracket", this.t().brackets) });
    this.addCommand({ id: "cycle-arrow", name: t.commands.cycleArrow, callback: () => this.cycle("arrow", this.t().arrows) });
    this.addCommand({ id: "cycle-align", name: t.commands.cycleAlign, callback: () => this.cycle("align", this.t().aligns) });
    this.addCommand({ id: "toggle-dir", name: t.commands.toggleDir, callback: () => this.cycle("dir", this.t().dirs) });

    this.settingTab = new MindmapSettingTab(this.app, this);
    this.addSettingTab(this.settingTab);
  }

  t() {
    const lang = this.settings.language === "en" ? "en" : "fa";
    return I18N[lang];
  }

  async cycle(key, map) {
    const keys = Object.keys(map);
    this.settings[key] = keys[(keys.indexOf(this.settings[key]) + 1) % keys.length];
    await this.saveData(this.settings);
    this.refreshAll();
    const t = this.t();
    new Notice(t.commands.noticePrefix + map[this.settings[key]]);
  }

  refreshAll() {
    this.versionCounter++;
    this.instances.forEach((i) => i.refresh());
    try { if (this.app.workspace.updateOptions) this.app.workspace.updateOptions(); } catch (e) {}
  }

  notesKeyFor(ctx, el) {
    try {
      const info = ctx && ctx.getSectionInfo ? ctx.getSectionInfo(el || ctx.el) : null;
      if (info && typeof info.lineStart === "number") return `${ctx.sourcePath || ""}::${info.lineStart}`;
    } catch (e) {}
    return null;
  }

  markers() {
    // All markers below are used as a PAIR (open + close) around their
    // content. If the user enters a single character, double it here
    // (e.g. "@" -> "@@"), so a single-char setting still works.
    const dbl = (v, def) => {
      let s = (v == null ? "" : String(v)).trim();
      if (!s) return def;
      if (s.length === 1) s = s + s;
      return s;
    };
    return {
      n: dbl(this.settings.marker, "::"),
      t: dbl(this.settings.titleMarker, "##"),
      g: dbl(this.settings.groupMarker, "@@"),
      nested: dbl(this.settings.nestedMarker, "&&"),
      cont: dbl(this.settings.contMarker, "%%"),
      brk: dbl(this.settings.breakMarker, "^^"),
    };
  }

  resolveOpt(container, opts, optKey, cssVar, map, settingKey) {
    const o = opts[optKey];
    if (map[o]) return o;
    const c = getComputedStyle(container).getPropertyValue(cssVar).trim().replace(/["']/g, "").toLowerCase();
    if (map[c]) return c;
    return this.settings[settingKey];
  }

  async updateBlockOptions(ctx, updates) {
    try {
      const file = this.app.vault.getAbstractFileByPath(ctx.sourcePath);
      if (!file) return;
      const content = await this.app.vault.read(file);
      const sectionInfo = ctx.getSectionInfo ? ctx.getSectionInfo(ctx.el) : null;
      let startLine = 0, endLine = 0;
      const lines = content.split("\n");

      if (sectionInfo) {
        startLine = sectionInfo.lineStart;
        endLine = sectionInfo.lineEnd;
      } else {
        let inside = false;
        let s = -1, e = -1;
        for (let i = 0; i < lines.length; i++) {
          const l = lines[i];
          if (/^[\s>]*(?:`{3,}|~{3,})\s*(mindmap|bracket)\b/i.test(l)) {
            inside = true; s = i;
          } else if (inside && /^[\s>]*(?:`{3,}|~{3,})/.test(l)) {
            e = i; break;
          }
        }
        if (s !== -1 && e !== -1) { startLine = s; endLine = e; }
      }

      if (endLine <= startLine) return;

      const blockLines = lines.slice(startLine + 1, endLine);

      for (const [optKey, optValue] of Object.entries(updates)) {
        const optRegex = new RegExp(`^\\s*@${optKey}\\s*[=:]\\s*\\S+\\s*$`, "i");
        const existingIdx = blockLines.findIndex((l) => optRegex.test(l));

        if (optValue === null) {
          if (existingIdx !== -1) {
            blockLines.splice(existingIdx, 1);
          }
        } else {
          const newLine = `@${optKey}=${optValue}`;
          if (existingIdx !== -1) {
            blockLines[existingIdx] = newLine;
          } else {
            blockLines.unshift(newLine);
          }
        }
      }

      const newContent = [
        ...lines.slice(0, startLine + 1),
        ...blockLines,
        ...lines.slice(endLine)
      ].join("\n");

      await this.app.vault.modify(file, newContent);
    } catch (err) {
      console.error("خطا در به‌روزرسانی تنظیمات بلاک:", err);
    }
  }

  fillText(target, text, ctx, comp, done) {
    // Line break ^^ (no indent, same box). Single ^ is literal (e.g. 2^3).
    // Replaced here, centrally, so it works everywhere: main text, notes,
    // titles, group results, continuation lines, bracket, nested diagrams.
    // Source keeps ^^ (editor-safe), <br> is only produced at render time.
    let _t = text;
    try {
      const _brk = this.markers().brk || "^^";
      if (_brk && _t && _t.includes(_brk)) _t = _t.split(_brk).join("<br>");
    } catch (e) {}
    if (!SPECIAL.test(_t)) { target.setText(_t); return; }
    MarkdownRenderer.render(this.app, _t, target, ctx.sourcePath, comp).then(() => {
      const ps = target.querySelectorAll(":scope > p");
      if (ps.length === 1) {
        while (ps[0].firstChild) target.insertBefore(ps[0].firstChild, ps[0]);
        ps[0].remove();
      }
      done();
    });
  }

  showMultiSliderPopup(anchorEl, title, items, onApply, onLiveChange) {
    document.querySelectorAll(".mm-slider-popover").forEach((p) => p.remove());

    const t = this.t();
    const pop = document.createElement("div");
    pop.className = "mm-slider-popover" + (this.settings.language === "en" ? " mm-pop-ltr" : "");

    pop.createDiv({ cls: "mm-pop-title", text: title });

    const slidersData = [];

    for (const item of items) {
      const itemWrap = pop.createDiv({ cls: "mm-pop-item" });
      const itemHead = itemWrap.createDiv({ cls: "mm-pop-item-head" });
      itemHead.createSpan({ cls: "mm-pop-item-label", text: item.label });
      const valBadge = itemHead.createSpan({
        cls: "mm-pop-val",
        text: item.isCustom ? `${item.currentVal}em` : t.tools.defaultBadge(item.defaultVal)
      });

      const row = itemWrap.createDiv({ cls: "mm-pop-row" });
      const slider = row.createEl("input", {
        type: "range",
        cls: "mm-pop-slider",
        attr: {
          min: String(item.min),
          max: String(item.max),
          step: String(item.step),
          value: String(item.currentVal),
        },
      });

      const resetBtn = row.createEl("button", {
        cls: "mm-pop-btn mm-pop-btn-reset",
        text: t.tools.btnReset,
        attr: { type: "button", title: t.tools.btnResetTitle(item.defaultVal) },
      });

      let isCustom = item.isCustom;

      const updateState = (custom, val) => {
        isCustom = custom;
        if (custom) {
          slider.value = String(val);
          valBadge.setText(`${val}em`);
          valBadge.classList.remove("is-default");
        } else {
          slider.value = String(item.defaultVal);
          valBadge.setText(t.tools.defaultBadge(item.defaultVal));
          valBadge.classList.add("is-default");
        }
        if (onLiveChange) {
          onLiveChange(item.key, custom ? val : null);
        }
      };

      if (!isCustom) {
        valBadge.classList.add("is-default");
      }

      slider.addEventListener("input", () => {
        updateState(true, parseFloat(slider.value));
      });

      resetBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        updateState(false, item.defaultVal);
      });

      slidersData.push({
        key: item.key,
        getVal: () => (isCustom ? parseFloat(slider.value) : null),
        initialVal: item.isCustom ? item.currentVal : null,
      });
    }

    const actions = pop.createDiv({ cls: "mm-pop-actions" });

    const btnCancel = actions.createEl("button", {
      cls: "mm-pop-btn",
      text: t.tools.btnCancel,
      attr: { type: "button" },
    });
    btnCancel.addEventListener("click", (e) => {
      e.stopPropagation();
      if (onLiveChange) {
        for (const sd of slidersData) {
          onLiveChange(sd.key, sd.initialVal);
        }
      }
      pop.remove();
    });

    const btnApply = actions.createEl("button", {
      cls: "mm-pop-btn mod-cta",
      text: t.tools.btnSave,
      attr: { type: "button" },
    });
    btnApply.addEventListener("click", (e) => {
      e.stopPropagation();
      const results = {};
      for (const sd of slidersData) {
        results[sd.key] = sd.getVal();
      }
      pop.remove();
      onApply(results);
    });

    const r = anchorEl.getBoundingClientRect();
    pop.style.top = `${r.bottom + 6}px`;
    pop.style.left = `${Math.max(10, r.left - 120)}px`;

    const closeHandler = (ev) => {
      if (!pop.contains(ev.target) && ev.target !== anchorEl && !anchorEl.contains(ev.target)) {
        if (onLiveChange) {
          for (const sd of slidersData) {
            onLiveChange(sd.key, sd.initialVal);
          }
        }
        pop.remove();
        document.removeEventListener("pointerdown", closeHandler);
      }
    };
    setTimeout(() => document.addEventListener("pointerdown", closeHandler), 10);

    document.body.appendChild(pop);
  }

  addTools(container, getEl, ctx, onToggle, opts, scheduleRelayout, isBracket = false, notesKey = null) {
    const t = this.t();
    const _savedNotesOn = notesKey && this.notesState ? this.notesState.get(notesKey) : undefined;
    const _initialNotesOn = _savedNotesOn === undefined ? true : !!_savedNotesOn;
    container.dataset.notes = _initialNotesOn ? "on" : "off";
    const bar = container.createDiv({ cls: "mm-tools" });
    // ترتیب دکمه‌ها تابع زبان رابط کاربری است، نه جهت نمودار: با تغییر جهت نمودار عوض نمی‌شود.
    bar.style.direction = this.settings.language === "en" ? "ltr" : "rtl";
    // فقط یک منو در هر لحظه باز بماند: پیش از باز شدن منوی جدید، منوی قبلی بسته می‌شود.
    const closeOpenMenu = () => {
      if (this._openBlockMenu) {
        try { this._openBlockMenu.hide(); } catch (e) { /* منوی قبلی دیگر باز نیست */ }
        this._openBlockMenu = null;
      }
      document.querySelectorAll(".mm-slider-popover").forEach((p) => p.remove());
    };
    const stop = (e) => e.stopPropagation();
    const mkBtn = (icon, label, onClick, cls = "") => {
      const b = bar.createEl("button", { cls: "mm-tool clickable-icon " + cls, attr: { "aria-label": label, type: "button" } });
      setIcon(b, icon);
      for (const ev of ["mousedown", "mouseup", "pointerdown", "pointerup", "touchstart"]) b.addEventListener(ev, stop);
      b.addEventListener("click", (e) => { e.stopPropagation(); e.preventDefault(); onClick(e, b); });
      return b;
    };
    mkBtn("download", t.tools.exportBtn, (e) => {
      closeOpenMenu();
      const menu = new Menu();
      for (const [fmt, title] of [["svg", t.tools.exportSvg], ["png", t.tools.exportPng], ["jpg", t.tools.exportJpg]]) {
        menu.addItem((it) => it.setTitle(title).setIcon("image").onClick(() => this.exportDiagram(getEl(), container, fmt, ctx.sourcePath, scheduleRelayout)));
      }
      this._openBlockMenu = menu;
      menu.showAtMouseEvent(e);
    });
    const nb = mkBtn("message-square", t.tools.toggleNotes, (e, b) => {
      const on = container.dataset.notes !== "on";
      container.dataset.notes = on ? "on" : "off";
      if (notesKey && this.notesState) this.notesState.set(notesKey, on);
      b.toggleClass("is-active", on);
      onToggle();
    });
    nb.toggleClass("is-active", _initialNotesOn);

    const sep = bar.createDiv({ cls: "mm-tool-sep" });

    const addOptMenu = (icon, title, optKey, map, defKey, isFirst = false) => {
      const btn = mkBtn(icon, title, (e) => {
        closeOpenMenu();
        const activeVal = opts[optKey];
        const hasCustom = activeVal !== undefined;
        const currentDefVal = this.settings[defKey] || DEFAULTS[defKey];
        const defLabel = t.tools.defaultOpt(map[currentDefVal] || "");

        const menu = new Menu();
        menu.addItem((it) =>
          it.setTitle(defLabel)
            .setChecked(!hasCustom)
            .onClick(() => this.updateBlockOptions(ctx, { [optKey]: null }))
        );
        menu.addSeparator();
        for (const [k, name] of Object.entries(map)) {
          menu.addItem((it) =>
            it.setTitle(name)
              .setChecked(hasCustom && activeVal === k)
              .onClick(() => this.updateBlockOptions(ctx, { [optKey]: k }))
          );
        }
        this._openBlockMenu = menu;
        menu.showAtMouseEvent(e);
      }, (opts[optKey] !== undefined ? "is-custom " : "") + (isFirst ? "mm-opt-start " : ""));
      return btn;
    };

    addOptMenu("shapes", t.tools.optShape, "shape", t.shapes, "shape", true);
    if (!isBracket) {
      addOptMenu("git-branch", t.tools.optLine, "line", t.lines, "line");
      addOptMenu("palette", t.tools.optColor, "color", t.colorModes, "colorMode");
    }
    addOptMenu("arrow-left-right", t.tools.optDir, "dir", t.dirs, "dir");
    addOptMenu("code-xml", t.tools.optBracket, "bracket", t.brackets, "bracket");
    addOptMenu("move-left", t.tools.optArrow, "arrow", t.arrows, "arrow");
    addOptMenu("align-center", t.tools.optAlign, "align", t.aligns, "align");

    const applyLive = (key, val) => {
      if (val !== null && val !== undefined) {
        opts[key] = String(val);
      } else {
        delete opts[key];
      }
      this.applySizingStyles(container, opts);
      if (scheduleRelayout) scheduleRelayout();
    };

    if (!isBracket) {
      const hasAnyWidth = opts.rootwidth !== undefined || opts.nodewidth !== undefined;
      mkBtn("stretch-horizontal", t.tools.optWidthMindmap, (e, b) => {
        closeOpenMenu();
        const defRoot = this.settings.rootMaxWidth || DEFAULTS.rootMaxWidth;
        const defNode = this.settings.nodeMaxWidth || DEFAULTS.nodeMaxWidth;
        const curRoot = opts.rootwidth ? parseFloat(opts.rootwidth) : defRoot;
        const curNode = opts.nodewidth ? parseFloat(opts.nodewidth) : defNode;

        this.showMultiSliderPopup(
          b,
          t.tools.popupTitleMindmap,
          [
            {
              key: "rootwidth",
              label: t.tools.rootLabel,
              currentVal: curRoot,
              defaultVal: defRoot,
              min: 10, max: 60, step: 1,
              isCustom: opts.rootwidth !== undefined,
            },
            {
              key: "nodewidth",
              label: t.tools.nodeLabel,
              currentVal: curNode,
              defaultVal: defNode,
              min: 14, max: 80, step: 1,
              isCustom: opts.nodewidth !== undefined,
            },
          ],
          (results) => this.updateBlockOptions(ctx, results),
          applyLive
        );
      }, hasAnyWidth ? "is-custom" : "");
    } else {
      const hasBlockWidth = opts.blockwidth !== undefined;
      mkBtn("stretch-horizontal", t.tools.optWidthBracket, (e, b) => {
        closeOpenMenu();
        const defBlock = this.settings.blockMaxWidth || DEFAULTS.blockMaxWidth;
        const curBlock = opts.blockwidth ? parseFloat(opts.blockwidth) : defBlock;

        this.showMultiSliderPopup(
          b,
          t.tools.popupTitleBracket,
          [
            {
              key: "blockwidth",
              label: t.tools.blockLabel,
              currentVal: curBlock,
              defaultVal: defBlock,
              min: 14, max: 80, step: 1,
              isCustom: opts.blockwidth !== undefined,
            },
          ],
          (results) => this.updateBlockOptions(ctx, results),
          applyLive
        );
      }, hasBlockWidth ? "is-custom" : "");
    }
  }

  applySizingStyles(container, opts) {
    const t = this.t();
    const rootW = opts.rootwidth ? parseFloat(opts.rootwidth) : (this.settings.rootMaxWidth || DEFAULTS.rootMaxWidth);
    const nodeW = opts.nodewidth ? parseFloat(opts.nodewidth) : (this.settings.nodeMaxWidth || DEFAULTS.nodeMaxWidth);
    const blockW = opts.blockwidth ? parseFloat(opts.blockwidth) : (this.settings.blockMaxWidth || DEFAULTS.blockMaxWidth);
    container.style.setProperty("--mm-root-max-width", `${rootW}em`);
    container.style.setProperty("--mm-node-max-width", `${nodeW}em`);
    container.style.setProperty("--mm-block-max-width", `${blockW}em`);

    const alignVal = this.resolveOpt(container, opts, "align", "--mm-text-align", t.aligns, "align");
    container.style.setProperty("--mm-text-align", alignVal);
  }

  // فونت‌های سفارشی (@font-face در تم/اسنیپت) داخل تصویر SVG در دسترس نیستند؛ تصویر SVG
  // فقط فونت‌های سیستم را می‌بیند. نتیجه: متن با فونت جایگزین (عرض حروفِ متفاوت) خط‌شکنی
  // می‌شود، ولی ارتفاع‌های inline شده از چیدمان اصلی می‌آیند و فضای خالی/جابه‌جایی ایجاد می‌شود.
  // این تابع @font-face فونت‌های واقعاً استفاده‌شده را به صورت data-URI برمی‌گرداند.
  async collectFontCss(el) {
    try {
      const used = new Set();
      const walk = (e) => {
        const ff = getComputedStyle(e).fontFamily || "";
        for (const f of ff.split(",")) {
          const n = f.trim().replace(/^["']|["']$/g, "").toLowerCase();
          if (n) used.add(n);
        }
        for (const c of e.children) walk(c);
      };
      walk(el);

      const faces = [];
      const scan = (rules, baseHref) => {
        for (const r of rules) {
          try {
            if (r.type === 5 /* FONT_FACE_RULE */) {
              const fam = (r.style.getPropertyValue("font-family") || "").trim().replace(/^["']|["']$/g, "");
              if (fam && used.has(fam.toLowerCase())) faces.push({ rule: r, fam, baseHref });
            } else if (r.cssRules && r.type !== 3 /* IMPORT_RULE */) {
              scan(r.cssRules, baseHref);
            }
          } catch (e) { /* قانون قابل‌خواندن نیست */ }
        }
      };
      for (const sh of Array.from(document.styleSheets)) {
        let rules;
        try { rules = sh.cssRules; } catch (e) { continue; }
        if (rules) scan(rules, sh.href || document.baseURI);
      }
      if (!faces.length) return "";

      const toB64 = (buf) => {
        const bytes = new Uint8Array(buf);
        let bin = "";
        for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
        return btoa(bin);
      };
      const mimeOf = (u) => /\.woff2(\?|$)/i.test(u) ? "font/woff2" : /\.woff(\?|$)/i.test(u) ? "font/woff" : /\.otf(\?|$)/i.test(u) ? "font/otf" : "font/ttf";

      let css = "";
      const cache = new Map();
      for (const { rule, fam, baseHref } of faces) {
        const src = rule.style.getPropertyValue("src") || "";
        const urls = [];
        const re = /url\(\s*(["']?)(.*?)\1\s*\)/g;
        let m;
        while ((m = re.exec(src))) urls.push(m[2]);
        if (!urls.length) continue; // مثلاً فقط local(...) که خودِ سیستم دارد
        let dataUri = null;
        for (const u of urls) {
          if (/^data:/i.test(u)) { dataUri = u; break; }
          try {
            const abs = new URL(u, baseHref).href;
            if (!cache.has(abs)) {
              const resp = await fetch(abs);
              if (!resp.ok) throw new Error("font fetch " + resp.status);
              cache.set(abs, `data:${mimeOf(abs)};base64,` + toB64(await resp.arrayBuffer()));
            }
            dataUri = cache.get(abs);
            break;
          } catch (e) { /* آدرس بعدی */ }
        }
        if (!dataUri) continue;
        const st = rule.style;
        let decl = `font-family:"${fam}";src:url(${dataUri});`;
        const w = st.getPropertyValue("font-weight"), fs = st.getPropertyValue("font-style");
        const ur = st.getPropertyValue("unicode-range"), fst = st.getPropertyValue("font-stretch");
        if (w) decl += `font-weight:${w};`;
        if (fs) decl += `font-style:${fs};`;
        if (fst) decl += `font-stretch:${fst};`;
        if (ur) decl += `unicode-range:${ur};`;
        css += `@font-face{${decl}}\n`;
      }
      return css;
    } catch (e) {
      console.warn("RTL Mindmap: font embedding failed", e);
      return "";
    }
  }

  async exportDiagram(el, container, fmt, sourcePath, relayout) {
    const t = this.t();
    try {
      // پیش از اندازه‌گیری: فونت‌ها کامل لود شوند و چیدمان یک بار تازه انجام شود تا ارتفاع‌های کهنه کپی نشوند.
      try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) {}
      if (typeof relayout === "function") {
        try { relayout(); } catch (e) {}
        await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
      }
      const W = el.offsetWidth, H = el.offsetHeight;
      if (!W || !H) { new Notice(t.tools.exportNotReady); return; }
      const pad = 16;

      // کادر واقعیِ محتوای رنگ‌شده (نه جعبهٔ layout): نمودارهای تو‌در‌تو (&&)، آکولادها و
      // توضیحات (::) ممکن است بیرون از جعبهٔ el بیفتند و فضای خالی اضافه هم داخل el هست.
      // اندازه‌گیری با transform خنثی انجام می‌شود تا scale ناشی از fitWidth اثر نگذارد.
      const measureContent = () => {
        const prevTransform = el.style.transform;
        el.style.transform = "none";
        try {
          const base = el.getBoundingClientRect();
          let minL = Infinity, minT = Infinity, maxR = -Infinity, maxB = -Infinity;
          const add = (r, grow = 0) => {
            if (!r || (!r.width && !r.height)) return;
            if (r.left - grow < minL) minL = r.left - grow;
            if (r.top - grow < minT) minT = r.top - grow;
            if (r.right + grow > maxR) maxR = r.right + grow;
            if (r.bottom + grow > maxB) maxB = r.bottom + grow;
          };
          const NONPAINT = "defs,clipPath,mask,pattern,marker,symbol,title,desc";
          const visit = (e) => {
            let cs;
            try { cs = getComputedStyle(e); } catch (err) { return; }
            if (cs.display === "none") return;
            const shown = cs.visibility !== "hidden" && parseFloat(cs.opacity) !== 0;
            if (shown) {
              if (e instanceof SVGElement) {
                if (e instanceof SVGGraphicsElement && !(e instanceof SVGSVGElement) &&
                    e.tagName.toLowerCase() !== "g" && !e.closest(NONPAINT)) {
                  const sw = cs.stroke && cs.stroke !== "none" ? (parseFloat(cs.strokeWidth) || 0) / 2 : 0;
                  add(e.getBoundingClientRect(), sw);
                }
              } else {
                const bgc = cs.backgroundColor;
                const hasBg = bgc && bgc !== "transparent" && bgc !== "rgba(0, 0, 0, 0)";
                const hasBgImg = cs.backgroundImage && cs.backgroundImage !== "none";
                const hasBorder = ["Top", "Right", "Bottom", "Left"].some((sd) =>
                  (parseFloat(cs["border" + sd + "Width"]) || 0) > 0 && cs["border" + sd + "Style"] !== "none");
                const isMedia = /^(IMG|CANVAS|VIDEO|HR)$/.test(e.tagName);
                if (hasBg || hasBgImg || hasBorder || isMedia) add(e.getBoundingClientRect());
                for (const n of e.childNodes) {
                  if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim()) {
                    const rg = document.createRange();
                    rg.selectNodeContents(n);
                    add(rg.getBoundingClientRect());
                  }
                }
              }
            }
            for (const c of e.children) visit(c);
          };
          visit(el);
          if (!isFinite(minL)) { minL = base.left; minT = base.top; maxR = base.right; maxB = base.bottom; }
          const m = 2; // حاشیهٔ ایمنی برای anti-alias و لبهٔ حروف
          minL -= m; minT -= m; maxR += m; maxB += m;
          return {
            offX: base.left - minL, // فاصلهٔ گوشهٔ el تا گوشهٔ چپِ کادر محتوا
            offY: base.top - minT,
            cw: Math.ceil(maxR - minL),
            ch: Math.ceil(maxB - minT),
          };
        } finally {
          el.style.transform = prevTransform;
        }
      };
      const box = measureContent();

      // خط‌شکنیِ متن را از نمودار زنده می‌خوانیم تا در خروجی دقیقاً همان‌جا بشکند. اگر فونتی در تصویر
      // در دسترس نباشد و فونت جایگزین عرض حروف دیگری داشته باشد، خط‌شکنیِ دوباره باعث می‌شود تعداد خطوط
      // عوض شود، در حالی که ارتفاع بلوک‌ها از چیدمان زنده ثابت کپی شده و فضای خالی (یا هم‌پوشانی) می‌افتد.
      const planLines = () => {
        const prevTransform = el.style.transform;
        el.style.transform = "none";
        const plan = [];
        try {
          const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          const rg = document.createRange();
          let n;
          while ((n = walker.nextNode())) {
            const item = { measured: false, breaks: [] };
            plan.push(item);
            const text = n.nodeValue || "";
            const parent = n.parentElement;
            if (!text.trim() || !parent || parent instanceof SVGElement) continue;
            let pcs;
            try { pcs = getComputedStyle(parent); } catch (e) { continue; }
            if (pcs.display === "none") continue;
            let lineTop = null, lineH = 0;
            for (let i = 0; i < text.length; i++) {
              if (/\s/.test(text[i])) continue;
              rg.setStart(n, i); rg.setEnd(n, i + 1);
              const rs = rg.getClientRects();
              if (!rs.length) continue;
              const r = rs[0];
              if (!r.width && !r.height) continue;
              if (lineTop === null) { lineTop = r.top; lineH = r.height; item.measured = true; continue; }
              if (r.top - lineTop > Math.max(2, lineH * 0.5)) { item.breaks.push(i); lineTop = r.top; lineH = r.height; }
            }
          }
        } finally {
          el.style.transform = prevTransform;
        }
        return plan;
      };
      const linePlan = planLines();
      const applyLinePlan = (root) => {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const nodes = [];
        let n;
        while ((n = walker.nextNode())) nodes.push(n);
        if (nodes.length !== linePlan.length) return; // ساختار برابر نیست؛ دست نمی‌زنیم
        nodes.forEach((tn, k) => {
          const it = linePlan[k];
          const parent = tn.parentNode;
          if (!it.measured || !parent || parent.nodeType !== 1) return;
          const pst = parent.getAttribute("style") || "";
          const justify = /text-align:\s*justify/.test(pst) && /display:\s*(block|flow-root|list-item)/.test(pst) &&
            Array.from(parent.childNodes).every((c) => c === tn || (c.nodeType === 3 && !c.nodeValue.trim()));
          parent.setAttribute("style", pst + "white-space:nowrap;");
          if (!it.breaks.length) return;
          const text = tn.nodeValue;
          const frag = document.createDocumentFragment();
          const cuts = [...it.breaks, text.length];
          let prev = 0;
          cuts.forEach((b, j) => {
            const last = j === cuts.length - 1;
            const seg = last ? text.slice(prev, b) : text.slice(prev, b).replace(/\s+$/, "");
            if (justify && !last) {
              const sp = document.createElement("span");
              sp.setAttribute("style", "display:block;text-align:justify;text-align-last:justify;white-space:normal;");
              sp.appendChild(document.createTextNode(seg));
              frag.appendChild(sp);
            } else {
              frag.appendChild(document.createTextNode(seg));
              if (!last) frag.appendChild(document.createElement("br"));
            }
            prev = b;
          });
          parent.replaceChild(frag, tn);
        });
      };

      const inline = (src, dst) => {
        const cs = getComputedStyle(src);
        let css = "";
        for (let i = 0; i < cs.length; i++) {
          const n = cs[i];
          const v = cs.getPropertyValue(n);
          if (v) css += `${n}:${v};`;
        }
        dst.setAttribute("style", css);
        const sk = src.children, dk = dst.children;
        for (let i = 0; i < sk.length; i++) inline(sk[i], dk[i]);
      };
      const clone = el.cloneNode(true);
      inline(el, clone);
      try { applyLinePlan(clone); } catch (e) { console.warn("RTL Mindmap: line freeze skipped", e); }
      clone.style.transform = "none";
      clone.style.margin = "0";
      clone.style.display = "block";
      clone.style.padding = getComputedStyle(el).padding;
      const xhtml = new XMLSerializer().serializeToString(clone);

      const probe = document.createElement("div");
      probe.style.backgroundColor = "var(--background-primary)";
      document.body.appendChild(probe);
      const bg = getComputedStyle(probe).backgroundColor;
      probe.remove();

      // بوم دقیقاً به اندازهٔ محتوای واقعی + حاشیه است؛ el داخل یک wrapper مطلق جابه‌جا می‌شود
      // (ممکن است مقدار منفی بگیرد = برش فضای خالی). foreignObject کل بوم را می‌پوشاند تا
      // محتوایی که از جعبهٔ el بیرون زده دیگر بریده نشود.
      const fontCss = await this.collectFontCss(el);
      const TW = box.cw + 2 * pad, TH = box.ch + 2 * pad;
      const wx = pad + box.offX, wy = pad + box.offY;
      const svgStr =
        `<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${TH}" viewBox="0 0 ${TW} ${TH}">` +
        (fontCss ? `<defs><style type="text/css"><![CDATA[${fontCss}]]></style></defs>` : "") +
        `<rect width="100%" height="100%" fill="${bg}"/>` +
        `<foreignObject x="0" y="0" width="${TW}" height="${TH}" overflow="visible">` +
        `<div xmlns="http://www.w3.org/1999/xhtml" style="position:absolute;left:${wx}px;top:${wy}px;width:${W}px;height:${H}px;margin:0;padding:0;">${xhtml}</div>` +
        `</foreignObject></svg>`;

      let data, ext;
      if (fmt === "svg") {
        data = new TextEncoder().encode(svgStr).buffer;
        ext = "svg";
      } else {
        const img = new Image();
        await new Promise((res, rej) => {
          img.onload = res;
          img.onerror = () => rej(new Error("image load"));
          img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgStr);
        });
        try { await img.decode(); } catch (e) { /* ادامه با همان تصویرِ بارشده */ }
        const scale = Math.max(1, Math.min(2, 8000 / Math.max(TW, TH)));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(TW * scale);
        canvas.height = Math.round(TH * scale);
        const c2 = canvas.getContext("2d");
        c2.fillStyle = bg;
        c2.fillRect(0, 0, canvas.width, canvas.height);
        c2.drawImage(img, 0, 0, canvas.width, canvas.height);
        const mime = fmt === "jpg" ? "image/jpeg" : "image/png";
        const blob = await new Promise((res) => canvas.toBlob(res, mime, 0.95));
        if (!blob) throw new Error("toBlob");
        data = await blob.arrayBuffer();
        ext = fmt;
      }

      const d = new Date();
      const z = (n) => String(n).padStart(2, "0");
      const name = `mindmap-${d.getFullYear()}${z(d.getMonth() + 1)}${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}${z(d.getSeconds())}.${ext}`;
      let path;
      try { path = await this.app.fileManager.getAvailablePathForAttachment(name, sourcePath); }
      catch (e) {
        const folder = (sourcePath || "").split("/").slice(0, -1).join("/");
        path = (folder ? folder + "/" : "") + name;
      }
      await this.app.vault.createBinary(path, data);
      new Notice(t.tools.exportSaved + path);
    } catch (e) {
      console.error("RTL Mindmap export failed", e);
      new Notice(t.tools.exportFailed + (fmt !== "svg" ? t.tools.exportTrySvg : "."));
    }
  }

  render(source, el, ctx) {
    const t = this.t();
    const { opts, roots } = parse(source, this.markers());
    const container = el.createDiv({ cls: "mm-container" });
    if (!roots.length) {
      container.createDiv({ cls: "mm-empty", text: t.tools.emptyMindmap });
      return;
    }
    const scroll = container.createDiv({ cls: "mm-scroll" });
    const tree = scroll.createDiv({ cls: "mm-tree" });
    const svg = document.createElementNS(NS, "svg");
    svg.classList.add("mm-lines");
    tree.appendChild(svg);
    const forest = tree.createDiv({ cls: "mm-forest" });
    const _notesKey = this.notesKeyFor(ctx, el);
    this.addTools(container, () => tree, ctx, () => schedule(), opts, () => schedule(), false, _notesKey);

    const edges = [];
    const arrows = [];
    let groups = [];
    let raf = 0;
    const nestedLayouts = [];
    const nestedDraws = [];
    const nestedDisposers = [];

    const apply = () => {
      const curT = this.t();
      this.applySizingStyles(container, opts);
      container.dataset.shape = this.resolveOpt(container, opts, "shape", "--mm-shape", curT.shapes, "shape");
      container.dataset.color = this.resolveOpt(container, opts, "color", "--mm-color-mode", curT.colorModes, "colorMode");
      container.dataset.line = this.resolveOpt(container, opts, "line", "--mm-line-style", curT.lines, "line");
      container.dataset.bracket = this.resolveOpt(container, opts, "bracket", "--mm-bracket-style", curT.brackets, "bracket");
      const d = curT.dirs[opts.dir] ? opts.dir : this.settings.dir;
      container.dataset.orient = d === "ttb" || d === "btt" ? d : "h";
      container.setAttr("dir", d === "ltr" ? "ltr" : "rtl");
      const at = this.resolveOpt(container, opts, "arrow", "--mm-arrow-style", curT.arrows, "arrow");
      for (const a of arrows) if (a.dataset.type !== at) renderArrow(a, at);
    };
    const inst = { refresh: () => { apply(); schedule(); } };

    const measureGroupsFor = (groupsList, tr, k, fs, orient, rtl, style) => {
      const loc = (e) => {
        const r = e.getBoundingClientRect();
        return { l: (r.left - tr.left) / k, r: (r.right - tr.left) / k, t: (r.top - tr.top) / k, b: (r.bottom - tr.top) / k };
      };
      const un = (a, b) => (a ? { l: Math.min(a.l, b.l), r: Math.max(a.r, b.r), t: Math.min(a.t, b.t), b: Math.max(a.b, b.b) } : { ...b });
      const bw = fs * 1.1, gB = fs * 0.6, gR = fs * 0.5;
      const memo = new Map();
      const comp = (g) => {
        if (memo.has(g)) return memo.get(g);
        // Horizontal (rtl/ltr) group-brace vertical handling (setting
        // groupBraceNotes): "ignore" (default) = head only, notes /
        // continuation lines ignored vertically. "include" = whole wrap
        // (head + notes + continuation lines). TTB / BTT always use
        // whole wrap (unchanged). Node centering is NOT affected by this.
        const _includeNotesV = orient === "h" && this.settings && this.settings.groupBraceNotes === "include";
        const mem = g.members.map((m) => {
          let r = null;
          const _collectHeads = (n) => {
            const _el = (orient === "h" && !_includeNotesV) ? n.headEl : (n.wrapEl || n.headEl);
            if (_el) r = un(r, loc(_el));
            if (orient === "h" && n.lines) {
              for (const _ln of n.lines) {
                for (const _ns of _ln.nesteds || []) {
                  if (_ns.treeEl) r = un(r, loc(_ns.treeEl));
                  for (const _nr of _ns.roots || []) _collectHeads(_nr);
                }
              }
            }
            (n.children || []).forEach(_collectHeads);
          };
          _collectHeads(m);
          if (!r) r = loc(m.el);
          for (const h of groupsList) {
            const x = h.members[0].el;
            if (h !== g && x !== m.el && m.el.contains(x)) r = un(r, comp(h).overlay);
          }
          return r;
        });
        let ext = null;
        for (const r of mem) ext = un(ext, r);
        // Horizontal (rtl/ltr) only: full extent = whole wrap
        // (head + notes + continuation lines + nested), for the
        // brace's HORIZONTAL position only. Vertical span is ext above:
        // head-only when groupBraceNotes = "ignore" (default), whole
        // wrap when "include". In both cases notes / continuation lines
        // are NOT ignored horizontally: the brace is placed outside the
        // widest note / continuation line instead of landing on top of
        // it. ttb / btt do not use extH at all.
        let extH = null;
        if (orient === "h") {
          for (const m of g.members) {
            let fr = null;
            const _collectFull = (n) => {
              const _el = n.wrapEl || n.headEl;
              if (_el) fr = un(fr, loc(_el));
              (n.children || []).forEach(_collectFull);
            };
            _collectFull(m);
            if (!fr) fr = loc(m.el);
            for (const h of groupsList) {
              const x = h.members[0].el;
              if (h !== g && x !== m.el && m.el.contains(x)) fr = un(fr, comp(h).overlay);
            }
            extH = un(extH, fr);
          }
        }
        const w = g.resEl ? g.resEl.offsetWidth : 0;
        const h = g.resEl ? g.resEl.offsetHeight : 0;
        const o = { g, leads: [], res: null };
        let br;
        const nestedWith = (hh) => g.members.some((m) => hh.members.some((n) => m.el !== n.el && (m.el.contains(n.el) || n.el.contains(m.el))));
        if (orient === "h") {
          const len = ext.b - ext.t;
          o.d = bracePath(bw, len, style);
          if (rtl) {
            let bR = extH.l - gB;
            for (const hh of groupsList) {
              if (hh === g || (hh.depth ?? 0) >= (g.depth ?? 0) || nestedWith(hh)) continue;
              const ho = comp(hh).overlay;
              if (ho.t < ext.b && ho.b > ext.t && ho.l < bR) bR = ho.l - gB;
            }
            o.tf = `translate(${bR} ${ext.t}) scale(-1 1)`;
            br = { l: bR - bw, r: bR, t: ext.t, b: ext.b };
            o.res = { l: br.l - gR - w, t: (ext.t + ext.b) / 2 - h / 2, w, h };
            o.leads = mem.map((r) => ({ x1: r.l, y1: (r.t + r.b) / 2, x2: bR, y2: (r.t + r.b) / 2 }));
          } else {
            let bL = extH.r + gB;
            for (const hh of groupsList) {
              if (hh === g || (hh.depth ?? 0) >= (g.depth ?? 0) || nestedWith(hh)) continue;
              const ho = comp(hh).overlay;
              if (ho.t < ext.b && ho.b > ext.t && ho.r > bL) bL = ho.r + gB;
            }
            o.tf = `translate(${bL} ${ext.t})`;
            br = { l: bL, r: bL + bw, t: ext.t, b: ext.b };
            o.res = { l: br.r + gR, t: (ext.t + ext.b) / 2 - h / 2, w, h };
            o.leads = mem.map((r) => ({ x1: r.r, y1: (r.t + r.b) / 2, x2: bL, y2: (r.t + r.b) / 2 }));
          }
        } else {
          const len = ext.r - ext.l;
          o.d = bracePath(bw, len, style);
          if (orient === "ttb") {
            let bT = ext.b + gB;
            for (const hh of groupsList) {
              if (hh === g || (hh.depth ?? 0) >= (g.depth ?? 0) || nestedWith(hh)) continue;
              const ho = comp(hh).overlay;
              if (ho.l < ext.r && ho.r > ext.l && ho.b > bT) bT = ho.b + gB;
            }
            o.tf = `matrix(0 1 1 0 ${ext.l} ${bT})`;
            br = { l: ext.l, r: ext.r, t: bT, b: bT + bw };
            o.res = { l: (ext.l + ext.r) / 2 - w / 2, t: br.b + gR, w, h };
            o.leads = mem.map((r) => ({ x1: (r.l + r.r) / 2, y1: r.b, x2: (r.l + r.r) / 2, y2: bT }));
          } else {
            let bB = ext.t - gB;
            for (const hh of groupsList) {
              if (hh === g || (hh.depth ?? 0) >= (g.depth ?? 0) || nestedWith(hh)) continue;
              const ho = comp(hh).overlay;
              if (ho.l < ext.r && ho.r > ext.l && ho.t < bB) bB = ho.t - gB;
            }
            o.tf = `matrix(0 -1 1 0 ${ext.l} ${bB})`;
            br = { l: ext.l, r: ext.r, t: bB - bw, b: bB };
            o.res = { l: (ext.l + ext.r) / 2 - w / 2, t: br.t - gR - h, w, h };
            o.leads = mem.map((r) => ({ x1: (r.l + r.r) / 2, y1: r.t, x2: (r.l + r.r) / 2, y2: bB }));
          }
        }
        o.overlay = g.resEl ? un(br, { l: o.res.l, r: o.res.l + w, t: o.res.t, b: o.res.t + h }) : br;
        memo.set(g, o);
        return o;
      };
      return groupsList.map(comp);
    };
    const measureGroups = (tr, k, fs, orient, rtl, style) => measureGroupsFor(groups, tr, k, fs, orient, rtl, style);

    const layoutMindmap = () => {
      if (!tree.getBoundingClientRect().width) return;
      for (const _nl of nestedLayouts) { try { _nl(); } catch (e) {} }
      const _orient = container.dataset.orient;
      const _isVertical = _orient === "ttb" || _orient === "btt";
      const _all = [];
      const _collect = (n) => { _all.push(n); (n.children || []).forEach(_collect); };
      roots.forEach(_collect);
      for (const _n of _all) {
        if (_n.wrapEl) { _n.wrapEl.style.transform = ""; _n.wrapEl.style.marginTop = ""; _n.wrapEl.style.marginInlineStart = ""; }
        if (_n.childrenEl) { _n.childrenEl.style.marginTop = ""; _n.childrenEl.style.marginInlineStart = ""; }
        if (_n.el) { _n.el.style.alignItems = ""; _n.el.style.height = ""; _n.el.style.width = ""; }
      }
      if (_isVertical) return;
      const _cs = getComputedStyle(container);
      const _fs = parseFloat(_cs.fontSize) || 16;
      const _parseEm = (v, fb) => { const n = parseFloat(v); return isNaN(n) ? fb : n * _fs; };
      const _gapX = _parseEm(_cs.getPropertyValue("--mm-gap-x"), 3.2 * _fs);
      const _gapY = _parseEm(_cs.getPropertyValue("--mm-gap-y"), 0.7 * _fs);
      for (const _n of _all) {
        _n._wrapW = _n.wrapEl ? _n.wrapEl.offsetWidth : 0;
        _n._wrapH = _n.wrapEl ? _n.wrapEl.offsetHeight : 0;
        _n._headW = _n.headEl ? _n.headEl.offsetWidth : 0;
        _n._headH = _n.headEl ? _n.headEl.offsetHeight : 0;
      }
      const _compute = (n) => {
        if (!n.children.length) {
          n._branchH = n._wrapH; n._branchW = n._wrapW;
          n._headCenterY = n._headH / 2; n._alignHeadY = n._headH / 2;
          n._wrapTop = 0; n._childrenTop = 0;
          return;
        }
        n.children.forEach(_compute);
        const _childrenH = n.children.reduce((s, c) => s + c._branchH, 0) + _gapY * (n.children.length - 1);
        const _childrenW = Math.max(...n.children.map((c) => c._branchW));
        let _acc = 0; let _firstHead = 0; let _lastHead = 0;
        n.children.forEach((c, i) => {
          const _hc = _acc + c._alignHeadY;
          if (i === 0) _firstHead = _hc;
          if (i === n.children.length - 1) _lastHead = _hc;
          _acc += c._branchH + _gapY;
        });
        const _mid = (_firstHead + _lastHead) / 2;
        let _wrapTop; let _childrenTop;
        if (_mid >= n._headH / 2) { _childrenTop = 0; _wrapTop = _mid - n._headH / 2; }
        else { _wrapTop = 0; _childrenTop = n._headH / 2 - _mid; }
        n._branchH = Math.max(_wrapTop + n._wrapH, _childrenTop + _childrenH);
        n._branchW = n._wrapW + _gapX + _childrenW;
        n._wrapTop = _wrapTop; n._childrenTop = _childrenTop;
        n._headCenterY = _wrapTop + n._headH / 2;
        n._alignHeadY = n._headH / 2;
      };
      roots.forEach(_compute);
      const _apply = (n) => {
        // Only fix height/align for vertical centering. Width stays natural (auto)
        // so a nested diagram that grows after this pass still widens its branch
        // and is counted by fitWidth instead of overflowing a stale fixed width.
        if (n.el) { n.el.style.alignItems = "flex-start"; n.el.style.height = n._branchH + "px"; n.el.style.width = ""; }
        if (n.wrapEl) n.wrapEl.style.marginTop = n._wrapTop + "px";
        if (n.childrenEl) n.childrenEl.style.marginTop = n._childrenTop + "px";
        n.children.forEach(_apply);
      };
      roots.forEach(_apply);
    };

    const draw = () => {
      raf = 0;
      apply();
      const orient = container.dataset.orient;
      const rtl = container.getAttribute("dir") === "rtl";
      const style = container.dataset.bracket;
      const fs = parseFloat(getComputedStyle(container).fontSize) || 16;
      tree.style.padding = "";
      tree.style.transform = "";
      scroll.style.height = "";
      layoutMindmap();

      if (groups.length) {
        const tr0 = tree.getBoundingClientRect();
        if (!tr0.width) return;
        let pl = 0, pr = 0, pt = 0, pb = 0;
        for (const o of measureGroups(tr0, 1, fs, orient, rtl, style)) {
          pl = Math.max(pl, -o.overlay.l);
          pt = Math.max(pt, -o.overlay.t);
          pr = Math.max(pr, o.overlay.r - tr0.width);
          pb = Math.max(pb, o.overlay.b - tr0.height);
        }
        const c = (v) => Math.ceil(Math.max(0, v)) + "px";
        tree.style.padding = `${c(pt)} ${c(pr)} ${c(pb)} ${c(pl)}`;
      }

      // Nested diagrams must be drawn before outer fitWidth, otherwise their
      // braces/results are not yet in the DOM for the union width.
      for (const _nd of nestedDraws) { try { _nd(); } catch (e) {} }
      layoutMindmap();
      const k = fitWidth(scroll, tree);
      const tr = tree.getBoundingClientRect();
      if (!tr.width) return;
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      const mk = (cls, attrs) => {
        const p = document.createElementNS(NS, "path");
        p.setAttribute("class", cls);
        for (const a in attrs) p.setAttribute(a, attrs[a]);
        svg.appendChild(p);
      };

      const lineStyle = container.dataset.line;
      for (const e of edges) {
        let d;
        if (orient === "h") {
          const a = e.fromTail.getBoundingClientRect();
          const b = e.to.getBoundingClientRect();
          const ay = (a.top + a.height / 2 - tr.top) / k;
          const by = (b.top + b.height / 2 - tr.top) / k;
          let ax, bx;
          if (b.left + b.width / 2 < a.left + a.width / 2) { ax = (a.left - tr.left) / k; bx = (b.right - tr.left) / k; }
          else { ax = (a.right - tr.left) / k; bx = (b.left - tr.left) / k; }
          const mx = (ax + bx) / 2;
          if (lineStyle === "straight") d = `M${ax} ${ay} L${bx} ${by}`;
          else if (lineStyle === "elbow") d = `M${ax} ${ay} H${mx} V${by} H${bx}`;
          else d = `M${ax} ${ay} C${mx} ${ay} ${mx} ${by} ${bx} ${by}`;
        } else {
          const pw = e.fromWrap.getBoundingClientRect();
          const cw = e.toWrap.getBoundingClientRect();
          const down = cw.top + cw.height / 2 > pw.top + pw.height / 2;
          const ax = (pw.left + pw.width / 2 - tr.left) / k;
          const bx = (cw.left + cw.width / 2 - tr.left) / k;
          const ay = ((down ? pw.bottom : pw.top) - tr.top) / k;
          const by = ((down ? cw.top : cw.bottom) - tr.top) / k;
          const my = (ay + by) / 2;
          if (lineStyle === "straight") d = `M${ax} ${ay} L${bx} ${by}`;
          else if (lineStyle === "elbow") d = `M${ax} ${ay} V${my} H${bx} V${by}`;
          else d = `M${ax} ${ay} C${ax} ${my} ${bx} ${my} ${bx} ${by}`;
        }
        mk(`mm-line mm-l${Math.min(e.level, 3)} ${e.cls}`, { d });
      }

      const showLeaders = opts.leader ? opts.leader !== "off" : this.settings.bracketLeaders;
      if (groups.length) {
        for (const o of measureGroups(tr, k, fs, orient, rtl, style)) {
          mk("mm-gpath", { d: o.d, transform: o.tf });
          for (const l of showLeaders ? o.leads : []) {
            if (Math.hypot(l.x2 - l.x1, l.y2 - l.y1) > fs * 0.8) mk("mm-leader", { d: `M${l.x1} ${l.y1} L${l.x2} ${l.y2}` });
          }
          if (o.g.resEl) {
            o.g.resEl.style.left = o.res.l + "px";
            o.g.resEl.style.top = o.res.t + "px";
            o.g.resEl.style.visibility = "visible";
          }
        }
      }
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(draw); };

    const ro = new ResizeObserver(schedule);
    // فونت‌های سفارشی (@font-face) ممکن است بعد از اولین چیدمان لود شوند. چیدمان، ارتفاع هر شاخه را
    // با همان اندازه‌گیریِ لحظهٔ اول ثابت می‌کند؛ اگر فونت بعداً بیاید، خط‌شکنیِ متن عوض می‌شود ولی
    // ارتفاع‌های ثابت کهنه می‌مانند و زیر توضیحات فضای خالی می‌ماند. با لود فونت، دوباره چیدمان می‌شود.
    const onFontsChange = () => schedule();
    try { if (document.fonts) { document.fonts.addEventListener("loadingdone", onFontsChange); document.fonts.ready.then(onFontsChange); } } catch (e) {}
    const child = new MindmapChild(container, () => {
      ro.disconnect();
      try { if (document.fonts) document.fonts.removeEventListener("loadingdone", onFontsChange); } catch (e) {}
      if (raf) cancelAnimationFrame(raf);
      for (const _d of nestedDisposers) { try { _d(); } catch (e) {} }
      this.instances.delete(inst);
    });
    ctx.addChild(child);
    const fill = (t, text) => this.fillText(t, text, ctx, child, schedule);

    const renderNestedDiagram = (nestedObj, hostEl, isInCont) => {
      const nestedRoots = nestedObj && nestedObj.roots ? nestedObj.roots : nestedObj;
      if (!nestedRoots || !nestedRoots.length) return;
      const nWrap = hostEl.createDiv({ cls: isInCont ? "mm-nested-in-cont" : "mm-nested" });
      const nTree = nWrap.createDiv({ cls: "mm-tree mm-nested-tree" });
      if (nestedObj && nestedObj.roots) nestedObj.treeEl = nTree;
      const nSvg = document.createElementNS(NS, "svg");
      nSvg.classList.add("mm-lines");
      nTree.appendChild(nSvg);
      const nForest = nTree.createDiv({ cls: "mm-forest" });
      const nEdges = [];
      let nGroups = [];
      let nRaf = 0;
      const buildNestedNode = (nNode, parentEl, level, branchIdx, sibIdx, parent) => {
        const colorCls = level >= 1 ? `mm-b${branchIdx % PALETTE} mm-d${(level - 1) % PALETTE} mm-s${sibIdx % PALETTE}` : "";
        const branch = parentEl.createDiv({ cls: `mm-branch mm-level-${level} ${colorCls}` });
        nNode.el = branch;
        const wrap = branch.createDiv({ cls: "mm-node-wrap" });
        nNode.wrapEl = wrap;
        const head = wrap.createDiv({ cls: "mm-head" });
        nNode.headEl = head;
        const box = head.createDiv({ cls: "mm-node" });
        nNode.boxEl = box;
        fill(box, nNode.text);
        let tail = box;
        if (nNode.title) {
          const a = makeArrow(this.settings.arrow);
          arrows.push(a);
          head.appendChild(a);
          tail = head.createDiv({ cls: "mm-title" });
          fill(tail, nNode.title);
        }
        for (const nn of nNode.notes) fill(wrap.createDiv({ cls: "mm-note" }), nn);
        const extra = (nNode.lines || []).slice(1);
        if (extra.length) {
          const cont = wrap.createDiv({ cls: "mm-cont" });
          cont.style.marginInlineStart = "2em";
          for (const ln of extra) {
            const cl = cont.createDiv({ cls: "mm-cont-line" });
            const ch = cl.createDiv({ cls: "mm-cont-head" });
            const ct = ch.createDiv({ cls: "mm-cont-text" });
            fill(ct, ln.text);
            if (ln.title) {
              const a2 = makeArrow(this.settings.arrow);
              arrows.push(a2);
              ch.appendChild(a2);
              const cti = ch.createDiv({ cls: "mm-title" });
              fill(cti, ln.title);
            }
            for (const nnn of ln.notes || []) fill(cl.createDiv({ cls: "mm-note" }), nnn);
          }
        }
        if (parent) nEdges.push({ fromTail: parent.tail, fromBox: parent.box, fromWrap: parent.wrap, to: box, toWrap: wrap, level, cls: colorCls });
        if (nNode.children.length) {
          const kids = branch.createDiv({ cls: "mm-children" });
          nNode.childrenEl = kids;
          nNode.children.forEach((c, i) => buildNestedNode(c, kids, level + 1, level === 0 ? i : branchIdx, i, { tail, box, wrap }));
        }
      };
      nestedRoots.forEach((r, i) => buildNestedNode(r, nForest, 0, i, i, null));
      nGroups = computeGroups(nestedRoots);
      for (const g of nGroups) {
        if (!g.result) continue;
        g.resEl = nTree.createDiv({ cls: "mm-node mm-result" });
        fill(g.resEl, g.result);
      }
      const layoutNested = () => {
        if (!nTree.getBoundingClientRect().width) return;
        const orient = container.dataset.orient;
        const isVert = orient === "ttb" || orient === "btt";
        const all = [];
        const coll = (n) => { all.push(n); (n.children || []).forEach(coll); };
        nestedRoots.forEach(coll);
        for (const nn of all) {
          if (nn.wrapEl) { nn.wrapEl.style.transform = ""; nn.wrapEl.style.marginTop = ""; nn.wrapEl.style.marginInlineStart = ""; }
          if (nn.childrenEl) { nn.childrenEl.style.marginTop = ""; nn.childrenEl.style.marginInlineStart = ""; }
          if (nn.el) { nn.el.style.alignItems = ""; nn.el.style.height = ""; nn.el.style.width = ""; }
        }
        if (isVert) return;
        const cs = getComputedStyle(container);
        const fs = parseFloat(cs.fontSize) || 16;
        const parseEm = (v, fb) => { const n = parseFloat(v); return isNaN(n) ? fb : n * fs; };
        const gapX = parseEm(cs.getPropertyValue("--mm-gap-x"), 3.2 * fs);
        const gapY = parseEm(cs.getPropertyValue("--mm-gap-y"), 0.7 * fs);
        for (const nn of all) {
          nn._wrapW = nn.wrapEl ? nn.wrapEl.offsetWidth : 0;
          nn._wrapH = nn.wrapEl ? nn.wrapEl.offsetHeight : 0;
          nn._headW = nn.headEl ? nn.headEl.offsetWidth : 0;
          nn._headH = nn.headEl ? nn.headEl.offsetHeight : 0;
        }
        const comp = (n) => {
          if (!n.children.length) { n._branchH = n._wrapH; n._branchW = n._wrapW; n._alignHeadY = n._headH / 2; n._wrapTop = 0; n._childrenTop = 0; return; }
          n.children.forEach(comp);
          const chH = n.children.reduce((s, c) => s + c._branchH, 0) + gapY * (n.children.length - 1);
          const chW = Math.max(...n.children.map((c) => c._branchW));
          let acc = 0, f = 0, l = 0;
          n.children.forEach((c, i) => { const hc = acc + c._alignHeadY; if (i === 0) f = hc; if (i === n.children.length - 1) l = hc; acc += c._branchH + gapY; });
          const mid = (f + l) / 2;
          let wt, ct;
          if (mid >= n._headH / 2) { ct = 0; wt = mid - n._headH / 2; } else { wt = 0; ct = n._headH / 2 - mid; }
          n._branchH = Math.max(wt + n._wrapH, ct + chH);
          n._branchW = n._wrapW + gapX + chW;
          n._wrapTop = wt; n._childrenTop = ct; n._alignHeadY = n._headH / 2;
        };
        nestedRoots.forEach(comp);
        const apply2 = (n) => {
          if (n.el) { n.el.style.alignItems = "flex-start"; n.el.style.height = n._branchH + "px"; n.el.style.width = ""; }
          if (n.wrapEl) n.wrapEl.style.marginTop = n._wrapTop + "px";
          if (n.childrenEl) n.childrenEl.style.marginTop = n._childrenTop + "px";
          n.children.forEach(apply2);
        };
        nestedRoots.forEach(apply2);
      };
      nestedLayouts.push(layoutNested);
      const drawNested = () => {
        nRaf = 0;
        layoutNested();
        const orient = container.dataset.orient;
        const rtl = container.getAttribute("dir") === "rtl";
        const style = container.dataset.bracket;
        const fs = parseFloat(getComputedStyle(container).fontSize) || 16;
        // Keep nested tree padding at 0 so its root stays exactly at 2em,
        // aligned with continuation lines. Braces/results overflow visibly
        // (SVG has overflow:visible) and are counted by the outer fitWidth
        // union, instead of pushing the root further inside.
        nTree.style.padding = "";
        const tr = nTree.getBoundingClientRect();
        if (!tr.width) return;
        const k = nTree.offsetWidth ? tr.width / nTree.offsetWidth : 1;
        while (nSvg.firstChild) nSvg.removeChild(nSvg.firstChild);
        const mk = (cls, attrs) => {
          const pp = document.createElementNS(NS, "path");
          pp.setAttribute("class", cls);
          for (const a in attrs) pp.setAttribute(a, attrs[a]);
          nSvg.appendChild(pp);
        };
        const lineStyle = container.dataset.line;
        for (const e of nEdges) {
          let d;
          if (orient === "h") {
            const a = e.fromTail.getBoundingClientRect();
            const b = e.to.getBoundingClientRect();
            const ay = (a.top + a.height / 2 - tr.top) / k;
            const by = (b.top + b.height / 2 - tr.top) / k;
            let ax, bx;
            if (b.left + b.width / 2 < a.left + a.width / 2) { ax = (a.left - tr.left) / k; bx = (b.right - tr.left) / k; }
            else { ax = (a.right - tr.left) / k; bx = (b.left - tr.left) / k; }
            const mx = (ax + bx) / 2;
            if (lineStyle === "straight") d = `M${ax} ${ay} L${bx} ${by}`;
            else if (lineStyle === "elbow") d = `M${ax} ${ay} H${mx} V${by} H${bx}`;
            else d = `M${ax} ${ay} C${mx} ${ay} ${mx} ${by} ${bx} ${by}`;
          } else {
            const pw = e.fromWrap.getBoundingClientRect();
            const cw = e.toWrap.getBoundingClientRect();
            const down = cw.top + cw.height / 2 > pw.top + pw.height / 2;
            const ax = (pw.left + pw.width / 2 - tr.left) / k;
            const bx = (cw.left + cw.width / 2 - tr.left) / k;
            const ay = ((down ? pw.bottom : pw.top) - tr.top) / k;
            const by = ((down ? cw.top : cw.bottom) - tr.top) / k;
            const my = (ay + by) / 2;
            if (lineStyle === "straight") d = `M${ax} ${ay} L${bx} ${by}`;
            else if (lineStyle === "elbow") d = `M${ax} ${ay} V${my} H${bx} V${by}`;
            else d = `M${ax} ${ay} C${ax} ${my} ${bx} ${my} ${bx} ${by}`;
          }
          mk(`mm-line mm-l${Math.min(e.level, 3)} ${e.cls}`, { d });
        }
        const showLeaders = opts.leader ? opts.leader !== "off" : this.settings.bracketLeaders;
        if (nGroups.length) {
          for (const o of measureGroupsFor(nGroups, tr, k, fs, orient, rtl, style)) {
            mk("mm-gpath", { d: o.d, transform: o.tf });
            for (const l of showLeaders ? o.leads : []) {
              if (Math.hypot(l.x2 - l.x1, l.y2 - l.y1) > fs * 0.8) mk("mm-leader", { d: `M${l.x1} ${l.y1} L${l.x2} ${l.y2}` });
            }
            if (o.g.resEl) {
              o.g.resEl.style.left = o.res.l + "px";
              o.g.resEl.style.top = o.res.t + "px";
              o.g.resEl.style.visibility = "visible";
            }
          }
        }
      };
      nestedDraws.push(drawNested);
      const scheduleNested = () => { if (!nRaf) nRaf = requestAnimationFrame(drawNested); };
      const nRo = new ResizeObserver(scheduleNested);
      nRo.observe(nTree);
      nestedDisposers.push(() => { try { nRo.disconnect(); } catch (e) {} if (nRaf) cancelAnimationFrame(nRaf); });
      layoutNested();
      scheduleNested();
    };

    const build = (node, parentEl, level, branchIdx, sibIdx, parent) => {
      const colorCls = level >= 1
        ? `mm-b${branchIdx % PALETTE} mm-d${(level - 1) % PALETTE} mm-s${sibIdx % PALETTE}`
        : "";
      const branch = parentEl.createDiv({ cls: `mm-branch mm-level-${level} ${colorCls}` });
      node.el = branch;
      const wrap = branch.createDiv({ cls: "mm-node-wrap" });
      node.wrapEl = wrap;
      const head = wrap.createDiv({ cls: "mm-head" });
      node.headEl = head;
      const box = head.createDiv({ cls: "mm-node" });
      node.boxEl = box;
      fill(box, node.text);
      let tail = box;
      if (node.title) {
        const a = makeArrow(this.settings.arrow);
        arrows.push(a);
        head.appendChild(a);
        tail = head.createDiv({ cls: "mm-title" });
        fill(tail, node.title);
      }
      for (const n of node.notes) fill(wrap.createDiv({ cls: "mm-note" }), n);
      const _firstLine = (node.lines || [])[0];
      if (_firstLine && _firstLine.nesteds && _firstLine.nesteds.length) {
        for (const _ns of _firstLine.nesteds) renderNestedDiagram(_ns, wrap, false);
      }
      const _extraLines = (node.lines || []).slice(1);
      if (_extraLines.length) {
        const _cont = wrap.createDiv({ cls: "mm-cont" });
        _cont.style.marginInlineStart = "2em";
        for (const _ln of _extraLines) {
          const _contLine = _cont.createDiv({ cls: "mm-cont-line" });
          const _contHead = _contLine.createDiv({ cls: "mm-cont-head" });
          const _contText = _contHead.createDiv({ cls: "mm-cont-text" });
          fill(_contText, _ln.text);
          if (_ln.title) {
            const _a2 = makeArrow(this.settings.arrow);
            arrows.push(_a2);
            _contHead.appendChild(_a2);
            const _contTitle = _contHead.createDiv({ cls: "mm-title" });
            fill(_contTitle, _ln.title);
          }
          for (const _nn of _ln.notes || []) fill(_contLine.createDiv({ cls: "mm-note" }), _nn);
          if (_ln.nesteds && _ln.nesteds.length) {
            for (const _ns of _ln.nesteds) renderNestedDiagram(_ns, _contLine, true);
          }
        }
      }
      if (parent) edges.push({ fromTail: parent.tail, fromBox: parent.box, fromWrap: parent.wrap, to: box, toWrap: wrap, level, cls: colorCls });
      if (node.children.length) {
        const kids = branch.createDiv({ cls: "mm-children" });
        node.childrenEl = kids;
        node.children.forEach((c, i) =>
          build(c, kids, level + 1, level === 0 ? i : branchIdx, i, { tail, box, wrap }));
      }
    };
    roots.forEach((r) => build(r, forest, 0, 0, 0, null));

    groups = computeGroups(roots);
    for (const g of groups) {
      if (!g.result) continue;
      g.resEl = tree.createDiv({ cls: "mm-node mm-result" });
      fill(g.resEl, g.result);
    }

    ro.observe(tree);
    ro.observe(scroll);
    this.instances.add(inst);
    inst.refresh();
  }

  renderBracket(source, el, ctx) {
    const t = this.t();
    const { opts, groups } = parseBracket(source, this.markers());
    const container = el.createDiv({ cls: "mm-container mm-bracket-container" });
    if (!groups.length) {
      container.createDiv({ cls: "mm-empty", text: t.tools.emptyBracket });
      return;
    }
    const scroll = container.createDiv({ cls: "mm-scroll" });
    const list = scroll.createDiv({ cls: "mm-groups" });
    const canv = [];
    const arrows = [];
    let raf = 0;

    const apply = () => {
      const curT = this.t();
      this.applySizingStyles(container, opts);
      container.dataset.shape = this.resolveOpt(container, opts, "shape", "--mm-shape", curT.shapes, "shape");
      container.dataset.bracket = this.resolveOpt(container, opts, "bracket", "--mm-bracket-style", curT.brackets, "bracket");
      const d = curT.dirs[opts.dir] ? opts.dir : this.settings.dir;
      container.dataset.orient = d === "ttb" || d === "btt" ? d : "h";
      container.setAttr("dir", d === "ltr" ? "ltr" : "rtl");
      const at = this.resolveOpt(container, opts, "arrow", "--mm-arrow-style", curT.arrows, "arrow");
      for (const a of arrows) if (a.dataset.type !== at) renderArrow(a, at);
    };
    const wOf = (e) => Math.ceil(e.getBoundingClientRect().width);
    const hOf = (e) => Math.ceil(e.getBoundingClientRect().height);

    const draw = () => {
      raf = 0;
      apply();
      const isRTL = container.getAttribute("dir") === "rtl";
      list.style.transform = "";
      const fs = parseFloat(getComputedStyle(container).fontSize) || 16;
      const bw = Math.round(fs * 1.1), pad = Math.round(fs * 0.45);
      const gut = bw + 2 * pad;
      const gapS = Math.round(fs * 0.1), gapB = Math.round(fs * 0.9);
      const style = container.dataset.bracket;
      const showLeaders = opts.leader ? opts.leader !== "off" : this.settings.bracketLeaders;
      for (const c of canv) {
        for (const n of c.nodes) n.el.style.width = "";
        for (const n of c.nodes) { n.w = wOf(n.el); n.h = hOf(n.el); }
        if (!c.root.w) return;
        const L = layoutTree(c.root, gut, gapS, gapB, container.dataset.orient);
        for (const n of c.nodes) {
          // جای گره‌ها صریح و فیزیکی حساب می‌شود تا وارونه‌سازی در چپ‌به‌راست و راست‌به‌چپ حتمی باشد.
          n.el.style.insetInlineStart = "";
          n.el.style.left = (isRTL ? L.W - n.x - n.fw : n.x) + "px";
          n.el.style.top = n.y + "px";
          n.el.style.width = n.fw + "px";
        }
        c.cv.style.width = L.W + "px";
        c.cv.style.height = L.H + "px";
        c.svg.setAttribute("width", L.W);
        c.svg.setAttribute("height", L.H);
        c.svg.setAttribute("viewBox", `0 0 ${L.W} ${L.H}`);
        // وارونه‌سازی آکولاد و خط راهنما در همین تابع و به‌صورت صریح انجام می‌شود، پس چرخش CSS مربوط به راست‌به‌چپ خنثی می‌شود تا دوبار وارونه نشود.
        c.svg.style.transform = "none";
        while (c.svg.firstChild) c.svg.removeChild(c.svg.firstChild);
        for (const b of L.braces) {
          const p = document.createElementNS(NS, "path");
          p.setAttribute("class", "mm-bpath");
          if (container.dataset.orient === "ttb" || container.dataset.orient === "btt") {
            p.setAttribute("d", bracePath(bw, b.x1 - b.x0, style));
            if (isRTL) {
              if (container.dataset.orient === "ttb") p.setAttribute("transform", `matrix(0 1 -1 0 ${L.W - b.x0} ${b.y + pad})`);
              else p.setAttribute("transform", `matrix(0 -1 -1 0 ${L.W - b.x0} ${b.y + pad + bw})`);
            } else if (container.dataset.orient === "ttb") p.setAttribute("transform", `matrix(0 1 1 0 ${b.x0} ${b.y + pad})`);
            else p.setAttribute("transform", `matrix(0 -1 1 0 ${b.x0} ${b.y + pad + bw})`);
          } else if (isRTL) {
            p.setAttribute("d", bracePath(bw, b.y1 - b.y0, style));
            p.setAttribute("transform", `translate(${L.W - b.x - pad} ${b.y0}) scale(-1 1)`);
          } else {
            p.setAttribute("d", bracePath(bw, b.y1 - b.y0, style));
            p.setAttribute("transform", `translate(${b.x + pad} ${b.y0})`);
          }
          c.svg.appendChild(p);
        }
        for (const l of showLeaders ? L.leaders : []) {
          if (container.dataset.orient === "ttb" || container.dataset.orient === "btt") {
            const y2 = container.dataset.orient === "ttb" ? l.y2 + pad : l.y2 + pad + bw;
            if (Math.abs(y2 - l.y1) < fs * 0.6) continue;
            const p = document.createElementNS(NS, "path");
            p.setAttribute("class", "mm-bleader");
            p.setAttribute("d", `M${isRTL ? L.W - l.x : l.x} ${l.y1} V${y2}`);
            c.svg.appendChild(p);
            continue;
          }
          const x1 = isRTL ? L.W - l.x1 : l.x1;
          const x2 = isRTL ? L.W - (l.x2 + pad) : l.x2 + pad;
          if (Math.abs(x2 - x1) < fs * 0.6) continue;
          const p = document.createElementNS(NS, "path");
          p.setAttribute("class", "mm-bleader");
          p.setAttribute("d", `M${x1} ${l.y} H${x2}`);
          c.svg.appendChild(p);
        }
      }
      fitWidth(scroll, list);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const inst = { refresh: () => { apply(); schedule(); } };
    const ro = new ResizeObserver(schedule);
    // فونت‌های سفارشی (@font-face) ممکن است بعد از اولین چیدمان لود شوند. چیدمان، ارتفاع هر شاخه را
    // با همان اندازه‌گیریِ لحظهٔ اول ثابت می‌کند؛ اگر فونت بعداً بیاید، خط‌شکنیِ متن عوض می‌شود ولی
    // ارتفاع‌های ثابت کهنه می‌مانند و زیر توضیحات فضای خالی می‌ماند. با لود فونت، دوباره چیدمان می‌شود.
    const onFontsChange = () => schedule();
    try { if (document.fonts) { document.fonts.addEventListener("loadingdone", onFontsChange); document.fonts.ready.then(onFontsChange); } } catch (e) {}
    const child = new MindmapChild(container, () => {
      ro.disconnect();
      try { if (document.fonts) document.fonts.removeEventListener("loadingdone", onFontsChange); } catch (e) {}
      if (raf) cancelAnimationFrame(raf);
      for (const _d of nestedDisposers) { try { _d(); } catch (e) {} }
      this.instances.delete(inst);
    });
    ctx.addChild(child);
    const fill = (t, text) => this.fillText(t, text, ctx, child, schedule);
    const _notesKeyB = this.notesKeyFor(ctx, el);
    this.addTools(container, () => list, ctx, schedule, opts, () => schedule(), true, _notesKeyB);

    groups.forEach((root, gi) => {
      const cv = list.createDiv({ cls: `mm-bcanvas mm-b${gi % PALETTE}` });
      const svg = document.createElementNS(NS, "svg");
      svg.classList.add("mm-bsvg");
      cv.appendChild(svg);
      const nodes = [];
      const mkNode = (n, isRoot) => {
        const kind = isRoot ? "mm-conclusion mm-node" : n.children.length ? "mm-bmid" : "mm-bleaf";
        n.el = cv.createDiv({ cls: "mm-bitem " + kind });
        const head = n.el.createDiv({ cls: "mm-bhead" });
        const tx = head.createDiv({ cls: "mm-concl-line" });
        if (n.placeholder || !n.text) { tx.addClass("mm-concl-empty"); tx.setText("؟"); }
        else fill(tx, n.text);
        if (n.title) {
          const a = makeArrow(this.settings.arrow);
          arrows.push(a);
          head.appendChild(a);
          fill(head.createDiv({ cls: "mm-title" }), n.title);
        }
        for (const note of n.notes || []) fill(n.el.createDiv({ cls: "mm-note" }), note);
        ro.observe(n.el);
        nodes.push(n);
        n.children.forEach((c) => mkNode(c, false));
      };
      mkNode(root, true);
      canv.push({ cv, svg, root, nodes });
    });

    ro.observe(scroll);
    this.instances.add(inst);
    inst.refresh();
  }
};

class MindmapSettingTab extends PluginSettingTab {
  constructor(app, plugin) { super(app, plugin); this.plugin = plugin; }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    const p = this.plugin;
    const t = p.t();
    const save = async () => { await p.saveData(p.settings); p.refreshAll(); };

    new Setting(containerEl)
      .setName(t.settings.languageName)
      .setDesc(t.settings.languageDesc)
      .addDropdown((d) => {
        Object.entries(LANGUAGES).forEach(([k, v]) => d.addOption(k, v));
        d.setValue(p.settings.language || "fa").onChange(async (v) => {
          p.settings.language = v;
          if (v === "en") {
            p.settings.dir = "ltr";
          } else if (v === "fa") {
            p.settings.dir = "rtl";
          }
          await save();
          this.display();
        });
      });

    const dd = (name, desc, key, map, extra) => {
      const s = new Setting(containerEl).setName(name).setDesc(desc);
      const prev = extra ? extra.create(s) : null;
      s.addDropdown((d) => {
        Object.entries(map).forEach(([k, v]) => d.addOption(k, v));
        d.setValue(p.settings[key]).onChange(async (v) => {
          p.settings[key] = v;
          if (prev) extra.update(prev, v);
          await save();
        });
      });
    };

    dd(t.settings.shapeName, t.settings.shapeDesc, "shape", t.shapes);
    dd(t.settings.lineName, t.settings.lineDesc, "line", t.lines);
    dd(t.settings.colorName, t.settings.colorDesc, "colorMode", t.colorModes);
    dd(t.settings.bracketName, t.settings.bracketDesc, "bracket", t.brackets);
    dd(t.settings.arrowName, t.settings.arrowDesc, "arrow", t.arrows, {
      create: (s) => {
        const sp = s.controlEl.createSpan({ cls: "mm-arrow" });
        sp.style.color = "var(--interactive-accent)";
        sp.style.marginInlineEnd = "0.7em";
        renderArrow(sp, p.settings.arrow);
        return sp;
      },
      update: (sp, v) => renderArrow(sp, v),
    });
    dd(t.settings.alignName, t.settings.alignDesc, "align", t.aligns);

    new Setting(containerEl)
      .setName(t.settings.rootWidthName)
      .setDesc(t.settings.rootWidthDesc)
      .addSlider((slider) =>
        slider
          .setLimits(10, 60, 1)
          .setValue(p.settings.rootMaxWidth || DEFAULTS.rootMaxWidth)
          .setDynamicTooltip()
          .onChange(async (val) => {
            p.settings.rootMaxWidth = val;
            await save();
          })
      );

    new Setting(containerEl)
      .setName(t.settings.nodeWidthName)
      .setDesc(t.settings.nodeWidthDesc)
      .addSlider((slider) =>
        slider
          .setLimits(14, 80, 1)
          .setValue(p.settings.nodeMaxWidth || DEFAULTS.nodeMaxWidth)
          .setDynamicTooltip()
          .onChange(async (val) => {
            p.settings.nodeMaxWidth = val;
            await save();
          })
      );

    new Setting(containerEl)
      .setName(t.settings.blockWidthName)
      .setDesc(t.settings.blockWidthDesc)
      .addSlider((slider) =>
        slider
          .setLimits(14, 80, 1)
          .setValue(p.settings.blockMaxWidth || DEFAULTS.blockMaxWidth)
          .setDynamicTooltip()
          .onChange(async (val) => {
            p.settings.blockMaxWidth = val;
            await save();
          })
      );

    new Setting(containerEl)
      .setName(t.settings.leadersName)
      .setDesc(t.settings.leadersDesc)
      .addToggle((tgl) => tgl.setValue(p.settings.bracketLeaders).onChange(async (v) => { p.settings.bracketLeaders = v; await save(); }));
    dd(t.settings.dirName, t.settings.dirDesc, "dir", t.dirs);
    dd(t.settings.groupBraceNotesName, t.settings.groupBraceNotesDesc, "groupBraceNotes", t.braceNotes);

    const txt = (name, desc, key, def) =>
      new Setting(containerEl).setName(name).setDesc(desc).addText((inp) =>
        inp.setValue(p.settings[key]).onChange(async (v) => { p.settings[key] = v.trim() || def; await save(); }));
    txt(t.settings.markerNoteName, t.settings.markerNoteDesc, "marker", "::");
    txt(t.settings.markerTitleName, t.settings.markerTitleDesc, "titleMarker", "##");
    txt(t.settings.markerGroupName, t.settings.markerGroupDesc, "groupMarker", "@@");
    txt(t.settings.markerNestedName, t.settings.markerNestedDesc, "nestedMarker", "&&");
    txt(t.settings.markerContName, t.settings.markerContDesc, "contMarker", "%%");
    txt(t.settings.markerBreakName, t.settings.markerBreakDesc, "breakMarker", "^^");
    containerEl.createEl("p", {
      cls: "setting-item-description",
      text: t.settings.cssHint,
    });
  }
}
