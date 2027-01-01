import Fastify from 'fastify'
import plugin = require('..')
import defaultPlugin, { fastifyUserAgent, type FastifyUserAgentOptions, type UserAgent } from '..'

const app = Fastify()
app.register(plugin)
app.register(defaultPlugin, { name: Symbol('agent'), hook: 'preValidation' })

const name = 'browser'
const options: FastifyUserAgentOptions = { name, hook: 'preHandler' }
app.register(fastifyUserAgent, options)

declare module 'fastify' {
  interface FastifyRequest {
    [name]?: UserAgent | null
  }
}

app.get('/', request => {
  const family: string | undefined = request.userAgent?.family
  const os: string | undefined = request[name]?.os.family
  const version: string | undefined = request[name]?.toVersion()
  // @ts-expect-error The default property can be missing or not populated yet.
  request.userAgent.family
  // @ts-expect-error Agent fields are typed.
  request.userAgent?.nonexistent
  // @ts-expect-error A custom name does not allow arbitrary request properties.
  request.browzer
  return { family, os, version }
})

// @ts-expect-error Fastify decorator names must be strings or symbols.
app.register(plugin, { name: 123 })
// @ts-expect-error onSend passes a payload before the done callback.
app.register(fastifyUserAgent, { hook: 'onSend' })
