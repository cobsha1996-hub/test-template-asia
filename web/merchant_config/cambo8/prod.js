const runtimeConfig = {
    public: {
        TITLE: 'cambo8',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://dd038sx0f47wp.cloudfront.net/',
        MENU_LIST_URL: 'https://dd038sx0f47wp.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://dd038sx0f47wp.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://dd038sx0f47wp.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://dd038sx0f47wp.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://dd038sx0f47wp.cloudfront.net/',
        SEO_JSON: 'https://dd038sx0f47wp.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://dd038sx0f47wp.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://dd038sx0f47wp.cloudfront.net/oneSignalAppIdNew.json.gz',
        LOGO_JSON: '/cambo8/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'cambo8',
        DEFAULT_LOCALE: 'km-kh',
        IS_INHOUSE: false,
        MAIN_DOMAIN: '', // for seo
        ALTERNATE_URL_DOMAIN: 'https://www.cambo8.net',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'slot', 'bingo', 'esport', 'cockfight', 'instantwin', 'cricket', 'egames', 'lottery'],
        DOWNLOAD_URL_ANDROID: {
            kh: "https://cambo8-public.s3.ap-southeast-1.amazonaws.com/App/cambo8.apk",
            my: "https://cambo8-public.s3.ap-southeast-1.amazonaws.com/App/cambo8.apk",
        },
        DOWNLOAD_URL_IOS: {
            kh: "",
            my: "",
        },
        NO_INDEX_DOMAIN: ['cambo8.asia'],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "",
        VIP_PROVIDER_LOGO: "",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            kh: "https://aff.bkcambo8.com/",
            my: "https://aff.bkcambo8.com/",
        },
        GAME_LICENSE: true,
        GAME_MENU_TYPE: 1,
        LIVE_CASINO_INHOUSE: false,
        GAME_CATEGORY_ICON: 'png',
        MENU_ICON_TYPE: "1",
        MENU_NAV_ICON_TYPE: "1",
        MENU_ACC_ICON_TYPE: "1",
        MENU_SIDE_ICON_TYPE: "1",
        MENU_GAME_ICON_TYPE: "1",
        PRESET_REFERRAL_CODE: [],
        SHARE_PREVIEW_IMG: {},
        LOCALES_DOMAIN: {
            sg: ['cambo8s.com', 'cambo8sg.live', 'cambo8sg.com', 'cambo8sg.site', 'cambo8sg.co', 'cambo8sg.vip']
        },
        FORCE_LOCALES_DOMAIN: {
            "en-sg": ['cambo8.net'],
        },
        PRELOAD: false,
        OTP_LENGTH: 4,
        IS_NORMAL_LOTTERY_PAGE: true
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,cambo8.net,cambo8.co,cambo-8.com,cambo8.asia,cambo8.info,cambo8.vip,cambo8sg.com,cambo8sg.site,cambo8.site,cambo8s.com,cambo8sg.co,cambo8sg.live,cambo8sg.vip,cambo8.live,cambo8.pro,cambo8.life,cambo8.fun,cambo8bk.com,cambo8bk.co,cambo8bk.net,bkcambo8.com,bkcambo8.vip,bkcambo8.me,cambo8bk.me,c8666.site,c8666.xyz,c8666.live',
    // # subdomains, add more with separated ',' (no space) 
    SUBDOMAINS: 'www,test',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-N81W4N5KLL'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: [{
            domain: 'cambo8s.com',
            trackers: {
                gtag_id: 'G-HS9W7QNL1Q',
            }
        }, {
            domain: 'cambo8sg.live',
            trackers: {
                gtag_id: 'G-HS9W7QNL1Q',
            }
        }, {
            domain: 'cambo8sg.com',
            trackers: {
                gtag_id: 'G-HS9W7QNL1Q',
            }
        }, {
            domain: 'cambo8sg.site',
            trackers: {
                gtag_id: 'G-HS9W7QNL1Q',
            }
        }, {
            domain: 'cambo8sg.co',
            trackers: {
                gtag_id: 'G-HS9W7QNL1Q',
            }
        }, {
            domain: 'cambo8sg.vip',
            trackers: {
                gtag_id: 'G-HS9W7QNL1Q',
            }
        }]
    },
    API_DOMAIN: 'https://api.cambo8.asia/',
    API_DOMAIN_V3: "https://v3-api.cambo8.asia/v2/",
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'SGl0VUFzc0NhTUJvODpJVUVjIyplMjdmN0AyI0A=',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'cambo8Ch@1',
    MERCHANT_OP_LINK: 'cambo8',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    LOCALES: [
        {
            code: 'en-kh',
            name: 'English',
            file: 'en.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$'
        }, {
            code: 'zh-kh',
            name: '中文',
            file: 'zh.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$'
        }, {
            code: 'km-kh',
            name: 'Khmer',
            file: 'km.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$',
            isCountryDefault: true
        }, {
            code: 'th-kh',
            name: 'ไทย',
            file: 'th.json',
            countryCode: 'kh',
            currency: 'USD',
            symbol: '$'
        }, {
            code: 'en-my',
            name: 'English',
            file: 'en.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM'
        }, {
            code: 'ms-my',
            name: 'Bahasa Melayu',
            file: 'ms.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM',
            isCountryDefault: true
        }, {
            code: 'zh-my',
            name: '中文',
            file: 'zh.json',
            countryCode: 'my',
            currency: 'MYR',
            symbol: 'RM'
        },
    ]
}

