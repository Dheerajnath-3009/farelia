// Everything the "do it here" screens hand over: topics, riddles, problems, words, languages, short guides.
// Lists of text only. Facts, answers and code here were checked; please check anything you add.
const lines = s => s.trim().split('\n').map(l => l.trim()).filter(Boolean);
const pairs = s => lines(s).map(l => { const [t, d] = l.split(' | '); return { t, d }; });

/* ---------- topics and prompts ---------- */
const flowers = pairs(`
A sunflower facing away from you | Mostly petals and a very sturdy neck.
A frangipani | Five petals that overlap like a pinwheel, yellow in the middle.
A lotus on dark water | Paint the water first and leave the flower white.
A poppy in the wind | One big wobbly red shape. Add the dark centre last.
A hibiscus | The long middle part is the star. Give it room.
Three daisies in a glass | Paint the glass with almost no paint at all.
A cherry blossom branch | Start with the branch. Dab the flowers on with your fingertip if you like.
A rose from above | Begin with a tiny spiral and keep wrapping petals around it.
Lavender in a bunch | Lots of small purple dots, denser at the top.
A tulip that has opened too far | The last days of a tulip are its best ones.
Bougainvillea over a wall | The wall matters as much as the flowers.
A dandelion ready to blow away | Pale background, thin white lines, a few seeds escaping.
Marigolds in a pile | Work in oranges only and let the shadows be red.
A water lily and its leaves | Circles with one slice missing.
A cactus with one flower | The flower should look slightly surprised to be there.
An orchid | It has a face. Find it.
A hydrangea | One large round shape first, then a few petals here and there.
A flower that does not exist | You get to name it too.
A bunch of flowers wrapped in newspaper | Suggest the print with small grey lines.
A single leaf, very large | Fill the whole page with it.`);
const animals = pairs(`
A fox asleep | A curled comma with a tail.
An octopus in a hurry | Nobody will count the arms. Fine, it is eight.
A kingfisher | Blue, orange and a beak that is far too long.
An elephant from behind | Wrinkles, two ears and one small tail.
A cat stretching | Draw one long curve first and build around it.
A koi seen from above | Orange patches on white, rippling water around it.
A hedgehog in autumn leaves | Leaves and hedgehog can share the same colours.
A heron standing very still | Mostly legs.
A snail after rain | The shell is a spiral. The rest is attitude.
A goat on a wall | It knows it should not be there.
Two parrots gossiping | Turn their heads towards each other.
A whale under a tiny boat | Make the whale nearly fill the page.
An owl at dusk | Two circles for the eyes and everything else stays dark.
A sleepy tiger | Paint orange, let it dry, then add the stripes.
A tortoise eating a flower | Slowly, of course.
A peacock without its tail open | A long blue neck and a cloak dragging behind.
A street dog in the sun | One warm patch of light, one warm dog.
A jellyfish | Wet paper and very little paint does most of the work.
A crow with something shiny | You decide what it found.
A frog on a leaf | Mostly smile.
A horse running | Get the back and neck right and the legs can be a blur.
A creature with too many legs | Real or invented. No limit.`);
const skies = pairs(`
Peach into pale blue | Just after sunrise.
Deep blue into black | Leave a few dots of white paper for stars.
Yellow into soft pink | A warm evening with no clouds.
Grey into lilac | It is about to rain.
Turquoise into cream | A clear winter morning.
Coral into purple | The last five minutes of a sunset.
Mustard into dusty green | A strange sky before a storm.
Navy into orange | City lights, far away.
Rose into gold | A sky somebody would definitely photograph.
Mint into white | Early mist.
Indigo into teal | An hour after the sun has gone.
Apricot into grey | Sun trying to get through cloud.`);
const doodles = pairs(`
Only things you can eat |
Tiny houses, all different |
Clouds with moods |
A crowded fish tank |
Plants in unusual pots |
Every kind of shoe you can think of |
A city made of teacups |
Small ghosts with hobbies |
Leaves and one hidden insect |
Things you would find in an old drawer |
A tangle of string that turns into something |
Moons, one for each mood |
Birds with ridiculous hats |
Waves, wind and swirls |
The contents of your bag |
Snacks on a picnic blanket |`);
const mandalas = pairs(`
Petals and dots | Eight petals in the first ring, then dots between them.
Leaves only | Every ring is a different kind of leaf.
Moons and stars | Put a full moon in the middle and turn its phases around it.
Waves | Curved lines that all lean the same way.
Triangles growing outwards | Start with six small ones.
Lace | Loops inside loops, very light lines.
Butterfly wings | Four in the first ring, eight in the next.
Raindrops | All pointing at the centre, then all pointing away.
Spirals | One in the middle, smaller ones around it.
Feathers | Long ones on the outside.
Shells | Fans and ridges.
Paisley | Curved drops, each filled with a different pattern.`);
const round = pairs(`
Ten things from a kitchen | Plate, lemon, onion, clock. Keep going.
Ten faces | No two with the same expression.
Ten planets | Give each one weather.
Ten sports balls and other round trouble | A yo-yo counts.
Ten animals curled up | Everything is round when it is asleep.
Ten things that roll |
Ten buttons, badges or coins | Invent the country the coins come from.
Ten windows | On a ship, a rocket, a very small house.
Ten desserts | Doughnut first, obviously.
Ten things that are not round at all | The circle has to be in there somewhere.`);
const covers = pairs(`
A book you loved as a child | Use only two colours.
The last book you finished | Leave out the title and see if it still works.
A book you gave up on | Make it look worth another try.
Your favourite book, as a thriller | Shadows. Large serious letters.
A cookbook for people who burn things |
Your own life story | Choose the title first.
A mystery, using one object only | The object should look guilty.
A fairy tale with no people on the cover | A shoe, an apple, a tower.
A book of poems | Mostly empty space.
A travel guide to your street |
A classic, as if it came out this year |
A book that does not exist yet | You would like to read it, though.`);
const blinds = pairs(`
Your own hand |
The nearest plant |
Your shoe |
A mug with a handle |
Your face, from memory |
A pair of glasses |
A crumpled tissue |
Your keys |
A chair |
Whatever is on your desk, all in one line |
A pair of headphones |
Someone sitting near you | Show them afterwards if you are brave.`);
const letters2 = pairs(`
serendipity | Try to give every letter the same slant.
moonlight | Two round letters side by side. Make them match.
butterfly | The double t can share one cross stroke.
wander | Let the last letter trail off.
hello | Five letters, one long line without lifting the pen.
paper boats | Leave a space as wide as one letter n.
quietly | Give the q and the y matching tails.
your own name | Then the name of someone you like.
golden hour | Thick when the pen goes down, thin when it goes up.
velvet | Sharp corners at the bottom, soft tops.
breathe | Slowly. That is the whole trick.
marmalade | Four humps in a row are good practice.`);
const objects = pairs(`
A spoon | Try it as a mirror.
A glass of water | Put something behind it.
A leaf | Hold it up to the light for at least two of them.
Your keys |
A piece of fruit | Cut it open halfway through.
A pair of shoes | Give them a story.
A book | Pages, spine, corner, shadow.
A lamp | Turn everything else off.
A pencil | Get as close as the camera allows.
A chair | From above, from the floor, from another room.
An egg | It is harder than it sounds.
Your own hand |`);
const shades = pairs(`
A shadow longer than the thing that made it |
A shadow with a pattern | Fences, leaves and curtains are good at this.
Your own shadow doing something silly |
A shadow that looks like something else |
A shadow falling across a corner or steps |
Two shadows that touch |
A shadow with some colour in it | Light through glass or a bottle.
The shadow of a plant on a wall |
A shadow of a hand holding something |
The softest shadow you can find |`);
const colours = pairs(`
Yellow | Autos, lemons, flowers, signs.
Green, but not plants |
Red | It hides in plain sight on doors and buses.
White | Notice how many kinds there are.
Blue, but not the sky |
Orange |
Purple | The hardest one. Good luck.
Brown | More beautiful than people admit.
Pink |
Black and shiny |
Gold, or anything pretending to be |
Turquoise |`);
const photos = pairs(`
Something reflected |
Something with a very good texture | Bark, wool, a wall, toast.
Light coming through something |
The smallest thing you can find |
A straight line that leads somewhere |
Something from directly above |
Two things that do not belong together |
Something in its usual place, made to look important |
Mostly empty space with one thing in it |
Something that will be gone tomorrow |
A frame inside a frame | A window, a doorway, a gap.
Whatever is behind you right now |`);
const playlists = pairs(`
Rain on a day with no plans |
A long drive at night |
Cooking for people you like |
Getting ready to go out |
Songs you knew every word of at fifteen |
A slow Sunday morning |
The end credits of a film about you |
Walking somewhere with purpose |
Songs in languages you do not speak |
A party that starts quietly |
Songs with a colour in the title |
Falling asleep on a train |
Songs your family would all agree on |
One song from every year you have been alive | Stop when it stops being fun.`);
const genres = pairs(`
Bossa nova | Soft Brazilian guitar from the late 1950s. Try João Gilberto.
Qawwali | Devotional singing that builds and builds. Try Nusrat Fateh Ali Khan.
Fado | Longing, from Lisbon. Try Amália Rodrigues.
Motown | Soul with very good manners. Try The Supremes.
Afrobeat | Long grooves and big horns from Nigeria. Try Fela Kuti.
Bluegrass | Fast banjo and close harmonies. Try Alison Krauss.
City pop | Shiny Japanese pop from around 1980. Try Mariya Takeuchi.
Baroque | Neat, busy and grand. Try Vivaldi.
Flamenco | Guitar, clapping and drama from the south of Spain. Try Paco de Lucía.
Ghazal | Poems about love and loss, sung slowly. Try Jagjit Singh.
Ska | Jamaican, bouncy, full of brass. Try The Skatalites.
Swing | Big bands made for dancing. Try Ella Fitzgerald.
Ambient | Music that behaves like weather. Try Brian Eno.
Carnatic | Classical music from South India. Try M. S. Subbulakshmi.
Cumbia | A Colombian dance rhythm that travelled everywhere. Try Totó la Momposina.`);

