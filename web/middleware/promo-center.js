export default defineNuxtRouteMiddleware(async (to, from) => {
    const user = useUserStore()
    const { $i18n } = useNuxtApp()
    const config = useRuntimeConfig()
    // const FRTicket7670 = ['production'].includes(config.public.ENV)
    
    // if(FRTicket7670) {
        // }
        if(!['mr8','powerlah','ew8','pokiesroad','fastpokies','uf9'].includes(config.public.MERCHANT)){
            if (!user.loggedIn) {
                return navigateTo(`/${$i18n.locale.value}`)
            }
        }
    else{
        return true
    }
})