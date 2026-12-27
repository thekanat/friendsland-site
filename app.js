(() => {
  const data = window.FRIENDSLAND_CONTENT;
  if (!data) return;
  const pageKeys = ['home', 'spawn', 'rules', 'modpack', 'news'];
  const pageContent = document.querySelector('#page-content');
  const pageFront = document.querySelector('#page-front');
  const turnSheet = document.querySelector('#turn-sheet');
  const turnFront = document.querySelector('#turn-front');
  const book = document.querySelector('#book');
  const activePage = document.querySelector('#active-page');
  const previous = document.querySelector('#previous-page');
  const next = document.querySelector('#next-page');
  const navButtons = [...document.querySelectorAll('[data-page]')];
  let currentPage = 'home';
  let isTurning = false;

  function homeMarkup() {
    const p = data.pages.home;
    return `<section class="page-view home-page">
      <p class="eyebrow">✳ ДОБРО ПОЖАЛОВАТЬ</p>
      <h2>Friendsland —<br><em>мир, созданный игроками.</em></h2>
      <p>${p.description}</p>
      <div class="hero-image-frame"><img src="${p.photoSrc || 'assets/friendsland-first-note.jpg'}" alt="${p.photoAlt || 'Рукописная страница Friendsland из скетчбука'}"><span class="photo-caption">${p.photoCaption}</span></div>
      <div class="home-details">
        <div><span class="mini-label">ВЕРСИЯ</span><strong>${data.minecraftVersion}</strong></div>
        <div><span class="mini-label">ЗАГРУЗЧИК</span><strong>${data.loader}</strong></div>
      </div>
      <div class="server-address"><div><span class="mini-label">АДРЕС СЕРВЕРА</span><strong>${data.serverIp || 'IP будет добавлен позже'}</strong></div><button class="copy-ip-button" ${data.serverIp ? '' : 'disabled'}>Скопировать IP</button></div>
      <div class="page-actions"><span class="handwritten-quote">«История только начинается»</span><button class="primary-button" data-page="spawn">Открыть спавн <span>↗</span></button></div>
    </section>`;
  }
  function spawnMarkup(p) {
    return `<section class="page-view">
      <p class="section-kicker">02 / ПЕРВАЯ ОСТАНОВКА</p>
      <div class="title-row"><h2>${p.title}</h2><span class="stamp">START<br>POINT</span></div>
      <p class="page-lead">${p.description}</p>
      <div class="map-placeholder"><svg viewBox="0 0 580 245" role="img" aria-label="Черновой рисунок карты спавна"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M30 170c52-78 102-88 151-47 41-74 98-78 145-24 61-61 132-27 221 28M26 187c71-42 121-38 160-9 57-43 105-45 153-15 75-39 130-13 205 20" stroke-width="3"/><path d="M255 108l26-29 31 29v40h-57zM248 109l33-37 34 37M270 148v-23h15v23" stroke-width="2.5"/><path d="M280 64v-22m-8 10 8-12 8 12M50 54l14-10 14 10-14 10M460 70l14-10 14 10-14 10" stroke-width="2"/><path d="M22 224c133-14 270-8 387-1 60 4 109 1 152-8" stroke-width="2"/></g></svg><span>✳ здесь будет карта</span></div>
      <div class="info-grid"><article class="info-note"><span class="mini-label">КООРДИНАТЫ</span><strong>${p.coordinates}</strong><p>Укажем точку появления и важные ориентиры.</p></article><article class="info-note"><span class="mini-label">ВАЖНЫЕ МЕСТА</span><strong>${p.landmarks}</strong><p>Порталы, общественные постройки и полезные точки.</p></article></div>
      <p class="pencil-note">✎ ${p.note}</p>
    </section>`;
  }
  function rulesMarkup(p) {
    return `<section class="page-view"><p class="section-kicker">03 / ДОГОВОРЁННОСТИ</p><h2>${p.title}</h2><p class="page-lead">${p.description}</p>
      <div class="rule-list"><article class="rule-item"><span>01</span><div><h3>Уважай игроков</h3><p>Подробные требования к общению будут добавлены в окончательную редакцию.</p></div></article><article class="rule-item"><span>02</span><div><h3>Честная игра</h3><p>Запрещённые модификации и способы получения нечестного преимущества будут перечислены отдельно.</p></div></article><article class="rule-item"><span>03</span><div><h3>Мир и территории</h3><p>Условия PvP, рейдов, защиты баз и строительства будут описаны отдельно.</p></div></article></div>
      <p class="pencil-note">✎ ${p.note}</p></section>`;
  }
  function modpackMarkup(p) {
    const download = p.downloadUrl ? `<a class="primary-button" href="${p.downloadUrl}" target="_blank" rel="noopener">Скачать сборку ↗</a>` : '';
    return `<section class="page-view"><p class="section-kicker">04 / ЧТО ВНУТРИ РЮКЗАКА</p><div class="title-row"><h2>${p.title}</h2><span class="stamp">MOD<br>NOTES</span></div><p class="page-lead">${p.description}</p>
      <div class="data-grid"><article class="data-card"><span class="mini-label">MINECRAFT</span><strong>${data.minecraftVersion}</strong><p>Версия игры</p></article><article class="data-card"><span class="mini-label">LOADER</span><strong>${data.loader}</strong><p>Загрузчик модификаций</p></article></div>
      <h3 class="subheading">Что будет здесь</h3><ul class="check-list"><li>Ссылка на скачивание сборки</li><li>Полный список модов и их версий</li><li>Инструкция по установке</li><li>Рекомендации перед входом на сервер</li></ul>${download}<p class="pencil-note">✎ ${p.note}</p></section>`;
  }
  function newsMarkup(p) {
    const entries = (p.items || []).map(item => `<article class="news-item"><span class="news-date">${item.date}</span><div><h3>${item.title}</h3><p>${item.text}</p></div><b>✳</b></article>`).join('');
    return `<section class="page-view"><p class="section-kicker">05 / СВЕЖИЕ ЗАПИСИ</p><h2>${p.title}</h2><p class="page-lead">Небольшая летопись обновлений и событий Friendsland.</p>${entries}<div class="empty-note">Следующая запись появится здесь.<br>✎ не забыть записать новое приключение</div></section>`;
  }
  const renderers = { home: homeMarkup, spawn: () => spawnMarkup(data.pages.spawn), rules: () => rulesMarkup(data.pages.rules), modpack: () => modpackMarkup(data.pages.modpack), news: () => newsMarkup(data.pages.news) };
  function render(key) { return renderers[key] ? renderers[key]() : ''; }
  function setStatus(key) {
    const index = pageKeys.indexOf(key);
    const labels = {home:'ГЛАВНАЯ',spawn:'СПАВН',rules:'ПРАВИЛА',modpack:'СБОРКА',news:'НОВОСТИ'};
    document.querySelector('#page-label').textContent = data.pages[key].label;
    document.querySelector('#page-index').textContent = `${String(index + 1).padStart(2,'0')} / 05`;
    document.querySelector('#page-footer-label').textContent = data.pages[key].footer;
    document.querySelector('#page-footer-index').textContent = String(index + 1).padStart(2,'0');
    document.querySelector('#page-status').textContent = `СТРАНИЦА ${String(index + 1).padStart(2,'0')} ИЗ 05 · ${labels[key]}`;
    previous.disabled = index === 0;
    next.disabled = index === pageKeys.length - 1;
    document.querySelectorAll('.contents-link,.top-nav-link').forEach(button => button.classList.toggle('is-active', button.dataset.page === key));
  }
  function goToPage(key) {
    if (!pageKeys.includes(key) || key === currentPage || isTurning) return;
    isTurning = true;
    turnFront.innerHTML = pageFront.innerHTML;
    turnSheet.classList.remove('active','is-flipping');
    void turnSheet.offsetWidth;
    turnSheet.classList.add('active');
    book.classList.add('is-turning');
    activePage.classList.add('is-turning');
    window.setTimeout(() => { pageContent.innerHTML = render(key); setStatus(key); }, 300);
    requestAnimationFrame(() => requestAnimationFrame(() => turnSheet.classList.add('is-flipping')));
    window.setTimeout(() => {
      turnSheet.classList.remove('active','is-flipping');
      book.classList.remove('is-turning');
      activePage.classList.remove('is-turning');
      currentPage = key;
      isTurning = false;
    }, 960);
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-page]');
    if (!button) return;
    event.preventDefault();
    goToPage(button.dataset.page);
  });
  previous.addEventListener('click', () => { const i = pageKeys.indexOf(currentPage); if (i > 0) goToPage(pageKeys[i - 1]); });
  next.addEventListener('click', () => { const i = pageKeys.indexOf(currentPage); if (i < pageKeys.length - 1) goToPage(pageKeys[i + 1]); });
  document.addEventListener('click', async event => {
    const copyButton = event.target.closest('.copy-ip-button');
    if (!copyButton || !data.serverIp) return;
    try {
      await navigator.clipboard.writeText(data.serverIp);
      copyButton.textContent = 'Скопировано!';
      window.setTimeout(() => { copyButton.textContent = 'Скопировать IP'; }, 1800);
    } catch {
      copyButton.textContent = 'Не удалось скопировать';
    }
  });
  document.querySelector('#minecraft-version').textContent = data.minecraftVersion;
  document.querySelector('#minecraft-loader').textContent = data.loader;
  pageContent.innerHTML = render('home');
  setStatus('home');
})();