const sixwords = pairs(`
Something was in the lunchbox |
The last person on the train |
A wedding where something goes wrong |
A letter that arrives years late |
An apology from a ghost |
Two strangers and one umbrella |
A villain on their day off |
The smallest possible adventure |
A cat with a secret |
The moment before everything changed |
A story that ends with the word "again" |
Something found in a coat pocket |
A very short love story |
The world’s worst babysitter |
A robot learning to garden |
Breakfast on the moon |`);
const rhymes = pairs(`
The last thing you ate |
Somebody who takes too long to get ready |
A pigeon with big plans |
The sock that went missing |
Monday |
An umbrella that gave up |
Someone who steals your chips |
A cow who wants to dance |
Your phone at one per cent |
The weather right now |
A mosquito, from its own point of view |
Tea that went cold |
An aunt who asks too many questions |
A snail in a race |
The noise the fridge makes |`);
const people = pairs(`
Someone who taught you something | Tell them what stuck.
A friend you have not seen for a while | Start with a memory only you two have.
You, ten years from now | Ask at least three questions.
You, ten years ago | One warning, one spoiler, one kind thing.
Someone in your family | Say the thing you usually only think.
A stranger who was once nice to you | They will never read it. Write it anyway.
The author of a book you love |
Your favourite place | As if it could write back.
A person who made you laugh this week |
Someone who is having a hard time | Short is fine.
The next person to live in your room | Tell them where the light is best.
An object you could not live without | Be formal about it.`);
const goods = pairs(`
Something that made you laugh |
Something you ate and enjoyed |
A small thing somebody did for you |
A sound you liked |
Something that went better than expected |
A moment when you were not in a hurry |
Something that looked beautiful for a second |
Something you did not have to do, but did |
A conversation, even a short one |
Something you are glad is over |
The most comfortable you were today |
Something you want to remember next year |`);

/* ---------- riddles ---------- */
const riddles = lines(`
What has keys but cannot open a single lock? | You play it. | A piano.
The more you take, the more you leave behind. What are they? | You make them when you walk. | Footsteps.
What has a neck but no head? | It is probably in the kitchen. | A bottle.
What gets wetter the more it dries? | It hangs in the bathroom. | A towel.
I have cities but no houses, forests but no trees, and rivers but no water. What am I? | You can fold me. | A map.
What can travel all around the world while staying in one corner? | It costs a little and gets licked. | A stamp.
What has hands but cannot clap? | It has a face too. | A clock.
What goes up but never comes down? | You have one, and it changed on your last birthday. | Your age.
I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I? | Try shouting in the mountains. | An echo.
What can you catch but not throw? | It comes with tissues. | A cold.
The person who makes it sells it. The person who buys it never uses it. The person who uses it never knows it. What is it? | It is made of wood, usually. | A coffin.
What has one eye but cannot see? | It is sharp. | A needle.
What belongs to you but is used far more by other people? | They say it when they want your attention. | Your name.
What has many teeth but cannot bite? | It lives near a mirror. | A comb.
I am tall when I am young and short when I am old. What am I? | Blow and I am gone. | A candle.
What word becomes shorter when you add two letters to it? | Read the question again, slowly. | Short.
What is full of holes but still holds water? | You use it with soap. | A sponge.
What runs all day but never walks, has a mouth but never talks, and has a bed but never sleeps? | It ends at the sea. | A river.
If you have me, you want to share me. If you share me, you no longer have me. What am I? | Shh. | A secret.
What breaks but never falls, and what falls but never breaks? | They take turns, every single day. | Day breaks and night falls.
What has a head and a tail but no body? | You flip it. | A coin.
A man pushes his car to a hotel and tells the owner he is bankrupt. What happened? | The car is very small, and made of metal or plastic. | He is playing Monopoly.
What question can you never honestly answer yes to? | It would be easier to ask in the morning. | Are you asleep?
Forward I am heavy, but backward I am not. What am I? | Read me from right to left. | A ton.
I follow you all the time and copy every move, but you cannot touch me or catch me. What am I? | I hate the dark. | Your shadow.
What comes once in a minute, twice in a moment, but never in a thousand years? | Do not think about time. Look at the words. | The letter M.
Two mothers and two daughters each eat one mango. Only three mangoes are eaten. How? | Think of one family. | They are three people: a grandmother, a mother and a daughter.
A cowboy rides into town on Friday, stays three nights and leaves on Friday. How? | Who says Friday is a day? | His horse is called Friday.
What can fill a whole room without taking up any space? | You switch it on. | Light.
A plane carries passengers from Delhi to London. You are the pilot. What colour are the pilot’s eyes? | Read the second sentence again. | The colour of your own eyes. You are the pilot.
What is always in front of you but can never be seen? | You keep making plans for it. | The future.
Which month has 28 days? | More than you think. | All of them.
What building has the most stories? | You need a card to take something home. | A library.
What invention lets you look right through a wall? | Every room should have one. | A window.
You see a boat full of people, yet there is not a single person on board. How? | It is about the word single. | They are all married.
What has thirteen hearts but no other organs? | Somebody shuffles it. | A deck of cards.
I am not alive, but I grow. I have no lungs, but I need air. Water kills me. What am I? | I am warm. | Fire.
What can you hold in your right hand but never in your left? | It is part of you. | Your left hand.
What starts with T, ends with T and has T in it? | Good at four in the afternoon. | A teapot.
`).map(l => { const [t, hint, ans] = l.split(' | '); return { t, hint, ans }; });

