import { getJSON } from '~/assets/js/cache'

const getTrackers = async (config) => {
    try {
        const res = await getJSON(`${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV}/event_tracking/event_tracking_list_v2.json.gz`, 'event_tracking_list_v2')
        if (!res.status) {
            return {}
        }
        return res.data
    } catch (e) {
        return {}
    }
}

const genMetaPixelHeadScript = (metaPixelIdList) => {
    let metaPixelHeadHtml = `
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');`
    metaPixelIdList.forEach(e => {
      metaPixelHeadHtml += `
      fbq('init', '${e}');`
    })
    metaPixelHeadHtml += `
      fbq('track', 'PageView');
    `
    return [{
        innerHTML: metaPixelHeadHtml,
        type: 'text/javascript',
    }]
}

const genGoogleAnalyticHeadScript = (googleAnalyticIdList) => {
    let googleAnalyticScriptArr = []

    googleAnalyticIdList.forEach(e => {
        googleAnalyticScriptArr.push({
            src: `https://www.googletagmanager.com/gtag/js?id=${e}`,
            async: true,
        })

        googleAnalyticScriptArr.push({
            innerHTML: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${e}');`,
            type: 'text/javascript',
        })
    })

    return googleAnalyticScriptArr
}

const kwaiPixelHeadScript = (kwaiPixelIdList) => {
    let kwaiPixelHeadHtml = `
      !function(e,t){"object"==typeof exports&&"object"==typeof module?module.exports=t():"function"==typeof define&&define.amd?define([],t):"object"==typeof exports?exports.install=t():e.install=t()}(window,(function(){return function(e){var t={};function n(o){if(t[o])return t[o].exports;var r=t[o]={i:o,l:!1,exports:{}};return e[o].call(r.exports,r,r.exports,n),r.l=!0,r.exports}return n.m=e,n.c=t,n.d=function(e,t,o){n.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:o})},n.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},n.t=function(e,t){if(1&t&&(e=n(e)),8&t)return e;if(4&t&&"object"==typeof e&&e&&e.__esModule)return e;var o=Object.create(null);if(n.r(o),Object.defineProperty(o,"default",{enumerable:!0,value:e}),2&t&&"string"!=typeof e)for(var r in e)n.d(o,r,function(t){return e[t]}.bind(null,r));return o},n.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return n.d(t,"a",t),t},n.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},n.p="",n(n.s=0)}([function(e,t,n){"use strict";var o=this&&this.__spreadArray||function(e,t,n){if(n||2===arguments.length)for(var o,r=0,i=t.length;r<i;r++)!o&&r in t||(o||(o=Array.prototype.slice.call(t,0,r)),o[r]=t[r]);return e.concat(o||Array.prototype.slice.call(t))};Object.defineProperty(t,"__esModule",{value:!0});var r=function(e,t,n){var o,i=e.createElement("script");i.type="text/javascript",i.async=!0,i.src=t,n&&(i.onerror=function(){r(e,n)});var a=e.getElementsByTagName("script")[0];null===(o=a.parentNode)||void 0===o||o.insertBefore(i,a)};!function(e,t,n){e.KwaiAnalyticsObject=n;var i=e[n]=e[n]||[];i.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];var a=function(e,t){e[t]=function(){for(var n=[],r=0;r<arguments.length;r++)n[r]=arguments[r];var i=o([t],n,!0);e.push(i)}};i.methods.forEach((function(e){a(i,e)})),i.instance=function(e){var t,n=(null===(t=i._i)||void 0===t?void 0:t[e])||[];return i.methods.forEach((function(e){a(n,e)})),n},i.load=function(e,o){var a="https://s1.kwai.net/kos/s101/nlav11187/pixel/events.js";i._i=i._i||{},i._i[e]=[],i._i[e]._u=a,i._t=i._t||{},i._t[e]=+new Date,i._o=i._o||{},i._o[e]=o||{};var c="?sdkid=".concat(e,"&lib=").concat(n);r(t,a+c,"https://s16-11187.ap4r.com/kos/s101/nlav11187/pixel/events.js"+c)}}(window,document,"kwaiq")}])}));
    `
    kwaiPixelIdList.forEach(e => {
      kwaiPixelHeadHtml += `
      kwaiq.load('${e}');`
    })
    kwaiPixelHeadHtml += `
      kwaiq.page();
    `
    return [{
        innerHTML: kwaiPixelHeadHtml,
        type: 'text/javascript',
    }]
}

