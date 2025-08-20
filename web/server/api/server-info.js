export default defineEventHandler(async (event) => {
    const params = getQuery(event)

    if (params?.debug && params['debug'] == '13579') {
        const config = useRuntimeConfig()
        let headers = getHeaders(event)
        delete headers['x-server-addr']
        headers['API_DOMAIN_V1'] = config.API_DOMAIN
        headers['API_DOMAIN_V3'] = config.API_DOMAIN_V3 
        event.node.res.end(JSON.stringify(headers, undefined, 4));
    } else {
        event.node.res.statusCode = 403
        event.node.res.end('Forbidden.')
    }
})