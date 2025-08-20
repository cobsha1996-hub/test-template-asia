<template>
    <div class="quickLaunchBox" :class="`${quickToggle ? 'open' : ''} ${(menuList.length == 0 && showDiary) || (menuList.length == 1 && !showDiary) ? 'single' : ''}`" v-if="showDiary || menuList.length > 0">
        <div v-if="
            (['jw8','champ191','uea8'].includes(config.public.MERCHANT) && dashboardStore.data.currency == 'MYR') ||
            (config.public.MERCHANT == 'dis88' && dashboardStore.data.currency == 'MYR') ||
            config.public.MERCHANT == '66thb'" class="launch_btn_box">
            <div class="launch_btn" :class="(quickToggleAnim ? 'animate' : '', 'launch_btn_anim')" @click="quickToggle = !quickToggle">
                <div class="launch_btn_bg" :class="(quickToggleAnim ? 'animate' : '', 'launch_btn_bg_anim')"></div>
                <div class="launch_arrow"></div>
            </div>
        </div>
        <div v-else class="launch_btn_box">
            <div class="launch_btn" @click="quickToggle = !quickToggle">
                <div class="launch_btn_bg"></div>
                <div class="launch_arrow"></div>
            </div>
        </div>

        <button v-if="showDiary" @click="diaryMission" type="button" class="flex justify-center items-center my-2.5">
            <img v-if="isInHouseMerchant" class="w-full hover-enlarge" src="~/assets/img/icons/quick_calender_new.png" />
            <img v-else-if="config.public.MERCHANT !='jj8'" class="w-full hover-enlarge" src="~/assets/img/icons/quick_calender.png" />
            <img v-else  class="w-full hover-enlarge" :src="$pub(`/img/icons/calender.png`)" alt="">
        </button>
        <template v-for="m in menuList" :key="m.type">
            <button v-if="m.type == 'leaderboard'" @click="handleLeaderboardClick" type="button"
                class="flex justify-center items-center my-2.5">
                <img v-if="config.public.MERCHANT !='jj8'" class="w-full hover-enlarge" :src="`${config.public.STATIC_ROOT}img/icons/quick_${m.type}.png`" />
                <img v-else  class="w-full hover-enlarge"  :src="$pub(`/img/icons/icon-${m.type}.png`)" alt="">
            </button>
            <NuxtLink 
                v-else-if="m.type == 'vip' && [1].includes(config.public?.TMPL_TYPE) && isMobile" 
                :to="[1].includes(config.public?.TMPL_TYPE) ? (userStore.loggedIn ? localePath('/my-vip') : localePath('/vip')) : userStore.loggedIn ? localePath('/my-vip') : '#'" 
                @click.prevent="checkLoggedInClick" 
                class="flex justify-center items-center my-2.5">
                <img class="w-full hover-enlarge" :src="`${config.public.STATIC_ROOT}img/icons/quick_${m.type}.png`" />
            </NuxtLink>
            <NuxtLink v-else-if="m.type == 'sign_in_task'" :to="userStore.loggedIn ? localePath('/sign-in-task') : '#'" @click.prevent="RedirectToLogin()"  class="flex justify-center items-center my-2.5">
                <img class="w-full hover-enlarge" :src="`${config.public.STATIC_ROOT}img/icons/quick_${m.type}.png`" alt="sign_in_task">
            </NuxtLink>
            <NuxtLink v-else :to="localePath(m.url)" class="flex justify-center items-center my-2.5">
                <img v-if="m.type == 'lucky_spin' && isInHouseMerchant" class="w-full hover-enlarge" :src="`${config.public.STATIC_ROOT}img/icons/quick_${m.type}_new.png`" />
                <img v-else-if="config.public.MERCHANT !='jj8'" class="w-full hover-enlarge" :src="`${config.public.STATIC_ROOT}img/icons/quick_${m.type}.png`" />
                <img v-else class="w-full hover-enlarge" :src="$pub(`/img/icons/${m.type}.png`)" alt="">
            </NuxtLink>
            <div v-if="m.type == 'angpow' && mainStore.angpau_isFixed" class="angpau_countdown flex justify-center items-center text-center">
                {{ mainStore.angpau_isStarted ? $t("claim_now") : 
                    `${dashboardStore.angpau_hours >= 0 ? dashboardStore.angpau_hours : 0}H:${dashboardStore.angpau_minutes >= 0 ? dashboardStore.angpau_minutes : 0}M:${dashboardStore.angpau_seconds >= 0 ? dashboardStore.angpau_seconds : 0}S`
                }}
            </div>
        </template>
    </div>
</template>

<script setup>
const config = useRuntimeConfig();
const { t } = useI18n();
const mainStore = useMainStore();
const menuStore = useMenuStore();
const dashboardStore = useDashboardStore();
const userStore = useUserStore();
const router = useRouter();
const localePath = useLocalePath();

const isInHouseMerchant = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','jolibet','jw8','wic11','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    }
    return false
})

