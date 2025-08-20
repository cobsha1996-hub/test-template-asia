export default defineNuxtPlugin(nuxtApp => {
  /**
   * Generate random UID
   * @param {number} [length=4] - Number of characters of the UID. Defaults to 4 if omitted.
   * @returns {string} The generated UID
   */
  const randomId = (length = 4) => {
    var chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghiklmnopqrstuvwxyz";
    var str = "";
    for (var i = 0; i < length; i++) {
      str += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return str;
  }

  /**
   * Filter out non-numeric characters upon keydown 
   * @param {Event} event - The keydown event
   * @returns 
   */
  const filterNumberInput = (event) => {
    if (['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'Backspace', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter'].indexOf(event.key) == -1) {
      event.preventDefault();
      return;
    }
  };

  /**
   * Filter out non-numeric characters but allow '.' upon keydown 
   * @param {Event} event - The keydown event
   * @returns 
   */
  const filterAmountInput = (event) => {
    if (['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.', 'Backspace', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter'].indexOf(event.key) == -1) {
      event.preventDefault();
      return;
    }
  };

  /**
  * Filter out all symbol except "/" and A-Z 
  * @param {Event} event - The keydown event
  * @returns 
  */
  const filterNameInput = (event) => {
    // var inputChecking = event.target.value.replace(/[~`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]+/g, "");
    var inputChecking = event.target.value.replace(/[~`!@#$%^&*()_+\=\[\]{};':"\\|,<>?]+/g, "");
    event.target.value = inputChecking;
  }

  const filterInput = (e) => {
    if (e.which === 32 || e.keyCode == 32 || e.code == 'Space' || e.key == ' ') {
      e.preventDefault()
      // var inputChecking = e.target.value.replace(/\s/g,'')
      // e.target.value = inputChecking
      return false
    }
  }

  // replace(/0+$/g, "");
  /**
   * Format number to desired decimal places with thousands separator
   * @param {number | string} value - The number to format
   * @param {number} decimalPlaces - The desired decimal places
   * @param {boolean} removeZero - Remove trailing zero if set to true
   * @returns {string}
   */
  const fn = (value, decimalPlaces, removeZero) => {
    if (typeof value != "string" && typeof value != "number") return 0;

    let [numerals, decimals] = value.toString().split('.')
    const formattedNumerals = new Intl.NumberFormat("en-US"/* , { minimumFractionDigits: decimalPlaces } */).format(numerals);

    if (!decimals) decimals = ''
    if (typeof decimalPlaces == 'number') {
      if (decimalPlaces > 20) decimalPlaces = 20
      if (decimalPlaces < decimals.length) {
        decimals = decimals.substring(0, decimalPlaces)
      }
      else if (decimalPlaces > decimals.length) {
        do {
          decimals += '0'
        } while (decimals.length < decimalPlaces)
      }
    }
    if (removeZero) decimals = decimals.replace(/0+$/g, "");
    if (decimals) {
      return `${formattedNumerals}.${decimals}`
    }
    return formattedNumerals
  };

  /**
   * Format date, date string, timestamp to YYYY-MM-DD
   * @param {dateObject | string | number} date - The date to format
   * @returns {string}
   */
  const fds = (date) => {
    let dateObject = date
    try {
      if(isISO8601WithTimezone(date)) {
        dateObject = new Date(date)
      }
      else if (typeof date == 'string' || typeof date == 'number') {
        dateObject = new Date(date)
      }
      if (!dateObject || isNaN(dateObject.getTime())) {
        return '-'
      }

      let month = dateObject.getMonth() + 1;
      if (month < 10) month = `0${month}`;

      let dayDate = dateObject.getDate();
      if (dayDate < 10) dayDate = `0${dayDate}`;

      return `${dateObject.getFullYear()}-${month}-${dayDate}`;
    }
    catch (err) {
      console.log(err)
      return '-'
    }
  }

  /**
   * Format date, date string, timestamp to YYYY-MM-DD HH:MM
   * @param {dateObject | string | number} date - The date to format
   * @returns {string}
   */
  const fdl = (date) => {
    let dateObject = date
    if(isISO8601WithTimezone(date)) {
      try { 
        if(date == '' || !date) return '-'
        let [datePart, timePart] = date.split('T');
        
        let [time, timezone] = timePart.split('+');
        
        let [hour, minute, second] = time.split(':');
        
        return `${datePart} ${hour}:${minute}`;
      }
      catch (err) {
        console.log(err)
        return '-'
      }
    }
    else {
      try {
        if (typeof date == 'string' || typeof date == 'number') {
          dateObject = new Date(date)
        }
        if (!dateObject || isNaN(dateObject.getTime())) {
          return '-'
        }
  
        let month = dateObject.getMonth() + 1;
        if (month < 10) month = `0${month}`;
  
        let dayDate = dateObject.getDate();
        if (dayDate < 10) dayDate = `0${dayDate}`;
  
        let hour = dateObject.getHours();
        if (hour < 10) hour = `0${hour}`;
  
        let minute = dateObject.getMinutes();
        if (minute < 10) minute = `0${minute}`;
        return `${dateObject.getFullYear()}-${month}-${dayDate} ${hour}:${minute}`;
      }
      catch (err) {
        console.log(err)
        return '-'
      }
    }
    
  }

    /**
   * Format date, date string, timestamp to YYYY-MM-DD HH:MM
   * @param {dateObject | string | number} date - The date to format
   * @returns {string}
   */
    const fdf = (date) => {
      let dateObject = date
      try {
        if(isISO8601WithTimezone(date)) {
          dateObject = new Date(date)
        }
        else if (typeof date == 'string' || typeof date == 'number') {
          dateObject = new Date(date)
        }
        if (!dateObject || isNaN(dateObject.getTime())) {
          return '-'
        }
  
        let month = dateObject.getMonth() + 1;
        if (month < 10) month = `0${month}`;
  
        let dayDate = dateObject.getDate();
        if (dayDate < 10) dayDate = `0${dayDate}`;
  
        let hour = dateObject.getHours();
        if (hour < 10) hour = `0${hour}`;
  
        let minute = dateObject.getMinutes();
        if (minute < 10) minute = `0${minute}`;

        let second = dateObject.getSeconds();
        if (second < 10) second = `0${second}`;
        return `${dateObject.getFullYear()}-${month}-${dayDate} ${hour}:${minute}:${second}`;
      }
      catch (err) {
        console.log(err)
        return '-'
      }
    }

  /**
   * Convert date string to user's local timezone
   * @param {string} date -  date string to convert
   * @param {number} [gmt] - Optional. timezone of input date, default to gmt +8
   * @returns {date}
   */
  const toLocaleTime = (date, gmt = 8) => {
    try {
      if (typeof date == 'string') {
        date = date.replace(' ', 'T') + 'Z'
        const offset = gmt * 60 * 60 * 1000
        return new Date(new Date(date) - offset) // minus 8 hours, bcoz server is GMT+8
      }
    }
    catch (err) {
      console.log(err)
      return null
    }
  }

  /**
   * Check is string valid
   * @param {string} value
   * @returns {string}
   */
  const fs = (value) => {
    if (typeof value != 'undefined' && value != null && value != 'null' && value != '') return value
    return '-'
  }

  /**
   * Load third party script
   * @param {string} url - URL of the script 
   * @param {Boolean} loadedCheck - Condition to check if script is already load. If set to true, will skip loading. 
   * @returns 
   */
  const loadScript = (url, loadedCheck = () => false) => {
    return new Promise((resolve, reject) => {
      if (loadedCheck()) {
        return resolve(true);
      }
  
      // Prevent duplicate script loading
      if (document.querySelector(`script[src="${url}"]`)) {
        return resolve(true);
      }
  
      const script = document.createElement('script');
      script.src = url;
      script.async = true;
  
      script.onload = () => resolve(true);
      script.onerror = () => reject(new Error(`Failed to load script: ${url}`));
  
      document.head.appendChild(script);
    });
  };

  const base64ToBytes = (base64) => {
    const binString = atob(base64);
    return Uint8Array.from(binString, (m) => m.codePointAt(0));
  }

  const bytesToBase64 = (bytes) => {
    const binString = Array.from(bytes, (x) => String.fromCodePoint(x)).join("");
    return btoa(binString);
  }

  /**
   * Encode string to base64
   * @param {string} stringToEncode - The string to encode
   * @returns {string}
   */
  const encodeString = (stringToEncode) => {
    return bytesToBase64(new TextEncoder().encode(stringToEncode))
  }

  /**
   * Decode base64 to string
   * @param {string} base64 - The base64 to encode
   * @returns {string}
   */
  const decodeString = (base64) => {
    return new TextDecoder().decode(base64ToBytes(base64));
  }

  const safeJsonParse = (jsonString, fallback = null) => {
    try {
      return JSON.parse(jsonString);
    } catch {
      return fallback;
    }
  }
  
  /**
   * Returns the currency of the user. If use is not logged in, returns the default currency specified in locale
   * @returns {String}
   */
  const getCurrency = () => {
    const userStore = useUserStore()
    const { $i18n } = useNuxtApp()
    let currency = $i18n.localeProperties.value.currency
    if (userStore.loggedIn) {
      currency = userStore.data?.currency || currency
    }
    return currency
  }

  const getCountry = () => {
    const userStore = useUserStore()
    const { $i18n } = useNuxtApp()
    let country = $i18n.localeProperties.value.countryCode
    return country
  }

  const isWebView = () => {
    let userAgent = navigator.userAgent || navigator.vendor || window.opera;

    if (userAgent.includes("wv") || userAgent.includes("Mobile Chrome/") || userAgent.includes("Mobile Safari/") || userAgent.match(/messenger|facebook|line|twitter|wechat|miui|instagram|gsa|telegram\//i)) {
      return true
    }
    return false
  }

  const categoryName = (type) => {
    const config = useRuntimeConfig()
    const { $i18n } = useNuxtApp()
    if ((config.public.MERCHANT == '8mbets' || config.public.MERCHANT == 'mamubaji' || config.public.MERCHANT == 'majubaji') && type == 'instantwin') {
      return $i18n.t('category_crashgame')
    }
    if (['jw8','wic11','champ191','uea8'].includes(config.public.MERCHANT) && type == 'egames') {
      return $i18n.t('7_11')
    }
    /* if (config.public.MERCHANT == 'jaya11' && type == 'cricket') {
      // temporary hard code
      if ($i18n.locale.value.indexOf('bn') > -1) {
        return "ক্রিকেট"
      }
      return "Exchange"
    } */
    return $i18n.t(`category_${type}`)
  }

  const liveChatUrl = (urlParam) => {
    const config = useRuntimeConfig()
    const userStore = useUserStore()
    if (urlParam && userStore.loggedIn) {
      let urlParamSpecial = urlParam.indexOf('secure.livechatinc.com') > -1
      if (urlParamSpecial && urlParam.indexOf('?group=') > -1) {
        return `${urlParam}${userStore?.data?.member_id ? `&params=${userStore.data.member_id}` : ''}`
      }
      if (urlParamSpecial) {
        return `${urlParam}${userStore?.data?.member_id ? `?params=${userStore.data.member_id}` : ''}`
      }
    }
    return urlParam
  }
  const isISO8601WithTimezone = (str) => {
    const regex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/;
    return regex.test(str);
  }
    const UTCdateFormat = (date) => {
    let dateObject = date
    if(isISO8601WithTimezone(date)) {
      try { 
        if(date == '' || !date) return '-'
        let [datePart, timePart] = date.split('T');
        
        let [time, timezone] = timePart.split('+');
        
        let [hour, minute, second] = time.split(':');

        console.log(`${datePart} ${hour}${':'}${minute}${':'}${second}`)
        
        return `${datePart} ${hour}${':'}${minute}${':'}${second}`;
      }
      catch (err) {
        console.log(err)
        return '-'
      }
    }
    else {
      try {
        if (typeof date == 'string' || typeof date == 'number') {
          dateObject = new Date(date)
        }
        if (!dateObject || isNaN(dateObject.getTime())) {
          return '-'
        }
  
        let month = dateObject.getMonth() + 1;
        if (month < 10) month = `0${month}`;
  
        let dayDate = dateObject.getDate();
        if (dayDate < 10) dayDate = `0${dayDate}`;
  
        let hour = dateObject.getHours();
        if (hour < 10) hour = `0${hour}`;
  
        let minute = dateObject.getMinutes();
        if (minute < 10) minute = `0${minute}`;

        let second = dateObject.getSeconds();
        if (second < 10) second = `0${second}`;
        return `${dateObject.getFullYear()}-${month}-${dayDate} ${hour}:${minute}:${second}`;
      }
      catch (err) {
        console.log(err)
        return '-'
      }
    }
    
  }

   
  return {
    provide: {
      randomId,
      filterNumberInput,
      filterAmountInput,
      filterNameInput,
      filterInput,
      fn,
      fds,
      fdl,
      fs,
      getCurrency,
      getCountry,
      loadScript,
      encodeString,
      decodeString,
      toLocaleTime,
      isWebView,
      categoryName,
      liveChatUrl,
      isISO8601WithTimezone,
      fdf,
      safeJsonParse,
      UTCdateFormat
    }
  };
});
