<template>
    <Modal :key="refreshKey" :show="show" @close="closeModal" :maxWidth="500">
        <div class="relative">
            <button type="button" class="absolute top-0 right-0 btn-size-32" @click="closeModal">
                <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-close w-4 h-4"></Icon>
                <img v-else class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
            </button>
            <div class="text-center font-bold text-[22px] pt-5">{{ userStore.isActivePin ? $t('change_withdrawal_pin') :
                $t('activate_withdrawal_pin')}}</div>
            <div v-show="localStep == 1">
                <div :class="!['nex191', 'nex289','nex789','nex855','beta345','beta911','beta855','blw99asia','mafa191asia','mafa365','sanuk99asia','siam212','yufa88asia','sing55asia','nex345','nex369v2','mafa789','siam345','siam369','sing55asia','beta289','gcwin99','siam66','gojudiasia','khalti88','ime88','jit99','tasmama'].includes(config.public.MERCHANT) ? 'pt-5' : 'mb-2 pt-2'" class="pb-1 text-center text-xs">{{ $t("change_pin_hints_3") }}</div>
                <div v-if="!['nex191', 'nex289','nex789','nex855','beta345','beta911','beta855','blw99asia','mafa191asia','mafa365','sanuk99asia','siam212','yufa88asia','sing55asia','nex345','nex369v2','mafa789','siam345','siam369','sing55asia','beta289','gcwin99','siam66','gojudiasia','khalti88','ime88','jit99','tasmama'].includes(config.public.MERCHANT)" class="pb-5 text-center text-xs">{{ $t("change_pin_hints_4") }}</div>
                <div class="max-w-[500px] mx-auto">
                    <DForm @submit="nextHandler" novalidate>
                        <div class="mb-3">
                            <PasswordInput :placeholder="$t('new_withdrawal_pin')" v-model="pin"
                                selectClass="mobile-big modal-input" :maxLengths=6 @keydown="$filterAmountInput">
                            </PasswordInput>
                            <DError v-model="pin" required minlength="6" maxlength="6" />
                        </div>
                        <div class="mb-5 flex items-center">
                            <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-tooltip hint-svg-color">
                            </Icon>
                            <svg v-else xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15"
                                class="hint-svg-color">
                                <g>
                                    <path
                                        d="M12.8 2.2A7.5 7.5 0 0 0 2.2 12.8 7.5 7.5 0 0 0 12.8 2.2Zm-5.3.762a1.318 1.318 0 1 1-1.318 1.315A1.32 1.32 0 0 1 7.5 2.959Zm1.875 8.789H5.566v-.879h.615V7.354H5.6v-.879h3.218v4.395h.557Z"
                                        fill="currentColor" />
                                </g>
                            </svg>
                            <span class="ml-2 text-xs md:text-sm hint-text-color">{{ $t('pin_hints') }}</span>
                        </div>
                        <div class="mb-3">
                            <PasswordInput :placeholder="$t('confirm_new_withdrawal_pin')" v-model="confirm_pin"
                                selectClass="mobile-big modal-input" :maxLengths=6 @keydown="$filterAmountInput">
                            </PasswordInput>
                            <DError v-model="confirm_pin" required minlength="6" maxlength="6" :equalto=pin />
                        </div>
                        <div class="mb-5 flex items-center">
                            <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-tooltip hint-svg-color">
                            </Icon>
                            <svg v-else xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15"
                                class="hint-svg-color">
                                <g>
                                    <path
                                        d="M12.8 2.2A7.5 7.5 0 0 0 2.2 12.8 7.5 7.5 0 0 0 12.8 2.2Zm-5.3.762a1.318 1.318 0 1 1-1.318 1.315A1.32 1.32 0 0 1 7.5 2.959Zm1.875 8.789H5.566v-.879h.615V7.354H5.6v-.879h3.218v4.395h.557Z"
                                        fill="currentColor" />
                                </g>
                            </svg>
                            <span class="ml-2 text-xs md:text-sm hint-text-color">{{ $t('change_pin_hints_5') }}</span>
                        </div>
                        <div v-if="!submitting" class="flex mb-4 gap-3">
                            <button @click="closeModal" type="button"
                                class="btn cancel !py-3 text-sm w-full uppercase">{{ $t('cancel') }}</button>
                            <button type="submit"
                                class="btn !py-3 text-sm bg-main w-full mx-auto merchant_text_color shining uppercase">{{
                                $t('next') }}</button>
                        </div>
                        <Spinner v-else />
                    </DForm>
                </div>
            </div>

            <div v-show="localStep == 2">
                <div class="my-5 text-center text-xs">{{ $t("change_pin_hints") }}</div>
                <div class="max-w-[500px] mt-2 mx-auto">
                    <DForm @submit="submitHandler" novalidate>
                        <div class="mb-3">
                            <PasswordInput :placeholder="$t('login_password')" v-model="login_pwd"
                                selectClass="mobile-big modal-input"></PasswordInput>
                            <DError v-model="login_pwd" required />
                        </div>
                        <div class="mb-5 flex items-center">
                            <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-tooltip hint-svg-color">
                            </Icon>
                            <svg v-else xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15"
                                class="hint-svg-color">
                                <g>
                                    <path
                                        d="M12.8 2.2A7.5 7.5 0 0 0 2.2 12.8 7.5 7.5 0 0 0 12.8 2.2Zm-5.3.762a1.318 1.318 0 1 1-1.318 1.315A1.32 1.32 0 0 1 7.5 2.959Zm1.875 8.789H5.566v-.879h.615V7.354H5.6v-.879h3.218v4.395h.557Z"
                                        fill="currentColor" />
                                </g>
                            </svg>
                            <span class="ml-2 text-xs md:text-sm hint-text-color">{{ $t('change_pin_hints_2') }}</span>
                        </div>

                        <div v-if="!submitting" class="flex mb-4 gap-3">
                            <button @click="closeModal" type="button"
                                class="btn cancel !py-3 text-sm w-full uppercase">{{ $t('cancel') }}</button>
                            <button type="submit"
                                class="btn !py-3 text-sm bg-main w-full mx-auto merchant_text_color shining uppercase">{{
                                $t('submit') }}</button>
                        </div>
                        <Spinner v-else />
                    </DForm>
                </div>
            </div>
        </div>
    </Modal>
