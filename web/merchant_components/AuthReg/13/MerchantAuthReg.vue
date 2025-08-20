<template>
    <Modal container-class="reg-log-modal modal relative" wrapperClass="auth-log-reg-modal !p-0" :show="mainStore.loginModal || mainStore.regModal" :max-width="99999" @close="closeModal">
        <template v-if="!mainStore.isForgot">
            <button :class="`absolute z-[10] right-3 md:right-5 top-3 sm:top-5 btn-size-32`" @click="closeModal"><i class="icon-close md:text-xl icon-c-grey"></i></button>
        </template>
        <template v-if="mainStore.isLangModal">
            <button :class="`absolute z-[10] right-3 md:right-5 top-3 sm:top-5 btn-size-32`" @click="mainStore.isLangModal = false"><i class="icon-close md:text-xl icon-c-grey"></i></button>
        </template>
        <div v-if="isMobile" class="mobile-view absolute top-2.5 left-1/2 -translate-x-1/2 w-[40px] h-[4px] rounded-3xl"></div>
        <div class="auth_modal_bg max-w-[550px] mx-auto">
            <MerchantLogin v-if="mainStore.loginModal" />
            <MerchantReg v-else-if="mainStore.regModal" />
        </div>
    </Modal>
</template>

<script setup>
const { isMobile } = useDevice()
const { t } = useI18n()
const userStore = useUserStore()
const mainStore = useMainStore()
const route = useRoute();
const config = useRuntimeConfig()

const show = computed(() => {
    return mainStore.loginModal || mainStore.regModal
})

onMounted(()=>{
    if (mainStore.loginModal || mainStore.regModal){
        mainStore.noScrollCount++
    }
})

// watch(() => show.value, (isTrue) => {
//     console.log('123')
//     if (isTrue) {
//         mainStore.noScrollCount++
//     } else {
//         mainStore.noScrollCount--
//     }
// }, {
//     immediate: true
// })


const closeModal = () => {
    mainStore.regModal = false
    mainStore.loginModal = false
    mainStore.wrongAccountValue = {mobile:'',otp:''}
    mainStore.wrongAccountStatus = 0
    mainStore.isLangModal = false
}

const waveText = ref([]);

const splitWaveText = (text) => {
    const textArr = [];
    let character = '';
    for (let char of [...text]) {
        if (char.match(/[\u0E31-\u0E3A\u0E47-\u0E4E]/)) {
            character += char
        } else {
            if (character) {
                textArr.push(character)
            }
            character = char;
        }
    }
    if (character) {
        textArr.push(character)
    }
    return textArr
}

watchEffect(() => {
    waveText.value = splitWaveText(t('new_user'));
})

watch(() => route.query, (qr) => {
    if (!userStore.loggedIn) {
        if (qr['signup']) {
            mainStore.regModal = true;
            mainStore.loginModal = false
        }
        if (qr['login']) {
            mainStore.regModal = false;
            mainStore.loginModal = true
        }
    } else {
        mainStore.regModal = false;
        mainStore.loginModal = false
    }
}, { immediate: true })
</script>