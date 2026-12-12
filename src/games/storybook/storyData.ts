export interface TextChunk {
  id: string;
  text: string;
  startSec: number;
  endSec: number;
}

export interface StoryScene {
  id: number;
  title: string;
  imageFileName: string;
  imageSrc: string;
  durationSec: number;
  startSec: number;
  endSec: number;
  chunks: TextChunk[];
  fullText: string;
  themeColor: string;
  accentBg: string;
  defaultIllustrationEmoji: string;
  sceneSummary: string;
}

export interface BaseStoryScene {
  id: number;
  title: string;
  imageFileName: string;
  imageSrc: string;
  startSec: number;
  endSec: number;
  fullText: string;
  rawChunks: TextChunk[];
  themeColor: string;
  accentBg: string;
  defaultIllustrationEmoji: string;
  sceneSummary: string;
}

export const DEFAULT_FALLBACK_RECORDING_DURATION_SEC = 162.04;

// 7 Story Scenes mapped to /public/storybook/images/ and synced directly to Story_Audio_2_2924d9ec.mp3
export const BASE_STORY_SCENES: BaseStoryScene[] = [
  {
    id: 1,
    title: "Milo's Forest Home",
    imageFileName: "Scene 1.jpg",
    imageSrc: "/storybook/images/Scene 1.jpg",
    startSec: 0,
    endSec: 19.52,
    fullText:
      "Once upon a time, in a little house beside a big, green forest, lived a young bear named Milo. Milo loved exploring. He liked watching butterflies, collecting pretty leaves, and listening to the birds sing.",
    rawChunks: [
      {
        id: "1-1",
        text: "Once upon a time, in a little house beside a big, green forest, lived a young bear named Milo.",
        startSec: 0,
        endSec: 9.28
      },
      {
        id: "1-2",
        text: "Milo loved exploring. He liked watching butterflies, collecting pretty leaves, and listening to the birds sing.",
        startSec: 9.28,
        endSec: 19.52
      }
    ],
    themeColor: "from-amber-400 via-orange-300 to-yellow-200",
    accentBg: "bg-amber-100 border-amber-300 text-amber-900",
    defaultIllustrationEmoji: "🐻🌳🦋",
    sceneSummary: "Milo waves from his cozy forest home surrounded by wildflowers."
  },
  {
    id: 2,
    title: "Blinking Golden Lights",
    imageFileName: "Scene 2.jpg",
    imageSrc: "/storybook/images/Scene 2.jpg",
    startSec: 19.52,
    endSec: 53.33,
    fullText:
      "One evening, as the sun went down, Milo sat outside his home. Suddenly, something caught his eye. A tiny golden light blinked near a bush. Then another appeared, and another. Blink, blink, blink. Milo rubbed his eyes. \"Are those little stars?\" he wondered. \"Did they fall from the sky?\" He stood up and followed the lights.",
    rawChunks: [
      {
        id: "2-1",
        text: "One evening, as the sun went down, Milo sat outside his home.",
        startSec: 19.52,
        endSec: 26.22
      },
      {
        id: "2-2",
        text: "Suddenly, something caught his eye. A tiny golden light blinked near a bush. Then another appeared, and another. Blink, blink, blink.",
        startSec: 26.22,
        endSec: 37.86
      },
      {
        id: "2-3",
        text: "Milo rubbed his eyes. \"Are those little stars?\" he wondered. \"Did they fall from the sky?\"",
        startSec: 37.86,
        endSec: 47.11
      },
      {
        id: "2-4",
        text: "He stood up and followed the lights.",
        startSec: 47.11,
        endSec: 53.33
      }
    ],
    themeColor: "from-blue-400 via-teal-300 to-emerald-200",
    accentBg: "bg-teal-100 border-teal-300 text-teal-900",
    defaultIllustrationEmoji: "🌕✨🐻",
    sceneSummary: "Milo spots blinking golden lights in the moonlit meadow."
  },
  {
    id: 3,
    title: "Meeting Rosie the Rabbit",
    imageFileName: "Scene 3.jpg",
    imageSrc: "/storybook/images/Scene 3.jpg",
    startSec: 53.33,
    endSec: 74.64,
    fullText:
      "On the forest path, Milo met his friend, Rosie the rabbit. \"Rosie, have you seen the little golden lights?\" Milo asked. \"I have,\" said Rosie. \"I saw them dancing near the big old tree.\" \"Let's find out what they are,\" said Milo. And off they went.",
    rawChunks: [
      {
        id: "3-1",
        text: "On the forest path, Milo met his friend, Rosie the rabbit.",
        startSec: 53.33,
        endSec: 58.55
      },
      {
        id: "3-2",
        text: "\"Rosie, have you seen the little golden lights?\" Milo asked. \"I have,\" said Rosie. \"I saw them dancing near the big old tree.\"",
        startSec: 58.55,
        endSec: 68.99
      },
      {
        id: "3-3",
        text: "\"Let's find out what they are,\" said Milo. And off they went.",
        startSec: 68.99,
        endSec: 74.64
      }
    ],
    themeColor: "from-emerald-400 via-teal-400 to-lime-200",
    accentBg: "bg-emerald-100 border-emerald-300 text-emerald-900",
    defaultIllustrationEmoji: "🐰🌷🐻",
    sceneSummary: "Milo and Rosie the rabbit set off together down the forest path."
  },
  {
    id: 4,
    title: "Through the Tall Trees",
    imageFileName: "Scene 4.jpg",
    imageSrc: "/storybook/images/Scene 4.jpg",
    startSec: 74.64,
    endSec: 98.62,
    fullText:
      "Milo and Rosie walked past the tall trees. They stepped over little roots and tiptoed around sleeping flowers. The lights seemed to dance ahead of them. \"Wait for me!\" giggled Rosie. \"Look, there are even more over there!\" called Milo. The two friends hurried towards a clearing.",
    rawChunks: [
      {
        id: "4-1",
        text: "Milo and Rosie walked past the tall trees. They stepped over little roots and tiptoed around sleeping flowers.",
        startSec: 74.64,
        endSec: 84.44
      },
      {
        id: "4-2",
        text: "The lights seemed to dance ahead of them. \"Wait for me!\" giggled Rosie.",
        startSec: 84.44,
        endSec: 91.28
      },
      {
        id: "4-3",
        text: "\"Look, there are even more over there!\" called Milo. The two friends hurried towards a clearing.",
        startSec: 91.28,
        endSec: 98.62
      }
    ],
    themeColor: "from-indigo-400 via-blue-400 to-teal-200",
    accentBg: "bg-indigo-100 border-indigo-300 text-indigo-900",
    defaultIllustrationEmoji: "🌲🐰✨",
    sceneSummary: "Milo and Rosie follow the dancing lights past tall trees."
  },
  {
    id: 5,
    title: "A Friendly Firefly",
    imageFileName: "Scene 5.jpg",
    imageSrc: "/storybook/images/Scene 5.jpg",
    startSec: 98.62,
    endSec: 117.89,
    fullText:
      "When they reached the clearing, Milo and Rosie stopped. They couldn't believe their eyes. The whole clearing was sparkling with tiny golden lights. A little light flew close to Milo's nose. \"Hello,\" said Milo. The little creature blinked twice. It was a firefly!",
    rawChunks: [
      {
        id: "5-1",
        text: "When they reached the clearing, Milo and Rosie stopped. They couldn't believe their eyes. The whole clearing was sparkling with tiny golden lights.",
        startSec: 98.62,
        endSec: 108.61
      },
      {
        id: "5-2",
        text: "A little light flew close to Milo's nose. \"Hello,\" said Milo.",
        startSec: 108.61,
        endSec: 113.51
      },
      {
        id: "5-3",
        text: "The little creature blinked twice. It was a firefly!",
        startSec: 113.51,
        endSec: 117.89
      }
    ],
    themeColor: "from-amber-400 via-yellow-300 to-emerald-200",
    accentBg: "bg-amber-100 border-amber-300 text-amber-900",
    defaultIllustrationEmoji: "🐰🐻🌟",
    sceneSummary: "Milo and Rosie discover the glowing lights are friendly fireflies."
  },
  {
    id: 6,
    title: "A Sky Full of Tiny Stars",
    imageFileName: "Scene 6.jpg",
    imageSrc: "/storybook/images/Scene 6.jpg",
    startSec: 117.89,
    endSec: 140.01,
    fullText:
      "Soon, more fireflies appeared. They floated above the flowers, around the trees, and over the little pond. Milo watched them glow. Rosie twirled around happily. The forest looked like a sky full of tiny stars. \"How beautiful,\" whispered Milo. For a little while, the friends simply watched the magical lights dance.",
    rawChunks: [
      {
        id: "6-1",
        text: "Soon, more fireflies appeared. They floated above the flowers, around the trees, and over the little pond. Milo watched them glow. Rosie twirled around happily.",
        startSec: 117.89,
        endSec: 129.10
      },
      {
        id: "6-2",
        text: "The forest looked like a sky full of tiny stars. \"How beautiful,\" whispered Milo.",
        startSec: 129.10,
        endSec: 135.48
      },
      {
        id: "6-3",
        text: "For a little while, the friends simply watched the magical lights dance.",
        startSec: 135.48,
        endSec: 140.01
      }
    ],
    themeColor: "from-purple-400 via-pink-300 to-amber-200",
    accentBg: "bg-purple-100 border-purple-300 text-purple-900",
    defaultIllustrationEmoji: "⭐🐿️🐰",
    sceneSummary: "Hundreds of fireflies turn the forest clearing into a starry sky."
  },
  {
    id: 7,
    title: "Goodnight, Little Lights",
    imageFileName: "Scene 7.jpg",
    imageSrc: "/storybook/images/Scene 7.jpg",
    startSec: 140.01,
    endSec: 162.04,
    fullText:
      "It was getting late, so Milo said goodbye to Rosie and headed home. He snuggled into his warm little bed. Through his window, he could still see the golden lights blinking in the forest. \"Goodnight, little lights,\" he whispered. And as the moon shone above the trees, Milo closed his eyes and dreamed of his next big adventure. The end.",
    rawChunks: [
      {
        id: "7-1",
        text: "It was getting late, so Milo said goodbye to Rosie and headed home. He snuggled into his warm little bed.",
        startSec: 140.01,
        endSec: 146.83
      },
      {
        id: "7-2",
        text: "Through his window, he could still see the golden lights blinking in the forest. \"Goodnight, little lights,\" he whispered.",
        startSec: 146.83,
        endSec: 153.88
      },
      {
        id: "7-3",
        text: "And as the moon shone above the trees, Milo closed his eyes and dreamed of his next big adventure. The end.",
        startSec: 153.88,
        endSec: 162.04
      }
    ],
    themeColor: "from-indigo-600 via-purple-500 to-slate-700",
    accentBg: "bg-indigo-100 border-indigo-300 text-indigo-900",
    defaultIllustrationEmoji: "🌙🛏️💤",
    sceneSummary: "Milo snuggles into bed and whispers goodnight to the blinking lights."
  }
];

