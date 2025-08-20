export default defineNuxtRouteMiddleware(async (to, from) => {
    const config = useRuntimeConfig();
    const userStore = useUserStore()
    const { $i18n } = useNuxtApp()

    if (['siam345','siam369'].includes(config.public.MERCHANT) || [1].includes(config.public?.TMPL_TYPE)) {
        if (userStore.loggedIn) {
            if (!config.public?.LOGIN_PAGE) {
                return navigateTo(`/${$i18n.locale.value}}`)
            } else{
                return abortNavigation()
            }
        }
    } else {
        var getPathName = to.path.replace(`/${$i18n.locale.value}/`, '');
    
        if (!config.public?.REGISTER_PAGE) {
            let queries = to.query
            if (queries.aff || queries.ref) {
                queries.aff = queries.aff || queries.ref
            }
            let urlString = ''
            for (const [key, value] of Object.entries(queries)) {
                if (urlString == '') { urlString = '?' } else { urlString = `${urlString}&` }
                urlString = `${urlString}${key}=${value}`
            }
    
            if (getPathName == 'register') {
                if (urlString) {
                    return navigateTo(`/${$i18n.locale.value}${urlString}&signup=1`)
                } else {
                    return navigateTo(`/${$i18n.locale.value}?signup=1`)
                }
            }
            
            return navigateTo(`/${$i18n.locale.value}${urlString}`)
    
        } else if (userStore.loggedIn) {
            if (!config.public?.LOGIN_PAGE) {
                return navigateTo(`/${$i18n.locale.value}}`)
            } else{
                return abortNavigation()
            }
        }
    }
})