const i18n = {
    legacy: false,
    locale: runtimeConfig.public.DEFAULT_LOCALE,
    defaultLocale: runtimeConfig.public.DEFAULT_LOCALE,
    fallbackLocale: runtimeConfig.public.DEFAULT_LOCALE,
    // rootRedirect: '',
    strategy: 'prefix',
    detectBrowserLanguage: {
        fallbackLocale: runtimeConfig.public.DEFAULT_LOCALE
    },
    lazy: true,
    langDir: 'lang',
    locales: runtimeConfig.LOCALES,
    precompile: {
        strictMessage: false, // allow html in language json
        escapeHtml: false
    }
}

const feTemplate = {
    extendPublicFolder: 'cambo8',
    deposit: 2,
    authReg: 2,
    login: '2_staging',
    register: 2,
    forgotPasswordModal: '2_staging',
    home: 2,
    homeGameContainer: 2,
    homeGameContainerMobile: 1,
    topbar: 3,
    menunav: 2,
    mobilesidebar: 2,
    gameContainerMobile: 1,
    gameContainer: 1,
    promotion: 1,
    app: 1,
    promoCenter: 2,
    agentBonus: 1,
    footer: 1,
    footerMobile: 1,
    announcement: 1,
    withdrawal: 1,
    luckySpin: 1,
    account: 1,
    referralUser: 1,
    gameMenu: 1,
    referral: 1,
}

const pwa = {
    manifest: {
        "name": "cambo8",
        "short_name": "cambo8",
        "description": "Online Casino",
        "theme_color": "#E00025",
        "display": "standalone",
        "icons": [
            {
                "src": `${runtimeConfig.public.PUBLIC_FE_BUCKET}backend/production/member_site/192x192_favicon.png`,
                "sizes": "192x192",
                "type": "image/png"
            }, {
                "src": `${runtimeConfig.public.PUBLIC_FE_BUCKET}backend/production/member_site/512x512_favicon.png`,
                "sizes": "512x512",
                "type": "image/png"
            }
        ],
        "related_applications": [{
            "platform": "webapp",
            "url": "https://cambo8.com/manifest.webmanifest",
        }],
        "version": "0.0.0.3"
    },
    workbox: {
        navigateFallback: '',
        globPatterns: ['**/*.{js,json,css,html,txt,svg,png,ico,webp,woff,woff2,ttf,eot,otf,wasm}'],
        runtimeCaching: [
            {
                urlPattern: '/*',
                handler: 'NetworkFirst',
                method: 'GET',
                strategyOptions: {
                    cacheName: 'my-cache',
                    expiration: {
                        maxEntries: 100,
                        maxAgeSeconds: 60 * 60 * 24 * 7 // 1 week
                    }
                }
            }
        ],
    },
    selfDestroying: true // setting to true will unregister pwa
}

export { i18n, runtimeConfig, feTemplate, pwa }