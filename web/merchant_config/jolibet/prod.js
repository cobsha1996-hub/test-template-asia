
const runtimeConfig = {
    public: {
        TITLE: 'Jolibet',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d2rpay8ro986sw.cloudfront.net/',
        MENU_LIST_URL: 'https://d2rpay8ro986sw.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d2rpay8ro986sw.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d2rpay8ro986sw.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d2rpay8ro986sw.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d2rpay8ro986sw.cloudfront.net/',
        SEO_JSON: 'https://d2rpay8ro986sw.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d2rpay8ro986sw.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d2rpay8ro986sw.cloudfront.net/oneSignalAppIdNew.json.gz',
        LOGO_JSON: '/jolibet/logo.json',
        STATIC_ROOT: '/',
        MERCHANT: 'jolibet',
        DEFAULT_LOCALE: 'en-ph',
        IS_INHOUSE: true,
        MAIN_DOMAIN: '', // for seo
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'esport', 'cockfight', 'instantwin', 'slot', 'bingo'],
        DOWNLOAD_URL_ANDROID: {
            ph: "https://jolibet-public.s3.ap-southeast-1.amazonaws.com/App/Jolibet.apk",
        },
        DOWNLOAD_URL_IOS: {
            ph: "",
        },
        NO_INDEX_DOMAIN: ['jolibetph2.com', 'jolibet.info', 'jolibetph6.com', 'jolibetph7.com', 'jolibetph8.com'],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        REGISTER_PAGE: true,
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            ph: "https://aff.jolibetagent.com/",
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
        PRELOAD: false,
        OTP_LENGTH: 4,
        TRACKER: {
            pvt: [],
            pub: []
        },
        IS_NORMAL_LOTTERY_PAGE: true
        
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,jolifb1.com,jolifb2.com,jolifb3.com,jolibetapk.com,jolibet888.com,jolibet.com,jolibet1.com,jolibet.app,joli.bet,jolibet.live,jolibet.me,jolibet.net,jolibetph1.com,jolibetph2.com,jolibetph3.com,jolibetphp.com,joli-bet.com,jolibet.info,jolibetph4.com,jolibetph5.com,jolibetph6.com,jolibetph7.com,jolibetph8.com,jolibet.online,jolitiktok.com,joliopera.com,jolifb4.com,jolifb5.com,jolifb6.com,jolifb7.com,jolibet.shop',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'new,www',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-T4TRP5215Y'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: [
            {
                domain: 'jolibetphp.com',
                trackers: {
                    google_site_verification: 'jbQWF2Ho1RaYZomjlntvuXg8TfM0A7DZUGyLjHtPhi8',
                    gtag_id: 'G-SS62CERPNV',
                    fb_pixel: '1032611074524075',
                    gtag_manager_id: ['GTM-54JKW487']
                }
            }, {
                domain: 'joli-bet.com',
                trackers: {
                    google_site_verification: 'QkVsVor93dE6bRxtt4Ow0uG2WiKP1dHiJX48GgzLK_4',
                    gtag_id: 'G-F1TCQ4FG0P',
                    fb_pixel: '1506827786741963'
                }
            }, {
                domain: 'jolibet1.com',
                trackers: {
                    google_site_verification: 'z2UUwHeK8vwpBR6i55npUkOt5Y7ci29W5lqeiF2tYpw',
                    gtag_id: 'G-BEJ7NBQQ5M',
                    fb_pixel: '348534308094868',
                }
            }, {
                domain: 'jolibetph8.com',
                trackers: {
                    gtag_id: 'G-4VHNESH1ZT',
                    kayzen_api_key: '99f022cfbca4a0d8c35b42ebab70cc8d',
                }
            }, {
                domain: 'jolibetapk.com',
                trackers: {
                    fb_pixel: '920753106495477',
                }
            }, {
                domain: 'jolibetph5.com',
                trackers: {
                    hotjar_id: '4988786',
                }
            }, {
                domain: 'joliopera.com',
                trackers: {
                    opera_id: 'adv11362468154624',
                }
            }, {
                domain: 'jolifb5.com',
                trackers: {
                    floodlight: '14754952',
                    
                }
            }
        ]
    },
    API_DOMAIN: 'https://api.jolibetphp.com/',
    API_DOMAIN_V3: 'https://v3-api.jolibetphp.com/v2/',
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'am9saWJldF9TVUhDRElVVzojQComRGhjeWVoeWM=',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'JOLIBETHaXy',
    MERCHANT_OP_LINK: 'jolibet',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    CRM_MERCHANT: 'joli',
    CRM_MERCHANTV2: 'JOLIBET',
    CRM_AUTH_KEY: '8*ZwSaDQ:YPJy*hLg/d.vU8La8v5.jtj[)$rS@)m',
    CRM_IDENTIFIER_KEY: 'Sk9MSUJFVDpwcGNXS29WUTBENTQ5M2I4Z1pkRw==',
    CRM_PROMO: 'https://rukoman.com/api/',
    CRM_NOTI: 'https://rukoman.com/api/trigger-action/callback',
    CRM_ONE_SIGNAL: 'https://wetector.com/api/',
    CRM_ONE_SIGNALV2: 'https://ibs.acceleraonline.com/',
    CRM_CURRENCYV2: "PHP",
    LOCALES: [
        {
            code: 'en-ph',
            name: 'English',
            file: 'en.json',
            countryCode: 'ph',
            currency: 'PHP',
            symbol: '₱'
        }, {
            code: 'tl-ph',
            name: 'Tagalog',
            file: 'tl.json',
            countryCode: 'ph',
            currency: 'PHP',
            symbol: '₱',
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
    extendPublicFolder: 'jolibet',
    deposit: 2,
    authReg: 2,
    login: '2_staging',
    register: 11,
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
    withdrawal: 1,
    luckySpin: 1,
    account: 1,
    referralUser: 3,
    gameMenu: 1,
    referral: 3,
}

const pwa = {
    manifest: {
        "name": "Jolibet",
        "short_name": "Jolibet",
        "description": "Online Casino",
        "theme_color": "#000000",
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
            "url": "https://jolibet.com/manifest.webmanifest",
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