/* ---------- tongue twisters: long ones ---------- */
const twisters = `
Betty Botter bought some butter, but she said the butter’s bitter. If I put it in my batter, it will make my batter bitter. But a bit of better butter, that would make my batter better. So she bought a bit of butter, better than her bitter butter, and she put it in her batter, and the batter was not bitter.
Theophilus Thistle, the successful thistle sifter, in sifting a sieve full of unsifted thistles, thrust three thousand thistles through the thick of his thumb. If Theophilus Thistle, the successful thistle sifter, can thrust three thousand thistles through the thick of his thumb, see that thou, in sifting a sieve full of unsifted thistles, thrust not three thousand thistles through the thick of thy thumb.
Peter Piper picked a peck of pickled peppers. A peck of pickled peppers Peter Piper picked. If Peter Piper picked a peck of pickled peppers, where’s the peck of pickled peppers Peter Piper picked?
A tutor who tooted the flute tried to tutor two tooters to toot. Said the two to the tutor, “Is it harder to toot, or to tutor two tooters to toot?”
She sells seashells on the seashore. The shells she sells are seashells, I’m sure. So if she sells seashells on the seashore, then I’m sure she sells seashore shells.
How much wood would a woodchuck chuck if a woodchuck could chuck wood? He would chuck, he would, as much as he could, and chuck as much wood as a woodchuck would if a woodchuck could chuck wood.
Moses supposes his toeses are roses, but Moses supposes erroneously. For nobody’s toeses are posies of roses, as Moses supposes his toeses to be.
The sixth sick sheikh’s sixth sheep’s sick, so the sixth sick sheikh seeks a specialist for sick sheep, since six sick sheep sicken seven slick shepherds.
The thirty-three thieves thought that they thrilled the throne throughout Thursday, though three thousand thinking throngs thoroughly thought otherwise.
Which wristwatches are Swiss wristwatches, which Swiss wristwatches are switched wristwatches, and which witch switched the Swiss witch’s wristwatch for a wrist-wrecking wretched wristwatch?
Fresh French fried flying fish, freshly fried by three free-flying Friday fryers, frequently frighten five frail French flight attendants.
Brisk brave brigadiers brandished broad bright blades, blunderbusses and bludgeons, balancing them badly while a black-backed bath brush blocked the broken back bathroom.
Rory’s rural brewery rarely rears raw rye, so Laura’s lorry rolls regularly round the rural ring road, really loaded with raw red lentils and rarely ready rolls.
Selfish shellfish shuffle swiftly past the fish-sauce shop, since such a slippery fish-sauce shop should surely serve sixty-six sizzling shrimp and seven selfish shellfish.
Imagine an imaginary menagerie manager managing an imaginary menagerie. If the imaginary menagerie manager imagined managing a real menagerie, would the menagerie he managed imagine him?
Seventy-seven benevolent elephants relented when seventeen irrelevant relatives elegantly presented seventy-seven more benevolent elephants with excellent yellow umbrellas.
The Leith police dismisseth us, and that sufficeth us. The Leith police’s chief dismisseth us thrice, for the thick-lipped thief’s sixth theft sufficeth this.
Three grey geese in the green grass grazing. Grey were the geese and green was the grass. Great grey geese grazed greener grass, while greedy green grasshoppers grew great on the grey geese’s grass.
Lesser leather never weathered wetter weather better, but better leather weathered wetter weather whether lesser leather liked it or never really weathered weather well.
Quick kiss, quicker kiss, quickest kiss, said the clumsy cricket critic, who quit cracking crisp crackers and kept a cricket cap crookedly on a curly-crested cockatoo.`.trim().split('\n').map(t => ({ t }));

/* ---------- words ---------- */
const words = lines(`
petrichor | PET-ri-kor | The smell of rain on dry ground. | Open the window. That is petrichor.
apricity | a-PRISS-i-tee | The warmth of the sun in winter. Very old and very rare. | She drank her tea in the apricity of the balcony.
susurrus | soo-SUR-us | A whispering or rustling sound. | The susurrus of the trees put him to sleep.
gossamer | GOSS-uh-mer | Fine floating cobwebs, or anything as light as that. | A gossamer scarf that kept nobody warm.
ephemeral | i-FEM-er-ul | Lasting only a very short time. | Good hair days are ephemeral.
defenestrate | dee-FEN-i-strayt | To throw someone or something out of a window. | I would like to defenestrate this printer.
halcyon | HAL-see-un | Calm, happy and golden, usually about the past. | The halcyon days of having no homework.
mellifluous | muh-LIF-loo-us | Sweet and smooth to listen to. | A mellifluous voice reading very boring news.
crepuscular | kri-PUS-kyoo-ler | Of twilight, or active at dusk and dawn. | Rabbits are crepuscular. So am I on weekends.
kerfuffle | ker-FUF-ul | A fuss, usually about not very much. | There was a small kerfuffle over the last samosa.
quixotic | kwik-SOT-ik | Hopelessly idealistic and not at all practical. | His quixotic plan to answer every email.
lacuna | luh-KYOO-nuh | A gap where something is missing. | There is a lacuna in this story between the cake and the empty plate.
penumbra | puh-NUM-bruh | The soft outer edge of a shadow. | The moon slipped into the penumbra.
ebullient | i-BUL-yent | Bubbling over with cheerful energy. | She was ebullient before coffee, which was suspicious.
somnolent | SOM-nuh-lent | Sleepy, or likely to make you sleepy. | A somnolent afternoon lecture.
zephyr | ZEF-er | A soft, gentle breeze. | Not a zephyr moved the curtains.
palimpsest | PAL-imp-sest | Something reused that still shows traces of what was there before. | The old wall was a palimpsest of posters.
ineffable | in-EF-uh-bul | Too great to be put into words. | The ineffable joy of cancelled plans.
perspicacious | pur-spi-KAY-shus | Quick to notice and understand things. | A perspicacious friend knows when to bring snacks.
lagniappe | lan-YAP | A little something extra given for free. | The baker added a biscuit as a lagniappe.
effervescent | ef-er-VESS-ent | Fizzy, in a drink or in a person. | Her effervescent laugh carried down the stairs.
verdant | VUR-dent | Green with plants. | A verdant corner behind the car park.
aglet | AG-lit | The hard tip at the end of a shoelace. | The aglet came off and now nothing works.
tittle | TIT-ul | The dot over an i or a j. | He never forgets a tittle.
sanguine | SANG-gwin | Cheerfully hopeful, even when things look bad. | She was sanguine about the burnt cake.
quotidian | kwoh-TID-ee-un | Ordinary and everyday. | The quotidian magic of hot toast.
insouciant | in-SOO-see-unt | Relaxed and not bothered at all. | The cat gave an insouciant glance at the broken vase.
hiraeth | HEER-eyeth | A Welsh word for a deep longing for a home you cannot go back to. | An old song full of hiraeth.
tmesis | TMEE-sis | Splitting a word by putting another one inside it. | Abso-blooming-lutely is a tmesis.
borborygmus | bor-buh-RIG-mus | The rumbling sound of a stomach. | A loud borborygmus ended the meeting.
liminal | LIM-i-nul | In between two places or states. | Airports at four in the morning feel liminal.
pulchritude | PUL-kri-tood | Beauty. An ugly word for it. | A dog of great pulchritude.
serendipity | ser-un-DIP-i-tee | Finding something good without looking for it. | Meeting her at the wrong bus stop was serendipity.
absquatulate | ab-SKWOCH-uh-layt | To leave suddenly. An American joke word from the 1830s. | He absquatulated when the bill arrived.
`).map(l => { const [t, say, d, eg] = l.split(' | '); return { t, say, d, eg }; });

