export default defineNuxtRouteMiddleware(async (to, from) => {
    const user = useUserStore()
    const { $i18n } = useNuxtApp()
    const config = useRuntimeConfig()
    if (['production'].includes(config.public.ENV)) {
        return navigateTo(`/${$i18n.locale.value}`)
    } else {
        return true
    }
})