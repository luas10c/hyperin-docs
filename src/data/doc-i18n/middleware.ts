import type { LocaleCode } from '#/utils/i18n'

export interface MiddlewareCopy {
  title: string
  description: string
  h1: string
  intro: string
  ctxH2: string
  thField: string
  thDesc: string
  ctxRows: [[string, string], [string, string], [string, string], [string, string]]
  regH2: string
  orderH2: string
  orderItems: [string, string, string]
  orderP: string
  localsH2: string
  localsP: string
  errorsH2: string
  errorsP1: string
  errorsP2: string
  calloutTitle: string
  calloutBody: string
  builtInH2: string
  builtInPrefix: string
  builtInLink: string
}

export const middlewareCopy: Record<LocaleCode, MiddlewareCopy> = {
  pt: {
    title: 'Middleware',
    description: 'Pipeline de middleware do Hyperin: next(), ordem de execução, escopo por caminho e error handlers.',
    h1: 'Middleware',
    intro: 'Middleware é qualquer handler <code>({ request, response, next })</code>. Handlers de rota, middlewares globais e os embutidos (<code>json()</code>, <code>cors()</code>…) são a mesma coisa: funções que recebem um contexto e decidem continuar, encerrar ou falhar.',
    ctxH2: 'Contexto do handler',
    thField: 'Campo',
    thDesc: 'Descrição',
    ctxRows: [
      ['<code>request</code>', 'Request do Hyperin (estende <code>IncomingMessage</code> do Node)'],
      ['<code>response</code>', 'Response do Hyperin (estende <code>ServerResponse</code>)'],
      ['<code>next</code>', 'Continua para o próximo handler da cadeia; <code>next(error)</code> desvia para os error handlers'],
      ['<code>io</code>', 'Hub de WebSockets — presente apenas após <code>websockets(app)</code>']
    ],
    regH2: 'Registrando middleware',
    orderH2: 'Ordem de execução',
    orderItems: [
      'Middlewares globais, na ordem em que foram registrados com <code>app.use</code>;',
      'Middlewares com escopo cujo prefixo casa com o caminho;',
      'Handlers da rota correspondente, da esquerda para a direita.'
    ],
    orderP: 'Se um handler <strong>não chama <code>next()</code></strong> e retorna um valor (ou escreve na resposta), a cadeia termina ali. Se retorna <code>undefined</code> sem responder, a cadeia também para — nada é escrito automaticamente.',
    localsH2: 'Compartilhando estado: <code>request.locals</code>',
    localsP: '<code>request.locals</code> é um objeto livre por requisição para comunicação entre middlewares e handlers (usuário autenticado, timers, flags de timeout…):',
    errorsH2: 'Erros: <code>next(error)</code>, throw e error handlers',
    errorsP1: 'Lançar um erro (ou rejeitar a promise) em qualquer handler desvia para os <strong>error middlewares</strong> — registrados com <code>app.use</code> e identificados pela assinatura <code>({ error, request, response, next })</code>:',
    errorsP2: 'Se nenhum error handler responder, o Hyperin aplica a resposta padrão: <code>statusCode</code> do erro (ou 500) com mensagem genérica em erros 5xx. Você também pode <code>throw Object.assign(new Error("Not found"), { statusCode: 404 })</code>.',
    calloutTitle: 'Handlers de erro observam a ordem',
    calloutBody: 'Registre error handlers <strong>depois</strong> das rotas e middlewares que eles devem proteger — assim como no Express.',
    builtInH2: 'Middlewares embutidos',
    builtInPrefix: 'JSON, CORS, segurança, compressão, cookies, multipart, arquivos estáticos, rate-limit e timeout já vêm em <code>hyperin/middleware</code>. Veja a página ',
    builtInLink: 'Middlewares embutidos'
  },
  en: {
    title: 'Middleware',
    description: 'Hyperin middleware pipeline: next(), execution order, path scoping, and error handlers.',
    h1: 'Middleware',
    intro: 'A middleware is any <code>({ request, response, next })</code> handler. Route handlers, global middleware, and built-in middleware (<code>json()</code>, <code>cors()</code>…) are all the same thing: functions that receive a context and decide to continue, end, or fail.',
    ctxH2: 'Handler context',
    thField: 'Field',
    thDesc: 'Description',
    ctxRows: [
      ['<code>request</code>', 'Hyperin Request (extends Node <code>IncomingMessage</code>)'],
      ['<code>response</code>', 'Hyperin Response (extends <code>ServerResponse</code>)'],
      ['<code>next</code>', 'Continues to the next handler in the chain; <code>next(error)</code> jumps to error handlers'],
      ['<code>io</code>', 'WebSocket hub — present only after <code>websockets(app)</code>']
    ],
    regH2: 'Registering middleware',
    orderH2: 'Execution order',
    orderItems: [
      'Global middleware, in the order registered with <code>app.use</code>;',
      'Scoped middleware whose prefix matches the request path;',
      'Matching route handlers, from left to right.'
    ],
    orderP: 'If a handler <strong>does not call <code>next()</code></strong> and returns a value (or writes to the response), the chain stops there. If it returns <code>undefined</code> without responding, the chain also stops — nothing is written automatically.',
    localsH2: 'Sharing state: <code>request.locals</code>',
    localsP: '<code>request.locals</code> is a free-form per-request object for sharing data between middleware and handlers (authenticated user, timers, timeout flags…):',
    errorsH2: 'Errors: <code>next(error)</code>, throw, and error handlers',
    errorsP1: 'Throwing an error (or rejecting the promise) in any handler jumps to <strong>error middleware</strong> — registered with <code>app.use</code> and identified by the <code>({ error, request, response, next })</code> signature:',
    errorsP2: 'If no error handler responds, Hyperin sends the default response: the error\'s <code>statusCode</code> (or 500) with a generic message for 5xx errors. You can also <code>throw Object.assign(new Error("Not found"), { statusCode: 404 })</code>.',
    calloutTitle: 'Error handlers depend on order',
    calloutBody: 'Register error handlers <strong>after</strong> the routes and middleware they should guard — just like in Express.',
    builtInH2: 'Built-in middleware',
    builtInPrefix: 'JSON, CORS, security, compression, cookies, multipart, static files, rate-limiting, and timeout ship in <code>hyperin/middleware</code>. See ',
    builtInLink: 'Built-in middleware'
  },
  de: {
    title: 'Middleware',
    description: 'Hyperin-Middleware-Pipeline: next(), Ausführungsreihenfolge, Pfad-Scoping und Error-Handler.',
    h1: 'Middleware',
    intro: 'Middleware ist jeder Handler <code>({ request, response, next })</code>. Routen-Handler, globale und eingebaute Middleware (<code>json()</code>, <code>cors()</code>…) sind dasselbe: Funktionen, die einen Kontext erhalten und entscheiden fortzufahren, zu beenden oder fehlzuschlagen.',
    ctxH2: 'Handler-Kontext',
    thField: 'Feld',
    thDesc: 'Beschreibung',
    ctxRows: [
      ['<code>request</code>', 'Hyperin-Request (erweitert Node-<code>IncomingMessage</code>)'],
      ['<code>response</code>', 'Hyperin-Response (erweitert <code>ServerResponse</code>)'],
      ['<code>next</code>', 'Fährt mit dem nächsten Handler fort; <code>next(error)</code> springt zu den Error-Handlern'],
      ['<code>io</code>', 'WebSocket-Hub — nur nach <code>websockets(app)</code> vorhanden']
    ],
    regH2: 'Middleware registrieren',
    orderH2: 'Ausführungsreihenfolge',
    orderItems: [
      'Globale Middleware in der Reihenfolge der Registrierung mit <code>app.use</code>;',
      'Pfadbezogene Middleware, deren Präfix zum Pfad passt;',
      'Handler der passenden Route, von links nach rechts.'
    ],
    orderP: 'Wenn ein Handler <strong><code>next()</code> nicht aufruft</strong> und einen Wert zurückgibt (oder antwortet), endet die Kette dort. Gibt er <code>undefined</code> zurück, ohne zu antworten, stoppt die Kette ebenfalls.',
    localsH2: 'Zustand teilen: <code>request.locals</code>',
    localsP: '<code>request.locals</code> ist ein freies Objekt pro Request für den Austausch zwischen Middleware und Handlern:',
    errorsH2: 'Fehler: <code>next(error)</code>, throw und Error-Handler',
    errorsP1: 'Das Werfen eines Fehlers (oder Ablehnen eines Promise) springt zu den <strong>Error-Middlewares</strong> — registriert mit <code>app.use</code> und erkannt an der Signatur <code>({ error, request, response, next })</code>:',
    errorsP2: 'Wenn kein Error-Handler antwortet, sendet Hyperin die Standardantwort: <code>statusCode</code> des Fehlers (oder 500) mit generischer Meldung bei 5xx-Fehlern.',
    calloutTitle: 'Error-Handler beachten die Reihenfolge',
    calloutBody: 'Registrieren Sie Error-Handler <strong>nach</strong> den Routen und Middlewares, die sie schützen sollen — genau wie in Express.',
    builtInH2: 'Eingebaute Middleware',
    builtInPrefix: 'JSON, CORS, Sicherheit, Komprimierung, Cookies, Multipart, statische Dateien, Rate-Limiting und Timeout sind in <code>hyperin/middleware</code> enthalten. Siehe ',
    builtInLink: 'Eingebaute Middleware'
  },
  fr: {
    title: 'Middleware',
    description: 'Pipeline de middleware d\'Hyperin : next(), ordre d\'exécution, portée par chemin et error handlers.',
    h1: 'Middleware',
    intro: 'Un middleware est tout handler <code>({ request, response, next })</code>. Les handlers de route, les middlewares globaux et intégrés (<code>json()</code>, <code>cors()</code>…) sont identiques : des fonctions qui reçoivent un contexte et décident de continuer, terminer ou échouer.',
    ctxH2: 'Contexte du handler',
    thField: 'Champ',
    thDesc: 'Description',
    ctxRows: [
      ['<code>request</code>', 'Request Hyperin (étend <code>IncomingMessage</code> de Node)'],
      ['<code>response</code>', 'Response Hyperin (étend <code>ServerResponse</code>)'],
      ['<code>next</code>', 'Passe au handler suivant ; <code>next(error)</code> bascule vers les error handlers'],
      ['<code>io</code>', 'Hub WebSocket — présent uniquement après <code>websockets(app)</code>']
    ],
    regH2: 'Enregistrer un middleware',
    orderH2: 'Ordre d\'exécution',
    orderItems: [
      'Middlewares globaux, dans l\'ordre d\'enregistrement avec <code>app.use</code> ;',
      'Middlewares scopés dont le préfixe correspond au chemin ;',
      'Handlers de la route correspondante, de gauche à droite.'
    ],
    orderP: 'Si un handler <strong>n\'appelle pas <code>next()</code></strong> et retourne une valeur (ou répond), la chaîne s\'arrête là. S\'il retourne <code>undefined</code> sans répondre, elle s\'arrête aussi.',
    localsH2: 'Partager l\'état : <code>request.locals</code>',
    localsP: '<code>request.locals</code> est un objet libre par requête pour partager des données entre middlewares et handlers :',
    errorsH2: 'Erreurs : <code>next(error)</code>, throw et error handlers',
    errorsP1: 'Lever une erreur (ou rejeter la promesse) dans un handler bascule vers les <strong>error middlewares</strong> — enregistrés via <code>app.use</code> avec la signature <code>({ error, request, response, next })</code> :',
    errorsP2: 'Si aucun error handler ne répond, Hyperin envoie la réponse par défaut : <code>statusCode</code> de l\'erreur (ou 500) avec un message générique pour les erreurs 5xx.',
    calloutTitle: 'Les error handlers respectent l\'ordre',
    calloutBody: 'Enregistrez les error handlers <strong>après</strong> les routes et middlewares qu\'ils doivent protéger — comme dans Express.',
    builtInH2: 'Middlewares intégrés',
    builtInPrefix: 'JSON, CORS, sécurité, compression, cookies, multipart, fichiers statiques, rate-limit et timeout sont inclus dans <code>hyperin/middleware</code>. Voir ',
    builtInLink: 'Middlewares intégrés'
  },
  it: {
    title: 'Middleware',
    description: 'Pipeline di middleware di Hyperin: next(), ordine di esecuzione, scope per percorso ed error handler.',
    h1: 'Middleware',
    intro: 'Un middleware è qualsiasi handler <code>({ request, response, next })</code>. Handler di rotta, middleware globali e integrati (<code>json()</code>, <code>cors()</code>…) sono la stessa cosa: funzioni che ricevono un contesto e decidono di continuare, terminare o fallire.',
    ctxH2: 'Contesto dell\'handler',
    thField: 'Campo',
    thDesc: 'Descrizione',
    ctxRows: [
      ['<code>request</code>', 'Request di Hyperin (estende <code>IncomingMessage</code> di Node)'],
      ['<code>response</code>', 'Response di Hyperin (estende <code>ServerResponse</code>)'],
      ['<code>next</code>', 'Continua al prossimo handler; <code>next(error)</code> passa agli error handler'],
      ['<code>io</code>', 'Hub WebSocket — presente solo dopo <code>websockets(app)</code>']
    ],
    regH2: 'Registrare middleware',
    orderH2: 'Ordine di esecuzione',
    orderItems: [
      'Middleware globali, nell\'ordine registrato con <code>app.use</code>;',
      'Middleware con scope il cui prefisso corrisponde al percorso;',
      'Handler della rotta corrispondente, da sinistra a destra.'
    ],
    orderP: 'Se un handler <strong>non chiama <code>next()</code></strong> e restituisce un valore (o risponde), la catena termina lì. Se restituisce <code>undefined</code> senza rispondere, si ferma comunque.',
    localsH2: 'Condividere stato: <code>request.locals</code>',
    localsP: '<code>request.locals</code> è un oggetto libero per richiesta per condividere dati tra middleware e handler:',
    errorsH2: 'Errori: <code>next(error)</code>, throw ed error handler',
    errorsP1: 'Lanciare un errore (o rifiutare la promise) passa agli <strong>error middleware</strong> — registrati con <code>app.use</code> e riconosciuti dalla firma <code>({ error, request, response, next })</code>:',
    errorsP2: 'Se nessun error handler risponde, Hyperin invia la risposta predefinita: <code>statusCode</code> dell\'errore (o 500) con messaggio generico per errori 5xx.',
    calloutTitle: 'Gli error handler seguono l\'ordine',
    calloutBody: 'Registra gli error handler <strong>dopo</strong> le rotte e i middleware che devono proteggere — come in Express.',
    builtInH2: 'Middleware integrati',
    builtInPrefix: 'JSON, CORS, sicurezza, compressione, cookie, multipart, file statici, rate-limit e timeout sono inclusi in <code>hyperin/middleware</code>. Vedi ',
    builtInLink: 'Middleware integrati'
  },
  ja: {
    title: 'ミドルウェア',
    description: 'Hyperin ミドルウェアパイプライン：next()、実行順序、パススコープ、エラーハンドラー。',
    h1: 'ミドルウェア',
    intro: 'ミドルウェアは任意の <code>({ request, response, next })</code> ハンドラーです。ルートハンドラー、グローバルミドルウェア、組み込み（<code>json()</code>、<code>cors()</code>…）はすべて同じ仕組みです。',
    ctxH2: 'ハンドラーコンテキスト',
    thField: 'フィールド',
    thDesc: '説明',
    ctxRows: [
      ['<code>request</code>', 'Hyperin Request（Node の <code>IncomingMessage</code> を継承）'],
      ['<code>response</code>', 'Hyperin Response（<code>ServerResponse</code> を継承）'],
      ['<code>next</code>', '次のハンドラーへ進む。<code>next(error)</code> でエラーハンドラーへ移行'],
      ['<code>io</code>', 'WebSocket ハブ（<code>websockets(app)</code> 呼び出し後のみ存在）']
    ],
    regH2: 'ミドルウェアの登録',
    orderH2: '実行順序',
    orderItems: [
      '<code>app.use</code> で登録した順のグローバルミドルウェア',
      'プレフィックスがパスに一致するスコープ付きミドルウェア',
      '一致したルートのハンドラー（左から右）'
    ],
    orderP: 'ハンドラーが <strong><code>next()</code> を呼ばず</strong>値を返す（またはレスポンスを書き込む）とチェーンは終了します。応答せず <code>undefined</code> を返した場合も停止します。',
    localsH2: '状態の共有：<code>request.locals</code>',
    localsP: '<code>request.locals</code> はミドルウェアとハンドラー間でデータを共有するリクエストごとの自由なオブジェクトです：',
    errorsH2: 'エラー：<code>next(error)</code>、throw、エラーハンドラー',
    errorsP1: 'どのハンドラーでも例外を投げる（または Promise を拒否する）と <code>({ error, request, response, next })</code> シグネチャの<strong>エラーミドルウェア</strong>へ移行します：',
    errorsP2: 'エラーハンドラーが応答しない場合、Hyperin はエラーの <code>statusCode</code>（または 500）と汎用メッセージを返します。',
    calloutTitle: 'エラーハンドラーは順序に依存します',
    calloutBody: 'Express と同様に、保護したいルートやミドルウェアの<strong>後</strong>に登録してください。',
    builtInH2: '組み込みミドルウェア',
    builtInPrefix: 'JSON、CORS、セキュリティ、圧縮、クッキー、multipart、静的ファイル、レート制限、タイムアウトは <code>hyperin/middleware</code> に含まれます。詳細は ',
    builtInLink: '組み込みミドルウェア'
  },
  ko: {
    title: '미들웨어',
    description: 'Hyperin 미들웨어 파이프라인: next(), 실행 순서, 경로 범위 및 에러 핸들러.',
    h1: '미들웨어',
    intro: '미들웨어는 모든 <code>({ request, response, next })</code> 핸들러입니다. 라우트 핸들러, 전역 미들웨어, 내장 미들웨어(<code>json()</code>, <code>cors()</code>…)는 모두 같은 개념입니다.',
    ctxH2: '핸들러 컨텍스트',
    thField: '필드',
    thDesc: '설명',
    ctxRows: [
      ['<code>request</code>', 'Hyperin Request(Node <code>IncomingMessage</code> 확장)'],
      ['<code>response</code>', 'Hyperin Response(<code>ServerResponse</code> 확장)'],
      ['<code>next</code>', '체인의 다음 핸들러로 이동; <code>next(error)</code>는 에러 핸들러로 이동'],
      ['<code>io</code>', 'WebSocket 허브 — <code>websockets(app)</code> 이후에만 존재']
    ],
    regH2: '미들웨어 등록',
    orderH2: '실행 순서',
    orderItems: [
      '<code>app.use</code>로 등록한 순서의 전역 미들웨어;',
      '접두사가 경로와 일치하는 범위 미들웨어;',
      '일치하는 라우트의 핸들러(왼쪽에서 오른쪽).'
    ],
    orderP: '핸들러가 <strong><code>next()</code>를 호출하지 않고</strong> 값을 반환(또는 응답 작성)하면 체인이 종료됩니다. 응답 없이 <code>undefined</code>를 반환해도 중지됩니다.',
    localsH2: '상태 공유: <code>request.locals</code>',
    localsP: '<code>request.locals</code>는 미들웨어와 핸들러 간 데이터를 공유하기 위한 요청별 자유 객체입니다:',
    errorsH2: '에러: <code>next(error)</code>, throw, 에러 핸들러',
    errorsP1: '어느 핸들러에서든 에러를 throw하거나 Promise를 거부하면 <code>({ error, request, response, next })</code> 시그니처의 <strong>에러 미들웨어</strong>로 이동합니다:',
    errorsP2: '에러 핸들러가 응답하지 않으면 Hyperin은 에러의 <code>statusCode</code>(또는 500)와 일반 메시지로 응답합니다.',
    calloutTitle: '에러 핸들러는 순서를 따릅니다',
    calloutBody: 'Express처럼 보호하려는 라우트와 미들웨어 <strong>뒤</strong>에 등록하세요.',
    builtInH2: '내장 미들웨어',
    builtInPrefix: 'JSON, CORS, 보안, 압축, 쿠키, multipart, 정적 파일, 속도 제한 및 타임아웃이 <code>hyperin/middleware</code>에 포함되어 있습니다. 참고: ',
    builtInLink: '내장 미들웨어'
  },
  ru: {
    title: 'Middleware',
    description: 'Пайплайн middleware в Hyperin: next(), порядок выполнения, область по пути и обработчики ошибок.',
    h1: 'Middleware',
    intro: 'Middleware — это любой обработчик <code>({ request, response, next })</code>. Обработчики маршрутов, глобальные и встроенные middleware (<code>json()</code>, <code>cors()</code>…) устроены одинаково.',
    ctxH2: 'Контекст обработчика',
    thField: 'Поле',
    thDesc: 'Описание',
    ctxRows: [
      ['<code>request</code>', 'Request Hyperin (расширяет <code>IncomingMessage</code> Node)'],
      ['<code>response</code>', 'Response Hyperin (расширяет <code>ServerResponse</code>)'],
      ['<code>next</code>', 'Переход к следующему обработчику; <code>next(error)</code> передаёт управление error-обработчикам'],
      ['<code>io</code>', 'Хаб WebSockets — доступен только после <code>websockets(app)</code>']
    ],
    regH2: 'Регистрация middleware',
    orderH2: 'Порядок выполнения',
    orderItems: [
      'Глобальные middleware в порядке регистрации через <code>app.use</code>;',
      'Middleware с префиксом, совпадающим с путём;',
      'Обработчики совпавшего маршрута слева направо.'
    ],
    orderP: 'Если обработчик <strong>не вызывает <code>next()</code></strong> и возвращает значение (или отправляет ответ), цепочка завершается. Если возвращает <code>undefined</code> без ответа — она тоже останавливается.',
    localsH2: 'Общее состояние: <code>request.locals</code>',
    localsP: '<code>request.locals</code> — свободный объект на запрос для обмена данными между middleware и обработчиками:',
    errorsH2: 'Ошибки: <code>next(error)</code>, throw и error-обработчики',
    errorsP1: 'Исключение (или отклонённый promise) в любом обработчике передаёт управление <strong>error-middleware</strong> с сигнатурой <code>({ error, request, response, next })</code>:',
    errorsP2: 'Если ни один обработчик ошибок не ответил, Hyperin возвращает <code>statusCode</code> ошибки (или 500) с общим сообщением для 5xx.',
    calloutTitle: 'Порядок важен для error-обработчиков',
    calloutBody: 'Регистрируйте error-обработчики <strong>после</strong> маршрутов и middleware, которые они должны защищать — как в Express.',
    builtInH2: 'Встроенные middleware',
    builtInPrefix: 'JSON, CORS, безопасность, сжатие, cookies, multipart, статика, rate-limit и timeout входят в <code>hyperin/middleware</code>. См. ',
    builtInLink: 'Встроенные middleware'
  },
  zh: {
    title: '中间件',
    description: 'Hyperin 中间件管道：next()、执行顺序、路径作用域与错误处理器。',
    h1: '中间件',
    intro: '中间件是任意 <code>({ request, response, next })</code> 处理器。路由处理器、全局中间件和内置中间件（<code>json()</code>、<code>cors()</code>…）都是同一个概念：接收上下文并决定继续、结束或失败的函数。',
    ctxH2: '处理器上下文',
    thField: '字段',
    thDesc: '说明',
    ctxRows: [
      ['<code>request</code>', 'Hyperin Request（继承 Node <code>IncomingMessage</code>）'],
      ['<code>response</code>', 'Hyperin Response（继承 <code>ServerResponse</code>）'],
      ['<code>next</code>', '继续执行链中的下一个处理器；<code>next(error)</code> 跳转到错误处理器'],
      ['<code>io</code>', 'WebSocket 中心 —— 仅在调用 <code>websockets(app)</code> 后存在']
    ],
    regH2: '注册中间件',
    orderH2: '执行顺序',
    orderItems: [
      '按 <code>app.use</code> 注册顺序执行全局中间件；',
      '执行前缀匹配当前路径的作用域中间件；',
      '从左到右执行匹配路由的处理器。'
    ],
    orderP: '如果处理器<strong>未调用 <code>next()</code></strong> 并返回值（或写入响应），链条在此结束。如果返回 <code>undefined</code> 且未响应，链条同样停止。',
    localsH2: '共享状态：<code>request.locals</code>',
    localsP: '<code>request.locals</code> 是每个请求独立的自由对象，用于在中间件和处理器之间传递数据：',
    errorsH2: '错误：<code>next(error)</code>、throw 与错误处理器',
    errorsP1: '在任意处理器中抛出错误（或 Promise 被拒绝）都会跳转到通过 <code>app.use</code> 注册、签名为 <code>({ error, request, response, next })</code> 的<strong>错误中间件</strong>：',
    errorsP2: '如果没有错误处理器响应，Hyperin 会发送默认响应：错误的 <code>statusCode</code>（或 500），5xx 错误使用通用消息。',
    calloutTitle: '错误处理器依赖注册顺序',
    calloutBody: '与 Express 一样，请将错误处理器注册在需要保护的路由和中间件<strong>之后</strong>。',
    builtInH2: '内置中间件',
    builtInPrefix: 'JSON、CORS、安全、压缩、Cookie、multipart、静态文件、限流和超时已内置于 <code>hyperin/middleware</code>。详见 ',
    builtInLink: '内置中间件'
  }
}
