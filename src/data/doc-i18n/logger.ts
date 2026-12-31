import type { LocaleCode } from '#/utils/i18n'

export interface LoggerCopy {
  title: string
  description: string
  h1: string
  intro: string
  optH2: string
  thOption: string
  thDesc: string
  rows: [string, string][]
  asyncH2: string
  asyncP: string
  aliasP: string
}

export const loggerCopy: Record<LocaleCode, LoggerCopy> = {
  pt: {
    title: 'Logger',
    description: 'Logger estruturado do Hyperin: createLogger, níveis, metadata por evento e transports assíncronos.',
    h1: 'Logger',
    intro: '<code>createLogger</code> de <code>hyperin/logger</code> cria instâncias com nível configurável, eventos estruturados e <strong>transports assíncronos</strong> — você decide para onde cada evento vai.',
    optH2: 'Opções',
    thOption: 'Opção',
    thDesc: 'Descrição',
    rows: [
      ['<code>kind</code>', 'Identifica a origem/categoria dos eventos (ex.: <code>\'audit\'</code>)'],
      ['<code>level</code>', 'Nível mínimo (<code>\'trace\' | \'debug\' | \'info\' | \'warn\' | \'error\' | \'fatal\'</code>…)'],
      ['<code>transports</code>', 'Funções <code>({ event }) =&gt; void | Promise&lt;void&gt;</code> que recebem cada evento'],
      ['<code>metadata</code>', 'Objeto livre anexado ao evento (<code>logger.info("msg", { userId })</code>)']
    ],
    asyncH2: 'Transports assíncronos',
    asyncP: 'Um transport pode ser qualquer função assíncrona — enviar para coletor de logs, gravar em arquivo ou enfileirar:',
    aliasP: 'Aliases: <code>logger</code> é o próprio <code>createLogger</code>. Em handlers, use <code>request.locals</code> para carregar um logger por requisição.'
  },
  en: {
    title: 'Logger',
    description: 'Hyperin structured logger: createLogger, levels, per-event metadata, and async transports.',
    h1: 'Logger',
    intro: '<code>createLogger</code> from <code>hyperin/logger</code> creates instances with configurable levels, structured events, and <strong>async transports</strong> — you choose where each event goes.',
    optH2: 'Options',
    thOption: 'Option',
    thDesc: 'Description',
    rows: [
      ['<code>kind</code>', 'Identifies the source/category of events (e.g. <code>\'audit\'</code>)'],
      ['<code>level</code>', 'Minimum level (<code>\'trace\' | \'debug\' | \'info\' | \'warn\' | \'error\' | \'fatal\'</code>…)'],
      ['<code>transports</code>', 'Functions <code>({ event }) =&gt; void | Promise&lt;void&gt;</code> receiving each event'],
      ['<code>metadata</code>', 'Free-form object attached to the event (<code>logger.info("msg", { userId })</code>)']
    ],
    asyncH2: 'Async transports',
    asyncP: 'A transport can be any async function — ship to a log collector, write to disk, or push to a queue:',
    aliasP: 'Aliases: <code>logger</code> is <code>createLogger</code>. In handlers, use <code>request.locals</code> to carry a per-request logger.'
  },
  de: {
    title: 'Logger',
    description: 'Strukturierter Logger in Hyperin: createLogger, Level, Metadaten und asynchrone Transports.',
    h1: 'Logger',
    intro: '<code>createLogger</code> aus <code>hyperin/logger</code> erstellt Instanzen mit konfigurierbarem Level, strukturierten Events und <strong>asynchronen Transports</strong>.',
    optH2: 'Optionen',
    thOption: 'Option',
    thDesc: 'Beschreibung',
    rows: [
      ['<code>kind</code>', 'Kategorie der Events (z. B. <code>\'audit\'</code>)'],
      ['<code>level</code>', 'Mindestlevel (<code>\'trace\' | \'debug\' | \'info\' | \'warn\' | \'error\' | \'fatal\'</code>…)'],
      ['<code>transports</code>', 'Funktionen <code>({ event }) =&gt; void | Promise&lt;void&gt;</code>'],
      ['<code>metadata</code>', 'Freies Objekt pro Event']
    ],
    asyncH2: 'Asynchrone Transports',
    asyncP: 'Ein Transport kann jede asynchrone Funktion sein:',
    aliasP: 'Alias: <code>logger</code> ist <code>createLogger</code>. Nutzen Sie <code>request.locals</code> für einen Logger pro Request.'
  },
  fr: {
    title: 'Journalisation',
    description: 'Logger structuré d\'Hyperin : createLogger, niveaux, métadonnées et transports asynchrones.',
    h1: 'Journalisation',
    intro: '<code>createLogger</code> de <code>hyperin/logger</code> crée des instances avec niveau configurable, événements structurés et <strong>transports asynchrones</strong>.',
    optH2: 'Options',
    thOption: 'Option',
    thDesc: 'Description',
    rows: [
      ['<code>kind</code>', 'Catégorie des événements (ex. <code>\'audit\'</code>)'],
      ['<code>level</code>', 'Niveau minimum (<code>\'trace\' | \'debug\' | \'info\' | \'warn\' | \'error\' | \'fatal\'</code>…)'],
      ['<code>transports</code>', 'Fonctions <code>({ event }) =&gt; void | Promise&lt;void&gt;</code>'],
      ['<code>metadata</code>', 'Objet libre attaché à l\'événement']
    ],
    asyncH2: 'Transports asynchrones',
    asyncP: 'Un transport peut être n\'importe quelle fonction asynchrone :',
    aliasP: 'Alias : <code>logger</code> est <code>createLogger</code>. Utilisez <code>request.locals</code> pour un logger par requête.'
  },
  it: {
    title: 'Logger',
    description: 'Logger strutturato di Hyperin: createLogger, livelli, metadati e transport asincroni.',
    h1: 'Logger',
    intro: '<code>createLogger</code> da <code>hyperin/logger</code> crea istanze con livello configurabile, eventi strutturati e <strong>transport asincroni</strong>.',
    optH2: 'Opzioni',
    thOption: 'Opzione',
    thDesc: 'Descrizione',
    rows: [
      ['<code>kind</code>', 'Categoria degli eventi (es. <code>\'audit\'</code>)'],
      ['<code>level</code>', 'Livello minimo (<code>\'trace\' | \'debug\' | \'info\' | \'warn\' | \'error\' | \'fatal\'</code>…)'],
      ['<code>transports</code>', 'Funzioni <code>({ event }) =&gt; void | Promise&lt;void&gt;</code>'],
      ['<code>metadata</code>', 'Oggetto libero allegato all\'evento']
    ],
    asyncH2: 'Transport asincroni',
    asyncP: 'Un transport può essere qualsiasi funzione asincrona:',
    aliasP: 'Alias: <code>logger</code> è <code>createLogger</code>. Usa <code>request.locals</code> per un logger per richiesta.'
  },
  ja: {
    title: 'ロガー',
    description: 'Hyperin の構造化ロガー：createLogger、レベル、メタデータ、非同期トランスポート。',
    h1: 'ロガー',
    intro: '<code>hyperin/logger</code> の <code>createLogger</code> は設定可能なレベル、構造化イベント、<strong>非同期トランスポート</strong>を提供します。',
    optH2: 'オプション',
    thOption: 'オプション',
    thDesc: '説明',
    rows: [
      ['<code>kind</code>', 'イベントのカテゴリ（例：<code>\'audit\'</code>）'],
      ['<code>level</code>', '最小レベル（<code>\'trace\' | \'debug\' | \'info\' | \'warn\' | \'error\' | \'fatal\'</code>…）'],
      ['<code>transports</code>', '<code>({ event }) =&gt; void | Promise&lt;void&gt;</code> 関数'],
      ['<code>metadata</code>', 'イベントに付与する自由なオブジェクト']
    ],
    asyncH2: '非同期トランスポート',
    asyncP: 'トランスポートは任意の非同期関数です：',
    aliasP: 'エイリアス：<code>logger</code> は <code>createLogger</code> です。リクエストごとのロガーは <code>request.locals</code> に入れてください。'
  },
  ko: {
    title: '로거',
    description: 'Hyperin 구조화 로거: createLogger, 레벨, 메타데이터 및 비동기 전송.',
    h1: '로거',
    intro: '<code>hyperin/logger</code>의 <code>createLogger</code>는 설정 가능한 레벨, 구조화된 이벤트 및 <strong>비동기 전송</strong>을 제공합니다.',
    optH2: '옵션',
    thOption: '옵션',
    thDesc: '설명',
    rows: [
      ['<code>kind</code>', '이벤트 카테고리(예: <code>\'audit\'</code>)'],
      ['<code>level</code>', '최소 레벨(<code>\'trace\' | \'debug\' | \'info\' | \'warn\' | \'error\' | \'fatal\'</code>…)'],
      ['<code>transports</code>', '<code>({ event }) =&gt; void | Promise&lt;void&gt;</code> 함수'],
      ['<code>metadata</code>', '이벤트에 첨부하는 자유 객체']
    ],
    asyncH2: '비동기 전송',
    asyncP: '전송은 어떤 비동기 함수든 될 수 있습니다:',
    aliasP: '별칭: <code>logger</code>는 <code>createLogger</code>입니다. 요청별 로거는 <code>request.locals</code>에 저장하세요.'
  },
  ru: {
    title: 'Логгер',
    description: 'Структурированный логгер Hyperin: createLogger, уровни, метаданные и асинхронные транспорты.',
    h1: 'Логгер',
    intro: '<code>createLogger</code> из <code>hyperin/logger</code> создаёт экземпляры с настраиваемым уровнем, структурированными событиями и <strong>асинхронными транспортами</strong>.',
    optH2: 'Опции',
    thOption: 'Опция',
    thDesc: 'Описание',
    rows: [
      ['<code>kind</code>', 'Категория событий (например, <code>\'audit\'</code>)'],
      ['<code>level</code>', 'Минимальный уровень (<code>\'trace\' | \'debug\' | \'info\' | \'warn\' | \'error\' | \'fatal\'</code>…)'],
      ['<code>transports</code>', 'Функции <code>({ event }) =&gt; void | Promise&lt;void&gt;</code>'],
      ['<code>metadata</code>', 'Свободный объект для события']
    ],
    asyncH2: 'Асинхронные транспорты',
    asyncP: 'Транспортом может быть любая асинхронная функция:',
    aliasP: 'Псевдоним: <code>logger</code> — это <code>createLogger</code>. Используйте <code>request.locals</code> для логгера на запрос.'
  },
  zh: {
    title: '日志记录器',
    description: 'Hyperin 结构化日志：createLogger、级别、元数据与异步传输。',
    h1: '日志记录器',
    intro: '<code>hyperin/logger</code> 的 <code>createLogger</code> 提供可配置级别、结构化事件与<strong>异步传输</strong>。',
    optH2: '选项',
    thOption: '选项',
    thDesc: '说明',
    rows: [
      ['<code>kind</code>', '事件类别（如 <code>\'audit\'</code>）'],
      ['<code>level</code>', '最小级别（<code>\'trace\' | \'debug\' | \'info\' | \'warn\' | \'error\' | \'fatal\'</code>…）'],
      ['<code>transports</code>', '<code>({ event }) =&gt; void | Promise&lt;void&gt;</code> 函数'],
      ['<code>metadata</code>', '附加到事件的自由对象']
    ],
    asyncH2: '异步传输',
    asyncP: '传输可以是任意异步函数：',
    aliasP: '别名：<code>logger</code> 即 <code>createLogger</code>。可使用 <code>request.locals</code> 传递请求级日志器。'
  }
}
