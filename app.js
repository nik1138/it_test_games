// Renders the catalogue from games.js and wires the language, search and
// theme controls. The UI is localized (en/fr/ru/zh): the language is the
// stored choice first, then the browser's preferred languages in order,
// then English. Game descriptions come from each entry's
// localizedDescriptions; categories stay English in games.js and are mapped
// here (only the display label is translated).
(function () {
  const games = Array.isArray(window.IT_TEST_GAMES) ? window.IT_TEST_GAMES : [];
  const LANGUAGE_KEY = 'it-test-games-language';
  const THEME_KEY = 'it-test-games-theme';
  const SUPPORTED = ['en', 'fr', 'zh', 'ru'];
  const DEFAULT_LANGUAGE = 'en';

  const CATEGORY_ORDER = [
    'Languages & runtimes',
    'Frontend frameworks',
    'Meta-frameworks',
    'Backend frameworks',
    'Mobile',
  ];

  const CATEGORY_LABELS = {
    'Languages & runtimes': {
      en: 'Languages & runtimes',
      fr: 'Langages et runtimes',
      ru: 'Языки и среды выполнения',
      zh: '语言与运行时',
    },
    'Frontend frameworks': {
      en: 'Frontend frameworks',
      fr: 'Frameworks frontend',
      ru: 'Фронтенд-фреймворки',
      zh: '前端框架',
    },
    'Meta-frameworks': {
      en: 'Meta-frameworks',
      fr: 'Méta-frameworks',
      ru: 'Мета-фреймворки',
      zh: '元框架',
    },
    'Backend frameworks': {
      en: 'Backend frameworks',
      fr: 'Frameworks backend',
      ru: 'Бэкенд-фреймворки',
      zh: '后端框架',
    },
    Mobile: {
      en: 'Mobile',
      fr: 'Mobile',
      ru: 'Мобильная разработка',
      zh: '移动开发',
    },
  };

  const STRINGS = {
    en: {
      title: 'IT Test Games',
      skip: 'Skip to content',
      mascot: 'Happy owl mascot',
      language: 'Language',
      themeToggle: 'Toggle dark and light mode',
      githubRepo: 'View the project repository on GitHub',
      dark: '🌙 Dark',
      light: '☀️ Light',
      lead: 'Pick a technology and test yourself: interview-style theory, practical code reading, topic filters, lives and endless mode.',
      searchLabel: 'Search games',
      searchPlaceholder: 'Search a game, framework or topic…',
      noscript: 'This catalogue needs scripting enabled to list the games.',
      empty: 'No games match that search. Try another word.',
      gameForms: ['{count} game', '{count} games'],
      ofGames: '{shown} of {total} games',
    },
    fr: {
      title: 'IT Test Games',
      skip: 'Aller au contenu',
      mascot: 'Mascotte hibou joyeuse',
      language: 'Langue',
      themeToggle: 'Basculer entre le mode sombre et le mode clair',
      githubRepo: 'Voir le dépôt du projet sur GitHub',
      dark: '🌙 Sombre',
      light: '☀️ Clair',
      lead: "Choisissez une technologie et testez-vous : théorie d'entretien, lecture de code pratique, filtres par sujet, vies et mode sans fin.",
      searchLabel: 'Rechercher des jeux',
      searchPlaceholder: 'Rechercher un jeu, un framework ou un sujet…',
      noscript: 'Ce catalogue nécessite JavaScript pour lister les jeux.',
      empty: 'Aucun jeu ne correspond à cette recherche. Essayez un autre mot.',
      gameForms: ['{count} jeu', '{count} jeux'],
      ofGames: '{shown} sur {total} jeux',
    },
    ru: {
      title: 'IT Test Games',
      skip: 'Перейти к содержимому',
      mascot: 'Сова-талисман',
      language: 'Язык',
      themeToggle: 'Переключить тёмную и светлую тему',
      githubRepo: 'Открыть репозиторий проекта на GitHub',
      dark: '🌙 Тёмная',
      light: '☀️ Светлая',
      lead: 'Выберите технологию и проверьте себя: теория для собеседований, практическое чтение кода, фильтры по темам, жизни и бесконечный режим.',
      searchLabel: 'Поиск игр',
      searchPlaceholder: 'Поиск игры, фреймворка или темы…',
      noscript: 'Для отображения списка игр этому каталогу нужен включённый JavaScript.',
      empty: 'Ни одна игра не соответствует поиску. Попробуйте другое слово.',
      gameForms: ['{count} игра', '{count} игры', '{count} игр'],
      ofGames: '{shown} из {total} игр',
    },
    zh: {
      title: 'IT Test Games',
      skip: '跳转到主要内容',
      mascot: '开心猫头鹰吉祥物',
      language: '语言',
      themeToggle: '切换深色和浅色模式',
      githubRepo: '在 GitHub 上查看项目仓库',
      dark: '🌙 深色',
      light: '☀️ 浅色',
      lead: '选择一个技术方向来测试自己：面试理论、实践代码阅读、主题筛选、生命值和无限模式。',
      searchLabel: '搜索游戏',
      searchPlaceholder: '搜索游戏、框架或主题…',
      noscript: '此目录需要启用 JavaScript 才能列出游戏。',
      empty: '没有符合搜索的游戏。试试其他关键词。',
      gameForms: ['{count} 个游戏'],
      ofGames: '{shown} / {total} 个游戏',
    },
  };

  const sectionsRoot = document.getElementById('game-sections');
  const searchInput = document.getElementById('game-search');
  const countLabel = document.getElementById('game-count');
  const themeToggle = document.getElementById('theme-toggle');

  // Custom listbox picker (native <option> cannot contain SVG flags) — the
  // same pattern and inline SVG flags the games use in LanguagePicker.
  const LANGUAGES = [
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
    { code: 'zh', label: '中文' },
    { code: 'ru', label: 'Русский' },
  ];
  const pickerRoot = document.getElementById('language-picker');
  const languageTrigger = document.getElementById('language-select');
  const languageMenu = document.getElementById('language-options');
  const languageOptions = [...document.querySelectorAll('.language-option')];

  const STAR_PATH =
    'M0 -1 L.221 -.309 L.951 -.309 L.357 .118 L.588 .809 L0 .382 L-.588 .809 L-.357 .118 L-.951 -.309 L-.221 -.309 Z';
  function star(x, y, scale, rotate = 0) {
    return `<path d="${STAR_PATH}" fill="#FFDE00" transform="translate(${x} ${y}) scale(${scale}) rotate(${rotate})"/>`;
  }
  function flagSvg(code) {
    const inner =
      code === 'fr'
        ? '<rect width="12" height="24" fill="#0055A4"/><rect x="12" width="12" height="24" fill="#FFFFFF"/><rect x="24" width="12" height="24" fill="#EF4135"/>'
        : code === 'zh'
          ? `<rect width="30" height="20" fill="#EE1C25"/>${star(5, 5, 1.6)}${star(10, 1.5, 0.5, -30)}${star(12, 3.8, 0.5, -10)}${star(12, 6.8, 0.5, 10)}${star(10, 9.2, 0.5, 30)}`
          : code === 'ru'
            ? '<rect width="36" height="8" fill="#FFFFFF"/><rect y="8" width="36" height="8" fill="#0039A6"/><rect y="16" width="36" height="8" fill="#D52B1E"/>'
            : '<rect width="60" height="30" fill="#012169"/><path d="M0,0 60,30 M60,0 0,30" stroke="#FFFFFF" stroke-width="6"/><path d="M0,0 60,30 M60,0 0,30" stroke="#C8102E" stroke-width="4"/><path d="M30,0V30M0,15H60" stroke="#FFFFFF" stroke-width="10"/><path d="M30,0V30M0,15H60" stroke="#C8102E" stroke-width="6"/>';
    const viewBox = code === 'zh' ? '0 0 30 20' : code === 'en' ? '0 0 60 30' : '0 0 36 24';
    return `<svg class="language-flag" viewBox="${viewBox}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${inner}</svg>`;
  }

  let language = DEFAULT_LANGUAGE;

  function stored(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function persist(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Storage can be disabled; the choice still applies for this visit.
    }
  }

  function detectLanguage(saved) {
    if (SUPPORTED.includes(saved)) return saved;
    const prefs =
      navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language];
    for (const raw of prefs) {
      const code = String(raw || '').toLowerCase().split('-')[0];
      if (SUPPORTED.includes(code)) return code;
    }
    return DEFAULT_LANGUAGE;
  }

  function strings() {
    return STRINGS[language] || STRINGS[DEFAULT_LANGUAGE];
  }

  function pluralIndex(count) {
    if (language === 'zh') return 0;
    if (language === 'ru') {
      const n = Math.abs(count) % 100;
      const last = n % 10;
      if (n > 10 && n < 20) return 2;
      if (last > 1 && last < 5) return 1;
      if (last === 1) return 0;
      return 2;
    }
    return count === 1 ? 0 : 1;
  }

  function fill(template, params) {
    return template.replace(/\{(\w+)\}/g, (_, key) => String(params[key] ?? `{${key}}`));
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function categoryLabel(category) {
    return CATEGORY_LABELS[category]?.[language] || category;
  }

  function descriptionFor(game) {
    return game.localizedDescriptions?.[language] || game.description || '';
  }

  function displayUrl(url) {
    return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  }

  function makeCard(game) {
    const item = document.createElement('li');

    const link = document.createElement('a');
    link.className = 'game-card';
    link.href = game.url;

    const head = document.createElement('span');
    head.className = 'game-card-head';

    const code = document.createElement('span');
    code.className = 'game-code';
    code.setAttribute('aria-hidden', 'true');
    code.textContent = game.code;

    const name = document.createElement('span');
    name.className = 'game-name';
    name.textContent = game.name;

    const arrow = document.createElement('span');
    arrow.className = 'game-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';

    head.append(code, name, arrow);

    const description = document.createElement('span');
    description.className = 'game-desc';
    description.textContent = descriptionFor(game);

    const url = document.createElement('span');
    url.className = 'game-url';
    url.textContent = displayUrl(game.url);

    link.append(head, description, url);
    item.append(link);
    return item;
  }

  function render(query = '') {
    const t = strings();
    const needle = query.trim().toLowerCase();
    const matches = games.filter((game) => {
      if (!needle) return true;
      return [
        game.name,
        game.code,
        game.category,
        categoryLabel(game.category),
        game.description,
        descriptionFor(game),
      ]
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });

    sectionsRoot.replaceChildren();

    for (const category of CATEGORY_ORDER) {
      const inCategory = matches.filter((game) => game.category === category);
      if (!inCategory.length) continue;

      const section = document.createElement('section');
      section.className = 'hub-section';

      const heading = document.createElement('h2');
      heading.textContent = categoryLabel(category);
      const headingCount = document.createElement('span');
      headingCount.className = 'hub-section-count';
      headingCount.textContent = String(inCategory.length);
      heading.append(' ', headingCount);

      const list = document.createElement('ul');
      list.className = 'game-grid';
      for (const game of inCategory) list.append(makeCard(game));

      section.append(heading, list);
      sectionsRoot.append(section);
    }

    if (!matches.length) {
      const empty = document.createElement('p');
      empty.className = 'mode-help filter-empty';
      empty.textContent = t.empty;
      sectionsRoot.append(empty);
    }

    if (needle) {
      countLabel.textContent = fill(t.ofGames, { shown: matches.length, total: games.length });
    } else {
      const forms = t.gameForms;
      const form = forms[Math.min(pluralIndex(games.length), forms.length - 1)];
      countLabel.textContent = fill(form, { count: games.length });
    }
  }

  // Theme toggle: the head script already applied the stored/OS theme.
  function applyTheme(theme) {
    const t = strings();
    document.documentElement.dataset.theme = theme;
    themeToggle.textContent = theme === 'dark' ? t.light : t.dark;
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    persist(THEME_KEY, theme);
  }

  function applyLanguage(next, { save = true } = {}) {
    language = SUPPORTED.includes(next) ? next : DEFAULT_LANGUAGE;
    const t = strings();
    document.documentElement.lang = language;
    document.title = t.title;
    setText('skip-link', t.skip);
    const mascot = document.getElementById('brand-mascot');
    if (mascot) mascot.setAttribute('aria-label', t.mascot);
    setText('language-label', t.language);
    themeToggle.setAttribute('aria-label', t.themeToggle);
    const githubLink = document.getElementById('github-link');
    if (githubLink) githubLink.setAttribute('aria-label', t.githubRepo);
    setText('catalogue-lead', t.lead);
    setText('search-label', t.searchLabel);
    searchInput.placeholder = t.searchPlaceholder;
    setText('noscript-note', t.noscript);
    languageMenu.setAttribute('aria-label', t.language);
    document.getElementById('language-flag').innerHTML = flagSvg(language);
    document.getElementById('language-picker-label').textContent =
      LANGUAGES.find((lang) => lang.code === language)?.label || language;
    for (const option of languageOptions) {
      const selected = option.dataset.code === language;
      option.classList.toggle('is-selected', selected);
      option.setAttribute('aria-selected', String(selected));
      const check = option.querySelector('.language-option-check');
      if (check) check.hidden = !selected;
    }
    if (save) persist(LANGUAGE_KEY, language);
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    render(searchInput.value);
  }

  themeToggle.addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  // Language picker: open/close, keyboard navigation, outside-click close.
  let pickerOpen = false;

  function setPickerOpen(open) {
    pickerOpen = open;
    languageTrigger.setAttribute('aria-expanded', String(open));
    languageMenu.hidden = !open;
    if (open) {
      requestAnimationFrame(() => {
        const selected =
          languageOptions.find((option) => option.dataset.code === language) || languageOptions[0];
        selected?.focus();
      });
    }
  }

  function chooseLanguage(code) {
    setPickerOpen(false);
    if (code !== language) applyLanguage(code);
    languageTrigger.focus();
  }

  languageTrigger.addEventListener('click', () => setPickerOpen(!pickerOpen));

  languageTrigger.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setPickerOpen(true);
    } else if (event.key === 'Escape' && pickerOpen) {
      event.preventDefault();
      setPickerOpen(false);
      languageTrigger.focus();
    }
  });

  for (const [option] of languageOptions.map((option) => [option])) {
    option.addEventListener('click', () => chooseLanguage(option.dataset.code));
    option.addEventListener('keydown', (event) => {
      const index = languageOptions.indexOf(option);
      const focusCode = (code) => languageOptions.find((o) => o.dataset.code === code)?.focus();
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        focusCode(LANGUAGES[(index + 1) % LANGUAGES.length].code);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        focusCode(LANGUAGES[(index - 1 + LANGUAGES.length) % LANGUAGES.length].code);
      } else if (event.key === 'Home') {
        event.preventDefault();
        focusCode(LANGUAGES[0].code);
      } else if (event.key === 'End') {
        event.preventDefault();
        focusCode(LANGUAGES[LANGUAGES.length - 1].code);
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        chooseLanguage(option.dataset.code);
      } else if (event.key === 'Escape') {
        event.preventDefault();
        setPickerOpen(false);
        languageTrigger.focus();
      } else if (event.key === 'Tab') {
        setPickerOpen(false);
      }
    });
  }

  document.addEventListener('pointerdown', (event) => {
    if (pickerOpen && !pickerRoot.contains(event.target)) setPickerOpen(false);
  });

  searchInput.addEventListener('input', (event) => render(event.target.value));

  applyLanguage(detectLanguage(stored(LANGUAGE_KEY)), { save: false });
})();
