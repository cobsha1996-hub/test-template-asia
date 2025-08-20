<template>
    <div>
        <Modal :show="show" :max-width="500"
            containerClass="auth-modal !bg-transparent !overflow-visible md:h-auto !p-0" @close="closeModal">
            <button class="auth_modal_close_btn" @click="closeModal">
                <svg class="auth_modal_close_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">
                    <path
                        d="M16,6.182,13.818,4,10,7.818,6.182,4,4,6.182,7.818,10,4,13.818,6.182,16,10,12.183,13.818,16,16,13.818,12.183,10Z"
                        transform="translate(-4 -4)" />
                </svg>
            </button>
            <div class="auth_modal_bg">
                <div class="relative grid grid-cols-2">
                    <button @click="pageHandler('reg')" type="button" class="auth_modal_selection_btn"
                        :class="`${mainStore.regModal ? 'active' : ''}`">
                        <div class="auth_modal_selection_text">{{ $t('apply_for_membership') }}</div>
                        <div class="auth-option-btn-text slash-anima wavy-anima absolute top-1 left-[50%] translate-x-[-50%] text-[10px] md:text-xs"
                            :class="`${mainStore.regModal ? 'active' : ''}`">
                            <span v-for="(l, i) in waveText" :style="`--i: ${i}; --b: ${waveText.length};`"
                                :data-letter="l" :key="i">
                                {{ l == ' ' ? '&nbsp' : l }}
                            </span>
                        </div>
                    </button>
                    <button @click="pageHandler('login')" type="button" class="auth_modal_selection_btn"
                        :class="`${mainStore.loginModal ? 'active' : ''}`">
                        <div class="auth_modal_selection_text">{{ $t('login') }}</div>
                    </button>
                </div>
                <MerchantLogin v-if="mainStore.loginModal" />
                <MerchantReg v-else-if="mainStore.regModal" />
            </div>
        </Modal>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const mainStore = useMainStore()
const { t } = useI18n()
const show = computed(() => {
    return mainStore.loginModal || mainStore.regModal
})

onMounted(()=>{
    if (mainStore.loginModal || mainStore.regModal){
        mainStore.noScrollCount++
    }
})

// watch(() => show.value, (isTrue) => {
//     if (isTrue) {
//         mainStore.noScrollCount++
//     } else {
//         mainStore.noScrollCount--
//     }
// }, {
//     immediate: true
// })

const pageHandler = (page) => {
    if (page == 'login') {
        mainStore.loginModal = true
        mainStore.regModal = false
    } else if (page == 'reg') {
        mainStore.loginModal = false
        mainStore.regModal = true
    }
}
provide('pageHandler', pageHandler)

const closeModal = () => {
    mainStore.regModal = false
    mainStore.loginModal = false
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
</script>

<style scoped>
:deep(.loginModal .o-checkbox-wrapper) {
    justify-content: flex-start
}
</style>