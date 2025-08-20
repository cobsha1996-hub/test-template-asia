import getDomainCountry from "@/assets/js/getDomainCountry"
import { decode } from "../server/helper/utils"

export default defineNuxtRouteMiddleware(async (to, from) => {
    const config = useRuntimeConfig()

    // only run on server side
    if (process.client) return
    
    let [path, lang] = to.name.split('___')
    if (['google-auth', 'line-auth', 'telegram-auth'].includes(path)) return
    const { $i18n } = useNuxtApp()
    const user = useCookie('user')

    const redirect_locale = useCookie('redirect_locale', { path: '/' });
    if (redirect_locale.value) {
        var setLocale = redirect_locale.value;
        redirect_locale.value = null;
        redirect_locale.expires = new Date(0);
        return navigateTo(`/${setLocale}${to.href}`, {
            redirectCode: 301,
            replace: true
        })
    }

    if (['uea8'].includes(config.public.MERCHANT) && !user.value) {
        const { host } = useRequestURL()
        if (!lang && config.public.FORCE_LOCALES_DOMAIN) {
            let found = false;
            let targetLocale = config.public.DEFAULT_LOCALE;
            for (let k in config.public.FORCE_LOCALES_DOMAIN) {
                for (let j = 0; j < config.public.FORCE_LOCALES_DOMAIN[k].length; j++) {
                    if (host.indexOf(config.public.FORCE_LOCALES_DOMAIN[k][j]) > -1) {
                        targetLocale = k
                        found = true
                        break;
                    }
                }
                if (found) {
                    break;
                }
            }
            if (found) {
                return navigateTo(`/${targetLocale}/`, {
                    redirectCode: 301,
                    replace: true
                })
            };
        }

        if (config.public.LOCALES_DOMAIN) {
            // find if current domain belong to a country
            let domainCountry = getDomainCountry(config, host) || 'th'
            if (['my', 'sg', 'ph'].includes(domainCountry) && (!lang || (lang.indexOf('my') < 0 && lang.indexOf('sg') < 0 && lang.indexOf('ph') < 0))) {
                return navigateTo(`/en-${domainCountry}/`, {
                    redirectCode: 301,
                    replace: true
                })
            }
            else if (!['my', 'sg', 'ph'].includes(domainCountry) && (!lang || lang.indexOf('my') > -1 || lang.indexOf('sg') > -1 || lang.indexOf('ph') > -1)) {
                return navigateTo(`/en-${domainCountry}/`, {
                    redirectCode: 301,
                    replace: true
                })
            }
        }
    }

    // if (user.value) {
    //     try {
    //         const decodeUser = JSON.parse(decode(user.value))
    //         const userDefaultLang = decodeUser.default_lang
    //         // return if lang is same as user's default lang
    //         if (!userDefaultLang || userDefaultLang == lang) return

    //         const [userLangCode, userCountryCode] = userDefaultLang.split("-")
    //         const currentLanguageMatch = $i18n.locales.value.find(l => (l.countryCode == userCountryCode && l.code == lang))
    //         if (!currentLanguageMatch) {
    //             const nextRoute = lang ? to.href.replace(lang, userDefaultLang) : `/${userDefaultLang}${to.href}`
    //             return navigateTo(nextRoute, {
    //                 redirectCode: 301,
    //                 replace: true
    //             })
    //         }
    //         return
    //     }
    //     catch (err) {
    //         // console.log(err);
    //     }
    // }

    //redirect to locale based on userSelectedLanguage
    const cookieLocale = useCookie('usrSelectedLang');
    if (cookieLocale.value && cookieLocale.value != lang && path == 'index') {
        if ($i18n.locales.value.find(x => x.code == cookieLocale.value)) {
            return navigateTo(`/${cookieLocale.value}`, {
                redirectCode: 301,
                replace: true
            });
        }
    }

    // skip if already has locale
    if (lang) return

    try {
        const headers = useRequestHeaders()
        let targetLocale = config.public.DEFAULT_LOCALE
        const { host } = useRequestURL()
        let found = false

        // redirect to locale based on FORCE_LOCALES_DOMAIN 
        if (config.public.FORCE_LOCALES_DOMAIN) {
            for (let k in config.public.FORCE_LOCALES_DOMAIN) {
                for (let j = 0; j < config.public.FORCE_LOCALES_DOMAIN[k].length; j++) {
                    if (host.indexOf(config.public.FORCE_LOCALES_DOMAIN[k][j]) > -1) {
                        targetLocale = k
                        found = true
                        break;
                    }
                }
                if (found) {
                    break;
                }
            }
        }

        // redirect to locale based on cf-ipcountry
        if (!found) {
            let headers = useRequestHeaders()
            let ipCountry = headers['cf-ipcountry']?.toLowerCase();
            if (ipCountry) {
                let countryLocale = $i18n.locales.value.find(l => l.countryCode == ipCountry && l.isCountryDefault) || $i18n.locales.value.find(l => l.countryCode == ipCountry)
                if (countryLocale) {
                    targetLocale = countryLocale.code
                }
                else {
                    let domainCountry = config.public.LOCALES_DOMAIN ? getDomainCountry(config, host) : ipCountry
                    let englishLang = $i18n.locales.value.find(l => l.code == `en-${domainCountry}`)
                    if (englishLang) {
                        targetLocale = englishLang.code
                    }
                }
            }
        }

        return navigateTo(`/${targetLocale}${to.href}`, {
            redirectCode: 301,
            replace: true
        })
    }
    catch (err) {
    }
})