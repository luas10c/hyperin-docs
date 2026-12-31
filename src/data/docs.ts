export type DocLink = { title: string, href: string, description: string }

export const docGroups: { title: string, links: DocLink[] }[] = [
  {
    title: 'Guia',
    links: [
      {
        title: 'Começando',
        href: '/guide/getting-started',
        description: 'Instalação, Hello World e primeiro servidor'
      },
      {
        title: 'Rotas e roteamento',
        href: '/guide/routing',
        description: 'Radix-tree, parâmetros, route(), mount() e métodos HTTP'
      },
      {
        title: 'Middleware',
        href: '/guide/middleware',
        description: 'Pipeline, next(), escopo por caminho e tratamento de erros'
      },
      {
        title: 'Request e Response',
        href: '/guide/request-response',
        description: 'params, query, body, cookies, json(), status() e mais'
      },
      {
        title: 'Validação',
        href: '/guide/validation',
        description: 'Schemas de rota e Standard Schema (Zod, Valibot, Yup…)'
      }
    ]
  },
  {
    title: 'Recursos embutidos',
    links: [
      {
        title: 'Middlewares embutidos',
        href: '/guide/built-in-middleware',
        description: 'JSON, CORS, segurança, compressão, multipart, estático, throttler e timeout'
      },
      {
        title: 'OpenAPI e Scalar',
        href: '/guide/openapi-scalar',
        description: 'Documento OpenAPI gerado das rotas e UI Scalar em /docs'
      },
      {
        title: 'WebSockets',
        href: '/guide/websockets',
        description: 'Rotas ws(), broadcast() e envio direcionado'
      },
      {
        title: 'Logger',
        href: '/guide/logger',
        description: 'Logs estruturados, níveis, metadata e transports assíncronos'
      }
    ]
  },
  {
    title: 'Produção e referência',
    links: [
      {
        title: 'Produção',
        href: '/guide/production',
        description: 'trust proxy, desligamento graceful e boas práticas'
      },
      {
        title: 'Referência da API',
        href: '/reference/api',
        description: 'Todos os métodos de app, request, response e subpaths do pacote'
      }
    ]
  }
]

export const allDocs: DocLink[] = docGroups.flatMap((group) => group.links)
