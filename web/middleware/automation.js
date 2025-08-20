export default defineNuxtRouteMiddleware(async (to, from) => {
    const { $i18n } = useNuxtApp()
    if (to.query && to.query['automation'] && to.query['automation'] == '1920') {
        return true
    } else {
        return navigateTo(`/${$i18n.locale.value}`)
    }
})