function decode (str) {
    return Buffer.from(str, 'base64').toString('utf8')
}
 
function encode (str) {
    return Buffer.from(str).toString('base64')
}

function randomNumber (length = 4) {
    var chars = "0123456789";
    var str = "";
    for (var i = 0; i < length; i++) {
        str += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return str;
}

function randomKey (length = 4) {
    var chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghiklmnopqrstuvwxyz";
    var str = "";
    for (var i = 0; i < length; i++) {
        str += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return str;
}

function allowCrossSiteCookie(event) {
    const config = useRuntimeConfig()

    if (['aw8'].includes(config.public.MERCHANT)) {
        return true
    } else {
        return false
    }

    // const map = config.IFRAME_ALLOWED_DOMAIN || {}

    // const referer = getHeader(event, 'referer') || ''
    // let refererOrigin = ''
    // try {
    //     refererOrigin = new URL(referer).origin
    // } catch { return false }

    // const siteOrigin = getRequestURL(event).origin
    // const allowed = map[siteOrigin]
    // const result = allowed?.includes(refererOrigin) ?? false
    // return result
}

let notifySpamTimer = null
const notifySlack = async (text, preventSpam, channel = 1) => {
    const config = useRuntimeConfig()
    if (config.public.ENV == 'development') return
    if (preventSpam) {
        if (notifySpamTimer) {
            return
        }
        notifySpamTimer = setTimeout(() => {
            clearTimeout(notifySpamTimer)
            notifySpamTimer = null
        }, 10000)
    }
    try {
        var body = "";
        if(channel == 2){
            body = {
                channel: config?.public?.IBS_MS_SVR_SLACK_CHANNEL,
                text: text
            }
        }else{
            body = {
                channel: config.public.ENV == 'production' ? config.SLACK_MESSAGE_CHANNEL : config.SLACK_MESSAGE_CHANNEL_STAGE,
                text: text
            }
        }

        await $fetch('https://slack.com/api/chat.postMessage', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${config.SLACK_BOT_TOKEN}`
            },
            body: body
        })
    }
    catch(err) {
        console.log(err)
    }
}

const notifySlackBlock = async (title = '', block = {}, preventSpam) => {
    const config = useRuntimeConfig()
    if (config.public.ENV == 'development' || config?.SLACK_BOT_TOKEN == '') return
    if (preventSpam) {
        if (notifySpamTimer) {
            return
        }
        notifySpamTimer = setTimeout(() => {
            clearTimeout(notifySpamTimer)
            notifySpamTimer = null
        }, 10000)
    }

    function formatSection(label, value) {
        return `\`\`\`${label}: ${value}\`\`\``;
    }

    try {
        await $fetch('https://slack.com/api/chat.postMessage', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${config.SLACK_BOT_TOKEN}`,
                'Content-Type': 'application/json; charset=utf-8',
            },
            body: {
                channel: 'C08EL3TSD29',
                text: `${title}\n${ Object.entries(block).map(([key, value]) => formatSection(key, value)).join("\n")}`
            }
        })
    }
    catch(err) {
        console.log(err)
    }
}

const socialAuthFailerNotify = async (body, preventSpam) => {
    const config = useRuntimeConfig()
    const msgStack = {
        "telegram_number_not_shared" : {
            title: "Telegram number issue",
            text: "Fail to get telegram mobile number"
        }
    }
    const msg = msgStack[body.type]
    if (config.public.ENV == 'development' || config?.SLACK_BOT_TOKEN == '') return
    if (preventSpam) {
        if (notifySpamTimer) {
            return
        }
        notifySpamTimer = setTimeout(() => {
            clearTimeout(notifySpamTimer)
            notifySpamTimer = null
        }, 10000)
    }
    try {
        const res = await $fetch('https://slack.com/api/chat.postMessage', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${config.SLACK_BOT_TOKEN}`,
                'Content-Type': 'application/json; charset=utf-8',
            },
            body: {
                channel: config.SOCIAL_AUTH_SLACK_CHANNEL,
                attachments: [
                    {
                        pretext: `${config.public.MERCHANT} - ${config.public.ENV} \nv => ${config.public.VERSION}`,
                        title: msg.title,
                        text: `${`\`\`\`Notice\n${msg.text} \n ${JSON.stringify(body.userData || {}, null, 2)}\`\`\``}`,
                        color: "#f22c3d"
                    }
                ]
            }
        })
    } catch(err) {
        console.log(err)
    }
}
export {
    decode,
    encode,
    randomNumber,
    randomKey,
    notifySlack,
    notifySlackBlock,
    socialAuthFailerNotify,
    allowCrossSiteCookie
}