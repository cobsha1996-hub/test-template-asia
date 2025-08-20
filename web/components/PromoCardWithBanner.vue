<template>
    <div class="promo_center_card_container">
        <template v-if="!userStore.loggedIn">
            <div class="w-full">
                <div v-if="data.image_path" class="promotion_banner_img_box relative">
                    <img v-if="data.image_path"  @click="handleSelect" class="promo_card_banner cursor-pointer" :class="{ 'opacity-50' : !data.is_free_credit}" :src="data.image_path">
                </div>
                <button v-if="['ew8'].includes(config.public.MERCHANT)" @click="handleSelect" class="btn shining btn_action_information font-normal uppercase mt-2 md:mt-4 h-[40px] flex items-center justify-end ms-auto !shadow-none" :class="{ 'opacity-50' : !data.is_free_credit }">{{ $t('information') }}</button>
            </div>
        </template>
        <template v-if="userStore.loggedIn">
            <div class="w-full">
                <div v-if="data.image_path" class="promotion_banner_img_box relative">
                    <img v-if="data.image_path"  @click="handleSelect" class="promo_card_banner cursor-pointer" :class="{ 'opacity-50' : (data.eligible_status == 'non-eligible' || data.eligible_status == 'in-progress')}" :src="data.image_path">
                </div>
                <button v-if="['ew8'].includes(config.public.MERCHANT)" @click="handleSelect" class="btn shining btn_action_information font-normal uppercase mt-2 unset:mt-4 h-[40px] flex items-center justify-end ms-auto !shadow-none" :class="{ 'opacity-50' : (data.eligible_status == 'non-eligible' || data.eligible_status == 'in-progress') }">{{ $t('information') }}</button>
            </div>
        </template>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const userStore = useUserStore()
const {locale} = useI18n()
const {isMobile} = useDevice()
const emit = defineEmits(['select', 'apply'])
const props = defineProps({
    data: Object,
    length: Number
})
const handleSelect = () => {
    emit('select')
}
const handleApply = () => {
    emit('apply')
}

const progDisplay = computed(() => {
    if (props.data.progress && Array.isArray(props.data.progress)) { 
        return props.data.progress.map(i => ({
            ...i,
            current_reach: parseFloat(i.current_reach),
            target_amount: parseFloat(i.target_amount)
        }))
    }
    return []
})

const percent = computed(() => {
    if (props.data.progress && Array.isArray(props.data.progress)) {
        let totalCurrent = 0
        let totalTarget = 0
        props.data.progress.forEach((e) => {
            totalCurrent += parseFloat(e.current_reach)
            totalTarget += parseFloat(e.target_amount)
        })

        return (totalCurrent / totalTarget) * 100
    }
    return 0
})
</script>

<style scoped>
.promo-card-title {
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    display: -webkit-box;
    overflow: hidden;
    word-break: break-word;
    line-height: 1.05rem;
}

:deep(.tooltip_position) {
    position: relative;
    top: unset;
    right: unset;
    transform: unset;
}
:deep(.tooltip_position svg) {
    width: 20px;
}

.promo_card_left {
    width: calc(100% - 35px);
}

.promo_card_banner {
    border-radius: 10px;
}

.btn_action_information {
    font-weight: 400;
    font-size: 14px;
    color: #000;
    background: var(--bg-main);
    padding: 5px 20px;
    border-radius: 5px;
    border: unset;
    transition: all 0.3s;
    white-space: nowrap;
    display: flex;
    justify-content: center;
}

.promotion_banner_img_box::before {
    content: unset;
}

@media screen and (min-width:767px) {
	.btn_action_information {
		width: 120px;
	}
}
</style>