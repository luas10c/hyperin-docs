import type { LocaleCode } from '#/utils/i18n'

export interface WebSocketsCopy {
  title: string
  description: string
  h1: string
  intro: string
  minH2: string
  sendH2: string
  thApi: string
  thDesc: string
  sendRows: [string, string][]
  optH2: string
  thOption: string
  thDefault: string
  optRows: [string, string, string][]
  calloutTitle: string
  calloutBody: string
}

export const websocketsCopy: Record<LocaleCode, WebSocketsCopy> = {
  pt: {
    title: 'WebSockets',
    description: 'WebSockets no Hyperin: websockets(app), app.ws(), broadcast e envio direcionado.',
    h1: 'WebSockets',
    intro: 'Anexe o hub com <code>websockets(app)</code> de <code>hyperin/websockets</code> para habilitar <code>app.ws(path, handler)</code>, <code>app.broadcast(payload)</code>, <code>app.clients()</code>, <code>app.to(...ids)</code> e o campo <code>io</code> nos handlers HTTP.',
    minH2: 'Servidor mínimo',
    sendH2: 'Enviando payloads',
    thApi: 'API',
    thDesc: 'Descrição',
    sendRows: [
      ['<code>app.broadcast(payload)</code>', 'Para <strong>todos</strong> os clientes conectados (string ou <code>Uint8Array</code>)'],
      ['<code>app.to(id1, id2).send(payload)</code>', 'Envio direcionado por id de conexão (<code>TargetedSend</code>)'],
      ['<code>app.clients()</code>', 'Snapshot dos <code>WebSocket</code> conectados'],
      ['<code>ctx.io</code>', 'Hub acessível dentro de handlers HTTP após anexar']
    ],
    optH2: 'Opções do hub',
    thOption: 'Opção',
    thDefault: 'Padrão',
    optRows: [
      ['<code>port</code>', 'mesma do HTTP', 'Servidor HTTP dedicado só para upgrades WebSocket'],
      ['<code>maxPayload</code>', '<code>1048576</code> (1 MiB)', 'Tamanho máximo aceito por mensagem'],
      ['<code>heartbeat</code>', '<code>30000</code> ms', 'Intervalo de ping; <code>0</code> desativa']
    ],
    calloutTitle: 'Sem dependências extras',
    calloutBody: 'A implementação é própria (frames, handshake, ping/pong, fragmentação). Constantes e utilitários (<code>WebSocket</code>, <code>encodeFrame</code>, <code>OP_*</code>, <code>WS_*</code>) também são exportados.'
  },
  en: {
    title: 'WebSockets',
    description: 'WebSockets in Hyperin: websockets(app), app.ws(), broadcast, and targeted sending.',
    h1: 'WebSockets',
    intro: 'Attach the hub with <code>websockets(app)</code> from <code>hyperin/websockets</code> to enable <code>app.ws(path, handler)</code>, <code>app.broadcast(payload)</code>, <code>app.clients()</code>, <code>app.to(...ids)</code>, and <code>io</code> on HTTP handler contexts.',
    minH2: 'Minimal server',
    sendH2: 'Sending payloads',
    thApi: 'API',
    thDesc: 'Description',
    sendRows: [
      ['<code>app.broadcast(payload)</code>', 'To <strong>all</strong> connected clients (string or <code>Uint8Array</code>)'],
      ['<code>app.to(id1, id2).send(payload)</code>', 'Targeted send by connection id (<code>TargetedSend</code>)'],
      ['<code>app.clients()</code>', 'Snapshot of connected <code>WebSocket</code> instances'],
      ['<code>ctx.io</code>', 'Hub accessible inside HTTP handlers once attached']
    ],
    optH2: 'Hub options',
    thOption: 'Option',
    thDefault: 'Default',
    optRows: [
      ['<code>port</code>', 'same as HTTP', 'Dedicated HTTP server solely for WebSocket upgrades'],
      ['<code>maxPayload</code>', '<code>1048576</code> (1 MiB)', 'Maximum accepted message size'],
      ['<code>heartbeat</code>', '<code>30000</code> ms', 'Ping interval; <code>0</code> disables']
    ],
    calloutTitle: 'No extra dependencies',
    calloutBody: 'Built-in implementation (frames, handshake, ping/pong, fragmentation). Constants and helpers (<code>WebSocket</code>, <code>encodeFrame</code>, <code>OP_*</code>, <code>WS_*</code>) are also exported.'
  },
  de: {
    title: 'WebSockets',
    description: 'WebSockets in Hyperin: websockets(app), app.ws(), Broadcast und gezieltes Senden.',
    h1: 'WebSockets',
    intro: 'Binden Sie den Hub mit <code>websockets(app)</code> aus <code>hyperin/websockets</code> ein, um <code>app.ws()</code>, <code>app.broadcast()</code>, <code>app.clients()</code>, <code>app.to()</code> und <code>io</code> zu aktivieren.',
    minH2: 'Minimaler Server',
    sendH2: 'Payloads senden',
    thApi: 'API',
    thDesc: 'Beschreibung',
    sendRows: [
      ['<code>app.broadcast(payload)</code>', 'An <strong>alle</strong> verbundenen Clients'],
      ['<code>app.to(id1, id2).send(payload)</code>', 'Gezieltes Senden per Verbindungs-ID'],
      ['<code>app.clients()</code>', 'Snapshot der verbundenen <code>WebSocket</code>-Clients'],
      ['<code>ctx.io</code>', 'Hub innerhalb von HTTP-Handlern']
    ],
    optH2: 'Hub-Optionen',
    thOption: 'Option',
    thDefault: 'Standard',
    optRows: [
      ['<code>port</code>', 'wie HTTP', 'Dedizierter Server für WebSocket-Upgrades'],
      ['<code>maxPayload</code>', '<code>1048576</code> (1 MiB)', 'Maximale Nachrichtengröße'],
      ['<code>heartbeat</code>', '<code>30000</code> ms', 'Ping-Intervall; <code>0</code> deaktiviert']
    ],
    calloutTitle: 'Keine zusätzlichen Abhängigkeiten',
    calloutBody: 'Eigene Implementierung ohne externe Pakete. <code>WebSocket</code>, <code>encodeFrame</code>, <code>OP_*</code> und <code>WS_*</code> werden ebenfalls exportiert.'
  },
  fr: {
    title: 'WebSockets',
    description: 'WebSockets dans Hyperin : websockets(app), app.ws(), broadcast et envoi ciblé.',
    h1: 'WebSockets',
    intro: 'Attachez le hub avec <code>websockets(app)</code> depuis <code>hyperin/websockets</code> pour activer <code>app.ws()</code>, <code>app.broadcast()</code>, <code>app.clients()</code>, <code>app.to()</code> et <code>io</code>.',
    minH2: 'Serveur minimal',
    sendH2: 'Envoyer des payloads',
    thApi: 'API',
    thDesc: 'Description',
    sendRows: [
      ['<code>app.broadcast(payload)</code>', 'À <strong>tous</strong> les clients connectés'],
      ['<code>app.to(id1, id2).send(payload)</code>', 'Envoi ciblé par id de connexion'],
      ['<code>app.clients()</code>', 'Instantané des <code>WebSocket</code> connectés'],
      ['<code>ctx.io</code>', 'Hub accessible dans les handlers HTTP']
    ],
    optH2: 'Options du hub',
    thOption: 'Option',
    thDefault: 'Défaut',
    optRows: [
      ['<code>port</code>', 'identique à HTTP', 'Serveur dédié aux upgrades WebSocket'],
      ['<code>maxPayload</code>', '<code>1048576</code> (1 MiB)', 'Taille maximale par message'],
      ['<code>heartbeat</code>', '<code>30000</code> ms', 'Intervalle de ping ; <code>0</code> désactive']
    ],
    calloutTitle: 'Sans dépendances externes',
    calloutBody: 'Implémentation intégrée (frames, handshake, ping/pong, fragmentation). <code>WebSocket</code>, <code>encodeFrame</code>, <code>OP_*</code> et <code>WS_*</code> sont aussi exportés.'
  },
  it: {
    title: 'WebSockets',
    description: 'WebSockets in Hyperin: websockets(app), app.ws(), broadcast e invio mirato.',
    h1: 'WebSockets',
    intro: 'Collega l\'hub con <code>websockets(app)</code> da <code>hyperin/websockets</code> per abilitare <code>app.ws()</code>, <code>app.broadcast()</code>, <code>app.clients()</code>, <code>app.to()</code> e <code>io</code>.',
    minH2: 'Server minimale',
    sendH2: 'Inviare payload',
    thApi: 'API',
    thDesc: 'Descrizione',
    sendRows: [
      ['<code>app.broadcast(payload)</code>', 'A <strong>tutti</strong> i client connessi'],
      ['<code>app.to(id1, id2).send(payload)</code>', 'Invio mirato per id di connessione'],
      ['<code>app.clients()</code>', 'Snapshot dei <code>WebSocket</code> connessi'],
      ['<code>ctx.io</code>', 'Hub accessibile negli handler HTTP']
    ],
    optH2: 'Opzioni dell\'hub',
    thOption: 'Opzione',
    thDefault: 'Predefinito',
    optRows: [
      ['<code>port</code>', 'uguale a HTTP', 'Server dedicato per upgrade WebSocket'],
      ['<code>maxPayload</code>', '<code>1048576</code> (1 MiB)', 'Dimensione massima messaggio'],
      ['<code>heartbeat</code>', '<code>30000</code> ms', 'Intervallo ping; <code>0</code> disattiva']
    ],
    calloutTitle: 'Senza dipendenze extra',
    calloutBody: 'Implementazione integrata. Anche <code>WebSocket</code>, <code>encodeFrame</code>, <code>OP_*</code> e <code>WS_*</code> sono esportati.'
  },
  ja: {
    title: 'WebSockets',
    description: 'Hyperin の WebSockets：websockets(app)、app.ws()、broadcast、ターゲット送信。',
    h1: 'WebSockets',
    intro: '<code>hyperin/websockets</code> の <code>websockets(app)</code> でハブを接続し、<code>app.ws()</code>、<code>app.broadcast()</code>、<code>app.clients()</code>、<code>app.to()</code>、<code>io</code> を有効化します。',
    minH2: '最小サーバー',
    sendH2: 'ペイロードの送信',
    thApi: 'API',
    thDesc: '説明',
    sendRows: [
      ['<code>app.broadcast(payload)</code>', '接続中の<strong>全クライアント</strong>へ送信'],
      ['<code>app.to(id1, id2).send(payload)</code>', '接続 ID 指定で送信'],
      ['<code>app.clients()</code>', '接続中 <code>WebSocket</code> のスナップショット'],
      ['<code>ctx.io</code>', 'HTTP ハンドラー内のハブ']
    ],
    optH2: 'ハブオプション',
    thOption: 'オプション',
    thDefault: 'デフォルト',
    optRows: [
      ['<code>port</code>', 'HTTP と同じ', 'WebSocket アップグレード専用サーバー'],
      ['<code>maxPayload</code>', '<code>1048576</code> (1 MiB)', '最大メッセージサイズ'],
      ['<code>heartbeat</code>', '<code>30000</code> ms', 'Ping 間隔（<code>0</code> で無効）']
    ],
    calloutTitle: '追加依存なし',
    calloutBody: '独自実装です。<code>WebSocket</code>、<code>encodeFrame</code>、<code>OP_*</code>、<code>WS_*</code> もエクスポートされます。'
  },
  ko: {
    title: 'WebSockets',
    description: 'Hyperin WebSockets: websockets(app), app.ws(), broadcast 및 대상 전송.',
    h1: 'WebSockets',
    intro: '<code>hyperin/websockets</code>의 <code>websockets(app)</code>으로 허브를 연결하여 <code>app.ws()</code>, <code>app.broadcast()</code>, <code>app.clients()</code>, <code>app.to()</code>, <code>io</code>를 활성화합니다.',
    minH2: '최소 서버',
    sendH2: '페이로드 전송',
    thApi: 'API',
    thDesc: '설명',
    sendRows: [
      ['<code>app.broadcast(payload)</code>', '연결된 <strong>모든</strong> 클라이언트에 전송'],
      ['<code>app.to(id1, id2).send(payload)</code>', '연결 ID로 대상 전송'],
      ['<code>app.clients()</code>', '연결된 <code>WebSocket</code> 스냅샷'],
      ['<code>ctx.io</code>', 'HTTP 핸들러 내 허브 접근']
    ],
    optH2: '허브 옵션',
    thOption: '옵션',
    thDefault: '기본값',
    optRows: [
      ['<code>port</code>', 'HTTP와 동일', 'WebSocket 업그레이드 전용 서버'],
      ['<code>maxPayload</code>', '<code>1048576</code> (1 MiB)', '최대 메시지 크기'],
      ['<code>heartbeat</code>', '<code>30000</code> ms', '핑 간격(<code>0</code>으로 비활성화)']
    ],
    calloutTitle: '추가 의존성 없음',
    calloutBody: '자체 구현입니다. <code>WebSocket</code>, <code>encodeFrame</code>, <code>OP_*</code>, <code>WS_*</code>도 내보냅니다.'
  },
  ru: {
    title: 'WebSockets',
    description: 'WebSockets в Hyperin: websockets(app), app.ws(), broadcast и адресная отправка.',
    h1: 'WebSockets',
    intro: 'Подключите хаб через <code>websockets(app)</code> из <code>hyperin/websockets</code> для доступа к <code>app.ws()</code>, <code>app.broadcast()</code>, <code>app.clients()</code>, <code>app.to()</code> и <code>io</code>.',
    minH2: 'Минимальный сервер',
    sendH2: 'Отправка сообщений',
    thApi: 'API',
    thDesc: 'Описание',
    sendRows: [
      ['<code>app.broadcast(payload)</code>', '<strong>Всем</strong> подключённым клиентам'],
      ['<code>app.to(id1, id2).send(payload)</code>', 'Адресная отправка по id соединения'],
      ['<code>app.clients()</code>', 'Снимок подключённых <code>WebSocket</code>'],
      ['<code>ctx.io</code>', 'Хаб внутри HTTP-обработчиков']
    ],
    optH2: 'Опции хаба',
    thOption: 'Опция',
    thDefault: 'По умолчанию',
    optRows: [
      ['<code>port</code>', 'как HTTP', 'Выделенный сервер для WebSocket-апгрейдов'],
      ['<code>maxPayload</code>', '<code>1048576</code> (1 MiB)', 'Максимальный размер сообщения'],
      ['<code>heartbeat</code>', '<code>30000</code> ms', 'Интервал ping; <code>0</code> отключает']
    ],
    calloutTitle: 'Без лишних зависимостей',
    calloutBody: 'Собственная реализация. Также экспортируются <code>WebSocket</code>, <code>encodeFrame</code>, <code>OP_*</code> и <code>WS_*</code>.'
  },
  zh: {
    title: 'WebSockets',
    description: 'Hyperin WebSockets：websockets(app)、app.ws()、广播与定向发送。',
    h1: 'WebSockets',
    intro: '使用 <code>hyperin/websockets</code> 中的 <code>websockets(app)</code> 挂载中心，启用 <code>app.ws()</code>、<code>app.broadcast()</code>、<code>app.clients()</code>、<code>app.to()</code> 和 <code>io</code>。',
    minH2: '最小服务器',
    sendH2: '发送消息',
    thApi: 'API',
    thDesc: '说明',
    sendRows: [
      ['<code>app.broadcast(payload)</code>', '发送给<strong>所有</strong>已连接客户端'],
      ['<code>app.to(id1, id2).send(payload)</code>', '按连接 ID 定向发送'],
      ['<code>app.clients()</code>', '已连接 <code>WebSocket</code> 快照'],
      ['<code>ctx.io</code>', 'HTTP 处理器中的中心实例']
    ],
    optH2: '中心选项',
    thOption: '选项',
    thDefault: '默认值',
    optRows: [
      ['<code>port</code>', '与 HTTP 相同', '专用于 WebSocket 升级的服务器'],
      ['<code>maxPayload</code>', '<code>1048576</code> (1 MiB)', '单条消息最大大小'],
      ['<code>heartbeat</code>', '<code>30000</code> ms', '心跳间隔；<code>0</code> 禁用']
    ],
    calloutTitle: '零额外依赖',
    calloutBody: '内置原生实现，并同时导出 <code>WebSocket</code>、<code>encodeFrame</code>、<code>OP_*</code> 与 <code>WS_*</code>。'
  }
}
