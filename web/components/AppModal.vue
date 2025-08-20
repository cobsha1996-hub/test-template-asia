<template>
    <Modal :show="show" :max-width="600" clickClose containerClass="!px-0 !pt-0 h-full md:h-auto rounded-none md:rounded-[5px]" @close="closeModal">
        <div class="relative app_modal_bg">
            <button type="button" class="absolute top-[22px] right-[20px]" @click="closeModal">
                <img class="w-4 h-4" src="~/assets/img/icons/close.svg" alt="close">
            </button>
            <div class="app_modal_box">
                <div class="app_modal_box_left">
                    <img class="w-[100px]" draggable="false" :src="getProviderLogo(appModalData.provider)" :alt="`provider_${appModalData.provider}`" />
                </div>
                <div v-if="displayStatus == 'app'" class="app_modal_box_right">
                    <div class="app_modal_text_1">{{appModalData.provider_name}}</div>
                    <div class="app_modal_text_2">
                        <svg class="app_modal_warn_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                            <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
                        </svg>
                        <div class="text">{{ userStore.loggedIn ? $t("please_download_app_before_playing") : $t("please_download_app_before_playing_not_login") }}</div>
                    </div>
                    <div class="app_modal_text_3">
                        <div class="flex items-center">
                            <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3Zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/>
                            </svg>
                            <div class="text">{{appModalData.username}}</div>
                        </div>
                        <CopyButton v-if="appModalData.username" :copyText="appModalData.username" />
                    </div>
                    <div class="app_modal_line"></div>
                    <div class="app_modal_text_3">
                        <div class="flex items-center">
                            <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
                                <path d="M3.5 11.5a3.5 3.5 0 1 1 3.163-5H14L15.5 8 14 9.5l-1-1-1 1-1-1-1 1-1-1-1 1H6.663a3.5 3.5 0 0 1-3.163 2zM2.5 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
                            </svg>
                            <div class="text">{{appModalData.password}}</div>
                        </div>
                        <CopyButton v-if="appModalData.password" :copyText="appModalData.password" />
                    </div>
                    <div class="app_modal_line"></div>
                    <div v-if="appModalData.username && appModalData.password" class="app_modal_change_password_text">
                        <div>{{$t("would_like_to_change_password_question")}}</div>
                        <button @click="displayStatus = 'password'" type="button" class="app_modal_click_here_btn">{{$t("click_here")}}</button>
                    </div>
                    <div class="app_modal_button">
                        <a :href="appModalData.url" target="_blank" class="app_modal_btn_1">{{$t("download")}}</a>
                        <template v-if="isIos || isAndroid">
                            <button @click="playHandler" type="button" class="app_modal_btn_2" :disabled="!userStore.loggedIn">{{$t("play_now")}}</button>
                        </template>
                        <template v-else>
                            <button @click="transferCredit" type="button" class="app_modal_btn_2" :disabled="!userStore.loggedIn">{{$t("transfer")}}</button>
                        </template>
                    </div>
                </div>
                <div v-if="displayStatus == 'password'" class="app_modal_box_right">
                    <div class="app_modal_text_1">{{$t("change_password")}}</div>
                    <DForm @submit="changePasswordHandler" novalidate>
                        <div class="app_modal_input_container">
                            <div class="label">{{ $t('new_password') }}</div>
                            <PasswordInput v-model="new_password" :placeholder="$t('enter_new_password')"></PasswordInput>
                            <DError v-model="new_password" required validpassword />
                        </div>
                        <div class="app_modal_input_container">
                            <div class="label">{{ $t('confirm_password') }}</div>
                            <PasswordInput v-model="confirm_password" :placeholder="$t('enter_confirm_password')"></PasswordInput>
                            <DError v-model="confirm_password" required :equalto="new_password" />
                        </div>  
                        <div v-if="!loading" class="app_modal_button">
                            <button @click="displayStatus = 'app'" type="button" class="app_modal_btn_3">{{$t("back")}}</button>
                            <button type="submit" class="app_modal_btn_2">{{$t("confirm")}}</button>
                        </div>
                        <div v-else class="app_modal_button">
                            <Spinner></Spinner>
                        </div>
                    </DForm>
                </div>
            </div>
        </div>
    </Modal>

    <Modal :show="showDownloadAlert">
        <div>
            <button class="absolute top-4 right-4" @click="showDownloadAlert=false">
                <Icon v-if="config.public?.IS_NEW_ICON" iconClass="icon-close w-4 h-4"></Icon>
                <img v-else src="~/assets/img/icons/close.svg" alt="close" class="w-4 h-4">
            </button>
            <div class="text-center mx-4">
                {{ $t("please_download_app_before_playing_7_11") }}
            </div>
        </div>
    </Modal>
</template>

<script setup>
const props = defineProps({
    show: Boolean,
    appModalData: Object,
})
const dashboardStore = useDashboardStore();
const { isMobile, isIos, isAndroid } = useDevice();
const userStore = useUserStore();
const displayStatus = ref("app");
const { $pub } = useNuxtApp();
const config = useRuntimeConfig();
const emit = defineEmits(['close'])
const closeModal = (e) => {
    emit('close');
}

const getProviderLogo = (p) => {
	if (p) {
		return `${config.public.COMMON_BUCKET}game/provider/${p.toUpperCase()}.png`;
	} else {
		return $pub('/img/logo.png');
	}
}

const transfered = ref(true);
const {$api, $toast} = useNuxtApp()
const transferCredit = async (e) => {
    if (!transfered.value) {
        return;
    }
    transfered.value = false;
    const res = await $api('game/auto-transfer', {
        provider_id: props.appModalData.provider_data.id,
        gid: props.appModalData.provider_data.game_id,
        currency: dashboardStore.data.currency,
        
    });
    $toast(res.status, res.msg);
    transfered.value = true;
    if (!res.status) {
        return
    }
}

const showDownloadAlert = ref(false)

const playHandler = async () => {
    if (props.appModalData?.play_link) {
        const newWin = window.open(props.appModalData.play_link, '_blank');
        await transferCredit()
        setTimeout(async () => {
            if (!newWin.closed) {
                newWin.close();
                showDownloadAlert.value = true
            }
        }, 2000);
    }
}

const new_password = ref("");
const confirm_password = ref("");
const loading = ref(false);
const changePasswordHandler = async (e) => {
    if (!e.isValid) return
    loading.value = true
    const res = await $api('game/change-app-password', {
        provider_id: props.appModalData.provider_data.id,
        password: new_password.value,
        currency: dashboardStore.data.currency,
    })
    loading.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    props.appModalData.password = new_password.value;
    displayStatus.value = 'app';
}
</script>


<style scoped>
.app_modal_btn_2:disabled {
	opacity: 0.6;
}
</style>