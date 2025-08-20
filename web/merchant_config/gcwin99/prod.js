const runtimeConfig = {
    public: {
        TITLE: 'Gcwin99',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d3b0a8pfwkm6hi.cloudfront.net/',
        MENU_LIST_URL: 'https://d3b0a8pfwkm6hi.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d3b0a8pfwkm6hi.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d3b0a8pfwkm6hi.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d3b0a8pfwkm6hi.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d3b0a8pfwkm6hi.cloudfront.net/',  // html for about-us, faq, etc
        SEO_JSON: 'https://d3b0a8pfwkm6hi.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d3b0a8pfwkm6hi.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d3b0a8pfwkm6hi.cloudfront.net/oneSignalAppIdNew.json.gz',
        LOGO_JSON: '/gcwin99/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'gcwin99',
        DEFAULT_LOCALE: 'th-th',
        IS_INHOUSE: true,
        MAIN_DOMAIN: 'https://www.gcwin99.bet', // for seo
        ALTERNATE_URL_DOMAIN: 'https://www.gcwin99.bet',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'esport', 'lottery', 'cockfight', 'instantwin', 'slot'],
        DOWNLOAD_URL_ANDROID: {
            th: "https://gcwin99-public.s3.ap-southeast-1.amazonaws.com/App/gcwin99.apk",
        },
        DOWNLOAD_URL_IOS: {
            th: "",
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_black",
        GAME_PROVIDER_LOGO: "_black",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "_black",
        REFERRAL_THEME: "light",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            th: "https://aff.gcwin99.com/",
        },
        GAME_LICENSE: true,
        GAME_MENU_TYPE: 2,
        LIVE_CASINO_INHOUSE: true,
        GAME_CATEGORY_ICON: 'png',
        MENU_ICON_TYPE: "1",
        MENU_NAV_ICON_TYPE: "1",
        MENU_ACC_ICON_TYPE: "1",
        MENU_SIDE_ICON_TYPE: "1",
        MENU_GAME_ICON_TYPE: "1",
        PRESET_REFERRAL_CODE: [],
        SHARE_PREVIEW_IMG: {},
        FORCE_LOCALES_DOMAIN: {
            "th-th": ['sawasdeeball.com', 'gcwin99app.com'],
        },
        PRELOAD: false,
        OTP_LENGTH: 4,
        IS_NORMAL_LOTTERY_PAGE: true,
        TRACKER: {
            pvt: [],
            pub: []
        },

    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,gcwin99.bet,gcwin99.com,ibs-168.com,gcwinth.com,gcwinthai.com,gcwin99th.com,gcwin99thailand.com,gcwin99thb.com,gc99thai.com,gcwin99bet.com,gc99vip.com,gc99thai1.com,gc99thai3.com,gc99live.com,sawasdeeball.com,gcwin99app.com,gcwin99.bet,gcwin999.com,gcwin99thai.org,gcwin99v4.com,gcwin99v5.com,gcwin99v6.com,gcwin99a.com,gcwin99b.com,gcwin99c.com,gcwin99v1.com,ibs-rnd.co',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'new,member-gcwin99,www',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-TXQVXHQ6B9'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: {
            q_pixel: 'p-h5fUTSM4tFd2-'
        },
        custom: []
    },
    API_DOMAIN: 'https://api-gcwin99.ibs-168.com/',
    API_DOMAIN_V3: 'https://v3-api.gcwin99.com/v2/',
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'YUlXMTIzX0djdzk6REVXVUMjKFVyMzl2dTkzaCk=',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'GCWIN99HaJZ',
    MERCHANT_OP_LINK: 'gcwin99',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    CRM_MERCHANT: 'gcwin',
    CRM_AUTH_KEY: 'Mj&@T)geM^.YLdZR!8Yjj4~s8eRRmBc-e5BraZR5',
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
    extendPublicFolder: 'gcwin99',
    deposit: 9,
    authReg: 2,
    login: '2_staging',
    register: 2,
    forgotPasswordModal: '2_staging',
    home: 3,
    homeGameContainer: 2,
    homeGameContainerMobile: 2,
    topbar: 10,
    menunav: 2,
    mobilesidebar: 1,
    gameContainerMobile: 2,
    gameContainer: 1,
    promotion: 1,
    app: 1,
    promoCenter: 2,
    agentBonus: 1,
    footer: 2,
    footerMobile: 1,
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
        "name": "Gcwin99",
        "short_name": "Gcwin99",
        "description": "Trusted Online Casino Thailand 2021 | Slots & Live Sports Betting",
        "theme_color": "#F9BB1F",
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
            "url": "https://new.gcwin99.com/manifest.webmanifest",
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