const tiktokPixelHeadScript = (tiktokPixelIdList) => {
    let tiktokPixelScriptArr = []

    tiktokPixelIdList.forEach(e => {
        tiktokPixelScriptArr.push({
            innerHTML: `
                !function (w, d, t) {
                w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++
                )ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=i+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
                ttq.load('${e}');
                ttq.page();
                }(window, document, 'ttq');`,
            type: 'text/javascript',
        })
    })

    return tiktokPixelScriptArr
}

const appsFlyerHeadScript = (appsFlyerIdList) => {
    let AppsFlyerScriptArr = []

    appsFlyerIdList.forEach(e => {
        AppsFlyerScriptArr.push({
            innerHTML: `
                !function(t,e,n,s,a,c,i,o,p){t.AppsFlyerSdkObject=a,t.AF=t.AF||function(){
                (t.AF.q=t.AF.q||[]).push([Date.now()].concat(Array.prototype.slice.call(arguments)))},
                t.AF.id=t.AF.id||i,t.AF.plugins={},o=e.createElement(n),p=e.getElementsByTagName(n)[0],o.async=1,
                o.src="https://websdk.appsflyer.com?"+(c.length>0?"st="+c.split(",").sort().join(",")+"&":"")+(i.length>0?"af_id="+i:""),
                p.parentNode.insertBefore(o,p)}(window,document,"script",0,"AF","pba",{pba: {webAppId: "${e}"} })`,
            type: 'text/javascript',
        })
    })

    return AppsFlyerScriptArr
}

const oneSignalHeadScript = (oneSignalIdList) => {
    let oneSignalScriptArr = []

    if (oneSignalIdList.length) {
        oneSignalScriptArr.push({
            src: "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js",
            defer: true
        });
    }

    oneSignalIdList.forEach(e => {
        oneSignalScriptArr.push({
            innerHTML: `
                window.OneSignalDeferred = window.OneSignalDeferred || [];
                OneSignalDeferred.push(async function(OneSignal) {
                    await OneSignal.init({
                        appId: '${e.appId}',
                        notifyButton: {
                            enable: true
                        },
                        serviceWorkerParam: {scope: '/push/'},
                        serviceWorkerPath: 'push/OneSignalSDKWorker.js'
                    });
                });`,
            type: 'text/javascript',
        })
    })

    return oneSignalScriptArr
}

const smartLookScript = (smartlookIdList, data) => {
  let smartlookScriptArr = []

  smartlookIdList?.forEach(e => {
    smartlookScriptArr.push(
      {
            innerHTML: `
                window.smartlook||(function(d) {
                  var o=smartlook=function(){ o.api.push(arguments)},h=d.getElementsByTagName('head')[0];
                  var c=d.createElement('script');o.api=new Array();c.async=true;c.type='text/javascript';
                  c.charset='utf-8';c.src='https://web-sdk.smartlook.com/recorder.js';h.appendChild(c);
                  })(document);
                  smartlook('init', '${e}', { region: 'eu' });
                  // to enable ip recording
                  smartlook('record',{ ips: true })
                  // to enable email recording
                  smartlook('record',{ email: true })

                  smartlook('identify', ${data?.uid}, {
                  "username": '${data?.username}',
                  "fullname": '${data?.fullname}',
                  "name": '${data?.fullname}',
                  "email": '${data?.email}',
                  "phone": '${data?.phone}',
                  "currency": '${data?.currency}',
                  "viplevel": '${data?.viplevel}',
                  "affiliate_username": '${data?.affUsername}',
                  "affiliate_link": '${data?.affLink}',
                })

                  console.log('smart look script init success')`,
            type: 'text/javascript',
        }
    )
  })

  return smartlookScriptArr
}

const getTrackersByDomain = async (config, origin) => {
    let trackers = [];
  
    try {
    let res = null;
    const url = config?.public?.ONESIGNAL_URL;
   
    if (!url) {
        return trackers;
    }

    const onesignalUrl = await getJSON(url, 'oneSignal');
    if (onesignalUrl.data) {
        res = onesignalUrl.data;
    }

      const allTrackers = [
        ...(res?.TRACKER?.pub ?? []),
        ...(res?.TRACKER?.pvt ?? []),
      ];
  
      trackers = allTrackers.filter((trk) => {
        if (Array.isArray(trk.domain)) {
          return trk.domain.length === 0 || trk.domain.some((e) => origin.endsWith(e));
        }
        if (typeof trk.domain === 'string') {
          return origin.endsWith(trk.domain);
        }
        return typeof trk.domain === 'undefined';
      });
  
    } catch (error) {
     
    }
  
    return trackers;
  };

