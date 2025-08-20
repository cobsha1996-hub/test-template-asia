import {_get, _post, _put, _delete} from '../helper/call'
import {decode, encode, notifySlack, randomKey, socialAuthFailerNotify, allowCrossSiteCookie} from '../helper/utils'
const config = useRuntimeConfig()
const FR8298_2 = config.public.ENV != 'production'

const newPaymentMerchants = ['jolibet']
const routes = {
    index:{
        async auth(event) {
            const res = await _post('index/auth', event, ['password'])
            if (res.status) {
                res.data.utk = randomKey(32);
                setCookie(event, 'user', encode(JSON.stringify(res.data)), {
                    httpOnly: true,
                    ...(allowCrossSiteCookie(event) && {
                        sameSite: 'none',
                        secure: true,
                        partitioned: true
                    })
                })
                delete res.data.token
            }
            return res
        },
        async googleRedirectURI(event) {
            const res = await _post('auth/google/redirect', event)
            return res
        },
        async getSocialRedirectURL(event) {
            const res = await _post(FR8298_2 ? 'social/redirect-url' : 'auth/google/redirect', event)
            return res
        },
        async requestTelegramNumber(event) {
            const res = await _post('telegram/request-phone', event)
            return res
        },
        async getSocialUser(event) {
            const res = await _post(FR8298_2 ? 'social/validate' : 'auth/google', event)
            const body = await readBody(event) || {}
            if (body.login){
                if (res.status) {
                    res.data.utk = randomKey(32)
                    setCookie(event, 'user', encode(JSON.stringify(res.data)), {
                        httpOnly: true,
                        ...(allowCrossSiteCookie(event) && {
                            sameSite: 'none',
                            secure: true
                        })
                    })
                    delete res.data.token
                }
            }
            return res
        },
        'get-contact-setting'(event) {
            return _post('contact-setting/get-contact-setting', event)//done in sheet
        },
        async logout(event) {
            try {
                await _post('index/logout', event)
                deleteCookie(event, 'user')
            }
            catch(err) {
            }
            finally {
                return {
                    status: true
                }
            }
        }
    },
    slack: {
        async 'notify'(event) {
            const config = useRuntimeConfig()
            const body = await readBody(event) || {}
            notifySlack(`SERVER ERROR\nProject: ${config.public.TITLE}\nENV: ${config.public.ENV}\nUID:${body.uid}\n*MODULE: ${body.module}*\nMessage: ${body.message}`, true)
            return {
                status: true
            }
        },
        async 'social-auth-notify'(event) {
            const config = useRuntimeConfig()
            const body = await readBody(event) || {}
            socialAuthFailerNotify(body, true)
            return {
                status: true
            }
        },
    },
    register: {
        'new-confirm'(event) {
            return _post('register/new-confirm', event, ['confirm_new_password', 'new_password'])// done on sheet
        },
        'verify'(event) {
            return _post('user/verify', event, ['new_password', 'confirm_new_password'])// done on sheet
        },
        'get-regsier-setting'(event) {
            return _post('user/get-register-setting-multi', event)  // done on sheet
        },
        'confirm'(event) {
            return _post('register/confirm', event, ['new_password', 'confirm_new_password'])// done on sheet
        },
        'check-user-bank'(event) {
            return _post('register/check-user-bank-acc', event)// done on sheet
        },
        'check-username'(event) {
            return _post('register/check-username', event)// done on sheet
        },
        'social-setting'(event) {
            return _post('cms/account-access-settings', event)
        },
    },
    user: {
        'block-announcement'(event) {
            return _post('user/block-announcement', event)// done on sheet
        },
        'verify-otp'(event) {
            return _post('user/verify-otp', event)// done on sheet
        },
        'get-bet-history'(event) {
            return _post('user/get-bet-history', event)// done on sheet
        },
        'get-bet-provider'(event) {
            return _post('user/get-bet-provider', event)// done on sheet
        },
        'get-bet-history-asian-template'(event) {
            event.context.api_version = 1;
            return _post('user/get-bet-history-asian-template', event)// done on sheet
        },
        'id-info'(event) {
            return _post('user/id-info', event)// done on sheet
        },
        'upload-id'(event) {
            return _post('user/upload-id', event)// done on sheet
        },
        'get-quick-register-setting'(event) {
            return _post('user/get-quick-register-setting', event)// done on sheet
        },
        'get-bank-list'(event) {
            return _post('user/get-bank-list', event)// done on sheet
        },
        'get-country-list'(event){
            return _post('user/get-country-list', event)// done on sheet
        },
        'request-register-tac'(event) {
            return _post('user/request-register-tac', event)// done on sheet
        },
        'get-bal'(event) {
            return _post('user/get-bal', event)// done on sheet
        },
        'get-overall-balance'(event) {
            return _post('user/get-overall-balance', event)// done on sheet
        },
        'add-multiple-bank'(event) {
            return _post('user/add-multiple-bank', event)// done on sheet
        },
        'add-crypto-withdraw-address'(event) {
            return _post('user/add-crypto-withdraw-address', event)// done on sheet
        },
        'get-user-bank-detail-new'(event) {
            return _post('user/get-user-bank-detail-new', event)// done on sheet
        },
        'get-user-bank-list'(event) {
            return _post('user/get-user-bank-list', event)// done on sheet
        },
        'update-user-password'(event) {
            return _post('user/update-user-password', event, ['current_password', 'new_password', 'confirm_new_password'])
        },
        'update-user-detail'(event){
            return _post('user/update-user-detail', event)// done on sheet
        },
        'update-user-details'(event){
            return _post('user/update-user-details', event)// done on sheet
        },
        'update-birthday'(event) {
            return _post('user/update-birthday', event)// done on sheet
        },
        'dashboardv2'(event) {
            return _post('user/dashboardv2', event)// done on sheet
        },
        'request-forget-tac'(event) {
            event.context.api_version = 1;
            return _post('user/request-forget-tac', event)//done on sheet
        },
        'verify-forget-tac'(event) {
            return _post('user/verify-forget-tac', event)// done on sheet
        },
        'email-request'(event) {
            return _post('user/email-request', event)// done on sheet
        },
        'new-mobile-request'(event) {
            return _post('user/new-mobile-request', event)// done on sheet
        },
        'verify-user-contact'(event) {
            return _post('user/verify-user-contact', event)// done on sheet
        },
        'reset-login-password'(event) {
            return _post('user/reset-login-password', event, ['new_password', 'confirm_new_password'])// done on sheet
        },
        'get-member-turnover-list'(event) {
            return _post('user/get-member-turnover-list', event)// done on sheet
        },
        'referral-list'(event) {
            return _post('user/referral-list-new', event)// done on sheet
        },
        'get-history'(event) {
            event.context.api_version = 1;
            return _post('user/get-history', event)// done on sheet
        },
        'update-click'(event) {
            return _post('user/update-click', event)// done on sheet
        },
        'update-fullname'(event) {
            return _post('user/update-fullname', event)// done on sheet
        },
        'crm-one-signal'(event) {
            return _post('user/crm-one-signal', event)// done on sheet
        },
        'member-transfer-history' (event) {
            return _post('user/member-transfer-history', event)
        },
        'single-member-transfer-record' (event) {
            return _post('user/single-member-transfer-record', event)
        },
        async 'update-username'(event) {
            let getBody = await readBody(event)
            const res = await _post('user/update-username', event)
            if (res.status) {
                const storedUserCookie = getCookie(event, 'user')
                let user = null
                if (storedUserCookie) {
                    try {
                        user = JSON.parse(decode(storedUserCookie))
                    }
                    catch (err) {}
                }
                if (user) {
                    try {
                        user.username = getBody.username;
                        setCookie(event, 'user', encode(JSON.stringify(user)), {
                            httpOnly: true,
                            ...(allowCrossSiteCookie(event) && {
                                sameSite: 'none',
                                secure: true
                            })
                        })
                    }
                    catch (err) {}
                }
            }
            return res
        },
        async 'update-signal-token' (event) {//done in sheet
            try {
                const config = useRuntimeConfig()
                if (!config.CRM_MERCHANT || !config.CRM_AUTH_KEY || !config.CRM_PROMO) {
                    return {
                        status: false
                    }
                }
                const headers = getHeaders(event)
                const protocol = (headers['HTTP_X_FORWARDED_PROTO'] || headers['REQUEST_SCHEME'] == 'https' || headers['SERVER_PROTOCOL'] == 'https') ? 'https': 'http'
                const ipWeb = JSON.stringify({
                    'HTTP_CF_CONNECTING_IP': headers['cf-connecting-ip'] || '',
                    'HTTP_CF_IPCOUNTRY': headers['cf-ipcountry'],
                    'HTTP_CLIENT_IP': headers['client-ip'] || '',
                    'HTTP_FORWARDED':  headers['forwarded'] || '',
                    'HTTP_X_FORWARDED': headers['x-forwarded'] || '',
                    'HTTP_FORWARDED_FOR': headers['forwarded-for'] || '',
                    'HTTP_X_FORWARDED_FOR': headers['x-forwarded-for'] || '',
                    'REMOTE_ADDR':  headers['x-forwarded-for'] || '',
                    'WEB_URL': headers['HTTP_REFERER'],
                    'protocol': protocol,
                })
                const userAgent = headers['user-agent']
                const storedUserCookie = getCookie(event, 'user')
                let uid = null
                const body = await readBody(event) || {}
                if (storedUserCookie) {
                    let user = JSON.parse(decode(storedUserCookie))
                    if (user && user.uid) {
                        uid = user.uid
                    } 
                }
                if (!uid) {
                    return {
                        status: false
                    }
                }

                const param = {
                    uid: uid,
                    // member_token: body.oneSignalId,
                    subscribe_domain: body.subscribe_domain
                }
                // return config
                const res = await $fetch(`${config.CRM_ONE_SIGNAL}member/update_device_token`, {
                    method: 'POST',
                    headers: {
                        merchant: config.CRM_MERCHANT,
                        Authorization: `Bearer ${config.CRM_AUTH_KEY}`
                    },
                    body: param
                })

                return {
                    data: res,
                    // msg: res.message,
                    // status: true
                }
            }
            catch(err) {
                if (err.response) {
                    return {
                        status: false,
                        msg: err.response._data.message
                    }
                }
                return {
                    status: false
                }
            }
        },
        async 'update-signal-tokenv2' (event) {
        
            try {
                const config = useRuntimeConfig()

                if (!config.CRM_MERCHANT || !config.CRM_AUTH_KEY || !config.CRM_PROMO) {
                    
                  return {
                        status: false
                    }
                }
                const headers = getHeaders(event)
                const protocol = (headers['HTTP_X_FORWARDED_PROTO'] || headers['REQUEST_SCHEME'] == 'https' || headers['SERVER_PROTOCOL'] == 'https') ? 'https': 'http'
                const ipWeb = JSON.stringify({
                    'HTTP_CF_CONNECTING_IP': headers['cf-connecting-ip'] || '',
                    'HTTP_CF_IPCOUNTRY': headers['cf-ipcountry'],
                    'HTTP_CLIENT_IP': headers['client-ip'] || '',
                    'HTTP_FORWARDED':  headers['forwarded'] || '',
                    'HTTP_X_FORWARDED': headers['x-forwarded'] || '',
                    'HTTP_FORWARDED_FOR': headers['forwarded-for'] || '',
                    'HTTP_X_FORWARDED_FOR': headers['x-forwarded-for'] || '',
                    'REMOTE_ADDR':  headers['x-forwarded-for'] || '',
                    'WEB_URL': headers['HTTP_REFERER'],
                    'protocol': protocol,
                })
                const userAgent = headers['user-agent']
                const storedUserCookie = getCookie(event, 'user')
                let uid = null
                const body = await readBody(event) || {}
                if (storedUserCookie) {
                    let user = JSON.parse(decode(storedUserCookie))
                    if (user && user.uid) {
                        uid = user.uid
                    } 
                }
                if (!uid) {
                    return {
                        status: false
                    }
                }

                const param = {
                    member_record_id: uid,
                    // member_token: body.oneSignalId,
                    subscribe_domain: body.subscribe_domain
                }

                // return config
                const res = await $fetch(`${config.CRM_ONE_SIGNALV2}data/member_subscription/subscribe_push_notification`, {
                    method: 'POST',
                    headers: {
                        merchant: config.CRM_MERCHANTV2,
                        Authorization: `Bearer ${config.CRM_AUTH_KEY}`,
                        identifier: `Basic ${config.CRM_IDENTIFIER_KEY}`,
                        currency: config?.CRM_CURRENCYV2,
                        timezone: '+08:00',
                        language: 'en'
                    },
                    body: param
                })


                return {
                    data: res,
                    // msg: res.message,
                    // status: true
                }
            }
            catch(err) {
                if (err.response) {
                    return {
                        status: false,
                        msg: err.response._data.message
                    }
                }
                return {
                    status: false
                }
            }
        },
        async 'update-signal-unsub-token' (event) {
            try {
                const config = useRuntimeConfig()
                if (!config.CRM_MERCHANT || !config.CRM_AUTH_KEY || !config.CRM_PROMO) {
                    return {
                        status: false
                    }
                }
                const headers = getHeaders(event)
                const protocol = (headers['HTTP_X_FORWARDED_PROTO'] || headers['REQUEST_SCHEME'] == 'https' || headers['SERVER_PROTOCOL'] == 'https') ? 'https': 'http'
                const ipWeb = JSON.stringify({
                    'HTTP_CF_CONNECTING_IP': headers['cf-connecting-ip'] || '',
                    'HTTP_CF_IPCOUNTRY': headers['cf-ipcountry'],
                    'HTTP_CLIENT_IP': headers['client-ip'] || '',
                    'HTTP_FORWARDED':  headers['forwarded'] || '',
                    'HTTP_X_FORWARDED': headers['x-forwarded'] || '',
                    'HTTP_FORWARDED_FOR': headers['forwarded-for'] || '',
                    'HTTP_X_FORWARDED_FOR': headers['x-forwarded-for'] || '',
                    'REMOTE_ADDR':  headers['x-forwarded-for'] || '',
                    'WEB_URL': headers['HTTP_REFERER'],
                    'protocol': protocol,
                })

                const body = await readBody(event) || {}
                const param = {
                    uid:body.uid,
                    subscribe_domain: null
                }

                // return config
                const res = await $fetch(`${config.CRM_ONE_SIGNAL}member/update_device_token`, {
                    method: 'POST',
                    headers: {
                        merchant: config.CRM_MERCHANT,
                        Authorization: `Bearer ${config.CRM_AUTH_KEY}`
                    },
                    body: param
                })
                return {
                    msg: res.message,
                    status: true
                }
            }
            catch(err) {
                if (err.response) {
                    return {
                        status: false,
                        msg: err.response._data.message
                    }
                }
                return {
                    status: false
                }
            }
        },
        async 'update-signal-unsub-tokenv2' (event) {
            try {
                const config = useRuntimeConfig()
                if (!config.CRM_MERCHANT || !config.CRM_AUTH_KEY || !config.CRM_PROMO) {
                    return {
                        status: false
                    }
                }
                const headers = getHeaders(event)
                const protocol = (headers['HTTP_X_FORWARDED_PROTO'] || headers['REQUEST_SCHEME'] == 'https' || headers['SERVER_PROTOCOL'] == 'https') ? 'https': 'http'
                const ipWeb = JSON.stringify({
                    'HTTP_CF_CONNECTING_IP': headers['cf-connecting-ip'] || '',
                    'HTTP_CF_IPCOUNTRY': headers['cf-ipcountry'],
                    'HTTP_CLIENT_IP': headers['client-ip'] || '',
                    'HTTP_FORWARDED':  headers['forwarded'] || '',
                    'HTTP_X_FORWARDED': headers['x-forwarded'] || '',
                    'HTTP_FORWARDED_FOR': headers['forwarded-for'] || '',
                    'HTTP_X_FORWARDED_FOR': headers['x-forwarded-for'] || '',
                    'REMOTE_ADDR':  headers['x-forwarded-for'] || '',
                    'WEB_URL': headers['HTTP_REFERER'],
                    'protocol': protocol,
                })

                const body = await readBody(event) || {}
                const param = {
                    member_record_id: body.uid,
                    subscribe_domain: body.subscribe_domain
                }

                // return config
                const res = await $fetch(`${config.CRM_ONE_SIGNALV2}data/member_subscription/unsubscribe_push_notification`, {
                    method: 'POST',
                    headers: {
                        merchant: config.CRM_MERCHANTV2,
                        Authorization: `Bearer ${config.CRM_AUTH_KEY}`,
                        identifier: `Basic ${config.CRM_IDENTIFIER_KEY}`,
                        currency: config?.CRM_CURRENCYV2,
                        timezone: '+08:00',
                        language: 'en'
                    },
                    body: param
                })

                return {
                    msg: res.message,
                    status: true
                }
            }
            catch(err) {
                if (err.response) {
                  return {
                    status: false,
                    msg: err.response._data.message
                  }
                }
                return {
                    status: false
                }
            }
        },
        session(event) {
            const storedUserCookie = getCookie(event, 'user')
            let user = null
            if (storedUserCookie) {
                try {
                    user = JSON.parse(decode(storedUserCookie))
                }
                catch(err) {}
            }
            if (user && user.uid && user.token) {
                return {
                    status: true,
                    data: user
                }
            }
            return {
                status: false
            }
        },
        'check-instant-rebate-claim' (event) {
            return _post('user/check-instant-rebate-claim', event)
        },
        
    },
    deposit: {
        'get-merchant-bank-list'(event) {
            const config = useRuntimeConfig()
            if (newPaymentMerchants.indexOf(config.public.MERCHANT) > -1) {
                return _post('deposit/get-merchant-bank-list-v3', event)
            }
            return _post('deposit/get-merchant-bank-listv2', event)// done on sheet
        },
        'add-deposit'(event) {
            const config = useRuntimeConfig()
            event.context.api_version = 1;
            if (newPaymentMerchants.indexOf(config.public.MERCHANT) > -1) {
                return _post('deposit/add-deposit-new-v2', event)
            }
            return _post('deposit/add-deposit-new', event)// done on sheet
        },
        'get-deposit-history'(event) {
            return _post('deposit/get-deposit-history', event)// done on sheet
        },
        'get-express-deposit-log'(event) {
            return _post('deposit/insert-express-deposit-log', event)// done on sheet
        },
        'get-user-deposit-ref-number'(event) {
            return _post('deposit/get-user-deposit-ref-number', event)// done on sheet
        },
        'get-adjustment-history' (event) {
            return _post('deposit/get-adjustment-history', event)  // Done on sheet
        }
    },
    withdraw: {
        'add-trading'(event) {
            return _post('withdraw/add-trading', event, ['pre_trading_password', 'login_password', 'trading_password', 'confirm_trading_password'])// done on sheet
        },
        'get-withdraw-bank-list'(event) {
            return _post('withdraw/get-withdraw-bank-list', event)// done on sheet
        },
        'do-multiple-withdraw'(event) {
            return _post('withdraw/do-multiple-withdraw', event, ['trading_password'])// done on sheet
        },
        'withdraw-history'(event) {
            return _post('withdraw/withdraw-history', event)// done on sheet
        }
    },
    referral: {
        'get-referral-dashboard'(event) {
            return _post('referral/get-referral-dashboard-new', event)// done on sheet
        },
        'referral-commission'(event) {
            return _post('referral/referral-commission', event)// done on sheet
        },
        'direct-member-info'(event) {
            return _post('referral/direct-member-info-new', event)// done on sheet
        },
        'referral-statistics'(event) {
            return _post('referral/referral-statistics', event)// done on sheet
        },
        'referral-statistics-new'(event) {
            return _post('referral/referral-statistics-new', event)// done on sheet
        },
        'achievement-reward-record'(event) {
            return _post('diary/get-validdirectref-history', event)// done on sheet
        },
        'get-referral-list'(event) {
            return _post('referral/get-referral-list', event)// done on sheet
        }
        
    },
    wallet: {
        'restore-balance'(event) {
            event.context.api_version = 1;
            return _post('wallet/restore-balance', event)//done in sheet
        }
    },
    promotion: {
        'promotion-verification'(event) {
            return _post('promotion/promotion-verification', event)//done in sheet
        },
        'get-promotion-center-list'(event) {
            event.context.api_version = 1;
            return _post('promotion/get-promotion-center-list', event)//done in sheet
        },
        'get-rebate-claim-history'(event) {
            return _post('promotion/get-rebate-claim-history', event)//done in sheet
        },
        'claim-rebate'(event) {
            return _post('user/claim-rebate', event)//done in sheet
        },
        'pending-rebate'(event) {
            return _post('promotion/pending-rebate', event)//done in sheet
        },
        'claim-pending-rebate'(event) {
            return _post('promotion/claim-pending-rebate', event)//done in sheet
        },
        'claim-pending-rebate-new'(event) {
            return _post('promotion/claim-pending-rebate-new', event)
        },
        'get-promotion-content-list'(event) {
            return _post('promotion/get-promotion-content-list', event)//done in sheet
        },
        'apply-promotion'(event) {
            event.context.api_version = 1;
            return _post('promotion/apply-promotion', event)//done in sheet
        },
        async 'apply-promotion-crm'(event) { //done in sheet
            try {
                const config = useRuntimeConfig()
                if (!config.CRM_MERCHANT || !config.CRM_AUTH_KEY || !config.CRM_PROMO) {
                    return {
                        status: false
                    }
                }
                const headers = getHeaders(event)
                const protocol = (headers['HTTP_X_FORWARDED_PROTO'] || headers['REQUEST_SCHEME'] == 'https' || headers['SERVER_PROTOCOL'] == 'https') ? 'https': 'http'
                const ipWeb = JSON.stringify({
                    'HTTP_CF_CONNECTING_IP': headers['cf-connecting-ip'] || '',
                    'HTTP_CF_IPCOUNTRY': headers['cf-ipcountry'],
                    'HTTP_CLIENT_IP': headers['client-ip'] || '',
                    'HTTP_FORWARDED':  headers['forwarded'] || '',
                    'HTTP_X_FORWARDED': headers['x-forwarded'] || '',
                    'HTTP_FORWARDED_FOR': headers['forwarded-for'] || '',
                    'HTTP_X_FORWARDED_FOR': headers['x-forwarded-for'] || '',
                    'REMOTE_ADDR':  headers['x-forwarded-for'] || '',
                    'WEB_URL': headers['HTTP_REFERER'],
                    'protocol': protocol,
                })
                const userAgent = headers['user-agent']
                const storedUserCookie = getCookie(event, 'user')
                let uid = null
                const body = await readBody(event) || {}
                if (storedUserCookie) {
                    let user = JSON.parse(decode(storedUserCookie))
                    if (user && user.uid) {
                        uid = user.uid
                    } 
                }
                if (!uid) {
                    return {
                        status: false
                    }
                }
                const param = {
                    ip_web: ipWeb,
                    user_agent: userAgent,
                    uid: uid,
                    bonus_id: body.promotion_id
                }
                const res = await $fetch(`${config.CRM_PROMO}claim-bonus`, {
                    method: 'POST',
                    headers: {
                        merchant: config.CRM_MERCHANT,
                        Authorization: `Bearer ${config.CRM_AUTH_KEY}`
                    },
                    body: param
                })
                return {
                    msg: res.message,
                    status: true
                }
            }
            catch(err) {
                if (err.response) {
                    return {
                        status: false,
                        msg: err.response._data.message
                    }
                }
                return {
                    status: false
                }
            }
        },
        'get-promotion-history'(event) {
            return _post('promotion/get-promotion-history', event)//done in sheet
        },
        'get-rebate-history'(event) {
            return _post('promotion/get-rebate-history', event)//done in sheet
        },
        'get-rebate-history-new'(event) {
            return _post('promotion/get-rebate-history-new', event)
        },
        'get-random-rebate-setting'(event){
            return _post('promotion/get-random-rebate-setting', event)
        }
    },
    game: {
        'login-game'(event) {
            event.context.api_version = 1;
            return _post('game/via-gamecode', event)//done on sheet
        },
        'auto-transfer'(event) {
            event.context.api_version = 1;
            return _post('game/auto-transfer', event)//done on sheet
        },
        'get-pt-player'(event) {
            event.context.api_version = 1;
            return _post('game/get-pt-player-detail', event)//done on sheet
        },
        'change-app-password'(event) {
            return _post('mobile/mobile-app-change-password', event, ['password'])//done on sheet
        },
    },
    provider: {
        'provider-list'(event) {
            return _post('user/get-provider', event)//done in sheet
        }
    },
    vip: {
        'get-vip-ratio'(event) {
            return _post('vip/get-vip-ratio', event)//done in sheet
        },
        'manual-upgrade'(event) {
            return _post('vip/manual-upgrade', event)//done in sheet
        },
        'claim-bonus'(event) {
            return _post('vip/claim-bonus', event)//done in sheet
        },
        'get-vip-history'(event) {
            return _post('vip/get-vip-history', event)//done in sheet
        },
        'get-member-vip-details'(event) {
            return _post('vip/get-member-vip-details', event)//done in sheet
        },
        'general-vip-details'(event) {
            return _post('vip/general-vip-details', event)// Done on sheet
        }
    },
    general: {
        'get-sts-token'(event) {
            return _post('general/get-sts-token', event)// Done on sheet
        },
        'get-sts-token-new'(event) {
            return _post('download-manager/get-upload-token', event)// Done on sheet
        },
    },
    angpow: {
        'get-angpow-display'(event) {
            return _post('angpow/get-angpow-display', event)// Done on sheet
        },
        'get-angpow-detail'(event) {
            return _post('angpow/get-angpow-reward-detail', event)// Done on sheet
        },
        'angpow-claim'(event) {
            return _post('angpow/claim-angpow', event)// Done on sheet
        },
        'angpow-reward-history'(event) {
            return _post('angpow/get-angpow-reward-history', event)// Done on sheet
        },
    },
    'lucky-wheel': {
        'get-lucky-wheel'(event) {
            return _post('event/lucky-wheel/get-lucky-wheel', event)  // done on sheet
        },
        'play-lucky-wheel'(event) {
            return _post('event/lucky-wheel/lucky-wheel-spin', event)   // done on sheet
        },
        'get-lucky-wheel-banner'(event) {
            return _post('event/lucky-wheel/get-lucky-wheel-banner', event)  //done on sheet
        },
        'get-lucky-wheel-data'(event) {
            return _post('event/lucky-wheel/get-lucky-wheel', event)
        },
    },
    diary: {
        'claim-user-diary-mission'(event) {
            return _post('diary/claim-user-diary-mission', event)//done on sheet
        },
        'get-user-diary-mission'(event) {
            return _post('diary/get-user-diary-mission-new', event)//done on sheet
        },
        'user-check-in'(event) {
            return _post('diary/add-user-check-in', event)//done on sheet
        },
        'get-reward-redemption-history'(event) {
            return _post('diary/get-reward-redemption-history', event)//done on sheet
        },
        'setup-diary-mission'(event) {
            return _post('diary/setup-diary-mission', event)//done on sheet
        },
    },
    notice: {
        'notice-details'(event) {
            return _post('notice/notice-details', event)// Done on sheet
        },
        'update-unread'(event) {
            return _post('notice/update-unread', event)// Done on sheet
        },
        'notice-list'(event) {
            return _post('notice/notice-list', event)//done on sheet
        },
        async 'crm'(event) {
            try {
                const config = useRuntimeConfig()
                if (!config.CRM_MERCHANT || !config.CRM_AUTH_KEY || !config.CRM_NOTI) {
                    return {
                        status: false
                    }
                }
                
                const storedUserCookie = getCookie(event, 'user')
                let uid = null
                const body = await readBody(event) || {}
                if (storedUserCookie) {
                    let user = JSON.parse(decode(storedUserCookie))
                    if (user && user.uid) {
                        uid = user.uid
                    } 
                }
                if (!uid) {
                    return {
                        status: false
                    }
                }
                const param = {
                    uid: uid,
                    notice_id: body.noticeId
                }
                const res = await $fetch(config.CRM_NOTI, {
                    method: 'POST',
                    headers: {
                        merchant: config.CRM_MERCHANT,
                        Authorization: `Bearer ${config.CRM_AUTH_KEY}`
                    },
                    body: param
                })
                return {
                    msg: res.message,
                    status: true
                }
            }
            catch(err) {
                if (err.response) {
                    return {
                        status: false,
                        msg: err.response._data.message
                    }
                }
                return {
                    status: false
                }
            }
        }
    },
    leaderboard: {
        'get-leaderboard-detail'(event) {
            return _post('tournament/get-tournament-ranking', event)//done on sheet
        },
        'get-tournament-provider-category' (event) {
            return _post('tournament/get-tournament-provider-category', event)//done on sheet
        }
    },
    mobile: {
        'mobile-login' (event) {
            return _post('mobile/get-mobile-login-detail', event)//done on sheet
        },
        'app-download-button' (event) {
            return _post('mobile/app-download-button', event)//done on sheet
        }
    },
    setting: {
        'get-setting' (event) {
            return _post('index/get-settings', event)//done on sheet
        },
    },
    seo: {
        'get-seo-script' (event) {
            return _post('get-seo-script', event)//done on sheet
        }
    },
    blog: {
        'get-blog-content-details' (event) {
            return _post('blog/get-blog-content-details', event)//done on sheet
        },
        'get-blog-category-details' (event) {
            return _post('blog/get-blog-category-details', event)//done on sheet
        }
    },
    predictor: {
        'get-user-predict-history' (event) {
            return _post('predictor/get-predictor-user-history', event)//done on sheet
        },
        'get-match-list' (event) {
            return _post('predictor/get-predictor-match-list', event)//done on sheet
        },
        'get-leaderboard-data' (event){
            return _post('predictor/get-predictor-leaderboard', event)//done on sheet
        },
        'add-predict-user' (event) {
            return _post('predictor/add-predictor-user', event)//done on sheet
        } 
    },
      'instant-rebate': {
        'get-instant-rebate-history' (event) {
            return _post('instant_rebate/get-instant-rebate-history', event)
        },
        'claim-rebate' (event) {
            return _post('instant_rebate/claim-rebate', event)
        },
    },
      reward: {
        async 'reward-center' (event){
            return _post('reward/reward-center', event)
        }
    }
}

export default routes
