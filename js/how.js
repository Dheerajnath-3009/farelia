// How to play each of the bigger games, in a sheet that leaves the game where it was.
import { h, on, sheet, here } from './shell.js';
import { HOW } from './do.js';
import { man } from './games.js';

const steps = l => `<ol class="how">${l.map(t => `<li>${h(t)}</li>`).join('')}</ol>`;
const PIECES = [
  [1, 'Pawn', 'Goes one square forward, or two on its first move. It takes diagonally.'],
  [2, 'Knight', 'Two squares one way and one to the side. It can jump over pieces.'],
  [3, 'Bishop', 'Any distance, diagonally.'],
  [4, 'Rook', 'Any distance, in a straight line.'],
  [5, 'Queen', 'Any distance, straight or diagonally.'],
  [6, 'King', 'One square in any direction. Keep this one safe.'],
];
Object.assign(HOW, {
  sudoku: () => steps(['Fill every empty square with a number from 1 to 9.', 'Each row, each column and each box of nine has every number exactly once.', 'Tap a square, then a number. Tap the same number again to take it out.', 'Not sure yet? Turn on Notes to pencil in small numbers.', 'Stuck? Hint fills in a square, or points to one that is wrong.']),
  crossword: () => steps(['Tap a square to see its clue. The number after the clue is how many letters the answer has.', 'Type the answer with the letters below the grid.', 'Where two words cross, tap the square again to switch between across and down.', 'Every clue is also listed at the bottom. Tap one to go to it.', 'Check marks the letters that are wrong. Show a letter and Show the word give you the answer.']),
  jigsaw: () => steps(['Drag a piece from the bottom onto the picture. It clicks in when it is in the right place.', 'You can also tap a piece, then tap where it goes.', 'Pieces are always the right way up, so nothing needs turning.', 'Other pieces shows more of them. Edges only is a good way to begin.', 'Picture shows faintly what you are making.']),
  chess: () => `<p>Trap the other king so that it cannot get away. That is checkmate, and it wins the game.</p><ul class="pieces">${PIECES.map(([p, n, t]) => `<li>${man(p)}<span><b>${n}</b><br>${h(t)}</span></li>`).join('')}</ul><p>Drag a piece, or tap it and then a square. The dots show everywhere it can go.</p><p>If your king is attacked, you are in check and have to deal with it straight away.</p><p>A pawn that reaches the far side becomes a stronger piece, usually a queen.</p><p>Castling: if your king and a rook have not moved and nothing is between them, move the king two squares towards the rook and the rook hops over.</p>`,
});
on.how = () => sheet('How to play', `<div class="howto">${HOW[here().split('/')[1]]()}</div><button class="btn wide" data-close>Got it</button>`);
