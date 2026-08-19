# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repository is

This is **not an application** — it is a set of 8 static, self-contained HTML worksheet pages (`Lab8_1.html` … `Lab8_8.html`) that make up a classroom lab ("第八章 Lab"). Each page walks a student through one step of a larger exercise: using the Claude Code CLI to turn a one-line request ("幫我做一個會議室預約系統") into a working MVP, while learning to write/critique specs, run plan mode, and review Claude's output.

`spec.md` is the **target requirements spec for the exercise app** the students build during the lab (a single-user meeting-room booking board — 3 rooms × 9 fixed hourly slots/day, localStorage only, no backend, no frameworks, single/few-file HTML+CSS+JS). It is not a spec for anything in this repo itself — the actual `meeting-room-board` project it describes is created by students in a separate folder during Lab 1 (see `Lab8_1.html` Step 1) and is not part of this repository.

There is no build step, package manager, linter, or test suite in this repo. There is nothing to `npm install`, build, lint, or run — each `Lab8_N.html` file is opened directly in a browser.

## Structure and conventions

- Each `Lab8_N.html` is fully self-contained: inline `<style>` and inline `<script>` in every file, no shared CSS/JS assets between pages. Editing shared visual style (colors, card layout, checklist behavior, copy-button script) means repeating the edit across all 8 files.
- Pages link to each other only via the `.nav` footer (`← 上一關` / `下一關 →` prev/next links) and share a step tracker bar (`.map`, e.g. `1 一句話 → 2 找碴 → ...`) — keep both in sync across files if reordering/renaming steps.
- Content is Traditional Chinese (zh-Hant). Keep new content in the same language and tone (a "闖關" / lab-stage tutorial voice: 過關檢核 checklists, 痛點 pain-point callouts, 產物 deliverable callouts).
- Recurring content blocks per page, identified by CSS class, are reused consistently: `.card` (general content), `.check` (✅ 過關檢核 pass/fail checklist), `.pain` (😤 痛點 pain point called out at the end of a lab), `.art` (dashed-border artifact/output box), `blockquote` (📦 deliverable callout).
- A shared settings table appears in Lab 1 (`Lab8_1.html`) under "🔧 全章共用設定（八關都適用）" describing conventions used across all 8 labs: the CLI environment (Claude Code CLI in PowerShell), the shared project folder name (`meeting-room-board`), permission mode expectations per lab (default vs. plan mode), and session lifecycle across labs (when to `/clear`, when to `/exit`). Changes to the overall lab flow should stay consistent with this table.

## Editing these files

- Treat each `Lab8_N.html` as a standalone document — verify changes by opening the file directly in a browser (no dev server needed).
- When changing shared UI/behavior (e.g. the copy-button script at the bottom of each file, or `.check`/`.pain`/`.nav` styling), apply the change to all 8 files, not just one, unless the task is explicitly about a single lab step.
- `spec.md` describes the app students build as the lab's exercise output — only edit it when the task is about changing the requirements of that exercise, not the lab worksheets themselves.

## 開發規範（依 spec.md 建置會議室預約看板）

以下規範適用於實作 `spec.md` 所描述的會議室預約看板（`meeting-room-board`）本體，與上面編輯 `Lab8_N.html` 教材頁面的規則分開：

- 專案僅能有**單一 HTML 檔案**，檔名固定為 `index.html`；禁止拆分成多個 `.html`/`.css`/`.js` 檔案，也禁止引入 React、Vue 等外部前端框架或第三方套件（呼應 spec.md「技術限制」：no build step、雙擊即可開啟）。
- 所有介面文字（按鈕、標籤、提示訊息等）與程式註解一律使用繁體中文。
- 每次修改 `index.html` 後，用一句話向使用者說明這次改了什麼。
