# fastify-user-agent
User-agent information plugin for Fastify.

[![ci](https://github.com/Eomm/fastify-user-agent/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Eomm/fastify-user-agent/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/fastify-user-agent)](https://www.npmjs.com/package/fastify-user-agent)
[![neostandard javascript style](https://img.shields.io/badge/code_style-neostandard-brightgreen?style=flat)](https://github.com/neostandard/neostandard)


## Install

```
npm install fastify-user-agent
```

### Compatibility

| Plugin version | Fastify version |
| -------------- |:---------------:|
| `^2.0.0`       | `^5.0.0`        |
| `^1.0.0`       | `^4.0.0`        |


## Usage

The plugin adds a `userAgent` property to the `request` object by parsing the `user-agent` header.  
The object is an [`agent` instance](https://www.npmjs.com/package/useragent#agents-operatingsystem-and-device-instances) and it has the following properties:

- `family` The browser family, or browser name, it defaults to Other.
- `major` The major version number of the family, it defaults to 0.
- `minor` The minor version number of the family, it defaults to 0.
- `patch` The patch version number of the family, it defaults to 0.
- `os` [OperatingSystem instance](https://www.npmjs.com/package/useragent#operatingsystemtostring)
- `device` [Device instance](https://www.npmjs.com/package/useragent#devicetostring)

```js
const fastify = require('fastify')

const app = fastify()
app.register(require('fastify-user-agent'))

app.get('/', async (request, reply) => {
  return request.userAgent
})

app.listen({ port: 3000 })
```


### Options

You can pass the following options during the registration:

| Option | Default | Description |
|--------|---------|-------------|
|`name`  | `userAgent` | Change the `request` property name where the plugin will store the parsed user-agent information. |
|`hook`  | `onRequest` | Choose when to parse the header. Use `onRequest`, `preValidation` or `preHandler` to access the result in a route handler. |

### TypeScript

The plugin declares `request.userAgent` as optional because Fastify's declaration
merging applies even in scopes where the plugin is missing or uses a different
name. The decorated property starts as `null` until the selected hook runs.

For a custom string or symbol, use the same key for registration and the
[Fastify request declaration](https://fastify.dev/docs/latest/Reference/TypeScript/#plugins).

```ts
import Fastify from 'fastify'
import fastifyUserAgent, { type UserAgent } from 'fastify-user-agent'

const name = 'browser'

declare module 'fastify' {
  interface FastifyRequest {
    [name]?: UserAgent | null
  }
}

const app = Fastify()
app.register(fastifyUserAgent, { name })
app.get('/', async request => request[name]?.family)
```


## License

Licensed under [MIT](./LICENSE).
