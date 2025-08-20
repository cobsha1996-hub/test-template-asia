export default defineNuxtPlugin((nuxtApp) => {
    const trackFunc = (id) => {
        if (id.indexOf('reg_btn_') > -1) {
            const click_register_id = useCookie('click_register_id')
            click_register_id.value = id
        }

        if (id.indexOf('deposit_btn_') > -1) {
            const click_deposit_id = useCookie('click_deposit_id')
            click_deposit_id.value = id
        }
    }
    
    nuxtApp.vueApp.directive('track', {
        mounted(el, binding) {
            el.addEventListener('click', () => {trackFunc(binding.value)});
            el.id = binding.value
        },

        beforeUnmount(el, binding) {
            el.removeEventListener('click', () => {trackFunc(binding.value)});
        }
    })
})