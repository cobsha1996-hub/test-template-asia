<template>
    <div class="h-full">
        <div>
            <div class="blog_bg relative h-full pb-8">
                <BlogContent :loading="loading" :contentData="blogInfo" :popularList="popularData" :suggestList="suggestData" />
            </div>
            <div v-if="isMobile" class="flex-shrink-0">
                <Footer></Footer>
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const dashboardStore = useDashboardStore()
const menuStore = useMenuStore()

if (config.public.ENV != 'production') {
    useServerSeoMeta({
      robots: 'noindex, nofollow',
      googlebot: 'noindex, nofollow'
    })
}

definePageMeta({
    layout: "noheader",
    page: 'blog-id'
});

const { isMobile } = useDevice()
const { $api, $toast } = useNuxtApp()
const route = useRoute()
const localePath = useLocalePath()

const { $getData, $i18n } = useNuxtApp()

const cacheKey = `blog_${$i18n.locale.value}_${route.params.id}`
const resData = useState(`${cacheKey}`, '')
const loading = useState(`${cacheKey}_loading`, () => true)

const blogInfo = useState(`${cacheKey}_blogInfo`, () => {})
const popularData = useState(`${cacheKey}_popularData`, () => [])
const suggestData = useState(`${cacheKey}_suggestData`, () => [])

const getResData = async (serverSide = false) => {
    if (serverSide) {
        const res = await $getData('blog/get-blog-content-details', cacheKey, true, {
            url_title: decodeURIComponent(route.params.id)
        })

        loading.value = false
        if (!res?.data) {
            // do something errorpage / redirect
            return
        }
        resData.value = res.data
    } else {
        const res = await $api('blog/get-blog-content-details', {
            url_title: decodeURIComponent(route.params.id)
        }, cacheKey)
        loading.value = false
        if (!res.status) {
            $toast(res.status, res.msg)
            // do something errorpage / redirect
            return
        }
        resData.value = res.data
    }

    let blogObj = resData.value?.blog[0] || {}
    let popular = resData.value?.latest || []
    let suggest = resData.value?.category || []

    blogInfo.value = blogObj
    popularData.value = popular
    suggestData.value = suggest
}

onServerPrefetch(async () => {
    await getResData(true)
})

watch([() => dashboardStore.ready, () => menuStore.ready], ([dashboardReady, menuReady]) => {    
    if (dashboardReady && menuReady) {
        if (!(menuStore.data?.blog && menuStore.data?.blog[dashboardStore.data.currency] == 1)) {
            navigateTo(localePath('/'));
        }
    }
});

onMounted(async () => {
    if (loading.value) {
        await getResData()
    }

    if (!resData?.value) {
        navigateTo(localePath('/blog'))
        return
    }
})
</script>