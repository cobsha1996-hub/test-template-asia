<template>
    <div :class="containerClass">
        <div class="overflow-x-auto light-scrollbar-h">
            <!-- CARD VIEW -->
            <div v-if="useCardLayout">
                <div v-if="rows.length > 0">
                    <slot name="body" :rows="rows"></slot>
                </div>
                <div v-else class="text-center py-4 text-xs">{{ $t('no_record') }}</div>
            </div>

            <!-- TABLE VIEW -->
            <table v-else class="user-table">
                <tbody v-if="rows.length > 0" class="relative">
                    <slot name="head" :rows="rows"></slot>
                    <slot name="body" :rows="rows"></slot>
                </tbody>
                <tbody v-else>
                    <tr>
                        <td :colspan="10" class="text-center py-4">{{ $t('no_record') }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div ref="bottomAnchor" class="h-5 w-full"></div>
    </div>
</template>

<script setup>
const props = defineProps({
    api: {
        type: String,
        required: true
    },
    payload: Object,
    wrapText: Boolean,
    containerClass: String,
    columns: Array,
    useCardLayout: { type: Boolean, default: false },
})

const emit = defineEmits(['data'])
const items = ref([])

/* rows per page */
const rowsPerPage = ref(10)

onBeforeMount(() => {
    const savedRowsPerPage = localStorage.getItem('tableRowsPerPage')
    if (savedRowsPerPage) {
        rowsPerPage.value = parseInt(savedRowsPerPage)
    }
})

/* pagination and items */
const pages = ref([])
const page = ref(1)
watch(page, (n) => {
    if (!pages.value[page.value - 1]) {
        getList()
    }
})

const totalPages = ref(0)
const totalItems = ref(0)

const { $toast, $api } = useNuxtApp()
const loading = ref(true)

/* get data from API */
const getList = async (force) => {
    if (!force && loading.value) return
    loading.value = true
    let payload = { ...props.payload } || {}
    if (!props.payload?.page) {
        payload.page = page.value
    }

    const res = await $api(props.api, payload)
    if (!res.status) {
        $toast(false, res.msg)
        return
    }

    if (res?.is_v3) {
        if (typeof res.pagination != 'undefined' && res.pagination) {
            const currentPage = parseInt(res.pagination.current_page)
            totalPages.value = res.pagination.last_page
            totalItems.value = res.pagination.total
            let itemList = res.data

            items.value = [...items.value, ...itemList]
        }
    } else {
        if (typeof res.data.pagination != 'undefined' && res.data.pagination) {
            const currentPage = parseInt(res.data.pagination.current)
            totalPages.value = res.data.pagination.pageCount
            totalItems.value = res.data.pagination.totalItemCount
        }
        let itemList = res.data.item || res.data.values || res.data.referree_list || []
        items.value = [...items.value, ...itemList]
    }

    loading.value = false
    emit('data', res) 


}

onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll)
})

onMounted(() => {
    getList(true)
    window.addEventListener('scroll', handleScroll)
})

const handleScroll = () => {
    if (isBottomAnchorInView() && loading.value === false && page.value < totalPages.value) {
        page.value++
    }
}

const bottomAnchor = ref()
const isBottomAnchorInView = () => {
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight
    const box = bottomAnchor.value
    if (!box) return
    const rect = box.getBoundingClientRect()
    return rect.bottom <= viewportHeight
}

const rows = computed(() => items.value)

defineExpose({
    rows,
    pages,
    page,
    totalPages
})
</script>

<style scoped>
.scroll-tip {
    visibility: hidden;
    transition: all 0.3s;
    max-width: 0;
}

.scroll-tip.show {
    visibility: visible;
    max-width: 340px;
}
</style>
