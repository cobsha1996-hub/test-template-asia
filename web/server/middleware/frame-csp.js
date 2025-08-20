import { defineEventHandler } from 'h3'

export default defineEventHandler((event) => {
    const { host } = getRequestURL(event)
    const config = useRuntimeConfig()
    
    const allowedOrigins = config.IFRAME_ALLOWED_DOMAIN ?? {}

    const allow = allowedOrigins[host] ?? []
    let cspValue = `frame-ancestors 'none'`
    if (allow.length !== 0) {
        cspValue = `frame-ancestors ${allow.join(' ') || "'none'"}`
    }
    if (config.public.MERCHANT == "champ191" && config?.public?.TURNSTILE_SITE_KEY) {
        cspValue = `frame-ancestors 'self' https://challenges.cloudflare.com; font-src 'self' data:;`
    }
    event.node.res.setHeader('Content-Security-Policy', cspValue)
})