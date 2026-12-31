import type { LocaleCode } from '#/utils/i18n'

export interface ApiReferenceCopy {
  title: string
  description: string
  h1: string
  intro: string
  appH2: string
  thMethod: string
  thDesc: string
  appRows: [string, string][]
  settingsRows: [string, string][]
  lifeH2: string
  lifeRows: [string, string][]
  lifeNote: string
  wsH2: string
  wsRows: [string, string][]
  wsLinkPrefix: string
  wsLink: string
  ctxH2: string
  ctxNote: string
  reqNotePrefix: string
  reqLink: string
  subpathsH2: string
  thSubpath: string
  thExports: string
  errorsH2: string
  thCase: string
  thResp: string
  errorRows: [string, string][]
}

export const apiReferenceCopy: Record<LocaleCode, ApiReferenceCopy> = {
  pt: {
    title: 'Referência da API',
    description: 'Referência completa da API pública do Hyperin 0.4.1.',
    h1: 'Referência da API',
    intro: 'Versão documentada: <strong>hyperin 0.4.1</strong> · Node.js ≥ 20.11.0 · ESM. A aplicação retornada por <code>hyperin()</code> <strong>é</strong> um <code>http.Server</code> do Node com métodos adicionais.',
    appH2: '<code>hyperin()</code> — a aplicação',
    thMethod: 'Método',
    thDesc: 'Descrição',
    appRows: [
      ['<code>app.use(handler)</code>', 'Middleware global (ou error handler pela assinatura com <code>error</code>)'],
      ['<code>app.use(path, ...handlers)</code>', 'Middleware com escopo de prefixo'],
      ['<code>app.get/post/put/patch/delete/head/options(...)</code>', 'Registra rota; último argumento pode ser <code>RouteSchemaOptions</code>'],
      ['<code>app.all(path, ...handlers)</code>', 'Todos os métodos HTTP'],
      ['<code>app.route(path)</code>', 'Builder encadeável por caminho'],
      ['<code>app.mount(prefix, subApp)</code>', 'Monta outra instância <code>hyperin()</code> sob o prefixo'],
      ['<code>app.listen(port[, host][, cb])</code>', 'Idêntico ao <code>http.Server.listen</code>'],
      ['<code>app.handler</code>', '<code>(req, res) =&gt; Promise&lt;void&gt;</code> para testes/serverless']
    ],
    settingsRows: [
      ['<code>app.enable(\'x-powered-by\' | \'trust proxy\')</code>', 'Ativa o setting'],
      ['<code>app.disable(\'x-powered-by\' | \'trust proxy\')</code>', 'Desativa o setting'],
      ['<code>app.set(\'trust proxy\', value)</code>', '<code>boolean | number | string[] | (ctx) =&gt; boolean</code>']
    ],
    lifeH2: 'Ciclo de vida',
    lifeRows: [
      ['<code>app.graceful(options?)</code>', 'Intercepta <code>SIGTERM/SIGINT</code> e drena requisições'],
      ['<code>app.shutdown(options?)</code>', 'Drena manualmente sem sinais'],
      ['<code>app.gracefulExit(code?, options?)</code>', '<code>shutdown</code> + <code>process.exit(code)</code>']
    ],
    lifeNote: 'Opções: <code>timeout</code> (10000), <code>onShutdown</code>, <code>onTimeout</code>, <code>signals</code>, <code>autoExit</code>, <code>exitCode</code>, <code>timeoutExitCode</code>, <code>onGracefulExit</code>.',
    wsH2: 'WebSockets (após <code>websockets(app)</code>)',
    wsRows: [
      ['<code>app.ws(path, handler)</code>', 'Registra rota WebSocket'],
      ['<code>app.broadcast(payload)</code>', 'Envia para todos os clientes'],
      ['<code>app.clients()</code>', 'Snapshot dos sockets conectados'],
      ['<code>app.to(...ids)</code>', '<code>TargetedSend</code> para clientes específicos']
    ],
    wsLinkPrefix: 'Detalhes em ',
    wsLink: 'WebSockets',
    ctxH2: 'Contexto do handler',
    ctxNote: 'Retornos: <code>string</code> → texto, objeto/array → JSON, <code>undefined</code> → nada. Tipos públicos em <code>hyperin/types</code>.',
    reqNotePrefix: 'Detalhes em ',
    reqLink: 'Request e Response',
    subpathsH2: 'Subpaths e exports',
    thSubpath: 'Subpath',
    thExports: 'Principais exports',
    errorsH2: 'Erros padrão',
    thCase: 'Situação',
    thResp: 'Resposta',
    errorRows: [
      ['Rota não encontrada', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['Método não permitido', '<code>405</code> + header <code>Allow</code>'],
      ['Erro com <code>statusCode</code>', 'Esse status; mensagem do erro (se &lt; 500)'],
      ['Erro ≥ 500 / desconhecido', '<code>500 {"statusCode": 500, "message": "Internal Server Error"}</code>'],
      ['Servidor desligando', '<code>503 Service Unavailable</code> + <code>Connection: close</code>'],
      ['Header gigante', '<code>431</code>; demais erros de cliente → <code>400</code>']
    ]
  },
  en: {
    title: 'API reference',
    description: 'Complete reference of the public Hyperin 0.4.1 API.',
    h1: 'API reference',
    intro: 'Documented version: <strong>hyperin 0.4.1</strong> · Node.js ≥ 20.11.0 · ESM. The app returned by <code>hyperin()</code> <strong>is</strong> a Node <code>http.Server</code> with extra methods.',
    appH2: '<code>hyperin()</code> — the application',
    thMethod: 'Method',
    thDesc: 'Description',
    appRows: [
      ['<code>app.use(handler)</code>', 'Global middleware (or error handler via <code>error</code> signature)'],
      ['<code>app.use(path, ...handlers)</code>', 'Prefix-scoped middleware'],
      ['<code>app.get/post/put/patch/delete/head/options(...)</code>', 'Registers a route; last argument may be <code>RouteSchemaOptions</code>'],
      ['<code>app.all(path, ...handlers)</code>', 'All HTTP methods'],
      ['<code>app.route(path)</code>', 'Chainable path builder'],
      ['<code>app.mount(prefix, subApp)</code>', 'Mounts another <code>hyperin()</code> instance under a prefix'],
      ['<code>app.listen(port[, host][, cb])</code>', 'Identical to <code>http.Server.listen</code>'],
      ['<code>app.handler</code>', '<code>(req, res) =&gt; Promise&lt;void&gt;</code> for tests/serverless']
    ],
    settingsRows: [
      ['<code>app.enable(\'x-powered-by\' | \'trust proxy\')</code>', 'Enables the setting'],
      ['<code>app.disable(\'x-powered-by\' | \'trust proxy\')</code>', 'Disables the setting'],
      ['<code>app.set(\'trust proxy\', value)</code>', '<code>boolean | number | string[] | (ctx) =&gt; boolean</code>']
    ],
    lifeH2: 'Lifecycle',
    lifeRows: [
      ['<code>app.graceful(options?)</code>', 'Handles <code>SIGTERM/SIGINT</code> and drains requests'],
      ['<code>app.shutdown(options?)</code>', 'Manually drains without signal hooks'],
      ['<code>app.gracefulExit(code?, options?)</code>', '<code>shutdown</code> + <code>process.exit(code)</code>']
    ],
    lifeNote: 'Options: <code>timeout</code> (10000), <code>onShutdown</code>, <code>onTimeout</code>, <code>signals</code>, <code>autoExit</code>, <code>exitCode</code>, <code>timeoutExitCode</code>, <code>onGracefulExit</code>.',
    wsH2: 'WebSockets (after <code>websockets(app)</code>)',
    wsRows: [
      ['<code>app.ws(path, handler)</code>', 'Registers a WebSocket route'],
      ['<code>app.broadcast(payload)</code>', 'Sends to all connected clients'],
      ['<code>app.clients()</code>', 'Snapshot of connected sockets'],
      ['<code>app.to(...ids)</code>', '<code>TargetedSend</code> to specific clients']
    ],
    wsLinkPrefix: 'See details in ',
    wsLink: 'WebSockets',
    ctxH2: 'Handler context',
    ctxNote: 'Returns: <code>string</code> → text, object/array → JSON, <code>undefined</code> → nothing. Public types in <code>hyperin/types</code>.',
    reqNotePrefix: 'See details in ',
    reqLink: 'Request and Response',
    subpathsH2: 'Subpaths and exports',
    thSubpath: 'Subpath',
    thExports: 'Key exports',
    errorsH2: 'Default errors',
    thCase: 'Situation',
    thResp: 'Response',
    errorRows: [
      ['Route not found', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['Method not allowed', '<code>405</code> + <code>Allow</code> header'],
      ['Error with <code>statusCode</code>', 'That status; error message (if &lt; 500)'],
      ['Error ≥ 500 / unknown', '<code>500 {"statusCode": 500, "message": "Internal Server Error"}</code>'],
      ['Server shutting down', '<code>503 Service Unavailable</code> + <code>Connection: close</code>'],
      ['Oversized header', '<code>431</code>; other client errors → <code>400</code>']
    ]
  },
  de: {
    title: 'API-Referenz',
    description: 'Vollständige Referenz der öffentlichen API von Hyperin 0.4.1.',
    h1: 'API-Referenz',
    intro: 'Dokumentierte Version: <strong>hyperin 0.4.1</strong> · Node.js ≥ 20.11.0 · ESM. <code>hyperin()</code> <strong>ist</strong> ein Node-<code>http.Server</code> mit zusätzlichen Methoden.',
    appH2: '<code>hyperin()</code> — die Anwendung',
    thMethod: 'Methode',
    thDesc: 'Beschreibung',
    appRows: [
      ['<code>app.use(handler)</code>', 'Globale Middleware (oder Error-Handler)'],
      ['<code>app.use(path, ...handlers)</code>', 'Präfix-Middleware'],
      ['<code>app.get/post/put/patch/delete/head/options(...)</code>', 'Registriert eine Route'],
      ['<code>app.all(path, ...handlers)</code>', 'Alle HTTP-Methoden'],
      ['<code>app.route(path)</code>', 'Verkettbarer Pfad-Builder'],
      ['<code>app.mount(prefix, subApp)</code>', 'Bindet Sub-App ein'],
      ['<code>app.listen(port[, host][, cb])</code>', 'Wie <code>http.Server.listen</code>'],
      ['<code>app.handler</code>', '<code>(req, res) =&gt; Promise&lt;void&gt;</code>']
    ],
    settingsRows: [
      ['<code>app.enable(...)</code>', 'Aktiviert Einstellung'],
      ['<code>app.disable(...)</code>', 'Deaktiviert Einstellung'],
      ['<code>app.set(\'trust proxy\', value)</code>', '<code>boolean | number | string[] | fn</code>']
    ],
    lifeH2: 'Lebenszyklus',
    lifeRows: [
      ['<code>app.graceful(options?)</code>', 'Fängt <code>SIGTERM/SIGINT</code> ab und draint Requests'],
      ['<code>app.shutdown(options?)</code>', 'Manuelles Draining'],
      ['<code>app.gracefulExit(code?, options?)</code>', '<code>shutdown</code> + <code>process.exit(code)</code>']
    ],
    lifeNote: 'Optionen: <code>timeout</code>, <code>onShutdown</code>, <code>onTimeout</code>, <code>signals</code>, <code>autoExit</code>, <code>exitCode</code>, <code>timeoutExitCode</code>, <code>onGracefulExit</code>.',
    wsH2: 'WebSockets (nach <code>websockets(app)</code>)',
    wsRows: [
      ['<code>app.ws(path, handler)</code>', 'WebSocket-Route'],
      ['<code>app.broadcast(payload)</code>', 'An alle Clients'],
      ['<code>app.clients()</code>', 'Snapshot der Sockets'],
      ['<code>app.to(...ids)</code>', 'Gezielter Versand']
    ],
    wsLinkPrefix: 'Details unter ',
    wsLink: 'WebSockets',
    ctxH2: 'Handler-Kontext',
    ctxNote: 'Rückgaben: <code>string</code> → Text, Objekt/Array → JSON, <code>undefined</code> → nichts.',
    reqNotePrefix: 'Details unter ',
    reqLink: 'Request und Response',
    subpathsH2: 'Subpaths und Exports',
    thSubpath: 'Subpath',
    thExports: 'Wichtigste Exports',
    errorsH2: 'Standardfehler',
    thCase: 'Situation',
    thResp: 'Antwort',
    errorRows: [
      ['Route nicht gefunden', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['Methode nicht erlaubt', '<code>405</code> + <code>Allow</code>-Header'],
      ['Fehler mit <code>statusCode</code>', 'Dieser Status'],
      ['Fehler ≥ 500', '<code>500 {"statusCode": 500, "message": "Internal Server Error"}</code>'],
      ['Server fährt herunter', '<code>503 Service Unavailable</code>'],
      ['Header zu groß', '<code>431</code>; sonst → <code>400</code>']
    ]
  },
  fr: {
    title: 'Référence de l\'API',
    description: 'Référence complète de l\'API publique d\'Hyperin 0.4.1.',
    h1: 'Référence de l\'API',
    intro: 'Version documentée : <strong>hyperin 0.4.1</strong> · Node.js ≥ 20.11.0 · ESM. <code>hyperin()</code> <strong>est</strong> un <code>http.Server</code> Node avec des méthodes supplémentaires.',
    appH2: '<code>hyperin()</code> — l\'application',
    thMethod: 'Méthode',
    thDesc: 'Description',
    appRows: [
      ['<code>app.use(handler)</code>', 'Middleware global (ou error handler)'],
      ['<code>app.use(path, ...handlers)</code>', 'Middleware scopé par préfixe'],
      ['<code>app.get/post/put/patch/delete/head/options(...)</code>', 'Enregistre une route'],
      ['<code>app.all(path, ...handlers)</code>', 'Toutes les méthodes HTTP'],
      ['<code>app.route(path)</code>', 'Builder chaînable par chemin'],
      ['<code>app.mount(prefix, subApp)</code>', 'Monte une sous-application'],
      ['<code>app.listen(port[, host][, cb])</code>', 'Identique à <code>http.Server.listen</code>'],
      ['<code>app.handler</code>', '<code>(req, res) =&gt; Promise&lt;void&gt;</code>']
    ],
    settingsRows: [
      ['<code>app.enable(...)</code>', 'Active le paramètre'],
      ['<code>app.disable(...)</code>', 'Désactive le paramètre'],
      ['<code>app.set(\'trust proxy\', value)</code>', '<code>boolean | number | string[] | fn</code>']
    ],
    lifeH2: 'Cycle de vie',
    lifeRows: [
      ['<code>app.graceful(options?)</code>', 'Intercepte <code>SIGTERM/SIGINT</code> et draine les requêtes'],
      ['<code>app.shutdown(options?)</code>', 'Draine manuellement'],
      ['<code>app.gracefulExit(code?, options?)</code>', '<code>shutdown</code> + <code>process.exit(code)</code>']
    ],
    lifeNote: 'Options : <code>timeout</code>, <code>onShutdown</code>, <code>onTimeout</code>, <code>signals</code>, <code>autoExit</code>, <code>exitCode</code>, <code>timeoutExitCode</code>, <code>onGracefulExit</code>.',
    wsH2: 'WebSockets (après <code>websockets(app)</code>)',
    wsRows: [
      ['<code>app.ws(path, handler)</code>', 'Route WebSocket'],
      ['<code>app.broadcast(payload)</code>', 'À tous les clients'],
      ['<code>app.clients()</code>', 'Instantané des sockets'],
      ['<code>app.to(...ids)</code>', 'Envoi ciblé']
    ],
    wsLinkPrefix: 'Détails dans ',
    wsLink: 'WebSockets',
    ctxH2: 'Contexte du handler',
    ctxNote: 'Retours : <code>string</code> → texte, objet/tableau → JSON, <code>undefined</code> → rien.',
    reqNotePrefix: 'Détails dans ',
    reqLink: 'Request et Response',
    subpathsH2: 'Sous-chemins et exports',
    thSubpath: 'Sous-chemin',
    thExports: 'Exports principaux',
    errorsH2: 'Erreurs par défaut',
    thCase: 'Situation',
    thResp: 'Réponse',
    errorRows: [
      ['Route introuvable', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['Méthode non autorisée', '<code>405</code> + en-tête <code>Allow</code>'],
      ['Erreur avec <code>statusCode</code>', 'Ce statut'],
      ['Erreur ≥ 500', '<code>500 {"statusCode": 500, "message": "Internal Server Error"}</code>'],
      ['Arrêt du serveur', '<code>503 Service Unavailable</code>'],
      ['En-tête trop grand', '<code>431</code> ; sinon → <code>400</code>']
    ]
  },
  it: {
    title: 'Riferimento API',
    description: 'Riferimento completo dell\'API pubblica di Hyperin 0.4.1.',
    h1: 'Riferimento API',
    intro: 'Versione documentata: <strong>hyperin 0.4.1</strong> · Node.js ≥ 20.11.0 · ESM. <code>hyperin()</code> <strong>è</strong> un <code>http.Server</code> Node con metodi aggiuntivi.',
    appH2: '<code>hyperin()</code> — l\'applicazione',
    thMethod: 'Metodo',
    thDesc: 'Descrizione',
    appRows: [
      ['<code>app.use(handler)</code>', 'Middleware globale (o error handler)'],
      ['<code>app.use(path, ...handlers)</code>', 'Middleware con prefisso'],
      ['<code>app.get/post/put/patch/delete/head/options(...)</code>', 'Registra una rotta'],
      ['<code>app.all(path, ...handlers)</code>', 'Tutti i metodi HTTP'],
      ['<code>app.route(path)</code>', 'Builder concatenabile'],
      ['<code>app.mount(prefix, subApp)</code>', 'Monta una sotto-app'],
      ['<code>app.listen(port[, host][, cb])</code>', 'Identico a <code>http.Server.listen</code>'],
      ['<code>app.handler</code>', '<code>(req, res) =&gt; Promise&lt;void&gt;</code>']
    ],
    settingsRows: [
      ['<code>app.enable(...)</code>', 'Attiva impostazione'],
      ['<code>app.disable(...)</code>', 'Disattiva impostazione'],
      ['<code>app.set(\'trust proxy\', value)</code>', '<code>boolean | number | string[] | fn</code>']
    ],
    lifeH2: 'Ciclo di vita',
    lifeRows: [
      ['<code>app.graceful(options?)</code>', 'Gestisce <code>SIGTERM/SIGINT</code> e drena le richieste'],
      ['<code>app.shutdown(options?)</code>', 'Draining manuale'],
      ['<code>app.gracefulExit(code?, options?)</code>', '<code>shutdown</code> + <code>process.exit(code)</code>']
    ],
    lifeNote: 'Opzioni: <code>timeout</code>, <code>onShutdown</code>, <code>onTimeout</code>, <code>signals</code>, <code>autoExit</code>, <code>exitCode</code>, <code>timeoutExitCode</code>, <code>onGracefulExit</code>.',
    wsH2: 'WebSockets (dopo <code>websockets(app)</code>)',
    wsRows: [
      ['<code>app.ws(path, handler)</code>', 'Rotta WebSocket'],
      ['<code>app.broadcast(payload)</code>', 'A tutti i client'],
      ['<code>app.clients()</code>', 'Snapshot dei socket'],
      ['<code>app.to(...ids)</code>', 'Invio mirato']
    ],
    wsLinkPrefix: 'Dettagli in ',
    wsLink: 'WebSockets',
    ctxH2: 'Contesto dell\'handler',
    ctxNote: 'Valori di ritorno: <code>string</code> → testo, oggetto/array → JSON, <code>undefined</code> → nulla.',
    reqNotePrefix: 'Dettagli in ',
    reqLink: 'Request e Response',
    subpathsH2: 'Subpath ed export',
    thSubpath: 'Subpath',
    thExports: 'Export principali',
    errorsH2: 'Errori predefiniti',
    thCase: 'Situazione',
    thResp: 'Risposta',
    errorRows: [
      ['Rotta non trovata', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['Metodo non consentito', '<code>405</code> + header <code>Allow</code>'],
      ['Errore con <code>statusCode</code>', 'Quello stato'],
      ['Errore ≥ 500', '<code>500 {"statusCode": 500, "message": "Internal Server Error"}</code>'],
      ['Server in arresto', '<code>503 Service Unavailable</code>'],
      ['Header troppo grande', '<code>431</code>; altrimenti → <code>400</code>']
    ]
  },
  ja: {
    title: 'APIリファレンス',
    description: 'Hyperin 0.4.1 公開 API の完全なリファレンス。',
    h1: 'APIリファレンス',
    intro: '対象バージョン：<strong>hyperin 0.4.1</strong> · Node.js ≥ 20.11.0 · ESM。<code>hyperin()</code> は追加メソッドを持つ Node の <code>http.Server</code> です。',
    appH2: '<code>hyperin()</code> — アプリケーション',
    thMethod: 'メソッド',
    thDesc: '説明',
    appRows: [
      ['<code>app.use(handler)</code>', 'グローバルミドルウェア（またはエラーハンドラー）'],
      ['<code>app.use(path, ...handlers)</code>', 'プレフィックス付きミドルウェア'],
      ['<code>app.get/post/put/patch/delete/head/options(...)</code>', 'ルート登録'],
      ['<code>app.all(path, ...handlers)</code>', '全 HTTP メソッド'],
      ['<code>app.route(path)</code>', 'チェーン可能なパスビルダー'],
      ['<code>app.mount(prefix, subApp)</code>', 'サブアプリをマウント'],
      ['<code>app.listen(port[, host][, cb])</code>', '<code>http.Server.listen</code> と同一'],
      ['<code>app.handler</code>', '<code>(req, res) =&gt; Promise&lt;void&gt;</code>']
    ],
    settingsRows: [
      ['<code>app.enable(...)</code>', '設定を有効化'],
      ['<code>app.disable(...)</code>', '設定を無効化'],
      ['<code>app.set(\'trust proxy\', value)</code>', '<code>boolean | number | string[] | fn</code>']
    ],
    lifeH2: 'ライフサイクル',
    lifeRows: [
      ['<code>app.graceful(options?)</code>', '<code>SIGTERM/SIGINT</code> でドレイン終了'],
      ['<code>app.shutdown(options?)</code>', '手動ドレイン'],
      ['<code>app.gracefulExit(code?, options?)</code>', '<code>shutdown</code> + <code>process.exit(code)</code>']
    ],
    lifeNote: 'オプション：<code>timeout</code>, <code>onShutdown</code>, <code>onTimeout</code>, <code>signals</code>, <code>autoExit</code>, <code>exitCode</code>, <code>timeoutExitCode</code>, <code>onGracefulExit</code>。',
    wsH2: 'WebSockets（<code>websockets(app)</code> 後）',
    wsRows: [
      ['<code>app.ws(path, handler)</code>', 'WebSocket ルート'],
      ['<code>app.broadcast(payload)</code>', '全クライアントへ送信'],
      ['<code>app.clients()</code>', '接続中ソケットのスナップショット'],
      ['<code>app.to(...ids)</code>', 'ターゲット送信']
    ],
    wsLinkPrefix: '詳細は ',
    wsLink: 'WebSockets',
    ctxH2: 'ハンドラーコンテキスト',
    ctxNote: '戻り値：<code>string</code> → テキスト、オブジェクト/配列 → JSON、<code>undefined</code> → なし。',
    reqNotePrefix: '詳細は ',
    reqLink: 'Request と Response',
    subpathsH2: 'サブパスとエクスポート',
    thSubpath: 'サブパス',
    thExports: '主なエクスポート',
    errorsH2: 'デフォルトエラー',
    thCase: '状況',
    thResp: 'レスポンス',
    errorRows: [
      ['ルート未検出', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['メソッド不許可', '<code>405</code> + <code>Allow</code> ヘッダー'],
      ['<code>statusCode</code> 付きエラー', '該当ステータス'],
      ['エラー ≥ 500', '<code>500 {"statusCode": 500, "message": "Internal Server Error"}</code>'],
      ['シャットダウン中', '<code>503 Service Unavailable</code>'],
      ['ヘッダー過大', '<code>431</code>；その他 → <code>400</code>']
    ]
  },
  ko: {
    title: 'API 참조',
    description: 'Hyperin 0.4.1 공개 API의 전체 참조 문서.',
    h1: 'API 참조',
    intro: '문서 버전: <strong>hyperin 0.4.1</strong> · Node.js ≥ 20.11.0 · ESM. <code>hyperin()</code>은 추가 메서드를 가진 Node <code>http.Server</code>입니다.',
    appH2: '<code>hyperin()</code> — 애플리케이션',
    thMethod: '메서드',
    thDesc: '설명',
    appRows: [
      ['<code>app.use(handler)</code>', '전역 미들웨어(또는 에러 핸들러)'],
      ['<code>app.use(path, ...handlers)</code>', '접두사 범위 미들웨어'],
      ['<code>app.get/post/put/patch/delete/head/options(...)</code>', '라우트 등록'],
      ['<code>app.all(path, ...handlers)</code>', '모든 HTTP 메서드'],
      ['<code>app.route(path)</code>', '체이닝 가능한 경로 빌더'],
      ['<code>app.mount(prefix, subApp)</code>', '하위 앱 마운트'],
      ['<code>app.listen(port[, host][, cb])</code>', '<code>http.Server.listen</code>과 동일'],
      ['<code>app.handler</code>', '<code>(req, res) =&gt; Promise&lt;void&gt;</code>']
    ],
    settingsRows: [
      ['<code>app.enable(...)</code>', '설정 활성화'],
      ['<code>app.disable(...)</code>', '설정 비활성화'],
      ['<code>app.set(\'trust proxy\', value)</code>', '<code>boolean | number | string[] | fn</code>']
    ],
    lifeH2: '라이프사이클',
    lifeRows: [
      ['<code>app.graceful(options?)</code>', '<code>SIGTERM/SIGINT</code>로 드레인 종료'],
      ['<code>app.shutdown(options?)</code>', '수동 드레인'],
      ['<code>app.gracefulExit(code?, options?)</code>', '<code>shutdown</code> + <code>process.exit(code)</code>']
    ],
    lifeNote: '옵션: <code>timeout</code>, <code>onShutdown</code>, <code>onTimeout</code>, <code>signals</code>, <code>autoExit</code>, <code>exitCode</code>, <code>timeoutExitCode</code>, <code>onGracefulExit</code>.',
    wsH2: 'WebSockets (<code>websockets(app)</code> 이후)',
    wsRows: [
      ['<code>app.ws(path, handler)</code>', 'WebSocket 라우트'],
      ['<code>app.broadcast(payload)</code>', '모든 클라이언트에 전송'],
      ['<code>app.clients()</code>', '연결된 소켓 스냅샷'],
      ['<code>app.to(...ids)</code>', '대상 전송']
    ],
    wsLinkPrefix: '자세한 내용: ',
    wsLink: 'WebSockets',
    ctxH2: '핸들러 컨텍스트',
    ctxNote: '반환값: <code>string</code> → 텍스트, 객체/배열 → JSON, <code>undefined</code> → 없음.',
    reqNotePrefix: '자세한 내용: ',
    reqLink: 'Request와 Response',
    subpathsH2: '서브패스 및 내보내기',
    thSubpath: '서브패스',
    thExports: '주요 내보내기',
    errorsH2: '기본 오류',
    thCase: '상황',
    thResp: '응답',
    errorRows: [
      ['라우트 없음', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['허용되지 않은 메서드', '<code>405</code> + <code>Allow</code> 헤더'],
      ['<code>statusCode</code> 오류', '해당 상태 코드'],
      ['오류 ≥ 500', '<code>500 {"statusCode": 500, "message": "Internal Server Error"}</code>'],
      ['서버 종료 중', '<code>503 Service Unavailable</code>'],
      ['헤더 크기 초과', '<code>431</code>; 기타 → <code>400</code>']
    ]
  },
  ru: {
    title: 'Справочник API',
    description: 'Полный справочник публичного API Hyperin 0.4.1.',
    h1: 'Справочник API',
    intro: 'Версия: <strong>hyperin 0.4.1</strong> · Node.js ≥ 20.11.0 · ESM. <code>hyperin()</code> <strong>является</strong> экземпляром <code>http.Server</code> с дополнительными методами.',
    appH2: '<code>hyperin()</code> — приложение',
    thMethod: 'Метод',
    thDesc: 'Описание',
    appRows: [
      ['<code>app.use(handler)</code>', 'Глобальный middleware (или error handler)'],
      ['<code>app.use(path, ...handlers)</code>', 'Middleware с префиксом'],
      ['<code>app.get/post/put/patch/delete/head/options(...)</code>', 'Регистрация маршрута'],
      ['<code>app.all(path, ...handlers)</code>', 'Все HTTP-методы'],
      ['<code>app.route(path)</code>', 'Цепочечный билдер пути'],
      ['<code>app.mount(prefix, subApp)</code>', 'Монтирование под-приложения'],
      ['<code>app.listen(port[, host][, cb])</code>', 'Аналогично <code>http.Server.listen</code>'],
      ['<code>app.handler</code>', '<code>(req, res) =&gt; Promise&lt;void&gt;</code>']
    ],
    settingsRows: [
      ['<code>app.enable(...)</code>', 'Включает настройку'],
      ['<code>app.disable(...)</code>', 'Выключает настройку'],
      ['<code>app.set(\'trust proxy\', value)</code>', '<code>boolean | number | string[] | fn</code>']
    ],
    lifeH2: 'Жизненный цикл',
    lifeRows: [
      ['<code>app.graceful(options?)</code>', 'Перехватывает <code>SIGTERM/SIGINT</code> и дренирует запросы'],
      ['<code>app.shutdown(options?)</code>', 'Ручной дренаж'],
      ['<code>app.gracefulExit(code?, options?)</code>', '<code>shutdown</code> + <code>process.exit(code)</code>']
    ],
    lifeNote: 'Опции: <code>timeout</code>, <code>onShutdown</code>, <code>onTimeout</code>, <code>signals</code>, <code>autoExit</code>, <code>exitCode</code>, <code>timeoutExitCode</code>, <code>onGracefulExit</code>.',
    wsH2: 'WebSockets (после <code>websockets(app)</code>)',
    wsRows: [
      ['<code>app.ws(path, handler)</code>', 'Маршрут WebSocket'],
      ['<code>app.broadcast(payload)</code>', 'Всем клиентам'],
      ['<code>app.clients()</code>', 'Снимок сокетов'],
      ['<code>app.to(...ids)</code>', 'Адресная отправка']
    ],
    wsLinkPrefix: 'Подробнее: ',
    wsLink: 'WebSockets',
    ctxH2: 'Контекст обработчика',
    ctxNote: 'Возврат: <code>string</code> → текст, объект/массив → JSON, <code>undefined</code> → ничего.',
    reqNotePrefix: 'Подробнее: ',
    reqLink: 'Request и Response',
    subpathsH2: 'Подпути и экспорты',
    thSubpath: 'Подпуть',
    thExports: 'Основные экспорты',
    errorsH2: 'Ошибки по умолчанию',
    thCase: 'Ситуация',
    thResp: 'Ответ',
    errorRows: [
      ['Маршрут не найден', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['Метод не разрешён', '<code>405</code> + заголовок <code>Allow</code>'],
      ['Ошибка со <code>statusCode</code>', 'Этот статус'],
      ['Ошибка ≥ 500', '<code>500 {"statusCode": 500, "message": "Internal Server Error"}</code>'],
      ['Сервер останавливается', '<code>503 Service Unavailable</code>'],
      ['Слишком большой заголовок', '<code>431</code>; прочие → <code>400</code>']
    ]
  },
  zh: {
    title: 'API 参考',
    description: 'Hyperin 0.4.1 公共 API 完整参考。',
    h1: 'API 参考',
    intro: '文档版本：<strong>hyperin 0.4.1</strong> · Node.js ≥ 20.11.0 · ESM。<code>hyperin()</code> 返回的应用本质上是带扩展方法的 Node <code>http.Server</code>。',
    appH2: '<code>hyperin()</code> — 应用实例',
    thMethod: '方法',
    thDesc: '说明',
    appRows: [
      ['<code>app.use(handler)</code>', '全局中间件（或错误处理器）'],
      ['<code>app.use(path, ...handlers)</code>', '前缀作用域中间件'],
      ['<code>app.get/post/put/patch/delete/head/options(...)</code>', '注册路由'],
      ['<code>app.all(path, ...handlers)</code>', '全部 HTTP 方法'],
      ['<code>app.route(path)</code>', '可链式调用的路径构建器'],
      ['<code>app.mount(prefix, subApp)</code>', '在前缀下挂载子应用'],
      ['<code>app.listen(port[, host][, cb])</code>', '与 <code>http.Server.listen</code> 相同'],
      ['<code>app.handler</code>', '<code>(req, res) =&gt; Promise&lt;void&gt;</code>']
    ],
    settingsRows: [
      ['<code>app.enable(...)</code>', '启用配置'],
      ['<code>app.disable(...)</code>', '禁用配置'],
      ['<code>app.set(\'trust proxy\', value)</code>', '<code>boolean | number | string[] | fn</code>']
    ],
    lifeH2: '生命周期',
    lifeRows: [
      ['<code>app.graceful(options?)</code>', '拦截 <code>SIGTERM/SIGINT</code> 并排空请求'],
      ['<code>app.shutdown(options?)</code>', '手动排空'],
      ['<code>app.gracefulExit(code?, options?)</code>', '<code>shutdown</code> + <code>process.exit(code)</code>']
    ],
    lifeNote: '选项：<code>timeout</code>、<code>onShutdown</code>、<code>onTimeout</code>、<code>signals</code>、<code>autoExit</code>、<code>exitCode</code>、<code>timeoutExitCode</code>、<code>onGracefulExit</code>。',
    wsH2: 'WebSockets（调用 <code>websockets(app)</code> 后）',
    wsRows: [
      ['<code>app.ws(path, handler)</code>', '注册 WebSocket 路由'],
      ['<code>app.broadcast(payload)</code>', '广播给全部客户端'],
      ['<code>app.clients()</code>', '已连接 socket 快照'],
      ['<code>app.to(...ids)</code>', '定向发送']
    ],
    wsLinkPrefix: '详情见 ',
    wsLink: 'WebSockets',
    ctxH2: '处理器上下文',
    ctxNote: '返回值：<code>string</code> → 文本，对象/数组 → JSON，<code>undefined</code> → 无。',
    reqNotePrefix: '详情见 ',
    reqLink: 'Request 与 Response',
    subpathsH2: '子路径与导出',
    thSubpath: '子路径',
    thExports: '主要导出',
    errorsH2: '默认错误',
    thCase: '场景',
    thResp: '响应',
    errorRows: [
      ['路由未找到', '<code>404 {"statusCode": 404, "message": "Not Found"}</code>'],
      ['方法不允许', '<code>405</code> + <code>Allow</code> 头'],
      ['带 <code>statusCode</code> 的错误', '对应状态码'],
      ['错误 ≥ 500', '<code>500 {"statusCode": 500, "message": "Internal Server Error"}</code>'],
      ['服务器关闭中', '<code>503 Service Unavailable</code>'],
      ['请求头过大', '<code>431</code>；其余 → <code>400</code>']
    ]
  }
}
