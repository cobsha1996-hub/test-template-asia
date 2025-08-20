export default defineNuxtPlugin(nuxtApp => {
    const dashboardStore = useDashboardStore()
    const config = useRuntimeConfig()
    /**
     * Fire tracker events to all available trackers
     * @param {string} eventName - Event name
     */
    const trackEvent = (eventName, eventValue) => {
        const EVENT_TRACKER_MAP = {
            qPixel: {
                register: '_fp.event.Purchase.sign-up',
                deposit: '_fp.event.Purchase.deposit',
                withdraw: '_fp.event.Purchase.withdraw'
            },
            ktag: {
                register: 'click_register',
                deposit: 'click_deposit'
            },
            opera: {
                register: 'registration',
                deposit_click: 'deposit'// really is deposit_click: 'deposit', no mistake, see #FR-6188, and MerchantTopBar 2
            },
            floodlight: {
                pageView: {
                    type: 'landi0',
                    cat: 'landi0'
                },
                register: {
                    type: 'regap0',
                    cat: 'regis0'
                },
                deposit: {
                    type: 'depos0',
                    cat: 'depos0'
                }
            }
        }

        // Q Pixel
        if (Array.isArray(window.qPixelsList)) {
            if (EVENT_TRACKER_MAP.qPixel[eventName]) {
                window._qevents = window._qevents || [];
                for (let i = 0; i < window.qPixelsList.length; i++) {
                    window._qevents.push({
                        qacct: window.qPixelsList[i],
                        labels: EVENT_TRACKER_MAP.qPixel[eventName],
                        event: "refresh"
                    });
                    // console.log(`fire qpixel ${window.qPixelsList[i]} - ${label}`)
                }
            }
        }

        // kayzen
        if (window.ktag) {
            if (EVENT_TRACKER_MAP.ktag[eventName]) {
                ktag(EVENT_TRACKER_MAP.ktag[eventName], true);
            }
        }

        /* AppsFlyer */
        // custom apk will inject custom variable into window for each event
        if (window.depositSuccessListener && eventName == 'deposit') {
            window.depositSuccessListener.postMessage(JSON.stringify({
                event: 'af_deposit_success'
            }));
        }
        if (window.loginListener && eventName == 'login') {
            window.loginListener.postMessage(JSON.stringify({
                event: 'af_login'
            }));
        }
        if (window.registerListener && eventName == 'register') {
            window.registerListener.postMessage(JSON.stringify({
                event: 'af_register'
            }));
        }

        // opera
        if (window.otag) {
            if (EVENT_TRACKER_MAP.opera[eventName]) {
                otag("event", EVENT_TRACKER_MAP.opera[eventName]);
            }
        }

        // FB Pixel
        if (Array.isArray(window.fbPixelsList)) {
            for (let i = 0; i < window.fbPixelsList.length; i++) {
                let fbPxId, fbPxAct;
                for (const [key, value] of Object.entries(window.fbPixelsList[i])) {
                    fbPxId = key;
                    fbPxAct = value;
                }

                if (eventName == 'register' && fbPxAct.includes('register') && eventValue?.user_data) {
                    fbq('trackSingleCustom', fbPxId, 'register', {
                        user_data: eventValue.user_data, value: 'successful'
                    });
                } else if (eventName == 'deposit' && fbPxAct.includes('deposit') && eventValue?.currency && eventValue?.value) {
                    fbq('trackSingleCustom', fbPxId, 'deposit', {
                        currency: eventValue.currency, value: eventValue.value
                    });
                }
            }
        }

        // Tracker Android
        if (window.Android && Android.eventTracker) {
            if (['jaya11'].includes(config.public.MERCHANT)) {
                console.log('Android', eventValue)
            }
            if (eventName == 'register' && eventValue?.user_data) {
                window.Android.eventTracker('register', {
                    userid: eventValue.user_data
                })
            } else if (eventName == 'deposit' && eventValue?.currency && eventValue?.value) {
                window.Android.eventTracker('deposit', {
                    amount: eventValue.value, currency: eventValue.currency
                })
                if (typeof dashboardStore?.data?.is_first_time_deposit != 'undefined' && !dashboardStore.data.is_first_time_deposit) {
                    window.Android.eventTracker('firstDeposit', {
                        amount: eventValue.value, currency: eventValue.currency
                    })
                }
            }
        }

        // Floodlight
        if ((EVENT_TRACKER_MAP.floodlight[eventName]) && Array.isArray(window.floodLightIds)) {
            for (let i = 0; i < window.floodLightIds.length; i++) {
                const uniqueId = Math.random() * 10000000000000
                let iframe = document.createElement('iframe')
                iframe.src = `https://${floodLightIds[i]}.fls.doubleclick.net/activityi;src=${floodLightIds[i]};type=${EVENT_TRACKER_MAP.floodlight[eventName].type};cat=${EVENT_TRACKER_MAP.floodlight[eventName].cat};dc_lat=;dc_rdid=;tag_for_child_directed_treatment=;tfua=;npa=;gdpr=\${GDPR};gdpr_consent=\${GDPR_CONSENT_755};ord=${uniqueId}?`
                iframe.setAttribute('width', '1')
                iframe.setAttribute('height', '1')
                iframe.setAttribute('frameborder', '0')
                iframe.setAttribute('display', 'none')

                document.body.appendChild(iframe)
            }
        }
    }
    return {
        provide: {
            trackEvent
        }
    }
})