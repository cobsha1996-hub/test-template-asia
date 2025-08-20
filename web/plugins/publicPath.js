export default defineNuxtPlugin(nuxtApp => {
    const config = useRuntimeConfig()
    const pub = (path) => {
        return `${config.public.STATIC_ROOT}${config.public.MERCHANT}${path}?v=${config.public.VERSION}`
    }
  
    return {
      provide: {
        pub
      }
    };
  });
  