/* ---------- languages ---------- */
const lang = (id, name, own, note, rows) => ({ id, name, own, note, rows: lines(rows).map(l => l.split(' | ')) });
export const LANGS = [
  lang('es', 'Spanish', 'Español', '', `Hello | Hola | OH-lah
Thank you | Gracias | GRAH-syahs
Please | Por favor | por fah-VOR
Yes | Sí | see
No | No | noh
How are you? | ¿Cómo estás? | KOH-moh es-TAHS
Good morning | Buenos días | BWEH-nohs DEE-ahs
Goodbye | Adiós | ah-DYOHS
My name is… | Me llamo… | meh YAH-moh
How delicious! | ¡Qué rico! | keh REE-koh`),
  lang('fr', 'French', 'Français', 'The n in non and bonjour is hummed through the nose.', `Hello | Bonjour | bohn-ZHOOR
Thank you | Merci | mehr-SEE
Please | S’il vous plaît | seel voo PLEH
Yes | Oui | wee
No | Non | nohn
How are you? | Comment ça va ? | koh-mahn sah VAH
Good night | Bonne nuit | bun NWEE
Goodbye | Au revoir | oh ruh-VWAR
My name is… | Je m’appelle… | zhuh mah-PEL
It’s delicious | C’est délicieux | say day-lee-SYUH`),
  lang('it', 'Italian', 'Italiano', '', `Hello, or bye | Ciao | chow
Thank you | Grazie | GRAH-tsyeh
Please | Per favore | pehr fah-VOH-reh
Yes | Sì | see
No | No | noh
How are you? | Come stai? | KOH-meh sty
Good morning | Buongiorno | bwon-JOR-noh
Goodbye | Arrivederci | ah-ree-veh-DEHR-chee
My name is… | Mi chiamo… | mee KYAH-moh
How good! | Che buono! | keh BWOH-noh`),
  lang('de', 'German', 'Deutsch', 'The ch in ich is a soft hiss, like the h in huge.', `Hello | Hallo | HAH-loh
Thank you | Danke | DAHN-kuh
Please | Bitte | BIT-uh
Yes | Ja | yah
No | Nein | nine
How are you? | Wie geht’s? | vee GAYTS
Good morning | Guten Morgen | GOO-ten MOR-gen
Bye | Tschüss | chewss
My name is… | Ich heiße… | ikh HY-suh
Tasty! | Lecker! | LEK-er`),
  lang('pt', 'Portuguese', 'Português', 'This is how it sounds in Brazil. Women say obrigada, men say obrigado.', `Hello | Olá | oh-LAH
Thank you | Obrigada / Obrigado | oh-bree-GAH-dah / oh-bree-GAH-doo
Please | Por favor | por fah-VOR
Yes | Sim | seeng
No | Não | nowng
How’s it going? | Tudo bem? | TOO-doo beng
Good morning | Bom dia | bohng JEE-ah
Bye | Tchau | chow
My name is… | Meu nome é… | meh-oo NOH-mee eh
How delicious! | Que delícia! | kee deh-LEE-syah`),
  lang('ja', 'Japanese', '日本語', 'Give every part the same weight. Nothing is stressed.', `Hello | こんにちは | kon-nee-chee-wah
Thank you | ありがとう | ah-ree-gah-toh
Please | お願いします | oh-neh-guy-shee-mahss
Yes | はい | hai
No | いいえ | ee-eh
How are you? | お元気ですか | oh-gen-kee dess kah
Good morning | おはよう | oh-hah-yoh
See you | またね | mah-tah neh
I am… | …です | … dess
Delicious | おいしい | oy-shee`),
  lang('ko', 'Korean', '한국어', '', `Hello | 안녕하세요 | ahn-nyong-hah-seh-yo
Thank you | 감사합니다 | kahm-sah-hahm-nee-dah
Please give me… | …주세요 | … joo-seh-yo
Yes | 네 | neh
No | 아니요 | ah-nee-yo
How have you been? | 잘 지내세요? | jahl jee-neh-seh-yo
Good night | 잘 자요 | jahl jah-yo
Goodbye, to someone leaving | 안녕히 가세요 | ahn-nyong-hee gah-seh-yo
My name is… | 제 이름은… | jeh ee-reu-meun
It’s delicious | 맛있어요 | mah-shee-ssuh-yo`),
  lang('zh', 'Mandarin', '中文', 'The marks over the letters show how the voice moves: ˉ high and flat, ˊ rising, ˇ dipping, ˋ falling.', `Hello | 你好 | nǐ hǎo (nee how)
Thank you | 谢谢 | xièxie (shyeh-shyeh)
Please | 请 | qǐng (ching)
Yes, that’s right | 对 | duì (dway)
No, not | 不 | bù (boo)
How are you? | 你好吗？ | nǐ hǎo ma (nee how mah)
Good morning | 早上好 | zǎoshang hǎo (dzow-shahng how)
Goodbye | 再见 | zàijiàn (dzye-jyen)
My name is… | 我叫… | wǒ jiào (waw jyow)
Tasty | 好吃 | hǎochī (how-chir)`),
  lang('ar', 'Arabic', 'العربية', 'Written from right to left. The kh is a soft scrape at the back of the throat.', `Hello | مرحبا | MAR-ha-ban
Thank you | شكرا | SHOOK-ran
Please | من فضلك | min FAD-lak
Yes | نعم | NAH-am
No | لا | laa
How are you? | كيف حالك؟ | KAY-fa HAA-look
Good morning | صباح الخير | sa-BAAH al-KHAYR
Goodbye | مع السلامة | MA-as sa-LAA-ma
My name is… | اسمي… | ISS-mee
Delicious | لذيذ | la-DHEEDH`),
  lang('tr', 'Turkish', 'Türkçe', 'The letter ı without a dot sounds like the e in open.', `Hello | Merhaba | MEHR-hah-bah
Thank you | Teşekkürler | teh-shek-kewr-LEHR
Please | Lütfen | LEWT-fen
Yes | Evet | eh-VET
No | Hayır | HAH-yuhr
How are you? | Nasılsın? | NAH-suhl-suhn
Good morning | Günaydın | gewn-eye-DUHN
Goodbye | Hoşça kal | hosh-CHAH kahl
My name is… | Benim adım… | beh-NEEM ah-DUHM
Very tasty | Çok lezzetli | chok lez-zet-LEE`),
];

/* ---------- maths ---------- */
const maths = lines(`
A bat and a ball cost ₹110 together. The bat costs ₹100 more than the ball. What does the ball cost? | It is not ₹10. Check what the bat would cost then. | ₹5. The bat is ₹105, which is exactly ₹100 more.
Add up every whole number from 1 to 100, without a calculator. | Pair the first with the last: 1 + 100, 2 + 99, and so on. | 5,050. There are 50 pairs and each one makes 101.
Two trains are 200 km apart and heading for each other, one at 60 km/h and one at 40 km/h. A bird flies back and forth between them at 90 km/h until they meet. How far does it fly? | Forget the zigzags. How long does the bird fly for? | 180 km. The trains close 100 km every hour, so they meet after 2 hours.
A snail is at the bottom of a 10 metre well. Each day it climbs 3 metres, and each night it slips back 2. On which day does it get out? | The last climb has no slip after it. | Day 8. After 7 days and nights it is at 7 metres, and on day 8 it climbs the last 3.
Ten people meet and everybody shakes hands with everybody else once. How many handshakes is that? | Each person shakes 9 hands, but every handshake involves two people. | 45, which is 10 × 9 ÷ 2.
How many squares of any size are there on a chessboard? | There are 64 small ones, 49 that are two by two, and so on. | 204. That is 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1.
How many zeros are at the end of 100! (that is 1 × 2 × 3 × … × 100)? | Each zero needs a 2 and a 5. Fives are the rare ones. | 24. There are 20 multiples of 5, and four of them (25, 50, 75, 100) give a second five.
A prize is behind one of three doors. You pick one. The host, who knows, opens another door with nothing behind it and offers you a swap. Should you take it? | How often was your first guess right? | Yes. Your first pick is right 1 time in 3, so swapping wins 2 times in 3.
You have nine coins that look the same. One is slightly heavier. What is the fewest weighings on a balance scale that always finds it? | Each weighing has three results, not two. | Two. Weigh three against three to find the heavy group, then one against one from that group.
A hundred closed lockers stand in a row. Person 1 changes every locker, person 2 every second one, person 3 every third, up to person 100. How many are open at the end? | A locker is changed once for each number that divides it. When is that an odd number of times? | 10. Only square numbers have an odd number of divisors: 1, 4, 9, 16, 25, 36, 49, 64, 81 and 100.
What is the integral of x·eˣ from 0 to 1? | Integrate by parts, or guess a function whose derivative is x·eˣ. | 1. The antiderivative is (x − 1)eˣ, which goes from −1 to 0.
What is the derivative of xˣ, for x above 0? | Write xˣ as e to the power of something. | xˣ(ln x + 1), because xˣ is e to the power x·ln x.
What is the integral of sin²x from 0 to π/2, without working out an antiderivative? | On that stretch cos²x covers exactly the same area. What do they add up to? | π/4. The two together are 1, which has area π/2, and each takes half.
What is the angle between the hands of a clock at a quarter past three? | The hour hand has moved on a little. | 7.5 degrees. The hour hand is a quarter of the way from 3 to 4.
How many times do the hands of a clock line up in one full day? | It is less than 24. Try counting between noon and midnight. | 22. They meet every 65 and a bit minutes, so 11 times in 12 hours.
What is the smallest number that every number from 1 to 10 divides exactly? | Keep only the primes you cannot do without: 8, 9, 5 and 7. | 2,520, which is 8 × 9 × 5 × 7.
Lily pads double their area every day and cover a pond on day 30. On which day is the pond half covered? | Go backwards. | Day 29.
What is 1/(1×2) + 1/(2×3) + 1/(3×4) + … if you never stop? | 1/(2×3) is the same as 1/2 − 1/3. | 1. Everything in the middle cancels and only the first 1 is left.
Is 0.999…, with the nines going on for ever, less than 1? | What is a third as a decimal? Now multiply by three. | No, it is exactly 1. A third is 0.333…, and three of those make 0.999… and also 1.
What is the last digit of 7 to the power of 100? | Look at the last digits of 7, 49, 343 and 2401. | 1. The last digits repeat as 7, 9, 3, 1, and 100 is a multiple of 4.
Five machines take 5 minutes to make 5 toys. How long do 100 machines take to make 100 toys? | How long does one machine need for one toy? | 5 minutes. Each machine makes one toy in 5 minutes.
Take a chessboard and cut off two opposite corners. Can 31 dominoes cover the other 62 squares? | What colours are the two missing squares? | No. Both corners have the same colour, but every domino covers one light and one dark square.
How many people do you need in a room before it is more likely than not that two share a birthday? | Far fewer than 183. Work out the chance that everyone is different. | 23. They make 253 pairs, which is plenty of chances.
Tie a rope around the Earth’s equator. Now lift it 1 metre off the ground all the way round. How much more rope do you need? | The Earth’s size is a distraction. Circumference is 2πr. | About 6.28 metres. Adding 1 to r always adds 2π, even around an orange.
n² + n + 41 is prime for n = 0, 1, 2, 3 and many more. What is the first n where it fails? | When would 41 obviously divide it? | 40. Then it is 40 × 41 + 41, which is 41 × 41.
A father is four times as old as his daughter. In 20 years he will be twice as old. How old are they? | Call her age d. In 20 years: 4d + 20 = 2(d + 20). | She is 10 and he is 40.
You climb 10 stairs, taking one or two at a time. How many different ways are there? | To reach a step you came from the one below or the one below that. | 89. The counts go 1, 2, 3, 5, 8 and on: Fibonacci numbers.
What is √(6 + √(6 + √(6 + …)))? | Call the whole thing x. It appears inside itself. | 3. x² = 6 + x, and the positive answer is 3.
You drive somewhere at 30 km/h and come back the same way at 60 km/h. What is your average speed? | You spend longer going slowly. Pick a distance, such as 60 km. | 40 km/h. For 60 km each way, that is 120 km in 3 hours.
Which is bigger, e to the power π or π to the power e? | Compare ln(x)/x at x = e and x = π. It peaks at e. | e to the power π, about 23.14 against 22.46.
How many diagonals does a twelve-sided shape have? | From each corner you can draw to all the others except itself and two neighbours. | 54, which is 12 × 9 ÷ 2.
100 kg of potatoes is 99% water. They dry in the sun until they are 98% water. How much do they weigh now? | The dry part does not change. It was 1 kg. | 50 kg. That 1 kg is now 2% of the total.
Which function is its own derivative and equals 2 when x is 0? | You know one function that is its own derivative. Multiply it by something. | 2eˣ.
Cut a round cake into eight equal pieces using only three straight cuts. | Not all the cuts have to go downwards. | Two cuts from above make quarters, then one flat cut through the middle doubles them.
A drawer holds ten red socks and ten blue ones. It is dark. How many must you take to be sure of a matching pair? | What is the worst that can happen with two? | 3. With only two colours, two of any three socks must match.
Three light switches downstairs, one bulb upstairs. You may go up only once. How do you find the right switch? | A bulb gives you more than light. | Turn on the first for a few minutes, then turn it off and turn on the second. If the bulb is on, it is the second. Off but warm, the first. Off and cold, the third.
`).map(l => { const [t, hint, ans] = l.split(' | '); return { t, hint, ans }; });

