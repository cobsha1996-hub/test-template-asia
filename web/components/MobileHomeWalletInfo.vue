<template>
    <div class="mobile_home_wallet_info">
        <div v-if="userStore.loggedIn" class="mobile_home_wallet_box">
            <div>
                <div class="mobile_home_wallet_box_label">{{$t("wallet_balance")}} <span v-if="dashboardStore.data && dashboardStore.data.currency" class="mobile_home_wallet_box_currency">&#40;{{dashboardStore.data.currency}}&#41;</span></div>
                <div v-if="userStore.wallet" class="mobile_home_wallet_box_amount">
                    <div>{{ $fn(userStore.wallet.balance || 0, 2) }}</div>
                    <button @click="refreshBal"  type="button" class="mobile_home_wallet_refresh_icon" :class="{rotating: refreshing}">
                        <i :key="spiningKey" :class="`${spining ? 'spin': ''} ${!['powerlah', 'pokiesroad'].includes(config.public.MERCHANT) ? 'icon-hm-refresh' : 'icon-refresh'}`"></i>
                    </button>
                </div>
                <div class="mobile_home_wallet_box_turnover flex justify-center flex-wrap items-center gap-1">
                    <span class="text-xs text-center flex justify-center items-center gap-1">
                        <p>{{ $t('turnover') }}</p>
                        <Tooltip direction="top">
                            {{ $t('turnover_desc') }}
                        </Tooltip>
                    </span>
                    <span class="text-xs">{{ turnOverText }}</span>
                </div>
            </div>
        </div>
        <div v-else class="mobile_home_wallet_box">
            <div class="w-full">
                <button @click="mainStore.loginModal = true" type="button" class="home_wallet_info_btn_login">{{$t("login")}}</button>
                <button @click="mainStore.regModal = true" type="button" class="home_wallet_info_btn_sign_up mt-2">{{$t("sign_up")}}</button>
            </div>
        </div>
        <div v-if="userStore.loggedIn" class="mobile_home_action_box grid grid-cols-3">
            <NuxtLink :to="localePath('/deposit')" class="mobile_home_action_btn">
                <div class="mobile_home_action_icon">
                    <!-- <i class="icon-h5-menu-deposit"></i> -->
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                        <g transform="translate(2.5 0.482)">
                            <rect width="16" height="16" transform="translate(-2.5 -0.482)" fill="none"/>
                            <path d="M16.267,12.272H15.085a6.606,6.606,0,0,1-1.318,1.141,6.823,6.823,0,0,1-7.556,0,6.605,6.605,0,0,1-1.318-1.141H3.712A1.717,1.717,0,0,0,2,13.984v2.283a1.717,1.717,0,0,0,1.712,1.712H16.267a1.717,1.717,0,0,0,1.712-1.712V13.984A1.717,1.717,0,0,0,16.267,12.272Zm-1.712,3.995H5.424a.571.571,0,1,1,0-1.141h9.131a.571.571,0,1,1,0,1.141ZM9.989,2A5.7,5.7,0,0,0,6.571,12.272,5.707,5.707,0,0,0,15.7,7.707,5.716,5.716,0,0,0,9.989,2ZM9.7,7.136h.536a1.427,1.427,0,0,1,1.427,1.427A1.443,1.443,0,0,1,10.56,9.978v.582a.571.571,0,1,1-1.141,0v-.548H8.848a.571.571,0,0,1,0-1.141H10.24a.283.283,0,0,0,.285-.285.289.289,0,0,0-.285-.308H9.7a1.427,1.427,0,0,1-.285-2.825v-.6a.571.571,0,1,1,1.141,0v.571H11.1a.571.571,0,0,1,0,1.141H9.7a.285.285,0,0,0,0,.571Z" transform="translate(-4.5 -2.461)" fill="#590401"/>
                        </g>
                    </svg>
                </div>
                <div class="mobile_home_action_btn_text">{{$t("deposit")}}</div>
            </NuxtLink>
            <NuxtLink :to="localePath('/withdrawal')" class="mobile_home_action_btn">
                <div class="mobile_home_action_icon">
                    <!-- <i class="icon-h5-menu-withdraw"></i> -->
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                        <g transform="translate(23580 18520)">
                            <rect width="16" height="16" transform="translate(-23580 -18520)" fill="none"/>
                            <path d="M19.189,30.324A1.714,1.714,0,0,0,20.9,28.61V19.468H11.761V28.61a1.714,1.714,0,0,0,1.714,1.714Zm-5.133-7.218a2.666,2.666,0,0,1,.37-.891.571.571,0,1,1,.947.639,1.6,1.6,0,0,0-.243,1.032c.026.19.113.362.341.362.051,0,.075-.038.1-.076a1.155,1.155,0,0,0,.089-.209c.082-.246.137-.528.212-.784.206-.707.58-1.216,1.316-1.216a1.453,1.453,0,0,1,.89.277,1.508,1.508,0,0,1,.55.866.571.571,0,0,1-.008,1.143h-.006a2.636,2.636,0,0,1-.387.9.571.571,0,1,1-.937-.654,1.534,1.534,0,0,0,.245-1.022c-.027-.192-.118-.365-.348-.365-.051,0-.075.038-.1.076a1.155,1.155,0,0,0-.089.209c-.082.246-.137.528-.212.784-.206.707-.58,1.216-1.316,1.216a1.362,1.362,0,0,1-1.382-.966,1.7,1.7,0,0,1-.052-.177.571.571,0,0,1,.009-1.143Zm-3.438-4.782v4h-.571a1.714,1.714,0,0,1-1.714-1.714V17.182a.571.571,0,0,1,.571-.571H23.761a.571.571,0,0,1,.571.571v3.428a1.714,1.714,0,0,1-1.714,1.714h-.571v-4Z" transform="translate(-23588.332 -18535.469)" fill="#590401" fill-rule="evenodd"/>
                        </g>
                    </svg>
                </div>
                <div class="mobile_home_action_btn_text">{{$t("withdrawal")}}</div>
            </NuxtLink>
            <NuxtLink :to="localePath('/statement')" class="mobile_home_action_btn">
                <div class="mobile_home_action_icon">
                    <!-- <i class="icon-hm-history"></i> -->
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                        <g transform="translate(23531.999 18519.82)">
                            <rect width="16" height="16" transform="translate(-23532 -18519.82)" fill="none"/>
                            <g transform="translate(-23532 -18517.207)">
                                <path d="M8.236,83.673v-.062c-.319,0-.623-.021-.918-.045A4.181,4.181,0,0,1,6.653,84.7a10.816,10.816,0,0,0,1.6.142Zm-1.4-2.292a3.477,3.477,0,0,0-2.362-2.6,3.527,3.527,0,0,0-1.022-.152,3.45,3.45,0,1,0,2.324,6A3.431,3.431,0,0,0,6.9,82.077,3.621,3.621,0,0,0,6.833,81.381Zm-3.383.232A1.307,1.307,0,0,1,3.8,84.179v.3a.346.346,0,0,1-.693,0v-.3a1.315,1.315,0,0,1-.97-1.264.346.346,0,0,1,.693,0,.615.615,0,1,0,.613-.616,1.306,1.306,0,0,1-.332-2.569v-.149a.346.346,0,1,1,.693,0v.156A1.309,1.309,0,0,1,4.759,81a.346.346,0,1,1-.693,0,.616.616,0,1,0-.616.613Zm4.775,1.3L8.2,81.689c-.215,0-.426-.01-.627-.024.01.139.017.274.017.409a4.257,4.257,0,0,1-.08.81C7.744,82.9,7.983,82.915,8.226,82.915Zm3.792-5.731a4.154,4.154,0,0,1-.751.3,10.327,10.327,0,0,1-2.867.364,10.235,10.235,0,0,1-2.746-.336,3.836,3.836,0,0,1-.748-.287l.024.977a4,4,0,0,1,1.084.613l.028.007a9.907,9.907,0,0,0,2.358.26,9.8,9.8,0,0,0,2.666-.336c.751-.229.918-.467.918-.513a.2.2,0,0,1,.035-.142v-.907Zm-.956-1.375A9.668,9.668,0,0,0,8.4,75.473a9.354,9.354,0,0,0-2.632.336c-.731.222-.89.44-.893.509,0,0,0,0,0,.007.017.076.225.312.97.526a9.508,9.508,0,0,0,2.552.312,9.785,9.785,0,0,0,2.663-.332c.751-.225.921-.464.921-.513S11.813,76.037,11.062,75.809Zm4.931,9.582V84.352a4.438,4.438,0,0,1-.727.294,10.24,10.24,0,0,1-2.86.364,10.657,10.657,0,0,1-2.6-.3,4.512,4.512,0,0,1-.862-.315l.017,1v.007c0,.052.152.284.883.509a9.423,9.423,0,0,0,2.628.329,9.245,9.245,0,0,0,2.635-.339c.731-.229.89-.467.89-.516h0ZM12.01,79.116a4.373,4.373,0,0,1-.748.3,10.335,10.335,0,0,1-2.871.364,12.472,12.472,0,0,1-1.569-.1,4.105,4.105,0,0,1,.62,1.288c.3.021.62.035.952.035H8.43c.568-.623,2.1-.935,3.581-.977Zm3.231,3.615a10.365,10.365,0,0,1-2.829.353,10.235,10.235,0,0,1-2.746-.336,4.25,4.25,0,0,1-.755-.291l.014.8,0,.291c.27.336,1.562.769,3.48.769a9.581,9.581,0,0,0,2.656-.332c.748-.229.911-.464.911-.512s.021-.08.021-.114h0v-.918A3.954,3.954,0,0,1,15.241,82.731Zm-.163-1.679a9.705,9.705,0,0,0-2.666-.329h-.059a9.424,9.424,0,0,0-2.469.294c-.717.2-.963.429-.994.523a.026.026,0,0,0,0,.014l.007.014c.021.073.225.308.97.526a9.66,9.66,0,0,0,2.552.308,9.62,9.62,0,0,0,2.632-.326c.769-.229.942-.467.945-.519v0c0-.052-.177-.28-.914-.5Z" transform="translate(0 -75.473)" fill="#590401"/>
                            </g>
                        </g>
                    </svg>
                </div>
                <div class="mobile_home_action_btn_text">{{$t("history")}}</div>
            </NuxtLink>
        </div>
        <div v-else class="mobile_home_action_box grid grid-cols-3">
            <button @click="mainStore.loginModal = true" type="button" class="mobile_home_action_btn">
                <div class="mobile_home_action_icon">
                    <!-- <i class="icon-h5-menu-deposit"></i> -->
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                        <g transform="translate(2.5 0.482)">
                            <rect width="16" height="16" transform="translate(-2.5 -0.482)" fill="none"/>
                            <path d="M16.267,12.272H15.085a6.606,6.606,0,0,1-1.318,1.141,6.823,6.823,0,0,1-7.556,0,6.605,6.605,0,0,1-1.318-1.141H3.712A1.717,1.717,0,0,0,2,13.984v2.283a1.717,1.717,0,0,0,1.712,1.712H16.267a1.717,1.717,0,0,0,1.712-1.712V13.984A1.717,1.717,0,0,0,16.267,12.272Zm-1.712,3.995H5.424a.571.571,0,1,1,0-1.141h9.131a.571.571,0,1,1,0,1.141ZM9.989,2A5.7,5.7,0,0,0,6.571,12.272,5.707,5.707,0,0,0,15.7,7.707,5.716,5.716,0,0,0,9.989,2ZM9.7,7.136h.536a1.427,1.427,0,0,1,1.427,1.427A1.443,1.443,0,0,1,10.56,9.978v.582a.571.571,0,1,1-1.141,0v-.548H8.848a.571.571,0,0,1,0-1.141H10.24a.283.283,0,0,0,.285-.285.289.289,0,0,0-.285-.308H9.7a1.427,1.427,0,0,1-.285-2.825v-.6a.571.571,0,1,1,1.141,0v.571H11.1a.571.571,0,0,1,0,1.141H9.7a.285.285,0,0,0,0,.571Z" transform="translate(-4.5 -2.461)" fill="#590401"/>
                        </g>
                    </svg>
                </div>
                <div class="mobile_home_action_btn_text">{{$t("deposit")}}</div>
            </button>
            <button @click="mainStore.loginModal = true" type="button" class="mobile_home_action_btn">
                <div class="mobile_home_action_icon">
                    <!-- <i class="icon-h5-menu-withdraw"></i> -->
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                        <g transform="translate(23580 18520)">
                            <rect width="16" height="16" transform="translate(-23580 -18520)" fill="none"/>
                            <path d="M19.189,30.324A1.714,1.714,0,0,0,20.9,28.61V19.468H11.761V28.61a1.714,1.714,0,0,0,1.714,1.714Zm-5.133-7.218a2.666,2.666,0,0,1,.37-.891.571.571,0,1,1,.947.639,1.6,1.6,0,0,0-.243,1.032c.026.19.113.362.341.362.051,0,.075-.038.1-.076a1.155,1.155,0,0,0,.089-.209c.082-.246.137-.528.212-.784.206-.707.58-1.216,1.316-1.216a1.453,1.453,0,0,1,.89.277,1.508,1.508,0,0,1,.55.866.571.571,0,0,1-.008,1.143h-.006a2.636,2.636,0,0,1-.387.9.571.571,0,1,1-.937-.654,1.534,1.534,0,0,0,.245-1.022c-.027-.192-.118-.365-.348-.365-.051,0-.075.038-.1.076a1.155,1.155,0,0,0-.089.209c-.082.246-.137.528-.212.784-.206.707-.58,1.216-1.316,1.216a1.362,1.362,0,0,1-1.382-.966,1.7,1.7,0,0,1-.052-.177.571.571,0,0,1,.009-1.143Zm-3.438-4.782v4h-.571a1.714,1.714,0,0,1-1.714-1.714V17.182a.571.571,0,0,1,.571-.571H23.761a.571.571,0,0,1,.571.571v3.428a1.714,1.714,0,0,1-1.714,1.714h-.571v-4Z" transform="translate(-23588.332 -18535.469)" fill="#590401" fill-rule="evenodd"/>
                        </g>
                    </svg>
                </div>
                <div class="mobile_home_action_btn_text">{{$t("withdrawal")}}</div>
            </button>
            <button @click="mainStore.loginModal = true" type="button" class="mobile_home_action_btn">
                <div class="mobile_home_action_icon">
                    <!-- <i class="icon-hm-history"></i> -->
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                        <g transform="translate(23531.999 18519.82)">
                            <rect width="16" height="16" transform="translate(-23532 -18519.82)" fill="none"/>
                            <g transform="translate(-23532 -18517.207)">
                                <path d="M8.236,83.673v-.062c-.319,0-.623-.021-.918-.045A4.181,4.181,0,0,1,6.653,84.7a10.816,10.816,0,0,0,1.6.142Zm-1.4-2.292a3.477,3.477,0,0,0-2.362-2.6,3.527,3.527,0,0,0-1.022-.152,3.45,3.45,0,1,0,2.324,6A3.431,3.431,0,0,0,6.9,82.077,3.621,3.621,0,0,0,6.833,81.381Zm-3.383.232A1.307,1.307,0,0,1,3.8,84.179v.3a.346.346,0,0,1-.693,0v-.3a1.315,1.315,0,0,1-.97-1.264.346.346,0,0,1,.693,0,.615.615,0,1,0,.613-.616,1.306,1.306,0,0,1-.332-2.569v-.149a.346.346,0,1,1,.693,0v.156A1.309,1.309,0,0,1,4.759,81a.346.346,0,1,1-.693,0,.616.616,0,1,0-.616.613Zm4.775,1.3L8.2,81.689c-.215,0-.426-.01-.627-.024.01.139.017.274.017.409a4.257,4.257,0,0,1-.08.81C7.744,82.9,7.983,82.915,8.226,82.915Zm3.792-5.731a4.154,4.154,0,0,1-.751.3,10.327,10.327,0,0,1-2.867.364,10.235,10.235,0,0,1-2.746-.336,3.836,3.836,0,0,1-.748-.287l.024.977a4,4,0,0,1,1.084.613l.028.007a9.907,9.907,0,0,0,2.358.26,9.8,9.8,0,0,0,2.666-.336c.751-.229.918-.467.918-.513a.2.2,0,0,1,.035-.142v-.907Zm-.956-1.375A9.668,9.668,0,0,0,8.4,75.473a9.354,9.354,0,0,0-2.632.336c-.731.222-.89.44-.893.509,0,0,0,0,0,.007.017.076.225.312.97.526a9.508,9.508,0,0,0,2.552.312,9.785,9.785,0,0,0,2.663-.332c.751-.225.921-.464.921-.513S11.813,76.037,11.062,75.809Zm4.931,9.582V84.352a4.438,4.438,0,0,1-.727.294,10.24,10.24,0,0,1-2.86.364,10.657,10.657,0,0,1-2.6-.3,4.512,4.512,0,0,1-.862-.315l.017,1v.007c0,.052.152.284.883.509a9.423,9.423,0,0,0,2.628.329,9.245,9.245,0,0,0,2.635-.339c.731-.229.89-.467.89-.516h0ZM12.01,79.116a4.373,4.373,0,0,1-.748.3,10.335,10.335,0,0,1-2.871.364,12.472,12.472,0,0,1-1.569-.1,4.105,4.105,0,0,1,.62,1.288c.3.021.62.035.952.035H8.43c.568-.623,2.1-.935,3.581-.977Zm3.231,3.615a10.365,10.365,0,0,1-2.829.353,10.235,10.235,0,0,1-2.746-.336,4.25,4.25,0,0,1-.755-.291l.014.8,0,.291c.27.336,1.562.769,3.48.769a9.581,9.581,0,0,0,2.656-.332c.748-.229.911-.464.911-.512s.021-.08.021-.114h0v-.918A3.954,3.954,0,0,1,15.241,82.731Zm-.163-1.679a9.705,9.705,0,0,0-2.666-.329h-.059a9.424,9.424,0,0,0-2.469.294c-.717.2-.963.429-.994.523a.026.026,0,0,0,0,.014l.007.014c.021.073.225.308.97.526a9.66,9.66,0,0,0,2.552.308,9.62,9.62,0,0,0,2.632-.326c.769-.229.942-.467.945-.519v0c0-.052-.177-.28-.914-.5Z" transform="translate(0 -75.473)" fill="#590401"/>
                            </g>
                        </g>
                    </svg>
                </div>
                <div class="mobile_home_action_btn_text">{{$t("history")}}</div>
            </button>
        </div>
        <div class="mobile_home_account_page_box grid grid-cols-5 gap-2">
            <NuxtLink :to="['mr8','powerlah','ew8','pokiesroad','fastpokies','uf9'].includes(config.public.MERCHANT) ? localePath('/promo-center') : localePath('/promotions')" class="mobile_home_wallet_page_btn">
                <div class="mobile_home_wallet_page_btn_box">
                    <div class="text-center">
                        <div class="relative">
                            <Lottie class="h5_shining_position" file="h5_shining.json" :width="50" />
                            <Lottie class="m-auto" file="h5_promotion.json" :width="20" />
                        </div>
                        <div class="mobile_home_wallet_page_text">{{$t("promotion")}}</div>
                    </div>
                </div>
            </NuxtLink>
            <NuxtLink :to="userStore.loggedIn ? localePath('/referral-user') : localePath('/referral')" class="mobile_home_wallet_page_btn">
                <div class="mobile_home_wallet_page_btn_box">
                    <div class="text-center">
                        <Lottie class="m-auto" file="h5_referral.json" :width="20" />
                        <div class="mobile_home_wallet_page_text">{{ ['mr8', 'fastpokies' ,'powerlah', 'pokiesroad'].includes(config.public.MERCHANT) ? $t("referral") : $t("earn_money")}}</div>
                    </div>
                </div>
            </NuxtLink>
            <NuxtLink v-if="userStore.loggedIn" :to="localePath('/mission-diary')" class="mobile_home_wallet_page_btn">
                <div class="mobile_home_wallet_page_btn_box">
                    <div class="text-center">
                        <i class="icon-mission-dairy mobile_home_wallet_page_icon"></i>
                        <div class="mobile_home_wallet_page_text">{{$t("mission_diary")}}</div>
                    </div>
                </div>
            </NuxtLink>
            <button v-else @click="mainStore.loginModal = true" type="button" class="mobile_home_wallet_page_btn">
                <div class="mobile_home_wallet_page_btn_box">
                    <div class="text-center">
                        <i class="icon-mission-dairy mobile_home_wallet_page_icon"></i>
                        <div class="mobile_home_wallet_page_text">{{$t("mission_diary")}}</div>
                    </div>
                </div>
            </button>
            <NuxtLink :to="localePath('/lucky-spin')" class="mobile_home_wallet_page_btn">
                <div class="mobile_home_wallet_page_btn_box">
                    <div class="text-center">
                        <i class="icon-luckyspin mobile_home_wallet_page_icon"></i>
                        <div class="mobile_home_wallet_page_text">{{$t("lucky_spin")}}</div>
                    </div>
                </div>
            </NuxtLink>
            <NuxtLink :to="localePath('/vip')" class="mobile_home_wallet_page_btn">
                <div class="mobile_home_wallet_page_btn_box">
                    <div class="text-center">
                        <i class="icon-vip mobile_home_wallet_page_icon"></i>
                        <div class="mobile_home_wallet_page_text">{{$t("vip")}}</div>
                    </div>
                </div>
            </NuxtLink>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const props = defineProps({
    // type: {
    //     type: String,
    //     required: true
    // },
    // aspectRatio: Number,
    // rows: {
    //     type: Number,
    //     default: 1
    // },
})

