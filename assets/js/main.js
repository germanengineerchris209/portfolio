// Mobilmenü und Bildwechsel in den Projekten. Ohne JavaScript bleiben alle Inhalte erreichbar.
document.documentElement.classList.replace('no-js', 'js');

const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
});

document.querySelectorAll('.gallery').forEach((gallery) => {
  const stage = gallery.querySelector('.stage');
  const links = gallery.querySelectorAll('.thumbs a');

  links.forEach((link) => link.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const href = link.getAttribute('href');
    const thumb = link.querySelector('img');
    let media;
    if (href.endsWith('.mp4')) {
      media = document.createElement('video');
      media.controls = media.muted = media.loop = media.playsInline = true;
      media.poster = thumb.getAttribute('src');
      media.setAttribute('aria-label', thumb.alt);
      media.src = href;
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) media.autoplay = true;
    } else {
      media = document.createElement('a');
      media.href = href;
      const img = new Image();
      img.src = href;
      img.alt = thumb.alt;
      media.append(img);
    }
    stage.replaceChildren(media);
    links.forEach((l) => l.removeAttribute('aria-current'));
    link.setAttribute('aria-current', 'true');
  }));
});
