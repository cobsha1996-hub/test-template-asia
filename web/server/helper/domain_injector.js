const config = useRuntimeConfig()
const whitelist = []
let res = ''
async function getDomains() {
    if (whitelist.length) {
        return whitelist
    }

    try {
        let domainList = `${config.public.COMMON_BUCKET}web_asset/domain_list/${config.public.MERCHANT}/list.json`;
        res = await $fetch(domainList);
    }
    catch (e) {
        console.log('external domain list not found');
    }

    let domains = [];

    if (config.DOMAINS) {
        domains = config.DOMAINS.split(',')
        if (res && res.domains) {
            let externalDomains = res.domains.split(',');
            domains.push(...externalDomains);
        }
    }

    const protocols = ['http', 'https']
    const subdomains = ['', 'www.']

    if (config.SUBDOMAINS) {
        // let temp_subdomains = config.SUBDOMAINS.split(',')
        // if (res.subdomains) {
        //     let externalSubDomains = res.subdomains.split(',');
        //     temp_subdomains.push(...externalSubDomains);
        // }
        config.SUBDOMAINS.split(',').forEach(s => {
            subdomains.push(`${s}.`, `www.${s}.`)
        })
    }


    let uniqueDomains = [...new Set(domains)]
    let uniqueSubDomains = [...new Set(subdomains)]

    for (let d in uniqueDomains) {
        for (let p in protocols) {
            for (let s in uniqueSubDomains) {
                whitelist.push(`${protocols[p]}://${uniqueSubDomains[s]}${uniqueDomains[d]}`)
            }
        }
    }
    return whitelist;
}

export {
    getDomains
}