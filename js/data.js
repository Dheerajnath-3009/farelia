// Categories, moods and the ideas shown in Discover and on first run.

// moods: P productive, R relax, L learn, C creative, H challenge, E entertain
export const CATS = [
  { id: 'book', name: 'Reading', pic: 'book', fly: 'book', color: '#a779dc', moods: 'RLE' },
  { id: 'art', name: 'Art and making', pic: 'brush', fly: 'art', color: '#f58a55', moods: 'CRP' },
  { id: 'move', name: 'Sport and moving', pic: 'shuttle', fly: 'move', color: '#f4bf2a', moods: 'HE' },
  { id: 'mind', name: 'Curious things', pic: 'flask', fly: 'mind', color: '#46b98a', moods: 'LHP' },
  { id: 'out', name: 'Out and about', pic: 'hill', fly: 'out', color: '#9dbb45', moods: 'RH' },
  { id: 'watch', name: 'Films and shows', pic: 'film', fly: 'watch', color: '#dd5f4e', moods: 'ER' },
  { id: 'food', name: 'Food', pic: 'pot', fly: 'food', color: '#cf9350', moods: 'CP' },
  { id: 'play', name: 'Games', pic: 'dice', fly: 'play', color: '#8c97b2', moods: 'EH' },
  { id: 'music', name: 'Music and dance', pic: 'music', fly: 'music', color: '#e283a6', moods: 'EC' },
  { id: 'word', name: 'Words and languages', pic: 'talk', fly: 'word', color: '#48b3ae', moods: 'LCP' },
  { id: 'rest', name: 'Rest', pic: 'moon', fly: 'rest', color: '#8dbf86', moods: 'R' },
];

export const MOODS = [
  { id: 'R', name: 'I want to relax', short: 'something relaxing', pic: 'cup' },
  { id: 'E', name: 'Entertain me', short: 'something entertaining', pic: 'film' },
  { id: 'C', name: 'I want to make something', short: 'something creative', pic: 'brush' },
  { id: 'L', name: 'I want to learn something', short: 'something to learn', pic: 'star' },
  { id: 'H', name: 'I want a challenge', short: 'a challenge', pic: 'hill' },
  { id: 'P', name: 'I want to be productive', short: 'something productive', pic: 'sun' },
];
export const TIMES = [[5, '5 min'], [10, '10 min'], [15, '15 min'], [30, '30 min'], [60, '1 hour'], [0, 'No limit']];
export const DURATIONS = [[5, '5 min'], [10, '10 min'], [15, '15 min'], [30, '30 min'], [60, '1 hour'], [120, '2 hours']];
export const LEVELS = ['Easy', 'Medium', 'Tricky'];

export const INTERESTS = [
  ['Reading', 'book'], ['Films and shows', 'watch'], ['Art', 'art'], ['Music', 'music'], ['Dance', 'music'], ['Travel', 'out'], ['Outdoors', 'out'], ['Games', 'play'],
  ['Cooking', 'food'], ['Fitness', 'move'], ['Languages', 'word'], ['Writing', 'word'], ['Science', 'mind'], ['Maths', 'mind'], ['Technology', 'mind'], ['Photography', 'art'],
  ['Creative projects', 'art'], ['New skills', 'mind'], ['Personal growth', 'rest'],
];
export const KINDS = [['Relaxing', 'R'], ['Entertaining', 'E'], ['Creative', 'C'], ['Educational', 'L'], ['Intellectual', 'L'], ['Adventurous', 'H'], ['Productive', 'P']];

export const STATUS = { todo: ['Not started', 'seed'], doing: ['In progress', 'leaf'], paused: ['Paused', 'pause'], done: ['Finished', 'bfly'], archived: ['Archived', 'box'] };

