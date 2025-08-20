import dogForm from 'vue-dog-form'

export default defineNuxtPlugin(nuxtApp => {
    const config = useRuntimeConfig()
    const { $i18n } = useNuxtApp()
    const countryStore = useCountryStore()
    nuxtApp.vueApp.use(dogForm, {
        message(error) {
            const translateKey = `error_${error.type}`
            return error.value?.n ? $i18n.t(translateKey, { n: error.value.n }) : $i18n.t(translateKey)
        },
        customRules: {
            validphoneRegister: {
                rule(val) {
                    let vals = val.split('-')
                    if (vals.length < 2 || !vals[1] || (config.public.MERCHANT == '' && vals[1] && !['06', '08', '09'].includes(vals[1].slice(0, 2)))) {
                        return {
                            type: 'validphone',
                            value: {}
                        }
                    }
                    let minLen = 10;
                    if (['fastpokies'].includes(config.public.MERCHANT)) {
                        let cc = val.slice(0, 2);
                        const country = countryStore.data.find(c => c.code == cc)
                        if (country) {
                            let dialMinLength = parseInt(country.mobileno_length_min) || 5
                            let dialMaxLength = parseInt(country.mobileno_length_max) || 10
                            minLen = dialMaxLength
                        }
                    }
                    var getValue = val.replaceAll("-", '')
                    if (getValue.length < parseInt(minLen)) {
                        return {
                            type: 'minlength',
                            value: {
                                n: minLen
                            }
                        }
                    }
                    return {}
                }
            },
            validpassword: {
                rule(val) {
                    // const minLen = ['goat77'].includes(config.public.MERCHANT) ? 7 : 8;
                    const minLen = 6;
                    if (val.length < parseInt(minLen)) {
                        return {
                            type: 'minlength',
                            value: {
                                n: minLen
                            }
                        }
                    }

                    // const maxLen = ['goat77'].includes(config.public.MERCHANT) ? 15 : 16;
                    const maxLen = 16;
                    if (val.length > parseInt(maxLen)) {
                        return {
                            type: 'maxlength',
                            value: {
                                n: maxLen
                            }
                        }
                    }

                    // if (['goat77'].includes(config.public.MERCHANT)) {
                    //     const pattern = new RegExp("(?=.*[1-9])(?=.*[A-Z])(?=.*[-=!@#$%^&*()_+~`]).*");
                    //     if (!pattern.test(val)) {
                    //         return {
                    //             type: 'validpassword',
                    //             value: {}
                    //         }
                    //     }
                    // }
                    return {}
                }
            },

            validphone: {
                rule(val) {
                    if (!['mr8', 'fastpokies', 'powerlah', 'pokiesroad', 'sanuk99', 'roiluck99','nbpay9','gucci13'].includes(config.public.MERCHANT)) {
                        let lengthError = false
                        const [code, number] = val.split('-')
                        const country = countryStore.data.find(c => c.code == code)
                        if (country && number) {
                            const minLength = parseInt(country.mobileno_length_min) || 5
                            const maxLength = parseInt(country.mobileno_length_max) || 13
                            if (number.length < minLength || number.length > maxLength) {
                                lengthError = true
                            }
                        }
                        if (code.length < 2 || !number || lengthError) {
                            return {
                                type: 'validphone',
                                value: {}
                            }
                        }
                    } else {
                        let vals = val.split('-')
                        if (vals.length < 2 || !vals[1]) {
                            return {
                                type: 'validphone',
                                value: {}
                            }
                        }

                    }
                    return {}
                }
            },
            validphoneStaging: {
                rule(val) {
                    if (!['mr8', 'fastpokies', 'powerlah', 'pokiesroad', 'roiluck99'].includes(config.public.MERCHANT)) {
                        let lengthError = false
                        const [code, number] = val.split('-')
                        const country = countryStore.data.find(c => c.code == code)
                        if (country && number) {
                            const minLength = parseInt(country.mobileno_length_min) || 5
                            const maxLength = parseInt(country.mobileno_length_max) || 13
                            if (number.length < minLength || number.length > maxLength) {
                                lengthError = true
                            }
                        }
                        if (code.length < 2 || !number || lengthError) {
                            return {
                                type: 'validphone',
                                value: {}
                            }
                        }
                    } else {
                        let vals = val.split('-')
                        if (vals.length < 2 || !vals[1]) {
                            return {
                                type: 'validphone',
                                value: {}
                            }
                        }

                    }
                    return {}
                }
            },
            message: 'error_validphone' // actually not used since we use the message function above for translation
        }
    })
})