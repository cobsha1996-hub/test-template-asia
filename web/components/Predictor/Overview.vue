<template>
    <div>
        <div class="bg-banner bg-cover bg-[80%_0] md:bg-right bg-no-repeat w-full py-5 sm:py-9 pl-5 sm:pl-10 sm:min-h-[200px] md:grid items-center">
            <h2 class="text-[18px] sm:text-[32px] font-[900] leading-8 current-prize-pool-header">{{ $t('current_prize_pool') }}</h2>
            <h3 v-if="prizeData.currency && prizeData.prize" class="text-[28px] sm:text-[50px] font-[900] text-primary">{{ `${prizeData.currency} ${$fn(prizeData.prize)}` }}</h3>
            <p v-if="prizeData.prize_last_update" class="text-[12px] sm:text-[16px] last-updated-on-text">{{ ` ${$t('last_updated_on')}: ${prizeData.prize_last_update}` }}</p>
        </div>
        <div v-if="prizeData.duration" class="prize-duration-content text-white flex flex-wrap gap-1 justify-between px-5 sm:px-10 py-[10px] sm:py-3">
            <div class="text-[12px] sm:text-[18px]">{{ $t('duration') }} {{ prizeData.duration }}</div>
            <div class="text-[12px] sm:text-[18px]">{{ $t('ends_in') }} {{ timeRemaining }}</div>
        </div>
        <div class="py-5 sm:py-8 px-5 xl:px-0 prediction-overview-body">
            <h2 class="text-[18px] sm:text-[30px] font-[700] text-black text-center pb-4 sm:pb-9 leading-8 prediction-overview-body-header">{{ $t('how_to_participate') }}</h2>
            <div class="grid sm:grid-cols-3 gap-x-5 xl:max-w-[70%] sm:mx-auto">
                <div class="flex items-center sm:block bg-white rounded-[15px] sm:rounded-[30px] py-2 sm:py-6 lg:py-12 px-2 sm:text-center mb-5 prediction-overview-body-tab">
                    <img :src="`${config.public.STATIC_ROOT}img/icons/overview-step-1.webp`" class="sm:mx-auto w-[70px] sm:w-[auto]" alt="Step 1">
                    <div class="pl-3">
                        <h3 class="prediction-overview-step-text text-[18px] sm:text-[20px] font-[900] leading-6 sm:pt-3 sm:pb-2 text-black uppercase">{{ $t('step_1') }}</h3>
                        <i18n-t keypath="predictor_overview_step_1" tag="p" class="prediction-overview-step-text text-black text-[13px] sm:text-[14px]" scope="global">
                            <template #login>
                                <span class="prediction-login-text font-[900] underline cursor-pointer uppercase" @click="mainStore.loginModal = true">{{ $t('login') }}</span>
                            </template>
                            <template #register>
                                <span @click="mainStore.regModal = true" class="prediction-reg-text font-[900] underline cursor-pointer uppercase">{{ $t('register') }}</span>
                            </template>
                        </i18n-t>
                    </div>
                </div>
                <div class="flex items-center sm:block bg-white rounded-[15px] sm:rounded-[30px] py-2 sm:py-6 lg:py-12 px-2 sm:text-center mb-5 prediction-overview-body-tab">
                    <img :src="`${config.public.STATIC_ROOT}img/icons/overview-step-2.webp`" class="sm:mx-auto w-[70px] sm:w-[auto]" alt="Step 2">
                    <div class="pl-3">
                        <h3 class="prediction-overview-step-text text-[18px] sm:text-[20px] font-[900] leading-6 sm:pt-3 sm:pb-2 text-black uppercase">{{ $t('step_2') }}</h3>
                        <i18n-t keypath="predictor_overview_step_2" tag="p" class="prediction-overview-step-text text-black text-[13px] sm:text-[14px]" scope="global"  @click="emit('activeTab', 'Prediction')">
                            <template #make_your_predictions>
                                <span class="prediction-make-predict-text font-[900] underline cursor-pointer uppercase" >{{ $t('make_your_predictions') }}</span>
                            </template>
                        </i18n-t>
                    </div>
                </div>
                <div class="flex items-center sm:block bg-white rounded-[15px] sm:rounded-[30px] py-2 sm:py-6 lg:py-12 px-2 sm:text-center mb-5 prediction-overview-body-tab">
                    <img :src="`${config.public.STATIC_ROOT}img/icons/overview-step-3.webp`" class="sm:mx-auto w-[70px] sm:w-[auto]" alt="Step 3">
                    <div class="pl-3">
                        <h3 class="prediction-overview-step-text text-[18px] sm:text-[20px] font-[900] leading-6 sm:pt-3 sm:pb-2 text-black uppercase">{{ $t('step_3') }}</h3>
                        <i18n-t keypath="predictor_overview_step_3" tag="p" class="prediction-overview-step-text text-black text-[13px] sm:text-[14px]" scope="global" @click="emit('activeTab', 'Leaderboard')">
                            <template #leaderboard_ranking>
                                <span class="prediction-leaderboard-ranking-text font-[900] underline cursor-pointer uppercase" >{{ $t('leaderboard_ranking') }}</span>
                            </template>
                        </i18n-t>
                    </div>
                </div>
            </div>
            <div class="flex flex-wrap gap-y-4 gap-x-12 justify-center py-4 sm:py-7">
                <div @click="emit('activeTab', 'Prediction')" class="bg-[--primary] footballText sm:text-[18px] min-w-full sm:min-w-[350px] font-[900] text-center cursor-pointer p-[10px] sm:p-4 rounded-[30px]">{{ $t('make_your_predictions_now') }}</div>
                <div v-if="faq_display" @click="openFAQModal()" class="bg-black text-white sm:text-[18px] min-w-full sm:min-w-[350px] font-[900] text-center cursor-pointer p-[10px] sm:p-4 rounded-[30px] prediction-overview-faq">{{ $t('frequently_asked_questions') }}</div>
            </div>
            <div class="text-center">
                <button @click="showTerms" class="text-[14px] sm:text-[18px] text-black underline items-center gap-x-1 sm:gap-x-2 cursor-pointer overview-tnc" :class="!tnc_display ? 'hidden' : 'inline-flex'">{{ $t('terms_conditions') }} <svg :class="{'transform rotate-180 slowMotion' : openTerms}" class="o-select-arrow overview-tnc" xmlns="http://www.w3.org/2000/svg" width="11" viewBox="0 0 16 9"><path d="M8,0l8,9H0Z" transform="translate(16 9) rotate(180)" fill="#000"></path></svg></button>
            </div>
        </div>

        <div v-show="openTerms" :class="openTerms == true ? 'terms-conditions bg-white text-black px-3 sm:px-14 pb-5 sm:py-7 mx-5 sm:mx-0' : 'p-0'">
            <InfoText v-if="tnc_display" textClass="prediction-tnc" :cacheKey="`prediction-tnc_${locale}`" :textUrl="`${config.public.INFO_URL}backend/${config.public.ENV == 'production' ? 'production' : 'staging'}/${locale}/predictor_tnc.html`" @textHandler="textHandler" />
        </div>
        
        <ClientOnly>
            <Modal v-if="faq_display" :show="faqModal" @close="faqModal = false" containerClass="!p-0 sm:!rounded-[12px]" clickClose :maxWidth="800">
                <div class="flex justify-between items-center bg-[--primary] sm:rounded-tl-[10px] sm:rounded-tr-[10px] py-4 px-3">
                    <h2 class="footballText text-[17px] sm:text-[24px] font-[900]">{{ $t('frequently_asked_questions') }}</h2>
                    <button type="button" class="text-black bg-white w-[30px] sm:w-[45px] h-[30px] sm:h-[45px] rounded-[50%] text-[18px] sm:text-[30px] font-[900] cursor-pointer" @click="faqModal = false">&times;</button>
                </div>
                <div class="bg-white px-6 pb-6 sm:pb-8 sm:pt-3 sm:rounded-bl-[10px] sm:rounded-br-[10px]">
                    <InfoText textClass="prediction-faq" :cacheKey="`prediction-faq_${locale}`" :textUrl="`${config.public.INFO_URL}backend/${config.public.ENV == 'production' ? 'production' : 'staging'}/${locale}/predictor_faq.html`" @textHandler="faqHandler" />
                    <div class="flex justify-center items-center pt-4">
                        <button type="button" class="footballText bg-primary w-[90%] sm:w-[80%] py-2 rounded-[30px] sm:text-[18px] font-[900]" @click="faqModal = false">{{ $t('i_understand') }}</button>
                    </div>
                </div>
            </Modal>
        </ClientOnly>
    </div>
