<template>
    <div class="">
        <div class="xl:col-span-3">
            <div v-if="!isMobile" class="text-lg font-bold uppercase">{{ $t('notifications') }}</div>
            <MobileQuickNav v-else :title="$t('notifications')" @back="backHandler"></MobileQuickNav>

            <div class="max-w-[800px] grid grid-cols-3 relative mt-5">
                <button v-for="(t, i) in types" :key="t" class="p-3 text-sm  truncate" :class="{'text-primary': selectedTypeIndex == i}" @click="selectedTypeIndex = i">{{ $t(t) }}</button>
                <div class="h-[3px] position-indicator transition-all duration-300 absolute bottom-0" :style="typeIndicatorPosition"></div>
            </div>
            <div :class="{'px-4': isMobile}" class="mt-10">
                <div class="flex flex-col md:flex-row justify-center md:justify-between text-xs items-center md:items-center notification-container">
                    <div v-if="config.public.MERCHANT == 'jolibet'" class="hint-text-color">{{ $t('notification_will_auto_delete_day', {number: '15'}) }}</div>
                    <div v-else class="hint-text-color notiifcation-hint-text-color">{{ $t('notification_desc') }}</div>
                    <!-- <button v-if="readAll" @click="readNotice('all')" class="mt-3 md:mt-0 btn outline-black">{{ $t('mark_all_as_read') }}</button> -->
                </div>
                <div v-if="!loading" class="mt-5 text-sm">
                    <div @click="getDetails(toRaw(n))" v-for="n in rows" :key="n.noticeId" class="rounded-md py-4 px-6 md:py-6 md:px-8 bg-info mb-5">
                        <div class="flex flex-col md:flex-row justify-between">
                            <div class="font-semibold flex items-center"><div v-if="n.is_read == 0" class="w-2 h-2 rounded-full notification-bullet mr-2"></div>[{{ n.title }}]</div>
                            <div class="pt-2 pl-5 md:pt-0 md:pl-0 text-xs">{{ n.created }}</div>
                        </div>
                        <div class="mt-3 md:mt-5" v-html="n.message"></div>
                    </div>
                </div>
                <div class="mt-10" v-else>
                    <div class="skeleton w-full h-28 mb-5"></div>
                    <div class="skeleton w-full h-28 mb-5"></div>
                    <div class="skeleton w-full h-28"></div>
                </div>
                <div v-if="!loading && !rows.length" class="mt-5 text-sm">
                    <div class="text-center">{{ $t('no_record') }}</div>
                </div>
                <Pagination v-model="page" :totalPages="totalPages" :totalItems="totalItems"/>
            </div>
        </div>

        <Modal :show="showDetails" @close="closeDetails">
            <button class="absolute top-4 right-4" @click="closeDetails">
                <Icon v-if="config.public.IS_NEW_ICON" iconClass="icon-close w-4 h-4"></Icon>
                <img v-else src="~/assets/img/icons/close.svg" alt="close" class="w-4 h-4">
            </button>
            <div class="text-lg font-bold mb-5 pt-5">{{ details?.title }}</div>
            <div class="max-w-[500px] pt-0 md:mb-5 mx-auto">
                <img v-if="details?.path" class="max-h-[200px] mx-auto" :src="details.path" />
                <div class="mt-5" v-if="details?.notice">
                    <div v-html="details?.notice"></div>
                </div>
            </div>
        </Modal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { $api, $toast } = useNuxtApp()
const { isMobile } = useDevice()

definePageMeta({
    layout: 'account',
    middleware: ['auth']
})

const router = useRouter()
const route = useRoute()
const localePath = useLocalePath()
const backHandler = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/account'))
    }
    else {
        router.back()
    }
}

const types = [] //['promotions', 'system', 'payment']
const selectedTypeIndex = ref(0)
const typeIndicatorPosition = computed(() => {
    return {
        width: `${100 / types.length}%`, 
        left: `${selectedTypeIndex.value / types.length * 100}%`
    }
})

const loading = ref(true)
// const readAll = ref(0)
const getNotice = async() => {
    loading.value = true
    const res = await $api('notice/notice-list', {
        page: page.value
    })
    loading.value = false
    if(!res.status){
        $toast(res.status, res.msg)
        return
    }

    if (res?.is_v3) {
        totalPages.value = 1;
        totalItems.value = res.data.length;
        pages.value[0] = res.data
    } else {
        const currentPage = parseInt(res.data.currentPage)
        totalPages.value = res.data.totalPage;
        totalItems.value = res.data.item.length;
        pages.value[currentPage - 1] = res.data.item
    }
}

onMounted(() => {
    getNotice()
    nextTick(() => {
        if ('noti' in route.query) {
            getDetails({ noticeId: route.query.noti })
        }
    })
})

/* pagination and items */
const pages = ref([])
const page = ref(1)
watch(page, (n) => {
	if (!pages.value[page.value - 1]) {
		getNotice()
	}
})
const totalPages = ref(0)
const totalItems = ref(0)

const rows = computed(() => {
	if (pages.value[page.value - 1]) {
		return pages.value[page.value - 1]
	}
	return []
})


const dashboardStore = useDashboardStore()

//read it
const readNotice = async (id) => {
    let param = {
        noticeId: id
    }
    // if (r == 'all') { 
    //     param.all = true 
    // } 
    // else { 
    //     param.noticeId = r.noticeId
    // }
    const res = await $api('notice/update-unread', param)
    if(!res.status){
        $toast(res.status, res.msg)
        return
    }

    dashboardStore.data.notification--
    getNotice()
}

//details
const showDetails = ref(false)
const details = ref()
const getDetails = async(r) => {
    const res = await $api('notice/notice-details', {
        noticeId: r.noticeId
    })
    if(!res.status){
        $toast(res.status, res.msg)
        return
    }
    details.value = res.data
    showDetails.value = true

    if (r.is_read == 0) {
        readNotice(r.noticeId)
    }
    crmNotice(r)
}

const crmNotice = async(r) => {
    const res = await $api('notice/crm', {
        noticeId: r.noticeId
    })
    if(!res.status){
        $toast(res.status, res.msg)
        return
    }
}

const closeDetails = () => {
    showDetails.value = false
    let qNew = { ...route.query }
    delete qNew.noti;
    router.replace({ query: qNew });
}
</script>