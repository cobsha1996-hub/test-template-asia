export default defineNuxtRouteMiddleware((to, from) => {
    const config = useRuntimeConfig()
    const { $i18n } = useNuxtApp()
    
    if (config.public.ENV == 'production') {
        return navigateTo(`/${$i18n.locale.value}/app`)
    } else {
        try {
            const androidDisplaySetting = computed(() => {
                if (config.public.DOWNLOAD_URL_ANDROID && config.public.DOWNLOAD_URL_ANDROID[$i18n.locale.value.split('-')[1]]) {
                    return config.public.DOWNLOAD_URL_ANDROID[$i18n.locale.value.split('-')[1]];
                }
                return "";
            })
            
            const iosDisplaySetting = computed(() => {
                if (config.public.DOWNLOAD_URL_IOS && config.public.DOWNLOAD_URL_IOS[$i18n.locale.value.split('-')[1]]) {
                    return config.public.DOWNLOAD_URL_IOS[$i18n.locale.value.split('-')[1]];
                }
                return "";
            })
        
            let urlDownload
            if (to.query?.android == 1) {
                urlDownload = androidDisplaySetting.value;
            } else if (to.query?.ios == 1) {
                urlDownload = iosDisplaySetting.value;
            }
        } catch (err) {
            console.log('err', err)
        }
    }
    
})