/* ---------- coding, with answers in Python ---------- */
const coding = [
  ['Write a function that says whether a sentence reads the same backwards, ignoring spaces, capitals and punctuation. “Never odd or even” does.', 'Clean the text first. Then compare it with its own reverse.', `def is_palindrome(text):
    s = [c.lower() for c in text if c.isalnum()]
    return s == s[::-1]`],
  ['Print the numbers 1 to 100, but “Fizz” for multiples of 3, “Buzz” for multiples of 5, and “FizzBuzz” for both.', 'Check for both first, or build the word in two parts.', `for n in range(1, 101):
    word = ("Fizz" if n % 3 == 0 else "") \\
         + ("Buzz" if n % 5 == 0 else "")
    print(word or n)`],
  ['Given a list of numbers and a target, find two of them that add up to the target. Look through the list only once.', 'While you walk along, remember what you have already seen.', `def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen:
            return seen[target - n], i
        seen[n] = i`],
  ['A list has every number from 1 to n except one. Find the missing number.', 'What should they all add up to?', `def missing(nums):
    n = len(nums) + 1
    return n * (n + 1) // 2 - sum(nums)`],
  ['Decide whether two words are anagrams, like “listen” and “silent”.', 'What happens if you sort the letters?', `def anagrams(a, b):
    return sorted(a.lower()) == sorted(b.lower())`],
  ['Make a list of the first n Fibonacci numbers: 1, 1, 2, 3, 5, 8…', 'You only ever need the last two.', `def fibonacci(n):
    out, a, b = [], 1, 1
    for _ in range(n):
        out.append(a)
        a, b = b, a + b
    return out`],
  ['Reverse the order of the words in a sentence, but not the words themselves. “tea is ready” becomes “ready is tea”.', 'Split it, turn it round, join it.', `def reverse_words(text):
    return " ".join(text.split()[::-1])`],
  ['Find the letter that appears most often in a piece of text.', 'Count each letter in a dictionary, then take the largest.', `from collections import Counter

def top_letter(text):
    letters = [c for c in text.lower() if c.isalpha()]
    return Counter(letters).most_common(1)[0][0]`],
  ['Check whether brackets match up. “([]{})” is fine and “([)]” is not.', 'Keep a stack of the ones you have opened. The last opened must close first.', `def balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for c in text:
        if c in "([{":
            stack.append(c)
        elif c in pairs:
            if not stack or stack.pop() != pairs[c]:
                return False
    return not stack`],
  ['List every prime number up to n.', 'Start with all of them and cross out the multiples.', `def primes(n):
    ok = [True] * (n + 1)
    for p in range(2, int(n ** 0.5) + 1):
        if ok[p]:
            for m in range(p * p, n + 1, p):
                ok[m] = False
    return [i for i in range(2, n + 1) if ok[i]]`],
  ['Turn a Roman numeral such as XIV into a number.', 'If a letter is smaller than the one after it, subtract it.', `def roman(s):
    v = dict(I=1, V=5, X=10, L=50, C=100, D=500, M=1000)
    total = 0
    for i, c in enumerate(s):
        small = i + 1 < len(s) and v[c] < v[s[i + 1]]
        total += -v[c] if small else v[c]
    return total`],
  ['Write a secret message by shifting every letter forward by three, so that “xyz” becomes “abc”.', 'Turn letters into numbers from 0 to 25. The remainder after dividing by 26 handles the wrap.', `def shift(text, k=3):
    out = ""
    for c in text.lower():
        if "a" <= c <= "z":
            c = chr((ord(c) - 97 + k) % 26 + 97)
        out += c
    return out`],
  ['Every number in a list appears twice, except one that appears once. Find it without storing anything extra.', 'Exclusive or: a number combined with itself gives 0.', `def loner(nums):
    x = 0
    for n in nums:
        x ^= n
    return x`],
  ['Squash repeated letters: “aaabcc” becomes “a3b1c2”.', 'Walk along and count until the letter changes. Python has a tool called groupby.', `from itertools import groupby

def squash(text):
    return "".join(f"{c}{len(list(g))}" for c, g in groupby(text))`],
  ['You know a share’s price for each day. Buy once and sell once later. What is the best profit?', 'Remember the lowest price so far, and ask what selling today would earn.', `def best_profit(prices):
    low, best = prices[0], 0
    for p in prices:
        low = min(low, p)
        best = max(best, p - low)
    return best`],
  ['Pick a number. If it is even, halve it. If it is odd, triple it and add 1. How many steps until it reaches 1?', 'A while loop. Try 27 when it works. It takes a surprisingly long way round.', `def steps(n):
    count = 0
    while n != 1:
        n = n // 2 if n % 2 == 0 else 3 * n + 1
        count += 1
    return count   # steps(27) is 111`],
  ['Find the second largest number in a list, where the largest may appear more than once.', 'Get rid of the repeats first.', `def second_largest(nums):
    return sorted(set(nums))[-2]`],
  ['Turn a list of lists into one flat list, however deep they go. [1, [2, [3, 4]]] becomes [1, 2, 3, 4].', 'A function may call itself.', `def flatten(items):
    out = []
    for x in items:
        if isinstance(x, list):
            out += flatten(x)
        else:
            out.append(x)
    return out`],
].map(([t, hint, code]) => ({ t, hint, code }));

