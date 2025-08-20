<template>
    <div>
        <div class="my-data-container">
            <div class="my-data-filter-list none-scrollbar" ref="referralTabList">
                <button v-for="l in list" :key="l.value" type="button" @click="changeDateRange(l)" class="referral-my-data-btn" :class="`${listValue == l.value ? 'active' : ''}`">{{ l.text }}</button>
            </div>
            <div class="my-data-title">{{ $t('my_data_team_a_data') }}:</div>
            <div class="w-full grid grid-cols-3 gap-2 md:gap-4">
                <div class="my-data-box">
                    <div class="my-data-box-top">{{ $t('my_data_members') }}</div>
                    <div class="my-data-box-line"></div>
                    <div v-if="loadCompleted" class="my-data-box-bottom">{{ $fn(members, 0) }}</div>
                    <div v-else class="my-data-box-bottom"><div class="skeleton w-full h-[50%]"></div></div>
                </div>
                <div class="my-data-box">
                    <div class="my-data-box-top">{{ $t('my_data_first_deposits') }}</div>
                    <div class="my-data-box-line"></div>
                    <div v-if="loadCompleted" class="my-data-box-bottom">{{ $fn(first_deposit, 0) }}</div>
                    <div v-else class="my-data-box-bottom"><div class="skeleton w-full h-[50%]"></div></div>
                </div>
                <div class="my-data-box">
                    <div class="my-data-box-top">{{ $t('deposit') }}</div>
                    <div class="my-data-box-line"></div>
                    <div v-if="loadCompleted" class="my-data-box-bottom">{{ $fn(deposit, 0) }}</div>
                    <div v-else class="my-data-box-bottom"><div class="skeleton w-full h-[50%]"></div></div>
                </div>
                <div class="my-data-box">
                    <div class="my-data-box-top">{{ $t('deposit_amount') }}</div>
                    <div class="my-data-box-line"></div>
                    <div v-if="loadCompleted" class="my-data-box-bottom">{{ dashboardStore.data?.currency }}&ensp;{{ $fn(deposit_amount, 2, 0) }}</div>
                    <div v-else class="my-data-box-bottom"><div class="skeleton w-full h-[50%]"></div></div>
                </div>
                <div class="my-data-box">
                    <div class="my-data-box-top">{{ $t('withdrawal') }}</div>
                    <div class="my-data-box-line"></div>
                    <div v-if="loadCompleted" class="my-data-box-bottom">{{ dashboardStore.data?.currency }}&ensp;{{ $fn(withdraw, 2, 0) }}</div>
                    <div v-else class="my-data-box-bottom"><div class="skeleton w-full h-[50%]"></div></div>
                </div>
                <div class="my-data-box">
                    <div class="my-data-box-top">{{ $t('invite_bonus') }}</div>
                    <div class="my-data-box-line"></div>
                    <div v-if="loadCompleted" class="my-data-box-bottom">{{ dashboardStore.data?.currency }}&ensp;{{ $fn(invite_bonus, 2, 0) }}</div>
                    <div v-else class="my-data-box-bottom"><div class="skeleton w-full h-[50%]"></div></div>
                </div>
                <div class="my-data-box">
                    <div class="my-data-box-top">{{ $t('bet_amount') }}</div>
                    <div class="my-data-box-line"></div>
                    <div v-if="loadCompleted" class="my-data-box-bottom">{{ dashboardStore.data?.currency }}&ensp;{{ $fn(bet_amount, 2, 0) }}</div>
                    <div v-else class="my-data-box-bottom"><div class="skeleton w-full h-[50%]"></div></div>
                </div>
                <div class="my-data-box">
                    <div class="my-data-box-top">{{ $t('deposit_bonus') }}</div>
                    <div class="my-data-box-line"></div>
                    <div v-if="loadCompleted" class="my-data-box-bottom">{{ dashboardStore.data?.currency }}&ensp;{{ $fn(deposit_bonus, 2, 0) }}</div>
                    <div v-else class="my-data-box-bottom"><div class="skeleton w-full h-[50%]"></div></div>
                </div>
                <div class="my-data-box">
                    <div class="my-data-box-top">{{ $t('my_data_net_loss_bonus') }}</div>
                    <div class="my-data-box-line"></div>
                    <div v-if="loadCompleted" class="my-data-box-bottom">{{ dashboardStore.data?.currency }}&ensp;{{ $fn(net_loss_bonus, 2, 0) }}</div>
                    <div v-else class="my-data-box-bottom"><div class="skeleton w-full h-[50%]"></div></div>
                </div>
                <div class="my-data-box">
                    <div class="my-data-box-top">{{ $t('bet_commission') }}</div>
                    <div class="my-data-box-line"></div>
                    <div v-if="loadCompleted" class="my-data-box-bottom">{{ dashboardStore.data?.currency }}&ensp;{{ $fn(bet_commission, 2, 0) }}</div>
                    <div v-else class="my-data-box-bottom"><div class="skeleton w-full h-[50%]"></div></div>
                </div>
            </div>
            <div class="my-data-dashboard-box">
                <div class="my-data-dashboard-title">{{ $t('data_dashboard') }}:</div>

                <div class="my-data-dashboard-table-box" @click="triggerTab('subordinate_data')">
                    <div class="my-data-dashboard-table-box-top">
                        <div class="my-data-dashboard-table-box-top-title">{{ $t('my_data_my_team_members') }}</div>
                        <Icon iconClass="icon-double-right-arrow"></Icon>
                    </div>
                    <div class="my-data-dashboard-table-box-bottom grid grid-cols-3">
                        <div class="my-data-dashboard-table-box-item">
                            <div class="my-data-dashboard-table-box-bottom-title">{{ $t('my_data_all_team') }}</div>
                            <div v-if="loadCompleted" class="my-data-dashboard-table-box-bottom-value">{{ $fn(total_downlines, 0) }}</div>
                            <div v-else class="my-data-dashboard-table-box-bottom-value"><div class="skeleton w-full h-[100%]"></div></div>
                        </div>
                        <div class="my-data-dashboard-table-box-item">
                            <div class="my-data-dashboard-table-box-bottom-title">{{ $t('my_data_team_a') }}</div>
                            <div v-if="loadCompleted" class="my-data-dashboard-table-box-bottom-value">{{ $fn(direct_downlines, 0) }}</div>
                            <div v-else class="my-data-dashboard-table-box-bottom-value"><div class="skeleton w-full h-[100%]"></div></div>
                        </div>
                        <div class="my-data-dashboard-table-box-item">
                            <div class="my-data-dashboard-table-box-bottom-title">{{ $t('my_data_other_team') }}</div>
                            <div v-if="loadCompleted" class="my-data-dashboard-table-box-bottom-value">{{ $fn(others_downlines, 0) }}</div>
                            <div v-else class="my-data-dashboard-table-box-bottom-value"><div class="skeleton w-full h-[100%]"></div></div>
                        </div>
                    </div>
                </div>

                <div class="my-data-dashboard-table-box" @click="triggerTab('invite_bonus')">
                    <div class="my-data-dashboard-table-box-top">
                        <div class="my-data-dashboard-table-box-top-title">{{ $t('bonus') }}</div>
                        <Icon iconClass="icon-double-right-arrow"></Icon>
                    </div>
                    <div class="my-data-dashboard-table-box-bottom grid grid-cols-3">
                        <div class="my-data-dashboard-table-box-item">
                            <div class="my-data-dashboard-table-box-bottom-title">{{ $t('my_data_all_bonus') }}</div>
                            <div v-if="loadCompleted" class="my-data-dashboard-table-box-bottom-value">{{ dashboardStore.data?.currency }}&ensp;{{ $fn(total_referral_bonus, 2) }}</div>
                            <div v-else class="my-data-dashboard-table-box-bottom-value"><div class="skeleton w-full h-[100%]"></div></div>
                        </div>
                        <div class="my-data-dashboard-table-box-item">
                            <div class="my-data-dashboard-table-box-bottom-title">{{ $t('invite_bonus') }}</div>
                            <div v-if="loadCompleted" class="my-data-dashboard-table-box-bottom-value">{{ dashboardStore.data?.currency }}&ensp;{{ $fn(invite_bonus, 2) }}</div>
                            <div v-else class="my-data-dashboard-table-box-bottom-value"><div class="skeleton w-full h-[100%]"></div></div>
                        </div>
                        <div class="my-data-dashboard-table-box-item">
                            <div class="my-data-dashboard-table-box-bottom-title">{{ $t('deposit_bonus') }}</div>
                            <div v-if="loadCompleted" class="my-data-dashboard-table-box-bottom-value">{{ dashboardStore.data?.currency }}&ensp;{{ $fn(deposit_bonus, 2) }}</div>
                            <div v-else class="my-data-dashboard-table-box-bottom-value"><div class="skeleton w-full h-[100%]"></div></div>
                        </div>
                    </div>
                </div>

                <div class="my-data-dashboard-table-box" @click="triggerTab('achievement_bonus')">
                    <div class="my-data-dashboard-table-box-top">
                        <div class="my-data-dashboard-table-box-top-title">{{ $t('bet_amounts') }}</div>
                        <Icon iconClass="icon-double-right-arrow"></Icon>
                    </div>
                    <div class="my-data-dashboard-table-box-bottom grid grid-cols-3">
                        <div class="my-data-dashboard-table-box-item">
                            <div class="my-data-dashboard-table-box-bottom-title">{{ $t('my_data_all_team') }}</div>
                            <div v-if="loadCompleted" class="my-data-dashboard-table-box-bottom-value">{{ dashboardStore.data?.currency }}&ensp;{{ $fn(total_valid_bet, 2) }}</div>
                            <div v-else class="my-data-dashboard-table-box-bottom-value"><div class="skeleton w-full h-[100%]"></div></div>
                        </div>
                        <div class="my-data-dashboard-table-box-item">
                            <div class="my-data-dashboard-table-box-bottom-title">{{ $t('my_data_team_a') }}</div>
                            <div v-if="loadCompleted" class="my-data-dashboard-table-box-bottom-value">{{ dashboardStore.data?.currency }}&ensp;{{ $fn(total_direct_valid_bet, 2) }}</div>
                            <div v-else class="my-data-dashboard-table-box-bottom-value"><div class="skeleton w-full h-[100%]"></div></div>
                        </div>
                        <div class="my-data-dashboard-table-box-item">
                            <div class="my-data-dashboard-table-box-bottom-title">{{ $t('my_data_other_team') }}</div>
                            <div v-if="loadCompleted" class="my-data-dashboard-table-box-bottom-value">{{ dashboardStore.data?.currency }}&ensp;{{ $fn(total_others_valid_bet, 2) }}</div>
                            <div v-else class="my-data-dashboard-table-box-bottom-value"><div class="skeleton w-full h-[100%]"></div></div>
                        </div>
                    </div>
                </div>

                <div class="my-data-dashboard-table-box" @click="triggerTab('turnover_bonus')">
                    <div class="my-data-dashboard-table-box-top">
                        <div class="my-data-dashboard-table-box-top-title">{{ $t('bet_commission') }}</div>
                        <Icon iconClass="icon-double-right-arrow"></Icon>
                    </div>
                    <div class="my-data-dashboard-table-box-bottom grid grid-cols-3">
                        <div class="my-data-dashboard-table-box-item">
                            <div class="my-data-dashboard-table-box-bottom-title">{{ $t('my_data_all_team') }}</div>
                            <div v-if="loadCompleted" class="my-data-dashboard-table-box-bottom-value">{{ dashboardStore.data?.currency }}&ensp;{{ $fn(total_bet_comm, 2) }}</div>
                            <div v-else class="my-data-dashboard-table-box-bottom-value"><div class="skeleton w-full h-[100%]"></div></div>
                        </div>
                        <div class="my-data-dashboard-table-box-item">
                            <div class="my-data-dashboard-table-box-bottom-title">{{ $t('my_data_team_a') }}</div>
                            <div v-if="loadCompleted" class="my-data-dashboard-table-box-bottom-value">{{ dashboardStore.data?.currency }}&ensp;{{ $fn(total_direct_bet_comm, 2) }}</div>
                            <div v-else class="my-data-dashboard-table-box-bottom-value"><div class="skeleton w-full h-[100%]"></div></div>
                        </div>
                        <div class="my-data-dashboard-table-box-item">
                            <div class="my-data-dashboard-table-box-bottom-title">{{ $t('my_data_other_team') }}</div>
                            <div v-if="loadCompleted" class="my-data-dashboard-table-box-bottom-value">{{ dashboardStore.data?.currency }}&ensp;{{ $fn(total_others_bet_comm, 2) }}</div>
                            <div v-else class="my-data-dashboard-table-box-bottom-value"><div class="skeleton w-full h-[100%]"></div></div>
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
const { $api, $toast } = useNuxtApp()
const { $getCurrency } = useNuxtApp()
const currency = $getCurrency()
const dashboardStore = useDashboardStore();
const userStore = useUserStore()
const router = useRouter();

