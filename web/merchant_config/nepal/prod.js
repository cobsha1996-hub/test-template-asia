const runtimeConfig = {
    public: {
        TITLE: 'nepal',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d1ppu4caxbzwfy.cloudfront.net/',
        MENU_LIST_URL: 'https://d1ppu4caxbzwfy.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d1ppu4caxbzwfy.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d1ppu4caxbzwfy.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d1ppu4caxbzwfy.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d1ppu4caxbzwfy.cloudfront.net/',  // html for about-us, faq, etc
        SEO_JSON: 'https://d1ppu4caxbzwfy.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d1ppu4caxbzwfy.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d1ppu4caxbzwfy.cloudfront.net/oneSignalAppIdNew.json.gz',
        STATIC_ROOT: '/',
        MERCHANT: 'nepal',
        DEFAULT_LOCALE: 'ne-np',
        IS_INHOUSE: true,
        MAIN_DOMAIN: '', // for seo
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'esport', 'lottery', 'cockfight', 'instantwin', 'slot', 'cricket'],
        DOWNLOAD_URL_ANDROID: {
            np: "https://nepal-public.s3.ap-southeast-1.amazonaws.com/App/nepal.apk",
        },
        DOWNLOAD_URL_IOS: {
            np: "",
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO:"_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            np: "https://aff.w108.com/"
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
            np: ['npr108.com'],
        },
        FORCE_LOCALES_DOMAIN: {
            "en-np": ['npr108.com'],
        },
        PRELOAD: false,
        OTP_LENGTH: 4,
        IS_NORMAL_LOTTERY_PAGE: true
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,isoftgame.site,npr108.com,w108.com',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www,lite-npl,npl',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-2ZWZ879JWV'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: [
            {
                domain: 'npr108.com',
                trackers: {
                    google_site_verification: 'zj03PtLgXA0a6MNBas_2PyjNl8Ir_ANhBqB2PQCFd3g'
                }
            },
            {
                domain: 'w108.com',
                trackers: {
                    google_site_verification: 'zj03PtLgXA0a6MNBas_2PyjNl8Ir_ANhBqB2PQCFd3g'
                }
            },
        ]
    },
    // API_DOMAIN: 'https://api.nepal.com/',
    API_DOMAIN: 'https://api.31608572.online/',
    API_DOMAIN_V3: 'https://v3-api.31608572.online/v2/',
    API_VERSION:1,
    API_AUTHORIZATION_KEY: 'TjNwQUxDYTNpTjA6bmVwYWw=',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'N3pALCa3iN0',
    MERCHANT_OP_LINK: 'nepal',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    LOCALES: [
        {
            code: 'en-np',
            name: 'English',
            file: 'en.json',
            countryCode: 'np',
            currency: 'NPR',
            symbol: 'नेरू',
            isCountryDefault: true
        }, 
        {
            code: 'ne-np',
            name: 'Nepali',
            file: 'ne.json',
            countryCode: 'np',
            currency: 'NPR',
            symbol: 'नेरू',
        },
        {
            code: 'zh-np',
            name: '中文',
            file: 'zh.json',
            countryCode: 'np',
            currency: 'NPR',
            symbol: 'नेरू'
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
    extendPublicFolder: 'nepal',
    deposit: 2,
    authReg: 2,
    login: 2,
    register: 18,
    forgotPasswordModal: 2,
    home: 4,
    homeGameContainer: 2,
    homeGameContainerMobile: 3,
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
    footerMobile: 2,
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
        "name": "Nepal",
        "short_name": "nepal",
        "description": "Trusted Online Casino Thailand 2021 | Slots & Live Sports Betting",
        "theme_color": "#DC143C",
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
            "url": "",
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