/* ---------- curves to sketch ---------- */
const S = Math.sin, E = Math.exp;
const curves = [
  ['x sin(x)', 'It stays between the lines y = x and y = −x. What does it do when you swap x for −x?', 'The waves grow as you move out from the middle, and both sides mirror each other.', x => x * S(x), 13, 13],
  ['sin(x) / x', 'Near 0, sin(x) is almost x. Far away, you divide by something large.', 'It peaks at 1 in the middle, and the waves shrink on both sides.', x => x ? S(x) / x : 1, 16, 1.2],
  ['x³ − 3x', 'Where does it cross zero? Where is the slope zero?', 'Up, over a bump at x = −1, down to a dip at x = 1, then up again.', x => x ** 3 - 3 * x, 2.4, 4],
  ['e^(−x²)', 'What is it at 0? What happens to a large x, positive or negative?', 'The bell curve. Its top is 1 and it never quite touches zero.', x => E(-x * x), 3, 1.2],
  ['1 / (1 + x²)', 'It is never negative. What is the largest it can be?', 'A gentle bump, a little like the bell curve but with fatter tails.', x => 1 / (1 + x * x), 5, 1.2],
  ['x² − |x|', 'Try the right half first, then mirror it.', 'A rounded W. It touches zero at −1, 0 and 1.', x => x * x - Math.abs(x), 1.7, 1.2],
  ['sin(x) + sin(2x)', 'Draw both waves lightly and add their heights.', 'A tall wave and a small one, taking turns.', x => S(x) + S(2 * x), 7, 2.2],
  ['1 / (1 + e^(−x))', 'What happens far to the left? Far to the right? At 0?', 'A smooth S from 0 up to 1, passing through a half.', x => 1 / (1 + E(-x)), 7, 1.2],
  ['x e^(−x)', 'It grows at first. Then the e part wins.', 'Steeply up from below, a peak at x = 1, then a slow slide to zero.', x => x * E(-x), 5, 1],
  ['sin(x²)', 'The waves come faster as x grows. Is it the same on both sides?', 'Calm in the middle and more and more frantic outwards.', x => S(x * x), 6, 1.3],
].map(([f, hint, ans, fn, w, hgt]) => ({ t: `y = ${f}`, hint, ans, fn, w, h: hgt }));

/* ---------- how things work, and other small explanations ---------- */
const how = pairs(`
A zip | The slider holds two Y-shaped channels. Going up, it presses the teeth together at just the angle where each one hooks into the gap opposite. Going down, a wedge in the middle pushes them apart again.
A fridge | It does not make cold. It moves heat. A liquid evaporates in pipes inside, which soaks up heat. A pump then squeezes the gas so it gets hot, and it lets that heat go through the pipes at the back.
A ballpoint pen | A tiny ball sits loosely in a socket. As it rolls along the paper, it picks up thick ink from above and lays it down below. The ball also stops the ink from drying in the tube.
A microwave oven | It fills the box with radio waves that make water molecules twist back and forth billions of times a second. All that jostling is heat. The plate turns because the waves leave hot and cold spots.
A touchscreen | The glass is covered by a fine invisible grid that holds a little electric charge. Your finger conducts electricity, so it draws some of that charge away, and the phone works out where. Most gloves do not conduct, which is why they fail.
A lock and key | Inside are small pins of different heights, pushed down by springs. The right key lifts each pin to exactly the right level, so that they all clear the line where the cylinder turns.
Soap | Each soap molecule has one end that likes water and one end that likes grease. The greasy ends surround a bit of oil, the other ends hold on to the water, and the whole parcel rinses away.
A flushing toilet | The water falls in fast enough to fill the bent pipe behind the bowl. Once that pipe is full, the falling water pulls everything else along behind it. When air gets in, it gurgles and stops.
Noise-cancelling headphones | Small microphones listen to the noise outside. The headphones then play the exact opposite of that sound wave, and the two mostly cancel out. Steady noises such as engines are the easiest.
A quartz watch | A battery makes a sliver of quartz vibrate 32,768 times a second. A chip halves that number fifteen times, which gives exactly one pulse each second to move the hand.
A rainbow | Light bends as it enters a raindrop, bounces off the back and bends again on the way out. Each colour bends by a slightly different amount. You always see it with the sun behind you.
Glue | Liquid glue flows into tiny gaps in both surfaces and then hardens. It also clings at the level of molecules. Super glue hardens when it meets moisture, and there is a little of that on nearly everything.
A thermos flask | It has two walls with almost nothing between them. Heat finds it hard to cross a vacuum, and a shiny coating reflects most of what tries. It keeps cold things cold in the same way.
A match | The strip on the box holds red phosphorus. Rubbing turns a trace of it into white phosphorus, which catches fire in air. That sets off the head, which carries its own oxygen, and then the wood.
Popcorn | Each kernel has a hard shell and a drop of water inside. When heated, the water becomes steam and the pressure builds until the shell bursts. The soft starch puffs up and sets as it cools.
Bubbles | A bubble is a thin layer of water between two layers of soap. It is round because that shape needs the least skin for the air inside. The colours come from light bouncing off both sides of that skin.`);
const space = pairs(`
Why time slows down there | Gravity bends space and time together. The stronger the gravity, the slower a clock runs, seen from far away. This is real on Earth too: clocks on high satellites tick slightly faster and have to be corrected.
The edge that is not a surface | The event horizon is the distance at which even light can no longer get away. There is nothing to touch. If the black hole is large enough, you could cross it without noticing anything special.
What your friend would see | Watching you fall in from far away, a friend would see you move slower and slower near the edge. Your light would turn redder and dimmer until you faded, without ever quite seeing you cross.
Being turned into spaghetti | Gravity pulls harder on whatever is closer. Near a small black hole, your feet would be pulled so much more than your head that you would be stretched. Scientists really do call it spaghettification.
How we can see one at all | The hole itself is dark, but gas swirling around it gets extremely hot and glows. In 2019 a network of telescopes published the first picture of that glowing ring, in a galaxy called M87.
Does it suck everything in? | No. From a distance it pulls just like anything else of the same mass. If the Sun were swapped for a black hole of equal mass, Earth would keep the same orbit. It would just be very dark.
Where they come from | When a very heavy star runs out of fuel, its core has nothing left to hold it up and falls in on itself. Our Sun is far too light for that to happen.
The one in our own galaxy | At the centre of the Milky Way is Sagittarius A*, about four million times as heavy as the Sun. It is some 26,000 light years away, so there is no hurry.`);
const shortcuts = pairs(`
Move the cursor precisely | On most phone keyboards, press and hold the space bar and slide your finger. The cursor follows.
Reopen a tab you closed by accident | On a laptop: Ctrl + Shift + T, or Cmd + Shift + T on a Mac. It works several times in a row.
Paste without the ugly formatting | Ctrl + Shift + V in many apps, or Cmd + Shift + V on a Mac.
Find a word on a long page | Ctrl + F, or Cmd + F on a Mac. On a phone, look for “Find in page” in the browser menu.
Peel garlic fast | Press the clove under the flat side of a knife until it cracks. The skin slides off.
Screenshot only one part of the screen | Windows: Windows key + Shift + S. Mac: Cmd + Shift + 4.
Switch between your last two apps | Laptop: Alt + Tab, or Cmd + Tab on a Mac.
Jump straight to the address bar | Ctrl + L, or Cmd + L on a Mac. Then just type.
Undo your undo | Ctrl + Y on Windows, Cmd + Shift + Z on a Mac.
Work out 18% of 50 | Percentages can be swapped. 18% of 50 is the same as 50% of 18, which is 9.
Remember how long the months are | Make two fists. Counting across, knuckles are long months and the dips are short ones. July and August are both knuckles.
Keep herbs fresh for longer | Trim the stems and stand them in a glass of water, like flowers.
Check whether an egg is old | Put it in water. A fresh one lies flat, and an old one stands up or floats. If it smells odd when you open it, trust your nose.
Lock your computer when you walk away | Windows key + L, or Ctrl + Cmd + Q on a Mac.`);
const places = pairs(`
Tristan da Cunha | A volcanic island in the South Atlantic with a little over 200 people. The nearest inhabited place is more than 2,000 km away, and there is no airport.
Socotra, Yemen | An island where the dragon’s blood tree grows. It looks like an umbrella blown inside out, and its sap is dark red.
Svalbard, Norway | Halfway to the North Pole. In midwinter the sun does not rise for more than two months. A vault dug into the frozen ground keeps seeds from all over the world.
Chefchaouen, Morocco | A town in the Rif mountains where a great many walls, doors and steps are painted blue.
Salar de Uyuni, Bolivia | The largest salt flat on Earth. After rain it becomes an enormous mirror.
Giethoorn, Netherlands | A village where canals take the place of many streets. There are more than 170 little bridges.
Matera, Italy | People have lived in its caves for thousands of years. Some of them are hotels now.
Mawlynnong, India | A village in Meghalaya, known for being spotless and for bridges nearby that are grown from living tree roots.
The Faroe Islands | Eighteen green islands between Scotland and Iceland, with more sheep than people. Some houses have grass on the roof.
Cappadocia, Turkey | Soft volcanic rock worn into cones and chimneys. Whole towns were carved underneath it.
Lake Baikal, Russia | The deepest lake in the world. It holds about a fifth of all the unfrozen fresh water on the surface of the Earth.
Coober Pedy, Australia | An opal mining town so hot that many people live underground. There is an underground church as well.
Hallstatt, Austria | A small town squeezed between a mountain and a lake, with one of the oldest salt mines in the world.
Luang Prabang, Laos | Early each morning, lines of monks walk through the old town to collect food.
Rapa Nui, Chile | Also called Easter Island. Nearly a thousand giant stone figures stand or lie around it, most of them with their backs to the sea.
Majuli, India | A huge island in the Brahmaputra river in Assam, where people make masks for plays. The river keeps wearing it away.
Zhangye Danxia, China | Hills striped in red, orange and yellow. The colours are layers of sandstone and minerals.
Ushuaia, Argentina | It calls itself the end of the world. Most ships to Antarctica leave from here.
Ittoqqortoormiit, Greenland | One of the most remote towns anywhere, with a few hundred people. The sea around it is frozen for most of the year.
The Darvaza crater, Turkmenistan | People call it the Door to Hell: a pit in the desert where leaking gas has burned for more than fifty years. The fire has shrunk a lot lately.`);
const clouds = pairs(`
Cumulus, cirrus, stratus | Cumulus are the puffy white ones with flat bases. Cirrus are thin and feathery, very high up and made of ice. Stratus is a flat grey blanket.
Cumulonimbus, altocumulus, fog | Cumulonimbus is the towering storm cloud with a flat top like an anvil. Altocumulus is a sky full of small tufts. Fog is simply a stratus cloud touching the ground.
Nimbostratus, stratocumulus, cirrostratus | Nimbostratus is thick, dark and rains for hours. Stratocumulus is low and lumpy with gaps of blue. Cirrostratus is a thin veil that can put a ring around the sun or moon.
Lenticular, mammatus, contrail | Lenticular clouds look like stacked saucers and form near mountains. Mammatus hang in soft pouches under storm clouds. Contrails are the trails of ice behind aeroplanes.`);

