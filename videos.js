// Each example is a public video in data/videos.csv where all three coding models agreed on the format label.
const clips = [
  {
    id: '7674823872344100113', handle: 'structpoint', time: '0:40',
    formatLabel: 'Step by step', countNote: '417 videos · 28.4% learning comments',
    title: 'Where does the weight of a car go on a bridge?',
    definition: 'A step-by-step video follows one physical or technical process from start to finish in the third person, explaining how each stage leads to the next without walking through failed naive designs.',
    why: 'Follow the weight of the car. It passes from the road surface to the beams, down through the piers, and into the soil. Each component explains what the next component handles.'
  },
  {
    id: '7715387819794976030', handle: 'theitfails', time: '1:17',
    formatLabel: 'Trial and error', countNote: '340 videos · 22.8% ego-play comments (clean)',
    title: 'How do you stop waves from washing over a seawall?',
    definition: 'In a trial-and-error (iterative failure-escalation) video, a naive design runs into a physical failure, receives a fix, and then hits a new failure—repeating across two or more rounds before revealing the real-world invention.',
    why: 'Waves spill over the straight wall, so the narrator curves the top to turn water back. Waves still erode the base, so rocks get added. When storms loosen the rocks, interlocking tetrapod blocks take their place.'
  },
  {
    id: '7712099500701093127', handle: 'statumframe', time: '0:10',
    formatLabel: 'Correcting a misconception', countNote: '462 videos · 23.8% technical critique',
    title: 'Are escalator brushes there to clean your shoes?',
    definition: 'A single-refutation video opens with one plausible everyday intuition or myth, directly challenges it, and replaces it with the real mechanism without multi-round design iteration.',
    why: 'The clip starts with the common shoe-cleaning guess, then points to the narrow gap beside the moving steps and shows how the bristles gently steer feet and laces away from the pinch zone.'
  },
  {
    id: '7707494625963003167', handle: 'i.wonderalot', time: '1:07',
    formatLabel: 'Lists and trivia', countNote: '116 videos · rapid fact collections',
    title: 'What do bubble wrap and ice pops have in common?',
    definition: 'A listicle or trivia clip groups multiple independent facts or mini-stories under one loose umbrella theme rather than building a single deep causal chain.',
    why: 'The narrator jumps from bubble wrap to microwave ovens, sticky notes, and ice pops. Each item stands on its own—you could reorder them and the theme of accidental inventions would stay intact.'
  },
  {
    id: '7711429449144601878', handle: 'mrnotsoboring', time: '1:18',
    formatLabel: 'Other stories', countNote: '108 videos · historical & narrative clips',
    title: 'Why did the first runner across the line look so rested?',
    definition: '“Other stories” covers historical anecdotes, human-interest narratives, and documentary explainers that fall outside the four structured instructional formats above.',
    why: 'The narrator opens at the finish of the chaotic 1904 Olympic marathon and works backward to reveal that a runner rode part of the course in a car. The hook is a historical story rather than a physical mechanism.'
  }
];

const player = document.querySelector('#player');
const formatCards = [...document.querySelectorAll('.format-card')];

function showClip(index) {
  const clip = clips[index];
  formatCards.forEach((card, i) => card.setAttribute('aria-pressed', String(i === index)));
  document.querySelector('#clip-title').textContent = clip.title;
  document.querySelector('#definition').textContent = clip.definition;
  document.querySelector('#why').textContent = clip.why;
  document.querySelector('#clip-meta').textContent = clip.formatLabel + ' · @' + clip.handle + ' · ' + clip.time;
  const link = document.querySelector('#original');
  link.href = 'https://www.tiktok.com/@' + clip.handle + '/video/' + clip.id;

  player.replaceChildren(preview(clip, () => {
    const frame = document.createElement('iframe');
    frame.title = clip.formatLabel + ' — ' + clip.title;
    frame.allow = 'fullscreen; encrypted-media; picture-in-picture';
    frame.allowFullscreen = true;
    frame.loading = 'lazy';
    frame.src = 'https://www.tiktok.com/player/v1/' + clip.id + '?autoplay=0&rel=0&description=0&music_info=0';
    player.replaceChildren(frame);
    frame.focus();
  }));
}

formatCards.forEach((card, index) => card.addEventListener('click', () => {
  if (card.getAttribute('aria-pressed') !== 'true') showClip(index);
}));

function openTrialExample() {
  showClip(1);
  document.querySelector('#formats').scrollIntoView();
}
if (location.hash === '#trial-and-error') openTrialExample();
else showClip(1); // Start on Trial and Error (the seawall anchor story!)

window.addEventListener('hashchange', () => {
  if (location.hash === '#trial-and-error') openTrialExample();
});
