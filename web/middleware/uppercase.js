export default defineNuxtRouteMiddleware(async (to, from) => {
    const { path, query, hash } = to;
    if (to.params.provider && /[a-z]/.test(to.params.provider)) {
        const nextPath = path.replace(to.params.provider, to.params.provider.toUpperCase())
        const nextRoute = { path: nextPath, query, hash };
        return navigateTo(nextRoute, { redirectCode: 301 });
    }
})