/* ---------- step by step ---------- */
const guide = (t, steps, end = '') => ({ t, steps: lines(steps), d: end });
const knots = [guide('A bowline', `Use a shoelace or a charging cable. Let one end hang long and keep hold of the short end.
Make a small loop in the long part, with the short-end side lying on top.
Push the short end up through the loop from below.
Take it around behind the long part.
Bring it back down through the same small loop.
Hold the short end and its side of the big loop together, and pull the long part to tighten.`, 'People remember it like this: the rabbit comes out of the hole, goes round the tree, and goes back down the hole.')];
const juggles = [guide('Three-ball juggling, with socks', `One sock. Throw it from hand to hand in an arc that peaks at eye level. Keep going until it is boring.
Two socks, one in each hand. Throw the first. When it is at its highest, throw the second underneath it. Catch, catch, stop.
Do that starting with your other hand too. This is the whole secret, so stay here for a while.
Three socks. Put two in the hand you start with. Throw one, then each time a sock reaches its highest point, throw the next.
Stop after three throws and three catches. Then try for four.
If you keep walking forwards, stand facing a wall.`, 'Drops are normal. They mean you are doing it.')];
const coins = [guide('The French drop', `Hold a coin by its edges between the thumb and fingertips of one hand, palm up.
Bring your other hand over it, as if to take it. Put the thumb behind the coin and the fingers in front.
While the coin is hidden by those fingers, let it fall quietly into the palm below.
Close the taking hand as if it holds the coin, and move it away.
Look at the hand you moved. This matters most: people look where you look.
Let the other hand drop, relaxed. Then open the empty hand slowly.`, 'Practise by really taking the coin a few times. The pretend version should look the same.')];
const stretches = [guide('Ten easy minutes', `Neck: let your right ear sink towards your right shoulder. Half a minute, then the left.
Shoulders: ten slow circles back, ten forward.
Chest: join your hands behind your back and lift them a little. Half a minute.
Side bend: one arm up and over, half a minute on each side.
Cat and cow: on hands and knees, round your back, then let it dip. Ten slow times.
Child’s pose: sit back on your heels, arms stretched forward, forehead down. One minute.
Legs: sit with them straight and reach towards your feet, knees soft. One minute.
Hips: put the soles of your feet together and let your knees drop. One minute.
Lie on your back and hug your knees. One minute.
Lie flat and do nothing at all until you feel like getting up.`, 'It should feel like a pull and never like pain.')];
const necks = [guide('Five easy minutes', `Sit up and let your shoulders drop.
Lift them to your ears, hold for three seconds, let go. Five times.
Roll them backwards slowly, ten times.
Turn your head to look over one shoulder, breathe out, then the other. Five times each.
Let one ear sink towards your shoulder. Half a minute on each side.
Pull your chin straight back, as if making a double chin. Hold for three seconds, five times.
Squeeze your shoulder blades together, hold, let go. Ten times.`, 'Stop if anything hurts or makes you dizzy.')];
const workouts = [
  guide('Five minutes, no equipment', `Squats, 40 seconds. Rest 20.
Push-ups, against a wall or on your knees if you like, 40 seconds. Rest 20.
Glute bridges, 40 seconds. Rest 20.
Plank, as long as you can up to 40 seconds. Rest 20.
Marching on the spot with high knees, 40 seconds. Done.`, 'Skip anything that does not suit your body.'),
  guide('Five quiet minutes', `Slow squats, 40 seconds. Rest 20.
Lunges backwards, swapping legs, 40 seconds. Rest 20.
Side plank, 20 seconds on each side. Rest 20.
Calf raises, slowly, 40 seconds. Rest 20.
Dead bug: on your back, lower the opposite arm and leg, 40 seconds. Done.`, 'No jumping, so the people downstairs will never know.'),
  guide('Five bouncy minutes', `Jumping jacks, 40 seconds. Rest 20.
Squats with a small jump, 40 seconds. Rest 20.
Mountain climbers, 40 seconds. Rest 20.
Skipping with an invisible rope, 40 seconds. Rest 20.
Dance as badly as possible, 40 seconds. Done.`, 'Drink some water after this one.')];

/* ---------- short poems, all old enough to belong to everybody ---------- */
const poems = [
  ['Who Has Seen the Wind?', 'Christina Rossetti', `Who has seen the wind?
Neither I nor you:
But when the leaves hang trembling,
The wind is passing through.

Who has seen the wind?
Neither you nor I:
But when the trees bow down their heads,
The wind is passing by.`],
  ['“Hope” is the thing with feathers', 'Emily Dickinson', `“Hope” is the thing with feathers
That perches in the soul,
And sings the tune without the words,
And never stops at all,

And sweetest in the gale is heard;
And sore must be the storm
That could abash the little bird
That kept so many warm.

I’ve heard it in the chillest land,
And on the strangest sea;
Yet, never, in extremity,
It asked a crumb of me.`],
  ['I Wandered Lonely as a Cloud', 'William Wordsworth', `I wandered lonely as a cloud
That floats on high o’er vales and hills,
When all at once I saw a crowd,
A host, of golden daffodils;
Beside the lake, beneath the trees,
Fluttering and dancing in the breeze.

Continuous as the stars that shine
And twinkle on the milky way,
They stretched in never-ending line
Along the margin of a bay:
Ten thousand saw I at a glance,
Tossing their heads in sprightly dance.

The waves beside them danced; but they
Out-did the sparkling waves in glee:
A poet could not but be gay,
In such a jocund company:
I gazed—and gazed—but little thought
What wealth the show to me had brought:

For oft, when on my couch I lie
In vacant or in pensive mood,
They flash upon that inward eye
Which is the bliss of solitude;
And then my heart with pleasure fills,
And dances with the daffodils.`],
  ['I’m Nobody! Who are you?', 'Emily Dickinson', `I’m nobody! Who are you?
Are you nobody, too?
Then there’s a pair of us — don’t tell!
They’d banish us, you know.

How dreary to be somebody!
How public, like a frog
To tell your name the livelong day
To an admiring bog!`],
  ['My Heart Leaps Up', 'William Wordsworth', `My heart leaps up when I behold
A rainbow in the sky:
So was it when my life began;
So is it now I am a man;
So be it when I shall grow old,
Or let me die!
The Child is father of the Man;
And I could wish my days to be
Bound each to each by natural piety.`],
  ['Ozymandias', 'Percy Bysshe Shelley', `I met a traveller from an antique land
Who said: Two vast and trunkless legs of stone
Stand in the desert. Near them, on the sand,
Half sunk, a shattered visage lies, whose frown,
And wrinkled lip, and sneer of cold command,
Tell that its sculptor well those passions read
Which yet survive, stamped on these lifeless things,
The hand that mocked them and the heart that fed:
And on the pedestal these words appear:
“My name is Ozymandias, king of kings:
Look on my works, ye Mighty, and despair!”
Nothing beside remains. Round the decay
Of that colossal wreck, boundless and bare
The lone and level sands stretch far away.`],
  ['Happy Thought', 'Robert Louis Stevenson', `The world is so full of a number of things,
I’m sure we should all be as happy as kings.`],
  ['The Eagle', 'Alfred, Lord Tennyson', `He clasps the crag with crooked hands;
Close to the sun in lonely lands,
Ring’d with the azure world, he stands.

The wrinkled sea beneath him crawls;
He watches from his mountain walls,
And like a thunderbolt he falls.`],
].map(([t, by, text]) => ({ t, by, text }));

