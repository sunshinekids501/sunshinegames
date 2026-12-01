# Storybook Custom Media Files

Welcome to the TinyTots Arcade Storybook assets folder!

You can drop your custom images and audio track directly here in GitHub:

## 1. Images (8 Files)
Place your 8 story illustrations inside `/public/storybook/images/` using these exact names:
- `page-1.jpg` (or `.png` / `.webp`)
- `page-2.jpg`
- `page-3.jpg`
- `page-4.jpg`
- `page-5.jpg`
- `page-6.jpg`
- `page-7.jpg`
- `page-8.jpg`

## 2. Audio (1 File)
Place your single continuous narration audio track inside `/public/storybook/audio/`:
- `story.mp3` (or `.m4a` / `.wav`)

## 3. Text & Second Markers
If you want to adjust the timestamps (when each page turns) or edit the sentences, edit:
`/src/games/storybook/storyData.ts`

Each scene has `startSec`, `endSec`, and `chunks` indicating the exact seconds when images turn and words highlight.