const mainStore = useMainStore();
const { $api, $toast, $pub, $fn } = useNuxtApp()
const {locale} = useI18n()
const userStore = useUserStore()
const dashboardStore = useDashboardStore()
const router = useRouter()
const localePath = useLocalePath()

const shareLink = ref('')
const shareRef = () => {
    // shareLink.value = `${window.location.origin}/${locale.value}/?ref=${userStore.data.member_id}`
    // $toast('info', shareLink.value)
    // console.log(shareLink.value)
    router.push({ path: localePath('/referral-user') })
}

const currency = computed(() => {
  if (dashboardStore.ready) {
    return dashboardStore.data.currency;
  }
  return "";
});

//get user balance
const {canStart, startTimer} = useRefreshTimer({seconds: 60, storageKey: 'balRefresh'})
const refreshing = ref(false)
const spining = ref(false);
const spiningKey = ref(1);
const refreshBal = async () => {
    const started = startTimer()
    if (!spining.value) {
        spining.value = true;
    }
    refreshing.value = true
    if (started) {
        const res = await userStore.getBal()
        if(!res.status) {
            $toast(res.status, res.msg)
        }
    }
    refreshing.value = false
    if (spining.value) {
        setTimeout(() => {
            spiningKey.value++;
            spining.value = false;
        }, 1000);
    }
}

