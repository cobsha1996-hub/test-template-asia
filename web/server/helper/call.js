import {decode,encode,randomNumber} from './utils'
import { notifySlack, allowCrossSiteCookie } from "../helper/utils"
import {aes_encrypt} from '../helper/aes'
const config = useRuntimeConfig()
const call = async ({method, path, event, encryptParam}) => {

    /* construct headers */
    const headers = getHeaders(event)
    const protocol = (headers['HTTP_X_FORWARDED_PROTO'] || headers['REQUEST_SCHEME'] == 'https' || headers['SERVER_PROTOCOL'] == 'https') ? 'https': 'http'
    let fetchOptions = {
        method,
        // [method != 'GET' ? 'body' : 'query']: await readBody(event),
        headers: {
            'merchantOpLink': config.MERCHANT_OP_LINK,
            'merchantCode': config.MERCHANT_CODE,
            'Authorization': `Basic ${config.API_AUTHORIZATION_KEY}`,
            'ip-web': JSON.stringify({
                'HTTP_CF_CONNECTING_IP': headers['cf-connecting-ip'] || headers['x-forwarded-for'] || headers['x-forwarded'] || '',
                'HTTP_CF_IPCOUNTRY': headers['cf-ipcountry'],
                'HTTP_CLIENT_IP': headers['cf-connecting-ip'] || headers['x-forwarded-for'] || headers['x-forwarded'] || '',
                'HTTP_FORWARDED':  headers['forwarded'] || '',
                'HTTP_X_FORWARDED': headers['x-forwarded'] || '',
                'HTTP_FORWARDED_FOR': headers['cf-connecting-ip'] || headers['x-forwarded-for'] || headers['x-forwarded'] || '',
                'HTTP_X_FORWARDED_FOR': headers['cf-connecting-ip'] || headers['x-forwarded-for'] || headers['x-forwarded'] || '',
                'REMOTE_ADDR': headers['cf-connecting-ip'] || headers['x-forwarded-for'] || headers['x-forwarded'] || '',
                'WEB_URL': headers['HTTP_REFERER'],
                'protocol': protocol,
            }),
            // 'HTTP_USER_AGENT': headers['user-agent'] || '',
            'User-Agent': headers['user-agent'],
            'domainUrl': headers['domain'],
            'device': headers['device'],
            'fullpath': headers['referer'],
            'lang': headers['lang']
        }
    }

    setCookie(event, 'ipcountry', headers['cf-ipcountry'] || '', {
        httpOnly: true,
        ...(allowCrossSiteCookie(event) && {
            sameSite: 'none',
            secure: true
        })
    })

    //get ga_client
    const ga = getCookie(event, '_ga') || ''
    fetchOptions.headers.gaClient = ga

    //get fb_client
    const fb = getCookie(event, '_fbp') || ''
    fetchOptions.headers.fbClient = fb

    //get fbid_client
    const fbc = getCookie(event, '_fbc') || ''
    fetchOptions.headers.fbIdClient = fbc

    //get tiktok_client
    const tiktok = getCookie(event, '_ttp') || ''
    fetchOptions.headers.tiktokClient = tiktok

    //get kwai_client
    const kwai_ckid = getCookie(event, 'kwai_ckid') || ''
    fetchOptions.headers.kwaiCkid = kwai_ckid

    const kwai_uuid = getCookie(event, 'kwai_uuid') || ''
    fetchOptions.headers.kwaiUuid = kwai_uuid

    //get fbpixel
    const fbpixel = getCookie(event, 'fb_dynamic_pixel') || ''
    if (fbpixel) {
        fetchOptions.headers._fbp = fbpixel
    }

    // rtkclickid-store
    const rtkClickIdStoreCookie = getCookie(event, 'rtkclickid-store') || ''
    if (rtkClickIdStoreCookie) {
        fetchOptions.headers.rtkClickIdStore = rtkClickIdStoreCookie
    }

    // appsflyer
    const afUserId = getCookie(event, 'afUserId') || ''
    if (afUserId) {
        fetchOptions.headers.afUserId = afUserId
    }

    // _mswin1
    let _mswin1 = getCookie(event, '_mswin1') || ''
    if (!_mswin1) {
        const subdomain_index = '1'
        const creation_time = Date.now()
        const random_number = randomNumber(10)
        _mswin1 = `fb.${subdomain_index}.${creation_time}.${random_number}`
        setCookie(event, '_mswin1', _mswin1, {
            httpOnly: true,
            ...(allowCrossSiteCookie(event) && {
                sameSite: 'none',
                secure: true
            })
        })
    }
    fetchOptions.headers.webClient = _mswin1

    // reg_btn_ deposit_btn_
    const reg_btn_num = getCookie(event, 'click_register_id') || ''
    if (reg_btn_num) {
        fetchOptions.headers.clickRegisterId = reg_btn_num
    }

    const deposit_btn_num = getCookie(event, 'click_deposit_id') || ''
    if (deposit_btn_num) {
        fetchOptions.headers.clickDepositId = deposit_btn_num
    }
    
    // pixel clickid
    const pclickid = getCookie(event, 'pclickid') || ''
    if (pclickid) {
        fetchOptions.headers.urlPixelClickId = pclickid
    }

    // campaign_id
    const campaignIdCookie = getCookie(event, 'campaignId') || ''
    if (campaignIdCookie) {
        fetchOptions.headers.urlCampaignId = campaignIdCookie
    }

    // _oks_ext
    const oksExtCookie = getCookie(event, 'oksExt') || ''
    if (oksExtCookie) {
        fetchOptions.headers.urlOksExt = oksExtCookie
    }

    // clickid
    const clickid = getCookie(event, 'clickid') || ''
    if (clickid) {
        fetchOptions.headers.urlClickID = clickid
    }

    // vcid
    const vcidCookie = getCookie(event, 'vcid') || ''
    if (vcidCookie) {
        fetchOptions.headers.voluumClickID = vcidCookie
    }

    // bcid
    const bcidCookie = getCookie(event, 'bcid') || ''
    if (bcidCookie) {
        fetchOptions.headers.binomClickID = bcidCookie
    }

    // utm_source
    const utmSourceCookie = getCookie(event, 'utm_source') || ''
    if (utmSourceCookie) {
        fetchOptions.headers.utmSource = utmSourceCookie
    }

    const utmMediumCookie = getCookie(event, 'utm_medium') || ''
    if (utmMediumCookie) {
        fetchOptions.headers.utmMedium = utmMediumCookie
    }

    const utmContentCookie = getCookie(event, 'utm_content') || ''
    if (utmContentCookie) {
        fetchOptions.headers.utmContent = utmContentCookie
    }
    
    const utmCampaignCookie = getCookie(event, 'utm_campaign') || ''
    if (utmCampaignCookie) {
        fetchOptions.headers.utmCampaign = utmCampaignCookie
    }
    


    /* construct request params since it's required for the API */
    // const locale = getCookie(event, 'i18n_redirected') || config.public.DEFAULT_LOCALE
    // const [lang] = locale.split('-')
    // body.language = lang
    // body.langCountry = locale
    const reqContentType = getHeader(event, 'content-type')

    let body = {}
    if (reqContentType?.includes("form")) {
        body = new FormData()
        const formData = await readMultipartFormData(event);
        if (!formData) {
        } else {
            formData.forEach(f => {
                if (f.name == 'receipt_file') {
                    const blob = new Blob([f.data], { type: f.type })
                    body.append(f.name, blob, f.filename)
                } else {
                    body.append(f.name, f.data)
                }
            })
        }
    }
    else {
        body = await readBody(event) || {}
    }
    if(path == 'index/auth' && body.token && config.LOGIN_AUTH_KEY) {
        body.check_token = config.LOGIN_AUTH_KEY
    }

    if (Array.isArray(encryptParam)) {
        let hasEncrypt = false
        encryptParam.forEach(p => {
            if (body[p]) {
                body[p] = aes_encrypt(body[p])
                if (!hasEncrypt) hasEncrypt = true
            }
        })
        if (hasEncrypt) {
            body['has_encrypt'] = 1
        }
    }

    //prevUrl
    const prevUrl = getCookie(event, 'prevUrl')
    if (prevUrl) {
        body.prevUrl = prevUrl
    }

    // jaya11 app source
    const appSource = getCookie(event, 'app_source')
    if (appSource) {
        fetchOptions.headers['app_source'] = appSource
        body.app_source = appSource
    }

    // if user is logged in, add in uid and token in to final query string
    const storedUserCookie = getCookie(event, 'user')
    let user = null
    if (storedUserCookie && !body.isTeleLogin) {
        try {
            user = JSON.parse(decode(storedUserCookie))
        }
        catch(err) {}
    }

    let apiVer = !config?.API_VERSION ? 1 : config.API_VERSION
    if (['v3-'].some((el) => headers['host'].startsWith(el)) && config?.API_DOMAIN_V3) {
        apiVer = 3
    }
    if (config?.API_DOMAIN_V3 && event?.context?.api_version == 3) {
        apiVer = 3
    } else if (config?.API_DOMAIN_V1 && event?.context?.api_version == 1) {
        apiVer = 1
    }
    if (user && user.token && apiVer == 3) {
        fetchOptions.headers['Authorization'] = `Bearer ${user.token}`
    } else if (apiVer == 3) {
        delete fetchOptions.headers['Authorization']
    }

    if (apiVer == 3) {
        body.merchant = config.MERCHANT_CODE
    }

    body.merchant_id = config.MERCHANT_ID
    if (user && user.uid && user.token) {
        body.uid = user.uid
        body.token = user.token
    }

    if (body.force_user_agent) {
        fetchOptions.headers['User-Agent'] = body.force_user_agent
    }

    const queryStrings = new URLSearchParams(body).toString()
    let reqUrl = ''
    if (apiVer == 3) {
        if (config?.API_VERSION == 1 && config?.API_DOMAIN_V3) {
            reqUrl = `${config.API_DOMAIN_V3}${path}`
        } else if (config?.API_VERSION == 3 && config?.API_DOMAIN_V1) {
            reqUrl = `${config.API_DOMAIN}${path}`
        } else {
            reqUrl = `${config.API_DOMAIN_V3}${path}`
        }
    } else {
        if (config?.API_VERSION == 1 && config?.API_DOMAIN_V3) {
            reqUrl = `${config.API_DOMAIN}${path}?${queryStrings}`
        } else if (config?.API_VERSION == 3 && config?.API_DOMAIN_V1) {
            reqUrl = `${config.API_DOMAIN_V1}${path}?${queryStrings}`
        } else {
            reqUrl = `${config.API_DOMAIN}${path}?${queryStrings}`
        }
    }
    
    if (reqContentType?.includes("form")) {
        if (config.public.ENV == 'production') {
            reqUrl = `${config.API_DOMAIN}${path}`
        }
        if (user && user.uid && user.token) {
            body.append('uid', user.uid)
            body.append('token', user.token)
        }
    }
    fetchOptions.body = body

   /*  const cookies = getCookie(event, 'Cookie_1')
    const cookies = parseCookies(event)
    console.log(cookies)
    const body = await readBody(event)
    const query = getQuery(event) 
    const headers = getHeaders(event)
    */

    if (apiVer == 3) {
        delete fetchOptions.headers['merchantCode']
        delete fetchOptions.headers['merchantOpLink']
    }
    if (apiVer == 1) {
        delete fetchOptions.headers['lang']
    }

    try {
        const res = await $fetch(reqUrl, fetchOptions)
        if (res?.is_v3) {
            res.msg = res['message']
            res.status = res['success']
            delete res['message']
            delete res['success']
        }
        if (config.public.ENV != 'production'  || (config.public.ENV == 'production' && config.public?.IS_RND)) {
            // delete fetchOptions.headers['Authorization']
            // delete fetchOptions.headers['ip-web']
            // delete fetchOptions.headers['merchantCode']
            // delete fetchOptions.headers['merchantOpLink']

            const [pathModule, pathAction] = path.split('/')
            res._debug = {
                // url: `${config.API_DOMAIN}${path}`,
                url:reqUrl,
                be: {
                    con: pathModule,
                    act: pathAction,
                },
                headers: fetchOptions.headers,
                body: fetchOptions.body
            }
        }

        const startTime = Date.now();
        const duration = (Date.now() - startTime) / 1000;
        if (duration > 10 && config?.public?.IBS_MS_SVR_SLACK_CHANNEL != '') {
            const headers = fetchOptions.headers || {};
            notifySlack(`SERVER ERROR\nPretext: *${config.public.ENV} - v${config.public.VERSION}*\nTitle: 🐌🐌🐌🐌🐌 SLOW API WARNING 🐌🐌🐌🐌🐌\nText: ${`\`\`\`API TOOK TOO LONG\n${duration.toFixed(2)} seconds\`\`\``}\n${`\`\`\`API ROUTE\n${path}\`\`\``}\n${`\`\`\`MERCHANT\n${config.public.MERCHANT || "N/A"}\`\`\``}\n${`\`\`\`Domain: ${headers.fullpath || "N/A"}\n\`\`\``}`, true,2)
        }
        return res
    }
    catch(err) {
        const errStatus = err?.response?.status
        const errData = err?.response?._data || err?.response?.data

        const errParams = { ...fetchOptions.body }
        Object.keys(errParams).forEach((key) => {
            if (key.indexOf('password') > -1) {
                errParams[key] = 'xxx'
            }
        })

        const pagePath = getHeader(event, 'page') || ''
        if (!err.response && err.message) {
            notifySlack(`SERVER ERROR\nProject: ${config.public.TITLE}\nENV: ${config.public.ENV}\nURL: ${config.API_DOMAIN}${path}\nHeaders: \n${JSON.stringify(fetchOptions.headers)}\nParams:\n${JSON.stringify(errParams)}\nPage: ${pagePath}\nMessage: ${err.message}`, true)
            if (config.public.ENV != 'production' || config.public?.DEBUGGER_STAGE == 'tzjw8' || (config.public.ENV == 'production' && config.public?.IS_RND)) {
                return {
                    status: false,
                    _debug: {
                        url: reqUrl,
                        headers: fetchOptions.headers,
                        body: errParams,
                        response: {
                            message: JSON.stringify(err.message),
                            response: JSON.stringify(err.response),
                            status: JSON.stringify(err.status),
                            data: JSON.stringify(err.data),
                            stack: JSON.stringify(err.stack)
                        }
                    }
                }
            }
            return {
                status: false
            }
        }

        if (fetchOptions.headers['User-Agent']?.indexOf('google.com') < -1) {
            notifySlack(`API ERROR\nProject: ${config.public.TITLE}\nENV: ${config.public.ENV}\nURL: ${config.API_DOMAIN}${path}\nHeaders: \n${JSON.stringify(fetchOptions.headers)}\nParams:\n${JSON.stringify(errParams)}\nPage: ${pagePath}\nCode: ${err.response.status}`, true)
        }

        if (config?.API_VERSION == 3) {
            if ([401,404].includes(errStatus)) {
                let errRes = {}
                if (['user/dashboardv2'].includes(path)) {
                    errRes.code = 1003
                }
                errRes.msg = errData.message
                errRes.status = errData.success
                errRes._debug = {
                    // url: `${config.API_DOMAIN}${path}`,
                    url: reqUrl,
                    headers: fetchOptions.headers,
                    body: errParams,
                    err: err
                }
                return errRes
            }
        }

        if (config.public.ENV != 'production' || config.public.DEBUGGER_STAGE == 'tzjw8') {
            return {
                status: false,
                _debug: {
                    // url: `${config.API_DOMAIN}${path}`,
                    url: reqUrl,
                    headers: fetchOptions.headers,
                    body: errParams,
                    err: err
                }
            }
        }

        if(errStatus >= 300 && config?.public?.IBS_MS_SVR_SLACK_CHANNEL != '') {
            var errBody = "";
            const headers = fetchOptions.headers || {};
            if (errData) {
                const contentType = err.response.headers['content-type'] || "";
                if (contentType.includes("application/json")) {
                    errBody = JSON.stringify(errData, null, 2);
                } else {
                    let htmlText = errData.toString();

                    // Remove <script> and <style> blocks
                    htmlText = htmlText.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "");
                    htmlText = htmlText.replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "");

                    // Remove all remaining HTML tags
                    htmlText = htmlText.replace(/<[^>]+>/g, " ");
        
                    errBody = htmlText.replace(/\s+/g, " ").trim();
                }
            }else {
                errBody = "No data returned"; // 处理 undefined
            }
            notifySlack(`SERVER ERROR\nPretext: *${config.public.ENV} - v${config.public.VERSION}*\nTitle: ⚠️⚠️⚠️⚠️⚠️ API ERROR ⚠️⚠️⚠️⚠️⚠️\nText: ${`\`\`\`ERROR STATUS\n${JSON.stringify(err.response.status)}\n\`\`\``}\n${`\`\`\`API ROUTE\n${path}\n\`\`\``}\n${`\`\`\`MERCHANT\n${config.public.MERCHANT || "N/A"}\n\`\`\``}\n${`\`\`\`Domain: ${headers.fullpath || "N/A"}\n\`\`\``}\n${`\`\`\`IP: ${headers["cf-connecting-ip"] || headers["x-forwarded-for"] || headers["x-forwarded"] || "N/A"}\n\`\`\``}\n${`\`\`\`ERROR DATA\n${errBody}\n\`\`\``}\n`, true,2)
        }
        
        return {
            status: false
        }
    }
}

const _get = (path, event, encryptParam) => {
    return call({
        method: 'GET',
        path,
        event,
        encryptParam
    })
}
const _post = (path, event, encryptParam) => {
    return call({
        method: 'POST',
        path,
        event,
        encryptParam
    })
}
const _put = (path, event, encryptParam) => {
    return call({
        method: 'PUT',
        path,
        event,
        encryptParam
    })
}
const _delete = (path, event, encryptParam) => {
    return call({
        method: 'DELETE',
        path,
        event,
        encryptParam
    })
}

export {
    _get,
    _post,
    _put,
    _delete
}
