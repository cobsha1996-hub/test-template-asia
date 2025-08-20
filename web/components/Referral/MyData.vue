<template>
    <div class="lg:max-w-[820px]">
        <!-- <div class="my-data-list none-scrollbar overflow-x-scroll flex gap-4 whitespace-nowrap text-xs">
            <button v-for="l in list" :key="l.value" type="button" @click="listValue = l.value" :class="{ 'active font-semibold' : listValue == l.value }" class="tab border-b border-b-transparent px-3 pb-3">{{ l.text }}</button>
        </div> -->
        <p class="text-sm md:text-lg pb-4 referral-overview-text">{{ $t('overview') }}:</p>
        <div v-if="!statistics.loading && statistics.status" class="my-data-team grid grid-flow-row grid-cols-3 gap-2 md:gap-4">
            <div class="my-data-member list rounded-[5px] text-center text-xs md:text-base p-2 md:py-2.5 md:px-6">
                <p class="md:min-h-[56px] grid place-content-center referral-data-label">{{ $t('yesterday_s_register') }}</p>
                <div>
                    <div class="card-divider h-[1px] md:h-[2px] my-2"></div>
                    <p class="text-xs md:text-xl font-semibold referral-data-value">{{
                        $fn(statistics.data.referral_yesterday_register_count, 2, 1) }}</p>
                </div>
            </div>
            <div class="my-data-member list rounded-[5px] text-center text-xs md:text-base p-2 md:py-2.5 md:px-6">
                <p class="md:min-h-[56px] grid place-content-center referral-data-label">{{ $t('yesterday_s_active_member') }}</p>
                <div>
                    <div class="card-divider h-[1px] md:h-[2px] my-2"></div>
                    <p class="text-xs md:text-xl font-semibold referral-data-value">{{
                        $fn(statistics.data.referral_yesterday_active_member, 2, 1) }}</p>
                </div>
            </div>
            <div class="my-data-member list rounded-[5px] text-center text-xs md:text-base p-2 md:py-2.5 md:px-6">
                <p class="md:min-h-[56px] grid place-content-center referral-data-label">{{ $t('yesterday_s_team_valid_bet') }}</p>
                <div>
                    <div class="card-divider h-[1px] md:h-[2px] my-2"></div>
                    <p class="text-xs md:text-xl font-semibold referral-data-value">{{ currency }}&ensp;{{
                        $fn(statistics.data.team_yesterday_validbet, 2, 0) }}</p>
                </div>
            </div>
            <div class="my-data-member list rounded-[5px] text-center text-xs md:text-base p-2 md:py-2.5 md:px-6">
                <p class="md:min-h-[56px] grid place-content-center referral-data-label">{{ $t('yesterday_s_invitation_rewards') }}</p>
                <div>
                    <div class="card-divider h-[1px] md:h-[2px] my-2"></div>
                    <p class="text-xs md:text-xl font-semibold referral-data-value">{{ currency }}&ensp;{{
                        $fn(statistics.data.referral_yesterday_bonus, 2, 0) }}</p>
                </div>
            </div>
            <div class="my-data-member list rounded-[5px] text-center text-xs md:text-base p-2 md:py-2.5 md:px-6">
                <p class="md:min-h-[56px] grid place-content-center referral-data-label">{{ $t('yesterday_s_team_betting_rebate') }}</p>
                <div>
                    <div class="card-divider h-[1px] md:h-[2px] my-2"></div>
                    <p class="text-xs md:text-xl font-semibold referral-data-value">{{ currency }}&ensp;{{
                        $fn(statistics.data.team_yesterday_comm, 2, 0) }}</p>
                </div>
            </div>
            <div class="my-data-member list rounded-[5px] text-center text-xs md:text-base p-2 md:py-2.5 md:px-6">
                <p class="md:min-h-[56px] grid place-content-center referral-data-label">{{ $t('yesterday_s_team_deposit') }}</p>
                <div>
                    <div class="card-divider h-[1px] md:h-[2px] my-2"></div>
                    <p class="text-xs md:text-xl font-semibold referral-data-value">{{ currency }}&ensp;{{
                        $fn(statistics.data.team_yesterday_deposit, 2, 0) }}</p>
                </div>
            </div>
            <div class="my-data-member list rounded-[5px] text-center text-xs md:text-base p-2 md:py-2.5 md:px-6">
                <p class="md:min-h-[56px] grid place-content-center referral-data-label">{{ $t('yesterday_s_team_win_loss') }}</p>
                <div>
                    <div class="card-divider h-[1px] md:h-[2px] my-2"></div>
                    <p class="text-xs md:text-xl font-semibold referral-data-value">{{ currency }}&ensp;{{
                        $fn(statistics.data.team_yesterday_winloss || 0, 2, 0) }}</p>
                </div>
            </div>
        </div>
        <div v-if="!statistics.loading && statistics.status"
            class="my-data-dashboard rounded-[5px] px-3.5 md:px-8 pt-4 md:pt-8 pb-5 md:pb-10 mt-6">
            <p class="text-sm md:text-lg pb-4 referral-data-dashboard-text">{{ $t('data_dashboard') }}:</p>
            <div class="flex items-center overflow-x-auto gap-2 mb-5">
                <button @click="displayTab = 1" type="button"
                    class="invite_friend_incomes_button !text-xs md:!text-base !py-2 md:min-w-[130px]"
                    :class="displayTab == 1 ? 'active' : ''">{{ $t("summary") }}</button>
                <button @click="displayTab = 2" type="button"
                    class="invite_friend_incomes_button !text-xs md:!text-base !py-2 md:min-w-[130px]"
                    :class="displayTab == 2 ? 'active' : ''">{{ $t("details") }}</button>
            </div>
            <div v-if="displayTab === 1" class="grid gap-3">
                <div class="dashboard-card rounded-[5px] text-xs md:text-base">
                    <div class="dashboard-head text-center rounded-[5px] p-3 relative">
                        <p class="font-semibold referral-data-table-title">{{ $t('today_s_income') }}: {{ currency }} {{
                            $fn((statistics.income_today), 2, 0) }}</p>
                        <!-- <i class="icon-double-right-arrow absolute right-4 top-1/2 -translate-y-1/2"></i> -->
                    </div>
                    <div class="dashboard-list grid grid-flow-row grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2 text-center py-3 px-1 referral-data-table-text">
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('registers') }}</p>
                            <p class="font-bold">{{ $fn(statistics.data.team_total_register_count) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('valid_invitees') }}</p>
                            <p class="font-bold">{{ $fn(statistics.data.referral_total_active_member) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('depositors') }}</p>
                            <p class="font-bold">{{ $fn(statistics.data.team_total_deposit) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('invitation_rewards') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{ $fn(statistics.data.referral_total_bonus, 2, 0)
                            }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('achievement_rewards') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{ $fn(statistics.data.today_achievement_reward, 2,
                                0) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('betting_rebate') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{ $fn(statistics.data.team_total_comm, 2, 0) }}
                            </p>
                        </div>

                    </div>
                </div>
                <div class="dashboard-card rounded-[5px] text-xs md:text-base">
                    <div class="dashboard-head text-center rounded-[5px] p-3 relative">
                        <p class="font-semibold referral-data-table-title">{{ $t('total_income') }}: {{ currency }} {{
                            $fn((statistics.income_total), 2, 0) }}</p>
                    </div>
                    <div class="dashboard-list grid grid-flow-row grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2 text-center py-3 px-1 referral-data-table-text">
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('registers') }}</p>
                            <p class="font-bold">{{ $fn(statistics.data.team_total_register_count) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('valid_invitees') }}</p>
                            <p class="font-bold">{{ $fn(statistics.data.referral_total_active_member) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('depositors') }}</p>
                            <p class="font-bold">{{ $fn(statistics.data.team_total_deposit) }}</p>
                        </div>
                        <div class="list relative md:px-5">

                            <p class="pb-3">{{ $t('invitation_rewards') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{ $fn(statistics.data.referral_total_bonus, 2, 0)
                            }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('achievement_rewards') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{ $fn(statistics.data.total_achievement_reward, 2,
                                0) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('betting_rebate') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{ $fn(statistics.data.team_total_comm, 2, 0) }}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div v-if="displayTab === 2" class="grid gap-3">
                <div class="dashboard-card rounded-[5px] text-xs md:text-base">
                    <div class="dashboard-head text-center rounded-[5px] p-3 relative">
                        <p class="font-semibold">{{ $t('yesterday_s_invitation_rewards') }}: {{ currency }} {{
                            $fn(statistics.referral_yesterday_bonus, 2, 0) }}</p>
                    </div>
                    <div
                        class="dashboard-list grid grid-flow-row grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2 text-center py-3 px-1">
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('yesterday_s_register') }}</p>
                            <p class="font-bold">{{ $fn(statistics.data.team_yesterday_register_count, 2, true) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('yesterday_s_active_member') }}</p>
                            <p class="font-bold">{{ $fn(statistics.data.referral_yesterday_active_member, 2, true) }}
                            </p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('yesterday_s_deposit_amount') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{
                                $fn(statistics.data.referral_yesterday_deposit, 2, 0) }}</p>
                        </div>
                    </div>
                </div>
                <div class="dashboard-card rounded-[5px] text-xs md:text-base">
                    <div class="dashboard-head text-center rounded-[5px] p-3 relative">
                        <p class="font-semibold">{{ $t('yesterday_s_direct_member_betting_rebate') }}: {{ currency }} {{
                            $fn(statistics.direct_referral_yesterday_comm, 2, 0) }}</p>
                    </div>
                    <div
                        class="dashboard-list grid grid-flow-row grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2 text-center py-3 px-1">
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('yesterday_s_new_direct_member') }}</p>
                            <p class="font-bold">{{ $fn(statistics.data.direct_referral_yesterday_register_count, 2,
                                true)
                                }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('yesterday_s_direct_member_deposit') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{
                                $fn(statistics.data.direct_referral_yesterday_deposit, 2, 0) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('yesterday_s_direct_member_valid_bet') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{
                                $fn(statistics.data.direct_referral_yesterday_validbet, 2, 0) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('yesterday_s_direct_member_win_loss') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{
                                $fn(statistics.data.direct_referral_yesterday_winloss || 0, 2, 0) }}</p>
                        </div>
                    </div>
                </div>
                <div class="dashboard-card rounded-[5px] text-xs md:text-base">
                    <div class="dashboard-head text-center rounded-[5px] p-3 relative">
                        <p class="font-semibold">{{ $t('yesterday_s_team_betting_rebate') }}: {{ currency }} {{
                            $fn(statistics.team_yesterday_comm, 2, 0) }}</p>
                    </div>
                    <div
                        class="dashboard-list grid grid-flow-row grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2 text-center py-3 px-1">
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('yesterday_s_new_team_member') }}</p>
                            <p class="font-bold">{{ $fn(statistics.data.team_yesterday_register_count, 2, true) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('yesterday_s_team_deposit') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{ $fn(statistics.data.team_yesterday_deposit, 2,
                                0) }}
                            </p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('yesterday_s_team_valid_bet') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{ $fn(statistics.data.team_yesterday_validbet, 2,
                                0)
                                }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('yesterday_s_team_win_loss') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{ $fn(statistics.data.team_yesterday_winloss ||
                                0, 2, 0) }}</p>
                        </div>
                    </div>
                </div>
                <div class="dashboard-card rounded-[5px] text-xs md:text-base">
                    <div class="dashboard-head text-center rounded-[5px] p-3 relative">
                        <p class="font-semibold">{{ $t('total_invitation_rewards') }}: {{ currency }} {{
                            $fn(statistics.referral_total_bonus, 2, 0) }}</p>
                    </div>
                    <div
                        class="dashboard-list grid grid-flow-row grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2 text-center py-3 px-1">
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('total_register') }}</p>
                            <p class="font-bold">{{ $fn(statistics.data.team_total_register_count, 2, true) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('total_active_member') }}</p>
                            <p class="font-bold">{{ $fn(statistics.data.referral_total_active_member, 2, true) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('total_deposit_amount') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{ $fn(statistics.data.referral_total_deposit, 2,
                                0)
                                }}</p>
                        </div>
                    </div>
                </div>
                <div class="dashboard-card rounded-[5px] text-xs md:text-base">
                    <div class="dashboard-head text-center rounded-[5px] p-3 relative">
                        <p class="font-semibold">{{ $t('total_direct_member_betting_rebate') }}: {{ currency }} {{
                            $fn(statistics.direct_referral_total_comm, 2, 0) }}</p>
                    </div>
                    <div
                        class="dashboard-list grid grid-flow-row grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2 text-center py-3 px-1">
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('total_direct_member') }}</p>
                            <p class="font-bold">{{ $fn(statistics.data.direct_referral_total_register_count, 2, true)
                                }}
                            </p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('total_direct_member_deposit') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{
                                $fn(statistics.data.direct_referral_total_deposit, 2, 0) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('total_direct_member_valid_bet') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{
                                $fn(statistics.data.direct_referral_total_validbet, 2, 0) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('total_direct_member_win_loss') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{
                                $fn(statistics.data.direct_referral_total_winloss
                                || 0,2,0) }}</p>
                        </div>
                    </div>
                </div>
                <div class="dashboard-card rounded-[5px] text-xs md:text-base">
                    <div class="dashboard-head text-center rounded-[5px] p-3 relative">
                        <p class="font-semibold">{{ $t('total_team_betting_rebate') }}: {{ currency }} {{
                            $fn(statistics.team_total_comm, 2, 0) }}</p>
                    </div>
                    <div
                        class="dashboard-list grid grid-flow-row grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2 text-center py-3 px-1">
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('total_team_member') }}</p>
                            <p class="font-bold">{{ $fn(statistics.data.team_total_register_count, 2, true) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('total_team_deposit') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{ $fn(statistics.data.referral_total_deposit ||
                                0, 2, 0) }}</p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('total_team_valid_bet') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{ $fn(statistics.data.team_total_validbet, 2, 0)
                                }}
                            </p>
                        </div>
                        <div class="list relative md:px-5">
                            <p class="pb-3">{{ $t('total_team_win_loss') }}</p>
                            <p class="font-bold">{{ currency }}&ensp;{{ $fn(statistics.data.team_total_winloss ||
                                0, 2, 0) }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
const { t } = useI18n()
const config = useRuntimeConfig()
// const listValue = ref(0)
// const list = ref([
//     { value: "0", text: t('yesterday') },
//     { value: "1", text: t('today') },
//     { value: "2", text: t('this_week') },
//     { value: "3", text: t('last_week') },
//     { value: "4", text: t('this_month') },
//     { value: "5", text: t('last_month') },
// ]);
const props = defineProps({
    isShown: Boolean
})
const { $getCurrency } = useNuxtApp()
const initBefore = ref(false)

watch(() => props.isShown, (shown) => {
    if (shown && !initBefore.value) {
        initBefore.value = true
    }
}, { immediate: true })

const currency = $getCurrency()
const statistics = inject('statistics')
const displayTab = ref(1);
</script>

<style scoped>
.my-data-member {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
</style>