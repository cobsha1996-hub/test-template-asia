<template>
    <div class="first_deposit_container">
        <div class="how-to-register-bg">
            <div class="header-content">
                <div class="header-text">
                    <div class="welcome-text">{{ $t('register_welcome', { merchant: config.public.MERCHANT }) }}</div>
                    <div class="register_heading" v-html="$t('how_to_register_question_mark')" />
                    <div class="sub-heading">{{ $t('new_members_rewards_up_to', {
                        amount: rewardAmount, currency:
                            dashboardStore?.data?.currency
                    }) }}</div>
                </div>
                <button v-if="!userStore.loggedIn" type="button" @click="triggerRegister" class="register-btn hidden md:block">
                    {{ $t('register_now') }}
                </button>
            </div>
            <div class="steps-image-container">
                <img class="steps-image" :src="$pub('/img/register-steps-stars.png')" alt="register-steps-stars" />
            </div>
            <div class="reward-steps-container">
                <div class="reward-box first-step">
                    <div class="reward-content">
                        <img :src="$pub('/img/register-steps-1.png')" alt="register-steps-1">
                        <div class="step-title">{{ $t('create_account') }}</div>
                        <div class="step-description" v-html="$t('home_how_to_register_step_content_1_text')" />
                    </div>
                </div>
                <div class="reward-box second-step">
                    <div class="reward-content">
                        <img :src="$pub('/img/register-steps-2.png')" alt="register-steps-2">
                        <div class="step-title">{{ $t('make_a_deposit') }}</div>
                        <div class="step-description" v-html="$t('home_how_to_register_step_content_2_text')" />
                    </div>
                </div>
                <div class="reward-box third-step">
                    <div class="reward-content">
                        <img :src="$pub('/img/register-steps-3.png')" alt="register-steps-3">
                        <div class="step-title">{{ $t('start_winning') }}</div>
                        <div class="step-description" v-html="$t('home_how_to_register_step_content_3_text')" />
                    </div>
                </div>
                <div class="reward-box fourth-step">
                    <div class="reward-content">
                        <img :src="$pub('/img/register-steps-4.png')" alt="register-steps-4">
                        <div class="step-title">{{ $t('get_reward') }}</div>
                        <div class="step-description" v-html="$t('home_how_to_register_step_content_4_text')" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const mainStore = useMainStore()
const config = useRuntimeConfig();
const { $pub } = useNuxtApp();
const { locale } = useI18n()
const menuStore = useMenuStore();
const dashboardStore = useDashboardStore();
const userStore = useUserStore()
const triggerRegister = inject('triggerRegister')

const rewardAmount = computed(() => {
    if (dashboardStore.ready && dashboardStore?.data?.currency) {
        if (dashboardStore.data.currency == 'VND') {
            return `8,888!`
        }
        else if (dashboardStore.data.currency == 'SGD') {
            return `1,500!`
        }
        else if (dashboardStore.data.currency == 'MYR') {
            return `1,500!`
        }
        else if (dashboardStore.data.currency == 'USD') {
            return `2,880!`
        }
        else if (dashboardStore.data.currency == 'THB') {
            return `3,000`
        }
    }
})
</script>