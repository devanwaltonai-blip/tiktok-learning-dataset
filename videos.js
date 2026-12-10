// Each example is a public video in data/videos.csv. The notes paraphrase the clips.
const clips = [
  {
    id: '7674823872344100113', handle: 'structpoint', time: '0:40',
    title: 'Where does the weight of a car go on a bridge?',
    definition: 'A step-by-step video follows one process from beginning to end. Each step explains how the next one happens.',
    why: 'Follow the weight of the car. It passes from the road surface to the beams, then through the supports and down into the soil. The creator uses each part of the bridge to explain what the next part does.'
  },
  {
    id: '7715387819794976030', handle: 'theitfails', time: '1:17',
    title: 'How do you stop waves from washing over a seawall?',
    definition: 'In a trial-and-error video, a design runs into a problem, gets a fix and then faces another problem. We look for at least two rounds of failure and repair.',
    why: 'Waves spill over the straight wall, so the narrator curves the top to turn the water back. The waves still dig away at the base, so the narrator adds rocks. When storms loosen the rocks, interlocking concrete blocks take their place.'
  },
  {
    id: '7712099500701093127', handle: 'statumframe', time: '0:10',
    title: 'Are escalator brushes there to clean your shoes?',
    definition: 'A misconception video starts with a plausible idea, challenges it and offers a different explanation.',
    why: 'The clip opens with the shoe-cleaning guess. Then it points to the gap beside the moving steps and explains how the brushes steer feet away from it. That single correction is the whole story.'
  },
  {
    id: '7707494625963003167', handle: 'i.wonderalot', time: '1:07',
    title: 'What do bubble wrap and ice pops have in common?',
    definition: 'A list groups several short examples under one theme. Each example makes sense on its own.',
    why: 'The narrator moves from bubble wrap to microwave ovens, sticky notes and ice pops. Each item gets its own origin story. You could swap their order and the theme of accidental inventions would still work.'
  },
  {
    id: '7711429449144601878', handle: 'mrnotsoboring', time: '1:18',
    title: 'Why did the first runner across the line look so rested?',
    definition: '“Other stories” includes accounts of people and events that fall outside the four explanation formats. This one is a historical anecdote.',
    why: 'The narrator opens at the finish of the 1904 Olympic marathon, then goes back to reveal that a runner rode in a car for part of the race. The question driving the story is what happened to the runners and who actually won.'
  }
];
const player = document.querySelector('#player');
const pickers = [...document.querySelectorAll('.picker button')];
function showClip(index) {
  const clip = clips[index];
  pickers.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  document.querySelector('#clip-title').textContent = clip.title;
  document.querySelector('#definition').textContent = clip.definition;
  document.querySelector('#why').textContent = clip.why;
  document.querySelector('#clip-meta').textContent = '@' + clip.handle + ' · ' + clip.time;
  const link = document.querySelector('#original');
  link.href = 'https://www.tiktok.com/@' + clip.handle + '/video/' + clip.id;
  player.replaceChildren(preview(index, clip.title, clip.time, () => {
  const frame = document.createElement('iframe');
  frame.title = pickers[index].textContent + ' — ' + clip.title;
  frame.allow = 'fullscreen; encrypted-media; picture-in-picture';
  frame.allowFullscreen = true;
  frame.loading = 'lazy';
  frame.src = 'https://www.tiktok.com/player/v1/' + clip.id + '?autoplay=0&rel=0&description=0&music_info=0';
  player.replaceChildren(frame);
  frame.focus();
  }));
}
pickers.forEach((button, index) => button.addEventListener('click', () => {
  if (button.getAttribute('aria-pressed') !== 'true') showClip(index);
}));
function openTrialExample() {
  showClip(1);
  document.querySelector('#formats').scrollIntoView();
}
if (location.hash === '#trial-and-error') openTrialExample();
else showClip(0);
window.addEventListener('hashchange', () => {
  if (location.hash === '#trial-and-error') openTrialExample();
});