export const TOPICS = [
  ['art', 'Art and design', 'brush'], ['books', 'Books', 'book'], ['watch', 'Films and shows', 'film'], ['skills', 'Interesting skills', 'talk'],
  ['out', 'Outdoors', 'hill'], ['games', 'Games and puzzles', 'chess'], ['music', 'Music and dance', 'dance'], ['science', 'Science and tech', 'star'],
  ['cook', 'Cooking', 'waffle'], ['photo', 'Photography', 'camera'], ['make', 'Creative challenges', 'pen'], ['lab', 'Small experiments', 'flask'],
  ['odd', 'Unusual hobbies', 'puzzle'], ['self', 'For yourself', 'cup'],
];

// id, picture, category, topic, minutes, moods, can be repeated, title, description, extra
const RAW = [
  ['paint-flowers', 'bloom', 'art', 'art', 60, 'CR', 1, 'Paint a flower', 'Pick one flower and paint it as loosely as you like. Watercolour is forgiving.'],
  ['paint-fish', 'fish', 'art', 'art', 60, 'CR', 1, 'Paint a fish', 'Koi are a good start: one curved body, a few orange patches, lots of water.'],
  ['gradient', 'brush', 'art', 'art', 15, 'CR', 1, 'Paint one smooth sky', 'Two colours, one wet brush, and see how softly you can make them meet.'],
  ['blind', 'pen', 'art', 'art', 5, 'CE', 1, 'Draw without looking at the paper', 'Choose an object, keep your eyes on it, and do not lift the pen. It will look ridiculous.'],
  ['palette', 'brush', 'art', 'art', 10, 'CR', 1, 'Collect a colour palette', 'Find five colours in the room that look good together and mix or note them down.'],
  ['mandala', 'spark', 'art', 'art', 30, 'CR', 1, 'Draw a mandala', 'Start with a small circle and keep adding rings until the page is full.'],

  ['novel', 'book', 'book', 'books', 30, 'RE', 0, 'Read that novel on your list', 'A chapter at a time is plenty.', { mode: 'count', unit: 'pages', total: 300 }],
  ['potter', 'wand', 'book', 'books', 30, 'RE', 1, 'Go back to Harry Potter', 'Open your favourite one at your favourite chapter.', { author: 'J. K. Rowling' }],
  ['hobbit', 'book', 'book', 'books', 30, 'RE', 0, 'The Hobbit', 'A comfortable homebody gets talked into an adventure with thirteen dwarves.', { author: 'J. R. R. Tolkien' }],
  ['malgudi', 'book', 'book', 'books', 15, 'RE', 0, 'Malgudi Days', 'Short stories from a small imaginary town in South India. Easy to read one at a time.', { author: 'R. K. Narayan' }],
  ['christie', 'book', 'book', 'books', 30, 'EH', 0, 'And Then There Were None', 'Ten strangers, one island, and a very neat mystery. Try to guess before the end.', { author: 'Agatha Christie' }],
  ['prince', 'star', 'book', 'books', 30, 'RL', 0, 'The Little Prince', 'A small book about a boy from a very small planet. You can finish it in an evening.', { author: 'Antoine de Saint-Exupéry' }],
  ['austen', 'book', 'book', 'books', 30, 'RE', 0, 'Pride and Prejudice', 'Two stubborn people and a lot of excellent conversation.', { author: 'Jane Austen' }],
  ['illusions', 'book', 'book', 'books', 30, 'RE', 0, 'The Palace of Illusions', 'The Mahabharata told by Draupadi.', { author: 'Chitra Banerjee Divakaruni' }],
  ['poem', 'book', 'book', 'books', 5, 'RL', 1, 'Read one poem slowly', 'Then read it again out loud.'],

  ['bollywood', 'film', 'watch', 'watch', 0, 'ER', 1, 'Watch a Bollywood film', 'An old favourite or one everyone else has seen. Snacks recommended.'],
  ['sitcom', 'tv', 'watch', 'watch', 30, 'ER', 1, 'Watch a sitcom episode', 'One episode of something that always makes you laugh.'],
  ['documentary', 'film', 'watch', 'watch', 60, 'LR', 1, 'Watch a nature documentary', 'Pick an animal you know nothing about.'],
  ['ghibli', 'film', 'watch', 'watch', 120, 'ER', 0, 'Watch My Neighbor Totoro', 'A gentle film with two sisters, a forest and a very large friend.'],
  ['oldfilm', 'film', 'watch', 'watch', 120, 'ER', 1, 'Watch a film older than you', 'Ask someone in the family for their favourite.'],
  ['shorts', 'film', 'watch', 'watch', 15, 'ER', 1, 'Watch an animated short film', 'A whole story in under fifteen minutes.'],

  ['telugu', 'talk', 'word', 'skills', 10, 'LH', 1, 'Pick up some Telugu', 'Start with three: namaskaram (hello), dhanyavadalu (thank you), ela unnavu (how are you).', { mode: 'count', unit: 'words', total: 50 }],
  ['reel', 'clip', 'art', 'skills', 30, 'CE', 1, 'Edit a reel', 'Use clips you already have and cut them to one song you love.'],
  ['calligraphy', 'pen', 'art', 'skills', 30, 'CR', 1, 'Practise calligraphy', 'Write one word ten times and circle the best one.'],
  ['knots', 'leaf', 'mind', 'skills', 10, 'LH', 0, 'Learn to tie a bowline knot', 'A loop that holds tight and still comes undone easily.'],
  ['juggle', 'dice', 'move', 'skills', 15, 'HE', 1, 'Learn to juggle', 'Start with two rolled-up socks. Socks do not roll under the bed.', { mode: 'percent' }],
  ['sign', 'talk', 'word', 'skills', 15, 'LH', 0, 'Spell your name in sign language', 'Learn the letters of your name, then try a friend’s.'],
  ['piano', 'music', 'music', 'skills', 30, 'LCH', 0, 'Learn one song on an instrument', 'One song you really like, four bars at a time.', { mode: 'percent' }],

  ['walk', 'walk', 'out', 'out', 30, 'R', 1, 'Go for an evening walk', 'No destination needed. Leave the phone in your pocket.'],
  ['trip', 'hill', 'out', 'out', 30, 'CRP', 0, 'Plan a trip to the mountains', 'Choose a place, how to get there, and one thing you want to see.', { mode: 'steps', steps: ['Pick a place', 'Work out how to get there', 'Find somewhere to stay', 'Make a packing list'] }],
  ['map', 'plane', 'out', 'out', 10, 'RE', 1, 'Explore a random place on the map', 'Close your eyes, put a finger on a map, and find out what is there.'],
  ['cycle', 'bike', 'out', 'out', 60, 'HR', 1, 'Go cycling', 'Take a road you have not taken before.'],
  ['sunset', 'sun', 'out', 'out', 15, 'R', 1, 'Watch the sunset properly', 'From start to finish, without doing anything else.'],
  ['birds', 'leaf', 'out', 'out', 15, 'RL', 1, 'Count birds from a window', 'Write down every kind you see in fifteen minutes.'],
  ['newplace', 'boat', 'out', 'out', 120, 'HE', 1, 'Visit somewhere new in your own city', 'A park, a museum, a market or a street you always pass.'],

  ['chess', 'chess', 'play', 'games', 15, 'EH', 1, 'Play a casual game of chess', 'Nobody is keeping score.'],
  ['tt', 'paddle', 'move', 'games', 30, 'EH', 1, 'Play table tennis', 'A few friendly rounds. Practise one new serve.'],
  ['badminton', 'shuttle', 'move', 'games', 60, 'EH', 1, 'Play badminton', 'Call someone and find a court, or just a bit of open space.'],
  ['sudoku', 'puzzle', 'play', 'games', 15, 'HR', 1, 'Solve a sudoku', 'Pick a level slightly above comfortable.'],
  ['crossword', 'puzzle', 'play', 'games', 15, 'HRL', 1, 'Do a small crossword', 'Guessing wildly is allowed.'],
  ['cards', 'dice', 'play', 'games', 30, 'E', 1, 'Play a card game with someone', 'Teach them one they do not know.'],
  ['jigsaw', 'puzzle', 'play', 'games', 60, 'RH', 0, 'Do a jigsaw puzzle', 'Edges first, or be brave and start in the middle.', { mode: 'percent' }],

  ['garba', 'dance', 'music', 'music', 30, 'ECH', 1, 'Practise some garba', 'Put on one song and learn a new step.'],
  ['dance', 'dance', 'music', 'music', 5, 'E', 1, 'Dance to one song', 'Door closed, volume up.'],
  ['choreo', 'dance', 'music', 'music', 30, 'CEH', 0, 'Learn a dance from a film song', 'Eight counts at a time.', { mode: 'percent' }],
  ['album', 'music', 'music', 'music', 60, 'RE', 1, 'Listen to a whole album', 'In order, lying down, doing nothing else.'],
  ['playlist', 'music', 'music', 'music', 15, 'CE', 1, 'Make a playlist for one mood', 'Rainy evening, long drive, cooking alone. Ten songs.'],
  ['genre', 'guitar', 'music', 'music', 15, 'LE', 1, 'Try a kind of music you never play', 'Three songs before you decide.'],

  ['coding', 'code', 'mind', 'science', 30, 'HL', 1, 'Crack one random coding puzzle', 'Just one.'],
  ['diffeq', 'sum', 'mind', 'science', 15, 'HL', 1, 'Solve a differential equation for fun', 'Try dy/dx = xy. Separate, integrate, feel smug.'],
  ['integral', 'sum', 'mind', 'science', 10, 'HL', 1, 'Do one satisfying integral', 'Try x times e to the x, by parts.'],
  ['graph', 'sum', 'mind', 'science', 10, 'LCH', 1, 'Sketch a curve by hand', 'Draw x sin(x) without a calculator, then check how close you were.'],
  ['constellation', 'star', 'mind', 'science', 15, 'RL', 0, 'Find Orion in the sky', 'Look for three stars in a straight line. That is his belt.'],
  ['blackhole', 'star', 'mind', 'science', 15, 'L', 0, 'Find out what happens near a black hole', 'Start with why time slows down there.'],
  ['python', 'code', 'mind', 'science', 30, 'LP', 0, 'Learn a little Python', 'Write a program that picks your dinner.', { mode: 'percent' }],

  ['waffles', 'waffle', 'food', 'cook', 30, 'CR', 1, 'Make waffles', 'Crisp outside, soft inside, and far too much on top.'],
  ['mug', 'cup', 'food', 'cook', 10, 'CE', 1, 'Make a mug cake', 'A small cake in a few minutes. Take it out before it looks done.'],
  ['chai', 'cup', 'food', 'cook', 15, 'RC', 1, 'Make a really good cup of chai', 'Crush the ginger and cardamom fresh.'],
  ['newrecipe', 'pot', 'food', 'cook', 60, 'CHP', 1, 'Cook something you have never made', 'Choose a dish you usually order.'],
  ['pasta', 'pot', 'food', 'cook', 30, 'CP', 1, 'Make pasta sauce from scratch', 'Tomatoes, garlic, patience.'],
  ['familyrecipe', 'pot', 'food', 'cook', 60, 'CL', 0, 'Learn a family recipe', 'Ask for the real measurements. You may not get them.'],

  ['oneobject', 'camera', 'art', 'photo', 10, 'CH', 1, 'Photograph one object ten ways', 'Change the angle, the light or the distance each time.'],
  ['shadows', 'camera', 'art', 'photo', 15, 'CR', 1, 'Look for good shadows', 'Late afternoon light works best.'],
  ['colourwalk', 'camera', 'art', 'photo', 30, 'CR', 1, 'Take a one-colour photo walk', 'Choose a colour and photograph only that.'],
  ['album-sort', 'camera', 'art', 'photo', 30, 'PR', 1, 'Make an album of your best photos', 'Pick twenty from this year and let the rest be.'],

  ['sixword', 'pen', 'word', 'make', 5, 'C', 1, 'Write a story in six words', 'It is harder and more fun than it sounds.'],
  ['letter', 'pen', 'word', 'make', 15, 'CR', 1, 'Write someone a letter', 'On paper. You can decide later whether to send it.'],
  ['cover', 'brush', 'art', 'make', 30, 'C', 1, 'Redesign a book cover', 'Choose a book you love and give it a better one.'],
  ['collage', 'clip', 'art', 'make', 30, 'CR', 1, 'Make a collage from scraps', 'Tickets, wrappers, old magazines, one good glue stick.'],
  ['journal', 'pen', 'word', 'make', 10, 'CR', 1, 'Write about one good thing from today', 'Small things count.'],
  ['room', 'sun', 'art', 'make', 30, 'PC', 1, 'Rearrange one corner of your room', 'A shelf or a desk is enough.'],

  ['volcano', 'flask', 'mind', 'lab', 15, 'LE', 0, 'Make a kitchen volcano', 'Baking soda, vinegar and a tray underneath.'],
  ['pepper', 'flask', 'mind', 'lab', 5, 'LE', 0, 'Make pepper run away', 'Sprinkle pepper on water, then touch it with a soapy finger.'],
  ['celery', 'leaf', 'mind', 'lab', 5, 'LR', 0, 'Change the colour of a flower', 'Stand a white flower in water with food colouring and check it tomorrow.'],
  ['glider', 'plane', 'mind', 'lab', 10, 'LEH', 1, 'Find the best paper plane', 'Fold three designs and test which goes furthest.'],
  ['ink', 'pen', 'mind', 'lab', 15, 'LE', 0, 'Write with invisible ink', 'Lemon juice on paper. Warm it near a lamp to read it.'],

  ['origami', 'plane', 'art', 'odd', 15, 'CRL', 1, 'Fold an origami crane', 'The first one always looks a bit tired.'],
  ['embroidery', 'bloom', 'art', 'odd', 30, 'CR', 0, 'Embroider a tiny flower', 'On a tote bag, a pocket or an old handkerchief.'],
  ['stones', 'brush', 'art', 'odd', 30, 'CR', 1, 'Paint a stone', 'Then leave it somewhere for a stranger to find.'],
  ['press', 'leaf', 'art', 'odd', 10, 'CR', 1, 'Press some flowers', 'Put them between two sheets of paper inside a heavy book.'],
  ['cloud', 'boat', 'out', 'odd', 10, 'RL', 1, 'Learn the names of three clouds', 'Cumulus, cirrus, stratus. Then go and look for them.'],
  ['yoyo', 'dice', 'play', 'odd', 15, 'EH', 1, 'Learn a coin trick', 'Make a coin disappear, then annoy your family with it.'],

  ['nap', 'moon', 'rest', 'self', 20, 'R', 1, 'Take a nap', 'Twenty minutes, curtains closed.'],
  ['stretch', 'sun', 'rest', 'self', 10, 'RP', 1, 'Stretch for ten minutes', 'Neck, shoulders, back. Go slowly.'],
  ['tea', 'cup', 'rest', 'self', 10, 'R', 1, 'Sit with a warm drink', 'By a window if you have one.'],
  ['call', 'heart', 'rest', 'self', 15, 'RE', 1, 'Call someone you miss', 'You do not need a reason.'],
  ['face', 'bloom', 'rest', 'self', 15, 'R', 1, 'Do a face mask', 'Lie down until it is time to wash it off.'],
  ['desk', 'sun', 'rest', 'self', 10, 'P', 1, 'Tidy one small thing', 'One drawer. Not the whole room.'],
];
export const IDEAS = RAW.map(([id, pic, cat, topic, mins, moods, again, title, desc, extra = {}]) => ({ id, pic, cat, topic, mins, moods, again: !!again, title, desc, ...extra }));
export const idea = id => IDEAS.find(i => i.id === id);

