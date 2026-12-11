// Renders real cover stills (stored locally in thumbs/) as on-demand video preview posters.
function preview(clip, load) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'poster';
  button.setAttribute('aria-label', 'Play TikTok video — ' + clip.title);

  const img = document.createElement('img');
  img.src = 'thumbs/' + clip.id + '.jpg';
  img.alt = 'Cover still from @' + clip.handle + ': ' + clip.title;
  img.loading = 'lazy';

  const overlay = document.createElement('div');
  overlay.className = 'poster-overlay';
  overlay.innerHTML =
    '<span class="poster-play">▶ &nbsp;Play clip · ' + clip.time + '</span>' +
    '<small>Loads TikTok player on click</small>';

  button.append(img, overlay);
  button.addEventListener('click', load, { once: true });
  return button;
}
