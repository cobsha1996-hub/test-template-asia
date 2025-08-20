export default defineNuxtRouteMiddleware(async (to, from) => {
    const config = useRuntimeConfig();
    const userStore = useUserStore()
    const route = useRoute();
    if(['champ191'].includes(config.public.MERCHANT) && route.query.token) {
        return
    }
    if (['siam345','siam369'].includes(config.public.MERCHANT) || [1].includes(config.public?.TMPL_TYPE)) {
        if (userStore.loggedIn) {
            return navigateTo(`/${$i18n.locale.value}}`)
        }
    } else {
        if (!config.public?.LOGIN_PAGE) {
            const { $i18n } = useNuxtApp()
            return navigateTo(`/${$i18n.locale.value}}`)
        } else if (userStore.loggedIn) {
            return abortNavigation()
        }
    }
})