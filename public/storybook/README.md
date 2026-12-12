# Storybook Media Files

Welcome to the TinyTots Arcade Storybook assets folder!

Your files are organized as follows:

## 1. Story Pages (7 Images)
Place the 7 story page illustrations inside `/public/storybook/images/`:
- `page-1.jpg` (or `.png` / `.webp`)
- `page-2.jpg`
- `page-3.jpg`
- `page-4.jpg`
- `page-5.jpg`
- `page-6.jpg`
- `page-7.jpg`

## 2. Website Thumbnail (1 Image)
Place the cover / website thumbnail image inside `/public/storybook/images/`:
- `thumbnail.jpg` (or `cover.jpg` / `page-8.jpg`)

## 3. Audio Narration (1 File)
Place your single continuous audio track inside `/public/storybook/audio/`:
- `story.mp3` (or `.m4a` / `.wav`)

## 4. Equal Time Slots Division
The player automatically measures the total length of `story.mp3` (e.g. 140s) and divides it into 7 equal time slots (e.g. 20s per page).
You can also adjust text and second markers in:
`/src/games/storybook/storyData.ts`
