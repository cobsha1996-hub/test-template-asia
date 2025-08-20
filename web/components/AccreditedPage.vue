<template>
    <div v-if="!['siam345','siam369'].includes(config.public.MERCHANT)" class="container !mt-8" :class="isMobile ? '!p-0' : ''">
        <div class="flex first-content-div flex-col mb-4" :class="isMobile ? 'mx-2' : 'mx-4'">
            <div class="relative lg:flex gap-1">
                <div class="lg:mt-10 lg:w-[60%] flex flex-col lg:gap-5">
                    <div>
                        <div class="accredited-page-header-1">
                            {{ $t('why_choose_us') }}
                        </div>
                        <div v-if="config.public.MERCHANT == 'aw8' && dashboardStore?.data?.currency == 'THB'" class="accredited-page-header-2">
                            <div class="flex" :class="isMobile ? 'gap-1' : 'gap-3'"
                                v-html="$t('pagcor_desc')">
                            </div>
                            <!-- <div v-if="!['siam369','siam345'].includes(config.public.MERCHANT)" class="text-bottom">{{ $t('for_online_casino_excellence') }}</div> -->
                        </div>

                        <div v-else-if="config.public.MERCHANT == 'aw8' && dashboardStore?.data?.currency == 'USD' && locale == 'km-kh'" class="accredited-page-header-2">
                            <div class="flex" :class="isMobile ? 'gap-1' : 'gap-3'"
                                v-html="$t('your_better_choice_aw8_2')">
                            </div>
                            <div class="text-bottom">{{ $t('aw8_casino_excellance') }}</div>
                        </div>

                        <div v-else class="accredited-page-header-2">
                            <div class="flex" :class="isMobile ? 'gap-1' : 'gap-3'"
                                v-html="$t('your_better_choice_aw8')">
                            </div>
                            <div v-if="!['siam369','siam345'].includes(config.public.MERCHANT)" class="text-bottom">{{ $t('for_online_casino_excellence') }}</div>
                        </div>
                        <div v-if="config.public.MERCHANT == 'aw8' && dashboardStore?.data?.currency == 'USD' && locale == 'km-kh'" class="accredited-page-text-3">
                            {{ $t('aw8_payout_desc') }}
                        </div>
                        <div v-else-if="!['siam369','siam345'].includes(config.public.MERCHANT)" class="accredited-page-text-3">
                            {{ $t('aw8_are_the_preffered_malaysia_online_casino_for_guranteed_payout') }}
                        </div>
                    </div>

                    <div v-if="!isMobile">
                        <div class="hidden lg:flex time-details-container">
                            <div class="time-details-inner flex gap-10">
                                <div class="average-time-container" v-for="data in TimeDetails">
                                    <div>
                                        <div class="time-box relative">
                                            <img :src="$pub(`/img/accredited_page/frame.png`)" alt="frame">
                                            <div class="time-data">
                                                <div>
                                                    <div class="font-black time-value">
                                                        <div>{{ data.time }}</div>
                                                    </div>
                                                    <div class="time-label">
                                                        <div>
                                                            {{ data.type === 'deposit' ? $t('seconds') : $t('minutes')
                                                            }}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="time-text">
                                        <div class="time-type">{{ $t(data.type) }}</div>
                                        <div class="time-average">{{ $t('average_time') }}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div v-if="!isMobile" class="description">
                        {{ $t('average_time_description') }}
                    </div>


                </div>
                <div class="image-container">
                    <img class="pagcor-img" :src="$pub(`/img/accredited_page/pagcor-aw8.png`)" alt="PAGCOR">
                    <div class="accredited-by">
                        {{ $t('accredited_by') }}:
                    </div>
                </div>
            </div>
            <div v-if="!isMobile && !['siam345','siam369'].includes(config.public.MERCHANT)" class="hidden lg:flex gap-11 justify-center">
                <div v-for="data in accreditedCards" class="card-content">
                    <img class="card-img" :src="$pub(`/img/accredited_page/${data.header}.png`)" :alt="data.header">
                    <div class="card-text">
                        <div class="card-header">
                            {{ $t(data.header) }}
                        </div>
                        <div class="card-description">
                            {{ $t(data.description) }}
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script setup>
const { t } = useI18n()
const config = useRuntimeConfig();
const { $pub } = useNuxtApp();
const { isMobile } = useDevice();
const dashboardStore = useDashboardStore();
const { locale } = useI18n()

