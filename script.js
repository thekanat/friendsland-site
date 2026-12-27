(() => {
  const pageKeys = ['home', 'spawn', 'rules', 'modpack', 'news'];
  const pageMeta = {
    home: {category:'WELCOME NOTE', number:'01 / 05', footer:'FRIENDSLAND · START HERE', foot:'01'},
    spawn:{category:'FIRST STOP · СПАВН',number:'02 / 05',footer:'02 · SPAWN',foot:'02'},
    rules:{category:'SERVER ETIQUETTE · ПРАВИЛА',number:'03 / 05',footer:'03 · RULES',foot:'03'},
    modpack:{category:'MODPACK FIELD NOTES',number:'04 / 05',footer:'04 · MODPACK',foot:'04'},
    news:{category:'LATEST NOTES · НОВОСТИ',number:'05 / 05',footer:'05 · NEWS',foot:'05'}
  };
  const pageContent = document.querySelector('#page-content');
  const pageFront = document.querySelector('#page-front');
  const pageCategory = document.querySelector('#page-category');
  const pageNumber = document.querySelector('#page-number');
  const pageFooter = document.querySelector('#page-footer');
  const pageFootNumber = document.querySelector('#page-foot-number');
  const sheet = document.querySelector('#turning-sheet');
  const sheetFront = document.querySelector('#sheet-front');
  const book = document.querySelector('.book');
  const hint = document.querySelector('#control-hint');
  const prev = document.querySelector('#prev-page');
  const next = document.querySelector('#next-page');
  const indexButtons = [...document.querySelectorAll('.index-link')];
  let current = 'home';
  let turning = false;

  function getMarkup(key) {
    if (key === 'home') return document.querySelector('#page-content').dataset.home || `
      <section class="content-panel cover-panel">
        <div class="cover-kicker"><span class="asterisk">✳</span> MINECRAFT PROJECT · ПОЛЕВОЙ ДНЕВНИК</div>
        <h1>Добро пожаловать<br><em>в Friendsland</em></h1>
        <p class="cover-lead">Это не просто сервер. Это мир, который мы создаём вместе — блок за блоком, страницей за страницей.</p>
        <div class="cover-illustration"><span class="tape"></span>
          <svg viewBox="0 0 520 260" role="img" aria-label="Набросок домика и холмов">
            <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="420" cy="55" r="27" stroke-width="2.5"/><path d="M420 15v-8m0 96v-8m-39-40h-9m104 0h-9m-72-29-7-7m65 65-7-7m0-51 7-7m-65 65 7-7" stroke-width="2"/>
              <path d="M18 204c70-67 130-65 184-26 56-75 121-80 176-27 53-50 91-35 126 2 M16 222c74-48 137-35 186-10 53-48 122-55 178-20 51-33 94-23 128-4" stroke-width="3"/>
              <path d="M193 158l43-48 48 48v65h-91z M180 159l56-61 57 61 M222 223v-40h25v40 M204 170h17v18h-17 M257 170h17v18h-17" stroke-width="3"/>
              <path d="M24 243c88-10 176-7 262-1 75 5 137 2 207-9" stroke-width="2"/>
            </g>
          </svg><span class="illustration-caption">набросок места, которое ещё предстоит открыть</span>
        </div>
        <div class="cover-bottom"><span class="handwritten">«История только начинается»</span><button class="turn-button" data-page="spawn">Перейти к спавну <b>↗</b></button></div>
      </section>`;
    const template = document.querySelector(`#template-${key}`);
    return template ? template.innerHTML : '';
  }

  function setMeta(key) {
    const meta = pageMeta[key];
    pageCategory.textContent = meta.category;
    pageNumber.textContent = meta.number;
    pageFooter.textContent = meta.footer;
    pageFootNumber.textContent = meta.foot;
    indexButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.page === key));
    const i = pageKeys.indexOf(key);
    prev.disabled = i <= 0;
    next.disabled = i >= pageKeys.length - 1;
    hint.textContent = `${String(i + 1).padStart(2, '0')} / 05 · ${key === 'home' ? 'обложка' : meta.category.toLowerCase()}`;
  }

  function changePage(key) {
    if (!pageKeys.includes(key) || key === current || turning) return;
    turning = true;
    const oldKey = current;
    // The top paper sheet is the current right-hand page; its front and reverse are animated.
    sheetFront.innerHTML = pageContent.innerHTML;
    sheet.classList.remove('flip', 'active');
    void sheet.offsetWidth;
    sheet.classList.add('active');
    book.classList.add('turning');
    pageFront.classList.add('turning');
    window.setTimeout(() => {
      pageContent.innerHTML = getMarkup(key);
      setMeta(key);
    }, 310);
    requestAnimationFrame(() => requestAnimationFrame(() => sheet.classList.add('flip')));
    window.setTimeout(() => {
      sheet.classList.remove('active', 'flip');
      pageFront.classList.remove('turning');
      book.classList.remove('turning');
      current = key;
      turning = false;
      pageContent.querySelectorAll('[data-page]').forEach(btn => {
        btn.addEventListener('click', () => changePage(btn.dataset.page));
      });
    }, 980);
  }

  document.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', event => {
      event.preventDefault();
      changePage(btn.dataset.page);
    });
  });
  prev.addEventListener('click', () => {
    const i = pageKeys.indexOf(current);
    if (i > 0) changePage(pageKeys[i - 1]);
  });
  next.addEventListener('click', () => {
    const i = pageKeys.indexOf(current);
    if (i < pageKeys.length - 1) changePage(pageKeys[i + 1]);
  });
  setMeta(current);
})();
