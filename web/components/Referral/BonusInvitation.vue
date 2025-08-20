<template>
    <div class="invitation-page_swipe-box mt-3">
        <div class="invitation-page_swipe-box_bottom">
            <!-- Invite Friend -->
            <div class="invitation-page_swipe-box_bottom_item">
                <div class="swipe-icon">
                    <div class="swipe-icon-pedestal"></div>
                    <div class="swipe-icon-light"></div>
                    <div class="swipe-icon-particle"></div>
                    <div class="swipe-icon-main invite-friends"></div>
                </div>
                <p> {{$t('every_invite_a_friend')}}<br /> {{$t('to_get')}}&nbsp;
                    <span class="currency invitation-page_yellow">
                        <span class="amount">{{referral_bonus || 0}}</span>
                    </span>
                </p>
            </div>

            <!-- Deposit Bonus -->
            <div class="invitation-page_swipe-box_bottom_item">
                <div class="swipe-icon">
                    <div class="swipe-icon-pedestal"></div>
                    <div class="swipe-icon-light"></div>
                    <div class="swipe-icon-particle"></div>
                    <div class="swipe-icon-main deposit-bonus"></div>
                </div>
                <p> {{ $t('deposit_bonus') }} <br /> {{$t('rebate_up_to')}}&nbsp;
                    <span class="invitation-page_yellow">{{deposit_bonus || 0}}</span>
                </p>
            </div>

            <!-- Commission Rebate -->
            <div class="invitation-page_swipe-box_bottom_item">
                <div class="swipe-icon">
                    <div class="swipe-icon-pedestal"></div>
                    <div class="swipe-icon-light"></div>
                    <div class="swipe-icon-particle"></div>
                    <div class="swipe-icon-main commission-rebate"></div>
                </div>
                <p>{{$t('commission_rebate')}}<br /> {{$t('up_to')}} 
                    <!-- <span class="invitation-page_yellow">35</span>&nbsp; -->
                    <span class="invitation-page_yellow">{{commission_rebate || 0}}</span>
                </p>
            </div>
        </div>
    </div>
</template>

<script setup>
const { $pub } = useNuxtApp();
const { $api, $toast, $fn } = useNuxtApp()
const referral_bonus = ref('')
const deposit_bonus = ref('')
const showBonuses = ref([])
const emit = defineEmits(['update:showBonuses'])
const commission_rebate = ref('')
const userStore = useUserStore()
const referralSetting =async () => {
        const res = await $api('referral/get-referral-setting-display')
        if (!res.status) {
            $toast(res.status, res.msg);
            return
        }
        if (res.status) {
            referral_bonus.value = res.data?.referral_bonus;
            deposit_bonus.value = res.data?.deposit_bonus;
            commission_rebate.value = res.data?.commission_rebate ?? 0;
            showBonuses.value = res.data.category;
             emit('update:showBonuses', showBonuses.value)
        }

    }
    
onMounted(async () => {
    referralSetting();
})
</script>

<!-- style nex191 main.css line no 6490 to 6618  -->

<style scoped>
.invitation-page_swipe-box {
    position: relative;
    padding-bottom: 50px;
    padding-top: 0px;
    overflow: hidden;
    width: 100%;
    height: auto;
    color: #fff;
    background-image: url('/img/invite-friends/stage.png');
    background-size: cover;
    background-position: center bottom;
    background-repeat: no-repeat;
    margin-bottom: 10px;
}

.invitation-page_swipe-box_bottom {
    display: flex;
    justify-content: center;
    padding: 0 36px;
    margin-top: 28px;
}

.invitation-page_swipe-box_bottom_item {
    width: 120px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}

.invitation-page_swipe-box_bottom_item .swipe-icon {
    position: relative;
    width: 130px;
    height: 130px;
}

.swipe-icon-pedestal {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    height: 100%;
    background-image: url('/img/invite-friends/referral-yellow-base.png');
    background-size: cover;
    background-position: center bottom;
    background-repeat: no-repeat;
}

.swipe-icon-light {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    height: 100%;
    background-image: url('/img/invite-friends/referral-yellow-light.png');
    background-size: cover;
    background-position: center bottom;
    background-repeat: no-repeat;
    animation: icon-light-opacity 1.5s ease-in-out infinite;
}

.swipe-icon-particle {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    height: 80%;
    background-image: url('/img/invite-friends/referral-yellow-square-light.png');
    background-size: cover;
    background-position: center bottom;
    background-repeat: no-repeat;
}

.swipe-icon-main {
    position: absolute;
    top: 20%;
    left: 50%;
    transform: translateX(-50%);
    width: 55%;
    height: 55%;
    background-size: cover;
    background-position: center bottom;
    background-repeat: no-repeat;
    animation: icon-main-move 1.5s ease-in-out infinite;
}

.swipe-icon-main.invite-friends {
    background-image: url('/img/invite-friends/referral-yellow-invite-friends.png');
}

.swipe-icon-main.deposit-bonus {
    background-image: url('/img/invite-friends/referral-yellow-deposit.png');
}

.swipe-icon-main.commission-rebate {
    background-image: url('/img/invite-friends/referral-yellow-commision-rebate.png');
}

.invitation-page_swipe-box_bottom_item p {
    margin-top: 0px;
    max-width: 130px;
    font-size: 10px;
    font-weight: 500;
    line-height: 120%;
    letter-spacing: -0.2px;
    text-align: center;
}

.invitation-page_yellow {
    color: #C7B587;
}

.currency .amount {
    font-size: 10px;
}

/* Animations */
@keyframes icon-light-opacity {

    0%,
    100% {
        opacity: 0.6;
    }

    50% {
        opacity: 1;
    }
}

@keyframes icon-main-move {

    0%,
    100% {
        transform: translate(-50%, 0);
    }

    50% {
        transform: translate(-50%, -5px);
    }
}
</style>