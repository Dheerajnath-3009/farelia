// Builds small crosswords on the phone from a list of words and clues. No two are likely to be the same.
const LIST = `
APPLE|Newton watched one fall
ACORN|An oak starts as one
ANGLE|Ninety degrees, for example
ANT|Small worker with six legs
APRON|You wear it to cook
ARROW|It leaves the bow
ATLAS|A book of maps
AUTUMN|When leaves turn
AWAKE|Not sleeping
BAKER|Up early making bread
BALCONY|Outdoor space, upstairs
BANANA|It comes with its own wrapper
BASIL|Leaf on a margherita pizza
BEE|It makes honey
BELL|It rings
BIRD|Anything with feathers
BLANKET|What you hide under on cold mornings
BOAT|It floats and you row it
BOOK|It has a spine but no bones
BREAD|Toast, before
BREEZE|A light wind
BRIDGE|A way over the river
BRUSH|Tool for hair, teeth or paint
BUTTER|It melts on toast
CACTUS|Desert plant best not hugged
CAKE|Birthday centrepiece
CAMEL|It carries its own hump
CAMERA|It takes pictures
CANDLE|It shrinks as it glows
CARPET|Aladdin flew on one
CASTLE|Kings, queens and rooks belong here
CAT|It has nine lives, they say
CEILING|Look straight up indoors
CELLO|Bigger than a viola, smaller than a double bass
CHAIR|Four legs and a back
CHEESE|What you say for a photo
CHERRY|Small red fruit, often in pairs
CHESS|Game that ends with mate
CIRCLE|Shape with no corners
CLOCK|It has hands and a face
CLOUD|It may bring rain
COFFEE|Morning drink, for many
COMET|Visitor from space with a tail
COMPASS|It always points north
COOKIE|A biscuit, in America
CORAL|Reef builder
COTTON|Soft plant that becomes shirts
CRAB|It walks sideways
CRAYON|Wax for colouring in
CROWN|Royal headwear
CURRY|Spiced dish with rice or bread
DAISY|He loves me, he loves me not
DANCE|Move to the music
DESERT|Very dry place
DIARY|Private book, one page a day
DOLPHIN|Clever sea animal that is not a fish
DOOR|Knock on it
DRAGON|It breathes fire in stories
DREAM|Film your brain shows at night
DRUM|You hit it to make music
DUCK|It quacks
EAGLE|Large bird with sharp eyes
EAR|Van Gogh lost part of one
EARTH|Third planet from the sun
ECHO|A sound that comes back
EGG|Breakfast in a shell
ELBOW|Joint in the middle of the arm
ELEPHANT|It has a trunk and never packs
EMERALD|Green gemstone
ENGINE|It makes the car go
ENVELOPE|A letter travels in it
FAIRY|She pays for teeth
FEATHER|It helps a bird fly
FERN|Leafy plant with no flowers
FIRE|It needs air, heat and fuel
FLAG|Every country has one
FLUTE|Wind instrument held sideways
FOG|Cloud at ground level
FOREST|More trees than you can count
FORK|It goes on the left of the plate
FOX|Red, clever, bushy tail
FROG|A tadpole, later
GARDEN|Where flowers and weeds argue
GARLIC|Vampires avoid it
GHOST|It says boo
GINGER|Spicy root for tea
GIRAFFE|Tallest animal alive
GLASS|Windows are made of it
GLOVE|It has five fingers and no bones
GOLD|First prize metal
GRAPE|A raisin, once
GRASS|It needs mowing
GUITAR|It usually has six strings
HAMMER|Tool for nails
HARBOUR|Where boats rest
HAT|It sits on your head
HEART|It beats all day
HEDGEHOG|Small animal covered in spines
HONEY|Bees make it
HORSE|It gallops
HOTEL|Your bed on holiday
ICE|Water, when very cold
IGLOO|House of snow
INK|A pen runs on it
IRON|It gets creases out of shirts
ISLAND|Land with water all around
IVORY|Elephant tusk material
JACKET|Light coat
JAM|Fruit you spread on toast
JAR|Pickles live in it
JELLY|It wobbles on the plate
JEWEL|Precious stone
JIGSAW|Puzzle in many pieces
JUDGE|In charge of a court
KETTLE|It whistles or clicks when the water boils
KEY|It opens the lock
KITE|It flies on a string
KNEE|Joint in the middle of the leg
KNIFE|Sharp thing in the kitchen drawer
KNOT|Shoelaces need one
LADDER|Climb it, but not under it
LAMP|It lights up the desk
LEAF|It falls in autumn
LEMON|Sour yellow fruit
LETTER|Written message, or one of twenty-six
LIBRARY|Borrow books here, quietly
LIGHT|It travels faster than anything
LION|It sleeps most of the day but still gets called king
LOTUS|Flower that rises from muddy water
MANGO|King of summer fruit in India
MAP|You unfold it when lost
MARBLE|The Taj Mahal is made of it
MARKET|Stalls, bargains and vegetables
MELON|Large juicy fruit
MILK|It goes into tea
MIRROR|It shows you yourself
MONKEY|It loves to climb and steal snacks
MOON|It changes shape all month
MOTH|It cannot resist a lamp
MOUNTAIN|Everest is one
MOUSE|It likes cheese, in cartoons
MUSEUM|Old things behind glass
MUSIC|Notes in a good order
NEEDLE|Hard to find in a haystack
NEST|A bird builds it
NIGHT|When the stars come out
NOODLE|Long, slippery and hard to eat politely
NOSE|It smells
NOTE|One sound in a tune
NOVEL|A long made-up story
OCEAN|The Pacific, for one
OCTOPUS|It has three hearts and eight arms
OLIVE|Small fruit pressed for oil
ONION|It makes cooks cry
ORANGE|Fruit and colour with one name
ORBIT|Path around a planet
OTTER|Furry swimmer that may hold hands while it floats
OVEN|Cakes rise in it
OWL|It hoots at night
PAINT|It dries while you watch
PANDA|Black and white bamboo fan
PAPER|Scissors beat it
PARROT|Bird that talks back
PASTA|Spaghetti and penne
PEACOCK|India’s national bird
PEAR|Green fruit, narrow at the top
PEARL|An oyster may hold one
PEN|Mightier than the sword
PENCIL|It comes with an eraser, if you are lucky
PENGUIN|Bird in a dinner jacket
PEPPER|Salt’s partner
PIANO|Eighty-eight keys
PICNIC|Lunch on a blanket
PILLOW|Your head rests on it
PIRATE|He wants the treasure
PIZZA|Round, sliced, delivered
PLANET|Mars or Venus
POCKET|Coins hide in it
POEM|It may rhyme
POND|Small home for ducks
POTATO|Chips begin as one
PUZZLE|You are doing one now
QUEEN|Strongest piece in chess
QUILT|Bed cover sewn from patches
RABBIT|It has long ears and hops
RADIO|Music and talk with no screen
RAIN|Umbrella weather
RAINBOW|Seven colours after a shower
RICE|Biryani needs it
RING|It goes on a finger
RIVER|It runs to the sea
ROBOT|Machine that may do your chores
ROCKET|It goes to space
ROOF|Top of the house
ROSE|Flower with thorns
RUBY|Red gemstone
SAIL|It catches the wind
SALT|The sea is full of it
SAND|A beach is made of it
SCARF|It keeps your neck warm
SEA|Waves, salt and fish
SEED|Plant it and wait
SHADOW|It follows you in the sun
SHARK|A fish with many rows of teeth
SHEEP|Count them to fall asleep
SHELL|A snail’s home
SHOE|It has a tongue and a sole
SILK|Cloth made by worms
SILVER|Second prize metal
SKY|It is blue, on a good day
SNAIL|Slow, with a house on its back
SNOW|It falls quietly and turns everything white
SOAP|It is slippery when wet
SOCK|The dryer always eats one
SOFA|Best place for a film
SOUP|Eat it with a spoon
SPIDER|It spins a web
SPOON|Stir with it
SPRING|Season of blossoms
STAR|Twinkle, twinkle
STONE|It rolls and gathers no moss
STORM|Thunder and lightning
STORY|Once upon a time
SUGAR|It makes things sweet
SUMMER|Mango season
SUN|Our nearest star
SWAN|An ugly duckling, later
SWING|It goes back and forth in the park
TABLE|Dinner is on it
TAXI|A car you hail
TEA|Drink made from leaves
TEMPLE|Take your shoes off before you enter
TENT|A house you can fold
TIGER|A big cat with stripes
TOAST|Bread, twice cooked
TOMATO|Fruit pretending to be a vegetable
TORTOISE|He beat the hare
TOWEL|You need it after a swim
TRAIN|It runs on rails
TREE|It has bark but no bite
TULIP|Dutch spring flower
TUNNEL|A way through the hill
TURTLE|It carries its shell through the sea
UMBRELLA|You open it when it rains
UNCLE|Your father’s brother
UNICORN|A horse with one horn
VASE|Flowers stand in it
VIOLET|Last colour of the rainbow
VIOLIN|Small, with four strings and a bow
VOLCANO|A mountain with a temper
WAFFLE|Breakfast with little squares
WALL|Humpty Dumpty sat on one
WATCH|A clock for your wrist
WATER|Two parts hydrogen, one part oxygen
WAVE|Surfers wait for a good one
WHALE|It sings and it is enormous
WHEEL|It goes round and round
WINDOW|A bus seat worth fighting for
WINTER|Coldest season
WOLF|It howls at the moon
WOOL|A sheep’s coat
YARN|A knitter’s ball
YOGA|Downward dog and tree pose
YOLK|Yellow part of an egg
ZEBRA|A horse in striped pyjamas
ZERO|One less than one
ZIP|It closes your jacket
`.trim().split('\n').map(l => l.split('|'));
export const CLUES = Object.fromEntries(LIST);
export const SIZE = 9;

