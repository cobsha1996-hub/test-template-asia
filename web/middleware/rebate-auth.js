export default defineNuxtRouteMiddleware(async (to, from) => {
    const config = useRuntimeConfig()
    const userStore = useUserStore()
    const { isMobile } = useDevice()
    const { $i18n } = useNuxtApp()

    const allowedMerchants = ['champ191', 'aw8', 'dis88', 'finbet8', 'gcwin99', 'jolibet', 'jw8', 'wic11', 'nepal', 'siam66', 'uea8', 'wawin8', 'ime88', 'khalti88', 'siam345', 'siam369', 'nex8v2', 'papua', 'jaya11','sanuk99']
    if (!userStore.loggedIn) {
        if (([1].includes(config.public?.TMPL_TYPE) || allowedMerchants.includes(config.public.MERCHANT)) && !isMobile) {
            return navigateTo(`/${$i18n.locale.value}?login=1`)
        } else {
            if (![1].includes(config.public?.TMPL_TYPE) && !allowedMerchants.includes(config.public.MERCHANT)) {
                return false
            } else {
                return true
            }
        }
    } else {
        return true
    }
})