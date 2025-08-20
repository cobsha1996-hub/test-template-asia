export default defineNuxtRouteMiddleware((to, from) => {
    const config = useRuntimeConfig()
    const { $i18n } = useNuxtApp()

    let allowedPages = [];
    $i18n.locales.value.forEach((l) => {
        allowedPages.push(`/${l.code}`)
        allowedPages.push(`/${l.code}/register`)
        allowedPages.push(`/${l.code}/login`)
        allowedPages.push(`/${l.code}/forgot-password`)
        allowedPages.push(`/${l.code}/referral-user`)
        allowedPages.push(`/${l.code}/deposit`)
        allowedPages.push(`/${l.code}/withdrawal`)
        allowedPages.push(`/${l.code}/profile/bank`)
        allowedPages.push(`/${l.code}/account`)
        allowedPages.push(`/${l.code}/play`)
        allowedPages.push(`/${l.code}/contact-us`)
        allowedPages.push(`/${l.code}/bet-history`)
        allowedPages.push(`/${l.code}/games`)
    })

    
    if (config.public?.IS_LITE_MODE && !allowedPages.includes(to.path)) {
        let [path, lang] = to.name.split('___')
        if (lang) {
            if (path && !['play-play','games-games'].includes(path)) {
                return navigateTo(`/${lang}`, {
                    redirectCode: 301,
                    replace: true
                })
            }
        } else {
            return navigateTo(`/${$i18n.locale.value}`, {
                redirectCode: 301,
                replace: true
            })
        }
    }
});