</template>

<script setup>
const config = useRuntimeConfig()
const { isMobile } = useDevice()
const props = defineProps({
    show: Boolean,
    submitting: Boolean,
    step: Number
})
const localStep = ref(0)
onMounted(() => {
    localStep.value = props.step
})
const emit = defineEmits(['close', 'submit'])
const refreshKey = ref(0)
const userStore = useUserStore()
const closeModal = (e) => {
    if (['nex191', 'nex289','nex789','nex855','beta345','beta911','beta855','blw99asia','mafa191asia','mafa365','sanuk99asia','siam212','yufa88asia','sing55asia','nex345','nex369v2','mafa789','siam345','siam369','sing55asia','beta289','gcwin99','siam66','gojudiasia','papua','nex8v2','jaya11','jolibet','finbet8','wawin8','khalti88','ime88','dis88','aw8','jw8','uea8','aw8'].includes(config.public.MERCHANT)) {
        if ((userStore.needPin && !userStore.isActivePin) || (userStore.needAffPin && !userStore.isActivePin)) {
            navigateTo('/')
        }
    }
    login_pwd.value = ''
    refreshKey.value++
    emit('close');
}

const login_pwd = ref('')
const pin = ref('')
const confirm_pin = ref('')
const nextHandler = (e) => {
    if (!e.isValid) return
    localStep.value = 2
}

const submitHandler = (e) => {
    if (!e.isValid) return
    if (props.step == 2) {
        //used in profile/pin, only need login pwd
        emit('submit', {
            isValid: true,
            login_pwd: login_pwd.value
        })
    } else if (props.step == 1) {
        //used in withdrawal, need new pin & login pwd
        emit('submit', {
            isValid: true,
            login_password: login_pwd.value,
            trading_password: pin.value,
            confirm_trading_password: confirm_pin.value
        })
    }
}
</script>