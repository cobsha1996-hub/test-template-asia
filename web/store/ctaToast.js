import { defineStore } from 'pinia'

export const useCtaToastStore = defineStore('cta-toast', {
    state: () => {
        return {
            show: false,
            label: '',
            type: '',
            value: '',
            topImage: '',
            redirect: {
                url: '',
                label: '',
            },
        }
    },
    actions: {
        handleClose() {
            this.show = false
            setTimeout(() => {
                this.label = ''
                this.type = ''
                this.value = ''
                this.topImage = ''
                this.redirect = {
                    url: '',
                    label: '',
                }
            }, 500)
        },
        showToast(label, type, value, value2) {
            this.handleRedirect()
            this.handelPageImage()
            
            this.label = label
            this.type = type
            this.value = value
            this.show = true
            
        },
        handleRedirect() {
            const { $i18n } = useNuxtApp()
            const { t, locale, locales } = $i18n
            const route = useRoute()

            let path = route.path
            locales.value.forEach((e) => {
                path = path.replace(`/${e.code}/`, '')
            })
            if(path.includes('angpow')) {
                this.redirect.label = 'deposit'
                this.redirect.url = 'deposit'
            }else if(path.includes('lucky-spin') || path.includes('luckyspin')) {
                this.redirect.label = 'deposit'
                this.redirect.url = 'deposit'
            }else {
                this.redirect.label = 'deposit'
                this.redirect.url = 'deposit'
            }

        },
        handelPageImage() {
            const { $i18n } = useNuxtApp()
            const { t, locale, locales } = $i18n
            const route = useRoute()

            let path = route.path
            locales.value.forEach((e) => {
                path = path.replace(`/${e.code}/`, '')
            })
            if(path.includes('angpow')) {
                this.imageClass = 'angpow_cta_image'
            }else if(path.includes('lucky-spin') || path.includes('luckyspin')) {
                this.imageClass = 'luckyspin_cta_image'
            }else {
                this.imageClass = 'default_cta_image'
            }
        }
    },
})