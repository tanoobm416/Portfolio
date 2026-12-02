const chapters = [
  {
    kicker: 'Before the madness',
    title: '“I saw it coming.”',
    text: 'Thanos watched Titan collapse after his people rejected his plan. In his telling, they mistook hope for a way out. He carries that lesson into every choice that follows.',
    image: 'titan.webp',
    alt: 'An illustration from the book of Titan breaking apart.'
  },
  {
    kicker: 'Six forces, one will',
    title: 'Who decides the weight?',
    text: 'Thanos weighs the lives he would take against the deaths he believes he can prevent. The six Infinity Stones give him the power to make that calculation for everyone.',
    image: 'balance.webp',
    alt: 'A suspended sphere and pyramid from the book’s spread on balance.'
  },
  {
    kicker: 'The cost of love',
    title: 'Every victory demands something.',
    text: 'The pursuit of the Soul Stone makes the sacrifice personal. Thanos loses Gamora, and his account asks whether a loss he feels so deeply can justify the choice he made for her.',
    image: 'cost.webp',
    alt: 'Thanos seated alone, from the book’s spread on the cost of love.'
  }
];

const chapterButtons = [...document.querySelectorAll('[data-chapter]')];
const next = document.querySelector('#next');
let current = 0;

function showChapter(index) {
  current = index;
  const chapter = chapters[index];
  document.querySelector('#chapter-kicker').textContent = chapter.kicker;
  document.querySelector('#chapter-title').textContent = chapter.title;
  document.querySelector('#chapter-text').textContent = chapter.text;
  const image = document.querySelector('#chapter-image');
  image.src = 'assets/' + chapter.image;
  image.alt = chapter.alt;
  chapterButtons.forEach((button, position) => {
    button.setAttribute('aria-pressed', String(position === index));
  });
  next.firstChild.nodeValue = index === chapters.length - 1 ? 'Consider the verdict ' : 'Next chapter ';
}

chapterButtons.forEach((button, index) => {
  button.addEventListener('click', () => showChapter(index));
});

next.addEventListener('click', () => {
  if (current < chapters.length - 1) {
    showChapter(current + 1);
    return;
  }
  location.hash = 'verdict';
  document.querySelector('[data-verdict]').focus({ preventScroll: true });
});

const verdicts = {
  saved: 'If the lives he claims to have saved justify his choice, who could ever verify the future he says he prevented?',
  chose: 'If the people he claimed to save had no say, whose idea of salvation did his victory serve?'
};
const choices = [...document.querySelectorAll('[data-verdict]')];

choices.forEach(button => {
  button.addEventListener('click', () => {
    choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
    document.querySelector('#reflection').textContent = verdicts[button.dataset.verdict];
  });
});
