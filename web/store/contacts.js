import { defineStore } from 'pinia'
import { getJSON, cache } from '~/assets/js/cache'

export const useContactStore = defineStore('contact', {
    state: () => {
        return {
            data: {},
            basicContact: [],
            ready: false,
            readyBasicContact: false,
            liveChatDisplay: false,
            appendedElements: [],
            mobileLiveChatStyle: null,
            hideChatWidgetStyle: null,
            community: {},
        }
    },
    actions: {
        initSSChat(path){
            setTimeout(() => {

                if(!window.ssq) return;

                let paths = path.split('/');
                let elem = document.getElementById("ss-chat-p");
        
                if (paths.find(x => x == 'play') || paths.find(x => x == 'reward-center') || paths.find(x => x == 'rebate') || paths.find(x => x == 'sign-in-task') || paths.find(x => x == 'cashback')) {
                    if (elem) {
                        elem.style.display = 'none';
                        this.liveChatDisplay = false;
                    }
                }
                else {
                    if (elem) {
                        elem.style.display = 'block';
                        this.liveChatDisplay = true;
                    }
                }
            }, 3000)
        },
        setContact(payload, currentPath) {
            this.data = payload
            this.ready = true
            this.appendLiveChatScript(false, currentPath)
            this.setLiveChatSessionVariable()
            this.setContactcommunity()
        },
        async setBasicContact() {
            const userStore = useUserStore()
            const config = useRuntimeConfig()
            const dashboardStore = useDashboardStore()
            const {$i18n} = useNuxtApp()
            const { $api, $toLocaleTime, $fdl, $toast } = useNuxtApp()
            const locale = $i18n.localeProperties.value.code

            let res 
            if(userStore.loggedIn && !dashboardStore.getting) {
                res = await $api('index/get-contact-setting', {})
            }else {
                res = await getJSON(`${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV == 'production' ? 'production' : 'staging'}/${locale}/contact_setting.json.gz`)
            }
            // const res = userStore.loggedIn ?  await $api('index/get-contact-setting', {}) : await getJSON(`${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV == 'production' ? 'production' : 'staging'}/${locale}/contact_setting.json.gz`)

            if (!res.status && !res.success) {
                $toast(res.status, res.msg)
                return
            }

            this.readyBasicContact = true
            this.basicContact = res.data.map(x => {
                return {
                    ...x,
                    icon: x.icon && `${config.public.PUBLIC_FE_BUCKET + x.icon}`,
                }
            })
        },
        appendLiveChatScript(destroyCurrentWidget, currentPath) {
            if (!this.ready) return
            const {isMobile} = useDevice()
            const {$i18n} = useNuxtApp()
            const locale = $i18n.localeProperties.value.code

            try {
                const getLiveChatWhatsapp = document.getElementById('live-chat-whatsapp');
                if (getLiveChatWhatsapp) {
                    getLiveChatWhatsapp.remove();
                }
                
                if (destroyCurrentWidget && window.LiveChatWidget) {
                    window.LiveChatWidget.call("destroy");
                    this.appendedElements.forEach(el => {
                        el.remove()
                    })
                }
            } catch(err) {
                console.log(err)
            }

            if (!this.data[locale] || !this.data[locale].livechat_display || !this.data[locale].live_chat_script) {
                this.liveChatDisplay = false;
                return
            }
            try {
                 // decode html entities
                 const txt = document.createElement("textarea");
                 txt.innerHTML = this.data[locale].live_chat_script;
                 const liveChatScript = txt.value
                 const d = document.createElement('div')
                 d.innerHTML = liveChatScript
 
                 // adding script tag with innerHTML doesn't work. Need to create element
                 for (let i = 0; i < d.childNodes.length; i++) {
                    if (!d.childNodes[i].tagName) continue
                    let s;
                    if (d.childNodes[i]?.src) {
                        s = document.createElement(d.childNodes[i].tagName)
                        s.src = d.childNodes[i].src
                        s.async = d.childNodes[i].async
                    } else {
                        s = document.createElement(d.childNodes[i].tagName)
                        s.innerHTML = d.childNodes[i].innerHTML
                    }
                    // console.log(s, 'alksdjlaksjdklasjlk')
                    document.body.appendChild(s)
                    this.appendedElements.push(s)
                 }
                 nextTick(() => {
                    // const route = useRoute()
                    this.initSSChat(currentPath);
                    this.liveChatDisplay = true;

                    if (!window.LiveChatWidget) {
                        return
                    }
                    this.forceHideChat()
                    window.LiveChatWidget.on('ready', () => {
                        this.setLiveChatDisplay()
                        if (isMobile) {
                            this.applyLiveChatStyle()
                        }
                    })
                    if (isMobile) {
                        window.LiveChatWidget.on('visibility_changed', this.onVisibilityChanged)
                    }
                 })
            }
            catch(err) {
                console.log(err)
            }
        },
        setLiveChatDisplay() {
            if (!window || !window.LiveChatWidget) {
                return
            }
            const route = useRoute()
            const {$i18n} = useNuxtApp()
            const locale = $i18n.localeProperties.value.code
            const getRouteBaseName = useRouteBaseName()
            
            // detect app modal opened or not
            const mainStore = useMainStore();
            if (mainStore.iosModal) {
                this.liveChatDisplay = false
                this.forceHideChat()
                return;
            }
            if (!this.data[locale] || !this.data[locale].livechat_display || !this.data[locale].live_chat_script) {
                this.liveChatDisplay = false
                // window.LiveChatWidget.call('hide')
                this.forceHideChat()
                return
            }
            if (this.data[locale].livechat_display == "homepage") {
                if (getRouteBaseName(route) == 'index') {
                    this.liveChatDisplay = true
                    window.LiveChatWidget.call('minimize')
                    this.undoHideChat()
                } else {
                    this.liveChatDisplay = false
                    // window.LiveChatWidget.call('hide')
                    this.forceHideChat()
                }
            } else if (this.data[locale].livechat_display == "all_page") {
                this.liveChatDisplay = true
                window.LiveChatWidget.call('minimize')
                this.undoHideChat()
            } else {
                this.liveChatDisplay = false
                // window.LiveChatWidget.call('hide')
                this.forceHideChat()
            }
        },
        setLiveChatSessionVariable() {
            if (!window || !window.LiveChatWidget) {
                return
            }
            const userStore = useUserStore();
            if (!userStore?.data?.member_id) return
            window.LiveChatWidget.call("set_session_variables", {
                UserId: userStore.data.member_id
            });
            const config = useRuntimeConfig()
            config.public.ENV != 'production' && console.log('set_session_variables | UserId', userStore.data.member_id);
        },
        applyLiveChatStyle() {
            if (this.mobileLiveChatStyle) return
            this.mobileLiveChatStyle = document.createElement('style')
            this.mobileLiveChatStyle.innerHTML = `#chat-widget-container {bottom: 50px !important;max-height: calc(100% - 50px) !important;}`
            document.head.appendChild(this.mobileLiveChatStyle)
        },
        removeLiveChatStyle() {
            if (!this.mobileLiveChatStyle) return
            this.mobileLiveChatStyle.remove()
            this.mobileLiveChatStyle = null
        },
        forceHideChat() {
            if (this.hideChatWidgetStyle) return
            this.hideChatWidgetStyle = document.createElement('style')
            this.hideChatWidgetStyle.innerHTML = `#chat-widget-container {visibility: hidden !important;}`
            document.head.appendChild(this.hideChatWidgetStyle)
        },
        undoHideChat() {
            if (!this.hideChatWidgetStyle) return
            this.hideChatWidgetStyle.remove()
            this.hideChatWidgetStyle = null
        },
        onVisibilityChanged(data) {
            switch (data.visibility) {
                case 'maximized':
                    this.removeLiveChatStyle()
                break;
                case 'minimized':
                    this.applyLiveChatStyle()
                break;
                case 'hidden':
                    this.removeLiveChatStyle()
                break;
            }
        },
        contactListDisplay() {
            const { locale, locales } = useI18n()

            if (this.data) {
                if (
                    this.data[locale.value]?.community_line_url ||
                    this.data[locale.value]?.community_whatsapp_url ||
                    this.data[locale.value]?.community_tele_url ||
                    this.data[locale.value]?.community_fb_url ||
                    this.data[locale.value]?.community_messenger_url ||
                    this.data[locale.value]?.community_instagram_url ||
                    this.data[locale.value]?.community_wechat_url
                ) {
                    return true
                } else {
                    return false
                }
            }
            return false
        },
        setContactcommunity() {
            const {$i18n} = useNuxtApp()
            const locale = $i18n.localeProperties.value.code
            if (this.data[locale]) {
                const obj = { ...this.data[locale] };
                const keepKeys = [
                    'community_fb_url',
                    'community_instagram_url',
                    'community_line_url',
                    'community_messenger_url',
                    'community_tele_url',
                    'community_wechat_url',
                    'community_whatsapp_url'
                ];
                for (const key in obj) {
                    if (!keepKeys.includes(key)) {
                        delete obj[key];
                    }
                    if (obj[key] === null || obj[key] === undefined || obj[key] === '') {
                        delete obj[key];
                    }
                }
                this.community = obj
            } else {
                this.community = {};
            }
        }
    }
})