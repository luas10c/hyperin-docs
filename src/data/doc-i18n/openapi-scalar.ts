import type { LocaleCode } from '#/utils/i18n'

export interface OpenApiScalarCopy {
  title: string
  description: string
  h1: string
  intro: string
  genH2: string
  genP: string
  docH2: string
  docP1: string
  docP2: string
  bonusTitle: string
  bonusPrefix: string
  bonusLink: string
  uiH2: string
  uiP: string
  orderTitle: string
  orderBody: string
}

export const openapiScalarCopy: Record<LocaleCode, OpenApiScalarCopy> = {
  pt: {
    title: 'OpenAPI e Scalar',
    description: 'Gere um documento OpenAPI a partir das rotas Hyperin e exponha a documentação interativa com Scalar.',
    h1: 'OpenAPI e Scalar',
    intro: 'As rotas registradas (método, caminho, schemas de params/query/body/headers/cookies, metadados e responses) alimentam um <strong>documento OpenAPI</strong> gerado em tempo de execução. A UI interativa é servida pelo <strong>Scalar</strong>.',
    genH2: 'Gerar o documento',
    genP: 'Por padrão o documento fica em <code>GET /openapi.json</code>. O segundo argumento aceita <code>documentation</code> (o documento OpenAPI base: <code>info</code>, <code>servers</code>, <code>security</code>…) e opções de rota/caminho.',
    docH2: 'Documentando cada rota',
    docP1: 'Além de <code>body</code>/<code>params</code>/<code>query</code>/<code>headers</code>/<code>cookies</code>, as opções da rota aceitam metadados de operação:',
    docP2: 'Também: <code>parameters</code>, <code>requestBody</code>, <code>security</code>, <code>servers</code>, <code>externalDocs</code> e <code>callbacks</code>.',
    bonusTitle: 'Bônus de performance',
    bonusPrefix: 'Declarar <code>responses</code> compila serializadores JSON por status code — as respostas ficam mais rápidas e garantidamente no formato documentado. Veja ',
    bonusLink: 'Request e Response',
    uiH2: 'UI com Scalar',
    uiP: 'A configuração aceita: <code>theme</code> (<code>\'purple\'</code>, <code>\'blue\'</code>, <code>\'black\'</code>, <code>\'saturn\'</code>, <code>\'deepSpace\'</code>, <code>\'moon\'</code>…), <code>layout: \'modern\' | \'classic\'</code>, <code>customCss</code>, autenticação, download do documento, <code>searchHotKey</code>, <code>showDeveloperTools</code> e <code>defaultOpenAllTags</code>.',
    orderTitle: 'Ordem de registro',
    orderBody: 'Chame <code>openapi(app, …)</code> <strong>depois</strong> de registrar as rotas que devem aparecer no documento.'
  },
  en: {
    title: 'OpenAPI and Scalar',
    description: 'Generate an OpenAPI document from Hyperin routes and expose interactive documentation with Scalar.',
    h1: 'OpenAPI and Scalar',
    intro: 'Registered routes (method, path, params/query/body/headers/cookies schemas, metadata, and responses) feed an <strong>OpenAPI document</strong> generated at runtime. The interactive UI is served by <strong>Scalar</strong>.',
    genH2: 'Generating the document',
    genP: 'By default the document is served at <code>GET /openapi.json</code>. The second argument accepts <code>documentation</code> (the base OpenAPI document: <code>info</code>, <code>servers</code>, <code>security</code>…) and path options.',
    docH2: 'Documenting each route',
    docP1: 'In addition to <code>body</code>/<code>params</code>/<code>query</code>/<code>headers</code>/<code>cookies</code>, route options accept operation metadata:',
    docP2: 'Also supported: <code>parameters</code>, <code>requestBody</code>, <code>security</code>, <code>servers</code>, <code>externalDocs</code>, and <code>callbacks</code>.',
    bonusTitle: 'Performance bonus',
    bonusPrefix: 'Declaring <code>responses</code> compiles JSON serializers per status code — responses get faster and stay strictly in the documented shape. See ',
    bonusLink: 'Request and Response',
    uiH2: 'UI with Scalar',
    uiP: 'Configuration accepts: <code>theme</code> (<code>\'purple\'</code>, <code>\'blue\'</code>, <code>\'black\'</code>, <code>\'saturn\'</code>, <code>\'deepSpace\'</code>, <code>\'moon\'</code>…), <code>layout: \'modern\' | \'classic\'</code>, <code>customCss</code>, authentication, document download, <code>searchHotKey</code>, <code>showDeveloperTools</code>, and <code>defaultOpenAllTags</code>.',
    orderTitle: 'Registration order',
    orderBody: 'Call <code>openapi(app, …)</code> <strong>after</strong> registering the routes you want included in the document.'
  },
  de: {
    title: 'OpenAPI und Scalar',
    description: 'Erzeugen Sie ein OpenAPI-Dokument aus Hyperin-Routen mit interaktiver Scalar-UI.',
    h1: 'OpenAPI und Scalar',
    intro: 'Registrierte Routen speisen ein zur Laufzeit generiertes <strong>OpenAPI-Dokument</strong>. Die interaktive UI wird über <strong>Scalar</strong> bereitgestellt.',
    genH2: 'Dokument generieren',
    genP: 'Standardmäßig unter <code>GET /openapi.json</code> verfügbar. Das zweite Argument akzeptiert <code>documentation</code> und Pfadoptionen.',
    docH2: 'Jede Route dokumentieren',
    docP1: 'Zusätzlich zu Schemas akzeptieren Routenoptionen Operations-Metadaten:',
    docP2: 'Ebenfalls unterstützt: <code>parameters</code>, <code>requestBody</code>, <code>security</code>, <code>servers</code>, <code>externalDocs</code> und <code>callbacks</code>.',
    bonusTitle: 'Performance-Bonus',
    bonusPrefix: 'Das Deklarieren von <code>responses</code> kompiliert JSON-Serialisierer pro Statuscode. Siehe ',
    bonusLink: 'Request und Response',
    uiH2: 'UI mit Scalar',
    uiP: 'Optionen: <code>theme</code>, <code>layout: \'modern\' | \'classic\'</code>, <code>customCss</code>, Authentifizierung, Download, <code>searchHotKey</code>, <code>showDeveloperTools</code> und <code>defaultOpenAllTags</code>.',
    orderTitle: 'Registrierungsreihenfolge',
    orderBody: 'Rufen Sie <code>openapi(app, …)</code> <strong>nach</strong> dem Registrieren der Routen auf.'
  },
  fr: {
    title: 'OpenAPI et Scalar',
    description: 'Générez un document OpenAPI depuis les routes Hyperin et exposez une interface interactive Scalar.',
    h1: 'OpenAPI et Scalar',
    intro: 'Les routes enregistrées alimentent un <strong>document OpenAPI</strong> généré à l\'exécution. L\'interface interactive est servie par <strong>Scalar</strong>.',
    genH2: 'Générer le document',
    genP: 'Disponible par défaut sur <code>GET /openapi.json</code>. Le second argument accepte <code>documentation</code> et des options de chemin.',
    docH2: 'Documenter chaque route',
    docP1: 'En plus des schémas, les options de route acceptent des métadonnées d\'opération :',
    docP2: 'Également pris en charge : <code>parameters</code>, <code>requestBody</code>, <code>security</code>, <code>servers</code>, <code>externalDocs</code> et <code>callbacks</code>.',
    bonusTitle: 'Bonus performance',
    bonusPrefix: 'Déclarer <code>responses</code> compile des sérialiseurs JSON par code de statut. Voir ',
    bonusLink: 'Request et Response',
    uiH2: 'UI avec Scalar',
    uiP: 'Options : <code>theme</code>, <code>layout: \'modern\' | \'classic\'</code>, <code>customCss</code>, authentification, téléchargement, <code>searchHotKey</code>, <code>showDeveloperTools</code> et <code>defaultOpenAllTags</code>.',
    orderTitle: 'Ordre d\'enregistrement',
    orderBody: 'Appelez <code>openapi(app, …)</code> <strong>après</strong> avoir enregistré les routes.'
  },
  it: {
    title: 'OpenAPI e Scalar',
    description: 'Genera un documento OpenAPI dalle rotte Hyperin con documentazione interattiva Scalar.',
    h1: 'OpenAPI e Scalar',
    intro: 'Le rotte registrate alimentano un <strong>documento OpenAPI</strong> generato a runtime. La UI interattiva è servita da <strong>Scalar</strong>.',
    genH2: 'Generare il documento',
    genP: 'Per impostazione predefinita su <code>GET /openapi.json</code>. Il secondo argomento accetta <code>documentation</code> e opzioni di percorso.',
    docH2: 'Documentare ogni rotta',
    docP1: 'Oltre agli schema, le opzioni della rotta accettano metadati di operazione:',
    docP2: 'Supportati anche: <code>parameters</code>, <code>requestBody</code>, <code>security</code>, <code>servers</code>, <code>externalDocs</code> e <code>callbacks</code>.',
    bonusTitle: 'Bonus prestazioni',
    bonusPrefix: 'Dichiarare <code>responses</code> compila serializzatori JSON per status code. Vedi ',
    bonusLink: 'Request e Response',
    uiH2: 'UI con Scalar',
    uiP: 'Opzioni: <code>theme</code>, <code>layout: \'modern\' | \'classic\'</code>, <code>customCss</code>, autenticazione, download, <code>searchHotKey</code>, <code>showDeveloperTools</code> e <code>defaultOpenAllTags</code>.',
    orderTitle: 'Ordine di registrazione',
    orderBody: 'Chiama <code>openapi(app, …)</code> <strong>dopo</strong> aver registrato le rotte.'
  },
  ja: {
    title: 'OpenAPI と Scalar',
    description: 'Hyperin のルートから OpenAPI ドキュメントを生成し、Scalar でインタラクティブなドキュメントを公開します。',
    h1: 'OpenAPI と Scalar',
    intro: '登録されたルートから実行時に <strong>OpenAPI ドキュメント</strong>を生成し、<strong>Scalar</strong> がインタラクティブな UI を提供します。',
    genH2: 'ドキュメントの生成',
    genP: 'デフォルトは <code>GET /openapi.json</code>。第2引数に <code>documentation</code> やパスオプションを渡せます。',
    docH2: '各ルートのドキュメント化',
    docP1: 'スキーマに加え、ルートオプションには操作メタデータを指定できます：',
    docP2: 'その他：<code>parameters</code>、<code>requestBody</code>、<code>security</code>、<code>servers</code>、<code>externalDocs</code>、<code>callbacks</code>。',
    bonusTitle: 'パフォーマンス上の利点',
    bonusPrefix: '<code>responses</code> を宣言するとステータスコードごとに JSON シリアライザーがコンパイルされます。詳細は ',
    bonusLink: 'Request と Response',
    uiH2: 'Scalar UI',
    uiP: '<code>theme</code>、<code>layout</code>、<code>customCss</code>、認証、ダウンロード、<code>searchHotKey</code>、<code>showDeveloperTools</code>、<code>defaultOpenAllTags</code> に対応。',
    orderTitle: '登録順序',
    orderBody: 'ルートを登録した<strong>後</strong>に <code>openapi(app, …)</code> を呼び出してください。'
  },
  ko: {
    title: 'OpenAPI와 Scalar',
    description: 'Hyperin 라우트에서 OpenAPI 문서를 생성하고 Scalar로 대화형 문서를 제공하세요.',
    h1: 'OpenAPI와 Scalar',
    intro: '등록된 라우트로 런타임에 <strong>OpenAPI 문서</strong>를 생성하고 <strong>Scalar</strong>가 대화형 UI를 제공합니다.',
    genH2: '문서 생성',
    genP: '기본 경로는 <code>GET /openapi.json</code>입니다. 두 번째 인자는 <code>documentation</code> 및 경로 옵션을 받습니다.',
    docH2: '각 라우트 문서화',
    docP1: '스키마 외에 라우트 옵션은 작업 메타데이터를 지원합니다:',
    docP2: '추가 지원: <code>parameters</code>, <code>requestBody</code>, <code>security</code>, <code>servers</code>, <code>externalDocs</code>, <code>callbacks</code>.',
    bonusTitle: '성능 보너스',
    bonusPrefix: '<code>responses</code>를 선언하면 상태 코드별 JSON 직렬화기가 컴파일됩니다. 참고: ',
    bonusLink: 'Request와 Response',
    uiH2: 'Scalar UI',
    uiP: '<code>theme</code>, <code>layout</code>, <code>customCss</code>, 인증, 다운로드, <code>searchHotKey</code>, <code>showDeveloperTools</code>, <code>defaultOpenAllTags</code>를 지원합니다.',
    orderTitle: '등록 순서',
    orderBody: '문서에 포함할 라우트를 등록한 <strong>뒤</strong>에 <code>openapi(app, …)</code>를 호출하세요.'
  },
  ru: {
    title: 'OpenAPI и Scalar',
    description: 'Генерируйте документ OpenAPI из маршрутов Hyperin и открывайте интерактивный UI Scalar.',
    h1: 'OpenAPI и Scalar',
    intro: 'Зарегистрированные маршруты формируют <strong>документ OpenAPI</strong> в рантайме, а интерактивный UI предоставляет <strong>Scalar</strong>.',
    genH2: 'Генерация документа',
    genP: 'По умолчанию документ доступен на <code>GET /openapi.json</code>. Второй аргумент принимает <code>documentation</code> и опции пути.',
    docH2: 'Документирование маршрутов',
    docP1: 'Помимо схем, опции маршрута поддерживают метаданные операции:',
    docP2: 'Также поддерживаются: <code>parameters</code>, <code>requestBody</code>, <code>security</code>, <code>servers</code>, <code>externalDocs</code> и <code>callbacks</code>.',
    bonusTitle: 'Бонус производительности',
    bonusPrefix: 'Объявление <code>responses</code> компилирует JSON-сериализаторы для каждого кода статуса. См. ',
    bonusLink: 'Request и Response',
    uiH2: 'UI на базе Scalar',
    uiP: 'Поддерживаются <code>theme</code>, <code>layout</code>, <code>customCss</code>, аутентификация, загрузка, <code>searchHotKey</code>, <code>showDeveloperTools</code> и <code>defaultOpenAllTags</code>.',
    orderTitle: 'Порядок регистрации',
    orderBody: 'Вызывайте <code>openapi(app, …)</code> <strong>после</strong> регистрации маршрутов.'
  },
  zh: {
    title: 'OpenAPI 与 Scalar',
    description: '从 Hyperin 路由生成 OpenAPI 文档并通过 Scalar 提供交互式文档。',
    h1: 'OpenAPI 与 Scalar',
    intro: '已注册的路由会在运行时生成 <strong>OpenAPI 文档</strong>，并由 <strong>Scalar</strong> 提供交互式界面。',
    genH2: '生成文档',
    genP: '默认位于 <code>GET /openapi.json</code>。第二个参数接收 <code>documentation</code> 与路径选项。',
    docH2: '为路由添加文档',
    docP1: '除模式外，路由选项还支持操作元数据：',
    docP2: '同时支持：<code>parameters</code>、<code>requestBody</code>、<code>security</code>、<code>servers</code>、<code>externalDocs</code> 和 <code>callbacks</code>。',
    bonusTitle: '性能加成',
    bonusPrefix: '声明 <code>responses</code> 会为每个状态码预编译 JSON 序列化器。详见 ',
    bonusLink: 'Request 与 Response',
    uiH2: '使用 Scalar 界面',
    uiP: '支持 <code>theme</code>、<code>layout</code>、<code>customCss</code>、鉴权、下载、<code>searchHotKey</code>、<code>showDeveloperTools</code> 和 <code>defaultOpenAllTags</code>。',
    orderTitle: '注册顺序',
    orderBody: '请在注册路由<strong>之后</strong>再调用 <code>openapi(app, …)</code>。'
  }
}