const mix = (a, rnd) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Where could this word go? It must cross what is there and may not touch anything else.
const fits = (g, w, x, y, d) => {
  const dx = d ? 0 : 1, dy = d ? 1 : 0, at = (a, b) => a < 0 || b < 0 || a >= SIZE || b >= SIZE ? '' : g[b * SIZE + a];
  if (x + dx * (w.length - 1) >= SIZE || y + dy * (w.length - 1) >= SIZE || at(x - dx, y - dy) || at(x + dx * w.length, y + dy * w.length)) return -1;
  let cross = 0;
  for (let i = 0; i < w.length; i++) {
    const a = x + dx * i, b = y + dy * i, c = at(a, b);
    if (c) { if (c !== w[i]) return -1; cross++; } else if (at(a + dy, b + dx) || at(a - dy, b - dx)) return -1;
  }
  return cross === w.length ? -1 : cross;
};
const attempt = (rnd, avoid) => {
  const g = Array(SIZE * SIZE).fill(''), put = [], pool = mix(LIST.map(l => l[0]).filter(w => w.length <= SIZE && !avoid.has(w)), rnd);
  const lay = (w, x, y, d) => { for (let i = 0; i < w.length; i++) g[(y + (d ? i : 0)) * SIZE + x + (d ? 0 : i)] = w[i]; put.push({ w, x, y, d }); };
  const first = pool.find(w => w.length > 5 && w.length < 9);
  lay(first, Math.floor((SIZE - first.length) / 2), 4, 0);
  for (let round = 0; round < 2; round++) for (const w of pool) {
    if (put.length >= 11) break;
    if (put.some(p => p.w === w)) continue;
    let best = null;
    for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) for (const d of [0, 1]) { const n = fits(g, w, x, y, d); if (n > 0) { const s = n * 10 + w.length + rnd() * 6; if (!best || s > best.s) best = { s, x, y, d, n }; } }
    // A word that crosses twice is worth more, so the first ones placed are choosy.
    if (best && (best.n > 1 || put.length < 7 || round)) lay(w, best.x, best.y, best.d);
  }
  return put;
};
const runs = put => put.reduce((n, p) => n + p.w.length, 0);
// avoid: words used lately.
export const build = (rnd = Math.random, avoid = []) => {
  let best = [], no = new Set(avoid);
  for (let i = 0; i < 12; i++) { const p = attempt(rnd, no), s = l => l.length * 4 + runs(l); if (s(p) > s(best)) best = p; }
  const x0 = Math.min(...best.map(p => p.x)), y0 = Math.min(...best.map(p => p.y));
  return best.map(p => ({ ...p, x: p.x - x0, y: p.y - y0 }));
};
// Everything the screen needs, worked out from the list of placed words. null if the list makes no sense.
export const lay = put => {
  if (!Array.isArray(put) || !put.length || put.length > 14) return null;
  const cells = new Map(), W = Math.max(...put.map(p => p.x + (p.d ? 1 : p.w?.length || 99))), H = Math.max(...put.map(p => p.y + (p.d ? p.w?.length || 99 : 1)));
  if (!(W <= SIZE && H <= SIZE)) return null;
  for (const p of put) {
    if (!CLUES[p.w] || ![p.x, p.y].every(n => Number.isInteger(n) && n >= 0)) return null;
    for (let i = 0; i < p.w.length; i++) { const k = (p.y + (p.d ? i : 0)) * W + p.x + (p.d ? 0 : i); if (cells.has(k) && cells.get(k) !== p.w[i]) return null; cells.set(k, p.w[i]); }
  }
  const starts = [...new Set(put.map(p => p.y * W + p.x))].sort((a, b) => a - b), num = new Map(starts.map((k, i) => [k, i + 1]));
  const words = put.map(p => ({ ...p, d: p.d ? 1 : 0, n: num.get(p.y * W + p.x), clue: CLUES[p.w], at: [...p.w].map((_, i) => (p.y + (p.d ? i : 0)) * W + p.x + (p.d ? 0 : i)) })).sort((a, b) => a.d - b.d || a.n - b.n);
  return { W, H, cells, num, words };
};
