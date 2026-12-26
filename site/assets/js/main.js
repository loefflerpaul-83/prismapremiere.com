// Phone menu
const button = document.querySelector('.menu-button');
const menu = document.getElementById('menu');
if (button && menu) {
  document.documentElement.classList.add('js');
  button.hidden = false;
  const set = (open) => {
    button.setAttribute('aria-expanded', open);
    button.textContent = open ? 'Close' : 'Menu';
    menu.classList.toggle('open', open);
  };
  button.addEventListener('click', () => set(button.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { set(false); button.focus(); }
  });
}

// Content below the first screen comes into focus as it scrolls into view
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const groups = '.cards, .pair, .grid-2, .grid-3, .grid-4, .reel-row';
  const waiting = new Map(); // the element to watch, and what it reveals
  document.querySelectorAll('main > section:not(:first-child) > *').forEach((block) => {
    if (block.getBoundingClientRect().top < innerHeight * .88) return;
    // A sideways row appears together, because the end of it can be off screen
    if (block.matches('.reel-row')) waiting.set(block, [...block.children]);
    else if (block.matches(groups)) [...block.children].forEach((item) => waiting.set(item, [item]));
    else waiting.set(block, [block]);
  });
  const show = (item, wait) => {
    item.style.setProperty('--wait', `${wait}s`);
    item.classList.add('shown');
    setTimeout(() => { item.classList.remove('reveal', 'shown'); item.style.removeProperty('--wait'); }, 1500 + wait * 1000);
  };
  // The large top margin also shows anything a link has jumped past
  const observer = new IntersectionObserver((entries) => {
    let turn = 0;
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      observer.unobserve(entry.target);
      waiting.get(entry.target).forEach((item) => show(item, entry.boundingClientRect.bottom < 0 ? 0 : Math.min(turn++, 5) * .1));
    });
  }, { rootMargin: '99999px 0px -12% 0px' });
  waiting.forEach((items, target) => {
    items.forEach((item) => item.classList.add('reveal'));
    observer.observe(target);
  });
  document.addEventListener('focusin', (e) => {
    const item = e.target.closest('.reveal:not(.shown)');
    if (item) show(item, 0);
  });
}

// Play buttons on the films
document.querySelectorAll('button.play').forEach((play) => {
  const video = play.previousElementSibling;
  play.hidden = false;
  video.controls = false;
  play.addEventListener('click', () => { video.controls = true; video.play(); video.focus(); });
  video.addEventListener('play', () => {
    play.hidden = true;
    document.querySelectorAll('video').forEach((other) => { if (other !== video) other.pause(); });
  });
});

// Inquiry form
const form = document.getElementById('inquiry');
if (form) {
  form.noValidate = true;
  const status = form.querySelector('.form-status');
  const send = form.querySelector('button[type=submit]');
  const text = {
    name: 'Enter your name.',
    email: 'Enter an email address, like name@example.com.',
    message: 'Tell us a little about what you are planning.',
  };
  const check = (field) => {
    const bad = !field.checkValidity() || (field.required && !field.value.trim());
    let note = document.getElementById(field.id + '-error');
    if (bad && !note) {
      note = document.createElement('p');
      note.id = field.id + '-error';
      note.className = 'error';
      note.textContent = text[field.id];
      field.after(note);
      field.setAttribute('aria-describedby', note.id);
      field.setAttribute('aria-invalid', 'true');
    } else if (!bad && note) {
      note.remove();
      field.removeAttribute('aria-describedby');
      field.removeAttribute('aria-invalid');
    }
    return !bad;
  };
  const required = [...form.querySelectorAll('[required]')];
  required.forEach((field) => field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid')) check(field);
  }));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.hidden = true;
    const wrong = required.filter((field) => !check(field));
    if (wrong.length) { wrong[0].focus(); return; }
    const data = new FormData(form);
    if (data.get('website')) return; // filled in by bots only
    data.delete('website');
    const rows = [];
    for (const key of new Set(data.keys())) {
      const value = data.getAll(key).filter(Boolean).join(', ');
      if (value) rows.push([key, value]);
    }
    const subject = 'Website inquiry from ' + data.get('name').trim();

    const body = rows.map(([key, value]) => key[0].toUpperCase() + key.slice(1) + ': ' + value).join('\r\n');
    const mail = 'mailto:' + form.dataset.to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

    if (!form.dataset.endpoint) {
      location.href = mail;
      status.textContent = 'Your email app should open with your note filled in. Press send there. If nothing opens, write to ' + form.dataset.to + '.';
      status.hidden = false;
      return;
    }

    send.disabled = true;
    send.textContent = 'Sending';
    try {
      const answer = await fetch(form.dataset.endpoint, {
        method: 'POST',
        signal: AbortSignal.timeout(20000),
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...Object.fromEntries(rows),
          access_key: form.dataset.key,
          subject,
          from_name: 'PRISMA Premiere LLC website',
        }),
      });
      const result = await answer.json();
      if (!answer.ok || String(result.success) !== 'true') throw new Error(result.message || answer.status);
      form.hidden = true;
      const thanks = document.getElementById('thanks');
      thanks.hidden = false;
      thanks.querySelector('h2').focus();
    } catch {
      const link = document.createElement('a');
      link.href = mail;
      link.textContent = 'Send it by email instead';
      status.replaceChildren('We could not confirm that your note was sent. ', link, '. Your note will be filled in.');
      status.hidden = false;
      send.disabled = false;
      send.textContent = 'Send inquiry';
    }
  });
}