export const STARTERS = ['paint-flowers', 'novel', 'walk', 'bollywood', 'chess', 'garba', 'waffles', 'nap', 'potter', 'paint-fish', 'badminton', 'reel', 'telugu', 'sitcom', 'diffeq', 'trip', 'tt', 'coding', 'documentary', 'integral', 'chai', 'map', 'playlist', 'origami'];

// Guess a category and picture from the words in a title.
const GUESS = [
  [/harry potter|hogwarts/i, 'book', 'wand'], [/\b(read|book|novel|chapter|poem|comic|manga)/i, 'book', 'book'],
  [/\b(table tennis|ping ?pong|\btt\b)/i, 'move', 'paddle'], [/\b(badminton|tennis|squash)/i, 'move', 'shuttle'], [/\b(chess)/i, 'play', 'chess'],
  [/\b(movie|film|cinema|bollywood|documentary)/i, 'watch', 'film'], [/\b(show|series|sitcom|episode|anime|watch)\b/i, 'watch', 'tv'],
  [/\b(waffle|pancake|cake|bake|cookie)/i, 'food', 'waffle'], [/\b(cook|recipe|pasta|dinner|lunch|biryani|make food)/i, 'food', 'pot'], [/\b(tea|chai|coffee)\b/i, 'food', 'cup'],
  [/\b(garba|dance|dandiya|choreo)/i, 'music', 'dance'], [/\b(guitar|ukulele|violin)/i, 'music', 'guitar'], [/\b(piano|sing|song|music|playlist|album|flute|drum)/i, 'music', 'music'],
  [/\b(photo|camera|shoot)/i, 'art', 'camera'], [/\b(reel|edit|video|vlog)/i, 'art', 'clip'], [/\bfish\b/i, 'art', 'fish'], [/\b(paint|draw|sketch|colou?r|art|doodle)/i, 'art', 'brush'],
  [/\b(knit|crochet|embroider|craft|origami|clay|pottery|sew)/i, 'art', 'bloom'],
  [/\b(cycl|bike)/i, 'out', 'bike'], [/\b(walk|stroll|garden|park)/i, 'out', 'walk'], [/\b(trek|hike|hik|mountain|camp)/i, 'out', 'hill'], [/\b(trip|travel|visit|explore|beach|flight)/i, 'out', 'plane'],
  [/\b(telugu|hindi|tamil|kannada|gujarati|marathi|french|spanish|german|japanese|korean|language|vocab)/i, 'word', 'talk'], [/\b(write|story|journal|letter|blog|diary)/i, 'word', 'pen'],
  [/\b(calculus|math|integral|equation|algebra|geometry)/i, 'mind', 'sum'], [/\b(code|coding|python|program|app|website|leetcode)/i, 'mind', 'code'], [/\b(star|space|astronom|planet|telescope)/i, 'mind', 'star'],
  [/\b(gym|run|swim|workout|yoga|football|cricket|exercise|skate|basketball)/i, 'move', 'sun'], [/\b(game|sudoku|puzzle|uno|cards|ludo|crossword)/i, 'play', 'dice'],
  [/\b(nap|sleep|rest|relax|chill|bath|face mask|meditat)/i, 'rest', 'moon'], [/\b(call|meet|friend)/i, 'rest', 'heart'], [/\b(learn|study|course|experiment|science)/i, 'mind', 'flask'],
];
export const guess = t => { const g = GUESS.find(([r]) => r.test(t)); return g && { cat: g[1], pic: g[2] }; };