const listValue = ref('yesterday');

const format = (date) => date.toISOString().split("T")[0]

const list = computed(() => {
    const buildList = []

    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    buildList.push({
        text: t("yesterday"),
        value: "yesterday",
        start_date: format(yesterday),
        end_date: format(yesterday),
    })

    const today = new Date()
    buildList.push({
        text: t("today"),
        value: "today",
        start_date: format(today),
        end_date: format(today),
    })

    const thisWeekStart = new Date()
    thisWeekStart.setDate(thisWeekStart.getDate() - thisWeekStart.getDay())
    buildList.push({
        text: t("this_week"),
        value: "this_week",
        start_date: format(thisWeekStart),
        end_date: format(new Date()),
    })

    const lastWeekStart = new Date()
    lastWeekStart.setDate(lastWeekStart.getDate() - lastWeekStart.getDay() - 7)
    const lastWeekEnd = new Date()
    lastWeekEnd.setDate(lastWeekEnd.getDate() - lastWeekEnd.getDay() - 1)
    buildList.push({
        text: t("last_week"),
        value: "last_week",
        start_date: format(lastWeekStart),
        end_date: format(lastWeekEnd),
    })

    const thisMonthToday = new Date()
    const thisMonthStart = new Date(thisMonthToday.getFullYear(), thisMonthToday.getMonth(), 1)
    buildList.push({
        text: t("this_month"),
        value: "this_month",
        start_date: format(thisMonthStart),
        end_date: format(thisMonthToday),
    })

    const lastMonthToday = new Date()
    const lastMonthStart = new Date(lastMonthToday.getFullYear(), lastMonthToday.getMonth() - 1, 1)
    const lastMonthEnd = new Date(lastMonthToday.getFullYear(), lastMonthToday.getMonth(), 0)
    buildList.push({
        text: t("last_month"),
        value: "last_month",
        start_date: format(lastMonthStart),
        end_date: format(lastMonthEnd),
    })

    return buildList
})

