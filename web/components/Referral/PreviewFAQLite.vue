<template>
    <div>
        <InfoText :cacheKey="`how-bonus-work_${locale}`" :textUrl="`${config.public.INFO_URL}backend/${config.public.ENV}/${locale}/how_bonus_work.html`" />
    </div>
</template>

<script setup>
const config = useRuntimeConfig();
const { locale } = useI18n();
const props = defineProps({
    isShown: Boolean,
})

const initBefore = ref(false)

watch(() => props.isShown, (shown) => {
    if (shown && !initBefore.value) {
        initBefore.value = true
        // getFAQ()
    }
})

onMounted(() => {
    if (props.isShown && !initBefore.value) {
        initBefore.value = true
        // getFAQ()
    }
})

</script>