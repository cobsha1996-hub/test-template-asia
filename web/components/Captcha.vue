<template>
    <div v-if="config?.public?.TURNSTILE_SITE_KEY || config?.public?.HCAPTCHA_SITE_KEY">
        <div id="captcha-container"></div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()

const props = defineProps({
    modelValue: String,
    service: {
        type: String,
        default: 'hcaptcha',
        validator: (value) => ['turnstile', 'hcaptcha'].includes(value)
    }
})

const emit = defineEmits(['update:modelValue', 'error', 'expired', 'timeout'])

const handleCaptcha = (token) => {
    console.log('Challenge Success ' + token);
    emit('update:modelValue', token)
}

const handleCaptchaError = (error) => {
    console.error(`${props.service} error:`, error);
    emit('error', error)
}

const handleCaptchaExpired = () => {
    console.log(`${props.service} token expired`);
    emit('expired')
}

const handleCaptchaTimeout = () => {
    console.log(`${props.service} challenge timed out`);
    emit('timeout')
}

// START: Turnstile Functions
let turnstileScriptLoaded = false
let turnstileScriptLoading = false
let widgetTurnstileRendered = false
let widgetTurnstileId = null

// Function to load turnstile script only once
const loadTurnstileScript = () => {
    return new Promise((resolve, reject) => {
        // If already loaded, resolve immediately
        if (turnstileScriptLoaded && typeof window.turnstile !== 'undefined') {
            resolve()
            return
        }
        
        // If already loading, wait for it
        if (turnstileScriptLoading) {
            const checkLoaded = setInterval(() => {
                if (turnstileScriptLoaded && typeof window.turnstile !== 'undefined') {
                    clearInterval(checkLoaded)
                    resolve()
                }
            }, 100)
            return
        }
        
        turnstileScriptLoading = true
        
        // Check if script already exists in DOM to prevent duplicate loading
        const existingScript = document.querySelector('script[src*="challenges.cloudflare.com"]')
        if (existingScript) {
            // Script already exists, just wait for it to load
            const checkLoaded = setInterval(() => {
                if (typeof window.turnstile !== 'undefined') {
                    clearInterval(checkLoaded)
                    turnstileScriptLoaded = true
                    turnstileScriptLoading = false
                    resolve()
                }
            }, 100)
            return
        }
        
        const script = document.createElement('script')
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
        script.defer = true
        script.setAttribute('data-sitekey', config.public.TURNSTILE_SITE_KEY)
        
        script.onload = () => {
            turnstileScriptLoaded = true
            turnstileScriptLoading = false
            resolve()
        }
        
        script.onerror = () => {
            turnstileScriptLoading = false
            reject(new Error('Failed to load Turnstile script'))
        }
        
        document.head.appendChild(script)
    })
}

// Function to cleanup existing turnstile widget
const cleanupTurnstileWidget = () => {
    if (widgetTurnstileId && typeof window.turnstile !== 'undefined') {
        try {
            turnstile.remove(widgetTurnstileId)
        } catch (error) {
            console.warn('Error removing turnstile widget:', error)
        }
        widgetTurnstileId = null
        widgetTurnstileRendered = false
    }
}

// Function to render turnstile widget
const renderTurnstile = async () => {
    try {
        await loadTurnstileScript()
        
        // Check if turnstile is available
        if (typeof window.turnstile !== 'undefined') {
            // Cleanup any existing widget first
            cleanupTurnstileWidget()
            
            // Clear the container
            const container = document.getElementById('captcha-container')
            if (container) {
                container.innerHTML = ''
            }
            
            // Render new widget
            widgetTurnstileId = turnstile.render("#captcha-container", {
                sitekey: config.public.TURNSTILE_SITE_KEY,
                callback: handleCaptcha,
                'error-callback': handleCaptchaError,
                'expired-callback': handleCaptchaExpired,
                'timeout-callback': handleCaptchaTimeout,
            });
            
            widgetTurnstileRendered = true
        } else {
            console.error('Turnstile not loaded properly');
        }
    } catch (error) {
        console.error('Error loading Turnstile:', error);
    }
}
// END: Turnstile Functions

