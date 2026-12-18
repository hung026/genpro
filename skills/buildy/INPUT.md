# Prototype Input

The brief a prototype is built from: `<target folder>/input.md`. Reader: the agent (writes it, then builds from it) and
the user (reviews it). GenPro ignores this file.

## Rules

1. Every line comes from the requirement source (doc, ticket, chat) or from the user's answer. Never invent a screen,
   scenario, step, rule or toggle. A gap → a line in `## Open questions`, not a guess.
2. Keep the source's words and ids (`SC-xx`, ticket id, screen names). No id in the source → number `SC-01`, `SC-02`...
   in source order.
3. On-screen text the source gives (button label, title, error message) → quote it exactly (`"Tiếp tục"`). Not given →
   leave it out: the prototype uses temporary copy.
4. Later changes to the product flow (new scenario, reordered screens) → update this file first, then the prototype.

## Template

```markdown
# Input — <prototype title>

Source: <path / link / "chat" of the requirement source>
Intent: <ticket or change id, or empty>
Device: mobile
Design source: <Figma node, existing screens, or none>

## Screens
| id | Name (on-screen title) | Purpose |
| -- | ---------------------- | ------- |
| login | Đăng nhập | Enter phone + password |
| home | Trang chủ | Landing after login |

## Scenarios
### SC-01 — <title>
Start: <screen id + state, e.g. "login, empty form">
1. <action> → <result / next screen>
2. ...
End: <final screen / state>

### SC-02 — <title>
...

## Toggles
| id | Label | Default | Effect (scenario + step) |
| -- | ----- | ------- | ------------------------ |
| failNet | Lỗi mạng | false | SC-01 step 2 → error toast "Lỗi mạng. Vui lòng thử lại." |

## Rules shown on screen
- <screen id>: <validation, disabled state, limit, empty state... from the source>

## Open questions
- [ ] <what is missing / contradictory, and where it blocks (scenario + step)>
```

- `## Screens` ids = lowercase, hyphens: they become the `data-gp` screen ids. Screen ids of an existing prototype
  never change.
- `## Toggles` = one per simulated condition the scenarios need (network error, empty list, first login...). None →
  write `None.`
- `## Rules shown on screen` / `## Open questions` empty → write `None.`

## Maps to the prototype

| input.md | Prototype |
| -------- | --------- |
| `#` title | manifest `title` |
| `Intent` / `Device` / `Design source` | manifest `intent` / `device` / `source` |
| `### SC-xx — title` + steps | manifest `scenarios[]`: `id`, `title`, `desc` = the steps shortened to `A → B → C` |
| `Start:` | where `PROTO.go("SC-xx")` lands |
| `## Toggles` | manifest `toggles[]` (`id`, `label`, `default`) + the code that reads them |
| `## Screens` ids | screen roots `data-gp="<id>"` |
