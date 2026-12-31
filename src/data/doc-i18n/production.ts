import type { LocaleCode } from '#/utils/i18n'

export interface ProductionCopy {
  title: string
  description: string
  h1: string
  shutdownH2: string
  shutdownP1: string
  thOption: string
  thDefault: string
  thDesc: string
  rows: [string, string, string][]
  shutdownP2: string
  proxyP1: string
  proxyP2: string
  poweredP: string
  checklistH2: string
  checklist: string[]
  calloutTitle: string
  calloutBody: string
}

export const productionCopy: Record<LocaleCode, ProductionCopy> = {
  pt: {
    title: 'Produção',
    description: 'Trust proxy, desligamento graceful (SIGTERM/SIGINT), headers e checklist de produção.',
    h1: 'Produção',
    shutdownH2: 'Desligamento gracioso',
    shutdownP1: '<code>app.graceful(options?)</code> registra handlers de sinal (<code>SIGTERM</code>/<code>SIGINT</code>) que param de aceitar conexões, destroem sockets idle e <strong>aguardam requisições em andamento</strong> antes de sair.',
    thOption: 'Opção',
    thDefault: 'Padrão',
    thDesc: 'Descrição',
    rows: [
      ['<code>timeout</code>', '<code>10000</code>', 'Tempo de drenagem antes de destruir conexões restantes'],
      ['<code>onShutdown</code> / <code>onTimeout</code>', '—', 'Hooks de sucesso/timeout'],
      ['<code>autoExit</code>', '<code>true</code>', 'Chama <code>process.exit</code> ao concluir'],
      ['<code>exitCode</code> / <code>timeoutExitCode</code>', '<code>0</code> / <code>1</code>', 'Códigos de saída'],
      ['<code>onGracefulExit({ code })</code>', '—', 'Hook final antes do exit']
    ],
    shutdownP2: 'Alternativas manuais: <code>await app.shutdown(options?)</code> e <code>await app.gracefulExit(code?, options?)</code>.',
    proxyP1: 'Atrás de proxies reversos (nginx, load balancer, CDN), o IP/protocolo reais vêm de <code>X-Forwarded-*</code>. Por padrão o Hyperin <strong>não</strong> confia nesses headers:',
    proxyP2: 'Com trust proxy ativo, <code>request.ipAddress</code>, <code>request.locals.trustedClientIp</code> e <code>trustedForwardedProtocol</code> refletem o cliente real.',
    poweredP: 'Desligado por padrão. <code>app.enable(\'x-powered-by\')</code> envia <code>X-Powered-By: Hyperin</code>; <code>app.disable(\'x-powered-by\')</code> garante a ausência.',
    checklistH2: 'Checklist de produção',
    checklist: [
      '<code>app.use(security())</code> — CSP/HSTS/nosniff desde o dia um;',
      '<code>app.use(compress())</code> e <code>trust proxy</code> explícito atrás do seu proxy;',
      'Limites de body (<code>json({ limit })</code>) e <code>throttler()</code> nas rotas públicas;',
      '<code>app.graceful()</code> ao subir + health check (<code>app.get(\'/health\', …)</code>);',
      'Erros 5xx nunca vazam mensagem interna;',
      '<code>timeout()</code> em rotas com dependências lentas.'
    ],
    calloutTitle: 'Testando sem subir porta',
    calloutBody: '<code>app.handler</code> expõe a função <code>(req, res) =&gt; Promise&lt;void&gt;</code> compatível com o Node — use com <code>http.Server</code> próprio ou supertest.'
  },
  en: {
    title: 'Production',
    description: 'Trust proxy, graceful shutdown (SIGTERM/SIGINT), headers, and production checklist.',
    h1: 'Production',
    shutdownH2: 'Graceful shutdown',
    shutdownP1: '<code>app.graceful(options?)</code> registers signal handlers (<code>SIGTERM</code>/<code>SIGINT</code>) that stop accepting connections, destroy idle sockets, and <strong>wait for in-flight requests</strong> before exiting.',
    thOption: 'Option',
    thDefault: 'Default',
    thDesc: 'Description',
    rows: [
      ['<code>timeout</code>', '<code>10000</code>', 'Drain timeout before destroying remaining connections'],
      ['<code>onShutdown</code> / <code>onTimeout</code>', '—', 'Success/timeout hooks'],
      ['<code>autoExit</code>', '<code>true</code>', 'Calls <code>process.exit</code> when finished'],
      ['<code>exitCode</code> / <code>timeoutExitCode</code>', '<code>0</code> / <code>1</code>', 'Exit codes'],
      ['<code>onGracefulExit({ code })</code>', '—', 'Final hook before exit']
    ],
    shutdownP2: 'Manual alternatives: <code>await app.shutdown(options?)</code> and <code>await app.gracefulExit(code?, options?)</code>.',
    proxyP1: 'Behind reverse proxies (nginx, load balancer, CDN), the real IP/protocol come from <code>X-Forwarded-*</code>. By default Hyperin does <strong>not</strong> trust those headers:',
    proxyP2: 'With trust proxy enabled, <code>request.ipAddress</code>, <code>request.locals.trustedClientIp</code>, and <code>trustedForwardedProtocol</code> reflect the real client.',
    poweredP: 'Disabled by default. <code>app.enable(\'x-powered-by\')</code> sends <code>X-Powered-By: Hyperin</code>; <code>app.disable(\'x-powered-by\')</code> guarantees it is omitted.',
    checklistH2: 'Production checklist',
    checklist: [
      '<code>app.use(security())</code> — CSP/HSTS/nosniff from day one;',
      '<code>app.use(compress())</code> and explicit <code>trust proxy</code> behind your proxy;',
      'Body limits (<code>json({ limit })</code>) and <code>throttler()</code> on public routes;',
      '<code>app.graceful()</code> on startup + health check (<code>app.get(\'/health\', …)</code>);',
      '5xx errors never leak internal messages;',
      '<code>timeout()</code> on routes with slow dependencies.'
    ],
    calloutTitle: 'Testing without binding a port',
    calloutBody: '<code>app.handler</code> exposes the Node-compatible <code>(req, res) =&gt; Promise&lt;void&gt;</code> function — use with a custom <code>http.Server</code> or supertest.'
  },
  de: {
    title: 'Produktion',
    description: 'Trust proxy, sauberes Herunterfahren (SIGTERM/SIGINT), Header und Produktions-Checkliste.',
    h1: 'Produktion',
    shutdownH2: 'Graceful Shutdown',
    shutdownP1: '<code>app.graceful(options?)</code> registriert Signal-Handler (<code>SIGTERM</code>/<code>SIGINT</code>), stoppt neue Verbindungen und <strong>wartet auf laufende Requests</strong>.',
    thOption: 'Option',
    thDefault: 'Standard',
    thDesc: 'Beschreibung',
    rows: [
      ['<code>timeout</code>', '<code>10000</code>', 'Drain-Timeout in ms'],
      ['<code>onShutdown</code> / <code>onTimeout</code>', '—', 'Erfolgs-/Timeout-Hooks'],
      ['<code>autoExit</code>', '<code>true</code>', 'Ruft <code>process.exit</code> auf'],
      ['<code>exitCode</code> / <code>timeoutExitCode</code>', '<code>0</code> / <code>1</code>', 'Exit-Codes'],
      ['<code>onGracefulExit({ code })</code>', '—', 'Letzter Hook vor dem Beenden']
    ],
    shutdownP2: 'Manuelle Alternativen: <code>await app.shutdown(options?)</code> und <code>await app.gracefulExit(code?, options?)</code>.',
    proxyP1: 'Hinter Reverse-Proxys kommen echte IP/Protokoll aus <code>X-Forwarded-*</code>. Standardmäßig vertraut Hyperin diesen Headern <strong>nicht</strong>:',
    proxyP2: 'Mit aktivem trust proxy spiegeln <code>request.ipAddress</code> und <code>trustedClientIp</code> den echten Client wider.',
    poweredP: 'Standardmäßig aus. <code>app.enable(\'x-powered-by\')</code> sendet <code>X-Powered-By: Hyperin</code>.',
    checklistH2: 'Produktions-Checkliste',
    checklist: [
      '<code>app.use(security())</code> ab Tag eins;',
      '<code>app.use(compress())</code> und explizites <code>trust proxy</code>;',
      'Body-Limits (<code>json({ limit })</code>) und <code>throttler()</code>;',
      '<code>app.graceful()</code> + Health-Check;',
      '5xx-Fehler geben keine internen Meldungen preis;',
      '<code>timeout()</code> bei langsamen Abhängigkeiten.'
    ],
    calloutTitle: 'Testen ohne Port',
    calloutBody: '<code>app.handler</code> liefert <code>(req, res) =&gt; Promise&lt;void&gt;</code> für Tests mit <code>http.Server</code> oder supertest.'
  },
  fr: {
    title: 'Production',
    description: 'Trust proxy, arrêt gracieux (SIGTERM/SIGINT), en-têtes et checklist de production.',
    h1: 'Production',
    shutdownH2: 'Arrêt gracieux',
    shutdownP1: '<code>app.graceful(options?)</code> enregistre les signaux (<code>SIGTERM</code>/<code>SIGINT</code>) et <strong>attend les requêtes en cours</strong> avant de quitter.',
    thOption: 'Option',
    thDefault: 'Défaut',
    thDesc: 'Description',
    rows: [
      ['<code>timeout</code>', '<code>10000</code>', 'Délai avant fermeture forcée'],
      ['<code>onShutdown</code> / <code>onTimeout</code>', '—', 'Hooks de succès/timeout'],
      ['<code>autoExit</code>', '<code>true</code>', 'Appelle <code>process.exit</code>'],
      ['<code>exitCode</code> / <code>timeoutExitCode</code>', '<code>0</code> / <code>1</code>', 'Codes de sortie'],
      ['<code>onGracefulExit({ code })</code>', '—', 'Hook final avant sortie']
    ],
    shutdownP2: 'Alternatives manuelles : <code>await app.shutdown(options?)</code> et <code>await app.gracefulExit(code?, options?)</code>.',
    proxyP1: 'Derrière un proxy inverse, l\'IP réelle provient de <code>X-Forwarded-*</code>. Par défaut Hyperin ne leur fait <strong>pas</strong> confiance :',
    proxyP2: 'Une fois activé, <code>request.ipAddress</code> et <code>trustedClientIp</code> reflètent le vrai client.',
    poweredP: 'Désactivé par défaut. <code>app.enable(\'x-powered-by\')</code> envoie <code>X-Powered-By: Hyperin</code>.',
    checklistH2: 'Checklist de production',
    checklist: [
      '<code>app.use(security())</code> dès le premier jour ;',
      '<code>app.use(compress())</code> et <code>trust proxy</code> explicite ;',
      'Limites de body (<code>json({ limit })</code>) et <code>throttler()</code> ;',
      '<code>app.graceful()</code> + health check ;',
      'Les erreurs 5xx ne fuient jamais de messages internes ;',
      '<code>timeout()</code> sur les dépendances lentes.'
    ],
    calloutTitle: 'Tester sans ouvrir de port',
    calloutBody: '<code>app.handler</code> expose <code>(req, res) =&gt; Promise&lt;void&gt;</code> compatible Node/supertest.'
  },
  it: {
    title: 'Produzione',
    description: 'Trust proxy, arresto pulito (SIGTERM/SIGINT), header e checklist di produzione.',
    h1: 'Produzione',
    shutdownH2: 'Arresto pulito',
    shutdownP1: '<code>app.graceful(options?)</code> gestisce <code>SIGTERM</code>/<code>SIGINT</code> e <strong>attende le richieste in corso</strong> prima di uscire.',
    thOption: 'Opzione',
    thDefault: 'Predefinito',
    thDesc: 'Descrizione',
    rows: [
      ['<code>timeout</code>', '<code>10000</code>', 'Timeout di drenaggio'],
      ['<code>onShutdown</code> / <code>onTimeout</code>', '—', 'Hook di successo/timeout'],
      ['<code>autoExit</code>', '<code>true</code>', 'Chiama <code>process.exit</code>'],
      ['<code>exitCode</code> / <code>timeoutExitCode</code>', '<code>0</code> / <code>1</code>', 'Codici di uscita'],
      ['<code>onGracefulExit({ code })</code>', '—', 'Hook finale prima dell\'uscita']
    ],
    shutdownP2: 'Alternative manuali: <code>await app.shutdown(options?)</code> e <code>await app.gracefulExit(code?, options?)</code>.',
    proxyP1: 'Dietro reverse proxy l\'IP reale arriva da <code>X-Forwarded-*</code>. Per default Hyperin <strong>non</strong> si fida di questi header:',
    proxyP2: 'Con trust proxy attivo, <code>request.ipAddress</code> e <code>trustedClientIp</code> riflettono il client reale.',
    poweredP: 'Disattivato per default. <code>app.enable(\'x-powered-by\')</code> invia <code>X-Powered-By: Hyperin</code>.',
    checklistH2: 'Checklist di produzione',
    checklist: [
      '<code>app.use(security())</code> fin dal primo giorno;',
      '<code>app.use(compress())</code> e <code>trust proxy</code> esplicito;',
      'Limiti body (<code>json({ limit })</code>) e <code>throttler()</code>;',
      '<code>app.graceful()</code> + health check;',
      'Gli errori 5xx non espongono messaggi interni;',
      '<code>timeout()</code> sulle dipendenze lente.'
    ],
    calloutTitle: 'Testare senza aprire porte',
    calloutBody: '<code>app.handler</code> espone <code>(req, res) =&gt; Promise&lt;void&gt;</code> compatibile con <code>http.Server</code> o supertest.'
  },
  ja: {
    title: '本番運用',
    description: 'trust proxy、グレースフルシャットダウン、ヘッダー、本番チェックリスト。',
    h1: '本番運用',
    shutdownH2: 'グレースフルシャットダウン',
    shutdownP1: '<code>app.graceful(options?)</code> は <code>SIGTERM</code>/<code>SIGINT</code> を捕捉し、<strong>処理中のリクエスト完了を待ってから</strong>終了します。',
    thOption: 'オプション',
    thDefault: 'デフォルト',
    thDesc: '説明',
    rows: [
      ['<code>timeout</code>', '<code>10000</code>', 'ドレインタイムアウト（ms）'],
      ['<code>onShutdown</code> / <code>onTimeout</code>', '—', '成功/タイムアウトフック'],
      ['<code>autoExit</code>', '<code>true</code>', '完了時に <code>process.exit</code> を呼ぶ'],
      ['<code>exitCode</code> / <code>timeoutExitCode</code>', '<code>0</code> / <code>1</code>', '終了コード'],
      ['<code>onGracefulExit({ code })</code>', '—', '終了直前のフック']
    ],
    shutdownP2: '手動 API：<code>await app.shutdown(options?)</code>、<code>await app.gracefulExit(code?, options?)</code>。',
    proxyP1: 'リバースプロキシ配下では実 IP は <code>X-Forwarded-*</code> に含まれます。デフォルトでは<strong>信頼しません</strong>：',
    proxyP2: '有効化すると <code>request.ipAddress</code> と <code>trustedClientIp</code> が実クライアントを示します。',
    poweredP: 'デフォルトで無効。<code>app.enable(\'x-powered-by\')</code> で <code>X-Powered-By: Hyperin</code> を送信します。',
    checklistH2: '本番チェックリスト',
    checklist: [
      '初日から <code>app.use(security())</code>；',
      '<code>app.use(compress())</code> と明示的な <code>trust proxy</code>；',
      'body 制限（<code>json({ limit })</code>）と <code>throttler()</code>；',
      '<code>app.graceful()</code> + ヘルスチェック；',
      '5xx エラーは内部メッセージを漏らさない；',
      '遅い依存関係に <code>timeout()</code>。'
    ],
    calloutTitle: 'ポートを開かずにテスト',
    calloutBody: '<code>app.handler</code> は Node 互換の <code>(req, res) =&gt; Promise&lt;void&gt;</code> を公開します。'
  },
  ko: {
    title: '프로덕션',
    description: 'trust proxy, 정상 종료(SIGTERM/SIGINT), 헤더 및 프로덕션 체크리스트.',
    h1: '프로덕션',
    shutdownH2: '정상 종료',
    shutdownP1: '<code>app.graceful(options?)</code>는 <code>SIGTERM</code>/<code>SIGINT</code>를 처리하고 <strong>진행 중인 요청 완료를 기다린 뒤</strong> 종료합니다.',
    thOption: '옵션',
    thDefault: '기본값',
    thDesc: '설명',
    rows: [
      ['<code>timeout</code>', '<code>10000</code>', '드레인 타임아웃(ms)'],
      ['<code>onShutdown</code> / <code>onTimeout</code>', '—', '성공/타임아웃 훅'],
      ['<code>autoExit</code>', '<code>true</code>', '완료 시 <code>process.exit</code> 호출'],
      ['<code>exitCode</code> / <code>timeoutExitCode</code>', '<code>0</code> / <code>1</code>', '종료 코드'],
      ['<code>onGracefulExit({ code })</code>', '—', '종료 직전 훅']
    ],
    shutdownP2: '수동 대안: <code>await app.shutdown(options?)</code>, <code>await app.gracefulExit(code?, options?)</code>.',
    proxyP1: '리버스 프록시 뒤에서 실제 IP는 <code>X-Forwarded-*</code>에서 옵니다. 기본값은 <strong>신뢰하지 않음</strong>:',
    proxyP2: '활성화하면 <code>request.ipAddress</code>와 <code>trustedClientIp</code>가 실제 클라이언트를 반영합니다.',
    poweredP: '기본적으로 비활성화. <code>app.enable(\'x-powered-by\')</code>로 <code>X-Powered-By: Hyperin</code> 전송.',
    checklistH2: '프로덕션 체크리스트',
    checklist: [
      '처음부터 <code>app.use(security())</code>;',
      '<code>app.use(compress())</code> 및 명시적 <code>trust proxy</code>;',
      'body 제한(<code>json({ limit })</code>) 및 <code>throttler()</code>;',
      '<code>app.graceful()</code> + 헬스 체크;',
      '5xx 오류는 내부 메시지를 노출하지 않음;',
      '느린 의존성에 <code>timeout()</code>.'
    ],
    calloutTitle: '포트 바인딩 없이 테스트',
    calloutBody: '<code>app.handler</code>는 Node 호환 <code>(req, res) =&gt; Promise&lt;void&gt;</code>를 노출합니다.'
  },
  ru: {
    title: 'Продакшен',
    description: 'Trust proxy, корректное завершение (SIGTERM/SIGINT), заголовки и чек-лист продакшена.',
    h1: 'Продакшен',
    shutdownH2: 'Корректное завершение',
    shutdownP1: '<code>app.graceful(options?)</code> перехватывает <code>SIGTERM</code>/<code>SIGINT</code> и <strong>ожидает активные запросы</strong> перед выходом.',
    thOption: 'Опция',
    thDefault: 'По умолчанию',
    thDesc: 'Описание',
    rows: [
      ['<code>timeout</code>', '<code>10000</code>', 'Таймаут ожидания (мс)'],
      ['<code>onShutdown</code> / <code>onTimeout</code>', '—', 'Хуки успеха/таймаута'],
      ['<code>autoExit</code>', '<code>true</code>', 'Вызывает <code>process.exit</code>'],
      ['<code>exitCode</code> / <code>timeoutExitCode</code>', '<code>0</code> / <code>1</code>', 'Коды выхода'],
      ['<code>onGracefulExit({ code })</code>', '—', 'Финальный хук перед выходом']
    ],
    shutdownP2: 'Ручные альтернативы: <code>await app.shutdown(options?)</code> и <code>await app.gracefulExit(code?, options?)</code>.',
    proxyP1: 'За обратным прокси реальный IP приходит из <code>X-Forwarded-*</code>. По умолчанию Hyperin им <strong>не</strong> доверяет:',
    proxyP2: 'С включённым trust proxy <code>request.ipAddress</code> и <code>trustedClientIp</code> отражают реального клиента.',
    poweredP: 'Выключен по умолчанию. <code>app.enable(\'x-powered-by\')</code> отправляет <code>X-Powered-By: Hyperin</code>.',
    checklistH2: 'Чек-лист продакшена',
    checklist: [
      '<code>app.use(security())</code> с первого дня;',
      '<code>app.use(compress())</code> и явный <code>trust proxy</code>;',
      'Лимиты body (<code>json({ limit })</code>) и <code>throttler()</code>;',
      '<code>app.graceful()</code> + health check;',
      'Ошибки 5xx не раскрывают внутренние сообщения;',
      '<code>timeout()</code> для медленных зависимостей.'
    ],
    calloutTitle: 'Тестирование без порта',
    calloutBody: '<code>app.handler</code> возвращает <code>(req, res) =&gt; Promise&lt;void&gt;</code> для <code>http.Server</code> или supertest.'
  },
  zh: {
    title: '生产环境',
    description: 'trust proxy、优雅关闭（SIGTERM/SIGINT）、响应头与生产环境清单。',
    h1: '生产环境',
    shutdownH2: '优雅关闭',
    shutdownP1: '<code>app.graceful(options?)</code> 注册 <code>SIGTERM</code>/<code>SIGINT</code> 信号处理器，停止接收新连接并<strong>等待进行中的请求完成</strong>后再退出。',
    thOption: '选项',
    thDefault: '默认值',
    thDesc: '说明',
    rows: [
      ['<code>timeout</code>', '<code>10000</code>', '排空等待超时时间（ms）'],
      ['<code>onShutdown</code> / <code>onTimeout</code>', '—', '成功/超时钩子'],
      ['<code>autoExit</code>', '<code>true</code>', '完成后调用 <code>process.exit</code>'],
      ['<code>exitCode</code> / <code>timeoutExitCode</code>', '<code>0</code> / <code>1</code>', '退出码'],
      ['<code>onGracefulExit({ code })</code>', '—', '退出前最后钩子']
    ],
    shutdownP2: '手动方式：<code>await app.shutdown(options?)</code> 与 <code>await app.gracefulExit(code?, options?)</code>。',
    proxyP1: '在反向代理后真实 IP 来自 <code>X-Forwarded-*</code>。默认情况下 Hyperin <strong>不</strong>信任这些头：',
    proxyP2: '启用后 <code>request.ipAddress</code> 与 <code>trustedClientIp</code> 会反映真实客户端。',
    poweredP: '默认关闭。<code>app.enable(\'x-powered-by\')</code> 发送 <code>X-Powered-By: Hyperin</code>。',
    checklistH2: '生产清单',
    checklist: [
      '从第一天起启用 <code>app.use(security())</code>；',
      '<code>app.use(compress())</code> 与显式 <code>trust proxy</code>；',
      '请求体限制（<code>json({ limit })</code>）与 <code>throttler()</code>；',
      '<code>app.graceful()</code> + 健康检查；',
      '5xx 错误绝不泄露内部信息；',
      '在慢依赖路由上启用 <code>timeout()</code>。'
    ],
    calloutTitle: '无需绑定端口即可测试',
    calloutBody: '<code>app.handler</code> 暴露兼容 Node 的 <code>(req, res) =&gt; Promise&lt;void&gt;</code>，可配合 <code>http.Server</code> 或 supertest 使用。'
  }
}
