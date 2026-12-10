const formats = [
  ['step_by_step_how_it_works', 'Step by step'],
  ['iterative_failure_escalation', 'Trial and error'],
  ['single_misconception_refutation', 'Correcting a misconception'],
  ['listicle_or_trivia', 'Lists and trivia'],
  ['narrative_or_other', 'Other stories']
];
const choice = document.querySelector('#reaction');
const panels = document.querySelectorAll('.group');
const format = n => n.toLocaleString('en-US');
const examples = {
  genuine_learning_aha: 'Now I get why the wall curves!',
  participatory_ego_play: 'Wait, did I just invent the seawall?',
  curiosity_or_transfer_question: 'Would that work in a lake?',
  technical_critique_or_correction: 'That only works if the foundation holds.',
  scaffolding_or_ai_callout: 'You skipped the part where they built it underwater.',
  humor_meme_or_offtopic: 'The ocean took that personally.'
};
function render() {
  document.querySelector('#example').textContent = 'Made-up example · “' + examples[choice.value] + '”';
  const all = document.querySelector('#all');
  all.replaceChildren();
  formats.forEach(([key, title], i) => {
    const {counts, total, videos} = groups[key];
    const n = counts[choice.value];
    const percent = n * 100 / total;
    if (i < 2) {
      const panel = panels[i];
      panel.querySelector('.rate').textContent = percent.toFixed(1) + '%';
      panel.querySelector('.base').textContent = format(n) + ' of ' + format(total) + ' comments';
      const grid = panel.querySelector('.grid');
      if (!grid.children.length) {
        for (let j = 0; j < 100; j++) grid.append(document.createElement('i'));
      }
      Array.from(grid.children).forEach((el, j) => el.classList.toggle('on', j < Math.round(percent)));
    }
    const row = document.createElement('div');
    row.className = 'row';
    row.innerHTML = '<span>' + title + '</span><b>' + percent.toFixed(1) +
      '%</b><div class="track"><div style="width:' + percent + '%"></div></div><small>' +
      format(n) + ' of ' + format(total) + ' comments on ' + videos + ' videos</small>';
    all.append(row);
  });
}
choice.addEventListener('change', render);
render();
