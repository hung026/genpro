# GenPro

A tool to build and review clickable HTML prototypes:

- **Claude writes the input** (skill `genpro`) → `input.md`: screens, scenarios, toggles, open questions.
- **Claude builds the prototype** from the input → one folder with `input.md` + `index.html` + `assets/`.
- **Reviewers open it in GenPro** (`genpro-studio/Genpro.html`) → interact + comment → Save back into `index.html`.
- **Claude applies the comments** → run the `genpro` skill again on the same folder.

---

## For users

Type these commands in Claude Code.

**Install** (once per machine):

| Step | Command                                        | What it does                                                                     |
| ---- | ---------------------------------------------- | -------------------------------------------------------------------------------- |
| 1    | `/plugin marketplace add hung026/genpro`     | Tells Claude Code where to find GenPro (the GitHub repo). Installs nothing yet.  |
| 2    | `/plugin install genpro@hnd-plugin-official` | Downloads and installs the plugin, including the `genpro` skill.               |
| 3    | `/reload-plugins`                            | Loads the plugin into the current session. Starting a new session does the same. |

**Update** (when a new version is released):

| Step | Command                                            | What it does                                                                          |
| ---- | -------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 1    | `/plugin marketplace update hnd-plugin-official` | Refreshes the list from GitHub, so Claude Code sees the new version.                  |
| 2    | `/plugin update genpro@hnd-plugin-official`      | Replaces your installed copy with the new version.                                    |
| 3    | `/reload-plugins`                                | Loads the new version into the current session. Starting a new session does the same. |

---

## For publishers

**Release a new version:**

1. Make your changes.
2. Increase `version` in `.claude-plugin/plugin.json` (e.g. `0.1.0` → `0.1.1`).
3. Commit and push to GitHub.

---

## Usage

1. Tell Claude: "build a prototype for <feature></feature>, requirement in <file / description>". Claude asks for the target folder if the repo does not define one (default suggestion: `genpro-output/<kebab-slug>/`).
2. Claude writes `<folder>/input.md` (template: `skills/genpro/INPUT.md`). If the requirement leaves open questions, Claude stops and asks them; answer → Claude goes on. (Only want the input? Say "write the prototype input for <feature></feature>".)
3. Claude builds the prototype from the input.
4. Open `genpro-studio/Genpro.html` in Chrome / Edge → Upload → **Open folder** → pick the prototype folder.
5. Review + comment → **Save**.
6. Tell Claude: "apply the comments" → Claude works through the comments left in the file.
7. Share with others: **Download** → a single HTML file; the recipient opens it directly, comments, and sends it back; drop that file into GenPro to merge the comments.

---

## Structure

```
.claude-plugin/
  plugin.json          # plugin declaration
  marketplace.json     # lets /plugin marketplace add point straight at this repo
skills/genpro/
  SKILL.md             # instructions for Claude
  INPUT.md             # template of input.md (the brief a prototype is built from)
  CONTRACT.md          # rules a prototype must follow (manifest, data-gp, notes)
  check.sh             # checks a prototype against CONTRACT
  starter/             # template for a new prototype
genpro-studio/
  Genpro.html          # open this file in the browser
  assets/              # background, logo, UI copy (texts.js), brand.js for the Download file
  build-brand.sh       # rebuilds brand.js after changing the background / logo
```

Change the background / logo: replace the files in `genpro-studio/assets/` → run `bash genpro-studio/build-brand.sh` (PowerShell: `& "C:\Program Files\Git\bin\bash.exe" genpro-studio/build-brand.sh`) → commit `brand.js` too.
