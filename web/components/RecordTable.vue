<template>
    <div :class="containerClass">
        <div class="overflow-x-auto light-scrollbar-h">
            <table v-if="props.type == '1'" class="user-table">
                <thead class="bg-primary-light">
                    <slot name="multiHead"></slot>
                </thead>
                <thead class="bg-primary-light">
                    <tr>
                        <slot name="head"></slot>
                    </tr>
                </thead>
                <tbody v-if="!loading && rows.length > 0" class="relative">
                    <slot name="body" :rows="rows"></slot>
                </tbody>
                <tbody v-if="loading">
                    <tr v-for="i in 4">
                        <td colspan="100"><div class="skeleton w-full h-4"></div></td>
                    </tr>
                </tbody>
                <tbody v-if="!loading && rows.length == 0">
                    <tr>
                        <td colspan="100" class="text-center">
                            {{ $t('no_record') }}
                        </td>
                    </tr>
                </tbody>
                <tfoot>
                    <slot name="foot" />
                </tfoot>
            </table>
            <table v-else-if="props.type == '2'" class="user-table">
                <thead class="bg-primary-list">
                    <tr>
                        <th v-for="h in headers">{{ h }}</th>
                    </tr>
                </thead>
                <tbody v-if="!loading && body.length > 0" class="relative">
                    <tr v-for="r in body">
                        <td v-for="c in r">{{ $isISO8601WithTimezone(c) && isV3 ? $fdl(c) : c }}</td>
                    </tr>
                </tbody>
                <tbody v-if="loading">
                    <tr v-for="i in 4">
                        <td colspan="100"><div class="skeleton w-full h-4"></div></td>
                    </tr>
                </tbody>
                <tbody v-if="!loading && body.length == 0">
                    <tr>
                        <td colspan="100" class="text-center">{{ $t('no_record') }}</td>
                    </tr>
                </tbody>
            </table>
            <table v-else-if="props.type == '3'" class="user-table">
                <thead class="bg-primary-list">
                    <slot name="head" :columns="columns" :headers="headers"></slot>
                </thead>
                <tbody v-if="!loading && body.length > 0" class="relative">
                    <slot name="body" :columns="columns" :headers="headers" :body="body" :summary_header="summary_header"></slot>
                </tbody>
                <tbody v-if="loading">
                    <tr v-for="i in 4">
                        <td colspan="100"><div class="skeleton w-full h-4"></div></td>
                    </tr>
                </tbody>
                <tbody v-if="!loading && body.length == 0">
                    <tr>
                        <td colspan="100" class="text-center">{{ $t('no_record') }}</td>
                    </tr>
                </tbody>
                <tfoot>
                    <slot name="foot" :summary="summary"></slot>
                </tfoot>
            </table>
        </div>
        <div class="pt-4">
            <Pagination v-model="page" :totalPages="totalPages" :totalItems="totalItems"/>
        </div>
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
	modifier: Function,
    modifier2: Function,
    modifier3: Function,
	columns: Array,
    forceLimit: Number,
    type: {
        type: String,
        default: '1'
    },
    containerClass: String,
})

const emit = defineEmits(['data'])
const { $fn } = useNuxtApp()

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
	if (!pages.value[page.value - 1]) {
		getList()
	}
})
const totalPages = ref(0)
const totalItems = ref(0)

const { $toast, $api, $isISO8601WithTimezone, $fdf} = useNuxtApp()
// const { t } = useI18n()
const loading = ref(true)

//used for different data structure
const columns = ref([])
const headers = ref([])
const body = ref([])
const summary_header = ref([])
const summary = ref([])
const isV3 = ref(false)
const getList = async (force) => {
	if (!force && loading.value) return
	loading.value = true
	let payload = { ...props.payload } || {}
	if (!props.payload?.page) {
		payload.page = page.value
	}

	// payload.limit = rowsPerPage.value

	const res = await $api(props.api, payload)
	if (!res.status) {
		// $toast(false, t('server_busy_text'))
		$toast(false, res.msg)
		return
	}
    if (res?.is_v3) {
        isV3.value = true;
        //used for different data structure
        if (props.type == '2' || props.type == '3') {
            headers.value = res.data.headers
            if(props.type == '2') {
                body.value = res.data.body.map(item => item.map(value => !isNaN(value) && value !== "" ? Number(value).toFixed(2) : value))
            } else {
                body.value = res.data.body || res.data.values // ?????? api return different with naming 
            }
        }
        if (props.type == '3') {
            columns.value = res.columns
            summary_header.value = res.summary_header
            summary.value = res.page_summary
        }

        if (props.modifier2) {        
            let pageBody = []
            body.value.forEach(entry2 => {
                pageBody.push(props.modifier2(entry2))
            })
            body.value = pageBody;
        }
        if (typeof res.pagination != 'undefined' && res.pagination) {
            const currentPage = parseInt(res.pagination.current_page)
            totalPages.value = res.pagination.last_page
            totalItems.value = res.pagination.total
            let itemList = res.data
            if (props.forceLimit) {
                itemList = itemList.slice(0, props.forceLimit)
            }
            if (props.modifier) {
                let pageData = []
                itemList.forEach(entry => {
                    pageData.push(props.modifier(entry))
                })
                // pages.value[res.paginator.currentPage - 1] = pageData
                pages.value[currentPage - 1] = pageData
            }else if (props.modifier3) {
                let pageBody = []
                pageBody = props.modifier3(res)
                pages.value[currentPage - 1] = pageBody;
            }
            else {
                pages.value[currentPage - 1] = itemList
                // pages.value[res.paginator.currentPage - 1] = res.items
            }
        }
    } else {
        //used for different data structure
        if (props.type == '2' || props.type == '3') {
            headers.value = res.data.headers
            body.value = res.data.body || res.data.values // ?????? api return different with naming 
        }
        if (props.type == '3') {
            columns.value = res.data.columns
            summary_header.value = res.data.summary_header
            summary.value = res.data.page_summary
        }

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
                // pages.value[res.data.paginator.currentPage - 1] = pageData
                pages.value[currentPage - 1] = pageData
            }else if (props.modifier3) {
                let pageBody = []
                pageBody = props.modifier3(res)
                pages.value[currentPage - 1] = pageBody;
            }
            else {
                pages.value[currentPage - 1] = itemList
                // pages.value[res.data.paginator.currentPage - 1] = res.data.items
            }
        }
    }

	loading.value = false

    emit('data', res)

	/* nextTick(() => {
		computeColumns()
	}) */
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

// show scroll tip checking
/* const showTip = ref(false)
const tipChecked = ref(false)
const wrapper = ref()
const scrollTipCheck = (e) => {
	if (!wrapper.value) return
    if (window.innerWidth >= 1024 && !tipChecked.value && (wrapper.value.scrollWidth > wrapper.value.clientWidth)) {
        tipChecked.value = true
        // check if user has seen the tip twice
        const tipSeen = localStorage.getItem('tableScrollTip')
        let seenCount = 0
        if (tipSeen) {
            try {
                seenCount = parseInt(tipSeen)
            }
            catch(err) {
                seenCount = 0
            }
        }
        if (seenCount >= 2) {
            return
        }
        else {
            localStorage.setItem('tableScrollTip', seenCount + 1)
        }
        showTip.value = true
        
        e.target.addEventListener('scroll', hideScrollTip)
    }
}

const hideScrollTip = (e) => {
    if (showTip.value) showTip.value = false
    e.target.removeEventListener('scroll', hideScrollTip)
} */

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
