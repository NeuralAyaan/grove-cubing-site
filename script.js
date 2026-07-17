// =========================================================
// 1) MOBILE NAV TOGGLE
// Opens/closes the menu on small screens when the hamburger
// button is tapped.
// =========================================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// close the menu automatically once a link is tapped
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

// =========================================================
// 2) LIVE SCRAMBLE TICKER
// Generates a random, WCA-style scramble (like you'd see on
// a competition timer) and cycles a new one every few seconds.
// This is just for visual flavor - it's not solving anything,
// it's simply picking random face moves.
// =========================================================
const FACES = ['R', 'L', 'U', 'D', 'F', 'B'];
const MODIFIERS = ['', "'", '2'];
const SCRAMBLE_LENGTH = 12;

function oppositeFace(face) {
  const pairs = { R: 'L', L: 'R', U: 'D', D: 'U', F: 'B', B: 'F' };
  return pairs[face];
}

function generateScramble(length = SCRAMBLE_LENGTH) {
  const moves = [];
  let lastFace = null;
  let secondLastFace = null;

  while (moves.length < length) {
    const face = FACES[Math.floor(Math.random() * FACES.length)];

    // avoid repeating the same face twice in a row, and avoid
    // turning a face right after its opposite face twice in a row
    // (this mirrors how real WCA scramblers avoid redundant moves)
    if (face === lastFace) continue;
    if (face === secondLastFace && oppositeFace(face) === lastFace) continue;

    const modifier = MODIFIERS[Math.floor(Math.random() * MODIFIERS.length)];
    moves.push(face + modifier);

    secondLastFace = lastFace;
    lastFace = face;
  }

  return moves.join(' ');
}

const scrambleEl = document.getElementById('scrambleText');

function updateScramble() {
  if (!scrambleEl) return;
  scrambleEl.style.opacity = 0;
  setTimeout(() => {
    scrambleEl.textContent = generateScramble();
    scrambleEl.style.opacity = 1;
  }, 250);
}

updateScramble();
setInterval(updateScramble, 4000);