// START: Hcaptcha Functions
let hcaptchaScriptLoaded = false
let hcaptchaScriptLoading = false
let widgetHcaptchaRendered = false
let widgetHcaptchaId = null

const loadHcaptchaScript = () => {
    return new Promise((resolve, reject) => {
        // If already loaded, resolve immediately
        if (hcaptchaScriptLoaded && typeof window.hcaptcha !== 'undefined') {
            resolve()
            return
        }
        
        // If already loading, wait for it
        if (hcaptchaScriptLoading) {
            const checkLoaded = setInterval(() => {
                if (hcaptchaScriptLoaded && typeof window.hcaptcha !== 'undefined') {
                    clearInterval(checkLoaded)
                    resolve()
                }
            }, 100)
            return
        }
        
        hcaptchaScriptLoading = true
        
        // Check if script already exists in DOM to prevent duplicate loading
        const existingScript = document.querySelector('script[src*="js.hcaptcha.com"]')
        if (existingScript) {
            // Script already exists, just wait for it to load
            const checkLoaded = setInterval(() => {
                if (typeof window.hcaptcha !== 'undefined') {
                    clearInterval(checkLoaded)
                    hcaptchaScriptLoaded = true
                    hcaptchaScriptLoading = false
                    resolve()
                }
            }, 100)
            return
        }
        
        // Set up onload callback before loading script
        window.onloadHcaptcha = () => {
            hcaptchaScriptLoaded = true
            hcaptchaScriptLoading = false
            resolve()
        }
        
        const script = document.createElement('script')
        script.src = 'https://js.hcaptcha.com/1/api.js?render=explicit&onload=onloadHcaptcha'
        script.async = true
        script.defer = true
        script.setAttribute('data-sitekey', config.public.HCAPTCHA_SITE_KEY)
        
        script.onerror = () => {
            hcaptchaScriptLoading = false
            reject(new Error('Failed to load Hcaptcha script'))
        }
        
        document.head.appendChild(script)
    })
}

const cleanupHcaptchaWidget = () => {
    if (widgetHcaptchaId && typeof window.hcaptcha !== 'undefined') {
        try {
            hcaptcha.reset(widgetHcaptchaId)
        } catch (error) {
            console.warn('Error resetting hcaptcha widget:', error)
        }
        widgetHcaptchaId = null
        widgetHcaptchaRendered = false
    }
}

const renderHcaptcha = async () => {
    try {
        await loadHcaptchaScript()
        
        // Check if hcaptcha is available
        if (typeof window.hcaptcha !== 'undefined') {
            // Cleanup any existing widget first
            cleanupHcaptchaWidget()
            
            // Clear the container
            const container = document.getElementById('captcha-container')
            if (container) {
                container.innerHTML = ''
            }
            
            // Render new widget
            widgetHcaptchaId = hcaptcha.render("captcha-container", {
                sitekey: config.public.HCAPTCHA_SITE_KEY,
                callback: handleCaptcha,
                'error-callback': handleCaptchaError,
                'expired-callback': handleCaptchaExpired,
                'timeout-callback': handleCaptchaTimeout,
            });
            
            widgetHcaptchaRendered = true
        } else {
            console.error('Hcaptcha not loaded properly');
        }
    } catch (error) {
        console.error('Error loading Hcaptcha:', error);
    }
}
// END: Hcaptcha Functions

onMounted(() => {
    if (props.service == 'turnstile' && config?.public?.TURNSTILE_SITE_KEY) {
        // Render turnstile when component is mounted
        renderTurnstile()
    }
    if (props.service == 'hcaptcha' && config?.public?.HCAPTCHA_SITE_KEY) {
        // Render hcaptcha when component is mounted
        renderHcaptcha()
    }
})

onUnmounted(() => {
    if (props.service == 'turnstile' && config?.public?.TURNSTILE_SITE_KEY) {
        // Cleanup turnstile widget when component is unmounted
        cleanupTurnstileWidget()
    }
    if (props.service == 'hcaptcha' && config?.public?.HCAPTCHA_SITE_KEY) {
        // Cleanup hcaptcha widget when component is unmounted
        cleanupHcaptchaWidget()
    }
})
</script>