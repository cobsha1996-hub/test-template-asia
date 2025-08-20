export default defineNuxtRouteMiddleware(async (to, from) => {
    const user = useUserStore()
    const { $i18n } = useNuxtApp()
    if (user.loggedIn) {
        return navigateTo(`/${$i18n.locale.value}/referral-user`)
    }
})