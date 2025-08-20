<template>
    <div class="h-full">
        <div>
            <div class="blog_bg relative h-full pb-8">
                <Blog :loading="loading" :data="blogList" :dataCategory="blogCategory" />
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
const localePath = useLocalePath()

if (config.public.ENV != 'production') {
    useServerSeoMeta({
      robots: 'noindex, nofollow',
      googlebot: 'noindex, nofollow'
    })
}

definePageMeta({
    layout: "noheader"
});

const { isMobile } = useDevice();
const { $api, $toast } = useNuxtApp()
const { locale } = useI18n()

const { $getData, $i18n } = useNuxtApp()

const cacheKey = `blog_${$i18n.locale.value}`
const resData = useState(`${cacheKey}`, '')
const loading = useState(`${cacheKey}_loading`, () => true)

const blogList = useState(`${cacheKey}_blogList`, () => [])
const blogCategory = useState(`${cacheKey}_blogCategory`, () => [])

const getResData = async () => {
    if (process.server) {
        const res = await $getData('blog/get-blog-content-details', cacheKey, true)
        loading.value = false
        if (!res?.data) {
            // do something errorpage / redirect
            return
        }
        resData.value = res.data
    } else if (process.client) {
        const res = await $api('blog/get-blog-content-details', {}, cacheKey)
        loading.value = false
        if (!res.status) {
            $toast(res.status, res.msg)
            // do something errorpage / redirect
            return
        }
        resData.value = res?.data
    }

    let bl = resData.value.blog.map((e) => {return {
        ...e,
        display: JSON.parse(e.display).find(e => e.language == locale.value)?.name
    }})

    blogList.value = bl

    let displayList = bl.map(e => e.display)
    displayList = new Set(displayList)
    displayList = Array.from(displayList)

    let bc = resData.value.title.map(e => e.name)
    bc = bc.filter(e => displayList.includes(e))
    blogCategory.value = bc
}

onServerPrefetch(async () => {
    await getResData()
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
})
</script>