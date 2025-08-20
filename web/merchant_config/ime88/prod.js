const runtimeConfig = {
    public: {
        TITLE: "Ime88",
        ENV: "production",
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: "https://d3ots7kla3lxq4.cloudfront.net/",
        MENU_LIST_URL: "https://d3ots7kla3lxq4.cloudfront.net/backend/production/json/menu.json.gz",
        CONTACT_LIST_URL: "https://d3ots7kla3lxq4.cloudfront.net/backend/production/livechat/livechat.json",
        BANNER_URL: "https://d3ots7kla3lxq4.cloudfront.net/backend/production/banner/banner.json.gz",
        PARTNERSHIP_JSON: 'https://d3ots7kla3lxq4.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: "https://d3ots7kla3lxq4.cloudfront.net/",
        SEO_JSON: "https://d3ots7kla3lxq4.cloudfront.net/backend/production/seo/seo.json",
        FOOTER_URL: 'https://d3ots7kla3lxq4.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d3ots7kla3lxq4.cloudfront.net/oneSignalAppIdNew.json.gz',
        LOGO_JSON: '/ime88/logo.json',
        STATIC_ROOT: "/",
        MERCHANT: "ime88",
        DEFAULT_LOCALE: "en-np",
        IS_INHOUSE: true,
        MAIN_DOMAIN: "https://www.ime88.com",
        ALTERNATE_URL_DOMAIN: "",
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: [
            "hot",
            "sport",
            "live",
            "slot",
            "card",
            "fish",
            "esport",
            "cockfight",
            "instantwin",
            "cricket"
        ],
        PRELOAD: true,
        DOWNLOAD_URL_ANDROID: {
            np: "https://ime88-public.s3.ap-south-1.amazonaws.com/App/Ime88.apk",
        },
        DOWNLOAD_URL_IOS: {
            np: "",
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        REGISTER_PAGE: false,
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "",
        VIP_PROVIDER_LOGO: "",
        REFERRAL_THEME: "light",
        FOOTER_PROVIDER_LOGO: "-black",
        MOBILE_HOME_PROVIDER_LOGO: "_black",
        AFFILIATE_URL: {
            np: "https://aff.ime88.com/",
        },
        GAME_LICENSE: true,
        GAME_MENU_TYPE: 1,
        LIVE_CASINO_INHOUSE: true,
        GAME_CATEGORY_ICON: "png",
        MENU_ICON_TYPE: "1",
        MENU_NAV_ICON_TYPE: "1",
        MENU_ACC_ICON_TYPE: "1",
        MENU_SIDE_ICON_TYPE: "1",
        MENU_GAME_ICON_TYPE: "1",
        PRESET_REFERRAL_CODE: [],
        SHARE_PREVIEW_IMG: {},
        FORCE_LOCALES_DOMAIN: {
            "ne-np": ['ime88.net', 'ime88.org', 'ime88.online'],
        },
        OTP_LENGTH: 4,
        TRACKER: {
            pvt: [],
            pub: [
                {
                    domain: 'ime88.com',
                    trackers: {
                        smart_look: "b7a2606a38b6b35fb681ab93dfe1f09426ce088f"
                    }
                },
                {
                    domain: 'ime88.net',
                    trackers: {
                        smart_look: "b7a2606a38b6b35fb681ab93dfe1f09426ce088f"
                    }
                },
                {
                    domain: 'ime88.org',
                    trackers: {
                        smart_look: "b7a2606a38b6b35fb681ab93dfe1f09426ce088f"
                    }
                }
            ]
        },
        IS_NORMAL_LOTTERY_PAGE: true
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: "localhost:3000,ime88.com,ime88.net,ime88.org,ime88.online",
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: "www",
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-XWZD1JC06J'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: [
            {
                domain: 'ime88.com',
                trackers: {
                    google_site_verification: 'zj03PtLgXA0a6MNBas_2PyjNl8Ir_ANhBqB2PQCFd3g',
                    gtag_manager_id: ['GTM-52LDMWVH'],
                }
            },
            {
                domain: 'ime88.net',
                trackers: {
                    google_site_verification: 'zj03PtLgXA0a6MNBas_2PyjNl8Ir_ANhBqB2PQCFd3g',

                }
            },
            {
                domain: 'ime88.org',
                trackers: {
                    gtag_manager_id: ['GTM-552GH2ZD'],
                    google_site_verification: 'zj03PtLgXA0a6MNBas_2PyjNl8Ir_ANhBqB2PQCFd3g',
                }
            },
             {
                domain: 'ime88.online',
                trackers: {
                    google_site_verification: 'zj03PtLgXA0a6MNBas_2PyjNl8Ir_ANhBqB2PQCFd3g',

                }
            },

        ]
    },
    API_DOMAIN: "https://api.6668889.online/",
    API_DOMAIN_V3: 'https://v3-api.6668889.online/v2/',
    API_VERSION:1,
    API_AUTHORIZATION_KEY: "aW1lODg6SGlpaWlJc01lODg=",
    MERCHANT_ID: "1",
    MERCHANT_CODE: "HiiiIsMe88",
    MERCHANT_OP_LINK: "ime88",
    SLACK_BOT_TOKEN: "xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb",
    SLACK_MESSAGE_CHANNEL: "C05FKBA96A2",
    SLACK_MESSAGE_CHANNEL_STAGE: "C061B5PAY5A",
    CRM_MERCHANT: 'ime88',
    CRM_AUTH_KEY: 'Wn)jRyMHZLtuvXUQJIo_(#ptx*jV)Tx9XKVmg=aM',
    CRM_PROMO: 'https://rukoman.com/api/',
    CRM_NOTI: 'https://rukoman.com/api/trigger-action/callback',
    CRM_ONE_SIGNAL: 'https://wetector.com/api/',
    LOCALES: [
        {
            code: 'en-np',
            name: 'English',
            file: 'en.json',
            countryCode: 'np',
            currency: 'NPR',
            symbol: 'नेरू'
        }, {
            code: 'ne-np',
            name: 'Nepali',
            file: 'ne.json',
            countryCode: 'np',
            currency: 'NPR',
            symbol: 'नेरू'
        }
    ],
};