const loading = ref(false);

const members = ref(0);
const first_deposit = ref(0);
const deposit = ref(0);
const deposit_amount = ref(0);
const withdraw = ref(0);
const invite_bonus = ref(0);
const deposit_bonus = ref(0);
const bet_amount = ref(0);
const net_loss_bonus = ref(0);
const bet_commission = ref(0);
const total_downlines = ref(0);
const direct_downlines = ref(0);
const others_downlines = ref(0);
const total_referral_bonus = ref(0);
const total_valid_bet = ref(0);
const total_direct_valid_bet = ref(0);
const total_others_valid_bet = ref(0);
const total_bet_comm = ref(0);
const total_direct_bet_comm = ref(0);
const total_others_bet_comm = ref(0);

const getMyDataList = async (startDate, endDate) => {
    if(loading.value || !userStore.loggedIn){
        return
    }
    loading.value = true;
    const res = await $api('referral/referral-my-data', {
        start_date: startDate,
        end_date: endDate,
        currency: dashboardStore.data?.currency
    });
    loading.value = false;
    if (!res.status) {
        $toast(res.status, res.msg);
        return
    }
    console.log(res.data)
    members.value = res.data.direct_team.member_register;
    first_deposit.value = res.data.direct_team.first_count;
    deposit.value = res.data.direct_team.deposit;
    deposit_amount.value = res.data.direct_team.total_deposit;
    withdraw.value = res.data.direct_team.withdraw;
    invite_bonus.value = res.data.direct_team.referral_bonus;
    deposit_bonus.value = res.data.direct_team.total_referral_bonus;
    bet_amount.value = res.data.direct_team.total_valid_bet;
    net_loss_bonus.value = res.data.direct_team.total_ref_comm_amount;
    bet_commission.value = res.data.direct_team.total_comm_bet_amount;
    total_downlines.value = res.data.my_team.total_downlines;
    direct_downlines.value = res.data.my_team.direct_downlines;
    others_downlines.value = res.data.my_team.others_downlines;
    total_referral_bonus.value = res.data.my_team.total_referral_bonus;
    total_valid_bet.value = res.data.my_team.total_valid_bet;
    total_direct_valid_bet.value = res.data.my_team.total_direct_valid_bet;
    total_others_valid_bet.value = res.data.my_team.total_others_valid_bet;
    total_bet_comm.value = res.data.whole_team.bet_comm;
    total_direct_bet_comm.value = res.data.whole_team.deposit_comm;
    total_others_bet_comm.value = res.data.whole_team.winloss_comm;
};

