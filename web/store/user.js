import { defineStore } from 'pinia'
export const useUserStore = defineStore('user', {
    state: () => {
        return {
            loggedIn: false,
            socialSetting:{
                ready: false,
                getting:false,
                list:[]
            },
            data: null,
            wallet: null,
            verifyEmailModal: false,
            verifyPhoneModal: false,
            needPin: false,
            needAffPin: false,
            isActivePin: false,
            loggingOut: false,
            email: null,
            phone: null,
            vipLevel: null,
            affUsername: null,
            affLink: null
        }
    },
    actions: {
        async getSocialSetting(){ if(!this.socialSetting.ready && !this.socialSetting.getting){
                const { $api,$getCurrency } = useNuxtApp()
                this.socialSetting.getting = true
                const res = await $api('register/social-setting', {
                    currency:$getCurrency()
                })
                this.socialSetting.getting = false
                if (!res.status) {
                    $toast(res.status, res.msg)
                    return
                } else if (Array.isArray(res.data)){
                    this.socialSetting.list = res.data.filter(e => e.show == "1").sort((a, b) => a.sequence - b.sequence)
                    this.socialSetting.ready = true
                }
            }
        },
        setNeedPin(payload) {
            this.needPin = payload
        },
        setNeedAffPin(payload) {
            this.needAffPin = payload
        },
        setIsActivePin(payload) {
            this.isActivePin = payload
        },
        setUser(payload) {
            this.loggedIn = true
            this.data = payload
        },
        setUserWallet(payload) {
            this.wallet = payload
        },
        async getBal() {
            const { $api } = useNuxtApp()
            const res = await $api('user/get-bal', {})
            if (!res.status) {
                return res
            }

            //update wallet
            this.wallet = res.data?.[0]
            return res
        },
        async login(params,{authType}={}) {
            const { $api, $encodeString, $trackEvent } = useNuxtApp()
            const route = useRoute()
            const res = await $api(authType ? 'index/getSocialUser' : 'index/auth', params)
            if (res.status) {
                const mainStore = useMainStore()
                const router = useRouter()
                const config = useRuntimeConfig()
                const switchLocalePath = useSwitchLocalePath()
                const { $i18n } = useNuxtApp()
                let currentLang = $i18n.locale.value.split('-')[0];
                // check if user's country is same as current locale
                const [lang, country] = res.data.default_lang.split('-')
                if (country != mainStore.country) { // different country, use user's country
                    if (res.data && res.data.language) {
                        let usrSelectedLang = useCookie('usrSelectedLang', { maxAge :  604800});
	                    usrSelectedLang.value = `${res.data.language}-${country}`;
                        await router.replace(switchLocalePath(`${res.data.language}-${country}`))
                    } else {
                        let usrSelectedLang = useCookie('usrSelectedLang', { maxAge :  604800});
	                    usrSelectedLang.value = res.data.default_lang;
                        await router.replace(switchLocalePath(res.data.default_lang))
                    }
                }
                else if(currentLang != res.data.language){
                    let usrSelectedLang = useCookie('usrSelectedLang', { maxAge :  604800});
                    usrSelectedLang.value = `${res.data.language}-${country}`;
                    await router.replace(switchLocalePath(`${res.data.language}-${country}`))
                }
                this.loggedIn = true
                this.data = res.data

                const decodePass = $encodeString(params.password)

                if (decodePass) {
                    localStorage.setItem('user-auto-login', JSON.stringify({ username: params.username, password: decodePass }))
                }

                if (route.query && route.query['automation'] && route.query['automation'] == '1920') {
                    mainStore.isAutomation = true;
                }

                const promoStore = usePromotionStore()
                promoStore.reset()
                
                if ([1].includes(config.public?.TMPL_TYPE) || ["jolibet","jaya11","jw8",'wic11',"uea8","khalti88","ime88","sanuk99","pikaclub","dis88","aw8",].includes(config.public.MERCHANT)) {
                  // check for flag to not load one signal after login
                  if (config?.public?.SIGNAL_TYPE) {
                    if (config?.public?.SIGNAL_TYPE !== 1) {
                      window.OneSignalDeferred = window.OneSignalDeferred || [];
                      OneSignalDeferred.push(async function (OneSignal) {
                        try {
                          await OneSignal.login(res.data.uid);
                          console.log("OneSignal Login Successfully");
                        } catch (err) {
                          console.error("Error during OneSignal login:", err);
                        }
                      });

                      if (typeof OneSignal !== "undefined" && OneSignal.User.PushSubscription.id !== undefined) {
                        const param = {
                          uid: this.data.uid,
                          subscribe_domain: window.location.origin,
                        };

                        const resOneSignalToken = await $api(
                          "user/update-signal-token",
                          param
                        );

                        if (["jolibet"].includes(config?.public.MERCHANT)) {
                          const resOneSignalTokenv2 = await $api(
                            "user/update-signal-tokenv2",
                            param
                          );
                        }

                        // if (!resOneSignalToken.data.status) {
                        //     $toast(resOneSignalToken.data.status, resOneSignalToken.data.msg)
                        //     return
                        // }
                      }
                    }
                  } else {
                    window.OneSignalDeferred = window.OneSignalDeferred || [];
                    OneSignalDeferred.push(async function (OneSignal) {
                      try {
                        await OneSignal.login(res.data.uid);
                        console.log("OneSignal Login Successfully");
                      } catch (err) {
                        console.error("Error during OneSignal login:", err);
                      }
                    });

                    if (typeof OneSignal !== "undefined" && OneSignal.User.PushSubscription.id !== undefined) {
                      const param = {
                        uid: this.data.uid,
                        subscribe_domain: window.location.origin,
                      };

                      const resOneSignalToken = await $api(
                        "user/update-signal-token",
                        param
                      );

                      if (["jolibet"].includes(config?.public.MERCHANT)) {
                        const resOneSignalTokenv2 = await $api(
                          "user/update-signal-tokenv2",
                          param
                        );
                      }

                      // if (!resOneSignalToken.data.status) {
                      //     $toast(resOneSignalToken.data.status, resOneSignalToken.data.msg)
                      //     return
                      // }
                    }
                  }
                }

                try{   
                  const res = await $api('vip/get-member-vip-details',{})
  
                  if (res.status) {
                      localStorage.setItem('vip_level', res?.data?.current_level)
                  }
                }catch(e){}

                $trackEvent('login')
            }
            return res
        },
        async logout(redirectUrl) {
            const { $api } = useNuxtApp()
            this.loggingOut = true;
            const res = await $api('index/logout', {})
            this.loggingOut = false;
            if (res.status) {
                this.loggedIn = false
                this.data = null
                
                localStorage.removeItem('user-auto-login')

                const promoStore = usePromotionStore()
                promoStore.reset()
                if (redirectUrl) {
                    navigateTo(redirectUrl)
                }

                const config = useRuntimeConfig()
                if ([1].includes(config.public?.TMPL_TYPE) || ['jolibet','jaya11','jw8','wic11','uea8','khalti88','ime88','sanuk99','pikaclub','dis88','aw8'].includes(config.public.MERCHANT)) {
                    window.OneSignalDeferred = window.OneSignalDeferred || [];
                    OneSignalDeferred.push(async function(OneSignal) {
                        try {
                            await OneSignal.logout();
                            console.log('OneSignal Logout Successfully')
                        } catch (err) {
                            console.error('Error during OneSignal logout:', err);
                        }
                    });
                }
            }
        },
        async loginToken(params) {
            const route = useRoute()
            const localePath = useLocalePath()
            const { $toast } = useNuxtApp()
            const router = useRouter()
            
            // Redirect out without sensitive keys in URL
            const newQuery = { ...route.query }
            delete newQuery.token

            // if (this.loggedIn) await this.logout();
            const res = await this.login(params);
            if(!res.status) {
                $toast(res.status, res.msg)
                await router.replace({ path: localePath('/'), query: newQuery })
            }

            await router.replace({ path: localePath('/'), query: newQuery })
        }
    }
})