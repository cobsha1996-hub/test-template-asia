<template>
    <div>
        <div class="text-xs md:text-sm referral-statistic-note">{{ $t('system_updates_memo') }}</div>
        <div v-if="!statistics" class="mt-5 grid gap-4">
            <div class="skeleton h-10"></div>
            <div class="skeleton h-10"></div>
            <div class="skeleton h-10"></div>
        </div>
        <div v-else>
            <div class="mt-5 grid gap-4">
                <div class="flex items-center overflow-x-auto gap-2">
                    <button @click="displayTab = 1" type="button" class="invite_friend_incomes_button" :class="displayTab == 1 ? 'active' : ''">{{$t("summary")}}</button>
                    <button @click="displayTab = 2" type="button" class="invite_friend_incomes_button" :class="displayTab == 2 ? 'active' : ''">{{$t("details")}}</button>
                </div>
                <div v-show="displayTab == 1" class="referral-box grid gap-4 p-4 rounded">
                    <div class="referral-box-head font-semibold text-sm border-b pb-2 flex items-center flex-col md:flex-row md:gap-4">
                        <span>{{ $t('today_s_income') }}:</span>
                        <span class="text-lg referral-statistic-summ-text">{{ currency }}&ensp;{{ $fn((statistics.income_today),2, 0) }}</span>
                    </div>
                    <div class="inner p-4 grid gap-2 md:grid-cols-3 rounded">
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">
                                {{
                                    config.public.MERCHANT == '8mbets' ||
                                    config.public.MERCHANT == 'dee99' ||
                                    config.public.MERCHANT == 'pikaclub' ||
                                    config.public.MERCHANT == 'cambo8' ||
                                    config.public.MERCHANT == '66thb' ||
                                    config.public.MERCHANT == 'ng111' ||
                                    config.public.MERCHANT == 'jaya11' ||
                                    config.public.MERCHANT == 'mmyg77' ||
                                    config.public.MERCHANT == 'peso88' ||
                                    config.public.MERCHANT == 'goat77'
                                    ? $t('referral_bonus')
                                    : $t('invitation_rewards')
                                }}
                            </div>
                            <div class="text-sm font-bold">{{ currency }}&ensp;{{ $fn(statistics.referral_today_bonus,2, 0) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('achievement_rewards') }}</div>
                            <div class="text-sm font-bold">{{ currency }}&ensp;{{ $fn(statistics.today_achievement_reward,2, 0) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">
                                {{
                                    config.public.MERCHANT == '8mbets' ||
                                    config.public.MERCHANT == 'dee99' ||
                                    config.public.MERCHANT == 'pikaclub' ||
                                    config.public.MERCHANT == 'cambo8' ||
                                    config.public.MERCHANT == '66thb' ||
                                    config.public.MERCHANT == 'ng111' ||
                                    config.public.MERCHANT == 'jaya11' ||
                                    config.public.MERCHANT == 'mmyg77' ||
                                    config.public.MERCHANT == 'peso88' ||
                                    config.public.MERCHANT == 'goat77'
                                    ? $t('referral_commission')
                                    : $t('betting_rebate')
                                }}
                            </div>
                            <div class="text-sm font-bold">{{ currency }}&ensp;{{ $fn(statistics.team_today_comm,2, 0) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('registers') }}</div>
                            <div class="text-sm font-bold">{{ $fn(statistics.team_today_register_count) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('valid_invitees') }}</div>
                            <div class="text-sm font-bold">{{ $fn(statistics.referral_today_active_member) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('depositors') }}</div>
                            <div class="text-sm font-bold">{{ $fn(statistics.team_today_deposit) }}</div>
                        </div>
                    </div>
                </div>
                <div v-show="displayTab == 1" class="referral-box grid gap-4 p-4 rounded">
                    <div class="referral-box-head font-semibold text-sm border-b pb-2 flex items-center flex-col md:flex-row md:gap-4">
                        <span>{{ $t('total_income') }}:</span>
                        <span class="text-lg referral-statistic-summ-text">{{ currency }}&ensp;{{ $fn((statistics.income_total),2, 0) }}</span>
                    </div>
                    <div class="inner p-4 grid gap-2 md:grid-cols-3 rounded">
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">
                                {{
                                    config.public.MERCHANT == '8mbets' ||
                                    config.public.MERCHANT == 'dee99' ||
                                    config.public.MERCHANT == 'pikaclub' ||
                                    config.public.MERCHANT == 'cambo8' ||
                                    config.public.MERCHANT == '66thb' ||
                                    config.public.MERCHANT == 'ng111' ||
                                    config.public.MERCHANT == 'jaya11' ||
                                    config.public.MERCHANT == 'mmyg77' ||
                                    config.public.MERCHANT == 'peso88' ||
                                    config.public.MERCHANT == 'goat77'
                                    ? $t('referral_bonus')
                                    : $t('invitation_rewards')
                                }}
                            </div>
                            <div class="text-sm font-bold">{{ currency }}&ensp;{{ $fn(statistics.referral_total_bonus,2, 0) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('achievement_rewards') }}</div>
                            <div class="text-sm font-bold">{{ currency }}&ensp;{{ $fn(statistics.total_achievement_reward,2, 0) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">
                                {{
                                    config.public.MERCHANT == '8mbets' ||
                                    config.public.MERCHANT == 'dee99' ||
                                    config.public.MERCHANT == 'pikaclub' ||
                                    config.public.MERCHANT == 'cambo8' ||
                                    config.public.MERCHANT == '66thb' ||
                                    config.public.MERCHANT == 'ng111' ||
                                    config.public.MERCHANT == 'jaya11' ||
                                    config.public.MERCHANT == 'mmyg77' ||
                                    config.public.MERCHANT == 'peso88' ||
                                    config.public.MERCHANT == 'goat77'
                                    ? $t('referral_commission')
                                    : $t('betting_rebate')
                                }}
                            </div>
                            <div class="text-sm font-bold">{{ currency }}&ensp;{{ $fn(statistics.team_total_comm,2, 0) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('registers') }}</div>
                            <!-- FR-7176 - changed by request from BE -->
                            <div class="text-sm font-bold">{{ $fn(statistics.team_total_register_count) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('valid_invitees') }}</div>
                            <div class="text-sm font-bold">{{ $fn(statistics.referral_total_active_member) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('depositors') }}</div>
                            <div class="text-sm font-bold">{{ $fn(statistics.team_total_deposit) }}</div>
                        </div>
                    </div>
                </div>

                <div v-show="displayTab == 2" class="referral-box grid gap-4 p-4 rounded">
                    <div class="referral-box-head font-semibold text-sm border-b pb-2 flex items-center flex-col md:flex-row md:gap-4">
                        <span>
                            {{
                                config.public.MERCHANT == '8mbets' ||
                                config.public.MERCHANT == 'dee99' ||
                                config.public.MERCHANT == 'pikaclub' ||
                                config.public.MERCHANT == 'cambo8' ||
                                config.public.MERCHANT == '66thb' ||
                                config.public.MERCHANT == 'ng111' ||
                                config.public.MERCHANT == 'jaya11' ||
                                config.public.MERCHANT == 'mmyg77' ||
                                config.public.MERCHANT == 'peso88' ||
                                config.public.MERCHANT == 'goat77'
                                ? $t('yesterday_s_referral_bonus')
                                : $t('yesterday_s_invitation_rewards')
                            }}:
                        </span>
                        <span class="text-lg referral-statistic-summ-text">{{ currency }}&ensp;{{ $fn(statistics.referral_yesterday_bonus,2, 0) }}</span>
                    </div>
                    <div class="inner p-4 grid gap-2 md:grid-cols-3 rounded">
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('yesterday_s_register') }}</div>
                            <div class="text-sm font-bold">{{ $fn(statistics.team_yesterday_register_count,2, true) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('yesterday_s_active_member') }}</div>
                            <div class="text-sm font-bold">{{ $fn(statistics.referral_yesterday_active_member,2,true) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('yesterday_s_deposit_amount') }}</div>
                            <div class="text-sm font-bold">{{ currency }}&ensp;{{ $fn(statistics.referral_yesterday_deposit,2, 0) }}</div>
                        </div>
                    </div>
                </div>
                <div v-show="displayTab == 2" class="referral-box grid gap-4 p-4 rounded">
                    <div class="referral-box-head font-semibold text-sm border-b pb-2 flex items-center flex-col md:flex-row md:gap-4">
                        <span>
                            {{
                                config.public.MERCHANT == '8mbets' ||
                                config.public.MERCHANT == 'dee99' ||
                                config.public.MERCHANT == 'pikaclub' ||
                                config.public.MERCHANT == 'cambo8' ||
                                config.public.MERCHANT == '66thb' ||
                                config.public.MERCHANT == 'ng111' ||
                                config.public.MERCHANT == 'jaya11' ||
                                config.public.MERCHANT == 'mmyg77' ||
                                config.public.MERCHANT == 'peso88' ||
                                config.public.MERCHANT == 'goat77'
                                ? $t('yesterday_s_direct_referral_comm')
                                : $t('yesterday_s_direct_member_betting_rebate')
                            }}:
                        </span>
                        <span class="text-lg referral-statistic-summ-text">{{ currency }}&ensp;{{ $fn(statistics.direct_referral_yesterday_comm,2, 0) }}</span>
                    </div>
                    <div class="inner p-4 grid md:grid-cols-4 gap-2 rounded">
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('yesterday_s_new_direct_member') }}</div>
                            <div class="text-sm font-bold">{{ $fn(statistics.direct_referral_yesterday_register_count,2,true) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('yesterday_s_direct_member_deposit') }}</div>
                            <div class="text-sm font-bold">{{currency}}&ensp;{{ $fn(statistics.direct_referral_yesterday_deposit,2,0) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('yesterday_s_direct_member_valid_bet') }}</div>
                            <div class="text-sm font-bold">{{currency}}&ensp;{{ $fn(statistics.direct_referral_yesterday_validbet,2,0) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('yesterday_s_direct_member_win_loss') }}</div>
                            <div class="text-sm font-bold">{{currency}}&ensp;{{ $fn(statistics.direct_referral_yesterday_winloss || 0,2,0) }}</div>
                        </div>
                    </div>
                </div>
                <div v-show="displayTab == 2" class="referral-box grid gap-4 p-4 rounded">
                    <div class="referral-box-head font-semibold text-sm border-b pb-2 flex items-center flex-col md:flex-row md:gap-4">
                        <span>
                            {{
                                config.public.MERCHANT == '8mbets' ||
                                config.public.MERCHANT == 'dee99' ||
                                config.public.MERCHANT == 'pikaclub' ||
                                config.public.MERCHANT == 'cambo8' ||
                                config.public.MERCHANT == '66thb' ||
                                config.public.MERCHANT == 'ng111' ||
                                config.public.MERCHANT == 'jaya11' ||
                                config.public.MERCHANT == 'mmyg77' ||
                                config.public.MERCHANT == 'peso88' ||
                                config.public.MERCHANT == 'goat77'
                                ? $t('yesterday_s_team_referral_comm')
                                : $t('yesterday_s_team_betting_rebate')
                            }}:
                        </span>
                        <span class="text-lg referral-statistic-summ-text">{{ currency }}&ensp;{{ $fn(statistics.team_yesterday_comm,2,0) }}</span>
                    </div>
                    <div class="inner p-4 grid md:grid-cols-4 gap-2 rounded">
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('yesterday_s_new_team_member') }}</div>
                            <div class="text-sm font-bold">{{ $fn(statistics.team_yesterday_register_count,2,true) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('yesterday_s_team_deposit') }}</div>
                            <div class="text-sm font-bold">{{currency}}&ensp;{{ $fn(statistics.team_yesterday_deposit,2,0) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('yesterday_s_team_valid_bet') }}</div>
                            <div class="text-sm font-bold">{{ currency }}&ensp;{{ $fn(statistics.team_yesterday_validbet,2,0) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('yesterday_s_team_win_loss') }}</div>
                            <div class="text-sm font-bold">{{ currency }}&ensp;{{ $fn(statistics.team_yesterday_winloss || 0,2,0) }}</div>
                        </div>
                    </div>
                </div>

                <div v-show="displayTab == 2" class="referral-box grid gap-4 p-4 rounded">
                    <div class="referral-box-head font-semibold text-sm border-b pb-2 flex items-center flex-col md:flex-row md:gap-4">
                        <span>
                            {{
                                config.public.MERCHANT == '8mbets' ||
                                config.public.MERCHANT == 'dee99' ||
                                config.public.MERCHANT == 'pikaclub' ||
                                config.public.MERCHANT == 'cambo8' ||
                                config.public.MERCHANT == '66thb' ||
                                config.public.MERCHANT == 'ng111' ||
                                config.public.MERCHANT == 'jaya11' ||
                                config.public.MERCHANT == 'mmyg77' ||
                                config.public.MERCHANT == 'peso88' ||
                                config.public.MERCHANT == 'goat77'
                                ? $t('total_referral_bonus')
                                : $t('total_invitation_rewards')
                            }}:
                        </span>
                        <span class="text-lg referral-statistic-summ-text">{{ currency }}&ensp;{{ $fn(statistics.referral_total_bonus,2,0) }}</span>
                    </div>
                    <div class="inner p-4 grid gap-2 md:grid-cols-3 rounded">
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('total_register') }}</div>
                            <div class="text-sm font-bold">{{ $fn(statistics.team_total_register_count, 2, true) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('total_active_member') }}</div>
                            <div class="text-sm font-bold">{{ $fn(statistics.referral_total_active_member,2,true) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('total_deposit_amount') }}</div>
                            <div class="text-sm font-bold">{{ currency }}&ensp;{{ $fn(statistics.referral_total_deposit,2, 0) }}</div>
                        </div>
                    </div>
                </div>

                <div v-show="displayTab == 2" class="referral-box grid gap-4 p-4 rounded">
                    <div class="referral-box-head font-semibold text-sm border-b pb-2 flex items-center flex-col md:flex-row md:gap-4">
                        <span>
                            {{
                                config.public.MERCHANT == '8mbets' ||
                                config.public.MERCHANT == 'dee99' ||
                                config.public.MERCHANT == 'pikaclub' ||
                                config.public.MERCHANT == 'cambo8' ||
                                config.public.MERCHANT == '66thb' ||
                                config.public.MERCHANT == 'ng111' ||
                                config.public.MERCHANT == 'jaya11' ||
                                config.public.MERCHANT == 'mmyg77' ||
                                config.public.MERCHANT == 'peso88' ||
                                config.public.MERCHANT == 'goat77'
                                ? $t('total_direct_referral_comm')
                                : $t('total_direct_member_betting_rebate')
                            }}:
                        </span>
                        <span class="text-lg referral-statistic-summ-text">{{ currency }}&ensp;{{ $fn(statistics.direct_referral_total_comm,2,0) }}</span>
                    </div>
                    <div class="inner p-4 grid md:grid-cols-4 gap-2 rounded">
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('total_direct_member') }}</div>
                            <div class="text-sm font-bold">{{ $fn(statistics.direct_referral_total_register_count,2,true) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('total_direct_member_deposit') }}</div>
                            <div class="text-sm font-bold">{{currency}}&ensp;{{ $fn(statistics.direct_referral_total_deposit,2,0) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('total_direct_member_valid_bet') }}</div>
                            <div class="text-sm font-bold">{{currency}}&ensp;{{ $fn(statistics.direct_referral_total_validbet,2,0) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('total_direct_member_win_loss') }}</div>
                            <div class="text-sm font-bold">{{currency}}&ensp;{{ $fn(statistics.direct_referral_total_winloss || 0,2,0) }}</div>
                        </div>
                    </div>
                </div>
                <div v-show="displayTab == 2" class="referral-box grid gap-4 p-4 rounded">
                    <div class="referral-box-head font-semibold text-sm border-b pb-2 flex items-center flex-col md:flex-row md:gap-4">
                        <span>
                            {{
                                config.public.MERCHANT == '8mbets' ||
                                config.public.MERCHANT == 'dee99' ||
                                config.public.MERCHANT == 'pikaclub' ||
                                config.public.MERCHANT == 'cambo8' ||
                                config.public.MERCHANT == '66thb' ||
                                config.public.MERCHANT == 'ng111' ||
                                config.public.MERCHANT == 'jaya11' ||
                                config.public.MERCHANT == 'mmyg77' ||
                                config.public.MERCHANT == 'peso88' ||
                                config.public.MERCHANT == 'goat77'
                                ? $t('total_team_referral_comm')
                                : $t('total_team_betting_rebate')
                            }}:
                        </span>
                        <span class="text-lg referral-statistic-summ-text">{{ currency }}&ensp;{{ $fn(statistics.team_total_comm,2,0) }}</span>
                    </div>
                    <div class="inner p-4 grid md:grid-cols-4 gap-2 rounded">
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('total_team_member') }}</div>
                            <div class="text-sm font-bold">{{ $fn(statistics.team_total_register_count,2,true) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('total_team_deposit') }}</div>
                            <div class="text-sm font-bold">{{currency}}&ensp;{{ $fn(statistics.referral_total_deposit || 0,2,0) }}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('total_team_valid_bet') }}</div>
                            <div class="text-sm font-bold">{{ currency }}&ensp;{{ $fn(statistics.team_total_validbet,2,0)}}</div>
                        </div>
                        <div class="col-span-1 text-center flex justify-between md:justify-center md:flex-col md:min-h-[100px]">
                            <div class="text-xs font-black pb-1">{{ $t('total_team_win_loss') }}</div>
                            <div class="text-sm font-bold">{{ currency }}&ensp;{{ $fn(statistics.team_total_winloss || 0,2,0)}}</div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
</template>


<script setup>
const config = useRuntimeConfig()
const props = defineProps({
    isShown: Boolean
})
const {$getCurrency} = useNuxtApp()
const initBefore = ref(false)

watch(() => props.isShown, (shown) => {
    if (shown && !initBefore.value) {
        initBefore.value = true
    }
}, {immediate: true})

const currency = $getCurrency()
const statistics = inject('statistics')

const displayTab = ref(1);
</script>