export type AnimalId =
  // Existing 18
  | 'giraffe'
  | 'elephant'
  | 'penguin'
  | 'lion'
  | 'frog'
  | 'duck'
  | 'monkey'
  | 'cow'
  | 'dog'
  | 'cat'
  | 'rabbit'
  | 'pig'
  | 'owl'
  | 'turtle'
  | 'bee'
  | 'whale'
  | 'bear'
  | 'kangaroo'
  // New 18
  | 'sheep'
  | 'horse'
  | 'zebra'
  | 'hippo'
  | 'koala'
  | 'parrot'
  | 'dolphin'
  | 'octopus'
  | 'crab'
  | 'shark'
  | 'seahorse'
  | 'fox'
  | 'deer'
  | 'squirrel'
  | 'hedgehog'
  | 'panda'
  | 'polar_bear'
  | 'raccoon';

export type HabitatId = 'all' | 'farm' | 'safari' | 'ocean' | 'forest';
export type AnimalHabitat = Exclude<HabitatId, 'all'>;
export type DifficultyId = 'easy' | 'medium' | 'hard';

export interface HabitatMeta {
  id: HabitatId;
  label: string;
  emoji: string;
  desc: string;
}

export const HABITATS: HabitatMeta[] = [
  { id: 'all', label: 'All Habitats', emoji: '🌍', desc: 'All 36 animals mixed' },
  { id: 'farm', label: 'Farm & Yard', emoji: '🚜', desc: '9 farm & pet friends' },
  { id: 'safari', label: 'Safari & Jungle', emoji: '🌿', desc: '9 wild explorers' },
  { id: 'ocean', label: 'Ocean & Pond', emoji: '🌊', desc: '9 splashy swimmers' },
  { id: 'forest', label: 'Forest & Cold', emoji: '🌲', desc: '9 woodland & snow pals' }
];

export interface DifficultyConfig {
  id: DifficultyId;
  label: string;
  choiceCount: 4 | 6;
  sameHabitatDistractors: boolean;
  useHardClues: boolean;
  shortDesc: string;
}

export const DIFFICULTY_CONFIG: Record<DifficultyId, DifficultyConfig> = {
  easy: {
    id: 'easy',
    label: 'Easy',
    choiceCount: 4,
    sameHabitatDistractors: false,
    useHardClues: false,
    shortDesc: '4 mixed choices · Friendly clues'
  },
  medium: {
    id: 'medium',
    label: 'Medium',
    choiceCount: 4,
    sameHabitatDistractors: true,
    useHardClues: false,
    shortDesc: '4 habitat look-alikes · +3/+2/+1 pts'
  },
  hard: {
    id: 'hard',
    label: 'Hard',
    choiceCount: 6,
    sameHabitatDistractors: true,
    useHardClues: true,
    shortDesc: '6 habitat choices · Mystery clues'
  }
};

export interface GuessAnimalItem {
  id: AnimalId;
  name: string;
  habitat: AnimalHabitat;
  clues: [string, string, string];
  hardClues: [string, string, string];
  fact: string;
  soundCue: string;
  cardBg: string;
  borderColor: string;
  accentBg: string;
}

export const USED_ANIMALS_STORAGE_KEY = 'tinytots_guess_animal_used_v2';