/* ---------- sums, made up on the spot, each a little harder ---------- */
const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const makeSums = () => {
  const a = r(3, 9), b = r(4, 9), c = r(12, 19), e = r(3, 8), f = r(21, 49), g = r(3, 9), k = r(12, 25), m = r(13, 19), n = r(11, 19), q = r(6, 12) * 5, d = r(3, 9), dd = r(12, 29);
  return [
    [`${r(11, 29)} + ${r(5, 9)}`], [`${a} × ${b}`], [`${r(41, 89)} − ${r(12, 29)}`], [`${c} × ${e}`], [`${d * dd} ÷ ${d}`],
    [`${f} × ${g}`], [`${q}% of ${k * 20}`], [`${r(120, 480)} + ${r(130, 490)}`], [`${m} × ${n}`], [`${r(21, 39)}²`],
  ].map(([t]) => ({ t, a: sum(t) }));
};
export const sum = t => {
  const n = (t.match(/\d+/g) || []).map(Number);
  return t.includes('²') ? n[0] ** 2 : t.includes('%') ? n[0] * n[1] / 100 : t.includes('×') ? n[0] * n[1] : t.includes('÷') ? n[0] / n[1] : t.includes('+') ? n[0] + n[1] : n[0] - n[1];
};

/* ---------- a word for every letter ---------- */
export const COUNTRIES = lines(`
Afghanistan
Albania
Algeria
Andorra
Angola
Antigua and Barbuda = Antigua
Argentina
Armenia
Australia
Austria
Azerbaijan
Bahamas
Bahrain
Bangladesh
Barbados
Belarus
Belgium
Belize
Benin
Bhutan
Bolivia
Bosnia and Herzegovina = Bosnia
Botswana
Brazil
Brunei
Bulgaria
Burkina Faso
Burundi
Cambodia
Cameroon
Canada
Cape Verde = Cabo Verde
Central African Republic
Chad
Chile
China
Colombia
Comoros
Congo = Republic of the Congo = Congo Brazzaville
Costa Rica
Croatia
Cuba
Cyprus
Czechia = Czech Republic
Democratic Republic of the Congo = DR Congo = DRC
Denmark
Djibouti
Dominica
Dominican Republic
East Timor
Ecuador
Egypt
El Salvador
England
Equatorial Guinea
Eritrea
Estonia
Eswatini
Ethiopia
Fiji
Finland
France
Gabon
Gambia
Georgia
Germany
Ghana
Greece
Grenada
Guatemala
Guinea
Guinea-Bissau
Guyana
Haiti
Honduras
Hungary
Iceland
India
Indonesia
Iran
Iraq
Ireland
Israel
Italy
Ivory Coast
Jamaica
Japan
Jordan
Kazakhstan
Kenya
Kiribati
Kosovo
Kuwait
Kyrgyzstan
Laos
Latvia
Lebanon
Lesotho
Liberia
Libya
Liechtenstein
Lithuania
Luxembourg
Madagascar
Malawi
Malaysia
Maldives
Mali
Malta
Marshall Islands
Mauritania
Mauritius
Mexico
Micronesia
Moldova
Monaco
Mongolia
Montenegro
Morocco
Mozambique
Myanmar
Namibia
Nauru
Nepal
Netherlands
New Zealand
Nicaragua
Niger
Nigeria
North Korea
North Macedonia
Northern Ireland
Norway
Oman
Pakistan
Palau
Palestine
Panama
Papua New Guinea
Paraguay
Peru
Philippines
Poland
Portugal
Qatar
Romania
Russia
Rwanda
Saint Kitts and Nevis = St Kitts and Nevis
Saint Lucia = St Lucia
Saint Vincent and the Grenadines = St Vincent
Samoa
San Marino
Sao Tome and Principe
Saudi Arabia
Scotland
Senegal
Serbia
Seychelles
Sierra Leone
Singapore
Slovakia
Slovenia
Solomon Islands
Somalia
South Africa
South Korea
South Sudan
Spain
Sri Lanka
Sudan
Suriname
Sweden
Switzerland
Syria
Taiwan
Tajikistan
Tanzania
Thailand
Timor-Leste
Togo
Tonga
Trinidad and Tobago = Trinidad
Tunisia
Turkey = Turkiye
Turkmenistan
Tuvalu
Uganda
Ukraine
United Arab Emirates = UAE
United Kingdom = UK
United States = United States of America = USA = US
Uruguay
Uzbekistan
Vanuatu
Vatican City = Vatican
Venezuela
Vietnam
Wales
Yemen
Zambia
Zimbabwe`).map(l => l.split(' = '));

/* ---------- which deck an idea opens ---------- */
// how: topic, riddle (hint, then answer), code, twist, word, lang, thanks, guide, tell, curve, poem
export const DECKS = {
  flowers: { h: 'Paint a flower', l: 'How about', how: 'topic', list: flowers },
  animals: { h: 'Paint an animal', l: 'How about', how: 'topic', list: animals },
  skies: { h: 'Paint one smooth sky', l: 'Try', how: 'topic', list: skies },
  doodles: { h: 'Fill a sticky note', l: 'Fill it with', how: 'topic', list: doodles },
  mandalas: { h: 'Draw a mandala', l: 'Build it from', how: 'topic', list: mandalas },
  round: { h: 'Ten circles', l: 'Turn them into', how: 'topic', list: round, art: 'circles' },
  covers: { h: 'Redesign a book cover', l: 'Make one for', how: 'topic', list: covers },
  blinds: { h: 'Draw without looking', l: 'Draw', how: 'topic', list: blinds },
  letters2: { h: 'Practise calligraphy', l: 'Write', how: 'topic', list: letters2 },
  objects: { h: 'One object, ten ways', l: 'Photograph', how: 'topic', list: objects },
  shades: { h: 'Look for good shadows', l: 'Find', how: 'topic', list: shades },
  colours: { h: 'A one-colour photo walk', l: 'Photograph only', how: 'topic', list: colours },
  photos: { h: 'One photo you like', l: 'Look for', how: 'topic', list: photos },
  playlists: { h: 'A playlist for one mood', l: 'Ten songs for', how: 'topic', list: playlists },
  genres: { h: 'Music you never play', l: 'Listen to some', how: 'topic', list: genres },
  sixwords: { h: 'A story in six words', l: 'Write about', how: 'topic', list: sixwords },
  rhymes: { h: 'A two-line rhyme', l: 'Rhyme about', how: 'topic', list: rhymes },
  people: { h: 'Write a letter', l: 'Write to', how: 'topic', list: people },
  goods: { h: 'One good thing', l: 'Write about', how: 'topic', list: goods },
  riddles: { h: 'Riddles', how: 'riddle', list: riddles },
  maths: { h: 'A maths problem', how: 'riddle', list: maths },
  coding: { h: 'A coding problem', how: 'code', list: coding },
  curves: { h: 'Sketch a curve', l: 'On paper, draw', how: 'curve', list: curves },
  twisters: { h: 'Tongue twisters', how: 'twist', list: twisters },
  words: { h: 'One new word', how: 'word', list: words },
  langs: { h: 'A few new words', how: 'lang', list: LANGS },
  thanks: { h: 'Say thank you', how: 'thanks', list: LANGS },
  how: { h: 'How it works', how: 'tell', list: how },
  space: { h: 'Near a black hole', how: 'tell', list: space },
  shortcuts: { h: 'A useful shortcut', how: 'tell', list: shortcuts },
  places: { h: 'A place on the map', how: 'tell', list: places },
  clouds: { h: 'Three clouds', how: 'tell', list: clouds },
  poems: { h: 'One poem', how: 'poem', list: poems },
  knots: { h: 'Tie a bowline', how: 'guide', list: knots },
  juggles: { h: 'Learn to juggle', how: 'guide', list: juggles },
  coins: { h: 'A coin trick', how: 'guide', list: coins },
  stretches: { h: 'Stretch', how: 'guide', list: stretches },
  necks: { h: 'Neck and shoulders', how: 'guide', list: necks },
  workouts: { h: 'A short workout', how: 'guide', list: workouts },
};
