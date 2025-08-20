<template>
    <div>
        <div v-if="!isMobile && initBefore" class="mb-[100px] md:mb-0">
            <RecordTable api="referral/achievement-reward-record" :payload="payload" @data="handleData"
                containerClass="referral_table">
                <template #head>
                    <th class="text-center !w-1/3 !p-2">{{ $t('date') }}</th>
                    <th class="text-center !w-1/3 !p-2">{{ $t('mission_name') }}</th>
                    <th class="text-center !w-1/3 !p-2">{{ $t('amount') }}</th>
                </template>
                <template #body="{ rows }">
                    <tr v-for="r in rows" :key="r.id">
                        <td class="text-center">{{ r.date || '-' }}</td>
                        <td class="text-center">{{ r.mission || '-' }}</td>
                        <td class="text-center">
                            <div v-if="r.rewardcode == 'fixedreward'"><span>{{ userStore.data?.currency }}</span> {{
                                r.amount ? $fn(r.amount, 2) : '-' }}</div>
                            <div v-else-if="r.rewardcode == 'activitypoint'">{{ r.amount ? $fn(r.amount, 0) : '-' }}
                                {{ $t("points") }}</div>
                            <div v-else>{{ r.amount ? $fn(r.amount, 2) : '-' }}</div>
                        </td>
                    </tr>
                </template>
                <template #foot>
                    <tr v-if="!isMobile">
                        <td>
                            <div class="!pl-4">{{ $t('total') }}</div>
                        </td>
                        <td>
                            <div><span class="opacity-0">-</span></div>
                        </td>
                        <td class="text-center">
                            <div><span>{{ userStore.data?.currency }}</span> &nbsp; {{ grandTotal.amount }}, {{
                                grandTotal.point }} {{ $t("points") }}</div>
                        </td>
                    </tr>
                </template>
            </RecordTable>
        </div>
        <div v-if="isMobile && initBefore && !([1].includes(config.public?.TMPL_TYPE) && config.public.ENV == 'staging')"
            class="mb-[100px] md:mb-0">
            <MobileScrollTable api="referral/achievement-reward-record" :payload="payload" @data="handleData">
                <template #head>
                    <th class="text-center !w-1/3 !p-2">{{ $t('date') }}</th>
                    <th class="text-center !w-1/3 !p-2">{{ $t('mission_name') }}</th>
                    <th class="text-center !w-1/3 !p-2">{{ $t('amount') }}</th>
                </template>
                <template #body="{ rows }">
                    <tr v-for="r in rows" :key="r.id">
                        <td class="text-center">{{ r.date || '-' }}</td>
                        <td class="text-center">{{ r.mission || '-' }}</td>
                        <td class="text-center">
                            <div v-if="r.rewardcode == 'fixedreward'"><span>{{ userStore.data?.currency }}</span> {{
                                r.amount ? $fn(r.amount, 2) : '-' }}</div>
                            <div v-else-if="r.rewardcode == 'activitypoint'">{{ r.amount ? $fn(r.amount, 0) : '-' }}
                                {{ $t("points") }}</div>
                            <div v-else>{{ r.amount ? $fn(r.amount, 2) : '-' }}</div>
                        </td>
                    </tr>
                </template>
            </MobileScrollTable>
            
            <div v-if="displayNewTotal" class="w-full">
                <div class="floating-area">
                    <div class="arrow-container" @click="toggleExtra">
                        <div class="arrow-container-icon-box">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="arrow-container-icon" :class="`${showExtra ? 'active' : ''}`">
                                <path fill="currentColor" d="M12 17.414 3.293 8.707l1.414-1.414L12 14.586l7.293-7.293 1.414 1.414L12 17.414z" />
                            </svg>
                        </div>
                    </div>
                    <transition name="fade-slide">
                        <div v-if="showExtra" class="invite-content">
                            <div class="total_table_content">
                                <div class="label">{{ $t("total_achievement_rewards") }}</div>
                                <div class="text"><span>{{ userStore.data?.currency }}</span> &nbsp; {{ grandTotal.amount }}, {{ grandTotal.point }} {{ $t("points") }}</div>
                            </div>
                        </div>
                    </transition>
                </div>
                <div class="total_table_bottom">
                    <span class="text-xs">{{ $t('data_calculated') }}</span>
                </div>
            </div>
            <div v-else class="total_table">
                <div class="total_table_content">
                    <div class="label">{{ $t("total") }}</div>
                    <div class="text"><span>{{ userStore.data?.currency }}</span> &nbsp; {{ grandTotal.amount }}, {{ grandTotal.point }} {{ $t("points") }}</div>
                </div>
            </div>

        </div>

        <div v-if="isMobile && initBefore && [1].includes(config.public?.TMPL_TYPE) && config.public.ENV == 'staging'">
            <BonusMobileScrollTable
                v-if="isMobile && initBefore && [1].includes(config.public?.TMPL_TYPE) && config.public.ENV == 'staging'"
                api="referral/achievement-reward-record" :payload="payload" :useCardLayout="true" @data="handleData">
                <template #body="{ rows }">
                    <div v-for="(r, index) in rows" :key="r.id" :class="[
                        'p-3 mb-3 text-sm text-white flex flex-col gap-1 rounded',
                        index % 2 == 0 ? 'bonus-dark' : 'bonus-light'
                    ]">
                        <div class="flex justify-between mb-1">
                            <span class="text-xs">{{ $t('date') }}</span>
                            <span class="text-xs">{{ $fds(r.date) || '-' }}</span>
                        </div>

                        <div class="flex justify-between mb-1">
                            <span class="text-xs">{{ $t('mission_name') }}</span>
                            <span class="text-xs">{{ r.mission || '-' }}</span>
                        </div>

                        <div class="flex justify-between mb-1">
                            <span class="text-xs">{{ $t('achievement_bonus') }}</span>
                            <span class="text-xs">
                                <template v-if="r.rewardcode === 'fixedreward'">
                                    <span>{{ userStore.data?.currency }}</span> {{ r.amount ? $fn(r.amount, 2) : '-' }}
                                </template>
                                <template v-else-if="r.rewardcode === 'activitypoint'">
                                    {{ r.amount ? $fn(r.amount, 0) : '-' }} {{ $t("points") }}
                                </template>
                                <template v-else>
                                    {{ r.amount ? $fn(r.amount, 2) : '-' }}
                                </template>
                            </span>
                        </div>
                    </div>
                </template>

            </BonusMobileScrollTable>
            
            <div v-if="displayNewTotal" class="w-full">
                <div class="floating-area">
                    <div class="arrow-container" @click="toggleExtra">
                        <div class="arrow-container-icon-box">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="arrow-container-icon" :class="`${showExtra ? 'active' : ''}`">
                                <path fill="currentColor" d="M12 17.414 3.293 8.707l1.414-1.414L12 14.586l7.293-7.293 1.414 1.414L12 17.414z" />
                            </svg>
                        </div>
                    </div>
                    <transition name="fade-slide">
                        <div v-if="showExtra" class="invite-content">
                            <div class="total_table_content">
                                <div class="label">{{ $t("total_achievement_rewards") }}</div>
                                <div class="text"><span>{{ userStore.data?.currency }}</span> &nbsp; {{
                                    grandTotal.amount
                                    }}, {{
                                        grandTotal.point }} {{ $t("points") }}</div>
                            </div>
                        </div>
                    </transition>
                </div>
                <div class="total_table_bottom">
                    <span class="text-xs">{{ $t('data_calculated') }}</span>
                </div>
            </div>
            <div v-else class="total_table">
                <div class="total_table_content">
                    <div class="label">{{ $t("total") }}</div>
                    <div class="text"><span>{{ userStore.data?.currency }}</span> &nbsp; {{ grandTotal.amount }}, {{
                        grandTotal.point }} {{ $t("points") }}</div>
                </div>
            </div>

        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice();
