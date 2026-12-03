---
name: genpro
description: Use whenever a clickable HTML prototype must be built or changed so that it opens in GenPro (the prototype viewer shipped with this plugin), including applying the review notes GenPro saved into it. Triggers - "genpro", "gen prototype", "làm prototype", "dựng prototype", "tạo prototype", "sửa prototype", "thêm kịch bản vào prototype", "sửa theo comment", "làm theo comment", "đọc file notes .md", "build the HTML prototype". Use it even if the user does not name GenPro.
---

# genpro

Requirement (doc or chat) → prototype folder that opens in GenPro → stop for user review.

All paths below are relative to this skill's base directory (`<skill>`):

- `<skill>/CONTRACT.md` = every rule the prototype must follow (incl. how to apply notes). Read it fresh each time.
- `<skill>/starter/` = the only starting point for a new prototype.
- `<skill>/check.sh` = contract check.
- `<skill>/../../genpro-studio/Genpro.html` = the viewer the user opens (resolve to an absolute path when reporting).

## Inputs (missing → ask, never invent)

1. **Target folder** for the prototype. The project's own instructions (CLAUDE.md, rules) may fix it → use that;
   otherwise ask once, suggest `genpro-output/<kebab-slug>/` (at the repo root).
2. **Scenarios**: the flows to click through. Take them from the requirement source the user points to (doc, ticket,
   chat). Source has ids (`SC-xx`) → keep them; else number `SC-01`, `SC-02`... in source order. None found → ask.
   Never invent scenarios.
3. **Device**: `mobile` (393 × 852) unless stated.

Project instructions that add preconditions (e.g. "requirement must be approved first") win over this skill.

## Steps

1. **Read** the requirement source, `<skill>/CONTRACT.md`, `<skill>/starter/index.html`. Target folder already holds a
   prototype → edit: read its `index.html` + its `proto-notes` (the only note to-do list; an old `note/` folder =
   history, ignore it). A `.md` of notes the user hands over → merge it into `proto-notes` first. Change only what the
   request or notes ask.
2. **New only:** copy `<skill>/starter/` to the target folder, delete `assets/.gitkeep`. Never start from scratch or
   from another prototype.
3. **Manifest:** one scenario per input scenario (same id + name, `desc` = happy path); `device`; `intent` = the
   source's id (ticket, change id) or `""`; one toggle per simulated condition the scenarios need (none → `[]`).
4. **Build / edit** per CONTRACT. Missing real asset → inline SVG or visible placeholder, never a dead path. No
   "PROTOTYPE" label on screen. Notes → apply per CONTRACT "Notes": each done line is deleted from `proto-notes`, the
   rest stays there.
5. **Self-check:** run `bash "<skill>/check.sh" "<target folder>"` → fix every `FAIL`, rerun until `0 FAIL`; each
   `WARN` → fix, or keep it and say why in the report.
6. **Stop + report:** folder path, scenarios, toggles, note lines done / kept (why), mismatches with the requirement
   source, and what could not be verified (GenPro cannot be opened from here → status = "built", not "verified").
   Next step for the user: open `<absolute path of genpro-studio/Genpro.html>` in Chrome / Edge → Upload → "Mở folder" →
   `<target folder>`. Do not edit requirement docs or commit unless the project's instructions say so.
