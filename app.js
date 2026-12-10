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
  const languageSelect = document.getElementById('language-select');
  const themeToggle = document.getElementById('theme-toggle');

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
    setText('catalogue-lead', t.lead);
    setText('search-label', t.searchLabel);
    searchInput.placeholder = t.searchPlaceholder;
    setText('noscript-note', t.noscript);
    languageSelect.value = language;
    if (save) persist(LANGUAGE_KEY, language);
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    render(searchInput.value);
  }

  themeToggle.addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  languageSelect.addEventListener('change', (event) => {
    applyLanguage(event.target.value);
  });

  searchInput.addEventListener('input', (event) => render(event.target.value));

  applyLanguage(detectLanguage(stored(LANGUAGE_KEY)), { save: false });
})();
