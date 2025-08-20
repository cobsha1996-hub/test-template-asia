const runtimeConfig = {
    public: {
        TITLE: 'Mamubet',
        ENV: 'production',
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: 'https://d21c9tt9j6z4l4.cloudfront.net/',
        MENU_LIST_URL: 'https://d21c9tt9j6z4l4.cloudfront.net/backend/production/json/menu.json.gz',
        CONTACT_LIST_URL: 'https://d21c9tt9j6z4l4.cloudfront.net/backend/production/livechat/livechat.json',
        BANNER_URL: 'https://d21c9tt9j6z4l4.cloudfront.net/backend/production/banner/banner.json.gz',
        PARTNERSHIP_JSON: 'https://d21c9tt9j6z4l4.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: 'https://d21c9tt9j6z4l4.cloudfront.net/',  // html for about-us, faq, etc
        SEO_JSON: 'https://d21c9tt9j6z4l4.cloudfront.net/backend/production/seo/seo.json',
        FOOTER_URL: 'https://d21c9tt9j6z4l4.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d21c9tt9j6z4l4.cloudfront.net/oneSignalAppIdNew.json.gz',
        STATIC_ROOT: '/',
        MERCHANT: 'mamubaji',
        DEFAULT_LOCALE: 'bn-bd',
        IS_INHOUSE: false,
        MAIN_DOMAIN: 'https://www.mamubaji5.com', // for seo
        ALTERNATE_URL_DOMAIN: '',
        ASSET_VERSION: "7", // game image version
        AUTH_MOBILE_CHECK: false, //used to check mobileno when login, see MerchantLogin type 2
        PLAY_IN_IFRAME: true, // if set to true, open game in iframe instead of new tab
        PLAY_IN_WINDOW_PROVIDER_LIST: ['PlayTech', 'PlayTech-SLOT', 'PlayTech-LIVE', 'HUAYDRAGON', 'LALIKA', 'BETSWIZ88', 'M8', 'YEEBET', '918KISSH5', 'ACE333H5', 'GW99H5', '9WICKETS', 'AVIATRIX'],
        GAME_CATEGORY_LIST: ['hot', 'sport', 'live', 'card', 'fish', 'esport', 'lottery', 'cockfight', 'instantwin', 'slot', 'cricket'],
        DOWNLOAD_URL_ANDROID: {
            bd: "https://mamubaji-public.s3.ap-southeast-1.amazonaws.com/App/mamubaji.apk",
        },
        DOWNLOAD_URL_IOS: {
            bd: "",
        },
        NO_INDEX_DOMAIN: [],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO:"_black",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "_black",
        VIP_PROVIDER_LOGO: "_black",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            bd: "https://aff.mamubaji1.com/",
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
            "bn-bd": ['mamubaji.life', 'mamubaji.uk', 'mamubaji.social', 'mamubaji.best']
        },
        PRELOAD: false,
        OTP_LENGTH: 4,
        REGISTER_PAGE: false,
        TRACKER: {
            pvt: [],
            pub: [
                {
                    domain: 'mamubaji.co',
                    trackers: {
                        one_signal: {appId: "6b2922de-71d6-49db-81cd-bc7506d8d119"}
                    }
                },          
            ]
        }, 
        IS_NORMAL_LOTTERY_PAGE: true
        
    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: 'localhost:3000,mamubaji.life,mamubaji.uk,mamubaji.social,mamubaji.best,mamubaji.co,mamubaji0.com,mamubaji1.com,mamubaji2.com,mamubaji3.com,mamubaji4.com,mamubaji5.com,mamubaji6.com,mamubaji7.com,mamubaji8.com,mamubaji9.com,mamubajibd.com,mamubaji.asia,mamubaji.pro,mamubaji.fun,mamubaji.net,mamubaji.site,mamubaji.tech,mamubaji.poker,mamubaji.games,mamubaji.international,mamubet.fun,mamubet.online,mamubet.co,mamubet.club,mamubet.live,mamubet.casino,mamubet.info,mamubet.vip,mamubet.services,mamubat.com,mamubet.com,mamubet.net,mamubet.in,mamubet.io',
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: 'www,test',
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-PT72BH9WDG'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: [
            {
                domain: 'mamubaji.co',
                trackers: {
                    gtag_id: "G-2MBXEPFNPN",
                }
            }, {
                domain: 'mamubaji0.com',
                trackers: {
                    gtag_id: "G-2MBXEPFNPN"
                }
            }, {
                domain: 'mamubaji1.com',
                trackers: {
                    gtag_id: "G-2MBXEPFNPN",
                    fb_pixel: [
                      "375313485087136"
                    ]
                }
            },  {
                domain: 'mamubaji2.com',
                trackers: {
                    gtag_id: "G-2MBXEPFNPN"
                }
            }, {
                domain: 'mamubaji3.com',
                trackers: {
                    gtag_id: "G-2MBXEPFNPN"
                }
            }, {
                domain: 'mamubaji4.com',
                trackers: {
                    gtag_id: "G-2MBXEPFNPN"
                }
            }, {
                domain: 'mamubaji5.com',
                trackers: {
                    gtag_id: "G-2MBXEPFNPN",
                    google_site_verification: '1aIXJcUTozWN6CkchjOcE3HLiTiduj1NGJK_cr_-8_M'
                }
            }, {
                domain: 'mamubaji6.com',
                trackers: {
                    gtag_id: "G-2MBXEPFNPN"
                }
            }, {
                domain: 'mamubaji7.com',
                trackers: {
                    gtag_id: "G-2MBXEPFNPN"
                }
            }, {
                domain: 'mamubaji8.com',
                trackers: {
                    gtag_id: "G-2MBXEPFNPN"
                }
            }, {
                domain: 'mamubaji9.com',
                trackers: {
                    gtag_manager_id: 'GTM-N7DZTB6H'
                }
            }
        ]
    },
    API_DOMAIN: 'https://api.mamubaji.co/',
    API_DOMAIN_V3: 'https://v3-api.mamubaji.co/v2/',
    API_VERSION:1,
    API_AUTHORIZATION_KEY: 'U1VIQ0RJVVdfTWFNVUJhamk6SVVFSVVETklVMmVmMjEyM2UjQA==',
    MERCHANT_ID: '1',
    MERCHANT_CODE: 'maK@1LunJ1',
    MERCHANT_OP_LINK: 'mamubaji',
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
    extendPublicFolder: 'mamubaji',
    deposit: 2,
    authReg: 8, 
    login: 15, 
    register: 27, 
    forgotPasswordModal: '2_staging',
    home: 3,
    homeGameContainer: 2,
    homeGameContainerMobile: 2,
    topbar: 3,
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
    withdrawal : 1,
    luckySpin : 1,
    account: 1,
    referralUser: 1,
    gameMenu: 1,
    referral: 1,
}

const pwa = {
    manifest: {
        "name": "Mamubaji",
        "short_name": "Mamubaji",
        "description": "Trusted Online Casino Thailand 2021 | Slots & Live Sports Betting",
        "theme_color": "#F9BB1F",
        "display": "standalone",
        "icons": [
            {
                "src": `${runtimeConfig.public.PUBLIC_FE_BUCKET}backend/production/member_site/192x192_favicon.png?v=1`,
                "sizes": "192x192",
                "type": "image/png"
            }, {
                "src": `${runtimeConfig.public.PUBLIC_FE_BUCKET}backend/production/member_site/512x512_favicon.png?v=1`,
                "sizes": "512x512",
                "type": "image/png"
            }
        ],
        "related_applications": [{
            "platform": "webapp",
            "url": "https://www.mamubaji5.com/manifest.webmanifest",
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