// The game catalogue. One entry per game; `url` is that game's published site.
// `description` is English; `localizedDescriptions` carries fr/ru/zh.
// Add a new game here after its folder exists - the page groups and filters
// entries automatically.
window.IT_TEST_GAMES = [
  {
    "code": "JS",
    "name": "JavaScript",
    "category": "Languages & runtimes",
    "description": "Types, scope, closures, async, the DOM and the language quirks.",
    "localizedDescriptions": {
      "fr": "Types, portée, fermetures, async, le DOM et les particularités du langage.",
      "ru": "Типы, области видимости, замыкания, async, DOM и языковые особенности.",
      "zh": "类型、作用域、闭包、async、DOM，以及语言中的种种小怪癖。"
    },
    "url": "https://nik1138.github.io/javascript_test_game/"
  },
  {
    "code": "TS",
    "name": "TypeScript",
    "category": "Languages & runtimes",
    "description": "Types, generics, narrowing, tooling and compiler behaviour.",
    "localizedDescriptions": {
      "fr": "Types, génériques, narrowing, outillage et comportement du compilateur.",
      "ru": "Типы, обобщения, сужение типов, инструменты и поведение компилятора.",
      "zh": "类型、泛型、类型收窄、工具链与编译器行为。"
    },
    "url": "https://nik1138.github.io/typescript_test_game/"
  },
  {
    "code": "ND",
    "name": "Node.js",
    "category": "Languages & runtimes",
    "description": "Modules, the event loop, streams, files and the runtime.",
    "localizedDescriptions": {
      "fr": "Modules, la boucle d’événements, les streams, les fichiers et le runtime.",
      "ru": "Модули, цикл событий, стримы, файлы и рантайм.",
      "zh": "模块、事件循环、流、文件与运行时。"
    },
    "url": "https://nik1138.github.io/nodejs_test_game/"
  },
  {
    "code": "DE",
    "name": "Deno",
    "category": "Languages & runtimes",
    "description": "Permissions, modules, and the Deno runtime APIs.",
    "localizedDescriptions": {
      "fr": "Permissions, modules et les API du runtime Deno.",
      "ru": "Разрешения, модули и API рантайма Deno.",
      "zh": "权限、模块，以及 Deno 运行时 API。"
    },
    "url": "https://nik1138.github.io/deno_test_game/"
  },
  {
    "code": "BU",
    "name": "Bun",
    "category": "Languages & runtimes",
    "description": "The Bun runtime, its APIs and its package manager.",
    "localizedDescriptions": {
      "fr": "Le runtime Bun, ses API et son gestionnaire de paquets.",
      "ru": "Рантайм Bun, его API и пакетный менеджер.",
      "zh": "Bun 运行时、其 API 以及包管理器。"
    },
    "url": "https://nik1138.github.io/bun_test_game/"
  },
  {
    "code": "RE",
    "name": "React",
    "category": "Frontend frameworks",
    "description": "Components, hooks, state, rendering and effect rules.",
    "localizedDescriptions": {
      "fr": "Composants, hooks, état, rendu et règles des effets.",
      "ru": "Компоненты, хуки, состояние, рендеринг и правила эффектов.",
      "zh": "组件、Hooks、状态、渲染与 effect 规则。"
    },
    "url": "https://nik1138.github.io/react_test_game/"
  },
  {
    "code": "VU",
    "name": "Vue",
    "category": "Frontend frameworks",
    "description": "Reactivity, composition API, components and directives.",
    "localizedDescriptions": {
      "fr": "Réactivité, Composition API, composants et directives.",
      "ru": "Реактивность, Composition API, компоненты и директивы.",
      "zh": "响应式、Composition API、组件与指令。"
    },
    "url": "https://nik1138.github.io/vue_test_game/"
  },
  {
    "code": "NG",
    "name": "Angular",
    "category": "Frontend frameworks",
    "description": "Components, services, dependency injection and RxJS.",
    "localizedDescriptions": {
      "fr": "Composants, services, injection de dépendances et RxJS.",
      "ru": "Компоненты, сервисы, внедрение зависимостей и RxJS.",
      "zh": "组件、服务、依赖注入与 RxJS。"
    },
    "url": "https://nik1138.github.io/angular_test_game/"
  },
  {
    "code": "SV",
    "name": "Svelte",
    "category": "Frontend frameworks",
    "description": "Reactivity, stores, bindings and compiled components.",
    "localizedDescriptions": {
      "fr": "Réactivité, stores, liaisons et composants compilés.",
      "ru": "Реактивность, сторы, привязки данных и скомпилированные компоненты.",
      "zh": "响应式、stores、双向绑定与编译型组件。"
    },
    "url": "https://nik1138.github.io/svelte_test_game/"
  },
  {
    "code": "SO",
    "name": "Solid",
    "category": "Frontend frameworks",
    "description": "Fine-grained reactivity, signals, props and control flow.",
    "localizedDescriptions": {
      "fr": "Réactivité à grain fin, signals, props et contrôle de flux.",
      "ru": "Гранулярная реактивность, сигналы, props и control flow.",
      "zh": "细粒度响应式、signals、props 与控制流。"
    },
    "url": "https://nik1138.github.io/solid_test_game/"
  },
  {
    "code": "NX",
    "name": "Next.js",
    "category": "Meta-frameworks",
    "description": "App Router, server components, data fetching and rendering.",
    "localizedDescriptions": {
      "fr": "App Router, composants serveur, récupération de données et rendu.",
      "ru": "App Router, серверные компоненты, загрузка данных и рендеринг.",
      "zh": "App Router、Server Components、数据获取与渲染。"
    },
    "url": "https://nik1138.github.io/nextjs_test_game/"
  },
  {
    "code": "NU",
    "name": "Nuxt",
    "category": "Meta-frameworks",
    "description": "Routing, auto-imports, server routes and rendering modes.",
    "localizedDescriptions": {
      "fr": "Routage, imports automatiques, routes serveur et modes de rendu.",
      "ru": "Роутинг, автоимпорт, серверные маршруты и режимы рендеринга.",
      "zh": "路由、自动导入、服务器路由与渲染模式。"
    },
    "url": "https://nik1138.github.io/nuxt_test_game/"
  },
  {
    "code": "SK",
    "name": "SvelteKit",
    "category": "Meta-frameworks",
    "description": "Routing, load functions, form actions and server endpoints.",
    "localizedDescriptions": {
      "fr": "Routage, fonctions load, actions de formulaire et endpoints serveur.",
      "ru": "Роутинг, функции load, form actions и серверные endpoints.",
      "zh": "路由、load 函数、表单 actions 与服务器端点。"
    },
    "url": "https://nik1138.github.io/sveltekit_test_game/"
  },
  {
    "code": "AS",
    "name": "Astro",
    "category": "Meta-frameworks",
    "description": "Islands, content collections and static-first sites.",
    "localizedDescriptions": {
      "fr": "Islands, collections de contenu et sites static-first.",
      "ru": "Islands, коллекции контента и сайты с приоритетом статики.",
      "zh": "Islands、内容集合与静态优先的站点。"
    },
    "url": "https://nik1138.github.io/astro_test_game/"
  },
  {
    "code": "RM",
    "name": "Remix",
    "category": "Meta-frameworks",
    "description": "Loaders, actions, nested routing and web fundamentals.",
    "localizedDescriptions": {
      "fr": "Loaders, actions, routage imbriqué et fondamentaux du web.",
      "ru": "Loaders, actions, вложенный роутинг и основы веба.",
      "zh": "Loaders、actions、嵌套路由与 Web 基础。"
    },
    "url": "https://nik1138.github.io/remix_test_game/"
  },
  {
    "code": "EX",
    "name": "Express",
    "category": "Backend frameworks",
    "description": "Middleware, routing, requests, responses and error handling.",
    "localizedDescriptions": {
      "fr": "Middleware, routage, requêtes, réponses et gestion d’erreurs.",
      "ru": "Middleware, роутинг, запросы, ответы и обработка ошибок.",
      "zh": "中间件、路由、请求、响应与错误处理。"
    },
    "url": "https://nik1138.github.io/express_test_game/"
  },
  {
    "code": "NE",
    "name": "NestJS",
    "category": "Backend frameworks",
    "description": "Modules, dependency injection, controllers and providers.",
    "localizedDescriptions": {
      "fr": "Modules, injection de dépendances, contrôleurs et providers.",
      "ru": "Модули, внедрение зависимостей, контроллеры и провайдеры.",
      "zh": "模块、依赖注入、控制器与 providers。"
    },
    "url": "https://nik1138.github.io/nestjs_test_game/"
  },
  {
    "code": "FA",
    "name": "Fastify",
    "category": "Backend frameworks",
    "description": "Routing, schemas, hooks, plugins and raw performance.",
    "localizedDescriptions": {
      "fr": "Routage, schémas, hooks, plugins et performances brutes.",
      "ru": "Роутинг, схемы, хуки, плагины и чистая производительность.",
      "zh": "路由、schema、hooks、插件与极致性能。"
    },
    "url": "https://nik1138.github.io/fastify_test_game/"
  },
  {
    "code": "HO",
    "name": "Hono",
    "category": "Backend frameworks",
    "description": "Routing, middleware and running on edge runtimes.",
    "localizedDescriptions": {
      "fr": "Routage, middleware et exécution sur les runtimes edge.",
      "ru": "Роутинг, middleware и запуск на edge-рантаймах.",
      "zh": "路由、中间件，以及在边缘运行时中运行。"
    },
    "url": "https://nik1138.github.io/hono_test_game/"
  },
  {
    "code": "RN",
    "name": "React Native",
    "category": "Mobile",
    "description": "Components, navigation, lists and mobile platform APIs.",
    "localizedDescriptions": {
      "fr": "Composants, navigation, listes et API des plateformes mobiles.",
      "ru": "Компоненты, навигация, списки и мобильные платформенные API.",
      "zh": "组件、导航、列表与移动平台 API。"
    },
    "url": "https://nik1138.github.io/react_native_test_game/"
  }
];
