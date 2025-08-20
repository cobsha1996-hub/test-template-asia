<template>
    <div v-show="show">
        <div v-if="!loading">
            <div :class="[inputClass,{'md:p-0': !isMobile}, maxWidth ? `max-w-[${maxWidth}px]`: '']">
                <template v-if="processedData.length">
                    <MissionRow v-for="p in processedData" :key="p.diary_id" :data="p" @claim="claim" @playBtnSize="resizeAllBtn" />
                </template>
            </div>
            <div v-if="processedData.length == 0">
                <div v-if="[1].includes(config.public?.TMPL_TYPE) || (['gcwin99','ime88','papua','siam66','uea8','wawin8'].includes(config.public.MERCHANT) && config.public.ENV != 'production') || (['aw8','dis88','finbet8','jaya11','jolibet','jw8','khalti88','nex8v2','siam345','siam369'].includes(config.public.MERCHANT))" class="referral-no-record min-h-[400px] grid place-content-center w-full">
                    <i class="icon-no-record text-6xl md:text-[80px] mx-auto"></i>
                    <p class="text-text-light md:text-lg pt-4">{{ $t('no_record') }}</p>
                </div>
                <div v-else class="text-center text-sm max-w-[550px]">{{ $t('no_record') }}</div>
            </div>
        </div>
        <div class="md:mt-8 p-4" v-else>
            <div class="skeleton h-28 mt-4" :class="`max-w-[${maxWidth}px]`"></div>
            <div class="skeleton h-28 mt-4" :class="`max-w-[${maxWidth}px]`"></div>
            <div class="skeleton h-28 mt-4" :class="`max-w-[${maxWidth}px]`"></div>
        </div>
        <div v-if="!isMobile" class="mt-8 mb-6" :class="`max-w-[${maxWidth}px]`">
            <Pagination v-model="page" :totalPages="totalPages" :totalItems="totalItems" />
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { isMobile } = useDevice()
const props = defineProps({
    show: Boolean,
    loading: Boolean,
    inputClass: String,
    maxWidth: Number
})
const emit = defineEmits(['claim'])
const claim = (e) => {
    emit('claim', e)
}
const page = ref(1)
const limit = isMobile ? 10 : 6
const tabData = inject('tabData')
const totalPages = computed(() => {
    return Math.ceil(tabData.value.length / limit)
})

const totalItems = computed(() => {
    return tabData.value.length
})

const processedData = computed(() => {
    if (isMobile) {
        return tabData.value.slice(0, limit * page.value)
    }
    return tabData.value.slice((page.value - 1) * limit, limit * page.value)
})


//handle mobile onScroll pagination
const onScroll = () => {
    if (page.value < totalPages.value && (window.innerHeight + Math.round(window.scrollY)) >= (document.body.offsetHeight - 100)) { 
        page.value++
    }
}

const playBtnSize = ref(0)
const resizeAllBtn = async (val) => {
    if (val > playBtnSize.value) {
        playBtnSize.value = val
        await nextTick(() => {
            const depositBtnRef = document.querySelectorAll('.mission-diary-redirect-btn')
            depositBtnRef.forEach((btn) => {
                // btn.style.width = playBtnSize.value + 'px'
                btn.style.width = playBtnSize.value + 'px'
                btn.style.whiteSpace = 'nowrap'
            })
        })
    }
}
onMounted(() => {
    if (isMobile) {
        window.addEventListener('scroll', onScroll)
    }
})

onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
})
</script>