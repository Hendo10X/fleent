# Fleent design system

Every token lives in `app/globals.css`. Tailwind's defaults are cleared, so an
off-system color, size, radius or shadow produces no style at all.

## Color

| Token                                | Job                                                            |
| ------------------------------------ | -------------------------------------------------------------- |
| `canvas`, `surface`, `surface-hover` | Page, grouped content, hover                                   |
| `ink`, `ink-soft`                    | Text, supporting text                                          |
| `orange`                             | The brand, and the next step. One orange button per view       |
| `green`                              | Done                                                           |
| `yellow`                             | Needs a look, and people without a photo                       |
| `purple`                             | Prepared by Fleent                                             |
| `red`                                | Deleting things. Never lateness: a missed step is not an error |

Text on orange, purple and red is `canvas`. Green and yellow only ever sit
behind a check mark, an initial or a chat bubble. Never `ink` on orange. Headings and paragraphs
stay on white or grey, outside the color.

A colored card is one flat accent, edge to edge, with a white screen on it. Never
two accents in one card.

## Type

Instrument Sans for headings, labels and buttons. Geist for paragraphs and
typed text (`font-sub`, automatic on `p`). Letter spacing is never changed.

`small` 13, `body` 15, `lead` 17, `title` 28, `section` 36, `display` 60.
On phones reading text drops a notch and headings stay big; change that in `globals.css`, never per element.
App screens use `small`, `body`, `lead` and `title`; `display` is for one number.

Headings and their support are centered on each other and balanced into even
lines. Support copy stays under 80 characters so it always sets in two.

## Shape and motion

Radius: `control` 8, `card` 16, `panel` 24. Grouping comes from space first,
then `surface`. No borders, dividers or shadows.

Motion explains a change of state, eases out over 150 to 250ms, and respects
reduced motion. `press` gives a control its hover and pressed feedback.

## Scenes

Cards on the landing page show the product using itself. A scene is a list of
beats (`features/marketing/scenes`), plays only on screen, loops, and rests on
its finished picture under reduced motion. One white screen, one idea. Things rise
from behind an edge or grow from a corner; they never fade in.

## App frame

Desktop has a labelled sidebar on grey and the work on a white sheet. Phones have
a top bar and four labelled tabs, edge to edge. Nothing floats.

## Left out on purpose

Tags and badges, italics, serifs, tight tracking, eyebrow labels, numbered
sections, diagrams, breadcrumbs, opacity tints, streaks and mascots.

## Code

- `app/` holds routes only. `features/<name>/` holds everything for one part of
  the product. `ui/` knows nothing about Fleent's features.
- Every mutation goes through `userAction`, which checks the session, parses the
  input and returns a `Result`. Nothing past it validates again.