export const TOTAL_STORY_SCENES_COUNT = 7;

/**
 * Scales calibrated narration timestamps proportionally to the loaded audio recording length.
 */
export function buildDynamicScenes(totalDurationSec: number): StoryScene[] {
  const safeDuration = totalDurationSec > 0 ? totalDurationSec : DEFAULT_FALLBACK_RECORDING_DURATION_SEC;
  const scale = safeDuration / DEFAULT_FALLBACK_RECORDING_DURATION_SEC;

  return BASE_STORY_SCENES.map((base, idx) => {
    const startSec = Number((base.startSec * scale).toFixed(2));
    const endSec = idx === BASE_STORY_SCENES.length - 1
      ? Number(safeDuration.toFixed(2))
      : Number((base.endSec * scale).toFixed(2));
    const durationSec = Number((endSec - startSec).toFixed(2));

    const chunks: TextChunk[] = base.rawChunks.map((c, chunkIdx) => ({
      id: c.id,
      text: c.text,
      startSec: Number((c.startSec * scale).toFixed(2)),
      endSec:
        idx === BASE_STORY_SCENES.length - 1 && chunkIdx === base.rawChunks.length - 1
          ? endSec
          : Number((c.endSec * scale).toFixed(2))
    }));

    return {
      id: base.id,
      title: base.title,
      imageFileName: base.imageFileName,
      imageSrc: base.imageSrc,
      durationSec,
      startSec,
      endSec,
      chunks,
      fullText: base.fullText,
      themeColor: base.themeColor,
      accentBg: base.accentBg,
      defaultIllustrationEmoji: base.defaultIllustrationEmoji,
      sceneSummary: base.sceneSummary
    };
  });
}

export const STORYBOOK_SCENES: StoryScene[] = buildDynamicScenes(DEFAULT_FALLBACK_RECORDING_DURATION_SEC);

export const STORYBOOK_THUMBNAIL_SRC = '/storybook/images/Thumbnail.jpg';
export const STORYBOOK_AUDIO_SRC = '/assets/aistudio/Story_Audio_2_2924d9ec.mp3';
