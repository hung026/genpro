# Prototype Contract

What a prototype must be to open in GenPro (`genpro-studio/Genpro.html` of the genpro repo). Reader: the agent. `starter/index.html` already implements manifest + bridge + data-gp: copy it, never rewrite those parts.

## Rules

1. Folder = exactly one `.html` (`index.html`) + `assets/` + optional `input.md` (the brief, see `INPUT.md`; GenPro
   ignores it). No other files (an old `note/` folder is ignored).
2. Single page: screens switch by JS, no links to other HTML files.
3. File paths are whole literal strings from the folder root (`"assets/boy.png"`): no concatenation, no `../`. GenPro
   finds these exact strings to swap in the real files. `https://` URLs (fonts, images) are fine.
4. CSS + JS inline. A separate `.css` / `.js` sits at the folder root and follows rule 3.
5. No navigation sidebar, no device frame (GenPro draws them). App fills the viewport (`100%` × `100vh`). Status bar /
   home indicator are screen content: draw them if the design shows them.
6. Opened standalone (no GenPro) → still runs, default state.
7. Fake data, temporary copy. Disposable, never shipped.
8. On-screen text = whole literal strings in HTML / template (`<button>Tiếp tục</button>`), never concatenated or taken
   from a variable without need: GenPro edits text by finding that exact string.

## Manifest (`<script type="application/json" id="proto-manifest">` in `<head>`)

| Field           | Req. | Value                                                                                                                             |
| --------------- | ---- | --------------------------------------------------------------------------------------------------------------------------------- |
| `title`       | yes  | Prototype name.                                                                                                                   |
| `intent`      | no   | Reference id (ticket, change id) or empty.                                                                                        |
| `device`      | yes  | `mobile` (393 × 852). `web` is reserved, not supported yet.                                                                  |
| `source`      | no   | Design source (Figma node, existing screens) or `none`.                                                                         |
| `note`        | no   | One short sentence.                                                                                                               |
| `scenarios[]` | yes  | `{id, title, desc}`; `id` = `SC-xx` (from the source doc, else numbered from 01), `desc` = short steps (`A → B → C`). |
| `toggles[]`   | no   | Simulations `{id, label, default}`; `default` = `false` if omitted.                                                         |

## Bridge (`window.PROTO`)

- `go(id)`: GenPro sends it when a scenario is clicked → reset app data, jump to that scenario's start state, keep toggle
  values. Must handle every manifest scenario.
- `toggle(id, value)`: sent on switch and right after every load (current values) → store it, read it where the behavior
  happens.
- Reset button: GenPro reloads the prototype; nothing to handle.
- The "Viewer bridge: copy as-is" block stays untouched.

## data-gp (component ids)

- Every component the PO may annotate or delete (button, title, input, card, list item, toast) has
  `data-gp="<screen>.<name>"`: lowercase, hyphens, unique within its screen. Layout-only wrappers need none.
- Screen root: the outermost element of each screen has `data-gp="<screen>"` (no dot), covering the whole screen.
- Whole literal string, never built from a variable. Loop items share one id.
- Never rename or drop an existing id: notes are attached to it.

## Notes (`proto-notes`)

GenPro writes `<script type="text/markdown" id="proto-notes">` into `index.html` (Save); a new prototype does not need
one. Keep it on every manual edit. It is the **only** to-do list of notes: what is left in it = not done yet. Old
`note/note_N.md` files are history only, never worked from. A `.md` the user hands over (same format) → merge its lines
into `proto-notes` first (per `data-gp`, no duplicates), then work from `proto-notes`.

```markdown
# Notes — <title>

## login
### login.submit
- [rule] Disabled until both fields are filled.
- [comment] Move the button above the password field
  and add a "Forgot password" link below
- [edit] "Đăng nhập" → "Vào app"

### guide.steps
- [comment @"Tắt tối ưu pin"#2] ...
- [comment @pos(4/3)] ...

### upload
- [comment] Move this screen before "Đồng ý xử lý dữ liệu"
```

- `## <screen>` only groups. `### <data-gp>` starts a note; `### <screen>` (no dot) = the whole screen.
- One `- ` line = one note; continuation lines indented 2 spaces. No line may start with `#`.
- Anchor `@` = one element inside that component: `@"text"` = the element showing exactly that text (`#2` = 2nd one);
  `@pos(4/3)` = 4th child → its 3rd child (HTML elements, from 1). Written by GenPro only: never add or change one.

| Line                      | Agent action                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------- |
| `[rule]` / no prefix    | Business rule / NFR for the spec. Never change the prototype for it; keep the line.                     |
| `[comment]`             | Change the prototype as asked, at that component (anchored → that element only, unless it says "all"). |
| `[edit] "old" → "new"` | Replace that text in that component (GenPro could not edit it in code itself).                          |

- Done → delete the line; a `###` left with no lines → delete it. Left in place, it gets redone next time.
- Not doable (unclear, contradicts a `[rule]` or the requirement source) → keep the line, report why.
- Other screens are named by their on-screen title → map to the screen id.
- Comment that reorders / adds / removes screens or changes a flow = product behavior change: update the prototype +
  manifest `scenarios`; never edit requirement docs (intent, spec, PRD...); report what in them no longer matches, with a proposed fix.