const accreditedCards = ([
    { header: "safe_and_secured", description: "safe_and_secured_description" },
    { header: "refined_selection", description: "refined_selection_description" },
    { header: "exclusive_bonuses", description: "exclusive_bonuses_description" }
])

const TimeDetails = ([
    { type: 'deposit', time: '30' },
    { type: 'withdrawal', time: '3' },
])

</script>

<style scoped>
.card {
    flex: 1 1 0%;
}

.card-content {
    display: flex;
    gap: 10px;
    justify-content: space-between;
    border-radius: 10px;
    padding: 32px;
    background: #F0F1F4;
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 10px 0px;
    width: 33%;
}

.average-time-container {
    display: flex;
    align-items: center;
    color: #173998;
}

.time-box {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
}

.time-data {
    position: absolute;
    border-radius: 100%;
    width: 65%;
    height: 65%;
    box-shadow: rgba(0, 0, 0, 0.3) 0px 1px 10px 0px;
    border-radius: 9999px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
}

.accredited-page-header-1 {
    font-weight: 900;
    color: #f8ae1b;
    font-size: 18px;
    text-transform: uppercase;
}

.accredited-page-header-2 {
    font-weight: 900;
    color: #173998;
    font-size: 32px;
    text-transform: capitalize;
}

.accredited-page-header-2 .text-bottom {
    color: #000000;
}

.accredited-page-text-3 {
    color: #707070;
    font-size: 16px;
}

.time-value {
    font-size: 32px;
}

.time-label {
    font-size: 10px;
    text-transform: uppercase;
}

.time-description {
    color: #FF0B0B;
    margin-top: 20px;
    margin-bottom: 20px;
    font-size: 20px;
}

.time-text {
    font-size: 18px;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
}

.time-type {
    font-weight: 700;
}

.description {
    color: #FF0B0B;
    margin-top: 20px;
    margin-bottom: 20px;
    font-size: 14px;
}

.image-container {
    position: relative;
}

.pagcor-img {
    width: 100%;
}

.accredited-by {
    position: absolute;
    bottom: 85%;
    right: 60%;
    color: #173998;
    font-weight: 900;
    font-size: 16px;
}

.card-img {
    height: 80px;
    width: auto;
}

.card-text {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.card-header {
    color: #173998;
    font-weight: 900;
    font-size: 20px;
    line-height: normal;
}

.card-description {
    color: #747886;
    font-size: 14px;
}

@media(max-width: 500px) {
    .accredited-by {
        font-size: 12px !important;
        right: 71%;
    }
    .accredited-page-header-1 {
        font-size: 12px;
    }
    .accredited-page-header-2 {
        font-size: 18px;
        line-height: normal;
    }
    .accredited-page-text-3{
        font-size: 10px;
    }
}

@media (max-width: 1400px) {

    .accredited-page-header-2 {
        font-size: 26px;
    }

    .accredited-by {
        font-size: 14px;
    }

    .time-value {
        font-size: 26px;
    }

    .time-text {
        font-size: 14px;
    }

    .card-header {
        font-size: 16px;
    }

    .card-description {
        font-size: 12px;
    }
}

@media (max-width: 1200px) {

    .accredited-page-header-1 {
        font-size: 14px;
    }

    .accredited-page-header-2 {
        font-size: 20px;
    }

    .accredited-page-text-3 {
        font-size: 12px;
    }

    .description {
        font-size: 12px;
    }

    .accredited-by {
        font-size: 14px;
    }

    .time-value {
        font-size: 24px;
    }

    .time-text {
        font-size: 12px;
    }

    .time-data {
        width: 70%;
        height: 70%;
    }

    .time-label {
        font-size: 8px;
    }
}

@media (max-width: 450px) {
    .accredited-by {
        font-size: 14px;
        top: 10px;
        right: unset;
        left: 0;
        bottom: unset;
    }
}
</style>
