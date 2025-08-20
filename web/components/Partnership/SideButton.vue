<template>
    <NuxtLink :to="localePath('/partnership')" :class="`${locale}`" class="btn-container partnership">
        <div class="bg-main partnership-icon-bg text-content partnership-icon partnership-icon-container">
            <Icon v-if="!['champ191','jw8','wic11','uea8'].includes(config.public.MERCHANT)" iconClass="icon-partnership"></Icon>
            <Icon v-else iconClass="icon-partnership1"></Icon>
        </div>
        <div class="partnership-text-container" :style="`height: ${contentContainerWidth}px`">
            <div ref="contentContainer" class="partnership-text">{{ $t('partnership') }}</div>
        </div>
    </NuxtLink>
</template>

<script setup>
const localePath = useLocalePath()
const { locale } = useI18n();
const config = useRuntimeConfig();
const contentContainer = ref();
const contentContainerWidth = ref(0);
const getContentContainer = computed(() => {
    if (contentContainer.value) {
        return true
    }
    return false
})

watch(() => getContentContainer.value, (isTrue) => {
    if (isTrue) {
        contentContainerWidth.value = contentContainer.value.clientWidth;
    }
}, {
    immediate: true
})

</script>

<style scoped>
.btn-container {
    width: 32px;
    position: fixed;
    left: 0px;
    color: var(--text-base);
    bottom: 100px;
    transform: translateY(-50%);
    border-top-right-radius: 10px;
    border-bottom-right-radius: 10px;
    box-shadow: 0px 0px 7px var(--primary);
    border: 1px solid var(--primary);
    background: var(--body);
    transition: all 0.3s;
    z-index: 10;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    padding: 8px 0px;
    gap: 8px;
}

@media screen and (max-width:768px) {
    .btn-container {
        top: 50%;
        transform: translateY(-50%);
        bottom: unset;
    }
}

.btn-container.ne-np, 
.btn-container.th-th, 
.btn-container.km-kh, 
.btn-container.th-kh,
.btn-container.hi-in {
    min-height: 110px !important;
}

.btn-container.tl-ph {
    min-height: 150px !important;
}

.btn-container.id-id, .btn-container.ur-pk {
    min-height: 120px !important;
}

.btn-container.ms-my, .btn-container.bn-bd {
    min-height: 130px !important;
}

.partnership-icon-container {
    width: 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 100%;
    margin: 0 auto;
}

.partnership-icon-container i {
    font-size: 14px;
}

.partnership-text-container {
    width: 100%;
    position: relative;
    margin: 0 auto;
    display: flex;
    justify-content: center;
    align-items: center;
}

.partnership-text {
    font-weight: 400;
    font-size: 14px;
    white-space: nowrap;
    position: relative;
    transform: rotate(90deg);
    display: inline-block;
}
</style>