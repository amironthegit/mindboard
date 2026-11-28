# MindBoard (RTL Mindmap & Bracket Diagram for Obsidian)

[English](#english) | [فارسی (Persian)](#persian)
## ⚡ Quick Start

**Copy the block below, paste it into a new note, switch to Reading view. Done.**

```mindmap
@dir=ltr
My Idea
 First branch
 Second branch
```

**How nesting works:**
- A line with **no indent** = parent. **One `Tab`** (or one spaces) = child. **Two `Tab`s** = grandchild.
- No `-`, `*`, or `1.` list markers. Just plain lines + `Tab`.

Same for `bracket`: just replace `mindmap` with `bracket`.

**If you see code instead of a diagram:** you are in Edit/Source mode. Switch to **Reading view**.

---

<a id="english"></a>
# English

**MindBoard** is a lightweight, responsive, and flexible Obsidian plugin designed for drawing mindmaps and reverse bracket/logic trees with native support for Right-to-Left (Persian/Arabic) and Left-to-Right workflows.

Rendered purely with SVG paths without heavy third-party dependencies, MindBoard provides real-time visual customization, interactive settings, and vector exports directly inside your vault.

## Table of Contents
1. [Key Features](#en-features)
2. [Installation](#en-installation)
3. [Syntax & Markup](#en-syntax)
4. [Inline Directives](#en-directives)
5. [On-Chart Interactive Toolbar](#en-toolbar)
6. [Keyboard Shortcuts & Commands](#en-shortcuts)
7. [Examples](#en-examples)
8. [Custom CSS Styling](#en-css)

---

<a id="en-features"></a>

## Features

- **Native RTL & LTR Support:** Built from the ground up to prevent indentation and alignment anomalies in right-to-left scripts.
- **Dual Diagram Engines:**
  1. `mindmap`: Standard horizontal or vertical hierarchical tree structures.
  2. `bracket`: Reverse bracket logic trees with curly braces for premises, syllogisms, and conclusions.
- **On-Chart Interactive Toolbar:** Hover over any diagram to adjust shape, connector style, color palette, direction, arrow markers, or text alignment directly without opening settings.
- **Live Size Sliders:** Preview node and root width adjustments dynamically via interactive sliders.
- **Markdown & Line Breaks:** Supports bold, italics, internal links, and explicit `<br>` line breaks inside node text.
- **Numbered & Multi-Layer Group Braces:** Use `@@`, `@2@`, `@3@`, ... to make separate braces, and stack markers on one line (`@@@4@`) to draw nested, outer braces. No closing marker is needed.
- **High-Resolution Vector Export:** One-click downloads directly to your vault in vector `SVG`, `PNG`, or `JPG` formats.

---

<a id="en-installation"></a>

## Installation

### Manual Installation
1. Create a directory named `mindboard` inside your vault plugins directory:  
   `<Vault>/.obsidian/plugins/mindboard/`
2. Place the following release files into the folder:
   - `main.js`
   - `styles.css`
   - `manifest.json`
3. Reload Obsidian, open **Settings** > **Community plugins**, refresh the installed list, and toggle **MindBoard** on.

### Via BRAT (Beta Reviewers Auto-update Tester)
1. Install and enable the **Obsidian42 - BRAT** community plugin.
2. In the BRAT settings, choose **Add Beta plugin**.
3. Enter the repository URL: `https://github.com/amironthegit/mindboard`
4. Confirm to automatically download, install, and track updates.

---

<a id="en-syntax"></a>

## Syntax & Markup

Diagrams are declared inside markdown code blocks using either `mindmap` or `bracket` as the language tag.

### 1. Mindmap Syntax (`mindmap`)
- **Hierarchy:** Indentation levels (`Tab` or spaces) define parent-child relationships.
- **Arrow Titles (`##`):** Wrap text between `##` markers to render an arrow label bridging to the preceding node (e.g., `Node##Arrow Label##`).
- **Subtle Descriptions (`::`):** Wrap text between `::` markers to display muted, smaller explanatory sub-text beneath a node label (e.g., `Main Node::Detailed sub-note::`).
- **Group Braces:** Append a brace marker to adjacent nodes to draw an overarching summary brace grouping those siblings together. The full rules are below.

#### Group Braces — Basic, Numbered, and Multi-Layer

**Basic brace.** Write a marker after a node, and write the label right after the marker. No closing marker is needed:

```mindmap
Fruits
    Apple@@
    Banana@@Fresh
```

`Apple` and `Banana` are adjacent and share the same marker, so they get one brace labelled `Fresh`. Writing the closing marker (`@@Fresh@@`) also works.

**Where to write the label.** Write the label on the last node of the group. If several nodes in the same group have labels, the last one is used. A group without a label still gets a brace, just without text.

**Numbered groups.** `@@` is the same as `@1@`. `@2@`, `@3@`, `@4@`, and so on are separate groups. Only adjacent nodes with the same number merge into one brace:

```mindmap
Fruits
    Apple@@
    Banana@@Fresh
    Cherry@2@
    Date@2@Sweet
```

Here `Apple` + `Banana` get one `@@` brace (`Fresh`), and `Cherry` + `Date` get a separate `@2@` brace (`Sweet`). If the same number appears on nodes that are not adjacent — for example `Apple@@`, `Cherry@2@`, `Banana@@` — the two `@@` nodes do **not** merge; they form two separate braces.

**Multi-layer braces.** You can put several markers on the same line to draw nested braces. The first marker is the inner brace, the second marker is the outer brace, and so on. There is no limit on the number of layers. The label for each layer is the text right after that marker, up to the next marker or the end of the line:

```mindmap
One
    Two@@@4@
    Three@@Nine@4@
    Four@2@@4@Twelve
    Five@2@Ten
    Six@3@
    Seven@3@
    Eight@3@Eleven
```

What this draws:

- `Two` + `Three` → inner `@@` brace, labelled `Nine`.
- `Four` + `Five` → inner `@2@` brace, labelled `Ten`.
- `Six` + `Seven` + `Eight` → inner `@3@` brace, labelled `Eleven`.
- `Two` + `Three` + `Four` → outer `@4@` brace, labelled `Twelve`.

The number decides *which* nodes belong together. The position on the line decides *inner vs. outer*: the first marker is inner, the second is outer. So `@4@` can be the first marker on one line and the second marker on another line and still belong to the same `@4@` group.

**Outer brace spacing.** An outer brace is drawn outside the inner brace, after the inner brace's label, with a gap. If the inner brace has no label, a small gap is still kept so the two braces do not touch.

**Three layers.** The same rule extends to any number of layers:

```mindmap
Root
    A@@@4@@5@
    B@@First@4@Second@5@Third
```

`A` + `B` get three concentric braces: inner `@@` → `First`, middle `@4@` → `Second`, outer `@5@` → `Third`.

### 2. Bracket Syntax (`bracket`)
- Indentation levels define syllogisms: deeper indentation represents the conclusion or logical deduction stemming from the shallower preceding lines.

---

<a id="en-directives"></a>

## Inline Directives

Override global plugin defaults per diagram by placing `@` directives at the beginning of the code block:

| Directive | Supported Values | Description |
| :--- | :--- | :--- |
| `@shape=` | `rounded`, `rect`, `pill`, `circle`, `diamond`, `none` | Geometric shape of node cards |
| `@line=` | `curve`, `straight`, `elbow` | Style of connection paths |
| `@color=` | `branch`, `level`, `sibling` | Color assignment scheme |
| `@bracket=` | `curly`, `square`, `line` | Geometric shape of grouping brackets |
| `@arrow=` | `thin`, `equal`, `implies`, `bar`, `sleek`, `dart`, `bold` | Arrowhead marker design |
| `@dir=` | `rtl`, `ltr`, `ttb`, `btt` | Flow layout direction (Right-to-Left, Left-to-Right, Top-to-Bottom, Bottom-to-Top) |
| `@align=` | `center`, `right`, `left`, `justify` | Text alignment within cards |
| `@rootwidth=` | Number in `em` (e.g., `20`) | Max width limit for the root node |
| `@nodewidth=` | Number in `em` (e.g., `35`) | Max width limit for child nodes |
| `@blockwidth=`| Number in `em` (e.g., `30`) | Max card width in bracket blocks |
| `@leader=` | `on`, `off` | Toggle dotted alignment guides in bracket mode |

---

<a id="en-toolbar"></a>

## On-Chart Interactive Toolbar

Hovering over the top corner of any rendered diagram reveals a quick-access toolbar:

1. **Export Diagram:** Save high-res assets (`SVG`, `PNG`, or `JPG`) directly into your vault.
2. **Toggle Notes (`::`):** Quickly toggle visibility for dimmed sub-notes.
3. **Card Formatting:** Instantly modify shapes, lines, colors, direction, and text alignments for that specific block.
4. **Live Size Adjustment:** Use interactive sliders to alter node width and watch the SVG resize in real-time.

---

<a id="en-shortcuts"></a>

## Keyboard Shortcuts & Commands

When editing inside `mindmap` or `bracket` blocks:
- **`Enter`:** Retains the indentation level of the current line.
- **`Tab` / `Shift + Tab`:** Indents or un-indents selected lines.

From the Obsidian Command Palette (`Ctrl/Cmd + P`):
- `RTL Mindmap: Cycle node shapes`
- `RTL Mindmap: Cycle line styles`
- `RTL Mindmap: Cycle color modes`
- `RTL Mindmap: Toggle direction (RTL/LTR)`

---

<a id="en-examples"></a>

## Examples

### 1. Hierarchical Mindmap with Notes, Arrows, and Braces

```mindmap
@dir=ltr
@shape=rounded
@line=curve
@color=branch
Project Launch
	Phase 1: Discovery##Set Objectives##
		Stakeholder Interviews@@::Weekly sync scheduled::
		Budget & Resources@@Approved by Finance@@
	Phase 2: Execution
		Core Architecture
		Feature Implementation
	Phase 3: QA & Release
		Automated End-to-End Tests
		Security & Penetration Audit
```

### 2. Deductive Bracket Logic Tree

```bracket
@dir=ltr
@bracket=curly
@shape=pill
@align=center
Premise A: Initial Evidence Collected
Premise B: Verified Records
	Validate Claim
Premise C: Sample Analytics
	Confirm Hypothesis
		Final Deduction##Published Report##
```


### 3. Top-to-Bottom Hierarchy (`ttb`)

```mindmap
@dir=ttb
@shape=pill
@line=elbow
Executive Board
	Engineering Division
		Backend Architecture
		Frontend & UI
	Operations Division
		Finance
		Human Resources
```

---

### 4. Numbered & Multi-Layer Braces

Use a different number for each separate brace, and stack markers on one line for an outer brace over the previous groups:

```mindmap
@dir=ltr
@shape=rounded
@line=curve
One
    Two@@@4@
    Three@@Nine@4@
    Four@2@@4@Twelve
    Five@2@Ten
    Six@3@
    Seven@3@
    Eight@3@Eleven
```

`Two` + `Three` get the `@@` brace (`Nine`), `Four` + `Five` get the `@2@` brace (`Ten`), `Six` + `Seven` + `Eight` get the `@3@` brace (`Eleven`), and the outer `@4@` brace covers `Two` + `Three` + `Four` (`Twelve`).

---

<a id="en-css"></a>

## Custom CSS Styling

Add a custom CSS snippet under **Settings** > **Appearance** > **CSS snippets** to tweak styles globally:

```css
.mm-container {
  /* Branch Color Palette */
  --mm-c0: #2f80ed;
  --mm-c1: #27ae60;
  --mm-c2: #f2994a;
  --mm-c3: #9b51e0;

  /* Spacing */
  --mm-gap-x: 3.5em; /* Level spacing */
  --mm-gap-y: 0.8em; /* Sibling spacing */
}
```

---
---

<a id="persian"></a>
# فارسی (Persian)

## ⚡ شروع سریع

**بلاک زیر را کپی کنید، در یک یادداشت جدید پیست کنید و به Reading view بروید. تمام شد.**

```mindmap
ایده من
	شاخه اول
	شاخه دوم
```

**قانون تورفتگی:**
- خط بدون تورفتگی = والد. **یک `Tab`** (یا یک فاصله) = فرزند. **دو `Tab`** = نوه.
- بدون نشانه‌های لیست `-` و `*` و `۱.`. فقط متن ساده + `Tab`.

برای `bracket` هم همین است: فقط `mindmap` را با `bracket` عوض کنید.

**اگر به‌جای نمودار کد می‌بینید:** در حالت ویرایش هستید. به **Reading view** بروید.

افزونه‌ی **MindBoard** ابزاری سبک، سریع و منعطف برای ترسیم نقشه‌های ذهنی (Mindmap) و درخت‌های معکوس استدلالی/کروشه‌ای (Bracket / Logic Trees) با پشتیبانی بومی از زبان‌های راست‌به‌چپ (فارسی و عربی) در محیط ابسیدین است.

این افزونه بدون وابستگی به کتابخانه‌های سنگین خارجی، دیاگرام‌ها را به‌صورت برداری SVG رسم کرده و امکان تنظیمات لحظه‌ای، شخصی‌سازی بصری و خروجی باکیفیت تصویری را در اختیارتان می‌گذارد.

## فهرست مطالب
1. [ویژگی‌های کلیدی](#fa-features)
2. [نحوه‌ی نصب و راه‌اندازی](#fa-installation)
3. [ساختار و نشانه‌گذاری‌ها (Syntax)](#fa-syntax)
4. [تنظیمات درون‌بلاک (Inline Directives)](#fa-directives)
5. [نوار ابزار روی هر نمودار](#fa-toolbar)
6. [کلیدهای میانبر و دستورات](#fa-shortcuts)
7. [نمونه‌های کاربردی و الگوها](#fa-examples)
8. [شخصی‌سازی پیشرفته با CSS](#fa-css)

---

<a id="fa-features"></a>

## ویژگی‌های کلیدی

- **پشتیبانی کامل از زبان‌های راست‌به‌چپ (RTL) و چپ‌به‌راست (LTR):** طراحی پایه منطبق بر جهت نوشتار فارسی بدون به‌هم‌ریختگی تورفتگی‌ها.
- **دو حالت دیاگرام مجزا:**
  1. `mindmap`: مایندمپ درختی افقی یا عمودی استاندارد.
  2. `bracket`: نمودار درختی معکوس با آکولاد و کروشه جهت نمایش استدلال‌ها و نتیجه‌گیری‌ها.
- **تغییر مشخصات اختصاصی هر بلوک بدون باز کردن تنظیمات:** دکمه‌های نوار ابزار بالای نمودار برای تغییر شکل، نوع خط، تراز متن و رنگ دیاگرام همان بلاک.
- **پیش‌نمایش لایو (Live Preview) برای اسلایدرهای ابعاد:** امکان تنظیم حداکثر عرض عنوان اصلی و گره‌ها به‌صورت آنی با حرکت اسلایدر.
- **پشتیبانی از قالب‌بندی مارک‌داون:** استفاده از بولد، ایتالیک، پیوندهای داخلی و شکست دستی سطر با `<br>`.
- **آکولادهای گروهی شماره‌دار و چندلایه:** با `@@`، `@2@`، `@3@` و ... آکولادهای جدا بسازید و با پشت‌سرهم نوشتن چند نشانه در یک سطر (`@@@4@`) آکولادهای تو در تو و بیرونی بکشید. نشانه‌ی بستن لازم نیست.
- **ابزار خروجی پرقدرت:** دانلود مستقیم نمودار با کیفیت برداری `SVG` یا تصاویر `PNG` و `JPG` در والت.

---

<a id="fa-installation"></a>

## نحوه‌ی نصب و راه‌اندازی

### نصب دستی
1. پوشه‌ای با نام `mindboard` در مسیر افزونه‌های والت خود بسازید:  
   `<Vault>/.obsidian/plugins/mindboard/`
2. سه فایل افزونه را داخل این پوشه قرار دهید:
   - `main.js`
   - `styles.css`
   - `manifest.json`
3. در تنظیمات ابسیدین به بخش **Community plugins** رفته، فهرست را ریفرش کنید و **MindBoard** را فعال نمایید.

### نصب از طریق افزونه BRAT
1. افزونه **Obsidian42 - BRAT** را در ابسیدین نصب و فعال کنید.
2. در تنظیمات BRAT روی دکمه **Add Beta plugin** بزنید.
3. نشانی مخزن گیت‌هاب را وارد کنید: `https://github.com/amironthegit/mindboard`
4. افزونه به‌صورت خودکار نصب شده و آپدیت‌های بعدی را دریافت می‌کند.

---

<a id="fa-syntax"></a>

## ساختار و نشانه‌گذاری‌ها (Syntax)

دیاگرام‌ها با استفاده از بلاک کد مارک‌داون با زبان `mindmap` یا `bracket` ساخته می‌شوند.

### ۱. نشانه‌های مایندمپ (`mindmap`)
- **ساختار سلسله‌مراتبی:** با کلید `Tab` یا فاصله‌ها سطح والد/فرزند مشخص می‌شود.
- **عنوان با فلش (`##`):** متن بین دو نشانه‌ی `##` با یک فلش به کادر قبلی متصل می‌شود (مثال: `گام اول##هدف##`).
- **توضیحات کمرنگ (`::`):** متن بین دو نشانه‌ی `::` با فونت کوچک‌تر و رنگ ملایم‌تر زیر گره قرار می‌گیرد (مثال: `عنوان گره::توضیحات تکمیلی::`).
- **آکولاد گروهی:** با قرار دادن نشانه‌ی آکولاد در انتهای گره‌های مجاور، آکولاد خلاصه‌سازی دور آن‌ها رسم می‌شود. قانون کامل در ادامه آمده است.

#### آکولاد گروهی — ساده، شماره‌دار و چندلایه

**آکولاد ساده.** نشانه را بعد از گره بنویسید و برچسب را درست بعد از نشانه بیاورید. نشانه‌ی بستن لازم نیست:

```mindmap
میوه‌ها
    سیب@@
    موز@@تازه
```

`سیب` و `موز` کنار هم‌اند و نشانه‌ی یکسان دارند، پس یک آکولاد مشترک با برچسب `تازه` می‌گیرند. نوشتن نشانه‌ی بستن (`@@تازه@@`) هم همچنان کار می‌کند.

**برچسب را کجا بنویسیم؟** برچسب را روی آخرین گره‌ی گروه بنویسید. اگر چند گره‌ی یک گروه برچسب داشته باشند، برچسب آخری استفاده می‌شود. گروهی که برچسب ندارد هم آکولاد می‌گیرد، فقط بدون متن.

**گروه‌های شماره‌دار.** `@@` همان `@1@` است. `@2@`، `@3@`، `@4@` و ... گروه‌های جدا هستند. فقط گره‌های کنار هم با شماره‌ی یکسان در یک آکولاد ادغام می‌شوند:

```mindmap
میوه‌ها
    سیب@@
    موز@@تازه
    گیلاس@2@
    خرما@2@شیرین
```

اینجا `سیب` + `موز` یک آکولاد `@@` با برچسب `تازه` می‌گیرند و `گیلاس` + `خرما` یک آکولاد جدای `@2@` با برچسب `شیرین`. اگر شماره‌ی یکسان روی گره‌های غیرمجاور بیاید — مثلاً `سیب@@`، `گیلاس@2@`، `موز@@` — دو `@@` با هم ادغام نمی‌شوند؛ دو آکولاد جدا می‌سازند.

**آکولادهای چندلایه.** می‌توانید در یک سطر چند نشانه پشت سر هم بیاورید تا آکولادهای تو در تو بکشید. نشانه‌ی اول لایه‌ی درونی، نشانه‌ی دوم لایه‌ی بیرونی و ... است. تعداد لایه‌ها محدود نیست. برچسب هر لایه، متنی است که درست بعد از همان نشانه تا نشانه‌ی بعدی یا تا پایان سطر می‌آید:

```mindmap
یک
    دو@@@4@
    سه@@نه@4@
    چهار@2@@4@دوازده
    پنج@2@ده
    شش@3@
    هفت@3@
    هشت@3@یازده
```

نتیجه:

- `دو` + `سه` ← آکولاد درونی `@@` با برچسب `نه`.
- `چهار` + `پنج` ← آکولاد درونی `@2@` با برچسب `ده`.
- `شش` + `هفت` + `هشت` ← آکولاد درونی `@3@` با برچسب `یازده`.
- `دو` + `سه` + `چهار` ← آکولاد بیرونی `@4@` با برچسب `دوازده`.

شماره مشخص می‌کند *کدام* گره‌ها با هم‌اند. جای نشانه در سطر مشخص می‌کند *درونی یا بیرونی*: نشانه‌ی اول درونی، نشانه‌ی دوم بیرونی. پس `@4@` می‌تواند در یک سطر نشانه‌ی اول و در سطر دیگر نشانه‌ی دوم باشد و باز هم متعلق به همان گروه `@4@` باشد.

**فاصله‌ی آکولاد بیرونی.** آکولاد بیرونی بیرون‌تر از آکولاد درونی، بعد از برچسب آکولاد درونی و با فاصله کشیده می‌شود. اگر آکولاد درونی برچسب نداشت هم یک فاصله‌ی کوچک هست تا دو آکولاد به هم نچسبند.

**سه لایه.** همین قانون برای هر تعداد لایه ادامه دارد:

```mindmap
ریشه
    الف@@@4@@5@
    ب@@اول@4@دوم@5@سوم
```

`الف` + `ب` سه آکولاد هم‌مرکز می‌گیرند: درونی `@@` ← `اول`، میانی `@4@` ← `دوم`، بیرونی `@5@` ← `سوم`.

### ۲. نشانه‌های بلاک کروشه (`bracket`)
- هرچه تورفتگی (سطح تب) بیشتر باشد، آن عبارت «نتیجه» یا گام بعدیِ ردیف‌های با تورفتگی کمتر قبلی است.

---

<a id="fa-directives"></a>

## تنظیمات درون‌بلاک (Inline Directives)

مشخصات هر دیاگرام را می‌توانید مستقیماً در خطوط ابتدایی آن بلاک با علامت `@` تعیین کنید:

| دستور درون بلاک | مقادیر معتبر | توضیح |
| :--- | :--- | :--- |
| `@shape=` | `rounded`, `rect`, `pill`, `circle`, `diamond`, `none` | شکل هندسی کادرهای دیاگرام |
| `@line=` | `curve`, `straight`, `elbow` | استایل خطوط اتصال (منحنی، مستقیم، زانویی) |
| `@color=` | `branch`, `level`, `sibling` | حالت رنگ‌آمیزی شاخه‌ها یا سطوح |
| `@bracket=` | `curly`, `square`, `line` | شکل آکولادها (منحنی، کروشه مستطیلی، خط مستقیم) |
| `@arrow=` | `thin`, `equal`, `implies`, `bar`, `sleek`, `dart`, `bold` | استایل فلش‌های هدایت‌کننده |
| `@dir=` | `rtl`, `ltr`, `ttb`, `btt` | جهت ترسیم (راست‌به‌چپ، چپ‌به‌راست، بالا‌به‌پایین، پایین‌به‌بالا) |
| `@align=` | `center`, `right`, `left`, `justify` | تراز متن داخل جعبه‌ها |
| `@rootwidth=` | عدد بر حسب `em` (مثلاً `20`) | حداکثر عرض مجاز برای گره ریشه |
| `@nodewidth=` | عدد بر حسب `em` (مثلاً `35`) | حداکثر عرض مجاز برای سایر گره‌ها |
| `@blockwidth=`| عدد بر حسب `em` (مثلاً `30`) | حداکثر عرض جعبه‌ها در بلاک کروشه |
| `@leader=` | `on`, `off` | فعال/غیرفعال کردن خط‌چین راهنما در بلاک کروشه |

---

<a id="fa-toolbar"></a>

## نوار ابزار روی هر نمودار

با بردن نشانگر ماوس روی گوشه بالایی هر نمودار، نوار ابزار ظاهر می‌شود:
1. **دانلود نمودار:** ذخیره با فرمت‌های `SVG`، `PNG` یا `JPG` در والت.
2. **نمایش/مخفی‌سازی توضیحات (`::`):** سوییچ سریع نمایش یا پنهان کردن یادداشت‌های زیر گره‌ها.
3. **دکمه‌های تنظیمات ظاهری:** تغییر آنی شکل، خطوط، پالت رنگ، جهت و تراز متن برای همان بلوک.
4. **اسلایدر زنده تنظیم عرض:** تغییر حداکثر عرض عنوان اصلی و گره‌ها و مشاهده لحظه‌ای تغییرات در SVG.

---

<a id="fa-shortcuts"></a>

## کلیدهای میانبر و دستورات

در حین تایپ داخل بلوک‌های `mindmap` و `bracket`:
- **`Enter`:** حفظ خودکار تورفتگی سطر قبلی.
- **`Tab` و `Shift+Tab`:** افزایش و کاهش سطح گره‌های انتخاب‌شده.

از بخش Command Palette (`Ctrl/Cmd + P`):
- `RTL Mindmap: Cycle node shapes`
- `RTL Mindmap: Cycle line styles`
- `RTL Mindmap: Cycle color modes`
- `RTL Mindmap: Toggle direction (RTL/LTR)`


---

<a id="fa-examples"></a>

## نمونه‌های کاربردی و الگوها

### نمونه ۱: نقشه‌ی ذهنی استاندارد

```mindmap
@shape=rounded
@line=curve
@color=branch
مدیریت پروژه
	فاز اول: برنامه‌ریزی##تعیین اهداف##
		تحلیل نیازمندی‌ها::بررسی دقیق با ذینفعان::
		زمان‌بندی و بودجه@@آماده برای شروع@@
	فاز دوم: اجرا
		طراحی معماری
		پیاده‌سازی کدها
	فاز سوم: کنترل کیفیت
		تست‌های خودکار
		بررسی امنیتی
```


### نمونه ۲: استدلال منطقی و استنتاج چندمرحله‌ای (`bracket`)

```bracket
@bracket=curly
@shape=pill
@align=center
شواهد و فرضیات اولیه
مستندات تاریخی معتبر
	بررسی صحت ادعا
تحلیل آماری جامعه نمونه
	اثبات فرضیه اول
		نتیجه‌گیری نهایی تحقیق##گزارش رسمی##
```

### نمونه ۳: دیاگرام سازمانی بالا‌به‌پایین (`ttb`)

```mindmap
@dir=ttb
@shape=pill
@line=elbow
مدیرعامل
	معاونت فنی
		تیم بک‌اند
		تیم فرانت‌اند
	معاونت مالی
		حسابداری
		منابع انسانی
```


---

### نمونه ۴: آکولادهای شماره‌دار و چندلایه

برای هر آکولاد جدا یک شماره‌ی متفاوت بگذارید و برای آکولاد بیرونی روی گروه‌های قبلی، نشانه‌ها را در یک سطر پشت سر هم بیاورید:

```mindmap
@shape=rounded
@line=curve
یک
    دو@@@4@
    سه@@نه@4@
    چهار@2@@4@دوازده
    پنج@2@ده
    شش@3@
    هفت@3@
    هشت@3@یازده
```

`دو` + `سه` آکولاد `@@` (`نه`)، `چهار` + `پنج` آکولاد `@2@` (`ده`)، `شش` + `هفت` + `هشت` آکولاد `@3@` (`یازده`) می‌گیرند و آکولاد بیرونی `@4@` روی `دو` + `سه` + `چهار` (`دوازده`) کشیده می‌شود.

---

<a id="fa-css"></a>

## شخصی‌سازی پیشرفته با CSS

برای تنظیم اختصاصی رنگ‌ها و فاصله‌ها، می‌توانید یک قطعه کد CSS Snippet در تنظیمات ظاهر ابسیدین فعال کنید:

```css
.mm-container {
  /* تنظیم پالت رنگ شاخه‌ها */
  --mm-c0: #2f80ed;
  --mm-c1: #27ae60;
  --mm-c2: #f2994a;
  --mm-c3: #9b51e0;

  /* تنظیم فاصله‌ها */
  --mm-gap-x: 3.5em; /* فاصله بین سطوح */
  --mm-gap-y: 0.8em; /* فاصله گره‌های هم‌سطح */
}
```


> [!quran-ayah] النحل - 34
> فَأَصَابَهُمۡ سَئِّاتُ مَا عَمِلُواْ وَحَاقَ بِهِم مَّا كَانُواْ بِهِۦ يَسۡتَهۡزِءُونَ ٣٤

