export default defineNuxtPlugin(nuxtApp => {
    const seoMetaStore = useSeoMetaStore()
    const route = useRoute()
    const { $i18n } = useNuxtApp()
    const { t, locale, locales } = $i18n
    const { isMobile, isDesktop, isIos } = useDevice()
    const config = useRuntimeConfig()
    const { $getData } = useNuxtApp()
    const mainStore = useMainStore()
    const url = useRequestURL()
    const domain = url.origin

    const cacheKey = `seo`
    const resData = useState(`${cacheKey}`, '')
    const resFetching = useState(`${cacheKey}_loading`, () => true)

    const cacheKey2 = `seo_footer`
    const resData2 = useState(`${cacheKey2}`, '')
    const resFetching2 = useState(`${cacheKey2}_loading`, () => true)

    const cacheKey3 = `seo_canonical`
    const resData3 = useState(`${cacheKey3}`, '')
    const resFetching3 = useState(`${cacheKey3}_loading`, () => true)

    const { ssrContext } = useNuxtApp()

    const getTitle = (seoPath = true) => {
        let rawPath
        if (process.server) {
            rawPath = ssrContext.payload.path
        } else if (process.client) {
            if (typeof history !== 'undefined') {
                rawPath = history.state.current
            } else {
                rawPath = route.path
            }
        }

        let path = rawPath
        locales.value.forEach((e) => {
            path = path.replace(`/${e.code}`, '')
        })
        path = path.split('?')[0]

        let returnPath = ''
        if (seoPath && (path == '' || path == '/')) {
            returnPath = 'home'
        } else if (seoPath && (path == '/lucky-spin')) {
            returnPath = 'luckyspin'
        } else if (seoPath && (path == '/app')) {
            returnPath = 'download'
        } else {
            returnPath = path.replace('/', '')
        }

        if (route?.params?.provider) {
            let params_provider = route?.params?.provider;
            returnPath = returnPath.replace(`/${params_provider}`, '');
        }

        return returnPath
    }

    const basePath = computed(() => { return getTitle() })

    const setMeta = async () => {
        await seoMetaStore.initSeoMeta(config, $getData, cacheKey, resData, resFetching)
        await seoMetaStore.initSeoMetaFooter(config, $getData, cacheKey2, resData2, resFetching2)
        await seoMetaStore.initSeoMetaCanonical(config, $getData, cacheKey3, resData3, resFetching3)

        const pathLeft = getTitle();
        const pathRight = route.params.provider ? route.params.provider.toLowerCase() : '';
        const titleFallback = pathLeft.split('/')[0]

        const pathRightUpper = pathRight.toUpperCase();
        const title = `${pathLeft}${pathRightUpper && pathRightUpper != 'ALL' ? `/${pathRightUpper}` : ''}`

        const metaObject = seoMetaStore.setSeoMeta(config, isMobile, route, mainStore, $i18n, domain, locale.value, title, titleFallback, isDesktop, isIos)
        seoMetaStore.setSeoMetaFooter(config, domain, locale.value, title, titleFallback, config.public.MERCHANT == 'pesobet' || config.public.MERCHANT == 'peso88')
        if (process.server) {
            return metaObject
        } else if (process.client) {
            useHead(metaObject)
        }
    }

    return {
        provide: {
            setMeta,
        }
    };
});