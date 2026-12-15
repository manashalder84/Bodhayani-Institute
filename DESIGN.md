# Design brief

Bodhayani Coaching Center is an online and offline coaching institute for competitive exam preparation, NEET and JEE, school syllabus support, Spoken English and Computer classes. The site helps students and parents understand the learning options and make a direct enquiry.

## Palette and type

Warm paper is the page ground, deep ink blue carries the brand and the dark teaching band, and saffron is a restrained accent. Fraunces headings pair with Hind Siliguri body and label text, supporting Bengali and English. Values and utility mappings live in `src/theme.css`; components use tokens, never literal styling values.

## Faces

`--font-heading`, `--font-body` and `--font-label` — the `font-display`,
`font-sans` and `font-label` classes; `font-mono` is a real monospace stack for
code. The faces themselves are loaded in `src/fonts.css`; changing one means
changing the import and the token together, or the page renders the fallback
stack.

## Components

`src/components/ui` holds unstyled shadcn primitives — buttons, cards, dialogs,
inputs. They are raw material, not a layout. There is no section library: every
section is composed for the page it is on.

## Shell

A compact top navigation places the mark at left, course and teaching anchors in the desktop bar, and an enquiry action at right. At 360px, the links collapse behind one menu control. The footer repeats the brand and course context. Routes are `/`, `/contact` and the not-found route only.

## Brand mark

The supplied file-browser screenshot is reference material, not a Bodhayani logo or classroom photograph; the existing open-book mark remains. Lucide icons use 2px stroke width.

## Imagery

A real classroom whiteboard photograph is the hero centrepiece. The supplied file-browser screenshot is not used as site imagery; remaining sections use type, restrained line icons, and ink/paper colour blocks rather than decorative stock imagery.

## Voice

Clear, warm and practical. Explain real learning areas without inventing results, credentials, schedules or contact details. The enquiry form validates in the browser and states plainly that it does not transmit or store submissions.

## Routes

- `/` — course overview and learning modes.
- `/contact` — front-end-only course enquiry form.
- `*` — not found.

## Shell and layout

The home page alternates a classroom showcase, an open course index, an ink teaching-mode band, and a paper-backed enquiry prompt. The contact route uses an editorial introduction beside one labelled enquiry panel. The form confirmation confirms only that the fields were checked; it does not claim the enquiry was sent.
