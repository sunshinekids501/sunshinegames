export interface AnimalItem {
  id: string;
  name: string;
  plural: string;
  emoji: string;
  sound: string;
  fact: string;
  cardBg: string;
  borderColor: string;
  textColor: string;
}

export interface Habitat {
  id: 'safari' | 'farm' | 'ocean' | 'jungle';
  title: string;
  icon: string;
  description: string;
  themeBg: string;
  badgeBg: string;
  cardBackPattern: string;
  animals: AnimalItem[];
}

export interface LevelConfig {
  level: number;
  pairs: number;
  totalCards: number;
  gridCols: {
    mobile: number;
    tablet: number;
    desktop: number;
  };
  gridClass: string;
  description: string;
}

export const LEVELS: LevelConfig[] = [
  {
    level: 1,
    pairs: 3,
    totalCards: 6,
    gridCols: { mobile: 3, tablet: 3, desktop: 3 },
    gridClass: 'grid-cols-3',
    description: '3 Pairs · Starter Grid (3 × 2)'
  },
  {
    level: 2,
    pairs: 4,
    totalCards: 8,
    gridCols: { mobile: 4, tablet: 4, desktop: 4 },
    gridClass: 'grid-cols-4',
    description: '4 Pairs · Fun Friends (4 × 2)'
  },
  {
    level: 3,
    pairs: 5,
    totalCards: 10,
    gridCols: { mobile: 5, tablet: 5, desktop: 5 },
    gridClass: 'grid-cols-5',
    description: '5 Pairs · Animal Explorer (5 × 2)'
  },
  {
    level: 4,
    pairs: 6,
    totalCards: 12,
    gridCols: { mobile: 4, tablet: 4, desktop: 4 },
    gridClass: 'grid-cols-4',
    description: '6 Pairs · Meadow Match (4 × 3)'
  },
  {
    level: 5,
    pairs: 8,
    totalCards: 16,
    gridCols: { mobile: 4, tablet: 4, desktop: 4 },
    gridClass: 'grid-cols-4',
    description: '8 Pairs · Memory Master (4 × 4)'
  },
  {
    level: 6,
    pairs: 10,
    totalCards: 20,
    gridCols: { mobile: 5, tablet: 5, desktop: 5 },
    gridClass: 'grid-cols-5',
    description: '10 Pairs · Super Matcher (5 × 4)'
  },
  {
    level: 7,
    pairs: 12,
    totalCards: 24,
    gridCols: { mobile: 6, tablet: 6, desktop: 6 },
    gridClass: 'grid-cols-6',
    description: '12 Pairs · Grand Animal Champion (6 × 4)'
  }
];