const changeDateRange = (period) => {
    if(loading.value || listValue.value == period.value){
        return
    }
    listValue.value = period.value;
    getMyDataList(period.start_date, period.end_date);
};

const getDashboardCurrency = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && dashboardStore.data.currency) {
        return true;
    }
    return false
})

watch(() => getDashboardCurrency.value, (isTrue) => {
    if (isTrue) {
        getMyDataList(list.value[0].start_date, list.value[0].end_date);
    }
}, {
    immediate: true
})

const referralTabList = ref()
const pos = ref({ top: 0, left: 0, x: 0, y: 0 })

const mouseDownHandler = (e) => {
    referralTabList.value.style.userSelect = 'none'
    pos.value = {
        left: referralTabList.value.scrollLeft,
        top: referralTabList.value.scrollTop,
        x: e.clientX,
        y: e.clientY,
    }
    document.addEventListener('mousemove', mouseMoveHandler)
    document.addEventListener('mouseup', mouseUpHandler)
}

const mouseMoveHandler = (e) => {
    const dx = e.clientX - pos.value.x
    const dy = e.clientY - pos.value.y
    referralTabList.value.scrollTop = pos.value.top - dy
    referralTabList.value.scrollLeft = pos.value.left - dx
}

const mouseUpHandler = () => {
    referralTabList.value.style.removeProperty('user-select')
    document.removeEventListener('mousemove', mouseMoveHandler)
    document.removeEventListener('mouseup', mouseUpHandler)
}

