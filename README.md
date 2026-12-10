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

**Want more?** Examples 2–4 below cover continuation lines (`%%`), line breaks (`^^`), and nested diagrams (`&&`). Example 6 covers the group-brace height setting.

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
- **Markdown & Line Breaks:** Supports bold, italics, internal links, and `^^` line breaks inside node text (see [Line Breaks](#en-break)). A single `^` stays literal, so `2^3` does not break.
- **Continuation Lines:** A section can have several lines. Text after a closed `##...##` or `::...::` continues on a new indented line, and `%%` starts a new continuation line anywhere (see [Continuation Lines](#en-continuation)). A single `%` stays literal, so `50%` does not split.
- **Nested Diagrams:** Put a whole mindmap inside a section with `&&` (see [Nested Diagrams](#en-nested)). Mindmap only.
- **Numbered & Multi-Layer Group Braces:** Use `@@`, `@2@`, `@3@`, ... to make separate braces, and stack markers on one line (`@@@4@`) to draw nested, outer braces. No closing marker is needed. The group marker is configurable, and layer markers follow it (see [Group Braces](#en-braces)).
- **Group Brace Height Setting:** In RTL/LTR, choose whether the group brace vertically ignores notes and continuation lines or includes them (see [Group Brace Height](#en-brace-height)).
- **Customizable Markers:** All markers (`::`, `##`, `@@`, `&&`, `%%`, `^^`) are configurable in Settings (see [Markers & Settings](#en-markers)). Every marker is used as a pair (open + close). If you type a single character, the plugin doubles it automatically.
- **Per-Block Notes Memory:** Hiding notes with the toolbar toggle hides them only in that block, and they stay hidden until you show them again in the same block.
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

<a id="en-continuation"></a>

#### Continuation Lines — a section can have several lines

A “section” is one physical line plus its continuation lines. Every continuation line is shown with a `2em` indent under the first line, in the same section.

There are two ways to make one:

**A. Text after a closed marker.** After a closed `##...##` or `::...::`, the remaining text on the same physical line starts a new continuation line. That new line can have its own `##` and `::`:

```mindmap
@dir=ltr
Plan
    Phase##Kickoff##First step::Checklist::
        Task
    Build
        Test
```

`Phase` (first branch) draws two lines in one section: first line `Phase` with title `Kickoff`, second line `First step` with note `Checklist`. `Build` is the second branch, there just to give the diagram its shape. The same rule applies to the root, and to any line.

**B. The `%%` marker (mindmap only).** Every `%%` starts a new continuation line, even without any `##` or `::`. Each continuation line can have its own `##` and `::`:

```mindmap
@dir=ltr
Plan
    Task %% Second ::Note on second line:: ##Title on second line##
        Report
    Build
        Test
```

`Task` (first branch) draws two lines: first line `Task`, second line `Second` with its own note and title. `Build` is the second branch, there just to give the diagram its shape.

`%%` also works at the start of a physical line. A line starting with `%%` continues the previous section instead of starting a new node:

```mindmap
@dir=ltr
Plan
    Task
    %% Continuation of Task
    Build
        Test
```

And repeating `%%` makes a third, fourth, … line:

```mindmap
@dir=ltr
Plan
    Task %% Second %% Third
        Report
    Build
        Test
```

**What `%%` does not do:**
- A single `%` is literal. `50% discount` does not split.
- `%%` inside `::...::`, `##...##`, or `@@...@@` is literal. It only splits outside those markers.
- `%%` works only in `mindmap`. In `bracket`, `%%` stays as plain text.

<a id="en-break"></a>

#### Line Breaks — `^^` goes to the next visual line, without indent

`^^` breaks to the next visual line **inside the same box**, aligned with the first line (no `2em` indent). The part after `^^` has **no separate** `::` or `##`:

```mindmap
@dir=ltr
Plan
    Design ^^ Wireframes
        Draft
    Build
        Test
```

`Design` (first branch) is one box with two visual lines. `Build` is the second branch, there just to give the diagram its shape. Compare it with `%%`: `%%` makes a new continuation line (with indent, and it *can* have its own `::` / `##`); `^^` makes a new visual line (without indent, and it *cannot* have its own `::` / `##`).

`^^` works **everywhere**: main text, notes, titles, group-brace results, continuation lines, `bracket`, and nested diagrams. A single `^` is literal, so `2^3` does not break. `^^^` means one break plus a literal `^`.

Why `^^` instead of `<br>`? Writing `<br>` directly in the source can disappear in the editor. With `^^`, the source keeps `^^` (editor-safe) and the plugin turns it into a line break only at render time.

<a id="en-nested"></a>

#### Nested Diagrams — a mindmap inside a section (`&&`, mindmap only)

Put `&&` at the **end** of a section line to open a nested diagram, write the nested lines indented below it, and close with `&&` **alone** on a line:

```mindmap
@dir=ltr
Project
    Main &&
        Inside one
        Inside two
    &&
        Task
    After
        Done
```

Rules:
- **Opening:** `&&` must be at the end of the line (`Main &&`). Anything after `&&` on the same line does not open a diagram.
- **Closing:** `&&` alone on a line closes the diagram. Text *after* the closing `&&` on the same line becomes the next continuation line of the owner: `&& Continuation of Main`.
- **Independent:** The nested diagram has its own hierarchy, its own `@@` groups, and its own notes/titles. A group marker inside the nested diagram does not merge with a group outside it.
- **Settings:** The nested diagram inherits the outer diagram’s settings (shape, direction, markers, …).
- **Placement:** The nested diagram is placed after the notes of the line it follows. In horizontal (RTL/LTR) mode it is ignored for node centering, but not for the group brace. In vertical (TTB/BTT) mode it is not ignored.
- **Only one level:** You cannot nest a diagram inside a nested diagram.
- **Both markers required:** Without both an opening and a closing `&&`, no nested diagram is created and `&&` stays as plain text.
- The nested marker is configurable in Settings and must be exactly 2 characters (default `&&`).

<a id="en-braces"></a>

#### Group Braces — Basic, Numbered, and Multi-Layer

**Basic brace.** Write a marker after a node, and write the label right after the marker. No closing marker is needed:

```mindmap
@dir=ltr
Fruits
    Apple@@
    Banana@@Fresh
```

`Apple` and `Banana` are adjacent and share the same marker, so they get one brace labelled `Fresh`. Writing the closing marker (`@@Fresh@@`) also works.

**Where to write the label.** Write the label on the last node of the group. If several nodes in the same group have labels, the last one is used. A group without a label still gets a brace, just without text.

**Numbered groups.** `@@` is the same as `@1@`. `@2@`, `@3@`, `@4@`, and so on are separate groups. Only adjacent nodes with the same number merge into one brace:

```mindmap
@dir=ltr
Fruits
    Apple@@
    Banana@@Fresh
    Cherry@2@
    Date@2@Sweet
```

Here `Apple` + `Banana` get one `@@` brace (`Fresh`), and `Cherry` + `Date` get a separate `@2@` brace (`Sweet`). If the same number appears on nodes that are not adjacent — for example `Apple@@`, `Cherry@2@`, `Banana@@` — the two `@@` nodes do **not** merge; they form two separate braces.

**Multi-layer braces.** You can put several markers on the same line to draw nested braces. The first marker is the inner brace, the second marker is the outer brace, and so on. There is no limit on the number of layers. The label for each layer is the text right after that marker, up to the next marker or the end of the line:

```mindmap
@dir=ltr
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
@dir=ltr
Root
    A@@@4@@5@
    B@@First@4@Second@5@Third
```

`A` + `B` get three concentric braces: inner `@@` → `First`, middle `@4@` → `Second`, outer `@5@` → `Third`.

**Custom group marker.** The group marker is configurable in Settings. Layer markers are built from it as *first character + number + first character*. If you set the group marker to `$$`, layer 2 becomes `$2$` and layer 3 becomes `$3$`:

```mindmap
@dir=ltr
Fruits
    Apple$$
    Banana$$Fresh
    Cherry$2$
    Date$2$Sweet
```

The old `@2@` still works even after changing the marker to `$$`, so old documents keep working.

<a id="en-brace-height"></a>

#### Group Brace Height — do notes count vertically? (RTL/LTR only)

In horizontal mode (RTL/LTR), the group brace is vertical. This setting decides whether notes (`::`) and continuation lines (`%%`) count toward that vertical span:

- **Ignore (main box only)** — default, current behaviour. The brace is sized by the main boxes only. Notes and continuation lines are ignored vertically, but *not* horizontally: the brace is still placed outside the widest note / continuation line, so it never lands on top of a note.
- **Include (box + notes and continuation lines)** — the brace is sized by the whole box, so it grows down to the bottom of the notes / continuation lines. The group result is centred on the whole box.

Change it in **Settings → Notes in Group Brace Height (horizontal mode)**. It is a global setting; there is no per-block `@...` directive for it.

It has **no effect** on TTB/BTT (there the brace always includes the whole box) and **no effect** on node centering (centering always uses the main boxes only in horizontal mode).

<a id="en-markers"></a>

#### Markers & Settings

All markers are configurable in **Settings**. Every marker is used as a **pair** (open + close) around its content. If you type a single character, the plugin doubles it automatically (for example `@` becomes `@@`). Keep markers distinct from each other — do not set two markers to the same value.

| Marker | Default | Where it works | Meaning |
| :--- | :--- | :--- | :--- |
| Note | `::` | mindmap, bracket | Text between a pair, muted below the node |
| Title | `##` | mindmap, bracket | Text between a pair, with an arrow before the node |
| Group brace | `@@` | mindmap, bracket | Text between a pair, the brace result. Layers: `@2@`, `@3@`, … (or `$2$`, `$3$`, … if you change the marker) |
| Nested diagram | `&&` | mindmap only | Exactly 2 characters. End of line = open, alone on a line = close |
| Continuation line | `%%` | mindmap only | Each `%%` starts a new continuation line with indent |
| Line break | `^^` | everywhere | Each `^^` breaks to the next visual line in the same box, without indent |

### 2. Bracket Syntax (`bracket`)
- Indentation levels define syllogisms: deeper indentation represents the conclusion or logical deduction stemming from the shallower preceding lines.
- Notes (`::`), titles (`##`), and group-brace results work the same as in `mindmap`.
- Line breaks (`^^`) work in `bracket` too: `First ^^ Second` is one box with two visual lines.
- Continuation lines (`%%`) and nested diagrams (`&&`) do **not** work in `bracket`. There they stay as plain text.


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

There is no per-block directive for the group-brace height setting. It is set once in **Settings → Notes in Group Brace Height (horizontal mode)** and applies to all blocks.

---

<a id="en-toolbar"></a>

## On-Chart Interactive Toolbar

Hovering over the top corner of any rendered diagram reveals a quick-access toolbar:

1. **Export Diagram:** Save high-res assets (`SVG`, `PNG`, or `JPG`) directly into your vault.
2. **Toggle Notes (`::`):** Quickly toggle visibility for dimmed sub-notes. This is remembered **per block**: hiding notes in one block does not hide them in other blocks, and they stay hidden in that block until you show them again there — even if you change global settings in between.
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

Each example below is a real diagram with two main branches. The feature is shown in the **first branch**, so you see it in context — not on its own. The second branch is there to give the diagram its shape.

### 1. Basic mindmap — hierarchy, notes, titles, group brace

```mindmap
@dir=ltr
@shape=rounded
@line=curve
@color=branch
Project
    Planning##Set Goals##
        Research::Talk to users::
        Budget@@
        Timeline@@Approved
    Execution
        Build
        Test
```

In the first branch, `Planning` has the title `Set Goals`, `Research` has the note `Talk to users`, and `Budget` + `Timeline` share one `@@` brace labelled `Approved`. `Execution` is the second branch.

### 2. Continuation lines — text after a marker, `%%`, and `%%` at line start

```mindmap
@dir=ltr
Project
    Phase 1: Research##Kickoff##Interview users::Checklist::
        Survey %% Analyze ::Summary::
        %% Follow-up call
        Report
    Phase 2: Build
        Prototype
        Test
```

- First branch, first section: `Phase 1: Research` has the title `Kickoff`; the text after the closed title becomes a second line `Interview users` with its own note `Checklist`.
- Still in the first branch: `Survey %% Analyze` splits with `%%`, and the second line `Analyze` has its own note `Summary`. The physical line starting with `%%` (`%% Follow-up call`) does not create a new node — it becomes the third line of `Survey`.
- `Phase 2: Build` is the second branch, there to give the diagram its shape.

### 3. Line break `^^` vs continuation `%%` — and what stays literal

```mindmap
@dir=ltr
Course
    Lesson 1: Intro ^^ Overview
        Topic %% Exercise ::Practice::
        Review
    Lesson 2: Details
        Budget: 50% spent
        Formula: 2^3 = 8
```

- First branch: `Lesson 1: Intro ^^ Overview` is **one box** with two visual lines. The second part has no separate `::` or `##`. Right below it, `Topic %% Exercise` is **two lines**: `Exercise` is a continuation line with indent, and it has its own note `Practice`.
- Second branch: `50%` and `2^3` do not split or break — a single `%` or `^` is literal text.

### 4. Nested diagram — a mindmap inside a section (`&&`)

```mindmap
@dir=ltr
Project
    Phase 1: Research &&
        Interview users
        Survey @@Nested result
    && Follow-up of Phase 1
        Report
    Phase 2: Build
        Prototype
        Test
```

- First branch: `Phase 1: Research &&` opens the nested diagram. `Interview users` and `Survey` belong to it, and they get their own `@@` brace (`Nested result`) that does not merge with any brace outside.
- The closing line `&& Follow-up of Phase 1` closes the nested diagram, and the text after `&&` becomes a continuation line of `Phase 1`. `Report` is a normal child of `Phase 1`.
- `Phase 2: Build` is the second branch, there to give the diagram its shape.

### 5. Numbered & multi-layer braces — plus a custom group marker

```mindmap
@dir=ltr
@shape=rounded
@line=curve
Team
    Group A
        Alice@@@4@
        Bob@@Nine@4@
        Carol@2@@4@Twelve
        Dave@2@Ten
        Eve@3@
        Frank@3@
        Grace@3@Eleven
    Group B
        Henry$$
        Ivy$$Fresh
        Jack$2$
        Kate$2$Sweet
```

- First branch (`Group A`): a different number for each separate brace, and stacked markers for an outer brace. `Alice` + `Bob` get the `@@` brace (`Nine`), `Carol` + `Dave` get the `@2@` brace (`Ten`), `Eve` + `Frank` + `Grace` get the `@3@` brace (`Eleven`), and the outer `@4@` brace covers `Alice` + `Bob` + `Carol` (`Twelve`).
- Second branch (`Group B`): the same idea with a custom group marker. This assumes you set the Group Marker to `$$` in Settings — then layer 2 becomes `$2$`. The old `@2@` still works even after changing the marker to `$$`, so old documents keep working.

### 6. Group brace height — ignore vs include notes (RTL/LTR)

```mindmap
@dir=ltr
Project
    Phase 1: Research
        Alpha ::A very long note that makes this box much taller:: @@
        Beta ::Short note:: @@Result
    Phase 2: Build
        Prototype
        Test
```

- First branch: `Alpha` + `Beta` share one `@@` brace (`Result`), and `Alpha` has a very long note.
- With the setting **Ignore (main box only)** (default), the brace is short: it covers only the main boxes. With **Include (box + notes and continuation lines)**, the same brace grows down to the bottom of the notes.
- Change it in **Settings → Notes in Group Brace Height (horizontal mode)**. It has no effect on TTB/BTT (there the brace always includes the whole box) and no effect on node centering.
- `Phase 2: Build` is the second branch, there to give the diagram its shape.

### 7. Deductive bracket logic tree — with notes, titles, and `^^`

```bracket
@dir=ltr
@bracket=curly
@shape=pill
@align=center
Evidence
Records ^^ Checked files
Interviews
    Validate Claim
Survey
    Confirm Hypothesis
        Final Deduction##Published Report##
```

- First section: `Records ^^ Checked files` shows `^^` in `bracket` — one box with two visual lines.
- Deeper indentation is the conclusion of the shallower lines above it. `%%` and `&&` do **not** work in `bracket` — there they stay as plain text.

### 8. Top-to-bottom hierarchy (`ttb`) — notes always count

```mindmap
@dir=ttb
@shape=pill
@line=elbow
Company
    Tech Division
        Backend ::Long note:: @@
        Frontend @@Team
    Finance Division
        Accounting
        Human Resources
```

- First branch: `Backend` + `Frontend` share one `@@` brace (`Team`), and `Backend` has a long note. In `ttb` / `btt`, the group brace always includes notes and continuation lines, and nodes are centred on the whole box. The group-brace height setting does not change this.
- `Finance Division` is the second branch, there to give the diagram its shape.

### 9. Custom markers — change them once in Settings

```mindmap
Project
    Phase 1
        Research **Survey notes** ++Goals++ $$
        Report $$Ready
    Phase 2
        Prototype
        Test
```

- First branch: with Note Marker `**`, Title Marker `++`, and Group Marker `$$` in Settings, `Research` has the note `Survey notes` and the title `Goals`, and `Research` + `Report` share one `$$` brace (`Ready`).
- All markers are used as a **pair**. If you type a single character in Settings (for example `@`), the plugin doubles it automatically (`@@`). Keep markers distinct from each other — do not set two markers to the same value.
- `Phase 2` is the second branch, there to give the diagram its shape.

### 10. Combined — continuation, line break, nested, and braces together

```mindmap
@dir=ltr
Launch
    Phase 1: Research %% Validate ::Survey::
        Design ^^ Wireframes
        Details &&
            Mockups
            Review @@Nested result
        &&
        Build @@Ready
        Test @@Ready
    Phase 2: Release
        Publish
        Announce
```

- First branch, first section: `Phase 1: Research %% Validate` — two continuation lines; `Validate` has its own note `Survey`.
- Still in the first branch: `Design ^^ Wireframes` is one box with two visual lines, `Details && … &&` is a nested diagram with its own `@@` brace (`Nested result`), and `Build` + `Test` share one outer `@@` brace (`Ready`).
- `Phase 2: Release` is the second branch, there to give the diagram its shape.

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

**می‌خواهید بیشتر بدانید؟** مثال‌های ۲ تا ۴ زیر خط ادامه‌دار (`%%`)، رفتن به خط بعد (`^^`) و نمودار داخل نمودار (`&&`) را نشان می‌دهند. مثال ۶ تنظیم ارتفاع آکولاد گروهی است.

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
- **پشتیبانی از قالب‌بندی مارک‌داون:** استفاده از بولد، ایتالیک، پیوندهای داخلی و رفتن به خط بعد با `^^` (به بخش [رفتن به خط بعد](#fa-break) نگاه کنید). `^` تکی حساب نمی‌شود، پس `2^3` نمی‌شکند.
- **خط‌های ادامه‌دار:** هر قسم می‌تواند چند خط داشته باشد. متن بعد از یک `##...##` یا `::...::` بسته‌شده روی یک خط ادامه‌دار جدید با فرورفتگی می‌آید، و `%%` هر جا که باشد یک خط ادامه‌دار جدید می‌سازد (به بخش [خط‌های ادامه‌دار](#fa-continuation) نگاه کنید). `%` تکی حساب نمی‌شود، پس `50%` نمی‌شکند.
- **نمودار داخل نمودار:** با `&&` یک مایندمپ کامل داخل یک قسم می‌گذارید (به بخش [نمودار داخل نمودار](#fa-nested) نگاه کنید). فقط مایندمپ.
- **آکولادهای گروهی شماره‌دار و چندلایه:** با `@@`، `@2@`، `@3@` و ... آکولادهای جدا بسازید و با پشت‌سرهم نوشتن چند نشانه در یک سطر (`@@@4@`) آکولادهای تو در تو و بیرونی بکشید. نشانه‌ی بستن لازم نیست. نشانه‌ی آکولاد قابل تنظیم است و نشانه‌های لایه‌ها از روی آن ساخته می‌شوند (به بخش [آکولاد گروهی](#fa-braces) نگاه کنید).
- **تنظیم ارتفاع آکولاد گروهی:** در حالت راست‌به‌چپ / چپ‌به‌راست انتخاب می‌کنید که آکولاد از نظر عمودی توضیحات و خط‌های ادامه‌دار را لحاظ کند یا نادیده بگیرد (به بخش [ارتفاع آکولاد گروهی](#fa-brace-height) نگاه کنید).
- **نشانه‌های قابل تنظیم:** همه‌ی نشانه‌ها (`::`، `##`، `@@`، `&&`، `%%`، `^^`) در تنظیمات قابل تغییرند (به بخش [نشانه‌ها و تنظیمات](#fa-markers) نگاه کنید). هر نشانه به‌صورت جفت (باز و بسته) استفاده می‌شود. اگر تکی بزنید، افزونه خودش آن را دوتایی می‌کند.
- **حافظه‌ی توضیحات برای هر بلاک:** مخفی کردن توضیحات با دکمه‌ی نوار ابزار فقط همان بلاک را مخفی می‌کند و تا وقتی در همان بلاک دوباره نشانشان ندهید، مخفی می‌مانند.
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

<a id="fa-continuation"></a>

#### خط‌های ادامه‌دار — هر قسم می‌تواند چند خط داشته باشد

«قسم» یعنی یک خط فیزیکی به‌علاوه‌ی خط‌های ادامه‌دارش. هر خط ادامه‌دار با فرورفتگی `2em` زیر خط اول، در همان قسم نشان داده می‌شود.

دو راه برای ساختن آن هست:

**الف) متن بعد از یک نشانه‌ی بسته‌شده.** بعد از یک `##...##` یا `::...::` بسته‌شده، بقیه‌ی متن همان خط فیزیکی روی یک خط ادامه‌دار جدید می‌آید. آن خط جدید می‌تواند `##` و `::` خودش را داشته باشد:

```mindmap
برنامه
    فاز##شروع##گام اول::چک‌لیست::
        وظیفه
    ساخت
        تست
```

`فاز` (شاخه‌ی اول) دو خط در یک قسم می‌کشد: خط اول `فاز` با عنوان `شروع`، خط دوم `گام اول` با توضیح `چک‌لیست`. `ساخت` شاخه‌ی دوم است، فقط برای اینکه نمودار سر و شکل داشته باشد. همین قانون برای ریشه و همه‌ی خط‌ها هم برقرار است.

**ب) نشانه‌ی `%%` (فقط مایندمپ).** هر `%%` یک خط ادامه‌دار جدید می‌سازد، حتی بدون هیچ `##` یا `::`. هر خط ادامه‌دار می‌تواند `##` و `::` خودش را داشته باشد:

```mindmap
برنامه
    وظیفه %% دوم ::توضیح خط دوم:: ##عنوان خط دوم##
        گزارش
    ساخت
        تست
```

`وظیفه` (شاخه‌ی اول) دو خط می‌کشد: خط اول `وظیفه`، خط دوم `دوم` با توضیح و عنوان خودش. `ساخت` شاخه‌ی دوم است، فقط برای اینکه نمودار سر و شکل داشته باشد.

`%%` اول خط فیزیکی هم کار می‌کند. خطی که با `%%` شروع شود، ادامه‌ی قسم قبلی می‌شود، نه گره‌ی جدید:

```mindmap
برنامه
    وظیفه
    %% ادامه‌ی وظیفه
    ساخت
        تست
```

و تکرار `%%` می‌شود خط سوم، چهارم و ...:

```mindmap
برنامه
    وظیفه %% دوم %% سوم
        گزارش
    ساخت
        تست
```

**`%%` چه چیزی نیست:**
- `%` تکی حساب نمی‌شود. `50% تخفیف` نمی‌شکند.
- `%%` داخل `::...::` و `##...##` و `@@...@@` حساب نمی‌شود. فقط بیرون از آن‌ها می‌شکند.
- `%%` فقط در `mindmap` کار می‌کند. در `bracket` به‌صورت متن ساده می‌ماند.

<a id="fa-break"></a>

#### رفتن به خط بعد — `^^` می‌رود خط بعد، بدون فرورفتگی

`^^` می‌رود به خط بعدی تصویری **داخل همان باکس**، هم‌تراز با خط اول (بدون فرورفتگی `2em`). قسمت بعد از `^^`، `::` و `##` جدا ندارد:

```mindmap
برنامه
    طراحی ^^ وایرفریم
        پیش‌نویس
    ساخت
        تست
```

`طراحی` (شاخه‌ی اول) یک باکس با دو خط تصویری است. `ساخت` شاخه‌ی دوم است، فقط برای اینکه نمودار سر و شکل داشته باشد. با `%%` مقایسه کنید: `%%` یک خط ادامه‌دار جدید می‌سازد (با فرورفتگی، و می‌تواند `::` و `##` خودش را داشته باشد)؛ `^^` یک خط تصویری جدید می‌سازد (بدون فرورفتگی، و نمی‌تواند `::` و `##` جدا داشته باشد).

`^^` **همه‌جا** کار می‌کند: متن اصلی، توضیحات، عنوان، نتیجه‌ی آکولاد، خط‌های ادامه‌دار، `bracket` و نمودار تو در تو. `^` تکی حساب نمی‌شود، پس `2^3` نمی‌شکند. `^^^` یعنی یک شکست + یک `^` واقعی.

چرا `^^` به‌جای `<br>`؟ نوشتن مستقیم `<br>` در منبع ممکن است در ویرایشگر پاک شود. با `^^`، منبع `^^` را نگه می‌دارد (امن برای ویرایشگر) و افزونه فقط موقع رندر آن را به شکست خط تبدیل می‌کند.

<a id="fa-nested"></a>

#### نمودار داخل نمودار — مایندمپ داخل یک قسم (`&&`، فقط مایندمپ)

`&&` را **آخر** خط یک قسم بگذارید تا نمودار تو در تو باز شود، خط‌های داخلی را با تورفتگی زیرش بنویسید و با `&&` **تنها** در یک خط ببندید:

```mindmap
پروژه
    اصلی &&
        داخل یک
        داخل دو
    &&
        وظیفه
    بعدی
        انجام شد
```

قانون‌ها:
- **باز شدن:** `&&` باید آخر خط باشد (`اصلی &&`). هر چیزی بعد از `&&` در همان خط، نمودار باز نمی‌کند.
- **بسته شدن:** `&&` تنها در یک خط نمودار را می‌بندد. متن *بعد* از `&&` بسته‌کننده در همان خط، می‌شود خط ادامه‌دار بعدی صاحبش: `&& ادامه‌ی اصلی`.
- **مستقل:** نمودار تو در تو سلسله‌مراتب، آکولادهای `@@` و توضیحات/عنوان‌های خودش را دارد. آکولاد داخل نمودار تو در تو با آکولاد بیرون ادغام نمی‌شود.
- **تنظیمات:** نمودار تو در تو تنظیمات نمودار بیرونی (شکل، جهت، نشانه‌ها و ...) را به ارث می‌برد.
- **جای قرارگیری:** نمودار تو در تو بعد از توضیحات خطی که دنبالش می‌آید قرار می‌گیرد. در حالت افقی (راست‌به‌چپ / چپ‌به‌راست) برای وسط‌چین شدن گره‌ها نادیده گرفته می‌شود، ولی برای آکولاد گروهی نادیده گرفته نمی‌شود. در حالت عمودی (بالا‌به‌پایین / پایین‌به‌بالا) نادیده گرفته نمی‌شود.
- **فقط یک سطح:** نمی‌توانید داخل نمودار تو در تو، دوباره نمودار تو در تو بگذارید.
- **هر دو نشانه لازم است:** بدون هر دو نشانه‌ی باز و بسته، نمودار تو در تو ساخته نمی‌شود و `&&` به‌صورت متن ساده می‌ماند.
- نشانه‌ی نمودار تو در تو در تنظیمات قابل تغییر است و باید دقیقاً ۲ کاراکتر باشد (پیش‌فرض `&&`).

<a id="fa-braces"></a>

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

**نشانه‌ی آکولاد سفارشی.** نشانه‌ی آکولاد در تنظیمات قابل تغییر است. نشانه‌های لایه‌ها از روی آن ساخته می‌شوند: *حرف اول + عدد + حرف اول*. اگر نشانه‌ی آکولاد را `$$` بگذارید، لایه‌ی ۲ می‌شود `$2$` و لایه‌ی ۳ می‌شود `$3$`:

```mindmap
میوه‌ها
    سیب$$
    موز$$تازه
    گیلاس$2$
    خرما$2$شیرین
```

`@2@` قدیمی حتی بعد از تغییر نشانه به `$$` هنوز کار می‌کند، پس سندهای قدیمی خراب نمی‌شوند.

<a id="fa-brace-height"></a>

#### ارتفاع آکولاد گروهی — توضیحات عموداً حساب شوند یا نه؟ (فقط حالت افقی)

در حالت افقی (راست‌به‌چپ / چپ‌به‌راست)، آکولاد گروهی عمودی است. این تنظیم می‌گوید توضیحات (`::`) و خط‌های ادامه‌دار (`%%`) در آن ارتفاع عمودی حساب شوند یا نه:

- **نادیده بگیر (فقط باکس اصلی)** — پیش‌فرض، رفتار فعلی. آکولاد فقط با باکس‌های اصلی اندازه می‌گیرد. توضیحات و خط‌های ادامه‌دار از نظر عمودی نادیده گرفته می‌شوند، ولی از نظر افقی نادیده گرفته نمی‌شوند: آکولاد هنوز بیرونِ پهن‌ترین توضیح / خط ادامه‌دار قرار می‌گیرد، پس روی توضیح نمی‌افتد.
- **لحاظ کن (باکس + توضیحات و خط‌های ادامه)** — آکولاد با کل باکس اندازه می‌گیرد، پس تا پایین توضیحات / خط‌های ادامه‌دار بلند می‌شود. نتیجه‌ی آکولاد وسط کل باکس قرار می‌گیرد.

آن را در **تنظیمات → توضیحات در ارتفاع آکولاد گروهی (حالت افقی)** عوض کنید. این یک تنظیم سراسری است؛ دستور درون‌بلاک `@...` برای آن نیست.

روی حالت بالا‌به‌پایین / پایین‌به‌بالا اثری ندارد (آنجا آکولاد همیشه کل باکس را شامل می‌شود) و روی وسط‌چین شدن گره‌ها هم اثری ندارد (وسط‌چین شدن در حالت افقی همیشه فقط با باکس‌های اصلی حساب می‌شود).

<a id="fa-markers"></a>

#### نشانه‌ها و تنظیمات

همه‌ی نشانه‌ها در **تنظیمات** قابل تغییرند. هر نشانه به‌صورت **جفت** (باز و بسته) دور محتوایش استفاده می‌شود. اگر تکی بزنید، افزونه خودش آن را دوتایی می‌کند (مثلاً `@` می‌شود `@@`). نشانه‌ها را از هم جدا نگه دارید — دو نشانه را یک مقدار نگذارید.

| نشانه | پیش‌فرض | کجا کار می‌کند | معنی |
| :--- | :--- | :--- | :--- |
| توضیح | `::` | مایندمپ، کروشه | متن بین یک جفت، کمرنگ زیر گره |
| عنوان | `##` | مایندمپ، کروشه | متن بین یک جفت، با فلش جلوی گره |
| آکولاد گروهی | `@@` | مایندمپ، کروشه | متن بین یک جفت، نتیجه‌ی آکولاد. لایه‌ها: `@2@`، `@3@` و ... (اگر نشانه را عوض کنید: `$2$`، `$3$` و ...) |
| نمودار داخل نمودار | `&&` | فقط مایندمپ | دقیقاً ۲ کاراکتر. آخر خط = باز شدن، تنها در یک خط = بسته شدن |
| خط ادامه‌دار | `%%` | فقط مایندمپ | هر `%%` یک خط ادامه‌دار جدید با فرورفتگی می‌سازد |
| رفتن به خط بعد | `^^` | همه‌جا | هر `^^` می‌رود به خط بعدی تصویری در همان باکس، بدون فرورفتگی |

### ۲. نشانه‌های بلاک کروشه (`bracket`)
- هرچه تورفتگی (سطح تب) بیشتر باشد، آن عبارت «نتیجه» یا گام بعدیِ ردیف‌های با تورفتگی کمتر قبلی است.
- توضیحات (`::`)، عنوان‌ها (`##`) و نتیجه‌ی آکولاد مثل مایندمپ کار می‌کنند.
- رفتن به خط بعد (`^^`) در `bracket` هم کار می‌کند: `اول ^^ دوم` یک باکس با دو خط تصویری است.
- خط ادامه‌دار (`%%`) و نمودار داخل نمودار (`&&`) در `bracket` کار نمی‌کنند. آنجا به‌صورت متن ساده می‌مانند.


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

برای تنظیم ارتفاع آکولاد گروهی دستور درون‌بلاک نیست. آن را یک‌بار در **تنظیمات → توضیحات در ارتفاع آکولاد گروهی (حالت افقی)** تعیین کنید و روی همه‌ی بلاک‌ها اعمال می‌شود.

---

<a id="fa-toolbar"></a>

## نوار ابزار روی هر نمودار

با بردن نشانگر ماوس روی گوشه بالایی هر نمودار، نوار ابزار ظاهر می‌شود:
1. **دانلود نمودار:** ذخیره با فرمت‌های `SVG`، `PNG` یا `JPG` در والت.
2. **نمایش/مخفی‌سازی توضیحات (`::`):** سوییچ سریع نمایش یا پنهان کردن یادداشت‌های زیر گره‌ها. این کار **فقط همان بلاک** را مخفی می‌کند: مخفی کردن توضیحات در یک بلاک، توضیحات بلاک‌های دیگر را مخفی نمی‌کند و تا وقتی در همان بلاک دوباره نشانشان ندهید، مخفی می‌مانند — حتی اگر در این فاصله تنظیمات سراسری را عوض کنید.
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

هر مثال زیر یک نمودار واقعی با دو شاخه‌ی اصلی است. قابلیت در **شاخه‌ی اول** نشان داده شده، تا در متن نمودار دیده شود — نه تنهایی. شاخه‌ی دوم فقط برای این است که نمودار سر و شکل داشته باشد.

### نمونه ۱: نقشه‌ی ذهنی استاندارد — سلسله‌مراتب، توضیح، عنوان، آکولاد

```mindmap
@shape=rounded
@line=curve
@color=branch
پروژه
    برنامه‌ریزی##تعیین اهداف##
        تحقیق::گفت‌وگو با کاربران::
        بودجه@@
        زمان‌بندی@@تایید شد
    اجرا
        ساخت
        تست
```

در شاخه‌ی اول، `برنامه‌ریزی` عنوان `تعیین اهداف` دارد، `تحقیق` توضیح `گفت‌وگو با کاربران` دارد و `بودجه` + `زمان‌بندی` یک آکولاد `@@` با برچسب `تایید شد` می‌گیرند. `اجرا` شاخه‌ی دوم است.

### نمونه ۲: خط‌های ادامه‌دار — متن بعد از نشانه، `%%`، و `%%` اول خط

```mindmap
پروژه
    فاز ۱: تحقیق##شروع##مصاحبه با کاربران::چک‌لیست::
        نظرسنجی %% تحلیل ::خلاصه::
        %% تماس پیگیری
        گزارش
    فاز ۲: ساخت
        نمونه‌ی اولیه
        تست
```

- شاخه‌ی اول، قسم اول: `فاز ۱: تحقیق` عنوان `شروع` دارد؛ متن بعد از عنوان بسته‌شده می‌شود خط دوم `مصاحبه با کاربران` با توضیح خودش `چک‌لیست`.
- هنوز در شاخه‌ی اول: `نظرسنجی %% تحلیل` با `%%` می‌شکند و خط دوم `تحلیل` توضیح خودش `خلاصه` را دارد. خط فیزیکی که با `%%` شروع شده (`%% تماس پیگیری`) گره‌ی جدید نمی‌سازد — می‌شود خط سوم `نظرسنجی`.
- `فاز ۲: ساخت` شاخه‌ی دوم است، فقط برای اینکه نمودار سر و شکل داشته باشد.

### نمونه ۳: رفتن به خط بعد `^^` در برابر ادامه‌دار `%%` — و چیزهایی که حساب نمی‌شوند

```mindmap
دوره
    درس ۱: مقدمه ^^ مرور کلی
        موضوع %% تمرین ::تمرین::
        مرور
    درس ۲: جزئیات
        بودجه: 50% خرج شد
        فرمول: 2^3 = 8
```

- شاخه‌ی اول: `درس ۱: مقدمه ^^ مرور کلی` **یک باکس** با دو خط تصویری است. قسمت دوم `::` و `##` جدا ندارد. درست زیرش، `موضوع %% تمرین` **دو خط** است: `تمرین` یک خط ادامه‌دار با فرورفتگی است و توضیح خودش `تمرین` را دارد.
- شاخه‌ی دوم: `50%` و `2^3` نمی‌شکنند: `%` و `^` تکی متن ساده‌اند.

### نمونه ۴: نمودار داخل نمودار — مایندمپ داخل یک قسم (`&&`)

```mindmap
پروژه
    فاز ۱: تحقیق &&
        مصاحبه با کاربران
        نظرسنجی @@نتیجه‌ی تو در تو
    && پیگیری فاز ۱
        گزارش
    فاز ۲: ساخت
        نمونه‌ی اولیه
        تست
```

- شاخه‌ی اول: `فاز ۱: تحقیق &&` نمودار تو در تو را باز می‌کند. `مصاحبه با کاربران` و `نظرسنجی` مال آن‌اند و آکولاد `@@` خودشان (`نتیجه‌ی تو در تو`) را می‌گیرند که با هیچ آکولاد بیرونی ادغام نمی‌شود.
- خط بسته‌کننده‌ی `&& پیگیری فاز ۱` نمودار تو در تو را می‌بندد و متن بعد از `&&` می‌شود خط ادامه‌دار `فاز ۱`. `گزارش` یک فرزند معمولیِ `فاز ۱` است.
- `فاز ۲: ساخت` شاخه‌ی دوم است، فقط برای اینکه نمودار سر و شکل داشته باشد.

### نمونه ۵: آکولادهای شماره‌دار و چندلایه — به‌علاوه‌ی نشانه‌ی سفارشی آکولاد

```mindmap
@shape=rounded
@line=curve
تیم
    گروه الف
        علی@@@4@
        رضا@@نه@4@
        سارا@2@@4@دوازده
        مریم@2@ده
        نیما@3@
        لیلا@3@
        نگار@3@یازده
    گروه ب
        حسن$$
        نازنین$$تازه
        امیر$2$
        زهرا$2$شیرین
```

- شاخه‌ی اول (`گروه الف`): برای هر آکولاد جدا یک شماره‌ی متفاوت، و نشانه‌های پشت‌سرهم برای آکولاد بیرونی. `علی` + `رضا` آکولاد `@@` (`نه`)، `سارا` + `مریم` آکولاد `@2@` (`ده`)، `نیما` + `لیلا` + `نگار` آکولاد `@3@` (`یازده`) می‌گیرند و آکولاد بیرونی `@4@` روی `علی` + `رضا` + `سارا` (`دوازده`) کشیده می‌شود.
- شاخه‌ی دوم (`گروه ب`): همان ایده با نشانه‌ی سفارشی آکولاد. این فرض را دارد که نشانه‌ی آکولاد را در تنظیمات `$$` گذاشته‌اید — آن‌وقت لایه‌ی ۲ می‌شود `$2$`. `@2@` قدیمی حتی بعد از تغییر نشانه به `$$` هنوز کار می‌کند، پس سندهای قدیمی خراب نمی‌شوند.

### نمونه ۶: ارتفاع آکولاد گروهی — نادیده بگیر در برابر لحاظ کن (راست‌به‌چپ / چپ‌به‌راست)

```mindmap
پروژه
    فاز ۱: تحقیق
        آلفا ::توضیح خیلی بلند که باکس را خیلی بلندتر می‌کند:: @@
        بتا ::توضیح کوتاه:: @@نتیجه
    فاز ۲: ساخت
        نمونه‌ی اولیه
        تست
```

- شاخه‌ی اول: `آلفا` + `بتا` یک آکولاد `@@` (`نتیجه`) می‌گیرند و `آلفا` یک توضیح خیلی بلند دارد.
- با تنظیم **نادیده بگیر (فقط باکس اصلی)** (پیش‌فرض)، آکولاد کوتاه است: فقط باکس‌های اصلی را پوشش می‌دهد. با **لحاظ کن (باکس + توضیحات و خط‌های ادامه)**، همان آکولاد تا پایین توضیحات بلند می‌شود.
- آن را در **تنظیمات → توضیحات در ارتفاع آکولاد گروهی (حالت افقی)** عوض کنید. روی بالا‌به‌پایین / پایین‌به‌بالا اثری ندارد (آنجا آکولاد همیشه کل باکس را شامل می‌شود) و روی وسط‌چین شدن گره‌ها هم اثری ندارد.
- `فاز ۲: ساخت` شاخه‌ی دوم است، فقط برای اینکه نمودار سر و شکل داشته باشد.

### نمونه ۷: استدلال منطقی و استنتاج چندمرحله‌ای (`bracket`) — با توضیح، عنوان و `^^`

```bracket
@bracket=curly
@shape=pill
@align=center
شواهد
سوابق ^^ فایل‌های بررسی‌شده
مصاحبه‌ها
    بررسی صحت ادعا
نظرسنجی
    اثبات فرضیه
        نتیجه‌گیری نهایی##گزارش رسمی##
```

- قسم اول: `سوابق ^^ فایل‌های بررسی‌شده` نشان می‌دهد که `^^` در `bracket` هم کار می‌کند — یک باکس با دو خط تصویری.
- تورفتگی بیشتر یعنی نتیجه‌ی خط‌های کم‌تورفتگیِ قبلی. `%%` و `&&` در `bracket` کار نمی‌کنند — آنجا به‌صورت متن ساده می‌مانند.

### نمونه ۸: دیاگرام سازمانی بالا‌به‌پایین (`ttb`) — توضیحات همیشه حساب می‌شوند

```mindmap
@dir=ttb
@shape=pill
@line=elbow
شرکت
    بخش فنی
        بک‌اند ::توضیح بلند:: @@
        فرانت‌اند @@تیم
    بخش مالی
        حسابداری
        منابع انسانی
```

- شاخه‌ی اول: `بک‌اند` + `فرانت‌اند` یک آکولاد `@@` (`تیم`) می‌گیرند و `بک‌اند` یک توضیح بلند دارد. در `ttb` / `btt` آکولاد گروهی همیشه توضیحات و خط‌های ادامه‌دار را شامل می‌شود و گره‌ها روی کل باکس وسط‌چین می‌شوند. تنظیم ارتفاع آکولاد گروهی این را عوض نمی‌کند.
- `بخش مالی` شاخه‌ی دوم است، فقط برای اینکه نمودار سر و شکل داشته باشد.

### نمونه ۹: نشانه‌های سفارشی — یک‌بار در تنظیمات عوض کنید

```mindmap
پروژه
    فاز ۱
        تحقیق **یادداشت‌های نظرسنجی** ++اهداف++ $$
        گزارش $$آماده
    فاز ۲
        نمونه‌ی اولیه
        تست
```

- شاخه‌ی اول: با نشانه‌ی توضیح `**`، نشانه‌ی عنوان `++` و نشانه‌ی آکولاد `$$` در تنظیمات، `تحقیق` توضیح `یادداشت‌های نظرسنجی` و عنوان `اهداف` دارد و `تحقیق` + `گزارش` یک آکولاد `$$` (`آماده`) می‌گیرند.
- همه‌ی نشانه‌ها به‌صورت **جفت** استفاده می‌شوند. اگر در تنظیمات تکی بزنید (مثلاً `@`)، افزونه خودش آن را دوتایی می‌کند (`@@`). نشانه‌ها را از هم جدا نگه دارید — دو نشانه را یک مقدار نگذارید.
- `فاز ۲` شاخه‌ی دوم است، فقط برای اینکه نمودار سر و شکل داشته باشد.

### نمونه ۱۰: ترکیبی — ادامه‌دار، رفتن به خط بعد، تو در تو و آکولاد با هم

```mindmap
شروع
    فاز ۱: تحقیق %% اعتبارسنجی ::نظرسنجی::
        طراحی ^^ وایرفریم
        جزئیات &&
            ماک‌آپ
            بازبینی @@نتیجه‌ی تو در تو
        &&
        ساخت @@آماده
        تست @@آماده
    فاز ۲: پایان
        انتشار
        اطلاع‌رسانی
```

- شاخه‌ی اول، قسم اول: `فاز ۱: تحقیق %% اعتبارسنجی` — دو خط ادامه‌دار؛ `اعتبارسنجی` توضیح خودش `نظرسنجی` را دارد.
- هنوز در شاخه‌ی اول: `طراحی ^^ وایرفریم` یک باکس با دو خط تصویری است، `جزئیات && … &&` یک نمودار تو در تو با آکولاد `@@` خودش (`نتیجه‌ی تو در تو`) است و `ساخت` + `تست` یک آکولاد بیرونی `@@` (`آماده`) می‌گیرند.
- `فاز ۲: پایان` شاخه‌ی دوم است، فقط برای اینکه نمودار سر و شکل داشته باشد.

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
