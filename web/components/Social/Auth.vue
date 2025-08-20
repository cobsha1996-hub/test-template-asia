<!-- class="w-16 my-[1rem] rounded-lg border-[0.1rem] border-line py-2 px-4  px-2 py-1" -->
<template>
    <button type="button" class="!border-line !border-2 h-12 !py-2.5 !px-4 !rounded-lg" :class="btnClass" @click="googleSignUp">
        <div class="aspect-square overflow-hidden h-full  place-self-center place-content-center px-0.5">
            <svg v-if="props.authType == 'google'" version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" class="LgbsSe-Bz112c">
                <g>
                    <path fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z">
                    </path>
                    <path fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z">
                    </path>
                    <path fill="#FBBC05"
                        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z">
                    </path>
                    <path fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z">
                    </path>
                    <path fill="none" d="M0 0h48v48H0z"></path>
                </g>
            </svg>
            <img v-else-if="props.authType == 'telegram'" class="w-full" src="/img/icons/telegram.png" alt="telegram">
            <img v-else-if="props.authType == 'whatsapp'" class="w-full" src="/img/icons/whatsapp.svg" alt="whatsapp">
            <img v-else-if="props.authType == 'line'" class="w-full" src="/img/icons/line.svg" alt="line">
        </div>
    </button>
</template>
<script setup>
const { $api, $getCurrency } = useNuxtApp()
const config = useRuntimeConfig()
const props = defineProps({
    btnClass:{
        type:String
    },
    authType : {
        type:String,
        required:true
    },
    login: {
        type: Boolean
    }
})
const googleSignUp = async () => {
    const origin = new URL(window.location.href);
    const params = new URLSearchParams(origin.search);
    const isJaya11 = ['jaya11'].includes(config.public.MERCHANT) || (['jw8'].includes(config.public.MERCHANT) && !['production'].includes(config.public.ENV));
    if (!props?.login) {
        if (isJaya11) {
            params.delete('signup');
            if(params.has('isLogin')){
                params.delete('isLogin');
            }
            params.set('isSignup', '1');
        }
    } else {
        if (isJaya11) {
            params.delete('login');
            if(params.has('isSignup')){
                params.delete('isSignup');
            }
            params.set('isLogin', '1');
        } else {
            params.set('login', '1');
        }
    }
    origin.search = params.toString();
    // let requrlObj = {
    //     'google':'index/getSocialRedirectURL',
    //     'telegram': 'index/getSocialRedirectURL',
    //     'line': 'index/getSocialRedirectURL'
    // }
    let res = {}
    
    if (['google','telegram','line','whatsapp'].includes(props.authType)) {
        res = await $api('index/getSocialRedirectURL', {
            state: encodeURIComponent(JSON.stringify({
                origin: origin.href.toString()
            })),
            // local: true,  // only for google
            authType: props.authType,
            currency: $getCurrency()
        })
        if (res.status) {
            window.location = res.data
        }
    }
}
</script>