export const GUESS_ANIMALS: GuessAnimalItem[] = [
  // =====================
  // FARM & BACKYARD (9)
  // =====================
  {
    id: 'cow',
    name: 'Cow',
    habitat: 'farm',
    clues: [
      'I live on a farm and eat green grass.',
      'I often have black and white spots.',
      'I give milk and say moo!'
    ],
    hardClues: [
      'I spend lots of my sunny day grazing in a grassy field.',
      'I am a big gentle herd animal with four legs and hooves.',
      'People drink the fresh white milk I make!'
    ],
    fact: 'Cows are very friendly animals and like to make best friends with other cows in the herd!',
    soundCue: 'Moooo!',
    cardBg: 'bg-slate-50',
    borderColor: 'border-slate-300',
    accentBg: 'bg-slate-100'
  },
  {
    id: 'pig',
    name: 'Pig',
    habitat: 'farm',
    clues: [
      'I am pink and live on a farm.',
      'I have a round nose and a curly tail.',
      'I say oink, oink!'
    ],
    hardClues: [
      'I am a clever farm animal that loves cool shade on warm days.',
      'I like rolling around in squishy mud puddles.',
      'My wiggly tail curls right up like a tiny spring!'
    ],
    fact: 'Pigs love rolling in cool mud to stay comfy on hot sunny days — it works like sunscreen!',
    soundCue: 'Oink, oink!',
    cardBg: 'bg-rose-50',
    borderColor: 'border-pink-300',
    accentBg: 'bg-pink-100'
  },
  {
    id: 'duck',
    name: 'Duck',
    habitat: 'farm',
    clues: [
      'I have soft feathers and a flat orange beak.',
      'I love to swim and splash in ponds.',
      'I say quack, quack!'
    ],
    hardClues: [
      'I am happiest when there is a calm pond nearby.',
      'My flat webbed feet work like paddles underwater.',
      'I bob my tail up and waddle on dry land!'
    ],
    fact: 'Ducks have special waterproof feathers that keep them dry even when they dive underwater!',
    soundCue: 'Quack, quack!',
    cardBg: 'bg-yellow-50',
    borderColor: 'border-yellow-300',
    accentBg: 'bg-yellow-100'
  },
  {
    id: 'dog',
    name: 'Dog',
    habitat: 'farm',
    clues: [
      'I am a friendly pet who loves to play.',
      'I wag my tail when I am happy.',
      'I say woof, woof!'
    ],
    hardClues: [
      'I love going on walks and greeting my family at the door.',
      'I have a super strong nose that can sniff out hidden treats.',
      'I chase balls and happily fetch them back to you!'
    ],
    fact: 'Dogs have an amazing sense of smell — thousands of times stronger than ours!',
    soundCue: 'Woof, woof!',
    cardBg: 'bg-orange-50',
    borderColor: 'border-orange-300',
    accentBg: 'bg-orange-100'
  },
  {
    id: 'cat',
    name: 'Cat',
    habitat: 'farm',
    clues: [
      'I am a soft, furry pet with pointy ears.',
      'I purr loudly when you pet me.',
      'I say meow!'
    ],
    hardClues: [
      'I love curling up in a sunny window for a cozy afternoon nap.',
      'I clean my own soft coat and land gently on my padded paws.',
      'I make a soft rumbling purr when I feel happy!'
    ],
    fact: 'Cats use their long whiskers to feel what is around them, even in the dark!',
    soundCue: 'Meow!',
    cardBg: 'bg-rose-50',
    borderColor: 'border-rose-300',
    accentBg: 'bg-rose-100'
  },
  {
    id: 'rabbit',
    name: 'Rabbit',
    habitat: 'farm',
    clues: [
      'I have two very long ears.',
      'I have a fluffy round tail and love to hop.',
      'I love munching on crunchy carrots!'
    ],
    hardClues: [
      'I nibble on crisp garden greens and soft clover.',
      'I stay super quiet and twitch my pink nose when I listen.',
      'My strong back feet launch me in bouncy little hops!'
    ],
    fact: 'When rabbits feel super happy, they do a joyful little jump and twist in the air!',
    soundCue: 'Hop, hop!',
    cardBg: 'bg-pink-50',
    borderColor: 'border-pink-300',
    accentBg: 'bg-pink-100'
  },
  {
    id: 'bee',
    name: 'Bee',
    habitat: 'farm',
    clues: [
      'I am a tiny flying bug with yellow and black stripes.',
      'I visit colorful flowers all day.',
      'I make sweet honey and go buzz!'
    ],
    hardClues: [
      'I am very small, busy, and live in a big bustling home.',
      'I carry yellow pollen dust from blossom to blossom.',
      'I do a wiggle dance to help my friends find golden honey!'
    ],
    fact: 'Bees do a little wiggle dance to tell their friends where to find the best flowers!',
    soundCue: 'Bzzzz!',
    cardBg: 'bg-yellow-50',
    borderColor: 'border-amber-300',
    accentBg: 'bg-yellow-100'
  },
  {
    id: 'sheep',
    name: 'Sheep',
    habitat: 'farm',
    clues: [
      'I live on a farm in a big group called a flock.',
      'I wear a thick, fluffy white coat.',
      'I say baa, baa!'
    ],
    hardClues: [
      'I munch sweet grass on rolling green hillsides with my friends.',
      'My thick cozy coat keeps me warm even in chilly wind.',
      'Farmers gently trim my puffy wool to make soft sweaters!'
    ],
    fact: 'A sheep’s fluffy wool coat never stops growing, so it gets a cool haircut every spring!',
    soundCue: 'Baa, baa!',
    cardBg: 'bg-slate-50',
    borderColor: 'border-slate-300',
    accentBg: 'bg-slate-100'
  },
  {
    id: 'horse',
    name: 'Horse',
    habitat: 'farm',
    clues: [
      'I am tall, fast, and love to gallop.',
      'I have a long silky tail and mane.',
      'I say neigh, neigh!'
    ],
    hardClues: [
      'I eat hay and apples and live in a cozy barn or meadow.',
      'I wear special curved shoes to protect my hard hooves.',
      'I love running across wide open fields at full gallop!'
    ],
    fact: 'Horses can sleep standing right up on their feet, and they only need a short nap each day!',
    soundCue: 'Neigh!',
    cardBg: 'bg-amber-50',
    borderColor: 'border-amber-300',
    accentBg: 'bg-amber-100'
  },

  // =====================
  // SAFARI & JUNGLE (9)
  // =====================
  {
    id: 'giraffe',
    name: 'Giraffe',
    habitat: 'safari',
    clues: [
      'I am a very tall animal.',
      'I have a very long neck.',
      'I have brown spots.'
    ],
    hardClues: [
      'I wander across warm sunny grasslands looking for leafy snacks.',
      'I reach way higher than almost any other land animal.',
      'My pattern of brown patches looks like puzzle pieces!'
    ],
    fact: 'Giraffes use their super long tongues to grab yummy leaves from the tops of tall trees!',
    soundCue: 'Munch, munch!',
    cardBg: 'bg-amber-50',
    borderColor: 'border-amber-300',
    accentBg: 'bg-amber-100'
  },
  {
    id: 'elephant',
    name: 'Elephant',
    habitat: 'safari',
    clues: [
      'I am a very big animal.',
      'I have large ears.',
      'I have a long trunk.'
    ],
    hardClues: [
      'I walk softly in a close family group led by a wise grandma.',
      'I flap myself to stay cool and spray water for a dusty bath.',
      'I pick up snacks and sip water with my amazing long nose!'
    ],
    fact: 'Elephants use their long trunks like a nose, a straw for drinking water, and a hand for picking up snacks!',
    soundCue: 'Pawoo!',
    cardBg: 'bg-sky-50',
    borderColor: 'border-sky-300',
    accentBg: 'bg-sky-100'
  },
  {
    id: 'lion',
    name: 'Lion',
    habitat: 'safari',
    clues: [
      'I am a big wild cat.',
      'I have a fluffy furry mane around my head.',
      'I make a loud roar!'
    ],
    hardClues: [
      'I rest in the shade for most of the warm afternoon.',
      'I live with a big family group called a pride.',
      'My mighty voice can be heard miles across the savanna!'
    ],
    fact: 'Lions love to take long, cozy naps in the warm sunshine — sometimes for 18 hours a day!',
    soundCue: 'Roar!',
    cardBg: 'bg-orange-50',
    borderColor: 'border-orange-300',
    accentBg: 'bg-orange-100'
  },
  {
    id: 'monkey',
    name: 'Monkey',
    habitat: 'safari',
    clues: [
      'I live in trees and love to climb.',
      'I have a long curly tail.',
      'I love eating sweet bananas!'
    ],
    hardClues: [
      'I am noisy, playful, and love chattering with my friends.',
      'I spend my days leaping high above the jungle floor.',
      'I peel sweet yellow fruit and swing from leafy branches!'
    ],
    fact: 'Some monkeys can swing from branch to branch using their tails like a fifth hand!',
    soundCue: 'Ooh ooh aah aah!',
    cardBg: 'bg-amber-50',
    borderColor: 'border-amber-400',
    accentBg: 'bg-amber-100'
  },
  {
    id: 'kangaroo',
    name: 'Kangaroo',
    habitat: 'safari',
    clues: [
      'I have strong back legs and jump high!',
      'I carry my baby safely in a tummy pouch.',
      'I hop, hop, hop across the grass!'
    ],
    hardClues: [
      'I live in sunny open grasslands far down south.',
      'My thick heavy tail helps me balance when I stand still.',
      'My tiny baby rides cozy inside a soft front pocket!'
    ],
    fact: 'A baby kangaroo is called a joey, and when it is born it is as tiny as a jellybean!',
    soundCue: 'Boing, boing!',
    cardBg: 'bg-orange-50',
    borderColor: 'border-orange-300',
    accentBg: 'bg-orange-100'
  },
  {
    id: 'zebra',
    name: 'Zebra',
    habitat: 'safari',
    clues: [
      'I look a lot like a wild pony or horse.',
      'I have black and white stripes all over.',
      'I run fast in a herd across the savanna!'
    ],
    hardClues: [
      'I love munching dry grass beside other big savanna grazers.',
      'My bold coat pattern helps confuse hungry predators.',
      'No two of us ever have the exact same stripe pattern!'
    ],
    fact: 'Every zebra’s stripes are as special and one-of-a-kind as a human fingerprint!',
    soundCue: 'Bark, bark!',
    cardBg: 'bg-slate-50',
    borderColor: 'border-slate-300',
    accentBg: 'bg-slate-100'
  },
  {
    id: 'hippo',
    name: 'Hippo',
    habitat: 'safari',
    clues: [
      'I am huge, round, and have smooth gray-purple skin.',
      'I spend all day cooling off in muddy rivers.',
      'I open my giant mouth in a super big yawn!'
    ],
    hardClues: [
      'I come out of the water at night to snack on grass.',
      'My eyes and ears sit high up so I can peek above water.',
      'Even though I look chunky, I hold my breath and sink to walk underwater!'
    ],
    fact: 'Hippos don’t really swim — they actually walk and bounce along the bottom of rivers!',
    soundCue: 'Grumble, splash!',
    cardBg: 'bg-purple-50',
    borderColor: 'border-purple-300',
    accentBg: 'bg-purple-100'
  },
  {
    id: 'koala',
    name: 'Koala',
    habitat: 'safari',
    clues: [
      'I am soft, gray, and have big fluffy ears.',
      'I hug tree branches and take very long naps.',
      'I love munching on eucalyptus leaves!'
    ],
    hardClues: [
      'I am a quiet tree-dweller that almost never comes down to the ground.',
      'I sleep up to 20 hours a day tucked safely in a fork of branches.',
      'My round dark nose helps me sniff out the tastiest leaves!'
    ],
    fact: 'Koalas sleep almost all day long because their leafy snacks take lots of energy to digest!',
    soundCue: 'Snore, snore!',
    cardBg: 'bg-slate-50',
    borderColor: 'border-slate-300',
    accentBg: 'bg-slate-100'
  },
  {
    id: 'parrot',
    name: 'Parrot',
    habitat: 'safari',
    clues: [
      'I am a bright colorful jungle bird.',
      'I have a curved beak for cracking nuts.',
      'I love to squawk and copy silly words!'
    ],
    hardClues: [
      'I nest high in rainforest treetops with a noisy flock.',
      'My rainbow feathers stand out in the sunny green canopy.',
      'If you say hello to me, I might say hello right back!'
    ],
    fact: 'Parrots use their strong feet like hands to hold snacks while they eat!',
    soundCue: 'Squawk! Hello!',
    cardBg: 'bg-rose-50',
    borderColor: 'border-rose-300',
    accentBg: 'bg-rose-100'
  },

  // =====================
  // OCEAN & POND (9)
  // =====================
  {
    id: 'whale',
    name: 'Whale',
    habitat: 'ocean',
    clues: [
      'I am the biggest animal in the ocean.',
      'I swim deep in the blue sea.',
      'I blow a tall water spout from my top!'
    ],
    hardClues: [
      'I travel thousands of miles across wide open oceans.',
      'I breathe air even though I spend my whole life underwater.',
      'I sing deep gentle songs and puff a misty fountain up top!'
    ],
    fact: 'Whales sing underwater songs that can travel for miles across the ocean!',
    soundCue: 'Splashhh!',
    cardBg: 'bg-blue-50',
    borderColor: 'border-blue-300',
    accentBg: 'bg-blue-100'
  },
  {
    id: 'penguin',
    name: 'Penguin',
    habitat: 'ocean',
    clues: [
      'I am a bird, but I cannot fly.',
      'I am a good swimmer.',
      'I live in very cold places.'
    ],
    hardClues: [
      'I huddle close with my friends when icy winds blow.',
      'I use my stiff flippers to zoom through chilly water.',
      'I slide on my snowy belly like a speedy sled!'
    ],
    fact: 'Penguins love to slide across the snow on their bellies like a sled!',
    soundCue: 'Squawk, squawk!',
    cardBg: 'bg-cyan-50',
    borderColor: 'border-cyan-300',
    accentBg: 'bg-cyan-100'
  },
  {
    id: 'turtle',
    name: 'Turtle',
    habitat: 'ocean',
    clues: [
      'I walk slowly and like sunny rocks.',
      'I carry my home right on my back.',
      'I can hide inside my hard shell!'
    ],
    hardClues: [
      'I love gliding peacefully through calm water or warming in the sun.',
      'I never have to move houses because mine comes everywhere.',
      'If I feel shy, I can tuck myself safely inside my bumpy armor!'
    ],
    fact: 'A turtle’s shell is part of its body and grows bigger right along with the turtle!',
    soundCue: 'Splash!',
    cardBg: 'bg-teal-50',
    borderColor: 'border-teal-300',
    accentBg: 'bg-teal-100'
  },
  {
    id: 'frog',
    name: 'Frog',
    habitat: 'ocean',
    clues: [
      'I am small and green.',
      'I like to hop near ponds and water.',
      'I say ribbit, ribbit!'
    ],
    hardClues: [
      'When I was a tiny baby, I swam with a wiggly tail.',
      'I love sitting on flat floating lily pads to catch bugs.',
      'After a warm rain, you can hear me singing by the pond!'
    ],
    fact: 'Frogs can leap super far using their strong back legs — more than 20 times their own size!',
    soundCue: 'Ribbit, ribbit!',
    cardBg: 'bg-emerald-50',
    borderColor: 'border-emerald-300',
    accentBg: 'bg-emerald-100'
  },
  {
    id: 'dolphin',
    name: 'Dolphin',
    habitat: 'ocean',
    clues: [
      'I am a smart, friendly ocean swimmer.',
      'I love to jump and spin over the waves.',
      'I click, whistle, and splash with friends!'
    ],
    hardClues: [
      'I travel in playful groups called pods and love to race boats.',
      'I breathe air through a tiny hole right on top of my head.',
      'I use clicks and echoes to find yummy fish underwater!'
    ],
    fact: 'Dolphins have their own special whistle name so their friends know who is calling!',
    soundCue: 'Click, whistle!',
    cardBg: 'bg-sky-50',
    borderColor: 'border-sky-300',
    accentBg: 'bg-sky-100'
  },
  {
    id: 'octopus',
    name: 'Octopus',
    habitat: 'ocean',
    clues: [
      'I live in the ocean and squeeze into cozy caves.',
      'I have eight squishy arms with suction cups.',
      'I can squirt a puff of ink to hide!'
    ],
    hardClues: [
      'I have no bones, so I can slip through super tiny spaces.',
      'I can change my skin color to blend right in with rocks.',
      'I have three hearts and count to eight with my wiggly arms!'
    ],
    fact: 'An octopus has three hearts and can change color faster than you can blink!',
    soundCue: 'Squish, splash!',
    cardBg: 'bg-purple-50',
    borderColor: 'border-purple-300',
    accentBg: 'bg-purple-100'
  },
  {
    id: 'crab',
    name: 'Crab',
    habitat: 'ocean',
    clues: [
      'I am red and love sandy beaches.',
      'I walk sideways across the sand!',
      'I have two snappy little claws.'
    ],
    hardClues: [
      'I hide under wet rocks and shells along the shore.',
      'Instead of marching forward, I scuttle left and right.',
      'My shiny hard coat protects me, and my front pincers grab snacks!'
    ],
    fact: 'Crabs walk sideways because their legs bend out to the sides!',
    soundCue: 'Snip, snap!',
    cardBg: 'bg-rose-50',
    borderColor: 'border-rose-300',
    accentBg: 'bg-rose-100'
  },
  {
    id: 'shark',
    name: 'Shark',
    habitat: 'ocean',
    clues: [
      'I am a fast ocean fish with a pointy top fin.',
      'I have lots of rows of sharp white teeth.',
      'I glide smoothly through the deep blue sea!'
    ],
    hardClues: [
      'I am an ancient swimmer that has lived in the sea longer than dinosaurs.',
      'My skeleton is bendy and light, not made of hard bone.',
      'Look for my triangular fin slicing quietly across the waves!'
    ],
    fact: 'When a shark loses a tooth, a brand-new one pops right in to take its place!',
    soundCue: 'Whoosh!',
    cardBg: 'bg-cyan-50',
    borderColor: 'border-cyan-300',
    accentBg: 'bg-cyan-100'
  },
  {
    id: 'seahorse',
    name: 'Seahorse',
    habitat: 'ocean',
    clues: [
      'I am a tiny ocean fish shaped like a pony.',
      'I have a curly tail to hold onto sea plants.',
      'I float upright and bob in the waves!'
    ],
    hardClues: [
      'I am a very slow swimmer who hides inside swaying green seaweed.',
      'My eyes can wiggle independently to look two ways at once!',
      'I anchor my spiral tail so currents don’t sweep me away.'
    ],
    fact: 'Seahorse dads carry the tiny baby eggs safely in a special front pouch until they hatch!',
    soundCue: 'Bubble, bubble!',
    cardBg: 'bg-amber-50',
    borderColor: 'border-amber-300',
    accentBg: 'bg-amber-100'
  },

  // =====================
  // FOREST & COLD (9)
  // =====================
  {
    id: 'owl',
    name: 'Owl',
    habitat: 'forest',
    clues: [
      'I am a bird with big round eyes.',
      'I stay awake at night when others sleep.',
      'I say hoot, hoot!'
    ],
    hardClues: [
      'I wait patiently in tall shadowy trees after sunset.',
      'My soft fringed feathers let me swoop without a sound.',
      'I can turn my head almost all the way backward to peek!'
    ],
    fact: 'Owls can turn their heads almost all the way around to look behind them!',
    soundCue: 'Hoot, hoot!',
    cardBg: 'bg-indigo-50',
    borderColor: 'border-indigo-300',
    accentBg: 'bg-indigo-100'
  },
  {
    id: 'bear',
    name: 'Bear',
    habitat: 'forest',
    clues: [
      'I am big, furry, and live in the forest.',
      'I love eating sweet berries and honey.',
      'I take a long cozy sleep all winter!'
    ],
    hardClues: [
      'I am one of the heaviest walkers strolling through the woods.',
      'I forage for roots, berries, and splashy river fish.',
      'When snowflakes arrive, I curl up in a snug den until spring!'
    ],
    fact: 'Bears have big paws that help them climb trees and catch fish in splashing rivers!',
    soundCue: 'Grrr!',
    cardBg: 'bg-amber-50',
    borderColor: 'border-amber-400',
    accentBg: 'bg-amber-100'
  },
  {
    id: 'fox',
    name: 'Fox',
    habitat: 'forest',
    clues: [
      'I have bright orange fur and pointy ears.',
      'I have a big fluffy white-tipped tail.',
      'I am clever and tip-toe quietly in the woods!'
    ],
    hardClues: [
      'I mostly come out to explore at sunrise and sunset.',
      'In chilly weather, I wrap my thick tail around my nose like a scarf.',
      'I leap high into snowbanks listening with my sharp ears!'
    ],
    fact: 'A fox uses its bushy tail like a cozy blanket to keep its nose warm in the snow!',
    soundCue: 'Yip, yip!',
    cardBg: 'bg-orange-50',
    borderColor: 'border-orange-300',
    accentBg: 'bg-orange-100'
  },
  {
    id: 'deer',
    name: 'Deer',
    habitat: 'forest',
    clues: [
      'I have gentle eyes and soft brown fur.',
      'I have tall branchy antlers on my head.',
      'I bound gracefully through the quiet forest!'
    ],
    hardClues: [
      'I am shy and listen carefully while nibbling tender twigs.',
      'My babies have soft pale spots that help them hide in grass.',
      'I can clear a tall fence in one smooth graceful leap!'
    ],
    fact: 'Baby deer, called fawns, wear dappled white spots that look like dappled sunshine on leaves!',
    soundCue: 'Step, step!',
    cardBg: 'bg-amber-50',
    borderColor: 'border-amber-300',
    accentBg: 'bg-amber-100'
  },
  {
    id: 'squirrel',
    name: 'Squirrel',
    habitat: 'forest',
    clues: [
      'I am tiny, zippy, and love climbing trees.',
      'I have a giant curved bushy tail.',
      'I hide acorns for winter snacks!'
    ],
    hardClues: [
      'I dart up and down tree trunks faster than you can catch me.',
      'I forget where I bury some of my snacks — and new trees grow there!',
      'I hold crunchy nuts in both tiny paws while I nibble.'
    ],
    fact: 'Squirrels help plant whole forests because they forget where they buried some of their acorns!',
    soundCue: 'Chatter, chatter!',
    cardBg: 'bg-orange-50',
    borderColor: 'border-orange-300',
    accentBg: 'bg-orange-100'
  },
  {
    id: 'hedgehog',
    name: 'Hedgehog',
    habitat: 'forest',
    clues: [
      'I am small, round, and have a cute pointy snout.',
      'I have soft prickly spines on my back.',
      'I curl up into a cozy little ball!'
    ],
    hardClues: [
      'I snuffle under fallen autumn leaves looking for crunchy bugs.',
      'I am mostly awake at night and sleep snugly during the day.',
      'When startled, I tuck my nose and paws into a spiky round shield!'
    ],
    fact: 'A hedgehog has around 5,000 tiny spines that work like a gentle shield when it rolls up!',
    soundCue: 'Snuffle, snuffle!',
    cardBg: 'bg-amber-50',
    borderColor: 'border-amber-300',
    accentBg: 'bg-amber-100'
  },
  {
    id: 'panda',
    name: 'Panda',
    habitat: 'forest',
    clues: [
      'I have fluffy black and white fur.',
      'I have cute dark patches around my eyes.',
      'I love munching crunchy green bamboo!'
    ],
    hardClues: [
      'I live in misty mountain forests filled with tall leafy stalks.',
      'I spend over half my day sitting down and crunching snacks.',
      'I am a gentle roly-poly bear who loves to tumble!'
    ],
    fact: 'Giant pandas eat bamboo for up to 12 hours every single day!',
    soundCue: 'Crunch, crunch!',
    cardBg: 'bg-emerald-50',
    borderColor: 'border-emerald-300',
    accentBg: 'bg-emerald-100'
  },
  {
    id: 'polar_bear',
    name: 'Polar Bear',
    habitat: 'forest',
    clues: [
      'I live way up north in the freezing snow.',
      'I have thick snowy-white fur to stay warm.',
      'I am a giant swimmer with huge paws!'
    ],
    hardClues: [
      'I feel right at home walking across frozen sparkling ice.',
      'My clear hollow hairs look white so I blend into winter drifts.',
      'I have big paddle-like paws for swimming in icy northern seas!'
    ],
    fact: 'Even though polar bears look snow-white, their skin underneath their fur is actually dark!',
    soundCue: 'Brrr, splash!',
    cardBg: 'bg-sky-50',
    borderColor: 'border-sky-300',
    accentBg: 'bg-sky-100'
  },
  {
    id: 'raccoon',
    name: 'Raccoon',
    habitat: 'forest',
    clues: [
      'I come out at night with a fluffy striped tail.',
      'I look like I am wearing a black eye mask!',
      'I love dipping my snacks in cool water!'
    ],
    hardClues: [
      'I am a clever nighttime explorer with super nimble fingers.',
      'I can open latches and feel around gently in shallow streams.',
      'People joke I wear a little bandit mask across my face!'
    ],
    fact: 'Raccoons have super sensitive paws that feel even better when they get wet!',
    soundCue: 'Rustle, rustle!',
    cardBg: 'bg-slate-50',
    borderColor: 'border-slate-300',
    accentBg: 'bg-slate-100'
  }
];

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getAnimalsForHabitat(habitat: HabitatId): GuessAnimalItem[] {
  if (habitat === 'all') return GUESS_ANIMALS;
  return GUESS_ANIMALS.filter(a => a.habitat === habitat);
}

