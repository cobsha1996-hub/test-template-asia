export default defineNuxtRouteMiddleware((to, from) => {
  const config = useRuntimeConfig()
  if (config.public?.REMOVE_TRAILING_SLASH) {
    return
  }
  if (to.path !== '/' && to.path.endsWith('/')) {
    const { path, query, hash } = to;
    const nextPath = path.replace(/\/+$/, '') || '/';
    const nextRoute = { path: nextPath, query, hash };
    return navigateTo(nextRoute, { redirectCode: 301 });
  }
})