(() => {
  'use strict';

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  document.documentElement.classList.add('js-ready');

  function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
  window.matchMedia('(min-width: 741px)').addEventListener('change', closeMenu);

  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href')));
  let pending = false;
  function updateNavigation() {
    const offset = document.querySelector('.site-header').offsetHeight + 45;
    let active = -1;
    sections.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= offset) active = index;
    });
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    pending = false;
  }
  function scheduleNavigation() {
    if (!pending) {
      pending = true;
      window.requestAnimationFrame(updateNavigation);
    }
  }
  window.addEventListener('scroll', scheduleNavigation, { passive: true });
  window.addEventListener('resize', scheduleNavigation);
  updateNavigation();

  const gameCards = [...document.querySelectorAll('.game-card')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  const search = document.querySelector('#game-search');
  const count = document.querySelector('#game-count');
  let filter = 'all';
  function updateGames() {
    const query = search.value.trim().toLowerCase();
    const matches = gameCards.filter(card =>
      (filter === 'all' || card.dataset.featured === 'true') &&
      card.querySelector('h3').textContent.toLowerCase().includes(query)
    );
    const visible = new Set(matches);
    gameCards.forEach(card => { card.hidden = !visible.has(card); });
    count.textContent = matches.length
      ? 'Showing ' + visible.size + ' of ' + matches.length + ' games'
      : 'No games found. Try another search.';
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
  }
  filters.forEach(button => button.addEventListener('click', () => {
    filter = button.dataset.filter;
    updateGames();
  }));
  search.addEventListener('input', updateGames);
  document.querySelectorAll('.game-cover img').forEach(image => {
    const failed = () => image.parentElement.classList.add('image-failed');
    image.addEventListener('error', failed);
    if (image.complete && !image.naturalWidth) failed();
  });
  updateGames();

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.section-heading, .specialty, .game-card, .report-card, .tool-grid article').forEach(el => observer.observe(el));
  }

  const reports = {
    reward: {
      title: 'Reward not reflected in UI',
      fields: [
        ['Severity', 'Moderate — the display is misleading, but reopening the menu refreshes it.'],
        ['Scenario', 'A player completes a fictional quest and the reward counter remains unchanged until the menu is reopened.'],
        ['Environment', 'Illustrative desktop play session. No live build was tested.'],
        ['Steps to reproduce', ['Open the quest menu and note the reward counter.', 'Complete the example quest and claim its reward.', 'Observe the counter before and after reopening the menu.']],
        ['Expected result', 'The counter updates immediately after the reward is claimed.'],
        ['Actual result', 'The counter appears unchanged until the menu is reopened.'],
        ['Player impact', 'The player may think the reward was not granted.']
      ]
    },
    mobile: {
      title: 'Mobile menu overlap',
      fields: [
        ['Severity', 'Minor — the spacing is distracting, but the button remains usable.'],
        ['Scenario', 'A fictional menu label slightly overlaps the edge of its confirmation button on a narrow screen.'],
        ['Environment', 'Illustrative mobile portrait layout. No live build was tested.'],
        ['Steps to reproduce', ['Open the example menu in portrait orientation.', 'Navigate to the confirmation panel.', 'Inspect the label and button spacing.']],
        ['Expected result', 'The label and button remain readable and separate.'],
        ['Actual result', 'The label overlaps the edge of the button on the narrow layout.'],
        ['Player impact', 'The layout looks crowded, but the confirmation action still works.']
      ]
    }
  };
  const dialog = document.querySelector('#report-dialog');
  const title = document.querySelector('#dialog-title');
  const content = document.querySelector('#dialog-content');
  const download = document.querySelector('#report-download');
  let opener;
  document.querySelectorAll('[data-report]').forEach(button => {
    button.addEventListener('click', () => {
      const key = button.dataset.report;
      const report = reports[key];
      if (!report) return;
      opener = button;
      title.textContent = report.title;
      content.replaceChildren();
      report.fields.forEach(([label, value]) => {
        const heading = document.createElement('h3');
        heading.textContent = label;
        content.append(heading);
        if (Array.isArray(value)) {
          const list = document.createElement('ol');
          value.forEach(step => {
            const item = document.createElement('li');
            item.textContent = step;
            list.append(item);
          });
          content.append(list);
        } else {
          const paragraph = document.createElement('p');
          paragraph.textContent = value;
          content.append(paragraph);
        }
      });
      download.href = './reports/' + key + '.md';
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  });
  document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (opener) opener.focus();
  });

  const copy = document.querySelector('#copy-discord');
  const status = document.querySelector('#copy-status');
  copy.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText('chalchin');
      status.textContent = 'Discord username copied.';
    } catch {
      status.textContent = 'Discord username: chalchin. Select it to copy.';
    }
  });
})();