watch(referralTabList, (el) => {
    if (el) {
        referralTabList.value.addEventListener('mousedown', mouseDownHandler)
    }
})

const emit = defineEmits(['changeTab'])
const triggerTab = (e) => {
    emit('changeTab', e)
}

const loadCompleted = computed(() => {
    if (dashboardStore.ready && dashboardStore.data && !loading.value) {
        return true
    }
    return false
})

</script>

<style scoped>
@media (min-width: 1024px) {
    .my-data-container {
        max-width: 820px;
    }
}

.my-data-filter-list {
    display: flex;
    align-items: center;
    gap: 10px;
    white-space: nowrap;
    overflow: auto;
    padding-top: 2px;
    margin-bottom: 16px;
}

.referral-my-data-btn {
    font-weight: 600;
    font-size: 18px;
    white-space: nowrap;
    padding: 16px 17px;
    border-radius: 5px;
    transition: all 0.3s;
    transform: translateY(0px);
}

.desktop .referral-my-data-btn:hover {
    transform: translateY(-2px);
}

.referral-my-data-btn.active,
.referral-my-data-btn.active:hover {
    transform: none;
}

.my-data-title {
    font-weight: 400;
    font-size: 20px;
    margin-bottom: 16px;
}

.my-data-box {
    width: 100%;
    position: relative;
    border-radius: 5px;
}

