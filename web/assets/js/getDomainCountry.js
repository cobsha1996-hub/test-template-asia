/**
 * Find which country that the given domain belongs to
 * @param {object} config - runtime config
 * @param {string} domain
 * @returns 
 */
const getDomainCountry = (config, domain) => {
    let found = false
    let matchedDomain = ''
    for (let k in config.public.LOCALES_DOMAIN) {
        for (let j = 0; j < config.public.LOCALES_DOMAIN[k].length; j++) {
            if (domain.indexOf(config.public.LOCALES_DOMAIN[k][j]) > -1) {
                matchedDomain = k
                found = true
                break;
            }
        }
        if (found) {
            break;
        }
    }
    return matchedDomain
}

export default getDomainCountry
