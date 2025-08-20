<template>
    <FullScreenOverlay :show="show" @close="closeModal" noOffset :clickClose="!isMobile" :maxWidth="600" :classes="`${isMobile ? 'isLoginModal h-full' : ''} bg-[#fff] rounded-[5px]`">
        <div v-if="isMobile" class="fixed top-[20px] left-[15px]">
            <svg @click="closeModal" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" class="w-[14px]">
                <path class="fill-[#fff]" fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
            </svg>
        </div>
        <div
            class="relative md:w-[600px] overflow-auto" 
            :class="isMobile ? 'login_modal_container' : ''"
            :style="{
                'max-height': isMobile ? `calc(var(--window-height) - 130px)` : `var(--window-height)`,
            }"
        >
            <div v-if="!isMobile" class="flex items-center px-[30px] justify-between border-b border-color-line">
                <div class="relative font-bold text-[22px] text-[var(--primary)] py-[15px]">
                    {{$t("login")}}
                    <div class="w-full h-[2px] bg-[var(--primary)] absolute left-0 bottom-[0px]"></div>
                </div>
                <button type="button" @click="closeModal">
                    <img class="w-[15px] h-[15px]" src="~/assets/img/icons/close_2.svg" alt="close_2">
                </button>
            </div>
            <div v-if="isMobile" class="flex justify-center">
                <img class="w-[125px]" :src="$pub('/img/logo.png')" alt="logo" />
            </div>
            <div class="pt-[60px] md:px-[40px] md:py-[40px]">
                <DForm @submit="sumbitHandler" novalidate>
                    <div v-if="loginType == 'email'" class="relative md:mt-5">
                        <input v-model="username" class="o-input mt-2 !rounded-none !bg-[#fff]" :placeholder="$t('username')" autocapitalize="off">
                        <DError v-if="show" v-model="username" required />
                    </div>
                    <div v-if="loginType == 'mobile'" class="relative mt-5">
                        <PhoneInput class="mt-2" selectClass="!rounded-none !bg-[#fff]"></PhoneInput>
                    </div>
                    <div class="relative mt-[20px] md:mt-6">
                        <PasswordInput :placeholder="$t('password')" v-model="password" selectClass="!rounded-none !bg-[#fff]"></PasswordInput>
                        <DError v-if="show" v-model="password" required />
                    </div>
                    <div class="flex flex-wrap items-center justify-center md:justify-between mt-6">
                        <!-- <button v-if="loginType == 'mobile'" @click="changeLoginType" type="button" class="flex items-center border-[1px] border-[#757575] px-[10px] py-[5px] order-2 md:order-1 mt-[25px] md:mt-0">
                            <svg class="w-[15px] mr-[5px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path id="Path_12511" data-name="Path 12511" d="M12,4A4,4,0,1,1,8,8a4,4,0,0,1,4-4m0,10c4.42,0,8,1.79,8,4v2H4V18C4,15.79,7.58,14,12,14Z" transform="translate(-4 -4)" fill="#757575"/>
                            </svg>
                            <div class="text-xs text-[#111111]">{{$t("username_email_login")}}</div>
                        </button>
                        <button v-if="loginType == 'email'" @click="changeLoginType" type="button" class="flex items-center border-[1px] border-[#757575] px-[10px] py-[5px] order-2 md:order-1 mt-[25px] md:mt-0">
                            <svg class="w-[15px] mr-[5px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path id="Path_12511" data-name="Path 12511" d="M12,4A4,4,0,1,1,8,8a4,4,0,0,1,4-4m0,10c4.42,0,8,1.79,8,4v2H4V18C4,15.79,7.58,14,12,14Z" transform="translate(-4 -4)" fill="#757575"/>
                            </svg>
                            <div class="text-xs text-[#111111]">{{$t("mobile_number_login")}}</div>
                        </button> -->
                        <div class="loginModal">
                            <Checkbox class="order-1 md:order-2 w-full" v-model="remember_me">{{$t("remember_me")}}</Checkbox>
                        </div>
                    </div>
                    <div class="relative mt-[30px] md:mt-10 flex justify-center">
                        <button v-if="!loggingIn" type="submit" class="uppercase md:normal-case text-base md:text-xl text-[#fff] md:font-bold py-[13px] md:py-[10px] rounded-[10px] md:rounded-[50px] bg-[var(--primary)] w-[250px] md:w-[180px]">{{$t("login")}}</button>
                        <Spinner v-else />
                    </div>
                    <div v-if="!isMobile" class="relative mt-16 text-center text-[#111111] text-[12px]">
                        {{$t("already_have_an_account_question_mark")}} <button @click="triggerRegister" type="button" v-track="'reg_btn_1'" class="text-[#F56935]">{{$t("sign_up")}}</button>
                    </div>
                    <div v-if="isMobile" class="mt-[50px] flex items-center justify-center">
                        <button @click="triggerRegister" type="button" v-track="'reg_btn_2'" class="text-sm text-[var(--primary)]">{{$t("sign_up")}}</button>
                        <div class="w-[1px] h-[15px] bg-[#B1B1B1] mx-[15px]"></div>
                        <button @click="closeModal" type="button" class="text-sm text-[#111111]">{{$t("home")}}</button>
                    </div>
                    <div class="relative text-center mt-[15px] md:mt-0">
                        <button @click="triggerForgot" type="button" class="text-[#50A69A] text-[14px] md:text-[12px] underline">{{$t("forgot_your_password_question_mark")}}</button>
                    </div>
                </DForm>
            </div>
        </div>
    </FullScreenOverlay>
