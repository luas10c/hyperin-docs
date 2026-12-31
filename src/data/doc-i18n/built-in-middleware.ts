import type { LocaleCode } from '#/utils/i18n'

export interface BuiltInMiddlewareCopy {
  title: string
  description: string
  h1: string
  intro: string
  thOption: string
  thDefault: string
  thDesc: string
  jsonRows: [string, string, string][]
  jsonNote: string
  corsRows: [string, string, string][]
  securityP: string
  compressRows: [string, string, string][]
  cookiesP: string
  multipartP1: string
  multipartP2: string
  staticRows: [string, string, string][]
  staticP: string
  throttlerH2: string
  throttlerRows: [string, string, string][]
  timeoutRows: [string, string, string][]
  timeoutP: string
}

export const builtInMiddlewareCopy: Record<LocaleCode, BuiltInMiddlewareCopy> = {
  pt: {
    title: 'Middlewares embutidos',
    description: 'Todos os middlewares do hyperin/middleware: json, urlencoded, cors, security, compress, cookies, multipart, serveStatic, throttler e timeout.',
    h1: 'Middlewares embutidos',
    intro: 'Tudo de <code>hyperin/middleware</code>, pronto para <code>app.use(...)</code>:',
    thOption: 'Opção',
    thDefault: 'Padrão',
    thDesc: 'Descrição',
    jsonRows: [
      ['<code>limit</code>', '<code>\'100kb\'</code>', 'Tamanho máximo do body (<code>\'100kb\'</code>, <code>\'1mb\'</code>, bytes…)'],
      ['<code>inflate</code>', '<code>true</code>', 'Descompacta bodies <code>gzip</code>/<code>deflate</code>/<code>br</code>'],
      ['<code>defaultCharset</code>', '<code>\'utf-8\'</code>', '<code>\'utf-8\'</code> ou <code>\'latin1\'</code>'],
      ['<code>verify(req, res, buf, encoding)</code>', '—', 'Hook antes do parse; lançar erro aborta'],
      ['<code>type</code>', '<code>application/json</code> / <code>x-www-form-urlencoded</code>', 'Matcher de Content-Type'],
      ['<code>strict</code> (json)', '<code>true</code>', 'Só aceita objeto/array no topo do JSON']
    ],
    jsonNote: 'O parser de JSON é defensivo: chaves perigosas (<code>__proto__</code>, <code>constructor</code>, <code>prototype</code>) são removidas do payload.',
    corsRows: [
      ['<code>origin</code>', '<code>\'*\'</code>', 'string, lista, RegExp, <code>true</code> (reflete), <code>false</code> ou função (sync/async)'],
      ['<code>methods</code>', '<code>\'GET,HEAD,PUT,PATCH,POST,DELETE\'</code>', 'Métodos do preflight'],
      ['<code>credentials</code>', '<code>false</code>', '<code>Access-Control-Allow-Credentials</code> — proibido combinar com <code>origin: \'*\'</code>'],
      ['<code>allowedHeaders</code> / <code>exposedHeaders</code>', '<code>\'\'</code>', 'Headers permitidos/expostos'],
      ['<code>maxAge</code>', '<code>0</code>', 'Cache do preflight em segundos'],
      ['<code>preflightContinue</code> / <code>optionsSuccessStatus</code>', '<code>false</code> / <code>204</code>', 'Controle do preflight']
    ],
    securityP: 'Headers de segurança com defaults sensatos: CSP, <code>Cross-Origin-Opener/Resource-Policy</code>, <code>Origin-Agent-Cluster</code>, <code>Referrer-Policy</code>, <code>X-Content-Type-Options: nosniff</code>, <code>X-DNS-Prefetch-Control</code>, <code>X-Frame-Options</code> e <strong>HSTS</strong> (<code>maxAge</code> padrão 15552000s, <code>includeSubDomains</code>, <code>preload</code>). Cada header pode ser desligado com <code>false</code> ou customizado.',
    compressRows: [
      ['<code>threshold</code>', '<code>1024</code> bytes', 'Respostas menores não são comprimidas'],
      ['<code>encodings</code>', '<code>[\'br\', \'gzip\', \'deflate\']</code>', 'Ordem de preferência (Brotli primeiro)'],
      ['<code>filter(contentType, request, response)</code>', '—', 'Predicado customizado'],
      ['<code>brotli</code> / <code>gzip</code> / <code>deflate</code>', '—', 'Opções do <code>node:zlib</code> por algoritmo']
    ],
    cookiesP: 'Opções: <code>decode</code> (padrão <code>decodeURIComponent</code> com fallback seguro) e <code>secret</code> (string ou lista para rotação) para verificar cookies assinados em <code>request.signedCookies</code>. Escrita com <code>response.cookie(...)</code> / <code>response.clearCookie(...)</code>.',
    multipartP1: 'Parseia <code>multipart/form-data</code> em streaming. Campos declarados aparecem tipados em <code>request.files</code>:',
    multipartP2: 'Regras por campo: <code>kind: \'single\' | \'array\'</code>, <code>required</code> (padrão <code>true</code>), <code>maxFiles</code>, <code>maxFileSize</code>, <code>mimeTypes</code> e <code>description</code> (para OpenAPI). Outros campos de texto seguem acessíveis via <code>request.body</code>.',
    staticRows: [
      ['<code>index</code>', '<code>true</code>', '<code>index.html</code> para diretórios'],
      ['<code>maxAge</code>', '<code>0</code> s', '<code>Cache-Control: public, max-age=…</code>'],
      ['<code>etag</code>', '<code>true</code>', 'Header ETag'],
      ['<code>dotfiles</code>', '<code>\'ignore\'</code>', '<code>\'allow\' | \'deny\' | \'ignore\'</code>']
    ],
    staticP: 'Só responde a <code>GET</code>/<code>HEAD</code>; paths que escapam da raiz (inclusive via symlink) são recusados.',
    throttlerH2: '<code>throttler(options?)</code> — rate limiting',
    throttlerRows: [
      ['<code>algorithm</code>', '<code>\'fixed-window\'</code>', '<code>\'fixed-window\'</code> ou <code>\'token-bucket\'</code>'],
      ['<code>limit</code>', '<code>100</code>', 'Por janela/chave; aceita função por request'],
      ['<code>windowMs</code>', '<code>60000</code>', 'Duração da janela/bucket em ms'],
      ['<code>keyGenerator</code> / <code>keyHeader</code>', 'IP do cliente', 'Chave customizada ou header como chave'],
      ['<code>store</code>', '<code>MemoryRateLimitStore</code>', 'Store customizável (ex.: Redis)']
    ],
    timeoutRows: [
      ['<code>delay</code>', '<code>30000</code> ms', 'Tempo máximo por requisição'],
      ['<code>statusCode</code>', '<code>408</code>', 'Status da resposta de timeout'],
      ['<code>message</code>', '<code>{ error: \'Request Timeout\' }</code>', 'string (texto) ou objeto (JSON)'],
      ['<code>skip(request, response)</code>', '—', 'Predicado para ignorar o timeout'],
      ['<code>onTimeout(request, response)</code>', '—', 'Hook customizado']
    ],
    timeoutP: 'Ao expirar, o Signal de abort da requisição é disparado (<code>request.abort(...)</code>) e <code>request.locals.timeout</code> vira <code>true</code>.'
  },
  en: {
    title: 'Built-in middleware',
    description: 'All middleware in hyperin/middleware: json, urlencoded, cors, security, compress, cookies, multipart, serveStatic, throttler, and timeout.',
    h1: 'Built-in middleware',
    intro: 'Everything from <code>hyperin/middleware</code>, ready for <code>app.use(...)</code>:',
    thOption: 'Option',
    thDefault: 'Default',
    thDesc: 'Description',
    jsonRows: [
      ['<code>limit</code>', '<code>\'100kb\'</code>', 'Maximum body size (<code>\'100kb\'</code>, <code>\'1mb\'</code>, bytes…)'],
      ['<code>inflate</code>', '<code>true</code>', 'Decompresses <code>gzip</code>/<code>deflate</code>/<code>br</code> bodies'],
      ['<code>defaultCharset</code>', '<code>\'utf-8\'</code>', '<code>\'utf-8\'</code> or <code>\'latin1\'</code>'],
      ['<code>verify(req, res, buf, encoding)</code>', '—', 'Hook before parsing; throwing aborts'],
      ['<code>type</code>', '<code>application/json</code> / <code>x-www-form-urlencoded</code>', 'Content-Type matcher'],
      ['<code>strict</code> (json)', '<code>true</code>', 'Only accepts top-level JSON objects/arrays']
    ],
    jsonNote: 'The JSON parser is defensive: dangerous keys (<code>__proto__</code>, <code>constructor</code>, <code>prototype</code>) are stripped from the payload.',
    corsRows: [
      ['<code>origin</code>', '<code>\'*\'</code>', 'string, list, RegExp, <code>true</code> (reflect), <code>false</code>, or sync/async function'],
      ['<code>methods</code>', '<code>\'GET,HEAD,PUT,PATCH,POST,DELETE\'</code>', 'Preflight methods'],
      ['<code>credentials</code>', '<code>false</code>', '<code>Access-Control-Allow-Credentials</code> — cannot combine with <code>origin: \'*\'</code>'],
      ['<code>allowedHeaders</code> / <code>exposedHeaders</code>', '<code>\'\'</code>', 'Allowed/exposed headers'],
      ['<code>maxAge</code>', '<code>0</code>', 'Preflight cache duration in seconds'],
      ['<code>preflightContinue</code> / <code>optionsSuccessStatus</code>', '<code>false</code> / <code>204</code>', 'Preflight handling']
    ],
    securityP: 'Security headers with sensible defaults: CSP, <code>Cross-Origin-Opener/Resource-Policy</code>, <code>Origin-Agent-Cluster</code>, <code>Referrer-Policy</code>, <code>X-Content-Type-Options: nosniff</code>, <code>X-DNS-Prefetch-Control</code>, <code>X-Frame-Options</code>, and <strong>HSTS</strong> (default <code>maxAge</code> 15552000s, <code>includeSubDomains</code>, <code>preload</code>). Each header can be disabled with <code>false</code> or customized.',
    compressRows: [
      ['<code>threshold</code>', '<code>1024</code> bytes', 'Smaller responses are not compressed'],
      ['<code>encodings</code>', '<code>[\'br\', \'gzip\', \'deflate\']</code>', 'Preference order (Brotli first)'],
      ['<code>filter(contentType, request, response)</code>', '—', 'Custom predicate'],
      ['<code>brotli</code> / <code>gzip</code> / <code>deflate</code>', '—', '<code>node:zlib</code> options per algorithm']
    ],
    cookiesP: 'Options: <code>decode</code> (default <code>decodeURIComponent</code> with safe fallback) and <code>secret</code> (string or list for rotation) to verify signed cookies in <code>request.signedCookies</code>. Write cookies with <code>response.cookie(...)</code> / <code>response.clearCookie(...)</code>.',
    multipartP1: 'Streams <code>multipart/form-data</code>. Declared fields appear typed in <code>request.files</code>:',
    multipartP2: 'Per-field rules: <code>kind: \'single\' | \'array\'</code>, <code>required</code> (default <code>true</code>), <code>maxFiles</code>, <code>maxFileSize</code>, <code>mimeTypes</code>, and <code>description</code> (for OpenAPI). Other text fields stay available on <code>request.body</code>.',
    staticRows: [
      ['<code>index</code>', '<code>true</code>', '<code>index.html</code> for directories'],
      ['<code>maxAge</code>', '<code>0</code> s', '<code>Cache-Control: public, max-age=…</code>'],
      ['<code>etag</code>', '<code>true</code>', 'ETag header'],
      ['<code>dotfiles</code>', '<code>\'ignore\'</code>', '<code>\'allow\' | \'deny\' | \'ignore\'</code>']
    ],
    staticP: 'Only responds to <code>GET</code>/<code>HEAD</code>; paths escaping the root directory (including via symlink) are rejected.',
    throttlerH2: '<code>throttler(options?)</code> — rate limiting',
    throttlerRows: [
      ['<code>algorithm</code>', '<code>\'fixed-window\'</code>', '<code>\'fixed-window\'</code> or <code>\'token-bucket\'</code>'],
      ['<code>limit</code>', '<code>100</code>', 'Per window/key; accepts a per-request function'],
      ['<code>windowMs</code>', '<code>60000</code>', 'Window/bucket duration in ms'],
      ['<code>keyGenerator</code> / <code>keyHeader</code>', 'Client IP', 'Custom key or header as key'],
      ['<code>store</code>', '<code>MemoryRateLimitStore</code>', 'Custom store (e.g. Redis)']
    ],
    timeoutRows: [
      ['<code>delay</code>', '<code>30000</code> ms', 'Maximum time per request'],
      ['<code>statusCode</code>', '<code>408</code>', 'Timeout response status'],
      ['<code>message</code>', '<code>{ error: \'Request Timeout\' }</code>', 'string (text) or object (JSON)'],
      ['<code>skip(request, response)</code>', '—', 'Predicate to skip the timeout'],
      ['<code>onTimeout(request, response)</code>', '—', 'Custom hook']
    ],
    timeoutP: 'On expiration, the request abort signal fires (<code>request.abort(...)</code>) and <code>request.locals.timeout</code> becomes <code>true</code>.'
  },
  de: {
    title: 'Eingebaute Middleware',
    description: 'Alle Middlewares aus hyperin/middleware.',
    h1: 'Eingebaute Middleware',
    intro: 'Alles aus <code>hyperin/middleware</code>, bereit für <code>app.use(...)</code>:',
    thOption: 'Option',
    thDefault: 'Standard',
    thDesc: 'Beschreibung',
    jsonRows: [
      ['<code>limit</code>', '<code>\'100kb\'</code>', 'Maximale Body-Größe'],
      ['<code>inflate</code>', '<code>true</code>', 'Dekomprimiert <code>gzip</code>/<code>deflate</code>/<code>br</code>'],
      ['<code>defaultCharset</code>', '<code>\'utf-8\'</code>', '<code>\'utf-8\'</code> oder <code>\'latin1\'</code>'],
      ['<code>verify(req, res, buf, encoding)</code>', '—', 'Hook vor dem Parsen'],
      ['<code>type</code>', '<code>application/json</code> / <code>x-www-form-urlencoded</code>', 'Content-Type-Matcher'],
      ['<code>strict</code> (json)', '<code>true</code>', 'Akzeptiert nur Objekt/Array auf oberster Ebene']
    ],
    jsonNote: 'Gefährliche Schlüssel (<code>__proto__</code>, <code>constructor</code>, <code>prototype</code>) werden entfernt.',
    corsRows: [
      ['<code>origin</code>', '<code>\'*\'</code>', 'string, Liste, RegExp, <code>true</code>, <code>false</code> oder Funktion'],
      ['<code>methods</code>', '<code>\'GET,HEAD,PUT,PATCH,POST,DELETE\'</code>', 'Preflight-Methoden'],
      ['<code>credentials</code>', '<code>false</code>', 'Nicht mit <code>origin: \'*\'</code> kombinierbar'],
      ['<code>allowedHeaders</code> / <code>exposedHeaders</code>', '<code>\'\'</code>', 'Erlaubte/freigegebene Header'],
      ['<code>maxAge</code>', '<code>0</code>', 'Preflight-Cache in Sekunden'],
      ['<code>preflightContinue</code> / <code>optionsSuccessStatus</code>', '<code>false</code> / <code>204</code>', 'Preflight-Steuerung']
    ],
    securityP: 'Sicherheits-Header mit sinnvollen Standardwerten: CSP, CORP/COOP, Referrer-Policy, <code>nosniff</code>, X-Frame-Options und <strong>HSTS</strong>.',
    compressRows: [
      ['<code>threshold</code>', '<code>1024</code> bytes', 'Kleinere Antworten werden nicht komprimiert'],
      ['<code>encodings</code>', '<code>[\'br\', \'gzip\', \'deflate\']</code>', 'Bevorzugte Reihenfolge'],
      ['<code>filter(contentType, request, response)</code>', '—', 'Benutzerdefiniertes Prädikat'],
      ['<code>brotli</code> / <code>gzip</code> / <code>deflate</code>', '—', 'Optionen für <code>node:zlib</code>']
    ],
    cookiesP: 'Optionen: <code>decode</code> und <code>secret</code> für signierte Cookies in <code>request.signedCookies</code>.',
    multipartP1: 'Parst <code>multipart/form-data</code> als Stream in <code>request.files</code>:',
    multipartP2: 'Feldregeln: <code>kind</code>, <code>required</code>, <code>maxFiles</code>, <code>maxFileSize</code>, <code>mimeTypes</code> und <code>description</code>.',
    staticRows: [
      ['<code>index</code>', '<code>true</code>', '<code>index.html</code> für Verzeichnisse'],
      ['<code>maxAge</code>', '<code>0</code> s', '<code>Cache-Control</code>'],
      ['<code>etag</code>', '<code>true</code>', 'ETag-Header'],
      ['<code>dotfiles</code>', '<code>\'ignore\'</code>', '<code>\'allow\' | \'deny\' | \'ignore\'</code>']
    ],
    staticP: 'Antwortet nur auf <code>GET</code>/<code>HEAD</code>; Pfade außerhalb des Stammverzeichnisses werden abgelehnt.',
    throttlerH2: '<code>throttler(options?)</code> — Rate-Limiting',
    throttlerRows: [
      ['<code>algorithm</code>', '<code>\'fixed-window\'</code>', '<code>\'fixed-window\'</code> oder <code>\'token-bucket\'</code>'],
      ['<code>limit</code>', '<code>100</code>', 'Pro Fenster/Schlüssel'],
      ['<code>windowMs</code>', '<code>60000</code>', 'Fensterdauer in ms'],
      ['<code>keyGenerator</code> / <code>keyHeader</code>', 'Client-IP', 'Eigener Schlüssel'],
      ['<code>store</code>', '<code>MemoryRateLimitStore</code>', 'Austauschbarer Store (z. B. Redis)']
    ],
    timeoutRows: [
      ['<code>delay</code>', '<code>30000</code> ms', 'Maximale Dauer pro Request'],
      ['<code>statusCode</code>', '<code>408</code>', 'HTTP-Statuscode'],
      ['<code>message</code>', '<code>{ error: \'Request Timeout\' }</code>', 'string oder Objekt'],
      ['<code>skip(request, response)</code>', '—', 'Timeout überspringen'],
      ['<code>onTimeout(request, response)</code>', '—', 'Benutzerdefinierter Hook']
    ],
    timeoutP: 'Bei Ablauf wird <code>request.abort(...)</code> ausgelöst und <code>request.locals.timeout</code> wird <code>true</code>.'
  },
  fr: {
    title: 'Middlewares intégrés',
    description: 'Tous les middlewares de hyperin/middleware.',
    h1: 'Middlewares intégrés',
    intro: 'Tout ce qui vient de <code>hyperin/middleware</code>, prêt pour <code>app.use(...)</code> :',
    thOption: 'Option',
    thDefault: 'Défaut',
    thDesc: 'Description',
    jsonRows: [
      ['<code>limit</code>', '<code>\'100kb\'</code>', 'Taille maximale du body'],
      ['<code>inflate</code>', '<code>true</code>', 'Décompresse <code>gzip</code>/<code>deflate</code>/<code>br</code>'],
      ['<code>defaultCharset</code>', '<code>\'utf-8\'</code>', '<code>\'utf-8\'</code> ou <code>\'latin1\'</code>'],
      ['<code>verify(req, res, buf, encoding)</code>', '—', 'Hook avant le parse'],
      ['<code>type</code>', '<code>application/json</code> / <code>x-www-form-urlencoded</code>', 'Filtre Content-Type'],
      ['<code>strict</code> (json)', '<code>true</code>', 'Accepte uniquement objet/tableau JSON']
    ],
    jsonNote: 'Les clés dangereuses (<code>__proto__</code>, <code>constructor</code>, <code>prototype</code>) sont supprimées.',
    corsRows: [
      ['<code>origin</code>', '<code>\'*\'</code>', 'string, liste, RegExp, <code>true</code>, <code>false</code> ou fonction'],
      ['<code>methods</code>', '<code>\'GET,HEAD,PUT,PATCH,POST,DELETE\'</code>', 'Méthodes preflight'],
      ['<code>credentials</code>', '<code>false</code>', 'Incompatible avec <code>origin: \'*\'</code>'],
      ['<code>allowedHeaders</code> / <code>exposedHeaders</code>', '<code>\'\'</code>', 'En-têtes autorisés/exposés'],
      ['<code>maxAge</code>', '<code>0</code>', 'Cache preflight en secondes'],
      ['<code>preflightContinue</code> / <code>optionsSuccessStatus</code>', '<code>false</code> / <code>204</code>', 'Contrôle preflight']
    ],
    securityP: 'En-têtes de sécurité par défaut : CSP, CORP/COOP, Referrer-Policy, <code>nosniff</code>, X-Frame-Options et <strong>HSTS</strong>.',
    compressRows: [
      ['<code>threshold</code>', '<code>1024</code> bytes', 'Réponses plus petites non compressées'],
      ['<code>encodings</code>', '<code>[\'br\', \'gzip\', \'deflate\']</code>', 'Ordre de préférence'],
      ['<code>filter(contentType, request, response)</code>', '—', 'Prédicat personnalisé'],
      ['<code>brotli</code> / <code>gzip</code> / <code>deflate</code>', '—', 'Options <code>node:zlib</code>']
    ],
    cookiesP: 'Options : <code>decode</code> et <code>secret</code> pour les cookies signés dans <code>request.signedCookies</code>.',
    multipartP1: 'Analyse <code>multipart/form-data</code> en streaming dans <code>request.files</code> :',
    multipartP2: 'Règles par champ : <code>kind</code>, <code>required</code>, <code>maxFiles</code>, <code>maxFileSize</code>, <code>mimeTypes</code> et <code>description</code>.',
    staticRows: [
      ['<code>index</code>', '<code>true</code>', '<code>index.html</code> pour les dossiers'],
      ['<code>maxAge</code>', '<code>0</code> s', '<code>Cache-Control</code>'],
      ['<code>etag</code>', '<code>true</code>', 'En-tête ETag'],
      ['<code>dotfiles</code>', '<code>\'ignore\'</code>', '<code>\'allow\' | \'deny\' | \'ignore\'</code>']
    ],
    staticP: 'Répond uniquement à <code>GET</code>/<code>HEAD</code> ; les chemins hors racine sont refusés.',
    throttlerH2: '<code>throttler(options?)</code> — rate limiting',
    throttlerRows: [
      ['<code>algorithm</code>', '<code>\'fixed-window\'</code>', '<code>\'fixed-window\'</code> ou <code>\'token-bucket\'</code>'],
      ['<code>limit</code>', '<code>100</code>', 'Par fenêtre/clé'],
      ['<code>windowMs</code>', '<code>60000</code>', 'Durée en ms'],
      ['<code>keyGenerator</code> / <code>keyHeader</code>', 'IP client', 'Clé personnalisée'],
      ['<code>store</code>', '<code>MemoryRateLimitStore</code>', 'Store personnalisable (ex. Redis)']
    ],
    timeoutRows: [
      ['<code>delay</code>', '<code>30000</code> ms', 'Durée maximale par requête'],
      ['<code>statusCode</code>', '<code>408</code>', 'Statut de timeout'],
      ['<code>message</code>', '<code>{ error: \'Request Timeout\' }</code>', 'string ou objet'],
      ['<code>skip(request, response)</code>', '—', 'Ignorer le timeout'],
      ['<code>onTimeout(request, response)</code>', '—', 'Hook personnalisé']
    ],
    timeoutP: 'À expiration, <code>request.abort(...)</code> est déclenché et <code>request.locals.timeout</code> passe à <code>true</code>.'
  },
  it: {
    title: 'Middleware integrati',
    description: 'Tutti i middleware di hyperin/middleware.',
    h1: 'Middleware integrati',
    intro: 'Tutto da <code>hyperin/middleware</code>, pronto per <code>app.use(...)</code>:',
    thOption: 'Opzione',
    thDefault: 'Predefinito',
    thDesc: 'Descrizione',
    jsonRows: [
      ['<code>limit</code>', '<code>\'100kb\'</code>', 'Dimensione massima del body'],
      ['<code>inflate</code>', '<code>true</code>', 'Decomprime <code>gzip</code>/<code>deflate</code>/<code>br</code>'],
      ['<code>defaultCharset</code>', '<code>\'utf-8\'</code>', '<code>\'utf-8\'</code> o <code>\'latin1\'</code>'],
      ['<code>verify(req, res, buf, encoding)</code>', '—', 'Hook prima del parsing'],
      ['<code>type</code>', '<code>application/json</code> / <code>x-www-form-urlencoded</code>', 'Matcher Content-Type'],
      ['<code>strict</code> (json)', '<code>true</code>', 'Accetta solo oggetto/array JSON']
    ],
    jsonNote: 'Le chiavi pericolose (<code>__proto__</code>, <code>constructor</code>, <code>prototype</code>) vengono rimosse.',
    corsRows: [
      ['<code>origin</code>', '<code>\'*\'</code>', 'string, lista, RegExp, <code>true</code>, <code>false</code> o funzione'],
      ['<code>methods</code>', '<code>\'GET,HEAD,PUT,PATCH,POST,DELETE\'</code>', 'Metodi preflight'],
      ['<code>credentials</code>', '<code>false</code>', 'Non combinabile con <code>origin: \'*\'</code>'],
      ['<code>allowedHeaders</code> / <code>exposedHeaders</code>', '<code>\'\'</code>', 'Header consentiti/esposti'],
      ['<code>maxAge</code>', '<code>0</code>', 'Cache preflight in secondi'],
      ['<code>preflightContinue</code> / <code>optionsSuccessStatus</code>', '<code>false</code> / <code>204</code>', 'Gestione preflight']
    ],
    securityP: 'Header di sicurezza predefiniti: CSP, CORP/COOP, Referrer-Policy, <code>nosniff</code>, X-Frame-Options e <strong>HSTS</strong>.',
    compressRows: [
      ['<code>threshold</code>', '<code>1024</code> bytes', 'Risposte più piccole non compresse'],
      ['<code>encodings</code>', '<code>[\'br\', \'gzip\', \'deflate\']</code>', 'Ordine di preferenza'],
      ['<code>filter(contentType, request, response)</code>', '—', 'Predicato personalizzato'],
      ['<code>brotli</code> / <code>gzip</code> / <code>deflate</code>', '—', 'Opzioni <code>node:zlib</code>']
    ],
    cookiesP: 'Opzioni: <code>decode</code> e <code>secret</code> per i cookie firmati in <code>request.signedCookies</code>.',
    multipartP1: 'Esegue il parsing streaming di <code>multipart/form-data</code> in <code>request.files</code>:',
    multipartP2: 'Regole per campo: <code>kind</code>, <code>required</code>, <code>maxFiles</code>, <code>maxFileSize</code>, <code>mimeTypes</code> e <code>description</code>.',
    staticRows: [
      ['<code>index</code>', '<code>true</code>', '<code>index.html</code> per le directory'],
      ['<code>maxAge</code>', '<code>0</code> s', '<code>Cache-Control</code>'],
      ['<code>etag</code>', '<code>true</code>', 'Header ETag'],
      ['<code>dotfiles</code>', '<code>\'ignore\'</code>', '<code>\'allow\' | \'deny\' | \'ignore\'</code>']
    ],
    staticP: 'Risponde solo a <code>GET</code>/<code>HEAD</code>; i percorsi fuori dalla root vengono rifiutati.',
    throttlerH2: '<code>throttler(options?)</code> — rate limiting',
    throttlerRows: [
      ['<code>algorithm</code>', '<code>\'fixed-window\'</code>', '<code>\'fixed-window\'</code> o <code>\'token-bucket\'</code>'],
      ['<code>limit</code>', '<code>100</code>', 'Per finestra/chiave'],
      ['<code>windowMs</code>', '<code>60000</code>', 'Durata in ms'],
      ['<code>keyGenerator</code> / <code>keyHeader</code>', 'IP client', 'Chiave personalizzata'],
      ['<code>store</code>', '<code>MemoryRateLimitStore</code>', 'Store personalizzabile (es. Redis)']
    ],
    timeoutRows: [
      ['<code>delay</code>', '<code>30000</code> ms', 'Tempo massimo per richiesta'],
      ['<code>statusCode</code>', '<code>408</code>', 'Stato di timeout'],
      ['<code>message</code>', '<code>{ error: \'Request Timeout\' }</code>', 'string o oggetto'],
      ['<code>skip(request, response)</code>', '—', 'Salta il timeout'],
      ['<code>onTimeout(request, response)</code>', '—', 'Hook personalizzato']
    ],
    timeoutP: 'Alla scadenza viene attivato <code>request.abort(...)</code> e <code>request.locals.timeout</code> diventa <code>true</code>.'
  },
  ja: {
    title: '組み込みミドルウェア',
    description: 'hyperin/middleware のすべてのミドルウェア。',
    h1: '組み込みミドルウェア',
    intro: '<code>hyperin/middleware</code> から <code>app.use(...)</code> ですぐに使えます：',
    thOption: 'オプション',
    thDefault: 'デフォルト',
    thDesc: '説明',
    jsonRows: [
      ['<code>limit</code>', '<code>\'100kb\'</code>', '最大 body サイズ'],
      ['<code>inflate</code>', '<code>true</code>', '<code>gzip</code>/<code>deflate</code>/<code>br</code> を展開'],
      ['<code>defaultCharset</code>', '<code>\'utf-8\'</code>', '<code>\'utf-8\'</code> または <code>\'latin1\'</code>'],
      ['<code>verify(req, res, buf, encoding)</code>', '—', 'パース前のフック'],
      ['<code>type</code>', '<code>application/json</code> / <code>x-www-form-urlencoded</code>', 'Content-Type マッチャー'],
      ['<code>strict</code> (json)', '<code>true</code>', 'トップレベルのオブジェクト/配列のみ許可']
    ],
    jsonNote: '危険なキー（<code>__proto__</code>、<code>constructor</code>、<code>prototype</code>）は削除されます。',
    corsRows: [
      ['<code>origin</code>', '<code>\'*\'</code>', '文字列、配列、RegExp、<code>true</code>、<code>false</code>、または関数'],
      ['<code>methods</code>', '<code>\'GET,HEAD,PUT,PATCH,POST,DELETE\'</code>', 'プリフライトメソッド'],
      ['<code>credentials</code>', '<code>false</code>', '<code>origin: \'*\'</code> とは併用不可'],
      ['<code>allowedHeaders</code> / <code>exposedHeaders</code>', '<code>\'\'</code>', '許可/公開ヘッダー'],
      ['<code>maxAge</code>', '<code>0</code>', 'キャッシュ秒数'],
      ['<code>preflightContinue</code> / <code>optionsSuccessStatus</code>', '<code>false</code> / <code>204</code>', 'プリフライト制御']
    ],
    securityP: 'CSP、CORP/COOP、Referrer-Policy、<code>nosniff</code>、X-Frame-Options、<strong>HSTS</strong> などの安全なデフォルトヘッダーを設定します。',
    compressRows: [
      ['<code>threshold</code>', '<code>1024</code> bytes', 'これ未満は非圧縮'],
      ['<code>encodings</code>', '<code>[\'br\', \'gzip\', \'deflate\']</code>', '優先順位'],
      ['<code>filter(contentType, request, response)</code>', '—', 'カスタム述語'],
      ['<code>brotli</code> / <code>gzip</code> / <code>deflate</code>', '—', '<code>node:zlib</code> オプション']
    ],
    cookiesP: '<code>decode</code> と <code>secret</code> で <code>request.signedCookies</code> の署名付きクッキーを検証します。',
    multipartP1: '<code>multipart/form-data</code> をストリーミング解析し <code>request.files</code> に格納します：',
    multipartP2: 'フィールド設定：<code>kind</code>、<code>required</code>、<code>maxFiles</code>、<code>maxFileSize</code>、<code>mimeTypes</code>、<code>description</code>。',
    staticRows: [
      ['<code>index</code>', '<code>true</code>', 'ディレクトリ用の <code>index.html</code>'],
      ['<code>maxAge</code>', '<code>0</code> s', '<code>Cache-Control</code>'],
      ['<code>etag</code>', '<code>true</code>', 'ETag ヘッダー'],
      ['<code>dotfiles</code>', '<code>\'ignore\'</code>', '<code>\'allow\' | \'deny\' | \'ignore\'</code>']
    ],
    staticP: '<code>GET</code>/<code>HEAD</code> のみ応答し、ルート外のパスは拒否されます。',
    throttlerH2: '<code>throttler(options?)</code> — レート制限',
    throttlerRows: [
      ['<code>algorithm</code>', '<code>\'fixed-window\'</code>', '<code>\'fixed-window\'</code> または <code>\'token-bucket\'</code>'],
      ['<code>limit</code>', '<code>100</code>', 'ウィンドウ/キーあたり'],
      ['<code>windowMs</code>', '<code>60000</code>', '期間（ms）'],
      ['<code>keyGenerator</code> / <code>keyHeader</code>', 'クライアント IP', 'カスタムキー'],
      ['<code>store</code>', '<code>MemoryRateLimitStore</code>', 'カスタムストア（例：Redis）']
    ],
    timeoutRows: [
      ['<code>delay</code>', '<code>30000</code> ms', 'リクエストの最大時間'],
      ['<code>statusCode</code>', '<code>408</code>', 'タイムアウトステータス'],
      ['<code>message</code>', '<code>{ error: \'Request Timeout\' }</code>', '文字列またはオブジェクト'],
      ['<code>skip(request, response)</code>', '—', 'タイムアウトをスキップ'],
      ['<code>onTimeout(request, response)</code>', '—', 'カスタムフック']
    ],
    timeoutP: 'タイムアウト時に <code>request.abort(...)</code> が発火し、<code>request.locals.timeout</code> が <code>true</code> になります。'
  },
  ko: {
    title: '내장 미들웨어',
    description: 'hyperin/middleware의 모든 미들웨어.',
    h1: '내장 미들웨어',
    intro: '<code>hyperin/middleware</code>에서 <code>app.use(...)</code>로 바로 사용:',
    thOption: '옵션',
    thDefault: '기본값',
    thDesc: '설명',
    jsonRows: [
      ['<code>limit</code>', '<code>\'100kb\'</code>', '최대 body 크기'],
      ['<code>inflate</code>', '<code>true</code>', '<code>gzip</code>/<code>deflate</code>/<code>br</code> 압축 해제'],
      ['<code>defaultCharset</code>', '<code>\'utf-8\'</code>', '<code>\'utf-8\'</code> 또는 <code>\'latin1\'</code>'],
      ['<code>verify(req, res, buf, encoding)</code>', '—', '파싱 전 훅'],
      ['<code>type</code>', '<code>application/json</code> / <code>x-www-form-urlencoded</code>', 'Content-Type 매처'],
      ['<code>strict</code> (json)', '<code>true</code>', '최상위 객체/배열만 허용']
    ],
    jsonNote: '위험한 키(<code>__proto__</code>, <code>constructor</code>, <code>prototype</code>)는 제거됩니다.',
    corsRows: [
      ['<code>origin</code>', '<code>\'*\'</code>', '문자열, 목록, RegExp, <code>true</code>, <code>false</code> 또는 함수'],
      ['<code>methods</code>', '<code>\'GET,HEAD,PUT,PATCH,POST,DELETE\'</code>', 'Preflight 메서드'],
      ['<code>credentials</code>', '<code>false</code>', '<code>origin: \'*\'</code>와 함께 사용 불가'],
      ['<code>allowedHeaders</code> / <code>exposedHeaders</code>', '<code>\'\'</code>', '허용/노출 헤더'],
      ['<code>maxAge</code>', '<code>0</code>', '캐시 초 단위'],
      ['<code>preflightContinue</code> / <code>optionsSuccessStatus</code>', '<code>false</code> / <code>204</code>', 'Preflight 제어']
    ],
    securityP: 'CSP, CORP/COOP, Referrer-Policy, <code>nosniff</code>, X-Frame-Options, <strong>HSTS</strong> 등 기본 보안 헤더를 설정합니다.',
    compressRows: [
      ['<code>threshold</code>', '<code>1024</code> bytes', '더 작은 응답은 압축하지 않음'],
      ['<code>encodings</code>', '<code>[\'br\', \'gzip\', \'deflate\']</code>', '우선 순위'],
      ['<code>filter(contentType, request, response)</code>', '—', '사용자 정의 조건'],
      ['<code>brotli</code> / <code>gzip</code> / <code>deflate</code>', '—', '<code>node:zlib</code> 옵션']
    ],
    cookiesP: '<code>decode</code>와 <code>secret</code>으로 <code>request.signedCookies</code>의 서명된 쿠키를 검증합니다.',
    multipartP1: '<code>multipart/form-data</code>를 스트리밍 파싱하여 <code>request.files</code>에 제공합니다:',
    multipartP2: '필드 규칙: <code>kind</code>, <code>required</code>, <code>maxFiles</code>, <code>maxFileSize</code>, <code>mimeTypes</code>, <code>description</code>.',
    staticRows: [
      ['<code>index</code>', '<code>true</code>', '디렉터리용 <code>index.html</code>'],
      ['<code>maxAge</code>', '<code>0</code> s', '<code>Cache-Control</code>'],
      ['<code>etag</code>', '<code>true</code>', 'ETag 헤더'],
      ['<code>dotfiles</code>', '<code>\'ignore\'</code>', '<code>\'allow\' | \'deny\' | \'ignore\'</code>']
    ],
    staticP: '<code>GET</code>/<code>HEAD</code>에만 응답하며 루트를 벗어나는 경로는 거부됩니다.',
    throttlerH2: '<code>throttler(options?)</code> — 속도 제한',
    throttlerRows: [
      ['<code>algorithm</code>', '<code>\'fixed-window\'</code>', '<code>\'fixed-window\'</code> 또는 <code>\'token-bucket\'</code>'],
      ['<code>limit</code>', '<code>100</code>', '윈도우/키당'],
      ['<code>windowMs</code>', '<code>60000</code>', '기간(ms)'],
      ['<code>keyGenerator</code> / <code>keyHeader</code>', '클라이언트 IP', '사용자 정의 키'],
      ['<code>store</code>', '<code>MemoryRateLimitStore</code>', '사용자 정의 저장소(예: Redis)']
    ],
    timeoutRows: [
      ['<code>delay</code>', '<code>30000</code> ms', '요청당 최대 시간'],
      ['<code>statusCode</code>', '<code>408</code>', '타임아웃 상태'],
      ['<code>message</code>', '<code>{ error: \'Request Timeout\' }</code>', '문자열 또는 객체'],
      ['<code>skip(request, response)</code>', '—', '타임아웃 건너뛰기'],
      ['<code>onTimeout(request, response)</code>', '—', '사용자 정의 훅']
    ],
    timeoutP: '만료 시 <code>request.abort(...)</code>가 발생하고 <code>request.locals.timeout</code>이 <code>true</code>가 됩니다.'
  },
  ru: {
    title: 'Встроенные middleware',
    description: 'Все middleware из hyperin/middleware.',
    h1: 'Встроенные middleware',
    intro: 'Всё из <code>hyperin/middleware</code>, готово для <code>app.use(...)</code>:',
    thOption: 'Опция',
    thDefault: 'По умолчанию',
    thDesc: 'Описание',
    jsonRows: [
      ['<code>limit</code>', '<code>\'100kb\'</code>', 'Максимальный размер тела'],
      ['<code>inflate</code>', '<code>true</code>', 'Распаковывает <code>gzip</code>/<code>deflate</code>/<code>br</code>'],
      ['<code>defaultCharset</code>', '<code>\'utf-8\'</code>', '<code>\'utf-8\'</code> или <code>\'latin1\'</code>'],
      ['<code>verify(req, res, buf, encoding)</code>', '—', 'Хук перед парсингом'],
      ['<code>type</code>', '<code>application/json</code> / <code>x-www-form-urlencoded</code>', 'Матчер Content-Type'],
      ['<code>strict</code> (json)', '<code>true</code>', 'Только объект/массив верхнего уровня']
    ],
    jsonNote: 'Опасные ключи (<code>__proto__</code>, <code>constructor</code>, <code>prototype</code>) удаляются.',
    corsRows: [
      ['<code>origin</code>', '<code>\'*\'</code>', 'строка, список, RegExp, <code>true</code>, <code>false</code> или функция'],
      ['<code>methods</code>', '<code>\'GET,HEAD,PUT,PATCH,POST,DELETE\'</code>', 'Методы preflight'],
      ['<code>credentials</code>', '<code>false</code>', 'Нельзя сочетать с <code>origin: \'*\'</code>'],
      ['<code>allowedHeaders</code> / <code>exposedHeaders</code>', '<code>\'\'</code>', 'Разрешённые/открытые заголовки'],
      ['<code>maxAge</code>', '<code>0</code>', 'Кэш preflight в секундах'],
      ['<code>preflightContinue</code> / <code>optionsSuccessStatus</code>', '<code>false</code> / <code>204</code>', 'Управление preflight']
    ],
    securityP: 'Заголовки безопасности по умолчанию: CSP, CORP/COOP, Referrer-Policy, <code>nosniff</code>, X-Frame-Options и <strong>HSTS</strong>.',
    compressRows: [
      ['<code>threshold</code>', '<code>1024</code> bytes', 'Меньшие ответы не сжимаются'],
      ['<code>encodings</code>', '<code>[\'br\', \'gzip\', \'deflate\']</code>', 'Порядок предпочтения'],
      ['<code>filter(contentType, request, response)</code>', '—', 'Пользовательский предикат'],
      ['<code>brotli</code> / <code>gzip</code> / <code>deflate</code>', '—', 'Опции <code>node:zlib</code>']
    ],
    cookiesP: 'Опции: <code>decode</code> и <code>secret</code> для подписанных cookies в <code>request.signedCookies</code>.',
    multipartP1: 'Потоковый парсинг <code>multipart/form-data</code> в <code>request.files</code>:',
    multipartP2: 'Правила полей: <code>kind</code>, <code>required</code>, <code>maxFiles</code>, <code>maxFileSize</code>, <code>mimeTypes</code> и <code>description</code>.',
    staticRows: [
      ['<code>index</code>', '<code>true</code>', '<code>index.html</code> для каталогов'],
      ['<code>maxAge</code>', '<code>0</code> s', '<code>Cache-Control</code>'],
      ['<code>etag</code>', '<code>true</code>', 'Заголовок ETag'],
      ['<code>dotfiles</code>', '<code>\'ignore\'</code>', '<code>\'allow\' | \'deny\' | \'ignore\'</code>']
    ],
    staticP: 'Отвечает только на <code>GET</code>/<code>HEAD</code>; пути вне корня отклоняются.',
    throttlerH2: '<code>throttler(options?)</code> — rate limiting',
    throttlerRows: [
      ['<code>algorithm</code>', '<code>\'fixed-window\'</code>', '<code>\'fixed-window\'</code> или <code>\'token-bucket\'</code>'],
      ['<code>limit</code>', '<code>100</code>', 'На окно/ключ'],
      ['<code>windowMs</code>', '<code>60000</code>', 'Длительность в мс'],
      ['<code>keyGenerator</code> / <code>keyHeader</code>', 'IP клиента', 'Пользовательский ключ'],
      ['<code>store</code>', '<code>MemoryRateLimitStore</code>', 'Хранилище (напр., Redis)']
    ],
    timeoutRows: [
      ['<code>delay</code>', '<code>30000</code> ms', 'Максимум на запрос'],
      ['<code>statusCode</code>', '<code>408</code>', 'Статус таймаута'],
      ['<code>message</code>', '<code>{ error: \'Request Timeout\' }</code>', 'строка или объект'],
      ['<code>skip(request, response)</code>', '—', 'Пропустить таймаут'],
      ['<code>onTimeout(request, response)</code>', '—', 'Пользовательский хук']
    ],
    timeoutP: 'При истечении вызывается <code>request.abort(...)</code> и <code>request.locals.timeout</code> становится <code>true</code>.'
  },
  zh: {
    title: '内置中间件',
    description: 'hyperin/middleware 中的全部内置中间件。',
    h1: '内置中间件',
    intro: '来自 <code>hyperin/middleware</code>，直接用于 <code>app.use(...)</code>：',
    thOption: '选项',
    thDefault: '默认值',
    thDesc: '说明',
    jsonRows: [
      ['<code>limit</code>', '<code>\'100kb\'</code>', '最大请求体大小'],
      ['<code>inflate</code>', '<code>true</code>', '解压 <code>gzip</code>/<code>deflate</code>/<code>br</code>'],
      ['<code>defaultCharset</code>', '<code>\'utf-8\'</code>', '<code>\'utf-8\'</code> 或 <code>\'latin1\'</code>'],
      ['<code>verify(req, res, buf, encoding)</code>', '—', '解析前钩子'],
      ['<code>type</code>', '<code>application/json</code> / <code>x-www-form-urlencoded</code>', 'Content-Type 匹配器'],
      ['<code>strict</code> (json)', '<code>true</code>', '仅接受顶层 JSON 对象或数组']
    ],
    jsonNote: '危险键（<code>__proto__</code>、<code>constructor</code>、<code>prototype</code>）会被自动移除。',
    corsRows: [
      ['<code>origin</code>', '<code>\'*\'</code>', '字符串、数组、RegExp、<code>true</code>、<code>false</code> 或函数'],
      ['<code>methods</code>', '<code>\'GET,HEAD,PUT,PATCH,POST,DELETE\'</code>', '预检方法'],
      ['<code>credentials</code>', '<code>false</code>', '不能与 <code>origin: \'*\'</code> 同时使用'],
      ['<code>allowedHeaders</code> / <code>exposedHeaders</code>', '<code>\'\'</code>', '允许/暴露的头'],
      ['<code>maxAge</code>', '<code>0</code>', '预检缓存秒数'],
      ['<code>preflightContinue</code> / <code>optionsSuccessStatus</code>', '<code>false</code> / <code>204</code>', '预检控制']
    ],
    securityP: '默认安全响应头：CSP、CORP/COOP、Referrer-Policy、<code>nosniff</code>、X-Frame-Options 和 <strong>HSTS</strong>。',
    compressRows: [
      ['<code>threshold</code>', '<code>1024</code> bytes', '低于该大小不压缩'],
      ['<code>encodings</code>', '<code>[\'br\', \'gzip\', \'deflate\']</code>', '优先顺序'],
      ['<code>filter(contentType, request, response)</code>', '—', '自定义条件'],
      ['<code>brotli</code> / <code>gzip</code> / <code>deflate</code>', '—', '<code>node:zlib</code> 选项']
    ],
    cookiesP: '选项：<code>decode</code> 和 <code>secret</code>，用于验证 <code>request.signedCookies</code>。',
    multipartP1: '流式解析 <code>multipart/form-data</code> 并挂载到 <code>request.files</code>：',
    multipartP2: '字段规则：<code>kind</code>、<code>required</code>、<code>maxFiles</code>、<code>maxFileSize</code>、<code>mimeTypes</code> 和 <code>description</code>。',
    staticRows: [
      ['<code>index</code>', '<code>true</code>', '目录的 <code>index.html</code>'],
      ['<code>maxAge</code>', '<code>0</code> s', '<code>Cache-Control</code>'],
      ['<code>etag</code>', '<code>true</code>', 'ETag 头'],
      ['<code>dotfiles</code>', '<code>\'ignore\'</code>', '<code>\'allow\' | \'deny\' | \'ignore\'</code>']
    ],
    staticP: '仅响应 <code>GET</code>/<code>HEAD</code>；超出根目录的路径会被拒绝。',
    throttlerH2: '<code>throttler(options?)</code> — 限流',
    throttlerRows: [
      ['<code>algorithm</code>', '<code>\'fixed-window\'</code>', '<code>\'fixed-window\'</code> 或 <code>\'token-bucket\'</code>'],
      ['<code>limit</code>', '<code>100</code>', '每个窗口/键'],
      ['<code>windowMs</code>', '<code>60000</code>', '窗口时长（ms）'],
      ['<code>keyGenerator</code> / <code>keyHeader</code>', '客户端 IP', '自定义键'],
      ['<code>store</code>', '<code>MemoryRateLimitStore</code>', '自定义存储（如 Redis）']
    ],
    timeoutRows: [
      ['<code>delay</code>', '<code>30000</code> ms', '单次请求最长耗时'],
      ['<code>statusCode</code>', '<code>408</code>', '超时状态码'],
      ['<code>message</code>', '<code>{ error: \'Request Timeout\' }</code>', '字符串或对象'],
      ['<code>skip(request, response)</code>', '—', '跳过超时'],
      ['<code>onTimeout(request, response)</code>', '—', '自定义钩子']
    ],
    timeoutP: '超时时触发 <code>request.abort(...)</code> 并将 <code>request.locals.timeout</code> 设为 <code>true</code>。'
  }
}
