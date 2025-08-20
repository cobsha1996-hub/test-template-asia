<template>
    <div class="tr grid grid-flow-col auto-cols-fr" :class="childClass">
        <div class="col-span-1 td text-center">
            <img v-if="iconRank" class="w-[25px] md:w-[35px] mx-auto rank-img" :src="`${config.public.STATIC_ROOT}img/icons/leaderboard-rank-${iconRank}.png`" />
            <div class="text-xs md:text-md other-rank" v-else>{{ rank.ranking }}</div>
        </div>
        <div v-if="display.username" class="col-span-2 td scroll-td text-center text-xs md:text-sm"><span>{{ rank.username.toUpperCase() || "-" }}</span></div>
        <div v-if="display.email" class="col-span-2 td scroll-td text-center text-xs md:text-sm"><span>{{ rank.email || "-" }}</span></div>
        <div v-if="display.mobileno" class="col-span-2 td scroll-td text-center text-xs md:text-sm"><span>{{ rank.mobileno || "-" }}</span></div>
        <div v-if="display.reward" class="col-span-3 td">
            <div class="leaderboard-reawrd-container flex-shrink-0 px-[10px] py-1 rounded-[20px] text-xs md:text-sm max-w-[140px] w-full mx-auto flex justify-between items-center gap-2">
                <svg class="flex-shrink-0 w-3 md:w-4" xmlns="http://www.w3.org/2000/svg" width="15" height="13.846" viewBox="0 0 15 13.846"><path d="M14.495 1.3h-2.38V.577A.579.579 0 0 0 11.538 0H3.462a.579.579 0 0 0-.577.577V1.3H.505a.506.506 0 0 0-.5.5A5.722 5.722 0 0 0 .82 5.06a2.936 2.936 0 0 0 2.03 1.453.3.3 0 0 1 .224.177 3.919 3.919 0 0 0 1.843 1.882 6.953 6.953 0 0 0 1.864.779.289.289 0 0 1 .224.281v2.913a.289.289 0 0 1-.288.288H4.345a.517.517 0 0 0-.519.48.505.505 0 0 0 .5.53h6.332a.517.517 0 0 0 .519-.48.505.505 0 0 0-.5-.53h-2.38a.289.289 0 0 1-.288-.288v-2.91a.289.289 0 0 1 .224-.281 7.123 7.123 0 0 0 1.864-.779A3.919 3.919 0 0 0 11.939 6.7a.289.289 0 0 1 .224-.177 2.936 2.936 0 0 0 2.03-1.453A5.8 5.8 0 0 0 15 1.8a.506.506 0 0 0-.505-.5ZM2.885 5.286a.145.145 0 0 1-.195.137 2.1 2.1 0 0 1-1.1-1.042 3.8 3.8 0 0 1-.544-1.76.289.289 0 0 1 .288-.314h1.262a.289.289 0 0 1 .289.293Zm10.529-.905a2.1 2.1 0 0 1-1.1 1.042.145.145 0 0 1-.195-.137V2.6a.289.289 0 0 1 .288-.288h1.266a.289.289 0 0 1 .288.314 3.841 3.841 0 0 1-.548 1.755Z" fill="#ffcd56"/></svg>
                <span v-if="typeof rank.reward === 'undefined' || (rank.reward && parseFloat(rank.reward) == 0)">-</span>
                <span v-else-if="isNaN(rank.reward)">{{ rank.reward }}</span>
                <span v-else-if="rank.bonus_type == 'activity_point'">{{Math.floor(rank.reward)}} {{ $t('wheel_point')}}</span>
                <span v-else>{{ $fn(rank.reward, 2) }} {{ currencyText }}</span>
            </div>
        </div>
        <div v-if="display.total_amount" class="col-span-2 td">
            <div class="flex-shrink-0 text-center text-xs md:text-sm pb-1 md:pb-0">{{ parseFloat(rank.total_amount) > 0 ? `${currencySymbol} ${$fn(rank.total_amount, 2)}` : '-' }}</div>
        </div>
    </div>
</template>

<style scoped>
    .user-rank {
        background: transparent !important;
    }
</style>

<script setup>
    const config = useRuntimeConfig()
    const props = defineProps({
        rank: Object,
        childClass: String,
        iconRank: Number,
        display: Object
    })

    const {locale, locales} = useI18n()
    const currencySymbol = computed(() => {
        return locales.value.find(l => l.code == locale.value)?.symbol
    })

    const currencyText = computed(() => {
        return locales.value.find(l => l.code == locale.value)?.currency
    })
</script>

<style scoped>
.scroll-td {
    width: 100%;
    text-align: center;
    overflow: hidden;
    font-size: 12px;
    white-space: nowrap;
    position: relative;
}
</style>