export default defineNuxtRouteMiddleware(async (to, from) => {
    const config = useRuntimeConfig()
    const { $i18n } = useNuxtApp()

    if (['mr8','powerlah','ew8','pokiesroad','fastpokies','uf9'].includes(config.public.MERCHANT) && ['production'].includes(config.public.MERCHANT)) {
        return navigateTo(`/${$i18n.locale.value}`)
    } else if (['mr8','powerlah','ew8','pokiesroad','fastpokies'].includes(config.public.MERCHANT) && !['production'].includes(config.public.MERCHANT)) {
        return navigateTo(`/${$i18n.locale.value}`)
    }
})