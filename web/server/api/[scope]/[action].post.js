import routes from '../../apiRoutes/routes'
import routesV3 from '../../apiRoutes/routesV3'
import { getDomains } from '../../helper/domain_injector'

const config = useRuntimeConfig()
// create a whitelist for accepting request
let domains = []
if (config.DOMAINS) {
	domains = config.DOMAINS.split(',')
}
const protocols = ['http', 'https']
const subdomains = ['', 'www.']

if (config.SUBDOMAINS) {
    (config.SUBDOMAINS.split(',')).forEach(s => {
		subdomains.push(`${s}.`, `www.${s}.`)
	})
}
let whitelist = []

for (let d in domains) {
    for (let p in protocols) {
        for (let s in subdomains) {
			whitelist.push(`${protocols[p]}://${subdomains[s]}${domains[d]}`)
        }
    }
}

const isWhitelist = async (event) => {
    if (!event.node.req.headers.origin) return true

    if(config.public.MERCHANT == 'champ191' && config.public.ENV == 'staging'){
      let injected_whitelist = await getDomains()
      return injected_whitelist.indexOf(event.node.req.headers.origin) > -1
    }
    else return whitelist.indexOf(event.node.req.headers.origin) > -1
}

export default defineEventHandler(async (event) => {
    // check if origin is whitelisted
    let whitelist_check = await isWhitelist(event);
    
    if (!whitelist_check) {
        event.node.res.statusCode = 403
        event.node.res.end('Not allowed by CORS')
        return
    }
    
    let routesToUse = config?.API_VERSION == 3 ? routesV3 : routes
    if (['v3-'].some((el) => event.node.req.headers['host'].startsWith(el)) && config?.API_DOMAIN_V3) {
        routesToUse = routesV3
    }

    // check if it's a valid route
    if (routesToUse[event.context.params.scope] && typeof routesToUse[event.context.params.scope][event.context.params.action] == 'function') {
        try {
            const r = await routesToUse[event.context.params.scope][event.context.params.action](event)
            appendHeader(event, 'Cache-Control', 'no-cache, no-store, must-revalidate')
            return r
        }
        catch(err) {
            console.log(err)
            return {
                success: false,
                status: false,
                message: 'Server Error',
                data: {}
            }
        }
    }
    else {
        event.node.res.statusCode = 404
        event.node.res.end('Not Found')
        return
    }
})  