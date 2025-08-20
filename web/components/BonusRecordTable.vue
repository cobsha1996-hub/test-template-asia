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
      <Pagination v-model="page" :totalPages="totalPages" :totalItems="totalItems" />
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  api: { type: String, required: true },
  payload: Object,
  wrapText: Boolean,
  modifier: Function,
  modifier2: Function,
  modifier3: Function,
  columns: Array,
  forceLimit: Number,
  type: { type: String, default: '1' },
  containerClass: String,
  dataPath: { type: String, default: '' } 
})

const emit = defineEmits(['data'])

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

const pages = ref([])
const page = ref(1)
watch(page, () => {
  if (!pages.value[page.value - 1]) {
    getList()
  }
})

const totalPages = ref(0)
const totalItems = ref(0)
const loading = ref(true)

const { $toast, $api, $isISO8601WithTimezone, $fdl, $fn } = useNuxtApp()

const columns = ref([])
const headers = ref([])
const body = ref([])
const summary_header = ref([])
const summary = ref([])
const isV3 = ref(false)

// for the referral enhancement
function getNested(obj, path) {
  if (!path) return obj
  return path.split('.').reduce((o, key) => (o && o[key] !== undefined ? o[key] : null), obj)
}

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
    loading.value = false
    return
  }

const rootData = props.dataPath ? getNested(res, props.dataPath) : res.data
const itemListRaw = Array.isArray(rootData) ? rootData : (rootData?.item || rootData?.data || rootData?.values || [])


  if (props.modifier2) {
    body.value = itemListRaw.map(entry => props.modifier2(entry))
  } else {
    body.value = itemListRaw
  }

  if (props.modifier3) {
    pages.value[page.value - 1] = props.modifier3(res)
  } else if (props.modifier) {
    pages.value[page.value - 1] = itemListRaw.map(entry => props.modifier(entry))
  } else {
    pages.value[page.value - 1] = itemListRaw
  }

  if (rootData?.pagination) {
    totalPages.value = parseInt(rootData.pagination.pageCount)
    totalItems.value = parseInt(rootData.pagination.totalItemCount)
  }

  if (props.type === '3') {
    columns.value = rootData.columns || []
    summary_header.value = rootData.summary_header || []
    summary.value = rootData.page_summary || []
  }

  emit('data', res)
  loading.value = false
}

onMounted(() => {
  getList(true)
})

const rows = computed(() => {
  return pages.value[page.value - 1] || []
})

defineExpose({ rows, pages, page, totalPages })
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
