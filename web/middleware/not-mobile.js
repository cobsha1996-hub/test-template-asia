export default defineNuxtRouteMiddleware(async (to, from) => {
    const user = useUserStore()
    const { isMobile } = useDevice()
    const { $i18n } = useNuxtApp()
    if (!user.loggedIn && !isMobile) {
        return navigateTo(`/${$i18n.locale.value}?login=1`)
    }
})