let cachedData = {}

export default defineNuxtPlugin(async (nuxtApp) => {
    const getData = async (url, key, api = false, body) => {
        if (!key) {
            key = url
        }
        try {
            if (cachedData[key] && Date.now() < cachedData[key].expiry) {
                return cachedData[key].data
            }

            let res
            if (api) {
                const { $i18n } = useNuxtApp()
                const [ lang ] = $i18n.locale.value.split('-')

                let options = {
                    method: 'POST',
                    body: { ...body }
                }
                options.body.language = lang
                options.body.langCountry = $i18n.locale.value

                const { data } = await useFetch(`/api/${url}`, options)
                if (data.value.status) {
                    res = {
                        data: data.value.data
                    }
                }
            } else {
                try {
                    res = await $fetch(url)
                } catch (error) {
                    if (error.response?.status === 404) {
                        res = []                      
                    }
                }
            }
            if (res) {
                cachedData[key] = {
                    data: res,
                    expiry: Date.now() + 600000 // cache for 10 minutes
                }
            }
            return res
        } catch (err) {
            return null
        }
    }

    return {
        provide: {
            getData
        }
    }
})