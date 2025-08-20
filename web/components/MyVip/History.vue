<template>
    <div class="xl:col-span-2 text-sm">
        <!-- history -->
        <div v-if="!isMobile" class="grid grid-cols-3 rounded-md overflow-hidden">
            <button v-for="(t, i) in types" :key="t" class="p-4 transition bg-history-tab text-center" :class="{ 'active' : selectedTypeIndex == i }" @click="selectedTypeIndex = i">{{ $t(`${t}_history`) }}</button>
        </div>
        <div v-else>
            <MobileQuickNav :title="$t('vip_records')" @back="pageHandler"></MobileQuickNav>
            <div class="grid grid-cols-3 relative">
                <button v-for="(t, i) in types" :key="t" class="p-3 text-xs md:text-sm truncate tab-link" :class="{ 'active' : selectedTypeIndex == i }" @click="selectedTypeIndex = i">{{ $t(`${t}_history`) }}</button>
                <div class="h-[3px] position-indicator transition-all duration-300 absolute bottom-0" :style="typeIndicatorPosition"></div>
            </div>
        </div>
        
        <div class="px-4 md:px-0">
            <div class="grid md:grid-cols-7 gap-3 mt-5">
                <div class="md:col-span-3 pb-2 rounded-md border bg-inp-border bg-inp">
                    <div class="text-xs pt-2 px-4 start-date-text-label">{{ $t('start_date') }}</div>
                    <DatePicker class="px-4 pt-1" containerClass="my-vip-input" v-model="startDate" default />
                </div>
                
                <div class="md:col-span-3 pb-2 rounded-md border bg-inp-border bg-inp">
                    <div class="text-xs pt-2 px-4 end-date-text-label">{{ $t('end_date') }}</div>
                    <DatePicker class="px-4 pt-1" containerClass="my-vip-input" v-model="endDate" default />
                </div>
                <button @click="filterHandler" type="button" class="md:col-span-1 btn merchant_text_color bg-main shining !py-4 md:py-0 my-vip-search-btn">
                    <Icon v-if="!isMobile && [1].includes(config.public?.TMPL_TYPE)" iconClass="icon-search text-2xl"></Icon>
                    <svg v-else-if="!isMobile" class="w-full max-w-[23px] mx-auto" xmlns="http://www.w3.org/2000/svg" width="30" height="30.001" viewBox="0 0 30 30.001"><path d="m29.544 27.326-7.4-7.426a11.827 11.827 0 0 0 2.943-7.787A12.349 12.349 0 0 0 12.546 0 12.349 12.349 0 0 0 0 12.113a12.349 12.349 0 0 0 12.546 12.113 12.72 12.72 0 0 0 7.188-2.192l7.452 7.483a1.678 1.678 0 0 0 2.313.044 1.543 1.543 0 0 0 .045-2.235ZM12.546 3.16a9.127 9.127 0 0 1 9.27 8.953 9.127 9.127 0 0 1-9.273 8.953 9.127 9.127 0 0 1-9.273-8.953 9.127 9.127 0 0 1 9.276-8.953Z" fill="currentColor"/></svg>
                    <span v-else class="uppercase">{{ $t('search') }}</span>
                </button>
            </div>
            <!-- <div class="mt-2 flex items-center">
                <svg class="hint-svg-color" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15"><g data-name="Group 31744"><path data-name="Path 90909" d="M12.8 2.2A7.5 7.5 0 0 0 2.2 12.8 7.5 7.5 0 0 0 12.8 2.2Zm-5.3.762a1.318 1.318 0 1 1-1.318 1.315A1.32 1.32 0 0 1 7.5 2.959Zm1.875 8.789H5.566v-.879h.615V7.354H5.6v-.879h3.218v4.395h.557Z" fill="currentColor"/></g></svg>
                <span class="ml-2 text-xs hint-text-color">{{ $t('search_hints') }}</span>
            </div> -->
            <div class="mt-5 overflow-x-auto">
                <RecordTable v-if="isMounted" api="vip/get-vip-history" type="2" :key="refreshKey" :payload="payload"></RecordTable>
            </div>
        </div>
    </div>
</template>

<script setup>
    const config = useRuntimeConfig()
    const emit = defineEmits(['pageHandler'])
    const { isMobile } = useDevice()
    const { $fds } = useNuxtApp()
    const types = inject('types')
    const selectedTypeIndex = ref(0)
    const typeIndicatorPosition = computed(() => {
        return {
            width: `${100 / types.length}%`, 
            left: `${selectedTypeIndex.value / types.length * 100}%`
        }
    })
    const isMounted = ref(false)
    const startDate = ref()
    const endDate = ref()
    const pageHandler = () => {
        emit('pageHandler', 'main')
    }  

    const refreshKey = ref(0)
    const payload = ref({
        start_date: '',
        end_date: '',
        type: 'point'
    })

    const filter = ref({
        start_date: '',
        end_date: '',
        type: 'point'
    })

    const filterHandler = async () => {
        if (startDate) filter.value.start_date = $fds(startDate.value)
        if (endDate) filter.value.end_date = $fds(endDate.value)
        if (!compareObj(toRaw(payload.value), toRaw(filter.value))) {
            payload.value = {...filter.value}
            refreshKey.value++
        }
    }

    const compareObj = (a, b) => {
        let check = true
        Object.keys(a).forEach(k => {
            if(a[k] !== b[k]) check = false
        })
        return check
    }

    watch(() => selectedTypeIndex.value, (newValue) => {
        payload.value.type = types[newValue]
        refreshKey.value++
    })
    onMounted(() => {
        isMounted.value = true
        filterHandler();
    })
        onUnmounted(() => {
        isMounted.value = false
    })
</script>