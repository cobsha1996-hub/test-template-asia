export default defineNuxtRouteMiddleware(async (to, from) => {
    const config = useRuntimeConfig();
    const userStore = useUserStore()
    if (!config.public?.FORGOT_PASSWORD_PAGE) {
        const { $i18n } = useNuxtApp()
        return navigateTo(`/${$i18n.locale.value}}`)
    } else if (userStore.loggedIn) {
        return abortNavigation()
    }
})