const i18n = {
    legacy: false,
    locale: runtimeConfig.public.DEFAULT_LOCALE,
    defaultLocale: runtimeConfig.public.DEFAULT_LOCALE,
    fallbackLocale: runtimeConfig.public.DEFAULT_LOCALE,
    // rootRedirect: '',
    strategy: "prefix",
    detectBrowserLanguage: {
        fallbackLocale: runtimeConfig.public.DEFAULT_LOCALE,
    },
    lazy: true,
    langDir: "lang",
    locales: runtimeConfig.LOCALES,
    precompile: {
        strictMessage: false, // allow html in language json
        escapeHtml: false,
    },
};

const feTemplate = {
    extendPublicFolder: "ime88",
    deposit: 2,
    authReg: 8,
    login: 15,
    register: 27,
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
    footer: 4,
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
        name: "IME88",
        short_name: "IME88",
        description: "Online Casino",
        theme_color: "#006A4E",
        display: "standalone",
        icons: [
            {
                src: `${runtimeConfig.public.PUBLIC_FE_BUCKET}backend/production/member_site/192x192_favicon.png`,
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: `${runtimeConfig.public.PUBLIC_FE_BUCKET}backend/production/member_site/512x512_favicon.png`,
                sizes: "512x512",
                type: "image/png",
            },
        ],
        related_applications: [
            {
                platform: "webapp",
                url: "https://www.ime88.com/manifest.webmanifest",
            },
        ],
        version: "0.0.0.3",
    },
    workbox: {
        navigateFallback: "",
        globPatterns: [
            "**/*.{js,json,css,html,txt,svg,png,ico,webp,woff,woff2,ttf,eot,otf,wasm}",
        ],
    },
    selfDestroying: true, // setting to true will unregister pwa
};

export { i18n, runtimeConfig, feTemplate, pwa }
