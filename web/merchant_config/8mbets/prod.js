const runtimeConfig = {
    public: {
        TITLE: '8mbets',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d2dam7h7y6zoda.cloudfront.net/',
        MENU_LIST_URL: 'https://d2dam7h7y6zoda.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d2dam7h7y6zoda.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d2dam7h7y6zoda.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d2dam7h7y6zoda.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d2dam7h7y6zoda.cloudfront.net/',
        SEO_JSON: 'https://d2dam7h7y6zoda.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d2dam7h7y6zoda.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d2dam7h7y6zoda.cloudfront.net/oneSignalAppIdNew.json.gz',
        STATIC_ROOT: '/',
        MERCHANT: '8mbets',
        DEFAULT_LOCALE: 'bn-bd',
        IS_INHOUSE: false,
        MAIN_DOMAIN: 'https://www.8mbets.co',
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'instantwin', 'slot', 'bingo', 'esport', 'cockfight', 'cricket', 'lottery'],
        DOWNLOAD_URL_ANDROID: {
            bd: "https://8mbets33-public.s3.ap-southeast-1.amazonaws.com/App/8mbets33.apk",
            np: "https://8mbets33-public.s3.ap-southeast-1.amazonaws.com/App/8mbets33.apk",
        },
        DOWNLOAD_URL_IOS: {
            bd: "",
            np: "",
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO:"_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            bd: "https://aff.8mbets.net/",
            np: "https://aff.8mbets.net/",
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
            bd: ['8mplay.net', '8mplays.com', '8mplay.world', '8mplay.live', '8mplay.games', '8mplay.bet', '8mplay.site', '8mplay.co', '8mplay.club', '8mplay.com'],
            np: ['9909.online', '8m.beer']
        },
        FORCE_LOCALES_DOMAIN: {
            "bn-bd": ['8mplay.net', '8mplays.com', '8mplay.world', '8mplay.live', '8mplay.games', '8mplay.bet', '8mplay.site', '8mplay.co', '8mplay.club', '8mplay.com'],
            "ne-np": ['9909.online', '8m.beer']
        },
        PRELOAD: false,
        OTP_LENGTH: 4,
        REGISTER_PAGE: false,
        IS_NORMAL_LOTTERY_PAGE:true
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,ibstest.site,8mbetsnp.co,8mbetsnp.online,8mbetsnp.com,8mbetsnp.fun,8mbetsnp.live,8mbetsnp.xyz,8mbetsnp.shop,8mbets.win,8mbets.casino,8mbets.international,8mbets.uk,8mbets33.asia,8mbets33.bet,8mbets33.vip,8mbets.mobi,8mbets.games,8mbets.com,8mbets.net,8mbets33.com,8mbets.info,8mbets.club,8mbets.live,8mbets.co,8mbets.online,8mbetsbdt.net,8mbetsbdt.com,8mbets33bdt.com,8mbetsbdt.info,8mbets1.com,8mbets2.com,8mbets3.com,8mbets4.com,8mbets5.com,8mbets6.com,8mbets7.com,8mbets8.com,8mbets9.com,8mbetsbd.com,8mbets.pro,8mbets.site,8mbets.one,8mbets.website,8mbets.life,8mbets.cash,8mbets.best,8mbets.fun,8mbets.tech,8mbets.group,8mbets.poker,8mbets.io,8mbets33.net,8mbets33.co,8mbetsnpr.net,8mbetsnpr.info,8mbetsnpr.com,8mbetsnpr.co,8mbetsnpr.services,8mbets.xyz,8mbets.vip,8mplay.net,8mplays.com,8mplay.world,8mplay.live,8mplay.games,8mplay.bet,8mplay.site,8mplay.co,8mplay.club,8mplay.com,8mplay.in,8mplay.io,9909.online,8m.beer',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'new,member-8mbets',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-RHKEFYTCEB'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: {
            gtag_manager_id: 'GTM-MJ9XWGXV'
        },
        custom: [
            {
                domain: '8mbets2.com',
                trackers: {
                    fb_pixel: [
                        "2495849780612352"
                    ]
                }
            }, {
                domain: '8mbets3.com',
                trackers: {
                    fb_pixel: [
                        "907908631120197",
                        "24989240514024527"
                    ]
                }
            }, {
                domain: '8mbets.net',
                trackers: {
                    gtag_manager_id: ['GTM-T668SCJN'],
                }
            },
        ]
    },
    API_DOMAIN: 'https://api.8mbets.net/',
    API_DOMAIN_V3: "https://v3-api.8mbets.net/v2/",
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: 'RG9Ob3RIQWNrTWVfOG1iZXRzMzM6SVVFYzBld2MzOWgwMkAyI0A=',
    MERCHANT_ID: '1',
    MERCHANT_CODE: '8mbets33Hyay',
    MERCHANT_OP_LINK: '8mbets33',
    SLACK_BOT_TOKEN: 'xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb',
    SLACK_MESSAGE_CHANNEL: 'C05FKBA96A2',
    SLACK_MESSAGE_CHANNEL_STAGE: 'C061B5PAY5A',
    LOCALES: [
        {
            code: 'en-bd',
            name: 'English',
            file: 'en.json',
            countryCode: 'bd',
            currency: 'BDT',
            symbol: '৳'
        }, {
            code: 'bn-bd',
            name: 'Bengali',
            file: 'bn.json',
            countryCode: 'bd',
            currency: 'BDT',
            symbol: '৳',
            isCountryDefault: true
        }, {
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
    extendPublicFolder: '8mbets',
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
    withdrawal : 1,
    luckySpin : 1,
    account: 1,
    referralUser: 1,
    gameMenu: 1,
    referral: 1,
}

const pwa = {
    manifest: {
        "name": "8MBets",
        "short_name": "8MBets",
        "description": "Online Casino",
        "theme_color": "#FEB909",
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
            "url": "https://www.8mbets.co/manifest.webmanifest",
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