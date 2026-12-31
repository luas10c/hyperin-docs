import type { LocaleCode } from '#/utils/i18n'

export interface RoutingCopy {
  title: string
  description: string
  h1: string
  intro: string
  httpH2: string
  httpP: string
  paramsH2: string
  paramsP: string
  handlersH2: string
  handlersP: string
  routeH2: string
  mountH2: string
  mountP: string
  scopedH2: string
  scopedP: string
  errorsH2: string
  thCase: string
  thResp: string
  errorRows: [[string, string], [string, string], [string, string]]
  calloutTitle: string
  calloutBody: string
}

export const routingCopy: Record<LocaleCode, RoutingCopy> = {
  pt: {
    title: 'Rotas e roteamento',
    description: 'Roteamento radix-tree do Hyperin: métodos HTTP, parâmetros tipados, route(), mount() e respostas 404/405.',
    h1: 'Rotas e roteamento',
    intro: 'O roteador é uma <strong>radix-tree</strong>: o caminho é resolvido por prefixos, sem regex por rota. Rotas com um único handler usam um <strong>fast-path</strong> que evita a maquinaria de cadeia de middlewares quando ela não é necessária.',
    httpH2: 'Métodos HTTP',
    httpP: '<code>app.get</code>, <code>post</code>, <code>put</code>, <code>patch</code>, <code>delete</code>, <code>head</code>, <code>options</code> e <code>all</code>. Todos retornam a própria aplicação (encadeável) e aceitam vários handlers — e, como último argumento, o objeto de opções de schema/validação.',
    paramsH2: 'Parâmetros de rota tipados',
    paramsP: 'Segmentos <code>:nome</code> são extraídos para <code>request.params</code>, inferidos a partir do caminho literal em TypeScript:',
    handlersH2: 'Vários handlers por rota',
    handlersP: 'Os tipos fluem entre handlers: um middleware pode <strong>refinar</strong> o tipo do request (ex.: garantir <code>request.locals.user</code> tipado) e o handler final recebe essa versão refinada.',
    routeH2: 'Encadeando métodos: <code>app.route(path)</code>',
    mountH2: 'Montando sub-aplicações: <code>app.mount(prefix, subApp)</code>',
    mountP: '<code>mount</code> copia rotas, middlewares e error handlers da sub-aplicação (criada com <code>hyperin()</code>) sob um prefixo:',
    scopedH2: 'Middleware com escopo por caminho: <code>app.use(path, …)</code>',
    scopedP: 'Handlers registrados com prefixo só executam sob esse prefixo e veem o caminho relativo durante a execução (o caminho original é restaurado ao sair):',
    errorsH2: '404 e 405 automáticos',
    thCase: 'Situação',
    thResp: 'Resposta padrão',
    errorRows: [
      ['Nenhuma rota para o caminho', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['Caminho existe, método não', '<code>405</code> com header <code>Allow</code> listando os métodos permitidos (inclui <code>HEAD</code> quando há <code>GET</code>)'],
      ['Erro não tratado em handler', '<code>500</code> genérico (mensagem oculta) ou <code>error.statusCode</code> quando definido']
    ],
    calloutTitle: 'Rotas estáticas primeiro?',
    calloutBody: 'Prefira caminhos literais quando possível: na radix-tree, segmentos fixos e parâmetros coexistem, mas a intenção fica mais clara — e o despacho, mais previsível.'
  },
  en: {
    title: 'Routes and routing',
    description: 'Hyperin radix-tree routing: HTTP methods, typed parameters, route(), mount(), and 404/405 responses.',
    h1: 'Routes and routing',
    intro: 'The router is a <strong>radix-tree</strong>: paths are matched by prefixes, with no regex per route. Single-handler routes use a <strong>fast-path</strong> that skips middleware-chain overhead when it is not needed.',
    httpH2: 'HTTP methods',
    httpP: '<code>app.get</code>, <code>post</code>, <code>put</code>, <code>patch</code>, <code>delete</code>, <code>head</code>, <code>options</code>, and <code>all</code>. All return the application itself (chainable) and accept multiple handlers — plus the schema/validation options object as the last argument.',
    paramsH2: 'Typed route parameters',
    paramsP: '<code>:name</code> segments are extracted into <code>request.params</code>, inferred directly from the literal path in TypeScript:',
    handlersH2: 'Multiple handlers per route',
    handlersP: 'Types flow across handlers: a middleware can <strong>refine</strong> the request type (e.g. guaranteeing typed <code>request.locals.user</code>) and the final handler receives that refined version.',
    routeH2: 'Chaining methods: <code>app.route(path)</code>',
    mountH2: 'Mounting sub-applications: <code>app.mount(prefix, subApp)</code>',
    mountP: '<code>mount</code> copies routes, middleware, and error handlers from the sub-application (created with <code>hyperin()</code>) under a prefix:',
    scopedH2: 'Path-scoped middleware: <code>app.use(path, …)</code>',
    scopedP: 'Handlers registered with a prefix only run under that prefix and see the relative path during execution (the original path is restored on exit):',
    errorsH2: 'Automatic 404 and 405',
    thCase: 'Situation',
    thResp: 'Default response',
    errorRows: [
      ['No route for path', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['Path exists, method does not', '<code>405</code> with <code>Allow</code> header listing allowed methods (includes <code>HEAD</code> when <code>GET</code> exists)'],
      ['Unhandled error in handler', 'Generic <code>500</code> (message hidden) or <code>error.statusCode</code> when defined']
    ],
    calloutTitle: 'Static routes first?',
    calloutBody: 'Prefer literal paths when possible: in the radix-tree, static segments and parameters coexist, but intent is clearer — and dispatch is more predictable.'
  },
  de: {
    title: 'Routen und Routing',
    description: 'Radix-Tree-Routing in Hyperin: HTTP-Methoden, typisierte Parameter, route(), mount() und 404/405-Antworten.',
    h1: 'Routen und Routing',
    intro: 'Der Router ist ein <strong>Radix-Tree</strong>: Pfade werden über Präfixe aufgelöst, ohne Regex pro Route. Routen mit einem einzelnen Handler nutzen einen <strong>Fast-Path</strong>, der den Overhead der Middleware-Kette vermeidet.',
    httpH2: 'HTTP-Methoden',
    httpP: '<code>app.get</code>, <code>post</code>, <code>put</code>, <code>patch</code>, <code>delete</code>, <code>head</code>, <code>options</code> und <code>all</code>. Alle geben die Anwendung zurück (verkettbar) und akzeptieren mehrere Handler — sowie das Schema-/Validierungs-Optionsobjekt als letztes Argument.',
    paramsH2: 'Typisierte Routenparameter',
    paramsP: '<code>:name</code>-Segmente werden in <code>request.params</code> extrahiert und direkt aus dem Literal-Pfad in TypeScript abgeleitet:',
    handlersH2: 'Mehrere Handler pro Route',
    handlersP: 'Typen fließen zwischen Handlern: Eine Middleware kann den Request-Typ <strong>verfeinern</strong> (z. B. typisiertes <code>request.locals.user</code> garantieren) und der finale Handler erhält diese verfeinerte Version.',
    routeH2: 'Methoden verketten: <code>app.route(path)</code>',
    mountH2: 'Sub-Anwendungen einbinden: <code>app.mount(prefix, subApp)</code>',
    mountP: '<code>mount</code> kopiert Routen, Middleware und Error-Handler der Sub-Anwendung (erstellt mit <code>hyperin()</code>) unter einem Präfix:',
    scopedH2: 'Pfadbezogene Middleware: <code>app.use(path, …)</code>',
    scopedP: 'Mit Präfix registrierte Handler laufen nur unter diesem Präfix und sehen während der Ausführung den relativen Pfad (der ursprüngliche Pfad wird beim Verlassen wiederhergestellt):',
    errorsH2: 'Automatische 404 und 405',
    thCase: 'Situation',
    thResp: 'Standardantwort',
    errorRows: [
      ['Keine Route für den Pfad', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['Pfad existiert, Methode nicht', '<code>405</code> mit <code>Allow</code>-Header der erlaubten Methoden (inkl. <code>HEAD</code> bei <code>GET</code>)'],
      ['Unbehandelter Fehler im Handler', 'Generisches <code>500</code> (Meldung verborgen) oder <code>error.statusCode</code> falls gesetzt']
    ],
    calloutTitle: 'Statische Routen zuerst?',
    calloutBody: 'Bevorzugen Sie wenn möglich literale Pfade: Im Radix-Tree koexistieren feste Segmente und Parameter, aber die Absicht wird klarer — und der Dispatch vorhersehbarer.'
  },
  fr: {
    title: 'Routes et routage',
    description: 'Routage radix-tree d\'Hyperin : méthodes HTTP, paramètres typés, route(), mount() et réponses 404/405.',
    h1: 'Routes et routage',
    intro: 'Le routeur est une <strong>radix-tree</strong> : les chemins sont résolus par préfixes, sans regex par route. Les routes à handler unique utilisent un <strong>fast-path</strong> qui évite le coût de la chaîne de middlewares.',
    httpH2: 'Méthodes HTTP',
    httpP: '<code>app.get</code>, <code>post</code>, <code>put</code>, <code>patch</code>, <code>delete</code>, <code>head</code>, <code>options</code> et <code>all</code>. Toutes retournent l\'application (chaînable) et acceptent plusieurs handlers — plus l\'objet d\'options de schéma/validation en dernier argument.',
    paramsH2: 'Paramètres de route typés',
    paramsP: 'Les segments <code>:name</code> sont extraits dans <code>request.params</code>, inférés directement depuis le chemin littéral en TypeScript :',
    handlersH2: 'Plusieurs handlers par route',
    handlersP: 'Les types circulent entre les handlers : un middleware peut <strong>affiner</strong> le type de la requête (ex. garantir un <code>request.locals.user</code> typé) et le handler final reçoit cette version affinée.',
    routeH2: 'Chaîner les méthodes : <code>app.route(path)</code>',
    mountH2: 'Monter des sous-applications : <code>app.mount(prefix, subApp)</code>',
    mountP: '<code>mount</code> copie les routes, middlewares et error handlers de la sous-application (créée avec <code>hyperin()</code>) sous un préfixe :',
    scopedH2: 'Middleware scopé par chemin : <code>app.use(path, …)</code>',
    scopedP: 'Les handlers enregistrés avec un préfixe ne s\'exécutent que sous ce préfixe et voient le chemin relatif pendant l\'exécution (le chemin d\'origine est restauré à la sortie) :',
    errorsH2: '404 et 405 automatiques',
    thCase: 'Situation',
    thResp: 'Réponse par défaut',
    errorRows: [
      ['Aucune route pour le chemin', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['Le chemin existe, pas la méthode', '<code>405</code> avec en-tête <code>Allow</code> listant les méthodes autorisées (inclut <code>HEAD</code> si <code>GET</code> existe)'],
      ['Erreur non gérée dans un handler', '<code>500</code> générique (message masqué) ou <code>error.statusCode</code> si défini']
    ],
    calloutTitle: 'Routes statiques d\'abord ?',
    calloutBody: 'Préférez les chemins littéraux lorsque c\'est possible : dans la radix-tree, segments fixes et paramètres coexistent, mais l\'intention est plus claire — et le dispatch plus prévisible.'
  },
  it: {
    title: 'Route e routing',
    description: 'Routing radix-tree di Hyperin: metodi HTTP, parametri tipizzati, route(), mount() e risposte 404/405.',
    h1: 'Route e routing',
    intro: 'Il router è una <strong>radix-tree</strong>: i percorsi vengono risolti per prefissi, senza regex per rotta. Le rotte con un solo handler usano un <strong>fast-path</strong> che evita il sovraccarico della catena di middleware.',
    httpH2: 'Metodi HTTP',
    httpP: '<code>app.get</code>, <code>post</code>, <code>put</code>, <code>patch</code>, <code>delete</code>, <code>head</code>, <code>options</code> e <code>all</code>. Tutti restituiscono l\'applicazione stessa (concatenabile) e accettano più handler — oltre all\'oggetto opzioni di schema/validazione come ultimo argomento.',
    paramsH2: 'Parametri di rotta tipizzati',
    paramsP: 'I segmenti <code>:name</code> vengono estratti in <code>request.params</code>, inferiti direttamente dal percorso letterale in TypeScript:',
    handlersH2: 'Più handler per rotta',
    handlersP: 'I tipi fluiscono tra gli handler: un middleware può <strong>raffinare</strong> il tipo di request (es. garantire <code>request.locals.user</code> tipizzato) e l\'handler finale riceve quella versione raffinata.',
    routeH2: 'Concatenare metodi: <code>app.route(path)</code>',
    mountH2: 'Montare sotto-applicazioni: <code>app.mount(prefix, subApp)</code>',
    mountP: '<code>mount</code> copia rotte, middleware ed error handler della sotto-applicazione (creata con <code>hyperin()</code>) sotto un prefisso:',
    scopedH2: 'Middleware con scope per percorso: <code>app.use(path, …)</code>',
    scopedP: 'Gli handler registrati con prefisso vengono eseguiti solo sotto quel prefisso e vedono il percorso relativo durante l\'esecuzione (il percorso originale viene ripristinato all\'uscita):',
    errorsH2: '404 e 405 automatici',
    thCase: 'Situazione',
    thResp: 'Risposta predefinita',
    errorRows: [
      ['Nessuna rotta per il percorso', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['Il percorso esiste, il metodo no', '<code>405</code> con header <code>Allow</code> che elenca i metodi consentiti (include <code>HEAD</code> quando esiste <code>GET</code>)'],
      ['Errore non gestito nell\'handler', '<code>500</code> generico (messaggio nascosto) o <code>error.statusCode</code> se definito']
    ],
    calloutTitle: 'Rotte statiche per prime?',
    calloutBody: 'Preferisci percorsi letterali quando possibile: nella radix-tree segmenti fissi e parametri coesistono, ma l\'intento è più chiaro — e il dispatch più prevedibile.'
  },
  ja: {
    title: 'ルートとルーティング',
    description: 'Hyperin の radix-tree ルーティング：HTTP メソッド、型付きパラメーター、route()、mount()、404/405 レスポンス。',
    h1: 'ルートとルーティング',
    intro: 'ルーターは <strong>radix-tree</strong> です。ルートごとの正規表現を使わず、プレフィックスでパスを解決します。単一ハンドラーのルートは <strong>fast-path</strong> を使い、不要なミドルウェアチェーンのオーバーヘッドを避けます。',
    httpH2: 'HTTP メソッド',
    httpP: '<code>app.get</code>、<code>post</code>、<code>put</code>、<code>patch</code>、<code>delete</code>、<code>head</code>、<code>options</code>、<code>all</code>。すべてアプリケーション自身を返し（チェーン可能）、複数のハンドラーと最後の引数にスキーマ/バリデーションオプションを受け取ります。',
    paramsH2: '型付きルートパラメーター',
    paramsP: '<code>:name</code> セグメントは <code>request.params</code> に抽出され、TypeScript のリテラルパスから直接推論されます：',
    handlersH2: '1 ルートに複数ハンドラー',
    handlersP: '型はハンドラー間で引き継がれます。ミドルウェアが request の型を<strong>絞り込み</strong>（例：型付きの <code>request.locals.user</code> を保証）、最終ハンドラーはその型を受け取ります。',
    routeH2: 'メソッドのチェーン：<code>app.route(path)</code>',
    mountH2: 'サブアプリのマウント：<code>app.mount(prefix, subApp)</code>',
    mountP: '<code>mount</code> はサブアプリ（<code>hyperin()</code> で作成）のルート・ミドルウェア・エラーハンドラーをプレフィックス配下にコピーします：',
    scopedH2: 'パス指定ミドルウェア：<code>app.use(path, …)</code>',
    scopedP: 'プレフィックス付きで登録されたハンドラーはその配下でのみ実行され、実行中は相対パスを参照します（終了時に元のパスが復元されます）：',
    errorsH2: '自動 404 / 405',
    thCase: '状況',
    thResp: 'デフォルトレスポンス',
    errorRows: [
      ['パスに対応するルートがない', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['パスは存在するがメソッドがない', '<code>405</code> と許可メソッドを示す <code>Allow</code> ヘッダー（<code>GET</code> がある場合は <code>HEAD</code> を含む）'],
      ['ハンドラーでの未処理エラー', '汎用 <code>500</code>（メッセージ非表示）または定義済みの <code>error.statusCode</code>']
    ],
    calloutTitle: '静的ルートを優先？',
    calloutBody: '可能ならリテラルパスを優先してください。radix-tree では固定セグメントとパラメーターが共存できますが、意図が明確になりディスパッチが予測しやすくなります。'
  },
  ko: {
    title: '라우트와 라우팅',
    description: 'Hyperin radix-tree 라우팅: HTTP 메서드, 타입 지정 파라미터, route(), mount() 및 404/405 응답.',
    h1: '라우트와 라우팅',
    intro: '라우터는 <strong>radix-tree</strong>입니다. 라우트별 정규식 없이 접두사로 경로를 해석합니다. 단일 핸들러 라우트는 <strong>fast-path</strong>를 사용하여 불필요한 미들웨어 체인 오버헤드를 피합니다.',
    httpH2: 'HTTP 메서드',
    httpP: '<code>app.get</code>, <code>post</code>, <code>put</code>, <code>patch</code>, <code>delete</code>, <code>head</code>, <code>options</code>, <code>all</code>. 모두 애플리케이션 자신을 반환(체이닝 가능)하며 여러 핸들러와 마지막 인자로 스키마/유효성 검사 옵션을 받습니다.',
    paramsH2: '타입 지정 라우트 파라미터',
    paramsP: '<code>:name</code> 세그먼트는 <code>request.params</code>로 추출되며 TypeScript 리터럴 경로에서 직접 추론됩니다:',
    handlersH2: '라우트당 여러 핸들러',
    handlersP: '타입은 핸들러 사이를 흐릅니다. 미들웨어가 request 타입을 <strong>좁힐</strong> 수 있으며(예: 타입이 지정된 <code>request.locals.user</code> 보장) 최종 핸들러는 그 버전을 받습니다.',
    routeH2: '메서드 체이닝: <code>app.route(path)</code>',
    mountH2: '하위 앱 마운트: <code>app.mount(prefix, subApp)</code>',
    mountP: '<code>mount</code>는 하위 앱(<code>hyperin()</code>으로 생성)의 라우트, 미들웨어, 에러 핸들러를 접두사 아래에 복사합니다:',
    scopedH2: '경로 범위 미들웨어: <code>app.use(path, …)</code>',
    scopedP: '접두사와 함께 등록된 핸들러는 해당 접두사 아래에서만 실행되며 실행 중에는 상대 경로를 봅니다(종료 시 원래 경로가 복원됨):',
    errorsH2: '자동 404 및 405',
    thCase: '상황',
    thResp: '기본 응답',
    errorRows: [
      ['경로에 대한 라우트 없음', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['경로는 있으나 메서드가 없음', '허용된 메서드를 나열한 <code>Allow</code> 헤더와 함께 <code>405</code>(<code>GET</code>이 있으면 <code>HEAD</code> 포함)'],
      ['핸들러에서 처리되지 않은 오류', '일반 <code>500</code>(메시지 숨김) 또는 정의된 <code>error.statusCode</code>']
    ],
    calloutTitle: '정적 라우트 우선?',
    calloutBody: '가능하면 리터럴 경로를 사용하세요. radix-tree에서 고정 세그먼트와 파라미터가 공존하지만 의도가 더 명확하고 디스패치가 예측 가능해집니다.'
  },
  ru: {
    title: 'Маршруты и маршрутизация',
    description: 'Маршрутизация radix-tree в Hyperin: HTTP-методы, типизированные параметры, route(), mount() и ответы 404/405.',
    h1: 'Маршруты и маршрутизация',
    intro: 'Роутер построен на <strong>radix-tree</strong>: пути сопоставляются по префиксам без регулярных выражений на каждый маршрут. Маршруты с одним обработчиком используют <strong>fast-path</strong>, избегая накладных расходов цепочки middleware.',
    httpH2: 'HTTP-методы',
    httpP: '<code>app.get</code>, <code>post</code>, <code>put</code>, <code>patch</code>, <code>delete</code>, <code>head</code>, <code>options</code> и <code>all</code>. Все возвращают само приложение (поддерживается цепочка) и принимают несколько обработчиков — плюс объект опций схемы/валидации последним аргументом.',
    paramsH2: 'Типизированные параметры маршрута',
    paramsP: 'Сегменты <code>:name</code> извлекаются в <code>request.params</code> и выводятся напрямую из строкового литерала пути в TypeScript:',
    handlersH2: 'Несколько обработчиков на маршрут',
    handlersP: 'Типы передаются между обработчиками: middleware может <strong>уточнить</strong> тип запроса (например, гарантировать типизированный <code>request.locals.user</code>), и финальный обработчик получит уточнённую версию.',
    routeH2: 'Цепочка методов: <code>app.route(path)</code>',
    mountH2: 'Монтирование под-приложений: <code>app.mount(prefix, subApp)</code>',
    mountP: '<code>mount</code> копирует маршруты, middleware и error-обработчики под-приложения (созданного через <code>hyperin()</code>) под указанный префикс:',
    scopedH2: 'Middleware с областью по пути: <code>app.use(path, …)</code>',
    scopedP: 'Обработчики с префиксом выполняются только под ним и видят относительный путь во время выполнения (исходный путь восстанавливается при выходе):',
    errorsH2: 'Автоматические 404 и 405',
    thCase: 'Ситуация',
    thResp: 'Ответ по умолчанию',
    errorRows: [
      ['Нет маршрута для пути', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['Путь есть, метода нет', '<code>405</code> с заголовком <code>Allow</code> (включает <code>HEAD</code>, если есть <code>GET</code>)'],
      ['Необработанная ошибка в обработчике', 'Общий <code>500</code> (сообщение скрыто) или <code>error.statusCode</code>, если задан']
    ],
    calloutTitle: 'Статические маршруты первыми?',
    calloutBody: 'По возможности предпочитайте литеральные пути: в radix-tree фиксированные сегменты и параметры сосуществуют, но намерение яснее, а диспетчеризация предсказуемее.'
  },
  zh: {
    title: '路由与路由匹配',
    description: 'Hyperin radix-tree 路由：HTTP 方法、类型化参数、route()、mount() 以及 404/405 响应。',
    h1: '路由与路由匹配',
    intro: '路由器基于 <strong>radix-tree</strong>：按前缀匹配路径，无需为每个路由编写正则。单处理器路由使用 <strong>fast-path</strong>，避免不必要的中间件链开销。',
    httpH2: 'HTTP 方法',
    httpP: '<code>app.get</code>、<code>post</code>、<code>put</code>、<code>patch</code>、<code>delete</code>、<code>head</code>、<code>options</code> 和 <code>all</code>。均返回应用本身（可链式调用），接受多个处理器，以及最后一个参数作为模式/验证选项对象。',
    paramsH2: '类型化路由参数',
    paramsP: '<code>:name</code> 片段会被提取到 <code>request.params</code> 中，并在 TypeScript 中直接根据字面量路径推断类型：',
    handlersH2: '每个路由多个处理器',
    handlersP: '类型会在处理器之间传递：中间件可以<strong>细化</strong>请求类型（例如确保 <code>request.locals.user</code> 有类型），最终处理器会接收到细化后的版本。',
    routeH2: '链式调用方法：<code>app.route(path)</code>',
    mountH2: '挂载子应用：<code>app.mount(prefix, subApp)</code>',
    mountP: '<code>mount</code> 会将子应用（由 <code>hyperin()</code> 创建）的路由、中间件和错误处理器复制到指定前缀下：',
    scopedH2: '路径作用域中间件：<code>app.use(path, …)</code>',
    scopedP: '带前缀注册的处理器仅在该前缀下执行，并在执行期间看到相对路径（退出时恢复原始路径）：',
    errorsH2: '自动 404 和 405',
    thCase: '场景',
    thResp: '默认响应',
    errorRows: [
      ['路径无匹配路由', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['路径存在但方法不支持', '<code>405</code> 并附带列出允许方法的 <code>Allow</code> 头（存在 <code>GET</code> 时包含 <code>HEAD</code>）'],
      ['处理器中未捕获的错误', '通用 <code>500</code>（隐藏消息）或已定义的 <code>error.statusCode</code>']
    ],
    calloutTitle: '静态路由优先？',
    calloutBody: '尽量使用字面量路径：在 radix-tree 中静态片段和参数可以共存，但意图更清晰、分发更可预测。'
  }
}
