<template v-if="inviteFriends?.data?.levels">
    <div class="invite-friends-container">
        <template v-if="config.public.ENV == 'production'">
            <img :src="$pub(`/img/invite-friends/image-${selectedCountryCode}.jpg`)" class="max-w-[500px] w-full"
                alt="Invite Friends Team">
        </template>
        <template v-else>
            <div v-if="inviteFriends?.data?.levels?.length > 0" class="invite-friends-title-header">
                <div class="invite-friends-title-img">
                    <img :src="$pub('/img/logo.png')"
                        alt="invite-friends-logo-img">
                </div>
                <div class="invite-friends-title">{{ $t('easy_to_share') }},<br>{{ $t('get_money_back') }}!</div>
                <!-- <div class="invite-friends-desc">{{ $t('invite_friends_desc') }}</div> -->
            </div>
            <div v-if="inviteFriends?.data?.levels?.length > 0" class="cards-content">
                <div class="your-income-card">
                    <div class="your-income-profile-container">
                        <div class="your-income-profile-box">
                            <div class="your-income-profile-box-content">
                                <div class="inner-circle-line">
                                    <div class="inner">
                                        <img :src="$pub(`/img/referral/1.png`)" alt="icon-profile">
                                    </div>
                                </div>
                            </div>
                        </div>
                        <span>{{ $t('you') }}</span>
                    </div>
                    <div class="your-income-levels-content">
                        <p class="your-income-title">{{ $t('your_income') }}</p>
                        <div class="your-income-container">
                            <p v-for="data in inviteFriends.data.levels" :key="(data)" class="your-income-content">{{ $t('level') }} {{ data.level }} {{ $t('total_bet').toLowerCase() }} {{ $fn(data.amount) }}: {{ $fn(data.sum_bonus) }}</p>
                        </div>
                        <p class="total-daily-income-content">{{ $t('total_daily_income') }}: <span class="total-daily-income-value">{{ $fn(inviteFriends.data.total_daily_income) }}</span></p>
                    </div>
                </div>
                <div v-for="data in inviteFriends.data.levels" :key="(data)" class="levels-card-container">            
                    <div v-for="subLevels in data.sub_levels" :key="(subLevels)" class="levels-cards-sublevels-container">
                        <div>
                            <Icon v-if="data.level == 3 && subLevels.sub_level == 2" class="sublevels-tilted-arrow icon-double-arrow"/>
                            <Icon v-else class="sublevels-icon-arrow icon-double-arrow" alt="icon-arrow"/>
                            <div class="levels-card">
                                <div class="level-container">
                                    <div class="level-box">
                                        <div class="level-box-inner">
                                            <div class="inner">
                                                <img :src="$pub(`/img/referral/${data.level}/${subLevels.sub_level}.png`)" alt="icon-account">
                                            </div>
                                        </div>
                                    </div>
                                    <span class="level-sublevel-display">{{ $t('level') }} {{ data.level }}-{{ subLevels.sub_level }}</span>
                                    <div class="sub-level-text-container">
                                        <div class="sub-level-bet-amounts-text">{{ $t('bet_amounts').toUpperCase() }} : <span>{{ $fn(subLevels.amount) }}</span></div>
                                        <div class="contribute-commission-text">{{ $t('contribute_commision_to_you') }}: {{ subLevels.commission_percentage }}%</div>
                                        <div class="commission-calculation-text">{{ subLevels.amount }} x {{ subLevels.commission_percentage }}% = {{ $fn(subLevels.commission_value) }}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div v-if="data.sub_levels.length !== 2" class="levels-cards-sublevels-container"></div>
                </div>
            </div>
            <div class="invite-bonus-container">
                <div v-if="inviteFriends.data?.deposit_bonus" class="invite-bonus-content">
                    <div class="invite-bonus-title"><Icon iconClass="icon-deposit mr-2" />{{ $t('deposit_bonus') }}</div>
                    <div class="invite-bonus-desc">{{ $t('invite_deposit_bonus_desc') }} {{ $t('invite_bonus_desc_furthermore') }}</div>
                    <div v-if="inviteFriends.data?.deposit_bonus" class="invite-bonus-table-container">
                        <table  class="invite-bonus-table">
                            <thead>
                                    <th>{{ $t("vip_level") }}</th>
                                    <th>{{ $t('bonus_ratio') }}</th>
                            </thead>
                            <tbody v-if="inviteFriends.data.deposit_bonus.vip_levels.length > 0">
                                <tr v-for="(value, index) in inviteFriends.data.deposit_bonus.vip_levels" :key="index">
                                    <td>Lv {{value.level}}</td>
                                    <td>{{value.bonus_rate}}</td>
                                </tr>
                            </tbody>
                            <tbody v-else>
                                <tr>
                                    <td colspan="100" class="text-center">{{ $t('no_record') }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div v-else class="skeleton"></div>
                </div>
                <div v-if="inviteFriends.data?.bet_commission" class="invite-bonus-content">
                    <div class="invite-bonus-title"><Icon iconClass="icon-bet-commission mr-2" />{{ $t('bet_commission') }}</div>
                    <div class="invite-bonus-desc">{{ $t('invite_bet_commission_desc') }} {{ $t('invite_bonus_desc_furthermore') }}</div>
                    <div v-if="inviteFriends.data?.bet_commission" class="invite-bonus-table-container">
                        <table class="invite-bonus-table">
                            <thead>
                                    <th>{{$t("vip_level")}}</th>
                                    <th>{{ $t('bonus_ratio') }}</th>
                            </thead>
                            <tbody v-if="inviteFriends.data.bet_commission.vip_levels.length > 0">
                                <tr v-for="(value, index) in inviteFriends.data.bet_commission.vip_levels" :key="index">
                                    <td>Lv {{value.level}}</td>
                                    <td>{{value.bonus_rate}}</td>
                                </tr>
                            </tbody>
                            <tbody v-else>
                                <tr>
                                    <td colspan="100" class="text-center">{{ $t('no_record') }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div v-else class="skeleton"></div>
                </div>
                <div v-if="inviteFriends.data?.net_loss_commission" class="invite-bonus-content">
                    <div class="invite-bonus-title"><Icon iconClass="icon-bet-commission mr-2" />{{ $t('net_loss_commission') }}</div>
                    <div class="invite-bonus-desc">{{ $t('invite_net_loss_commission_desc') }} {{ $t('invite_bonus_desc_furthermore') }}</div>
                    <div v-if="inviteFriends.data?.net_loss_commission" class="invite-bonus-table-container">
                        <table class="invite-bonus-table">
                            <thead>
                                    <th>{{$t("vip_level")}}</th>
                                    <th>Bonus Ratio</th>
                            </thead>
                            <tbody v-if="inviteFriends.data.net_loss_commission.vip_levels.length > 0">
                                <tr v-for="(value, index) in inviteFriends.data.net_loss_commission.vip_levels" :key="index">
                                    <td>Lv {{value.level}}</td>
                                    <td>{{value.bonus_rate}}</td>
                                </tr>
                            </tbody>
                            <tbody v-else>
                                <tr>
                                    <td colspan="100" class="text-center">{{ $t('no_record') }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div v-else class="skeleton"></div>
                </div>
            </div>
        </template>
    </div>
    <!-- <div v-else class="skeleton"></div> -->
</template>

<script setup>
import { getJSON } from '~/assets/js/cache'

const { isMobile } = useDevice();
const config = useRuntimeConfig()
const props = defineProps({
    isShown: Boolean
})
const {$api, $toast, $fn, $getCurrency} = useNuxtApp()
const currency = $getCurrency()

const initBefore = ref(false)
const inviteFriends = ref('');

watch(() => props.isShown, (shown) => {
    if (shown && !initBefore.value) {
        initBefore.value = true
    }
}, {immediate: true})

onMounted(async () => {
    // const res = await fetch('/invite-friends.json')
    const res = await getJSON(`${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV}/referral/referral_banner.json`, 'referral_banner')
    // const res = await $fetch(`${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV}/referral/referral_banner.json`)
    inviteFriends.value = res.data;
})

const { locale, locales } = useI18n()
const selectedCountryCode = computed(() => {
    const selectedLang = locales.value.find(l => l.code == locale.value)
    if (selectedLang) {
        return selectedLang.code.split('-')[0]
    }
    return locales.value[0].code.split('-')[0]
})

</script>

<style scoped>
    .invite-friends-container {
        max-width: 914px;
    }

    .invite-friends-title-header {
        text-align: center;
    }

    .invite-friends-title-img {
        margin-left: 180px;
        margin-right: 180px;
    }

    .invite-friends-title-img img {
        width: clamp(0px, 23.5vw, 110px);
        margin: auto;
    }

    .invite-friends-desc {
        margin-bottom: 1rem;
        font-size: clamp(0px, 3vw, 18px);
    }

    .invite-friends-title {
      font-size: clamp(0px, 4.7vw, 27px);
      font-weight: bold;
      text-align: center;
      display: inline-block;
      line-height: 1.2;
      margin-top: 16px;
      margin-bottom: 16px;
      text-transform: uppercase;
    }

    .cards-content {
        margin: auto;
        width: clamp(343px, 92vw, 500px);
    }

    .invite-bonus-container {
        margin: auto;
        width: 345.5px;
    }

    .invite-bonus-content {
        margin: 20px auto;
    }

    .your-income-card {
        display: flex;
        align-items: center;
        /* padding-right: 1.25rem;
        padding-left: 0.5rem; */
        padding-top: 17px;
        padding-bottom: 19px;
    }

    .your-income-profile-container {
        margin-left: 1.25rem;
        text-align: center;
        flex-direction: column;
        display: flex;
    }

    .your-income-profile-box {
        border-radius: 9999px;
        width: clamp(124px, 18vw, 170px);
        height: clamp(124px, 18vw, 170px);
        display: grid;
        place-content: center;
        position: relative;
        margin-left: auto;
        margin-right: auto;
    }
    
    .your-income-profile-box-content {
        --tw-bg-opacity: 1;
        background-color: rgb(0 0 0 / var(--tw-bg-opacity));
        border-radius: 9999px;
        width: clamp(111px, 17vw, 155px);
        height: clamp(111px, 17vw, 155px);
        display: grid;
        place-content: center;
        position: relative;
        margin-left: auto;
        margin-right: auto;
    }

    .your-income-profile-box-content .inner-circle-line {
        border-radius: 9999px;
        width: clamp(99px, 16vw, 145px);
        height: clamp(99px, 16vw, 145px);
        display: grid;
        place-content: center;
    }

    .your-income-profile-box-content .inner-circle-line .inner {
        border-radius: 9999px;
        width: clamp(98px, 15vw, 144px);
        height: clamp(98px, 15vw, 144px);
        display: grid;
        place-content: center;
    }

    .your-income-profile-box-content .inner-circle-line .inner img{
        position: absolute;
        bottom: 2.1rem;
        left: 1.4rem;
        width: clamp(68.44px, 11vw, 100px);
        --tw-scale-x: 1.74;
        --tw-scale-y: 1.74;
        transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
    }

    .your-income-profile-container span {
        margin-left: auto;
        margin-right: auto;
        font-weight: 900;
        font-size: clamp(12px, 2vw, 16px);
        text-transform: uppercase;
        padding-top: clamp(4px, 1vw, 6px);
        margin-top: -1.6rem;
        z-index: 40;
        width: clamp(75px, 18vw, 109px);
        height: clamp(27px, 7vw, 39px);
    }

    .your-income-levels-content {
        margin: auto;
    }

    .your-income-title {
        font-weight: 700;
        font-size: clamp(12px, 3.5vw, 17px);
        /* font-size: 12px; */
    }

    .your-income-container {
        /* height: 75px */
        margin-bottom: 15px;
        margin-top: 5px;
    }

    .your-income-content {
        font-size: clamp(10px, 1.5vw, 14px);
        /* font-size: 10px; */
        font-weight: 520;
        /* line-height: 1rem; */
    }

    .total-daily-income-content {
        font-weight: 800;
        text-transform: uppercase;
        font-size: clamp(12px, 2.5vw, 17px);
    }

    .levels-card-container {
        display: flex;
        justify-content: space-between;
        text-align: center;
        gap: 18px;
    }

    .levels-cards-sublevels-container {
        flex: 1;
        flex-direction: column;
    }

    .sublevels-tilted-arrow {
        margin-left: 1.25rem;
        display: block;
        /* width: clamp(0px, 5vw, 25px); */
        width: 17px;
        margin: 12px 0;
        --tw-rotate: -45deg;
        transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
    }

    .sublevels-icon-arrow {
        display: block;
        margin: 12px auto;
        /* width: clamp(0px, 5vw, 17px); */
        width: 17px;
    }

    .levels-card {
        display: flex;
        justify-content: center;
        padding-top: 15px;
        padding-bottom: 10px;
    }

    .level-container {
        text-align: center;
        display: flex;
        flex-direction: column;
        padding-top: 0.15rem;
    }

    .level-box {
        border-radius: 9999px;
        width: clamp(70px, 18vw, 100px);
        height: clamp(70px, 18vw, 100px);
        display: grid;
        place-content: center;
        position: relative;
        margin-left: auto;
        margin-right: auto;
    }

    .level-box-inner {
        border-radius: 9999px;
        width: clamp(63px, 18vw,93px);
        height: clamp(63px, 18vw,93px);
        display: grid;
        place-content: center;
        position: relative;
        margin-left: auto;
        margin-right: auto;
    }

    .level-box .level-box-inner .inner {
        border-radius: 9999px;
        width: clamp(62px, 15vw,89px);
        height: clamp(62px, 15vw,89px);
        display: grid;
        place-content: center;
    }

    .level-box .level-box-inner .inner img{
        position: absolute;
        right: 0rem;
        bottom: 0.4rem;
        width: clamp(76.44px, 11vw, 100px);
        --tw-scale-x: 1.1;
        --tw-scale-y: 1.1;
        transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
    }

    .level-sublevel-display {
        margin-left: auto;
        margin-right: auto;
        font-weight: 750;
        font-size: clamp(9px, 2vw, 12px);
        padding-top: 5px;
        margin-top: -1.5rem;
        z-index: 40;
        width: clamp(59px, 14vw, 85px);
        height: clamp(19px, 14vw, 27px);
        text-transform: uppercase;
    }

    .sub-level-bet-amounts-text {
        margin-top: clamp(7px, 2vw, 10px);
        font-size: clamp(10px, 2vw, 14px);
        font-weight: 800;
    }

    .contribute-commission-text {
        font-size: clamp(8px, 2vw, 11px);
    }

    .commission-calculation-text {
        font-size: clamp(10px, 2vw, 14px);
    }

    /* .sub-level-bet-amounts-text span {
        font-size: 13px;
        font-weight: bold;
    } */

    .sub-level-text-container {
        /* line-height: 15px; */
    }

    .invite-bonus-desc {
        font-size: 12px;
        margin: 16px 0;
    }

    .invite-bonus-table-container {
        padding: 7px 14px;
        border-radius: 5px;
        position: relative;
        overflow: hidden;
    }

    .invite-bonus-table {
        width: 313.5px;
    	border-collapse: separate;
        border-spacing: 0;
        border-radius: 5px;
        overflow: hidden; 
    }

    /* .invite-bonus-table-container::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
        radial-gradient(
            circle at top left,
            rgba(160, 99, 1, 0.208) ,
            rgba(0, 0, 0, 0) 40%
        ),
        radial-gradient(
            circle at bottom right,
            rgba(188, 166, 4, 0.202) ,
            rgba(0, 0, 0, 0) 40%
        );
        pointer-events: none;
        z-index: 1;
    } */

    .invite-bonus-table th {
        padding: 7.5px;
        width: 156.5px;
        font-weight: normal;
        font-size: 12px;
    }

    .invite-bonus-table td{
        padding: 7.5px;
        text-align: center;
        font-size: 12px;
    }

    .single-deposit-text {
        margin-top: 16px;
        font-size: 12px;
    }

    .invite-bonus-table-bg {
        border-radius: 9999px;
        width: 64px;
        height: 64px;
        position: absolute;
        /* top: 12px; */
    }

    .skeleton{
        height: 100px;
        margin: auto;
        width: 90%;
    }

    @media screen and (max-width:768px) {
        .invite-friends-title-img {
            margin-left: 130px;
            margin-right: 130px;
        }
        
        .invite-friends-desc {
            margin-left: 38px;
            margin-right: 38px;
        }

        .your-income-content,
        .total-daily-income-content,
        .contribute-commission-text,
        .commission-calculation-text {
            /* font-weight: 525; */
        }
    }
</style>