<template>
    <div>
        <div ref="info" class="overflow-hidden transition-all duration-300" :style="`max-height: ${maxHeight}px`">
            <div ref="infotext">
                <InfoText :cacheKey="`how-bonus-work_${locale}`" :textUrl="`${config.public.INFO_URL}backend/${config.public.ENV}/${locale}/how_bonus_work.html`" @textHandler="textHandler" />
            </div>
        </div>
        <button v-if="contentHeight > 250" @click="toggle" class="text-sm uppercase text-primary flex items-center gap-2 font-bold mx-auto mt-3"><span>{{ !expand ? $t('show_more') : $t('show_less') }}</span><svg class="transform-all duration-300" :style="`transform: rotate(${!expand ? 0 : 180}deg)`" xmlns="http://www.w3.org/2000/svg" width="14.276" height="8" viewBox="0 0 14.276 8"><path d="m13.414 0 .862.862L7.138 8 0 .862.863 0l6.275 6.275Z" fill="currentColor"/></svg></button>
    </div>
</template> 

<script setup>
const config = useRuntimeConfig()
const { locale } = useI18n()
const textHandler = inject('textHandler')
const info = ref()
const infotext = ref(null);
const expand = ref(false)
const contentHeight = ref(0)
const maxHeight = computed(() => {
    if (!expand.value) {
        return 250
    }
    return info.value?.querySelector('.html-content-wrapper').clientHeight
})
const toggle = () => {
    expand.value = !expand.value
}

const divHeight = ref(0);

onMounted(() => {
    // Set initial height
    divHeight.value = infotext.value.clientHeight;

    // Resize event listener
    const resizeObserver = new ResizeObserver(() => {
        divHeight.value = infotext.value.clientHeight;
    });

    // Observe the div element for changes
    resizeObserver.observe(infotext.value);

    // Cleanup on component unmount
    onBeforeUnmount(() => {
        resizeObserver.disconnect();
    });
});

watch(divHeight, (newHeight) => {
    contentHeight.value = newHeight;
});

</script>