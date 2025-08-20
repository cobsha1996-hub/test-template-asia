const runtimeConfig = {
    public: {
        TITLE: "JayaBaji",
        ENV: "production",
        TMPL_TYPE: 0,
        VERSION: new Date().getTime(),
        PUBLIC_FE_BUCKET: "https://d3fdisvlu0sjzk.cloudfront.net/",
        MENU_LIST_URL: "https://d3fdisvlu0sjzk.cloudfront.net/backend/production/json/menu.json.gz",
        CONTACT_LIST_URL: "https://d3fdisvlu0sjzk.cloudfront.net/backend/production/livechat/livechat.json",
        BANNER_URL: "https://d3fdisvlu0sjzk.cloudfront.net/backend/production/banner/banner.json.gz",
        PARTNERSHIP_JSON: 'https://d3fdisvlu0sjzk.cloudfront.net/backend/production/cms/partnerships.json',
        INFO_URL: "https://d3fdisvlu0sjzk.cloudfront.net/",
        SEO_JSON: "https://d3fdisvlu0sjzk.cloudfront.net/backend/production/seo/seo.json",
        FOOTER_URL: 'https://d3fdisvlu0sjzk.cloudfront.net/backend/production/seo/seo_footer.json',
        ONESIGNAL_URL: 'https://d3fdisvlu0sjzk.cloudfront.net/oneSignalAppIdNew.json.gz',
        STATIC_ROOT: "/",
        MERCHANT: "jaya11",
        DEFAULT_LOCALE: "bn-bd",
        IS_INHOUSE: false,
        MAIN_DOMAIN: {
            bd: "https://www.jayabaji2.com",
            np: "https://www.jayabaji.net",
        },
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
            bd: "https://jaya11e-public.s3.ap-southeast-1.amazonaws.com/App/jayabaji2.apk",
            np: "https://jaya11e-public.s3.ap-southeast-1.amazonaws.com/App/jayabaji2.apk",
        },
        DOWNLOAD_URL_IOS: {
            bd: "",
            np: "",
        },
        NO_INDEX_DOMAIN: ["jaya11d.com", "jaya11e.com", "jaya11bd.online", "jaya11bd1.online", "jaya11bd2.online", "jaya11bd3.online", "jaya11bd4.online", "jaya11bd5.online", "jaya11bd6.online", "jaya11bd7.online", "jaya11bd8.online", "jaya11bd9.online", "jayabaji.xyz", "jayabaji.shop", "jayabd.xyz", "jayabd.site", "jayabjlive.site", "jayabaji.site", "jayabaji.store"],
        REGISTER_CURRENCY_LOCK: true, // true means mobile code will follow currency, see MerchantReg type 2
        PLAY_TECH_SCRIPT: 1,
        GAME_PROVIDER_MOBILE_LOGO: "_white",
        GAME_PROVIDER_LOGO: "",
        PROMO_PROVIDER_LOGO: "",
        VIP_PROVIDER_LOGO: "",
        FOOTER_PROVIDER_LOGO: "",
        AFFILIATE_URL: {
            bd: "https://aff.jaya11.net/",
            np: "https://aff.jaya11.net/",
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
        PRESET_REFERRAL_CODE: [
            {
                code: "800ab58505",
                domain: "jaya11a.com",
            },
            {
                code: "800ab58505",
                domain: "jaya11b.com",
            },
            {
                code: "800ab58505",
                domain: "jaya11c.com",
            },
        ],
        SHARE_PREVIEW_IMG: {},
        LOCALES_DOMAIN: {
            bd: ['jayabaji.xyz', 'jayabaji.shop', 'jayabd.xyz', 'jayabd.site', 'jayabjlive.site', 'joyabaji.net', 'jayabaji.site', 'jayabaji.me', 'jayabaji.life', 'jayabaji.com', 'jayabaji3.com', 'jayabaji2.com', 'jayabaji1.com', 'jaya11.net', 'jayabajibd.life', 'jayabaji.info', 'jayabaji.app', 'jayabaji.live', 'jayabaji.pro', 'jayabaji.io'],
            np: ['jayabaji.net', 'jayabaji.online', 'localhost:3000', 'jayabaji.store']
        },
        FORCE_LOCALES_DOMAIN: {
            "bn-bd": ['jayabaji.xyz', 'jayabaji.shop', 'jayabd.xyz', 'jayabd.site', 'jayabjlive.site', 'joyabaji.net', 'jayabaji.site', 'jayabaji.me', 'jayabaji.life', 'jayabaji.com', 'jayabaji3.com', 'jayabaji2.com', 'jayabaji1.com', 'jaya11.net', 'jayabajibd.life', 'jayabaji.info', 'jayabaji.app', 'jayabaji.live', 'jayabaji.pro', 'jayabaji.io'],
            "ne-np": ['jayabaji.net', 'jayabaji.online', 'localhost:3000', 'jayabaji.store']
        },
        OTP_LENGTH: 4,
        TRACKER: {
            pvt: [],
            pub: [
                {
                    domain: 'jaya11.net',
                    trackers: {
                        smart_look: "8410136b234ebf35ca1babff0135207b740b3f33"
                    }
                },
                {
                    domain: 'jayabaji.com',
                    trackers: {
                        smart_look: "8410136b234ebf35ca1babff0135207b740b3f33"
                    }
                },
                {
                    domain: 'jayabaji1.com',
                    trackers: {
                        smart_look: "8410136b234ebf35ca1babff0135207b740b3f33"
                    }
                },
                {
                    domain: 'jayabaji2.com',
                    trackers: {
                        smart_look: "8410136b234ebf35ca1babff0135207b740b3f33"
                    }
                },
                {
                    domain: 'jayabaji3.com',
                    trackers: {
                        smart_look: "8410136b234ebf35ca1babff0135207b740b3f33"
                    }
                },
                {
                    domain: 'jayabaji4.com',
                    trackers: {
                        smart_look: "8410136b234ebf35ca1babff0135207b740b3f33"
                    }
                },
                {
                    domain: 'jayabaji5.com',
                    trackers: {
                        smart_look: "8410136b234ebf35ca1babff0135207b740b3f33"
                    }
                },
                {
                    domain: 'jayabaji.online',
                    trackers: {
                        smart_look: "8410136b234ebf35ca1babff0135207b740b3f33"
                    }
                },
                {
                    domain: 'jayabaji.net',
                    trackers: {
                        smart_look: "8410136b234ebf35ca1babff0135207b740b3f33"
                    }
                },
                {
                    domain: 'jayabaji.me',
                    trackers: {
                        smart_look: "8410136b234ebf35ca1babff0135207b740b3f33"
                    }
                }, 
                {
                    domain: 'jayabaji.site',
                    trackers: {
                        smart_look: "8410136b234ebf35ca1babff0135207b740b3f33"
                    }
               },
            ]
        },
        ALLOWED_SMART_LOOK_CURRENCIES: ['NPR'],
        REMOVE_LINKPATH: true,
        REMOVE_ALTERNATE_EN: true,        
        REGISTER_PAGE: false,
        IS_NORMAL_LOTTERY_PAGE: true

    },
    // # main domain, if got more domains, can add with separated ',' (no space)
    DOMAINS: "localhost:3000,ibstest.site,jayabaji.io,jayabaji.co,jaya11.net,jaya11a.com,jaya11b.com,jaya11c.com,jaya11d.com,jaya11e.com,jaya11bd.online,jaya11bd1.online,jaya11bd2.online,jaya11bd3.online,jaya11bd4.online,jaya11bd5.online,jaya11bd6.online,jaya11bd7.online,jaya11bd8.online,jaya11bd9.online,jaya19.com,jy11.club,jy11.casino,jayabaji.net,joyabaji.net,jayabaji1.com,jayabaji2.com,jayabaji3.com,jayabaji4.com,jayabaji5.com,jayabaji.com,jayabaji.online,jayabaji.me,jayabaji.site,jayabaji.life,jayabaji.xyz,jayabaji.shop,jayabd.xyz,jayabd.site,jayabjlive.site,jayabaji.store,jayabajibd.life,jayabaji.info,jayabaji.app,jayabaji.live,jayabaji.pro",
    // # subdomains, add more with separated ',' (no space)
    SUBDOMAINS: "www,member-test-jaya11",
    PVT_TRACKERS: {
        apply_to_all: {
            gtag_id: 'G-24KNET5DX0'
        },
        custom: []
    },
    TRACKERS: {
        apply_to_all: null,
        custom: [
            {
                domain: 'jaya11.net',
                trackers: {
                    gtag_id: "G-PQ3BJLKJL9",
                    gtag_manager_id: 'GTM-WGGGLLRS',
                    fb_pixel: [
                        "389210133679785",
                        "660567532886544",
                        "282296440826256",
                    ],
                }
            }, {
                domain: 'jaya11a.com',
                trackers: {
                    gtag_id: "G-PQ3BJLKJL9",
                    gtag_manager_id: 'GTM-WGGGLLRS',
                    fb_pixel: [
                        "389210133679785",
                        "660567532886544",
                        "282296440826256",
                    ]
                }
            }, {
                domain: 'jaya11b.com',
                trackers: {
                    gtag_id: "G-PQ3BJLKJL9",
                    gtag_manager_id: 'GTM-WGGGLLRS',
                    fb_pixel: [
                        "389210133679785",
                        "660567532886544",
                        "282296440826256",
                    ]
                }
            }, {
                domain: 'jaya11c.com',
                trackers: {
                    gtag_id: "G-PQ3BJLKJL9",
                    gtag_manager_id: 'GTM-WGGGLLRS',
                    fb_pixel: [
                        "389210133679785",
                        "660567532886544",
                        "282296440826256",
                    ]
                }
            }, {
                domain: 'jaya11d.com',
                trackers: {
                    gtag_id: "G-PQ3BJLKJL9",
                    gtag_manager_id: ['GTM-WGGGLLRS', 'GTM-NNCP7PJN'],
                    fb_pixel: [
                        "389210133679785",
                        "1715568512281843",
                        "661899182734675",
                        "986698132401729",
                        "832694461926389",
                        "286854500392173",
                        "28895665818175",
                        "700187058740932",
                        "1099875554509154",
                        "693030422605254",
                        "1735223096992930",
                        "1499054004221907",
                        "1051752675969924",
                        "245596741711102",
                        "1439437213451128",
                        "3690523034606842",
                        "6932816136802305",
                        "1265535044837567",
                        "869454951338728",
                        "876342740878435",
                        "881338350114720",
                        "1231606064895629",
                        "870024944590591",
                        "282953221001230",
                        "740502980846042",
                        "879034343916909",
                        "742433867359208",
                        "3244089099068518",
                        "889725912700120",
                        "3252114855094260",
                        "2444649445923355",
                        "1878735665892281",
                        "745462293770897",
                        "916615100165782"
                    ]
                }
            }, {
                domain: 'jaya11e.com',
                trackers: {
                    gtag_id: "G-PQ3BJLKJL9",
                    gtag_manager_id: ['GTM-MP84P9LP', 'GTM-W563Z76S'],
                    fb_pixel: [
                        "389210133679785",
                        "660567532886544",
                        "661899182734675",
                        "282296440826256",
                        "1404549430414679"
                    ]
                }
            }, {
                domain: 'jaya11bd.online',
                trackers: {
                    gtag_manager_id: ['GTM-PWKBT6C3']
                }
            }, {
                domain: 'jaya11bd1.online',
                trackers: {
                    gtag_manager_id: ['GTM-TLFJK6KC']
                }
            }, {
                domain: 'jaya11bd2.online',
                trackers: {
                    gtag_manager_id: ['GTM-P8WFTNHW']
                }
            }, {
                domain: 'jaya11bd3.online',
                trackers: {
                    gtag_manager_id: ['GTM-P5Z832XJ']
                }
            }, {
                domain: 'jaya11bd4.online',
                trackers: {
                    gtag_manager_id: ['GTM-5JC2NHQ6'],
                    fb_pixel: [
                        "916615100165782",
                        "1761277461007215"
                    ]
                }
            }, {
                domain: 'jaya11bd5.online',
                trackers: {
                    gtag_manager_id: ['GTM-K47MQ49Z']
                }
            }, {
                domain: 'jaya11bd6.online',
                trackers: {
                    gtag_manager_id: ['GTM-PXGJB959']
                }
            }, {
                domain: 'jaya11bd7.online',
                trackers: {
                    gtag_manager_id: ['GTM-KJ4RWV27'],
                    fb_pixel: ["402736169080085"]
                }
            }, {
                domain: 'jaya11bd8.online',
                trackers: {
                    gtag_id: "G-VCVJ8DHV85",
                    gtag_manager_id: ['GTM-W85JFWBX'],
                    fb_pixel: [
                        "1041373493753741",
                        "331744792897560"
                    ]
                }
            }, {
                domain: 'jaya11bd9.online',
                trackers: {
                    gtag_manager_id: ['GTM-5NBLBB9Q', 'GTM-KQ8JSCQP'],
                    fb_pixel: [
                        "879034343916909",
                    ]
                }
            },
            {
                domain: 'jayabaji.com',
                trackers: {
                    gtag_manager_id: ['GTM-T6GN3LWJ'],
        
                }
            },
            {
                domain: 'jayabaji.co',
                trackers: {
                    gtag_manager_id: ['GTM-WBC8QSKT']
                }
            },
            {
                domain: 'jayabaji.io',
                trackers: {
                    gtag_manager_id: ['GTM-KFC6L4C4']
                }
            },
            {
                domain: 'jayabaji1.com',
                trackers: {
                    gtag_manager_id: ['GTM-NSDNGGSG', 'GTM-MLFLCHJS'],
                    fb_pixel: ['1678041459396749', "1714626482361415", "737293695202629", "210053468823635", "373153915554502", "693684729367597", "947669873651290", "977120420619236", "803325324662986"],
        
                }
            },
            {
                domain: 'jayabaji2.com',
                trackers: {
                   gtag_manager_id: ['GTM-NTGM3GHB'],
        
                }
            },
            {
                domain: 'jayabaji3.com',
                trackers: {
                    gtag_manager_id: ['GTM-MVLSCGM2'],
                }
            },
            {
                domain: 'jayabaji4.com',
                trackers: {
                    gtag_manager_id: ['GTM-WKS65RXK'],
        
                }
            },
            {
                domain: 'jayabaji5.com',
                trackers: {
                    gtag_manager_id: ['GTM-MQSDJPLM'],
                    fb_pixel: ['442551758582811', "1132388568085192", '1914763522331498'],
                }
            },
            {
                domain: 'jayabaji.online',
                trackers: {
                    facebook_domain_verification: ['h28g7xkry67fw55vxi81vxcbgk413g'],
                    gtag_id: "G-HBXWV2NKVN",
                    track_cep: true,
                    track_cid: {
                        enable: true,
                        track_url: "https://track.jayabaji.online"
                    },
                    gtag_manager_id: "GTM-W82VBC8R",
                },
            },
            {
                domain: 'jayabaji.net',
                trackers: {
                    gtag_id: "G-H9MY1BDM3Y",
                }
            },
            {
                domain: 'jy11.casino',
                trackers: {
                    gtag_id: "G-2XGJWN5ZQX",
                }
            },
            {
                domain: 'jaya19.com',
                trackers: {
                    gtag_id: "G-MYSEY1VHTX",
                }
            },
            {
                domain: 'jy11.club',
                trackers: {
                    gtag_id: "G-SNXT0SKKF5",
                }
            }, {
                domain: 'jayabaji.life',
                trackers: {
                    facebook_domain_verification: 'te96jk6d2pridlkrueoqbz868kuoc9',
                    gtag_manager_id: "GTM-WGS44NL6",
                    gtag_id: "G-EMWZ1YFEZ1",
                    fb_pixel: [
                        "3917973058431446",
                        "8006309222737016",
                        "1004621991294595",
                        "430822366392308"
                    ],
                    track_cid: {
                        enable: true,
                        track_url: "https://track.jayabaji.life"
                    },
                }
            }, {
                domain: 'jayabaji.me',
                trackers: {
                    gtag_id: "G-VT7QX17JWY",
                }
            }, {
                domain: 'jayabaji.site',
                trackers: {
                    gtag_id: "G-E4HSWLF4LD",
                }
            }, {
                domain: 'jayabaji.xyz',
                trackers: {
                    gtag_id: "G-QG9ND9Y951"
                }
            }, {
                domain: 'jayabaji.shop',
                trackers: {
                    gtag_id: "G-D06ZDMNDBN"
                }
            }, {
                domain: 'jayabd.xyz',
                trackers: {
                    gtag_id: "G-7KX5E0BXNW"
                }
            }, {
                domain: 'jayabd.site',
                trackers: {
                    gtag_id: "G-0BE6CGLGF5"
                }
            }, {
                domain: 'jayabjlive.site',
                trackers: {
                    gtag_id: "G-NFR71532QY"
                }
            },
        ],
    },
    API_DOMAIN: "https://api.jaya11.net/",
    API_DOMAIN_V3: 'https://v3-api.jayabaji.com/v2/',
    API_VERSION: 1,
    API_AUTHORIZATION_KEY: "SmFZYTExX1NJV1Vkc2NzOkRIKllARFliY3llZzJj",
    MERCHANT_ID: "1",
    MERCHANT_CODE: "jayaKYanG",
    MERCHANT_OP_LINK: "jaya11",
    SLACK_BOT_TOKEN: "xoxb-5088786056934-5536044388242-z6ZOGaZ4vIQGTj3QxJB4bkVb",
    SLACK_MESSAGE_CHANNEL: "C05FKBA96A2",
    SLACK_MESSAGE_CHANNEL_STAGE: "C061B5PAY5A",
    CRM_MERCHANT: 'jayabaji',
    CRM_AUTH_KEY: '7n#K!ij&)yBuoituisP+lI68rB#osrVRpS$RoEWu',
    CRM_PROMO: 'https://rukoman.com/api/',
    CRM_NOTI: 'https://rukoman.com/api/trigger-action/callback',
    CRM_ONE_SIGNAL: 'https://wetector.com/api/',
    LOCALES: [
        {
            code: "en-bd",
            name: "English",
            file: "en.json",
            countryCode: "bd",
            currency: "BDT",
            symbol: "৳"
        },
        {
            code: "bn-bd",
            name: "Bengali",
            file: "bn.json",
            countryCode: "bd",
            currency: "BDT",
            symbol: "৳",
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
            symbol: 'नेरू',
            isCountryDefault: true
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
    extendPublicFolder: "jaya11",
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
        name: "JAYABAJI",
        short_name: "JAYABAJI",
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
                url: "https://www.jayabaji2.com/manifest.webmanifest",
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
