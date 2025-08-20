<template>
    <div>
        <div class="hidden md:block vip_table_bg overflow-auto mt-2 light-scrollbar-h">
            <table v-if="loaded" class="vip-table">
                <thead>
                    <tr>
                        <th>{{ $t("vip_level") }}</th>
                        <th v-if="hasUpgradePoints">{{ $t("upgrade_vip_points") }}</th>
                        <th v-if="hasAccumulateDeposit">{{ $t("accumulated_deposit") }}</th>
                        <th v-if="hasUpgradeBonus">{{ $t("upgrade_bonus") }}</th>
                        <th v-if="hasBirthdayBonus">{{ $t("birthday_bonus") }}</th>
                        <th v-if="hasMonthBonus">{{ $t("month_bonus") }}</th>
                        <th v-if="hasMonthlyAid">{{ $t("monthly_aid") }}</th>
                        <th v-if="hasWeeklyAid">{{ $t("weekly_aid") }}</th>
                        <th v-if="hasDailylyAid">{{ $t("daily_aid") }}</th>
                        <th v-if="hasWeekBonus">{{ $t("weekly_bonus") }}</th>
                        <th v-if="hasHolidayBonus">{{ $t("holiday_bonus") }}</th>
                        <th v-if="hasBonusGift">{{ $t("bonus_gift") }}</th>
                    </tr>
                </thead>
                <tbody v-if="vip_privilege_data.length > 0">
                    <tr v-for="v in vip_privilege_data" :key="v.id">
                        <td>
                            <div class="flex items-center justify-center relative">
                                <div v-if="[1].includes(config.public?.TMPL_TYPE)" class="w-[25px] mr-2">
                                    <img class="w-[25px] mx-auto" :src="`${config.public.COMMON_BUCKET}web_asset/hot.png`">
                                </div>
                                <template v-else>
                                    <div v-if="v.hot == '1'" class="w-[25px] mr-2">
                                        <img class="w-[25px] mx-auto" :src="`${config.public.COMMON_BUCKET}web_asset/hot.png`">
                                    </div>
                                </template>
                                <div class="w-[25px] h-[25px] mr-2 flex justify-center items-center">
                                    <img v-if="v.img" :src="v.img" class="max-w-full max-h-full" alt="vip_icon">
                                    <img v-else class="max-w-full max-h-full"
                                        :src="`${config.public.STATIC_ROOT}img/vip/rank_icon/vip${v.level}.png?v=2`"
                                        alt="vip_icon">
                                </div>

                                {{ v.vip_level }}
                            </div>
                        </td>
                        <td v-if="hasUpgradePoints">{{ $fn(v.upgrade_points, 2) }}</td>
                        <td v-if="hasAccumulateDeposit">{{ $fn(v.accumulate_deposit, 2) }}</td>
                        <td v-if="hasUpgradeBonus">{{ $fn(v.upgrade_bonus, 2) }}</td>
                        <td v-if="hasBirthdayBonus">{{ $fn(v.birthday_bonus, 2) }}</td>
                        <td v-if="hasMonthBonus">
                            <div class="flex items-center justify-center">
                                <div class="mr-2">{{ typeof v.month_bonus == 'undefined' ? 0 : v.month_bonus.amount ?
                                    $fn(v.month_bonus.amount, 2) : $fn(v.month_bonus, 2)}}</div>
                                <Tooltip
                                    v-if="typeof v.month_bonus != 'undefined' && (v.month_bonus.last_month_accum_point || v.month_bonus.last_month_deposit)"
                                    direction="right" :width="300">
                                    <div v-if="v.month_bonus.last_month_accum_point" class="text-xs">
                                        {{ $t("last_month_accumulative_point") }}: {{
                                            $fn(v.month_bonus.last_month_accum_point, 2) }}</div>
                                    <div v-if="v.month_bonus.last_month_deposit" class="text-xs">
                                        {{ $t("last_month_deposit") }}: {{ $fn(v.month_bonus.last_month_deposit, 2) }}
                                    </div>
                                </Tooltip>
                            </div>
                        </td>
                        <td v-if="hasMonthlyAid">{{ $fn(v.monthly_aid, 2) }}%</td>
                        <td v-if="hasWeeklyAid">{{ $fn(v.weekly_aid, 2) }}%</td>
                        <td v-if="hasDailylyAid">{{ $fn(v.daily_aid, 2) }}%</td>
                        <td v-if="hasWeekBonus">
                            <div class="flex items-center justify-center">
                                <div class="mr-2">{{ typeof v.week_bonus == 'undefined' ? 0 : v.week_bonus.amount ?
                                    $fn(v.week_bonus.amount, 2) : $fn(v.week_bonus, 2)}}</div>
                                <Tooltip
                                    v-if="typeof v.week_bonus != 'undefined' && (v.week_bonus.last_week_accum_point || v.week_bonus.last_week_deposit)"
                                    direction="right" :width="300">
                                    <div v-if="v.week_bonus.last_week_accum_point" class="text-xs">
                                        {{ $t("last_week_accumulative_point") }}: {{
                                            $fn(v.week_bonus.last_week_accum_point, 2) }}</div>
                                    <div v-if="v.week_bonus.last_week_deposit" class="text-xs">
                                        {{ $t("last_week_deposit") }}: {{ $fn(v.week_bonus.last_week_deposit, 2) }}</div>
                                </Tooltip>
                            </div>
                        </td>
                        <td v-if="hasHolidayBonus">{{ $fn(v.holiday_bonus, 2) }}</td>
                        <td v-if="hasBonusGift">
                            <div v-if="v.gift" class="flex items-center justify-center">
                                <div class="mr-2">{{ v.gift }}</div>
                                <div v-if="v.gift_img"><img style="width: 50px; height: 50px; object-fit: cover;"
                                        :src="v.gift_img" /></div>
                            </div>
                            <div v-else>-</div>
                        </td>
                    </tr>
                </tbody>
                <tbody v-else>
                    <tr>
                        <td colspan="100" class="text-center">{{ $t('no_record') }}</td>
                    </tr>
                </tbody>
            </table>
            <table v-else class="vip-table">
                <thead>
                    <tr>
                        <th v-for="v in 10" :key="v">
                            <div class="skeleton w-full h-[25px]"></div>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="v in 20" :key="v">
                        <td v-for="i in 10" :key="i">
                            <div class="skeleton w-full h-[25px]"></div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div v-if="loaded" class="block md:hidden">
            <div class="font-bold text-base vip-box-text text-center">{{ $t("vip_introduction") }}</div>
            <div class="flex flex-wrap items-center justify-center gap-x-2 gap-y-4 mt-4">
                <div v-if="hasUpgradeBonus" class="bg-vip-card py-[25px] px-[10px] rounded-[5px] text-center"
                    style="width: calc(50% - 10px)">
                    <img class="w-[50px] mx-auto" src="~/assets/img/icons/vip_icon_upgrade.png" alt="vip_icon_upgrade">
                    <div class="mt-[5px] text-xs text-[var(--vip-reward-title)]">{{ $t("upgrade_bonus") }}</div>
                    <div class="mt-[14px] text-xs text-[var(--vip-reward-desc)]">{{ selectedData && selectedData?.upgrade_bonus ?
                        $fn(selectedData.upgrade_bonus, 2) : '--'}}</div>
                </div>
                <div v-if="hasBirthdayBonus" class="bg-vip-card py-[25px] px-[10px] rounded-[5px] text-center"
                    style="width: calc(50% - 10px)">
                    <img class="w-[50px] mx-auto" src="~/assets/img/icons/vip_icon_birthday.png"
                        alt="vip_icon_birthday">
                    <div class="mt-[5px] text-xs text-[var(--vip-reward-title)]">{{ $t("birthday_bonus") }}</div>
                    <div class="mt-[14px] text-xs text-[var(--vip-reward-desc)]">{{ selectedData && selectedData?.birthday_bonus != 0 ?
                        $fn(selectedData.birthday_bonus, 2) : '--'}}</div>
                </div>
                <div v-if="hasMonthBonus" class="bg-vip-card py-[25px] px-[10px] rounded-[5px] text-center"
                    style="width: calc(50% - 10px)">
                    <img class="w-[50px] mx-auto" src="~/assets/img/icons/vip_icon_month.png" alt="vip_icon_month">
                    <div class="mt-[5px] text-xs text-[var(--vip-reward-title)]">{{ $t("month_bonus") }}</div>
                    <div class="mt-[14px] text-xs text-[var(--vip-reward-desc)]">{{ selectedData && selectedData?.month_bonus != 0 ?
                        $fn(selectedData.month_bonus, 2) : '--'}}</div>
                </div>
                <div v-if="hasMonthlyAid" class="bg-vip-card py-[25px] px-[10px] rounded-[5px] text-center"
                    style="width: calc(50% - 10px)">
                    <img class="w-[50px] mx-auto" src="~/assets/img/icons/vip_icon_aid.png" alt="vip_icon_aid">
                    <div class="mt-[5px] text-xs text-[var(--vip-reward-title)]">{{ $t("monthly_aid") }}</div>
                    <div class="mt-[14px] text-xs text-[var(--vip-reward-desc)]">{{ selectedData && selectedData?.monthly_aid != 0 ?
                        `${$fn(selectedData.monthly_aid, 0)}%` : '--'}}</div>
                </div>
                <div v-if="hasWeeklyAid" class="bg-vip-card py-[25px] px-[10px] rounded-[5px] text-center"
                    style="width: calc(50% - 10px)">
                    <img class="w-[50px] mx-auto" src="~/assets/img/icons/vip_icon_aid.png" alt="vip_icon_aid">
                    <div class="mt-[5px] text-xs text-[var(--vip-reward-title)]">{{ $t("weekly_aid") }}</div>
                    <div class="mt-[14px] text-xs text-[var(--vip-reward-desc)]">{{ selectedData && selectedData?.weekly_aid != 0 ?
                        `${$fn(selectedData.weekly_aid, 0)}%` : '--'}}</div>
                </div>
                <div v-if="hasDailylyAid" class="bg-vip-card py-[25px] px-[10px] rounded-[5px] text-center"
                    style="width: calc(50% - 10px)">
                    <img class="w-[50px] mx-auto" src="~/assets/img/icons/vip_icon_aid.png" alt="vip_icon_aid">
                    <div class="mt-[5px] text-xs text-[var(--vip-reward-title)]">{{ $t("daily_aid") }}</div>
                    <div class="mt-[14px] text-xs text-[var(--vip-reward-desc)]">{{ selectedData && selectedData?.daily_aid != 0 ?
                        `${$fn(selectedData.daily_aid, 0)}%` : '--'}}</div>
                </div>
                <div v-if="hasWeekBonus" class="bg-vip-card py-[25px] px-[10px] rounded-[5px] text-center"
                    style="width: calc(50% - 10px)">
                    <img class="w-[50px] mx-auto" src="/img/vip/bonus/week_bonus.png" alt="vip_icon_week">
                    <div class="mt-[5px] text-xs text-[var(--vip-reward-title)]">{{ $t("weekly_bonus") }}</div>
                    <div class="mt-[14px] text-xs text-[var(--vip-reward-desc)]">{{ selectedData && selectedData?.week_bonus != 0 ?
                        $fn(selectedData.week_bonus, 2) : '--'}}</div>
                </div>
                <div v-if="hasHolidayBonus" class="bg-vip-card py-[25px] px-[10px] rounded-[5px] text-center"
                    style="width: calc(50% - 10px)">
                    <img class="w-[50px] mx-auto" src="/img/vip/bonus/holiday_bonus.png" alt="vip_icon_holiday">
                    <div class="mt-[5px] text-xs text-[var(--vip-reward-title)]">{{ $t("holiday_bonus") }}</div>
                    <div class="mt-[14px] text-xs text-[var(--vip-reward-desc)]">{{ selectedData && selectedData?.holiday_bonus != 0 ?
                        $fn(selectedData.holiday_bonus, 2) : '--'}}</div>
                </div>
                <div v-if="hasBonusGift && selectedData?.gift_name" class="bg-vip-card py-[25px] px-[10px] rounded-[5px] text-center"
                    style="width: calc(50% - 10px)">
                    <img class="w-[50px] mx-auto" src="~/assets/img/icons/vip_icon_gift.png" alt="vip_icon_gift">
                    <div class="mt-[5px] text-xs text-[var(--vip-reward-title)]">{{ $t("vip_gift") }}</div>
                    <button v-if="selectedData?.gift_name" @click="openModal" type="button" class="voucher_btn">{{
                        selectedData ? selectedData?.gift_name : '--' }}</button>
                    <div v-else class="voucher_btn">--</div>
                </div>
            </div>
        </div>
        <div v-show="tnc_display" class="mt-10 p-5 vip-desc-container">
            <div class="text-center font-bold text-base vip-desc-title">{{ $t("rule_description") }}</div>
            <div class="overflow-auto text-sm vip-desc-content">
                <InfoText :cacheKey="`vip_privillege_${locale}`"
                    :textUrl="`${config.public.INFO_URL}backend/${config.public.ENV}/${locale}/vip_member_privilege.html`"
                    textClass="vip_desc" @textHandler="textHandler" />
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const { locale } = useI18n()
const vip_privilege_data = inject('vip_privilege_data')
const props = defineProps({
    data: Object,
})


