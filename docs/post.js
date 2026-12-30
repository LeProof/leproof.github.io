// Section links stay ordinary fragment links. Reading never rewrites browser history.
const article = document.querySelector('article');
const sections = [...article.querySelectorAll('[data-toc][id], h2[id], h3[id]')];
const contents = document.querySelector('.contents');
const toggle = contents.querySelector('button');
const panel = document.getElementById('section-list');
const label = contents.querySelector('.current-section');
const progress = document.querySelector('.reading-progress');
const status = document.querySelector('.copy-status');

let feedbackTimer;
async function copy(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = message;
  } catch {
    // The clipboard API can be unavailable on non-HTTPS previews.
    window.prompt('Copy this text', text);
    return;
  }
  clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => { status.textContent = ''; }, 1800);
}

function addCopyButtons() {
  for (const heading of article.querySelectorAll('h2[id], h3[id]')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-link';
    button.title = 'Copy section link';
    button.setAttribute('aria-label', 'Copy link to ' + heading.textContent.trim());
    button.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 15 6-6m-4-3 2-2a5 5 0 0 1 7 7l-3 3a5 5 0 0 1-5 1M13 18l-2 2a5 5 0 0 1-7-7l3-3a5 5 0 0 1 5-1"/></svg>';
    button.addEventListener('click', () => {
      const url = new URL(location.pathname, location.origin);
      url.hash = heading.id;
      copy(url.href, 'Section link copied');
    });
    heading.append(button);
  }

  for (const code of article.querySelectorAll('pre > code')) {
    const pre = code.parentElement;
    const group = document.createElement('div');
    group.className = 'code-block';
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Copy code';
    button.addEventListener('click', () => copy(code.textContent.trimEnd(), 'Code copied'));
    pre.before(group);
    group.append(button, pre);
  }
}

function trackSections() {
  const list = panel.querySelector('ol');
  const links = sections.map(section => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.setAttribute('href', '#' + encodeURIComponent(section.id));
    link.textContent = section.dataset.toc || section.textContent.trim();
    if (section.matches('h3, p')) item.className = 'subsection';
    item.append(link);
    list.append(item);
    return link;
  });
  contents.hidden = false;

  function reveal(link) {
    if (panel.clientHeight === 0) return;
    const bounds = panel.getBoundingClientRect();
    const rect = link.getBoundingClientRect();
    if (rect.top < bounds.top) panel.scrollTop += rect.top - bounds.top - 8;
    if (rect.bottom > bounds.bottom) panel.scrollTop += rect.bottom - bounds.bottom + 8;
  }

  function close() {
    toggle.setAttribute('aria-expanded', 'false');
  }

  let current;
  let frame;
  function update() {
    frame = null;
    const max = document.documentElement.scrollHeight - innerHeight;
    const fraction = max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0;
    progress.style.transform = 'scaleX(' + fraction + ')';
    // Leave room for the compact navigation bar and handle short final sections.
    const threshold = toggle.offsetHeight + 64;
    let index = 0;
    for (let i = 1; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top > threshold) break;
      index = i;
    }
    if (max > 0 && scrollY >= max - 1) index = links.length - 1;
    if (current === links[index]) return;
    current?.removeAttribute('aria-current');
    current = links[index];
    current.setAttribute('aria-current', 'location');
    label.textContent = current.textContent;
    reveal(current);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    if (!open) reveal(current);
  });
  list.addEventListener('click', close);
  contents.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      close();
      toggle.focus();
    }
  });
  for (const type of ['pointerdown', 'focusin']) {
    document.addEventListener(type, event => {
      if (!contents.contains(event.target)) close();
    });
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  // Interactive figures can resize independently as the reader uses them.
  new ResizeObserver(schedule).observe(article);
  update();
}

if (sections.length > 1) trackSections();
addCopyButtons();
