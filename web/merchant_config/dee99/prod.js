const runtimeConfig = {
    public: {
        TITLE: 'Dee99',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d2j1vs5e3pafzn.cloudfront.net/',
        MENU_LIST_URL: 'https://d2j1vs5e3pafzn.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d2j1vs5e3pafzn.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d2j1vs5e3pafzn.cloudfront.net/backend/production/banner/banner.json.gz',
        INFO_URL: 'https://d2j1vs5e3pafzn.cloudfront.net/',
        SEO_JSON: 'https://d2j1vs5e3pafzn.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d2j1vs5e3pafzn.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d2j1vs5e3pafzn.cloudfront.net/oneSignalAppIdNew.json.gz',
        LOGO_JSON: '/dee99/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'dee99',
        DEFAULT_LOCALE: 'en-th',
        IS_INHOUSE: false,
        MAIN_DOMAIN: 'https://www.dee998.com', // for seo
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'instantwin', 'slot', 'cockfight'],
        DOWNLOAD_URL_ANDROID: {
            th: "https://t99-public.s3.ap-southeast-1.amazonaws.com/App/t99.apk",
        },
        DOWNLOAD_URL_IOS: {
            th: "",
        },
        NO_INDEX_DOMAIN: ['t99gaming.net','dee9999.com','t99gaming.co','t99gaming.org','dee99.org','dee99.vip','dee99.club','dee9th.com','dee999th.com','dee99th.org','dee9th9.com','dee9th.co','dee9thai.com'],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO:"_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            th: "https://aff.dee99.com/",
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
        FORCE_LOCALES_DOMAIN: {
            "th-th": ['dee99d.com','dee111.com','dee99.co','dee99.io','dee999.vip', 'dee99dee.com', 'd99dee.com', 'd99ee.com', 'de99e.com', 'd99x.com', 'dee99.one', 'd99gx.com', 'de99ee.com', 'dee998.com', 'd99x.com', 'd99gx.com', 'de99ee.com'],
        },
        PRELOAD: false,
        OTP_LENGTH: 4,
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,dee99v1.com,dee99.io,dee99.co,dee999.vip,dee998.com,dee99d.com,dee111.com,dee999.org,dee99.com,t99gaming.net,dee9999.com,t99gaming.co,t99gaming.org,dee99.org,dee99.net,dee99.vip,dee99.club,dee9th.com,dee999th.com,dee99th.org,dee9th9.com,dee9th.co,dee9thai.com,dee999.net,dee9.net,dee99dee.com,d99dee.com,d99ee.com,de99e.com,d99x.com,dee99.one,d99gx.com,de99ee.com,d99x.com,d99gx.com,de99ee.com',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'new,test',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-D72ZKK5F1D'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: {
            gtag_manager_id: 'GTM-NTB4G93N'
        },
        custom: []
    },
    // API_DOMAIN: 'https://api.siam66.com/',
    API_DOMAIN: 'https://api.dee998.com/',
    API_AUTHORIZATION_KEY: 'c1NJaVQ5OV9IQUtkamM6VUBII0QqMmg4Y2gyKkBE',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'T99Hyay',
    MERCHANT_OP_LINK: 't99',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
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
    extendPublicFolder: 'dee99',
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
    mobilesidebar: 1,
    gameContainerMobile: 1,
    gameContainer: 1,
    promotion: 1,
    app: 1,
    promoCenter: 2,
    agentBonus: 1,
    footer: 1,
    footerMobile: 1,
    announcement: 1,
    withdrawal : 1,
    luckySpin : 1,
    account: 1,
    referralUser: 1,
    gameMenu: 1,
    referral: 1,
}

const pwa = {
    manifest: {
        "name": "Dee99",
        "short_name": "Dee99",
        "description": "Online Casino",
        "theme_color": "#0B6ADA",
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
            "url": "https://dee99.com/manifest.webmanifest",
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