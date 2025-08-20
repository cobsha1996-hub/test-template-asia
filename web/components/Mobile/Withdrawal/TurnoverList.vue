<template>
    <div>
        <div v-if="!turnoverListLoaded">
            <Spinner />
        </div>
        <div v-if="turnoverListLoaded && turnoverList[turnoverListPage] && turnoverList[turnoverListPage].length == 0">
            <div class="text-center text-sm">{{ $t('no_record') }}</div>
        </div>
        <div v-if="turnoverListLoaded && turnoverList[turnoverListPage] && turnoverList[turnoverListPage].length > 0">
            <div v-for="t in turnoverList[turnoverListPage]" class="mb-3">
                <MobileWithdrawalTurnoverEntry :data="t" />
            </div>
            <div v-if="turnoverListTotalPage > 1" >
                <div style="padding-top: 62px;">
                </div>
                <div  class="fixed bottom-0 left-0 w-full px-3 pb-3 bg-content">
                    <Pagination v-model="turnoverListPage" :totalPages="turnoverListTotalPage" />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const { $api, $toast } = useNuxtApp()
const turnoverList = ref([])
const turnoverListLoaded = ref(false)
const turnoverListPage = ref(1)
const turnoverListTotalPage = ref(0)
const getTurnoverList = async (page) => {
    turnoverListLoaded.value = false
    const res = await $api('user/get-member-turnover-list', {
        page: page
    })
    if (!res.status) {
        $toast(false, res.msg)
        return
    }
    if (res?.is_v3) {
        const currentPage = parseInt(res.pagination.current_page)
        turnoverList.value[currentPage] = res.data
        turnoverListPage.value = currentPage
        turnoverListTotalPage.value = res.pagination.last_page
        turnoverListLoaded.value = true
    } else {
        const currentPage = parseInt(res.data.pagination.current)
        turnoverList.value[currentPage] = res.data.item
        turnoverListPage.value = currentPage
        turnoverListTotalPage.value = res.data.pagination.pageCount
        turnoverListLoaded.value = true
    }
}

watch(turnoverListPage, (targetPage) => {
    if (turnoverList.value[targetPage]) {
        return
    }
    else {
        getTurnoverList(targetPage)
    }
})

onMounted(() => {
    getTurnoverList(1)
})
</script>