</template>

<script setup>
const config = useRuntimeConfig()
const { $toast , $trackEvent } = useNuxtApp()
const { isMobile } = useDevice()
const props = defineProps({
    show: Boolean
});
const emit = defineEmits(['close', 'triggerRegister', 'triggerForgot']);
const closeModal = (e) => {
    emit('close');
}

const triggerRegister = inject('triggerRegister')
const triggerForgot = inject('triggerForgot')

const loginType = ref("email");

const changeLoginType = (e) => {
    if (loginType.value == "mobile") {
        loginType.value = "email";
    } else {
        loginType.value = "mobile";
    }
}
const remember_me = ref(false);
const mainStore = useMainStore()
const userStore = useUserStore()
const username = ref('')
const password = ref('')
const loggingIn = ref(false)
const sumbitHandler = async (e) => {
    if (!e.isValid || loggingIn.value) return
    loggingIn.value = true
    //proceed to login
    let loginParam = {
        username: username.value,
        password: password.value
    }

    //used to check mobileno when login
    if (config.public.AUTH_MOBILE_CHECK) {
        loginParam.mobile_check = 1
    }
    else {
        loginParam.mobile_check = 0
    }

    const res = await userStore.login(loginParam)
    loggingIn.value = false;
    if(!res.status) {
        $toast(res.status, res.msg)
        return
    }
    if (remember_me.value) {
        window.localStorage.setItem("username", username.value);
    } else {
        window.localStorage.removeItem("username")
    }
    
    mainStore.loginModal = false;
}

watch(() => props.show, (isShown) => {
    if (isShown) {
        var getRememberedUsername = window.localStorage.getItem('username');
        if (getRememberedUsername) {
            username.value = getRememberedUsername;
            password.value = "";
            remember_me.value = true;
        } else {
            username.value = "";
            password.value = "";
            remember_me.value = false;
        }
    }
})


onMounted(() => {
    var getRememberedUsername = window.localStorage.getItem('username');
    if (getRememberedUsername) {
        username.value = getRememberedUsername;
        password.value = "";
        remember_me.value = true;
    } else {
        username.value = "";
        password.value = "";
        remember_me.value = false;
    }
});
</script>

<style scoped>
.loginModal :deep(.o-checkbox) {
    border-radius: 100%;
    background-color: transparent;
}

.loginModal :deep(.o-checkbox.checked) {
    background-color: var(--primary);
}

.loginModal :deep(.o-checkbox-label) {
    color: #111111;
}
</style>