const config = useRuntimeConfig()
const props = defineProps({
    isShown: Boolean
})

const initBefore = ref(false)

watch(() => props.isShown, (shown) => {
    if (shown && !initBefore.value) {
        initBefore.value = true
    }

}, { immediate: true })

const userStore = useUserStore()
const startDate = inject('startDate')
const endDate = inject('endDate')

const payload = computed(() => {
    return {
        currency: userStore.data?.currency,
        start_date: startDate.value,
        end_date: endDate.value
    }
})

const total = ref({
    amount: 0,
    point: 0,
})
const grandTotal = ref({
    amount: 0,
    point: 0,
})

const handleData = (data) => {
    if (data.status) {
        total.value = data?.is_v3 ? data.additional.pageSummary : data.data.pageSummary
        grandTotal.value = data?.is_v3 ? data.additional.totalSummary : data.data.totalSummary
    }
}

const showExtra = ref(false)

const toggleExtra = () => {
    showExtra.value = !showExtra.value
}

const displayNewTotal = computed(() => {
    if (['aw8', 'dis88', 'finbet8', 'jaya11', 'jolibet', 'jw8', 'khalti88', 'nex8v2', 'siam345', 'siam369', 'beta345', 'beta911', 'beta855', 'blw99asia', 'mafa191asia', 'mafa365', 'mafa789', 'nex191', 'nex289', 'nex345', 'nex369v2', 'nex789', 'nex855', 'sanuk99asia', 'siam212', 'yufa88asia', 'sing55asia', 'beta289', 'mafa99', 'mafa168', 'nex212', 'tasmama', 'jit99', 'win22new'].includes(config.public.MERCHANT)) {
        return true
    }
    return false
})
</script>