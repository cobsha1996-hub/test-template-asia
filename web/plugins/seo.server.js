export default defineNuxtPlugin(async (nuxtApp) => {
    const seoStore = useSeoStore()
    try {
        const url = useRequestURL()
        seoStore.domain = url.origin
    } catch(err) {}
})