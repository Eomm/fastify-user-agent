import type { FastifyPluginCallback } from 'fastify'
import type { Agent } from 'useragent'

type FastifyUserAgentPlugin = FastifyPluginCallback<fastifyUserAgent.FastifyUserAgentOptions>

declare module 'fastify' {
  interface FastifyRequest {
    /** Missing with a custom name, null until the configured hook runs. */
    userAgent?: Agent | null
  }
}

declare namespace fastifyUserAgent {
  export type UserAgent = Agent

  export interface FastifyUserAgentOptions {
    /** Request property to decorate. Defaults to 'userAgent'. */
    name?: string | symbol
    /** Request hook that parses the header. Defaults to 'onRequest'. */
    hook?: 'onRequest' | 'preValidation' | 'preHandler' | 'onResponse' | 'onTimeout'
  }

  export const fastifyUserAgent: FastifyUserAgentPlugin
  export { fastifyUserAgent as default }
}

declare function fastifyUserAgent (...args: Parameters<FastifyUserAgentPlugin>): ReturnType<FastifyUserAgentPlugin>
export = fastifyUserAgent