const turnOverText = computed(() => {
    if (!dashboardStore.ready) {
        return "";
    }
    if (userStore.loggedIn && dashboardStore.data && dashboardStore.data.profile) {
        return `${$fn(dashboardStore.data.profile.withdraw_turnover, 2)}/${$fn(dashboardStore.data.profile.total_deposit, 2)}`
    }
    return "";
})

</script>

<style scoped>
.balance-banner{
    width: 100%;
    height: 100%;
    border-radius: 5px;
    border: 2px solid rgb(251, 94, 22);
    overflow: hidden;
    box-shadow: 0px 3px 3px rgba(251, 94, 22, .5);
    position: relative
}

.balance-banner .balance-banner-image {
    margin-bottom: -2px;
    width: 100%;
}

.balance-banner .balance-banner-image.short{
    height: 70px;
    object-fit: cover;
}

.balance-banner .content{
    position:absolute;
    top: 10px;
    left:15px;
}

.balance-banner .btn_share{
    background-color: #3BB54A;
    color: #fff;
    border: none;
    padding: 5px 15px;
    border-radius: 5px;
    font-size: 12px;
    cursor: pointer;
    box-shadow: 0px 0px 15px #3BB54A;
    text-transform: uppercase;
    font-size: 3vw;
}

.icon_restore{
    background: transparent !important;
    width:15px !important;
    height: 15px !important;
    border-radius: none !important;
}
</style>