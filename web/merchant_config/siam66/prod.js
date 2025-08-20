const runtimeConfig = {
    public: {
        TITLE: 'Siam66',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://dwn2gybwptolz.cloudfront.net/',
        MENU_LIST_URL: 'https://dwn2gybwptolz.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://dwn2gybwptolz.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://dwn2gybwptolz.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://dwn2gybwptolz.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://dwn2gybwptolz.cloudfront.net/',  // html for about-us, faq, etc
        SEO_JSON: 'https://dwn2gybwptolz.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://dwn2gybwptolz.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://dwn2gybwptolz.cloudfront.net/oneSignalAppIdNew.json.gz',
        LOGO_JSON: '/siam66/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'siam66',
        DEFAULT_LOCALE: 'en-th',
        IS_INHOUSE: true,
        MAIN_DOMAIN: 'https://www.siam66thai2.com', // for seo
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'esport', 'lottery', 'cockfight', 'instantwin', 'slot'],
        DOWNLOAD_URL_ANDROID: {
            th: "https://siam66-public.s3.ap-southeast-1.amazonaws.com/App/siam66.apk",
        },
        DOWNLOAD_URL_IOS: {
            th: "",
        },
        NO_INDEX_DOMAIN: ['siam66thaithb.com', 'siam66company.asia', 'siam66thaibank.com', 'siam66thailogin.com', 'siam66thaigame.asia', 's66fc.com', 's66cs.com', 'si66fc.com', 'si66cs.com'],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "_black",
        REFERRAL_THEME: "light",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            th: "https://aff.siam66th2.com/"
        },
        GAME_LICENSE: true,
        GAME_MENU_TYPE: 1,
        LIVE_CASINO_INHOUSE: true,
        GAME_CATEGORY_ICON: 'png',
        MENU_ICON_TYPE: "1",
        MENU_NAV_ICON_TYPE: "1",
        MENU_ACC_ICON_TYPE: "1",
        MENU_SIDE_ICON_TYPE: "1",
        MENU_GAME_ICON_TYPE: "1",
        PRESET_REFERRAL_CODE: [],
        SHARE_PREVIEW_IMG: {},
        LOCALES_DOMAIN: {
            th: ['siam66thai.vip', 'siam66thaithb.com', 'siam66company.asia', 'siam66thaibank.com', 'siam66thailogin.com', 'siam66thaigame.asia', 's66fc.com', 's66cs.com', 'si66fc.com', 'si66cs.com', 'siam66thb.com']
        },
        FORCE_LOCALES_DOMAIN: {
            "th-th": ['siam66thai.vip', 'siam66thaithb.com', 'siam66company.asia', 'siam66thaibank.com', 'siam66thailogin.com', 'siam66thaigame.asia', 's66fc.com', 's66cs.com', 'si66fc.com', 'si66cs.com', 'siam66thb.com']
        },
        PRELOAD: false,
        OTP_LENGTH: 4,
        IS_NORMAL_LOTTERY_PAGE: true,
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,siam66game.com,siam66login.com,siam66bank.com,siam66company.com,siam66thai2.com,s66th.com,siam66.com,siam66th.com,siam66thailand.com,siam66thb1.com,siam66th.net,siam66.co,siam66thai.co,siam66th1.com,siam66th2.com,siam66sms.com,siam66th3.com,siam66thai1.com,s66sky.net,66world.net,s66club.net,s66vip.net,siam66login.asia,siam66thailand.asia,s66login.asia,s66vip.asia,s66club.asia,s66group.asia,siam66thai.vip,siam66thaithb.com,siam66company.asia,siam66thaibank.com,siam66thailogin.com,siam66thaigame.asia,s66fc.com,s66cs.com,si66fc.com,si66cs.com,SIAM66THB.COM,siam66thb.com',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'new,test',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-NS89WLX6EK'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: [
            {
                domain: 'siam66thailand.com',
                trackers: {
                    gtag_id: "G-74SLYX7S4S",
                }
            }
        ]
    },
    // API_DOMAIN: 'https://api.siam66.com/',
    API_DOMAIN: 'https://api-siam66.ibs-168.com/',
    API_DOMAIN_V3: 'https://v3-api.siam66.com/v2/',
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'UGVTc2lhbTY2X0hhTE9IYTpJVUVjVypEQGRoODJ5Z2M=',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'SIAM22HaJZ',
    MERCHANT_OP_LINK: 'siam66',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    CRM_MERCHANT: 'siam66',
    CRM_AUTH_KEY: 'ceGI)$g9sQp7hKNzpu7kxpqI8&5gk)7R%nCO((G%',
    CRM_PROMO: 'https://rukoman.com/api/',
    CRM_NOTI: 'https://rukoman.com/api/trigger-action/callback',
    CRM_ONE_SIGNAL: 'https://wetector.com/api/',
    LOCALES: [
        {
            code: 'en-th',
            name: 'English',
            file: 'en.json',
            countryCode: 'th',
            currency: 'THB',
            symbol: '฿'
        }, {
            code: 'th-th',
            name: 'ไทย',
            file: 'th.json',
            countryCode: 'th',
            currency: 'THB',
            symbol: '฿',
            isCountryDefault: true
        }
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
    extendPublicFolder: 'siam66',
    deposit: 9,
    authReg: 2,
    login: '2_staging',
    register: 3,
    forgotPasswordModal: '2_staging',
    home: 4,
    homeGameContainer: 2,
    homeGameContainerMobile: 3,
    topbar: 10,
    menunav: 2,
    mobilesidebar: 1,
    gameContainerMobile: 1,
    gameContainer: 1,
    promotion: 1,
    app: 1,
    promoCenter: 2,
    agentBonus: 1,
    footer: 1,
    footerMobile: 2,
    announcement: 1,
    withdrawal: 5,
    luckySpin: 1,
    account: 1,
    referralUser: 1,
    gameMenu: 1,
    referral: 1,
}

const pwa = {
    manifest: {
        "name": "Siam66",
        "short_name": "Siam66",
        "description": "Trusted Online Casino Thailand 2021 | Slots & Live Sports Betting",
        "theme_color": "#fb5e16",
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
            "url": "https://www.siam66th2.com/manifest.webmanifest",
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