const getSmartlookTrackerByDomain = async(config, origin) => {
  const { host } = useRequestURL()
  const matchDomain = host.replace('www.', '')
  let smartLookInits = []
  if (matchDomain) {
        config?.public?.TRACKER?.pub?.forEach(entry => {
            if ((matchDomain == entry.domain) && entry.trackers.smart_look) {
                if (typeof entry.trackers.smart_look == 'string') {
                    smartLookInits.push(entry.trackers.smart_look)
                } else if (Array.isArray(entry.trackers.smart_look)) {
                    smartLookInits = entry.trackers.smart_look
                }
            }
        })
    }
  return smartLookInits
}


export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.hook('page:finish', async (context) => {
        try {
            const config = useRuntimeConfig()
            const userStore = useUserStore()

            const scriptArr = ref([])

            let trackers = {}
            trackers = await getTrackers(config)

            const requestUrl = useRequestURL()
            const origin = requestUrl.origin

            let configTrackers = []
            configTrackers = await getTrackersByDomain(config, origin)

            let smartlookTrackers = []
            smartlookTrackers = await getSmartlookTrackerByDomain(config, origin)
           
            const { $i18n } = useNuxtApp()
            let localeCurrency = $i18n.localeProperties.value.currency

            // Meta Pixel Script
            let metaPixelList = []
            let metaPixelScript = null
            if (trackers[localeCurrency]?.default?.metapixel) {
                metaPixelList.push(...trackers[localeCurrency].default.metapixel)
            }
            if (trackers[localeCurrency]?.[origin]?.metapixel) {
                metaPixelList.push(...trackers[localeCurrency][origin].metapixel)
            }
            if(metaPixelList.length){
                let uniqueMetaPixelList = [...new Set(metaPixelList)]
                metaPixelScript = genMetaPixelHeadScript(uniqueMetaPixelList)
            }
        
            if (metaPixelScript) scriptArr.value.push(...metaPixelScript)

            // Google Analytic Script
            let googleAnalyticList = []
            let googleAnalyticScript = null
            if (trackers[localeCurrency]?.default?.ga) {
                googleAnalyticList.push(...trackers[localeCurrency].default.ga)
            }
            if (trackers[localeCurrency]?.[origin]?.ga) {
                googleAnalyticList.push(...trackers[localeCurrency][origin].ga)
            }
            if(googleAnalyticList.length){
                let uniqueGoogleAnalyticList = [...new Set(googleAnalyticList)]
                googleAnalyticScript = genGoogleAnalyticHeadScript(uniqueGoogleAnalyticList)
            }
            
            if (googleAnalyticScript) scriptArr.value.push(...googleAnalyticScript)

            // Kwai Pixel Script
            let kwaiPixelList = []
            let kwaiPixelScript = null
            if (trackers[localeCurrency]?.default?.kwai) {
                kwaiPixelList.push(...trackers[localeCurrency].default.kwai)
            }
            if (trackers[localeCurrency]?.[origin]?.kwai) {
                kwaiPixelList.push(...trackers[localeCurrency][origin].kwai)
            }
            if(kwaiPixelList.length){
                let uniqueKwaiPixelList = [...new Set(kwaiPixelList)]
                kwaiPixelScript = kwaiPixelHeadScript(uniqueKwaiPixelList)
            }

            if (kwaiPixelScript) scriptArr.value.push(...kwaiPixelScript)

            // Tiktok Pixel Script
            let tiktokPixelList = []
            let tiktokPixelScript = null
            if (trackers[localeCurrency]?.default?.tiktok) {
                tiktokPixelList.push(...trackers[localeCurrency].default.tiktok)
            }
            if (trackers[localeCurrency]?.[origin]?.tiktok) {
                tiktokPixelList.push(...trackers[localeCurrency][origin].tiktok)
            }
            if(tiktokPixelList.length){
                let uniqueTiktokPixelList = [...new Set(tiktokPixelList)]
                tiktokPixelScript = tiktokPixelHeadScript(uniqueTiktokPixelList)
            }

            if (tiktokPixelScript) scriptArr.value.push(...tiktokPixelScript)
            
            // Appsflyer Script
            let appsFlyerList = []
            let appsFlyerScript = null
            if (trackers[localeCurrency]?.default?.appsflyer) {
                appsFlyerList.push(...trackers[localeCurrency].default.appsflyer)
            }
            if (trackers[localeCurrency]?.[origin]?.appsflyer) {
                appsFlyerList.push(...trackers[localeCurrency][origin].appsflyer)
            }
            if(appsFlyerList.length){
                let uniqueAppsFlyerList = [...new Set(appsFlyerList)]
                appsFlyerScript = appsFlyerHeadScript(uniqueAppsFlyerList)
            }
            
            if (appsFlyerScript) scriptArr.value.push(...appsFlyerScript)
            
            // OneSignal Script
            let oneSignalList = configTrackers.map(item => item.trackers?.one_signal).filter(Boolean)
            let oneSignalScript = null
            if (oneSignalList.length) {
                oneSignalList = Array.from( new Map(oneSignalList.map(item => [item.appId, item])).values())
                oneSignalScript = oneSignalHeadScript(oneSignalList)
            }
            if (oneSignalScript) scriptArr.value.push(...oneSignalScript)

            useHead(() => ({
                script: scriptArr,
            }));



            // smartlook script

            watch(() => userStore.vipLevel, () => {

                if (userStore.loggedIn === true && ['jaya11','ime88','nex191','nex789','mafa191asia','khalti88'].includes(config.public.MERCHANT) && config?.public?.ALLOWED_SMART_LOOK_VIP_LEVELS?.length ? config?.public?.ALLOWED_SMART_LOOK_VIP_LEVELS : ['VIP1','VIP2','VIP3','VIP4','VIP5','VIP6','VIP7','VIP8','VIP9'].includes(userStore.vipLevel)) {
                  
                  // if currency config is set then only load specific
                  if (config?.public?.ALLOWED_SMART_LOOK_CURRENCIES?.length) {
                    if (config?.public?.ALLOWED_SMART_LOOK_CURRENCIES.includes(userStore.data?.currency)){
                        if (smartlookTrackers?.length){
                      let dataToAdd = {
                        uid: userStore?.data?.uid,
                        username: userStore?.data?.username,
                        fullname: userStore.data?.fullname,
                        name: userStore.data?.fullname,
                        currency: userStore.data?.currency,
                        email: userStore?.email,
                        phone: userStore?.phone,
                        viplevel: userStore?.vipLevel,
                        affUsername: userStore?.affUsername,
                        affLink: userStore?.affLink 
                      }

                      let smartlookHeadScript = smartLookScript(smartlookTrackers, dataToAdd)
                      useHead(() => ({
                          script: smartlookHeadScript,
                      }));
                    }
                    }else{
                      return
                    }
                  }else{

                    if (smartlookTrackers?.length){
                      let dataToAdd = {
                        uid: userStore?.data?.uid,
                        username: userStore?.data?.username,
                        fullname: userStore.data?.fullname,
                        name: userStore.data?.fullname,
                        currency: userStore.data?.currency,
                        email: userStore?.email,
                        phone: userStore?.phone,
                        viplevel: userStore?.vipLevel,
                        affUsername: userStore?.affUsername,
                        affLink: userStore?.affLink 
                      }

                      let smartlookHeadScript = smartLookScript(smartlookTrackers, dataToAdd)
                      useHead(() => ({
                          script: smartlookHeadScript,
                      }));
                    }

                  }

                }

              })


          // smart look script for affiliate
              if (['nex789', 'mafa191asia'].includes(config.public.MERCHANT) && config?.public?.LOAD_SMART_LOOK_AND_RECORD_AFFILIATE && localStorage.getItem('aff')) {
                 if (smartlookTrackers?.length){
                      let dataToAdd = {
                        uid: userStore?.data?.uid || 'null',
                        username: userStore?.data?.username || 'null',
                        fullname: userStore.data?.fullname || 'null',
                        name: userStore.data?.fullname || 'null',
                        currency: userStore.data?.currency || 'null',
                        email: userStore?.email || 'null',
                        phone: userStore?.phone || 'null',
                        viplevel: userStore?.vipLevel || 'null',
                        affUsername: userStore?.affUsername || 'null',
                        affLink: userStore?.affLink || 'null'
                      }

                      let smartlookHeadScript = smartLookScript(smartlookTrackers, dataToAdd)
                      useHead(() => ({
                          script: smartlookHeadScript,
                      }));
                    }
              }


        } catch (e) {
            console.log('e', e)
        }
    });
});