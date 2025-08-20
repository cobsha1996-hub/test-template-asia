import {cache} from '~/assets/js/cache'

let clearReqKeysTimer = null
const clearReqKeys = () => {
    clearTimeout(clearReqKeysTimer)
    clearReqKeysTimer = setTimeout(() => {
        let rka = {}
        try {
            rka = JSON.parse(window.localStorage.getItem('reqKeys')) || {}
        } catch (e) {
            // handle if localStorage items amended intentionally
            rka = {}
        }

        let rkaKeys = Object.keys(rka);

        rkaKeys.forEach((k) => {
            if (!rka[k]?.blocked) delete rka[k]
        })
        if (Object.keys(rka).length > 0) {
            window.localStorage.setItem('reqKeys', JSON.stringify(rka))
        } else {
            window.localStorage.removeItem('reqKeys')
        }
    }, 15000)
}

export default defineNuxtPlugin(nuxtApp => {
    const config = useRuntimeConfig()
    const userStore = useUserStore()
    const localePath = useLocalePath()
    const route = useRoute()

    /**
     * Call an api specified in apiRoutes
     * @param {string} path - the api path
     * @param {object} params - params to send
     * @param {string} [cacheKey] - optional, if specified, will save and load from cache
     * @returns {Promise}
     */
    const api = async (path, params = {}, cacheKey) => {       
        const { $i18n } = useNuxtApp()
        const {isMobile} = useDevice()
        const [lang] = $i18n.locale.value.split('-')

        // if (typeof window !== 'undefined' && !params.skipSpamCheck) {
        //     const blockTimeMin = 5 // Define block time here
        //     let rka = {}
        //     try {
        //         rka = JSON.parse(window.localStorage.getItem('reqKeys')) || {}
        //     } catch (e) {
        //         // handle if localStorage items amended intentionally
        //         rka = {}
        //     }
            
        //     if (rka[path]) {
        //         let varLastExecTime = typeof rka[path].lastExecTime !== 'undefined' ? rka[path].lastExecTime : null
        //         rka[path].count = typeof rka[path].count !== 'undefined' ? rka[path].count + 1 : 0

        //         if (typeof rka[path].blocked !== 'undefined' && rka[path].blocked) {
        //             // Reset Count if last execution more than 300 seconds and Blocked
        //             if (varLastExecTime && (new Date() - new Date(varLastExecTime)) > (1000*60*blockTimeMin)) {
        //                 rka[path].count = 0
        //                 delete rka[path].blocked
        //             }
        //         } else {
        //             rka[path].lastExecTime = new Date()
        //             // Reset Count if last execution more than 3 seconds and Not Blocked
        //             if (varLastExecTime && (new Date() - new Date(varLastExecTime)) > 3000) {
        //                 rka[path].count = 0
        //             }
        //         }
        //         if (rka[path].count > 4) {
        //             rka[path].blocked = true
        //         }
        //     } else {
        //         rka[path] = {
        //             count: 0,
        //             lastExecTime: new Date(),
        //         }
        //     }

        //     window.localStorage.setItem('reqKeys', JSON.stringify(rka))
        //     clearReqKeys() // Clear localStorage item after 15 second

        //     if (rka[path].count > 4) {
        //         return {
        //             status: false,
        //             msg: $i18n.t('spam_desc', {n: blockTimeMin})
        //         }
        //     }
        // }

        if (cacheKey) {
            if (!cache.ready) {
                await cache.init()
            }
            const cacheRes = await cache.getData(cacheKey)
            if (cacheRes.status) {
                return cacheRes.data
            }
        }

        params.language = lang
        // Temporary added Sai request
        if (path == 'promotion/get-promotion-center-list' && config.public.MERCHANT == 'dee99' && config.public.ENV == 'production') {
            params.language = 'en'
        }
        params.langCountry = $i18n.locale.value

        const isApp = useCookie('isApp')
        let fetchOptions = {
            method: 'POST',
            body: params,
            headers: {
                page: route.path,
                domain: typeof window == 'object' ? window.location.host : '',
                device: isApp.value ? 'app' : isMobile ? 'mobile' : 'desktop',
                lang: $i18n.locale.value
            }
        }
        
        try {
            if (params.skipSpamCheck) {
                delete params.skipSpamCheck
            }
            const res = await $fetch(`/api/${path}`, fetchOptions)
            if (!res.status && (res.code == 1003 || res.code == 1001)) {
                userStore.logout(localePath('/'))
            }
            if (cacheKey) {
                cache.setData(res, cacheKey)
            }
            return res
        }
        catch(err) {
            return {
                status: false
            }
        }
    }

    return {
      provide: {
        api,
      }
    };
  });
  