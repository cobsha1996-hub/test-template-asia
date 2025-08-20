export default defineNuxtRouteMiddleware(async (to, from) => {
    const { isMobile } = useDevice();
    const config = useRuntimeConfig();
    const { $i18n } = useNuxtApp()
    if (isMobile && !config.public?.LIVE_CASINO_INHOUSE && to.params.provider) {
        return navigateTo(`/${$i18n.locale.value}/live`)
    }
})