const quickToggle = ref(false);

const quickToggleAnim = ref(false);
let quickToggleAnimTimer;
watch(quickToggle, (val) => {
    clearTimeout(quickToggleAnimTimer);
    if (val) {
        quickToggleAnim.value = val;
    } else {
        quickToggleAnimTimer = setTimeout(() => {
            quickToggleAnim.value = val;
        }, 1000);
    }
});

const { isMobile } = useDevice();

const diaryMission = () => {
    if (userStore.loggedIn && !isAutomationPage.value && [1].includes(config.public?.TMPL_TYPE)) {
        navigateTo(localePath('/mission-diary'))
    } 
    else if(userStore.loggedIn && !isAutomationPage.value) {
        mainStore.missionDailyModal = true;
    }
    else {
        mainStore.loginModal = true;
    }
};

// FPT - 1284
const route = useRoute()
const isAutomationPage = computed(() => {
    if (route.query && route.query['automation'] && route.query['automation'] == '1920') {
        return true
    }
    return false
})

const handleLeaderboardClick = () => {
    if (isMobile) router.push(localePath("/leaderboard"));
    else mainStore.leaderboardModal = true;
};

const pageSlugMapping = {
    lucky_wheel: "lucky_spin",
    tournament: "leaderboard",
};

const menuList = computed(() => {
    if (
        !menuStore.ready ||
        !dashboardStore.ready ||
        !dashboardStore.data.currency
    ) {
        return [];
    }
    var buildMenuList = [];

    if (
        menuStore.data?.reward[dashboardStore.data.currency]?.side.indexOf(
            "predictor"
        ) > -1
    ) {
        buildMenuList.push({
            cat_id: "",
            message: t("predictor"),
            type: "predictor",
            width: 0,
            url: `/football-prediction`,
        });
    }

    if (
        menuStore.data.reward[dashboardStore.data.currency] &&
        menuStore.data.reward[dashboardStore.data.currency]?.side
    ) {
        for (
            let i = 0;
            i < menuStore.data.reward[dashboardStore.data.currency]?.side.length;
            i++
        ) {
            var shortcut =
                menuStore.data.reward[dashboardStore.data.currency]?.side[i];
            if (shortcut == "predictor") {
                continue;
            }
            let translateSlug = pageSlugMapping[shortcut];
            let displayName = translateSlug ? t(translateSlug) : shortcut;
            if (shortcut != 'angpow') {
                buildMenuList.push({
                    cat_id: "",
                    message: displayName,
                    type: translateSlug ? translateSlug : shortcut,
                    width: 0,
                    url: `/${translateSlug ? translateSlug.replace("_", "-") : shortcut}`,
                });
            }
        }
    }
    
    if (dashboardStore.data && dashboardStore.data.angpow && dashboardStore.data.angpow.left_icon && dashboardStore.data.angpow.left_icon == 1) {
        buildMenuList.push({
            cat_id: "",
			message: t("angpow"),
            type: 'angpow',
            width: 0,
            url: `/angpow`,
        });
    }

    return buildMenuList;
});

const showDiary = computed(() => {
    if (userStore.loggedIn && dashboardStore.ready && dashboardStore.data && dashboardStore.data.diary && dashboardStore.data.diary.sidebarsetting && dashboardStore.data.diary.sidebarsetting == '1') {
        return true;
    }
    return false
});

function checkLoggedInClick() {
    if ([1].includes(config.public?.TMPL_TYPE)) return

    if (!userStore.loggedIn) {
        mainStore.loginModal = true;
    }
}

const RedirectToLogin = () => {
    if (!userStore.loggedIn) {
        mainStore.loginModal = true;
    }
}

</script>

<style scoped>
.quickLaunchBox {
    width: 70px;
    position: fixed;
    left: -70px;
    bottom: 70px;
    border-top-right-radius: 10px;
    border-bottom-right-radius: 10px;
    background-color: rgba(0, 0, 0, 0.8);
    padding: 5px 10px;
    transition: all 0.3s;
    z-index: 10;
}

.quickLaunchBox.open {
    left: 0px;
}

.launch_btn_box {
    width: 50px;
    height: 120px;
    position: absolute;
    bottom: 0px;
    right: -50px;
    overflow: hidden;
}

.single .launch_btn_box {
    bottom: -22px;
}

.launch_btn {
    width: 25px;
    height: 60px;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    left: 0px;
    cursor: pointer;
}

.launch_btn_bg {
    width: 100px;
    height: 100px;
    position: absolute;
    top: 50%;
    transform: translateY(-50%) rotate(45deg);
    border-radius: 20px;
    right: 13px;
}

.hover-enlarge {
    transition: all 0.5s;
    transform: scale(1);
}

.isDesktop .hover-enlarge:hover {
    transform: scale(1.3);
}

.angpau_countdown{
    margin-top: -10px;
    font-size: 8px;
}
</style>