</template>
<script setup>
    const props = defineProps({
        prizeData : {
            type : Object,
        }
    })
    const emit = defineEmits(['activeTab'])
    const config = useRuntimeConfig();
    const { $fn } = useNuxtApp()
    const mainStore = useMainStore()
    const openTerms = ref(false)
    const faqModal = ref(false)
    const {locale} = useI18n()

    const showTerms = () => {
        openTerms.value = !openTerms.value;
    }

    // FUNCTION FOR T&C
    const tnc_display = ref(true)
    const textHandler = (e) => {
        tnc_display.value = false;
    }

    const faq_display = ref(true);
    const faqHandler = (e) => {
        faq_display.value = false;
    }

    const openFAQModal = () => {
        faqModal.value = true
    }
    const timeRemaining = ref("")
    let intervalId;
    function getTimeRemainingInMonth() {
        if (!props?.prizeData?.last_date) {
            timeRemaining.value = ' - '
        }
        const now = new Date();
        const lastMonth = new Date(`${props.prizeData.last_date}${props.prizeData.timezone}`);
        const diff = lastMonth - now;
        if (!diff) {
            timeRemaining.value = ' - '
            return
        }
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
        const seconds = Math.floor((diff % (1000 * 60)) / 1000).toString().padStart(2, '0');
        const formattedTime = `${days}d ${hours}:${minutes}:${seconds}`;
        timeRemaining.value = formattedTime;
    }
    onMounted(()=> {
        getTimeRemainingInMonth();
        intervalId = setInterval(() => {
            getTimeRemainingInMonth();
        }, 1000)
    });
    onBeforeUnmount(() => {
        clearInterval(intervalId);
    })
</script>
<style scoped>
.bg-banner {
    background-image: url('/img/prize-pool-banner.jpg?v=1');
}
.slowMotion {
    animation: smooth 1s linear;
    position: relative
}

:deep(.prediction-tnc_infotext > div > h3),
:deep(.prediction-faq_infotext > div > h3), 
:deep(.prediction-faq_infotext > div > div > h3) {
    font-size: 15px !important;
    font-weight: 900 !important;
}

:deep(.prediction-tnc_infotext), :deep(.prediction-faq_infotext) {
    color: #000 !important;
}

@keyframes smooth {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}
@media (max-width: 639px) {
    .o-select-arrow {
        width: 8px;
    }
    .terms-conditions li, .terms-conditions p {
        font-size: 14px;
    }
}
</style>