.my-data-box-top {
    width: 100%;
    font-weight: 400;
    font-size: 18px;
    text-align: center;
    word-break: break-all;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0px 10px;
}

.my-data-box-bottom {
    width: 100%;
    font-weight: 600;
    font-size: 18px;
    text-align: center;
    word-break: break-all;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0px 10px;
}

.my-data-box-line {
    width: 80%;
    height: 2px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.my-data-dashboard-box {
    margin-top: 16px;
    padding: 30px;
    border-radius: 5px;
}

.my-data-dashboard-title {
    font-weight: 400;
    font-size: 20px;
}

.my-data-dashboard-table-box {
    position: relative;
    width: 100%;
    border-radius: 5px;
    overflow: hidden;
    margin-top: 16px;
    cursor: pointer;
}

.my-data-dashboard-table-box-top {
    width: 100%;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
}

.my-data-dashboard-table-box-top i {
    font-size: 30px;
    position: absolute;
    right: 8px;
    top: 50%;
    transform: translateY(-50%);
}

.my-data-dashboard-table-box-bottom {
    position: relative;
    padding: 10px 0px;
}

.my-data-dashboard-table-box-item {
    position: relative;
}

.my-data-dashboard-table-box-item:nth-child(2)::before {
    content: '';
    width: 1px;
    height: 85%;
    position: absolute;
    top: 50%;
    left: 0;
    transform: translateY(-50%);
}

.my-data-dashboard-table-box-item:nth-child(2)::after {
    content: '';
    width: 1px;
    height: 85%;
    position: absolute;
    top: 50%;
    right: 0;
    transform: translateY(-50%);
}

.my-data-dashboard-table-box-bottom-title {
    width: 100%;
    height: 34px;
    font-weight: 400;
    font-size: 18px;
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0px 10px;
}

.my-data-dashboard-table-box-bottom-value {
    width: 100%;
    height: 34px;
    font-weight: 600;
    font-size: 18px;
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0px 10px;
}

@media (max-width: 767px) {
    .my-data-filter-list {
        gap: 8px;
    }

    .referral-my-data-btn {
        font-size: 12px;
        padding: 8px;
    }

    .my-data-title {
        font-size: 14px;
        margin-bottom: 10px;
    }

    .my-data-box-top {
        height: 25px;
        font-size: 10px;
        padding: 0px 5px;
    }

    .my-data-box-bottom {
        height: 25px;
        font-size: 10px;
        padding: 0px 5px;
    }

    .my-data-box-line {
        height: 1px;
    }

    .my-data-dashboard-box {
        padding: 15px;
    }
    
    .my-data-dashboard-title {
        font-size: 14px;
    }

    .my-data-dashboard-table-box-top {
        height: 32px;
    }

    .my-data-dashboard-table-box-top-title {
        font-size: 12px;
    }

    .my-data-dashboard-table-box-top i {
        font-size: 20px;
    }

    .my-data-dashboard-table-box-bottom {
        padding: 5px 0px;
    }

    .my-data-dashboard-table-box-bottom-title {
        height: 23px;
        font-size: 12px;
    }

    .my-data-dashboard-table-box-bottom-value {
        height: 23px;
        font-size: 12px;
    }
}
</style>