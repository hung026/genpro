# GenPro

A tool to build and review clickable HTML prototypes:

- **Claude builds the prototype** (skill `genpro`) → one folder with `index.html` + `assets/`.
- **Reviewers open it in GenPro** (`genpro-studio/Genpro.html`) → interact + comment → Save back into `index.html`.
- **Claude applies the comments** → run the `genpro` skill again on the same folder.

---

## Install (once per machine)

In Claude Code:

```
/plugin marketplace add hung026/genpro
/plugin install genpro@genpro
```

Update to the latest version: `/plugin marketplace update genpro`.

---

## Usage

1. Tell Claude: "build a prototype for <feature>, scenarios in <file / description>". Claude asks for the target folder if the repo does not define one (default suggestion: `genpro-output/<kebab-slug>/`).
2. Open `genpro-studio/Genpro.html` in Chrome / Edge → Upload → **Open folder** → pick the prototype folder.
3. Review + comment → **Save**.
4. Tell Claude: "apply the comments" → Claude works through the comments left in the file.
5. Share with others: **Download** → a single HTML file; the recipient opens it directly, comments, and sends it back; drop that file into GenPro to merge the comments.

---

## Structure

```
.claude-plugin/
  plugin.json          # plugin declaration
  marketplace.json     # lets /plugin marketplace add point straight at this repo
skills/genpro/
  SKILL.md             # instructions for Claude
  CONTRACT.md          # rules a prototype must follow (manifest, data-gp, notes)
  check.sh             # checks a prototype against CONTRACT
  starter/             # template for a new prototype
genpro-studio/
  Genpro.html          # open this file in the browser
  assets/              # background, logo, UI copy (texts.js), brand.js for the Download file
  build-brand.sh       # rebuilds brand.js after changing the background / logo
```

Change the background / logo: replace the files in `genpro-studio/assets/` → run `bash genpro-studio/build-brand.sh` (PowerShell: `& "C:\Program Files\Git\bin\bash.exe" genpro-studio/build-brand.sh`) → commit `brand.js` too.