export const HABITATS: Record<'safari' | 'farm' | 'ocean' | 'jungle', Habitat> = {
  safari: {
    id: 'safari',
    title: 'Safari Adventures',
    icon: '🦁',
    description: 'Explore the warm golden savanna with wild lions, gentle giraffes, and swift zebras!',
    themeBg: 'bg-amber-100 text-amber-900 border-amber-300',
    badgeBg: 'bg-amber-500 text-white',
    cardBackPattern: 'bg-gradient-to-br from-amber-400 to-orange-400 border-amber-500',
    animals: [
      {
        id: 'lion',
        name: 'Lion',
        plural: 'lions',
        emoji: '🦁',
        sound: 'Roaaar!',
        fact: 'Lions live in big, loving family groups called prides!',
        cardBg: 'bg-amber-50',
        borderColor: 'border-amber-300',
        textColor: 'text-amber-900'
      },
      {
        id: 'elephant',
        name: 'Elephant',
        plural: 'elephants',
        emoji: '🐘',
        sound: 'Paawoooo!',
        fact: 'Elephants say hello to their friends by wrapping trunks!',
        cardBg: 'bg-slate-50',
        borderColor: 'border-slate-300',
        textColor: 'text-slate-800'
      },
      {
        id: 'monkey',
        name: 'Monkey',
        plural: 'monkeys',
        emoji: '🐵',
        sound: 'Ooh ooh aah aah!',
        fact: 'Monkeys love climbing trees and grooming each other!',
        cardBg: 'bg-orange-50',
        borderColor: 'border-orange-300',
        textColor: 'text-orange-950'
      },
      {
        id: 'giraffe',
        name: 'Giraffe',
        plural: 'giraffes',
        emoji: '🦒',
        sound: 'Munch munch!',
        fact: 'Giraffes have very long purple tongues to pluck tall leaves!',
        cardBg: 'bg-yellow-50',
        borderColor: 'border-yellow-300',
        textColor: 'text-yellow-900'
      },
      {
        id: 'zebra',
        name: 'Zebra',
        plural: 'zebras',
        emoji: '🦓',
        sound: 'Neigh neigh!',
        fact: 'Every zebra has unique black and white stripes like a fingerprint!',
        cardBg: 'bg-zinc-50',
        borderColor: 'border-zinc-300',
        textColor: 'text-zinc-800'
      },
      {
        id: 'tiger',
        name: 'Tiger',
        plural: 'tigers',
        emoji: '🐯',
        sound: 'Grrr-roar!',
        fact: 'Tigers are big wild cats who actually love swimming in cool water!',
        cardBg: 'bg-orange-50',
        borderColor: 'border-orange-300',
        textColor: 'text-orange-900'
      },
      {
        id: 'hippo',
        name: 'Hippo',
        plural: 'hippos',
        emoji: '🦛',
        sound: 'Splash splash!',
        fact: 'Hippos stay cool all day long by relaxing in deep river mud!',
        cardBg: 'bg-indigo-50',
        borderColor: 'border-indigo-300',
        textColor: 'text-indigo-950'
      },
      {
        id: 'rhino',
        name: 'Rhino',
        plural: 'rhinos',
        emoji: '🦏',
        sound: 'Snort snort!',
        fact: 'Rhinos have thick skin and love rolling in mud like natural sunscreen!',
        cardBg: 'bg-stone-50',
        borderColor: 'border-stone-300',
        textColor: 'text-stone-800'
      },
      {
        id: 'cheetah',
        name: 'Cheetah',
        plural: 'cheetahs',
        emoji: '🐆',
        sound: 'Purrr-swoosh!',
        fact: 'Cheetahs are the fastest runners in the entire animal kingdom!',
        cardBg: 'bg-amber-50',
        borderColor: 'border-amber-300',
        textColor: 'text-amber-950'
      },
      {
        id: 'ostrich',
        name: 'Ostrich',
        plural: 'ostriches',
        emoji: '🦤',
        sound: 'Boom boom!',
        fact: 'Ostriches are the biggest birds on Earth and have very speedy legs!',
        cardBg: 'bg-orange-50',
        borderColor: 'border-orange-200',
        textColor: 'text-orange-900'
      },
      {
        id: 'meerkat',
        name: 'Meerkat',
        plural: 'meerkats',
        emoji: '🦡',
        sound: 'Chirp chirp!',
        fact: 'Meerkats stand on their tippy-toes to keep watch over their friends!',
        cardBg: 'bg-yellow-50',
        borderColor: 'border-yellow-300',
        textColor: 'text-yellow-950'
      },
      {
        id: 'flamingo',
        name: 'Flamingo',
        plural: 'flamingos',
        emoji: '🦩',
        sound: 'Honk honk!',
        fact: 'Flamingos often balance peacefully on just one slender pink leg!',
        cardBg: 'bg-pink-50',
        borderColor: 'border-pink-300',
        textColor: 'text-pink-900'
      }
    ]
  },
  farm: {
    id: 'farm',
    title: 'Friendly Farmyard',
    icon: '🚜',
    description: 'Meet cheerful animals in the sunny green pasture and cozy red barn!',
    themeBg: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    badgeBg: 'bg-emerald-600 text-white',
    cardBackPattern: 'bg-gradient-to-br from-emerald-400 to-teal-500 border-emerald-600',
    animals: [
      {
        id: 'cow',
        name: 'Cow',
        plural: 'cows',
        emoji: '🐮',
        sound: 'Mooooo!',
        fact: 'Cows have best friends and love grazing happily on sweet clover!',
        cardBg: 'bg-amber-50',
        borderColor: 'border-amber-300',
        textColor: 'text-amber-900'
      },
      {
        id: 'pig',
        name: 'Pig',
        plural: 'pigs',
        emoji: '🐷',
        sound: 'Oink oink!',
        fact: 'Pigs are super smart and communicate with happy snorts!',
        cardBg: 'bg-pink-50',
        borderColor: 'border-pink-300',
        textColor: 'text-pink-900'
      },
      {
        id: 'sheep',
        name: 'Sheep',
        plural: 'sheep',
        emoji: '🐑',
        sound: 'Baaaa baaa!',
        fact: 'Sheep have soft, fluffy wool that keeps them warm in chilly weather!',
        cardBg: 'bg-slate-50',
        borderColor: 'border-slate-300',
        textColor: 'text-slate-800'
      },
      {
        id: 'horse',
        name: 'Horse',
        plural: 'horses',
        emoji: '🐴',
        sound: 'Neighhhh!',
        fact: 'Horses can sleep both lying down and standing right on their hooves!',
        cardBg: 'bg-amber-50',
        borderColor: 'border-amber-300',
        textColor: 'text-amber-950'
      },
      {
        id: 'chicken',
        name: 'Chicken',
        plural: 'chickens',
        emoji: '🐔',
        sound: 'Cluck cluck!',
        fact: 'Chickens talk to their chicks while they are still cozy inside the egg!',
        cardBg: 'bg-red-50',
        borderColor: 'border-red-300',
        textColor: 'text-red-900'
      },
      {
        id: 'duck',
        name: 'Duck',
        plural: 'ducks',
        emoji: '🦆',
        sound: 'Quack quack!',
        fact: 'Duck feathers are waterproof so they stay dry while paddling on ponds!',
        cardBg: 'bg-yellow-50',
        borderColor: 'border-yellow-300',
        textColor: 'text-yellow-900'
      },
      {
        id: 'dog',
        name: 'Dog',
        plural: 'dogs',
        emoji: '🐶',
        sound: 'Woof woof!',
        fact: 'Dogs wag their tails back and forth when they are excited to see you!',
        cardBg: 'bg-amber-50',
        borderColor: 'border-amber-300',
        textColor: 'text-amber-900'
      },
      {
        id: 'cat',
        name: 'Cat',
        plural: 'cats',
        emoji: '🐱',
        sound: 'Meooow!',
        fact: 'Cats make a cozy purring sound when they feel safe and loved!',
        cardBg: 'bg-orange-50',
        borderColor: 'border-orange-300',
        textColor: 'text-orange-900'
      },
      {
        id: 'goat',
        name: 'Goat',
        plural: 'goats',
        emoji: '🐐',
        sound: 'Maaaaa!',
        fact: 'Goats are fantastic climbers and can skip up rocky hills with ease!',
        cardBg: 'bg-emerald-50',
        borderColor: 'border-emerald-300',
        textColor: 'text-emerald-950'
      },
      {
        id: 'turkey',
        name: 'Turkey',
        plural: 'turkeys',
        emoji: '🦃',
        sound: 'Gobble gobble!',
        fact: 'Turkeys can change the color of their heads depending on their mood!',
        cardBg: 'bg-orange-50',
        borderColor: 'border-orange-300',
        textColor: 'text-orange-950'
      },
      {
        id: 'rabbit',
        name: 'Rabbit',
        plural: 'rabbits',
        emoji: '🐰',
        sound: 'Hop hop!',
        fact: 'Rabbits wiggle their cute little noses to sniff out fresh veggies!',
        cardBg: 'bg-pink-50',
        borderColor: 'border-pink-300',
        textColor: 'text-pink-900'
      },
      {
        id: 'donkey',
        name: 'Donkey',
        plural: 'donkeys',
        emoji: '🫏',
        sound: 'Hee-hawww!',
        fact: 'Donkeys have big ears that help them hear friends from miles away!',
        cardBg: 'bg-stone-50',
        borderColor: 'border-stone-300',
        textColor: 'text-stone-800'
      }
    ]
  },
  ocean: {
    id: 'ocean',
    title: 'Deep Blue Ocean',
    icon: '🌊',
    description: 'Dive under gentle waves with playful dolphins, giant whales, and sea turtles!',
    themeBg: 'bg-sky-100 text-sky-900 border-sky-300',
    badgeBg: 'bg-sky-500 text-white',
    cardBackPattern: 'bg-gradient-to-br from-sky-400 to-blue-500 border-sky-600',
    animals: [
      {
        id: 'dolphin',
        name: 'Dolphin',
        plural: 'dolphins',
        emoji: '🐬',
        sound: 'Click-whistle!',
        fact: 'Dolphins leap high into the air and communicate with friendly clicks!',
        cardBg: 'bg-sky-50',
        borderColor: 'border-sky-300',
        textColor: 'text-sky-900'
      },
      {
        id: 'shark',
        name: 'Shark',
        plural: 'sharks',
        emoji: '🦈',
        sound: 'Swish swish!',
        fact: 'Sharks are amazing swimmers that have lived in oceans for millions of years!',
        cardBg: 'bg-blue-50',
        borderColor: 'border-blue-300',
        textColor: 'text-blue-950'
      },
      {
        id: 'whale',
        name: 'Whale',
        plural: 'whales',
        emoji: '🐋',
        sound: 'Whale song!',
        fact: 'Blue whales are the largest, most magnificent animals to ever live!',
        cardBg: 'bg-indigo-50',
        borderColor: 'border-indigo-300',
        textColor: 'text-indigo-900'
      },
      {
        id: 'octopus',
        name: 'Octopus',
        plural: 'octopuses',
        emoji: '🐙',
        sound: 'Wiggle wiggle!',
        fact: 'An octopus has 8 clever arms and three tiny pumping hearts!',
        cardBg: 'bg-purple-50',
        borderColor: 'border-purple-300',
        textColor: 'text-purple-900'
      },
      {
        id: 'turtle',
        name: 'Sea Turtle',
        plural: 'sea turtles',
        emoji: '🐢',
        sound: 'Paddle paddle!',
        fact: 'Sea turtles can glide through warm tropical waters for over 50 years!',
        cardBg: 'bg-emerald-50',
        borderColor: 'border-emerald-300',
        textColor: 'text-emerald-900'
      },
      {
        id: 'fish',
        name: 'Tropical Fish',
        plural: 'tropical fish',
        emoji: '🐠',
        sound: 'Bloop bloop!',
        fact: 'Coral reef fish come in every bright rainbow color you can imagine!',
        cardBg: 'bg-amber-50',
        borderColor: 'border-amber-300',
        textColor: 'text-amber-900'
      },
      {
        id: 'crab',
        name: 'Crab',
        plural: 'crabs',
        emoji: '🦀',
        sound: 'Snap snap!',
        fact: 'Crabs have hard protective shells and scuttle sideways across sand!',
        cardBg: 'bg-red-50',
        borderColor: 'border-red-300',
        textColor: 'text-red-900'
      },
      {
        id: 'seahorse',
        name: 'Seahorse',
        plural: 'seahorses',
        emoji: '🦐',
        sound: 'Flutter flutter!',
        fact: 'Seahorses anchor themselves to sea grass with their curly tails!',
        cardBg: 'bg-orange-50',
        borderColor: 'border-orange-300',
        textColor: 'text-orange-900'
      },
      {
        id: 'jellyfish',
        name: 'Jellyfish',
        plural: 'jellyfish',
        emoji: '🪼',
        sound: 'Glow glow!',
        fact: 'Jellyfish drift peacefully in ocean currents like glowing parachutes!',
        cardBg: 'bg-cyan-50',
        borderColor: 'border-cyan-300',
        textColor: 'text-cyan-900'
      },
      {
        id: 'seal',
        name: 'Seal',
        plural: 'seals',
        emoji: '🦭',
        sound: 'Bark bark!',
        fact: 'Seals love clapping their flippers and sunbathing on rocky shores!',
        cardBg: 'bg-slate-50',
        borderColor: 'border-slate-300',
        textColor: 'text-slate-800'
      },
      {
        id: 'starfish',
        name: 'Starfish',
        plural: 'starfish',
        emoji: '⭐',
        sound: 'Twinkle splash!',
        fact: 'Starfish can grow back a lost arm if it gets hurt on a coral reef!',
        cardBg: 'bg-yellow-50',
        borderColor: 'border-yellow-300',
        textColor: 'text-yellow-900'
      },
      {
        id: 'penguin',
        name: 'Penguin',
        plural: 'penguins',
        emoji: '🐧',
        sound: 'Waddle waddle!',
        fact: 'Penguins slide across icy ocean snow on their tummies like sleds!',
        cardBg: 'bg-blue-50',
        borderColor: 'border-blue-300',
        textColor: 'text-blue-900'
      }
    ]
  },
  jungle: {
    id: 'jungle',
    title: 'Rainforest Jungle',
    icon: '🌴',
    description: 'Venture into the lush canopy with colorful parrots, cuddly pandas, and playful frogs!',
    themeBg: 'bg-teal-100 text-teal-900 border-teal-300',
    badgeBg: 'bg-teal-600 text-white',
    cardBackPattern: 'bg-gradient-to-br from-teal-400 to-emerald-500 border-teal-600',
    animals: [
      {
        id: 'parrot',
        name: 'Parrot',
        plural: 'parrots',
        emoji: '🦜',
        sound: 'Squawk squawk!',
        fact: 'Parrots can mimic human words and sing playful tropical tunes!',
        cardBg: 'bg-red-50',
        borderColor: 'border-red-300',
        textColor: 'text-red-900'
      },
      {
        id: 'crocodile',
        name: 'Crocodile',
        plural: 'crocodiles',
        emoji: '🐊',
        sound: 'Snap chomp!',
        fact: 'Crocodiles can hold their breath underwater for more than an hour!',
        cardBg: 'bg-emerald-50',
        borderColor: 'border-emerald-300',
        textColor: 'text-emerald-950'
      },
      {
        id: 'panda',
        name: 'Giant Panda',
        plural: 'pandas',
        emoji: '🐼',
        sound: 'Chomp chomp!',
        fact: 'Giant pandas spend up to twelve hours a day munching sweet green bamboo!',
        cardBg: 'bg-slate-50',
        borderColor: 'border-slate-300',
        textColor: 'text-slate-900'
      },
      {
        id: 'gorilla',
        name: 'Gorilla',
        plural: 'gorillas',
        emoji: '🦍',
        sound: 'Thump thump!',
        fact: 'Gorillas build cozy fresh leaf nests every single night to sleep in!',
        cardBg: 'bg-stone-50',
        borderColor: 'border-stone-300',
        textColor: 'text-stone-900'
      },
      {
        id: 'sloth',
        name: 'Sloth',
        plural: 'sloths',
        emoji: '🦥',
        sound: 'Yaaawn...',
        fact: 'Sloths move so slowly and gently that green moss can grow on their fur!',
        cardBg: 'bg-amber-50',
        borderColor: 'border-amber-300',
        textColor: 'text-amber-950'
      },
      {
        id: 'frog',
        name: 'Tree Frog',
        plural: 'tree frogs',
        emoji: '🐸',
        sound: 'Ribbit ribbit!',
        fact: 'Tree frogs have sticky suction pads on their toes to climb slippery leaves!',
        cardBg: 'bg-emerald-50',
        borderColor: 'border-emerald-300',
        textColor: 'text-emerald-900'
      },
      {
        id: 'toucan',
        name: 'Toucan',
        plural: 'toucans',
        emoji: '🦤',
        sound: 'Croak croak!',
        fact: 'A toucan’s giant bill is surprisingly light and made of honeycombed bone!',
        cardBg: 'bg-yellow-50',
        borderColor: 'border-yellow-300',
        textColor: 'text-yellow-950'
      },
      {
        id: 'chameleon',
        name: 'Chameleon',
        plural: 'chameleons',
        emoji: '🦎',
        sound: 'Zap flick!',
        fact: 'Chameleons can look in two different directions at the exact same time!',
        cardBg: 'bg-green-50',
        borderColor: 'border-green-300',
        textColor: 'text-green-900'
      },
      {
        id: 'leopard',
        name: 'Leopard',
        plural: 'leopards',
        emoji: '🐆',
        sound: 'Growl purr!',
        fact: 'Leopards are super strong climbers that can pull branches up high into trees!',
        cardBg: 'bg-amber-50',
        borderColor: 'border-amber-300',
        textColor: 'text-amber-900'
      },
      {
        id: 'snake',
        name: 'Jungle Snake',
        plural: 'snakes',
        emoji: '🐍',
        sound: 'Hiss hiss!',
        fact: 'Snakes smell the fresh jungle breeze using their flicking tongues!',
        cardBg: 'bg-lime-50',
        borderColor: 'border-lime-300',
        textColor: 'text-lime-950'
      },
      {
        id: 'jaguar',
        name: 'Jaguar',
        plural: 'jaguars',
        emoji: '🐆',
        sound: 'Roaaar!',
        fact: 'Jaguars have rosette spots with tiny dots in the center for jungle camouflage!',
        cardBg: 'bg-orange-50',
        borderColor: 'border-orange-300',
        textColor: 'text-orange-950'
      },
      {
        id: 'koala',
        name: 'Koala',
        plural: 'koalas',
        emoji: '🐨',
        sound: 'Snore snore...',
        fact: 'Koalas love hugging eucalyptus trees and snoozing up to 20 hours a day!',
        cardBg: 'bg-zinc-50',
        borderColor: 'border-zinc-300',
        textColor: 'text-zinc-800'
      }
    ]
  }
};
