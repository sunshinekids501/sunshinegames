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
  imageSrc: string; // e.g. /storybook/images/page-1.jpg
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

export const STORYBOOK_SCENES: StoryScene[] = [
  {
    id: 1,
    title: "A Sunny Morning in Sunshine Valley",
    imageFileName: "page-1.jpg",
    imageSrc: "/storybook/images/page-1.jpg",
    startSec: 0,
    endSec: 8,
    durationSec: 8,
    fullText: "The golden sun rose high above the gentle rolling hills of Sunshine Valley. Pip the little bluebird fluttered his bright wings and sang a happy song to welcome the brand new day.",
    chunks: [
      {
        id: "1-1",
        text: "The golden sun rose high above the gentle rolling hills of Sunshine Valley.",
        startSec: 0,
        endSec: 4
      },
      {
        id: "1-2",
        text: "Pip the little bluebird fluttered his bright wings and sang a cheerful morning song.",
        startSec: 4,
        endSec: 8
      }
    ],
    themeColor: "from-amber-400 via-orange-300 to-yellow-200",
    accentBg: "bg-amber-100 border-amber-300 text-amber-900",
    defaultIllustrationEmoji: "🌅🐦🌻",
    sceneSummary: "The sunrise awakens the valley as Pip the bluebird sings atop a sunflower."
  },
  {
    id: 2,
    title: "Meeting Barnaby the Bear",
    imageFileName: "page-2.jpg",
    imageSrc: "/storybook/images/page-2.jpg",
    startSec: 8,
    endSec: 16,
    durationSec: 8,
    fullText: "Down by the sparkling river, Barnaby the fluffy brown bear was gathering sweet wild blueberries in his wicker basket.",
    chunks: [
      {
        id: "2-1",
        text: "Down by the sparkling river, Barnaby the fluffy brown bear was happily gathering sweet wild berries.",
        startSec: 8,
        endSec: 12
      },
      {
        id: "2-2",
        text: "\"Good morning Pip!\" waved Barnaby with a big warm smile. \"Will you join me on a treasure picnic?\"",
        startSec: 12,
        endSec: 16
      }
    ],
    themeColor: "from-blue-400 via-teal-300 to-emerald-200",
    accentBg: "bg-teal-100 border-teal-300 text-teal-900",
    defaultIllustrationEmoji: "🐻🫐🧺",
    sceneSummary: "Barnaby Bear collects ripe blueberries by the babbling brook and invites Pip."
  },
  {
    id: 3,
    title: "The Whispering Forest Path",
    imageFileName: "page-3.jpg",
    imageSrc: "/storybook/images/page-3.jpg",
    startSec: 16,
    endSec: 24,
    durationSec: 8,
    fullText: "Together, the two friends stepped onto the whispering forest path. Tall emerald pine trees reached toward the clouds, and colorful butterflies danced above the clover.",
    chunks: [
      {
        id: "3-1",
        text: "Together, the two best friends stepped onto the whispering forest path.",
        startSec: 16,
        endSec: 20
      },
      {
        id: "3-2",
        text: "Tall emerald pine trees swayed gently, and colorful butterflies danced in the soft summer breeze.",
        startSec: 20,
        endSec: 24
      }
    ],
    themeColor: "from-emerald-400 via-teal-400 to-lime-200",
    accentBg: "bg-emerald-100 border-emerald-300 text-emerald-900",
    defaultIllustrationEmoji: "🌲🦋🍃",
    sceneSummary: "The friends stroll under towering pine trees surrounded by dancing butterflies."
  },
  {
    id: 4,
    title: "Hopscotch the Playful Bunny",
    imageFileName: "page-4.jpg",
    imageSrc: "/storybook/images/page-4.jpg",
    startSec: 24,
    endSec: 32,
    durationSec: 8,
    fullText: "Suddenly, rustling leaves tickled their ears! Out jumped Hopscotch the white bunny, wearing a pair of daisy flowers behind her long ears.",
    chunks: [
      {
        id: "4-1",
        text: "Rustle rustle! Out leaped Hopscotch the playful bunny, wearing sunny yellow daisies.",
        startSec: 24,
        endSec: 28
      },
      {
        id: "4-2",
        text: "\"I brought crunchy orange carrots to share!\" chirped Hopscotch with two giant hops.",
        startSec: 28,
        endSec: 32
      }
    ],
    themeColor: "from-pink-400 via-rose-300 to-orange-200",
    accentBg: "bg-pink-100 border-pink-300 text-pink-900",
    defaultIllustrationEmoji: "🐰🥕🌼",
    sceneSummary: "Hopscotch Bunny bounds into the clearing bringing crunchy carrots."
  },
  {
    id: 5,
    title: "Crossing the Rainbow Pebble Bridge",
    imageFileName: "page-5.jpg",
    imageSrc: "/storybook/images/page-5.jpg",
    startSec: 32,
    endSec: 40,
    durationSec: 8,
    fullText: "To reach the picnic meadow, they had to cross the ancient Rainbow Pebble Bridge over a bubbling crystal stream.",
    chunks: [
      {
        id: "5-1",
        text: "Before them lay the Rainbow Pebble Bridge, shimmering with smooth stones of pink, blue, and gold.",
        startSec: 32,
        endSec: 36
      },
      {
        id: "5-2",
        text: "One by one, the three little adventurers tip-toed across with giggles and smiles.",
        startSec: 36,
        endSec: 40
      }
    ],
    themeColor: "from-indigo-400 via-purple-300 to-pink-200",
    accentBg: "bg-indigo-100 border-indigo-300 text-indigo-900",
    defaultIllustrationEmoji: "🌈🌉💧",
    sceneSummary: "The friends carefully cross the rainbow pebble bridge over sparkling waters."
  },
  {
    id: 6,
    title: "The Magic Blossom Tree",
    imageFileName: "page-6.jpg",
    imageSrc: "/storybook/images/page-6.jpg",
    startSec: 40,
    endSec: 48,
    durationSec: 8,
    fullText: "In the heart of the meadow stood the great Magic Blossom Tree, glowing with sweet-scented pink flowers and soft golden light.",
    chunks: [
      {
        id: "6-1",
        text: "In the heart of the clearing stood the giant Magic Blossom Tree, blooming with sweet fragrant petals.",
        startSec: 40,
        endSec: 44
      },
      {
        id: "6-2",
        text: "Friendly forest mice and squirrels popped out from the hollow branch to say hello!",
        startSec: 44,
        endSec: 48
      }
    ],
    themeColor: "from-fuchsia-400 via-pink-300 to-purple-200",
    accentBg: "bg-fuchsia-100 border-fuchsia-300 text-fuchsia-900",
    defaultIllustrationEmoji: "🌸🐿️🌳",
    sceneSummary: "A glorious giant blossom tree shades friendly woodland creatures."
  },
  {
    id: 7,
    title: "The Friendship Feast",
    imageFileName: "page-7.jpg",
    imageSrc: "/storybook/images/page-7.jpg",
    startSec: 48,
    endSec: 56,
    durationSec: 8,
    fullText: "They spread out their checkered red blanket. Berries, carrots, honey cakes, and sweet water made the most delicious picnic in the world.",
    chunks: [
      {
        id: "7-1",
        text: "They laid out a bright checkered blanket under the shady green branches.",
        startSec: 48,
        endSec: 52
      },
      {
        id: "7-2",
        text: "They shared blueberries, carrots, and sweet honey cakes, laughing together as the sun sparkled.",
        startSec: 52,
        endSec: 56
      }
    ],
    themeColor: "from-amber-400 via-yellow-300 to-lime-200",
    accentBg: "bg-yellow-100 border-yellow-300 text-yellow-900",
    defaultIllustrationEmoji: "🧺🍰🍯",
    sceneSummary: "All the friends enjoy a delightful picnic feast under the warm afternoon sun."
  },
  {
    id: 8,
    title: "Twilight Hugs & Sweet Dreams",
    imageFileName: "page-8.jpg",
    imageSrc: "/storybook/images/page-8.jpg",
    startSec: 56,
    endSec: 64,
    durationSec: 8,
    fullText: "As dusk settled, twinkling fireflies lit up the meadow like tiny glowing lanterns. \"Today was the best adventure ever,\" whispered Pip. The end!",
    chunks: [
      {
        id: "8-1",
        text: "As evening fell, golden fireflies danced around them like gentle glowing stars.",
        startSec: 56,
        endSec: 60
      },
      {
        id: "8-2",
        text: "\"Today was the best adventure ever,\" smiled Barnaby. \"Best friends forever!\" The End.",
        startSec: 60,
        endSec: 64
      }
    ],
    themeColor: "from-indigo-600 via-purple-500 to-slate-700",
    accentBg: "bg-purple-100 border-purple-300 text-purple-900",
    defaultIllustrationEmoji: "🌙✨💖",
    sceneSummary: "Evening stars and fireflies glow as the animal friends celebrate their story."
  }
];

export const TOTAL_STORY_DURATION_SEC = 64;