export function getCluesForDifficulty(
  animal: GuessAnimalItem,
  difficulty: DifficultyId
): [string, string, string] {
  return DIFFICULTY_CONFIG[difficulty].useHardClues ? animal.hardClues : animal.clues;
}

export function getPointsForClue(cluesRevealed: number, difficulty: DifficultyId): number {
  if (difficulty === 'easy') {
    return cluesRevealed === 1 ? 2 : 1;
  }
  // Medium & Hard reward fewer clues with tiered points (+3 / +2 / +1)
  if (cluesRevealed === 1) return 3;
  if (cluesRevealed === 2) return 2;
  return 1;
}

export function loadUsedAnimalIds(): AnimalId[] {
  try {
    const raw = window.localStorage.getItem(USED_ANIMALS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set<string>(GUESS_ANIMALS.map(a => a.id));
    return parsed.filter((id): id is AnimalId => typeof id === 'string' && validIds.has(id));
  } catch {
    return [];
  }
}

export function saveUsedAnimalIds(ids: AnimalId[]): void {
  try {
    window.localStorage.setItem(USED_ANIMALS_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

/**
 * Picks 4 (Easy/Medium) or 6 (Hard) distinct animals for a round.
 * - Prioritizes unused animals in the selected habitat so animals don't repeat until exhausted.
 * - On Medium/Hard, pulls distractors from the SAME habitat for smarter look-alike guessing.
 */
export function buildRoundChoices(
  usedAnimalIds: AnimalId[],
  habitat: HabitatId = 'all',
  difficulty: DifficultyId = 'easy'
): {
  choices: GuessAnimalItem[];
  resetUsedPool: boolean;
} {
  const { choiceCount, sameHabitatDistractors } = DIFFICULTY_CONFIG[difficulty];
  const basePool = getAnimalsForHabitat(habitat);
  const usedSet = new Set(usedAnimalIds);

  let unusedInPool = basePool.filter(a => !usedSet.has(a.id));
  let resetUsedPool = false;

  if (unusedInPool.length === 0) {
    unusedInPool = [...basePool];
    resetUsedPool = true;
  }

  const shuffledUnused = shuffleArray(unusedInPool);
  const anchor = shuffledUnused[0];

  // Decide the distractor pool: same habitat for Medium/Hard, or basePool for Easy
  const distractorPool = sameHabitatDistractors
    ? GUESS_ANIMALS.filter(a => a.habitat === anchor.habitat)
    : basePool;

  // Prefer unused animals from the distractor pool first so the picker sees fresh choices
  const candidateUnused = shuffleArray(
    distractorPool.filter(a => a.id !== anchor.id && (resetUsedPool || !usedSet.has(a.id)))
  );
  const candidateAlreadyUsed = shuffleArray(
    distractorPool.filter(a => a.id !== anchor.id && !resetUsedPool && usedSet.has(a.id))
  );

  const selected: GuessAnimalItem[] = [anchor];
  for (const candidate of [...candidateUnused, ...candidateAlreadyUsed]) {
    if (selected.length >= choiceCount) break;
    selected.push(candidate);
  }

  return {
    choices: shuffleArray(selected),
    resetUsedPool
  };
}
