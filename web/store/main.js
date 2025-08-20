import { defineStore } from 'pinia'

export const useMainStore = defineStore('main', {
    state: () => {
        return {
            noScrollCount: 0,
            authTab: 'signup',
            loginModal: false,
            regModal: false,
            forgotPasswordModal: false,
            leaderboardModal: false,
            missionDailyModal: false,
            verifyPlayMobileModal: false,
            playGame: {},
            isAutomation: false,
            automationRoute: null,
            missionDailyModalPop: false,
            announcementModal: false,
            regSettings: null,
            userFavourite: [],
            sidebar: false,
            loadingGame: false,
            lang: '',
            country: '',
            appBannerDisplay: false,
            iosModal: false,
            redeemCodeModal: false,
            seoFooterRefreshKey: 1,
            successRegisterModal: false,
            successRegisterData: null,
            showRedeemBanner: false,
            socialMediaLogin: false,
            showFreeCredit: true,
            showFreeCreditModal: true,
            generalData:'',
            promoId: null,
            promoNotEligibleModal: false,
            promoNotEligibleMsg: [],
            communityModal: false,
            redeemBannerHeight: 0,
            topBarHeight: 0,
            topbarMenuHeight: 0,
            menuNavHeight: 0,
            selectedLoginTab: "",
            languageModal: false,
            triggerLiteNepalGameCount: false,
            liteNepalGameCount: 0,
            showSuccessDeposit: false,
            showFailedDeposit: false,
            showFailedDepositMsg: '',
            addBankModal: false,
            submitFooterHeight: 0,
            successDepositMethod:'',
            showSuccessPinUpdated : false,
            showSuccessPinMessage: '',
            setDefaultCurrency:'',
            setDefaultTab:'',
            isForgot: false,
            isLangModal: false,
            isMobileVerifyOpen: false,
            displayDownloadBar: false,
            downloadBarHeight: 0,
            wrongAccount: [],
            wrongAccountStatus: 0,
            wrongAccountValue : {mobile:'',otp:''},
            angpau_isFixed: false,
            angpau_isStarted: false,
            angpau_countdown: '',
            rewardsModal: false,
            rewardsAngpowModal: false,
            getBannerJsonStatus: "1",
            gameFilterType: "",
        }

    },
    actions: {
        async setRegSettings() {
            const { $api } = useNuxtApp()
            const res = await $api('user/get-quick-register-setting', {})
            if(res.status) {
                this.regSettings = res.data
            }
        },

        triggerCurrencyLocale(curr,{ locales, router, switchLocalePath }) {
            const lang = locales.filter((item)=>item.currency == curr)[0]
            this.changeLang(lang, { router, switchLocalePath })
        },

        async changeLang(lang, { router, switchLocalePath }) {
            this.prepRedirect(lang.code);
            await router.replace(switchLocalePath(lang.code))
        },

        async prepRedirect (lcl) {
	        let usrSelectedLang = useCookie('usrSelectedLang', { maxAge :  604800});
	        usrSelectedLang.value = `${lcl}`;
        },

        async initAngpau(excludedDays = [], timeFrames = []) {
            const dayToNumber = {
                sunday: 0,
                monday: 1,
                tuesday: 2,
                wednesday: 3,
                thursday: 4,
                friday: 5,
                saturday: 6
            };

            const timeToMinutes = (timeStr) => {
                const [hours, minutes] = timeStr.split(':').map(Number);
                return hours * 60 + minutes;
            };

            const formatDate = (date) => {
                const day = String(date.getDate()).padStart(2, '0');
                const month = String(date.getMonth() + 1).padStart(2, '0');
                const year = date.getFullYear();
                const hours = String(date.getHours()).padStart(2, '0');
                const minutes = String(date.getMinutes()).padStart(2, '0');
                return `${day}-${month}-${year} ${hours}:${minutes}`;
            };

            const now = new Date();
            const today = now.getDay();
            const currentMinutes = now.getHours() * 60 + now.getMinutes();

            // Convert excluded days to numbers if they exist
            if (excludedDays && excludedDays.length) {
                excludedDays = excludedDays.map(day => dayToNumber[day.toLowerCase()]);
            }

            // Check if today is excluded
            if (excludedDays && excludedDays.includes(today)) {
                this.angpau_isStarted = false;
                this.angpau_countdown = this.findNextAvailableDateTime(now, excludedDays, timeFrames, dayToNumber, formatDate);
                return;
            }

            // Check time frames for non-excluded days
            let activeSlot = null;
            let nextStartToday = null;

            for (const range of timeFrames) {
                const start = timeToMinutes(range.start_time);
                const end = timeToMinutes(range.end_time);

                // Check if currently in this time frame
                if (currentMinutes >= start && currentMinutes <= end) {
                    activeSlot = range;
                    break;
                }

                // Track the next upcoming start time if not found yet
                if (!nextStartToday && currentMinutes < start) {
                    nextStartToday = range.start_time;
                }
            }

            if (activeSlot) {
                this.angpau_isStarted = true;
                const endDate = new Date(now);
                const [endHours, endMinutes] = activeSlot.end_time.split(':').map(Number);
                endDate.setHours(endHours, endMinutes, 0, 0);
                this.angpau_countdown = formatDate(endDate);
            } else {
                this.angpau_isStarted = false;
                if (nextStartToday) {
                    const startDate = new Date(now);
                    const [startHours, startMinutes] = nextStartToday.split(':').map(Number);
                    startDate.setHours(startHours, startMinutes, 0, 0);
                    this.angpau_countdown = formatDate(startDate);
                } else {
                    this.angpau_countdown = this.findNextAvailableDateTime(now, excludedDays, timeFrames, dayToNumber, formatDate);
                }
            }
        },

        // Helper function to find next available date and time on non-excluded days
        findNextAvailableDateTime(now, excludedDays, timeFrames, dayToNumber, formatDate) {
            if (timeFrames.length === 0) return null;

            const currentDay = now.getDay();
            let daysToAdd = 1;
            
            while (daysToAdd <= 7) { // Maximum 1 week lookahead
                const nextDayIndex = (currentDay + daysToAdd) % 7;
                
                if (!excludedDays.includes(nextDayIndex)) {
                    const nextDate = new Date(now);
                    nextDate.setDate(nextDate.getDate() + daysToAdd);
                    nextDate.setHours(0, 0, 0, 0); // Reset to midnight
                    
                    const [startHours, startMinutes] = timeFrames[0].start_time.split(':').map(Number);
                    nextDate.setHours(startHours, startMinutes);
                    
                    return formatDate(nextDate);
                }
                daysToAdd++;
            }
            return null;
        },

        // cookie thing, for iframe, for ios
        requestCookiePermission() {
            const { isIos } = useDevice();
            const config = useRuntimeConfig()
            console.log('Initiating...')
            if(process.client && isIos && config.public.MERCHANT == 'aw8'){
                console.log('Checking status...')
                if (window.location != window.parent.location) {
                    console.log('Checking frame...')
                    if (document.hasStorageAccess && document.requestStorageAccess) {
                        console.log('Checking storage access...')
                        document.hasStorageAccess().then((hasAccess) => {
                        console.log('storage access...', hasAccess)
                        if (!hasAccess) {
                            document.requestStorageAccess().then(() => {
                                // :white_check_mark: 成功授权 cookie 存取
                                window.location.reload();
                            }).catch((e) => {
                                console.log("无法授权 cookie，请手动访问主站一次。", e);
                            });
                        }
                        });
                    }
                }
            }
        }
    }
})
