export default defineNuxtRouteMiddleware(() => {
    const { isMobile } = useDevice()
    if (!isMobile) {
        return navigateTo(`/profile`)
    }
})