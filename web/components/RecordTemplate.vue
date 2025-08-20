<template>
    <slot name="head" :columns="columns" :headers="headers"></slot>

    <slot v-if="loading" name="body" :loading="true"></slot>
    <slot v-else name="body" :columns="columns" :headers="headers" :body="body" :summary_header="summary_header" :loading="false" :recordcount="body.length"></slot>
    <slot name="foot" :summary="summary"></slot>
    <slot name="pagination" :page="page" :totalPages="totalPages" :totalItems="totalItems"></slot>
    <!-- <div class="pt-4">
        <Pagination v-model="page" :totalPages="totalPages" :totalItems="totalItems"/>
    </div> -->
</template>

<script setup>
const props = defineProps({
	api: {
		type: String,
		required: true
	},
	payload: Object,
	modifier: Function,
    modifier2: Function,
    forceLimit: Number,
    pagePagination: Number
})

const emit = defineEmits(['data'])

watch(() => props.pagePagination, (n) => {
	page.value = n
})

/* rows per page */
const rowsPerPage = ref(10)

const rowsChangeHandler = (v) => {
	rowsPerPage.value = v
	pages.value = []
	page.value = 1
	getList()
	localStorage.setItem('tableRowsPerPage', v)
}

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
	getList()
})
const totalPages = ref(0)
const totalItems = ref(0)

const { $toast, $api} = useNuxtApp()
const loading = ref(true)

//used for different data structure
const columns = ref([])
const headers = ref([])
const body = ref([])
const summary_header = ref([])
const summary = ref([])

const getList = async (force) => {
	if (!force && loading.value) return
	loading.value = true
	let payload = { ...props.payload } || {}
	if (!props.payload?.page) {
		payload.page = page.value
	}

	const res = await $api(props.api, payload)
	if (!res.status) {
		// $toast(false, t('server_busy_text'))
		$toast(false, res.msg)
		return
	}

    // if (res?.is_v3) {
    //     //used for different data structure
    //     headers.value = res.headers
    //     body.value = res.body || res.values // ?????? api return different with naming 

    //     columns.value = res.columns
    //     summary_header.value = res.summary_header
    //     summary.value = res.page_summary

    //     if (props.modifier2) {        
    //         let pageBody = []
    //         body.value.forEach(entry2 => {
    //             pageBody.push(props.modifier2(entry2))
    //         })
    //         body.value = pageBody;
    //     }

    //     if (typeof res.pagination != 'undefined' && res.pagination) {
    //         const currentPage = parseInt(res.pagination.current_page)
    //         totalPages.value = res.pagination.last_page
    //         totalItems.value = res.pagination.total
    //         let itemList = res.data
    //         if (props.forceLimit) {
    //             itemList = itemList.slice(0, props.forceLimit)
    //         }
    //         if (props.modifier) {
    //             let pageData = []
    //             itemList.forEach(entry => {
    //                 pageData.push(props.modifier(entry))
    //             })
    //             pages.value[currentPage - 1] = pageData
    //         }
    //         else {
    //             pages.value[currentPage - 1] = itemList
    //         }
    //     }
    // } else {
        //used for different data structure
        headers.value = res.data.headers
        body.value = res.data.body || res.data.values // ?????? api return different with naming 

        columns.value = res.data.columns
        summary_header.value = res.data.summary_header
        summary.value = res.data.page_summary

        if (props.modifier2) {        
            let pageBody = []
            body.value.forEach(entry2 => {
                pageBody.push(props.modifier2(entry2))
            })
            body.value = pageBody;
        }

        if (typeof res.data.pagination != 'undefined' && res.data.pagination) {
            const currentPage = parseInt(res.data.pagination.current)
            totalPages.value = res.data.pagination.pageCount
            totalItems.value = res.data.pagination.totalItemCount
            let itemList = res.data.item || res.data.values
            if (props.forceLimit) {
                itemList = itemList.slice(0, props.forceLimit)
            }
            if (props.modifier) {
                let pageData = []
                itemList.forEach(entry => {
                    pageData.push(props.modifier(entry))
                })
                pages.value[currentPage - 1] = pageData
            }
            else {
                pages.value[currentPage - 1] = itemList
            }
        }
    // }
    
	loading.value = false
    emit('data', res)
}

onMounted(() => {
	getList(true)
})

const rows = computed(() => {
	if (pages.value[page.value - 1]) {
		return pages.value[page.value - 1]
	}
	return []
})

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
