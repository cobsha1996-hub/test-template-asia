import { defineEventHandler } from 'h3'

export default defineEventHandler((event) => {
  const url = event.node.req.url
  const providers = ['/google-auth', '/telegram-auth', '/line-auth', '/whatsapp-auth']
  const matched = providers.find((e) => url.startsWith(e))
  if (matched) {
    // Remove the leading slash for the provider name
    const provider = matched.replace('/', '')
    // Redirect to the static HTML file with provider as a query param
    event.node.res.writeHead(302, { Location: `/social-auth.html?provider=${provider}` })
    event.node.res.end()
    return
  }
})
