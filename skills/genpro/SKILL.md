---
name: genpro
description: Use whenever a clickable HTML prototype must be planned, built or changed so that it opens in GenPro (the prototype viewer shipped with this plugin) - from writing its input (screens, scenarios, toggles) out of a requirement, to building it, to applying the review notes GenPro saved into it. Triggers - "genpro", "gen prototype", "làm prototype", "dựng prototype", "tạo prototype", "sửa prototype", "viết input prototype", "viết input cho genpro", "viết kịch bản prototype", "thêm kịch bản vào prototype", "sửa theo comment", "làm theo comment", "đọc file notes .md", "build the HTML prototype". Use it even if the user does not name GenPro.
---
# genpro

Requirement (doc or chat) → `input.md` → prototype folder that opens in GenPro → stop for
user review.

All paths below are relative to this skill's base directory (`<skill>`):

- `<skill>/INPUT.md` = template + rules of `input.md`, the brief a prototype is built from. Read it fresh each time.
- `<skill>/CONTRACT.md` = every rule the prototype must follow (incl. how to apply notes). Read it fresh each time.
- `<skill>/starter/` = the only starting point for a new prototype.
- `<skill>/check.sh` = contract check.
- `<skill>/../../genpro-studio/Genpro.html` = the viewer the user opens (resolve to an absolute path when reporting).

## Inputs (missing → ask, never invent)

1. **Target folder** for the prototype (holds `input.md` too). The project's own instructions (CLAUDE.md, rules) may
   fix it → use that; otherwise ask once, suggest `genpro-output/<kebab-slug>/` (at the repo root).
2. **Requirement source**: the doc, ticket or chat the user points to. None → ask.
3. **Device**: `mobile` (393 × 852) unless stated.

Project instructions that add preconditions (e.g. "requirement must be approved first") win over this skill.

## Which steps

| Situation | Steps |
| --------- | ----- |
| New prototype, no `input.md` yet | 1 → 2 → 3 → 5 → 6 → 7 |
| User asks only for the input ("viết input") | 1 → 2, stop after the report |
| `input.md` exists, no open question left | 1 → 3 → 5 → 6 → 7 |
| Edit / apply notes on an existing prototype | 1 → 4 (→ 2 if the product flow changes) → 5 → 6 → 7 |

## Steps

1. **Read** the requirement source, `<skill>/INPUT.md`, `<skill>/CONTRACT.md`, `<skill>/starter/index.html`. Target
   folder already holds a prototype → also read its `input.md` (if any), `index.html` + its `proto-notes` (the only
   note to-do list; an old `note/` folder = history, ignore it). A `.md` of notes the user hands over → merge it into
   `proto-notes` first.
2. **Write the input:** fill the `INPUT.md` template into `<target folder>/input.md` from the requirement source only.
   Every gap or contradiction → `## Open questions`, never a guess. Existing `input.md` → edit it, keep its ids.
   Open questions left → **stop**: report the file path and ask them, with a suggested answer each; answers → update
   `input.md` (an answer "use a placeholder" closes the question), then go on. None left → go on to build.
3. **New only:** copy `<skill>/starter/` to the target folder (keep `input.md`), delete `assets/.gitkeep`. Never start
   from scratch or from another prototype. Manifest + screens + toggles from `input.md` per INPUT.md "Maps to the
   prototype".
4. **Edit only:** change only what the request or notes ask. A note or request that changes the product flow
   (scenarios, screen order, new screen) → update `input.md` first (step 2), then the prototype + manifest.
5. **Build / edit** per CONTRACT. Missing real asset → inline SVG or visible placeholder, never a dead path. No
   "PROTOTYPE" label on screen. Notes → apply per CONTRACT "Notes": each done line is deleted from `proto-notes`, the
   rest stays there.
6. **Self-check:** run `bash "<skill>/check.sh" "<target folder>"` → fix every `FAIL`, rerun until `0 FAIL`; each
   `WARN` → fix, or keep it and say why in the report. Also check the prototype against `input.md`: every scenario has a
   `PROTO.go` branch, every toggle is read, every screen exists.
7. **Stop + report:** folder path, scenarios, toggles, note lines done / kept (why), mismatches with `input.md` or the
   requirement source, and what could not be verified (GenPro cannot be opened from here → status = "built", not
   "verified"). Next step for the user: open `<absolute path of genpro-studio/Genpro.html>` in Chrome / Edge → Upload →
   "Mở folder" → `<target folder>`. Do not edit requirement docs or commit unless the project's instructions say so.
