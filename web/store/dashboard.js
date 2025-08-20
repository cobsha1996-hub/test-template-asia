import { defineStore } from 'pinia'

export const useDashboardStore = defineStore('dashboard', {
    state: () => {
        return {
            data: null,
            is_v3: false,
            ready: false,
            getting: false,
            previousDataIsLoggedIn: false,
            previousApiTimeStamp: null,
            maintenanceData: {},
            callNumber: 0, // can be watched to track data change,
            // angpau_days: '--',
            angpau_hours: '--',
            angpau_minutes: '--',
            angpau_seconds: '--',
        }
    },
    actions: {
        async init(force) {
            if (this.getting) return
            const userStore = useUserStore();
            const contactStore = useContactStore();
            const config = useRuntimeConfig()
            const mainStore = useMainStore();
            if (!force && this.previousDataIsLoggedIn == userStore.loggedIn && this.previousApiTimeStamp) {
                const milisecondsDifferenceFromLastCall = Date.now() - this.previousApiTimeStamp
                if (milisecondsDifferenceFromLastCall < 30000) { // previous api call is within 30 seconds, return
                    this.callNumber++
                    return {
                        status: true,
                        data: this.data
                    }
                }
            }
            const { $api, $toLocaleTime, $fdl, $toast } = useNuxtApp()
            this.getting = true
            const res = await $api('user/dashboardv2', {
                page_name: 'home'
            })
            this.data = res.data
            if (['champ191','aw8', 'finbet8', 'gcwin99', 'jolibet', 'jw8', 'wic11', 'nepal', 'nex8v2', 'siam66', 'uea8', 'wawin8', 'ime88', 'khalti88','siam369','siam345'].includes(config.public.MERCHANT) && userStore.loggedIn && res.status && res?.code != 1003) {
                // instant-rebate v3 temporary - FR-8462
                const res2 = await $api('user/check-instant-rebate-claim', {})
                if (res2.status) {
                    this.data = {...res2.data, ...this.data}
                }
            }
            this.getting = false

            if(!res.status) {
                if (res?.code == 1003) {
                    $toast(res.status, res.msg);
                }
                return res
            }

            if(res.data.angpow_setting?.length){
                if(res.data.angpow_setting[0].time_type == 'fix_time') mainStore.angpau_isFixed = true;
                mainStore.initAngpau(res.data.angpow_setting[0].exclude_day, res.data.angpow_setting[0].time_setting)
                var splitDateTime = mainStore.angpau_countdown.split(" ");
                var splitDate = splitDateTime[0].split("-");
                mainStore.angpau_countdown = `${splitDate[2]}-${splitDate[1]}-${splitDate[0]}T${splitDateTime[1]}`;
                
		        this.dateCountdown(mainStore.angpau_countdown);
            }

            if (['cambo8'].includes(config.public.MERCHANT) && this.data?.user_language && this.data?.user_language['Singapore']) {
                delete this.data.user_language['Singapore']
            }

            if (userStore.loggedIn) {
                userStore.vipLevel = res?.data?.vip_details?.current_level_img || localStorage.getItem('vip_level')
                userStore.email = res?.data?.profile?.email
                userStore.phone = res?.data?.profile?.mobileno
                userStore.affUsername = res?.data?.crm?.affiliate_username
                userStore.affLink = res?.data?.crm?.link

                this.previousDataIsLoggedIn = true
                userStore.setNeedPin(res.data.trading_setting.setting == '1')
                userStore.setNeedAffPin(res.data.aff_trading_setting && res.data.aff_trading_setting.setting && res.data.aff_trading_setting.setting == '1')
                if (res.data.trading_setting.setting == '1') {
                    userStore.setIsActivePin(res.data.trading_setting.setup == '1')
                }   
                if (res.data.aff_trading_setting && res.data.aff_trading_setting.setting && res.data.aff_trading_setting.setting == '1') {
                    userStore.setIsActivePin(res.data.aff_trading_setting.setup == '1')
                }
                userStore.setUserWallet(res.data.wallet?.[0])
            } else {
                this.previousDataIsLoggedIn = false
                userStore.setNeedPin(false)
                userStore.setNeedAffPin(false)
                userStore.setIsActivePin(false)
                userStore.setUserWallet(null)
            }
            this.is_v3 = res?.is_v3
            this.ready = true
            this.previousApiTimeStamp = Date.now()
            if (Array.isArray(res.data.provider_maintenance)) {
                let providersUnderMaintenance = {}
                res.data.provider_maintenance.forEach(p => {
                    providersUnderMaintenance[p.provider_id] = {
                        start_date: $fdl($toLocaleTime(p.start_time)),
                        end_date: $fdl($toLocaleTime(p.end_time))
                    }
                })
                this.maintenanceData = providersUnderMaintenance
            }
            this.callNumber++
            setTimeout(() => {
                contactStore.setBasicContact()
            }, 1000);
            return res
        },
        dateCountdown(e) {
            var total = Date.parse(e) - Date.parse(new Date());
            var secondsCalculation = Math.floor((total / 1000) % 60);
            var minutesCalculation = Math.floor((total / 1000 / 60) % 60);
            var hoursCalculation = Math.floor((total / (1000 * 60 * 60)));
            // var daysCalculation = Math.floor(total / (1000 * 60 * 60 * 24));
            
            // this.angpau_days = daysCalculation < 10 ? `0${daysCalculation}` : daysCalculation;
            this.angpau_hours = hoursCalculation < 10 ? `0${hoursCalculation}` : hoursCalculation;
            this.angpau_minutes = minutesCalculation < 10 ? `0${minutesCalculation}` : minutesCalculation;
            this.angpau_seconds = secondsCalculation < 10 ? `0${secondsCalculation}` : secondsCalculation;
            setTimeout(() => {
                this.dateCountdown(e);
            }, 1000);
        }
    },
    getters: {
        countryLanguages(state) {
            if (!state.ready || !state.data) {
                return null
            }
            let items = {}
            Object.keys(state.data.user_language).forEach((i) => {
                Object.keys(state.data.user_language[i]).forEach((j) => {
                    let list = Object.keys(state.data.user_language[i][j]).map(k => k)
                    items[j.toLowerCase()] = list.map(l => ({
                        code: `${l}-${j.toLowerCase()}`,
                        countryCode: j.toLowerCase(),
                        name: state.data.user_language[i][j][l]
                    }))
                })
            })
            return items
        },
        hasLanguageSelection() {
            if (!this.countryLanguages) {
                return false
            }
            const langs = Object.values(this.countryLanguages)
            if (langs.length > 1) {
                return true
            }
            else if (langs.length == 1) {
                return langs[0].length > 1
            }
        }
    }
})