const loaded = inject('loaded')
const selectedData = inject('selectedData')
const openModal = inject('openModal')

const tnc_display = ref(true)
const textHandler = (e) => {
    tnc_display.value = false;
}

const hasUpgradeBonus = computed(() => {
    if (props.data && props.data.display && props.data.display.upgrade_bonus && props.data.display.upgrade_bonus == 1) {
        return true;
    }
    return false;
})

const hasUpgradePoints = computed(() => {
    if (props.data && props.data.display && props.data.display.upgrade_points && props.data.display.upgrade_points == 1) {
        return true;
    }
    return false;
})

const hasAccumulateDeposit = computed(() => {
    if (props.data && props.data.display && props.data.display.accumulate_deposit && props.data.display.accumulate_deposit == 1) {
        return true;
    }
    return false;
})

const hasBirthdayBonus = computed(() => {
    if (props.data && props.data.display && props.data.display.birthday_bonus && props.data.display.birthday_bonus == 1) {
        return true;
    }
    return false;
})

const hasMonthBonus = computed(() => {
    if (props.data && props.data.display && props.data.display.month_bonus && props.data.display.month_bonus == 1) {
        return true;
    }
    return false;
})

const hasWeekBonus = computed(() => {
    if (props.data && props.data.display && props.data.display.week_bonus && props.data.display.week_bonus == 1) {
        return true;
    }
    return false;
})

const hasMonthlyAid = computed(() => {
    if (props.data && props.data.display && props.data.display.monthly_loss && props.data.display.monthly_loss == 1) {
        return true;
    }
    return false;
})

const hasWeeklyAid = computed(() => {
    if (props.data && props.data.display && props.data.display.weekly_loss && props.data.display.weekly_loss == 1) {
        return true;
    }
    return false;
})

const hasDailylyAid = computed(() => {
    if (props.data && props.data.display && props.data.display.daily_loss && props.data.display.daily_loss == 1) {
        return true;
    }
    return false;
})

const hasHolidayBonus = computed(() => {
    if (props.data && props.data.display && props.data.display.holiday_bonus && props.data.display.holiday_bonus == 1) {
        return true;
    }
    return false;
})

const hasBonusGift = computed(() => {
    if (props.data && props.data.display && props.data.display.vip_gift && props.data.display.vip_gift == 1) {
        return true;
    }
    return false;
})

</script>