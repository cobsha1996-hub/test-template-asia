<template>
    <div>
        <MobileQuickNav v-if="isMobile" :title="$t([1].includes(config.public?.TMPL_TYPE) && !['tasmama','jit99'].includes(config.public.MERCHANT) ? 'change_pin' : 'new_password')" @back="backHandler"></MobileQuickNav>
        <div class="change-pin p-4 md:mt-10" :class="{ 'md:p-0': !isMobile }">
            <DForm @submit="submitHandler" novalidate>
                <div class="mb-5">
                    <PasswordInput :onlyNumbers="ifNumber" :maxLengths="[1].includes(config.public?.TMPL_TYPE) && !['tasmama','jit99'].includes(config.public.MERCHANT) ? 6 : undefined" :placeholder="$t([1].includes(config.public?.TMPL_TYPE) && !['tasmama','jit99'].includes(config.public.MERCHANT) ? 'current_pin' : 'current_password')" v-model="form.current_pwd" selectClass="mobile-big input-light-content"></PasswordInput>
                    <DError v-if="ifNumber" v-model="form.current_pwd" required maxlength="6"/>
                    <DError v-else v-model="form.current_pwd" required minlength="6" maxlength="16" />
                </div>

                <div class="mb-2">
                    <PasswordInput :onlyNumbers="ifNumber" :maxLengths="[1].includes(config.public?.TMPL_TYPE) && !['tasmama','jit99'].includes(config.public.MERCHANT) ? 6 : undefined" :placeholder="$t([1].includes(config.public?.TMPL_TYPE) && !['tasmama','jit99'].includes(config.public.MERCHANT) ? 'new_pin' : 'new_password')" v-model="form.new_pwd" selectClass="mobile-big input-light-content"></PasswordInput>
                    <DError v-if="[1].includes(config.public?.TMPL_TYPE) && !['tasmama','jit99'].includes(config.public.MERCHANT)" v-model="form.new_pwd" required minlength="6" maxlength="6" :messages="{ minlength: $t('input_must_be_six_digit'), maxlength: $t('input_must_be_six_digit')}"/>
                    <DError v-else v-model="form.new_pwd" required validpassword minlength="6" maxlength="16" />
                </div>

                <div class="mb-5 flex items-center">
                    <Icon v-if="[1].includes(config.public?.TMPL_TYPE)" iconClass="icon-tooltip hint-svg-color"></Icon>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" class="hint-svg-color"><g data-name="Group 31744"><path data-name="Path 90909" d="M12.8 2.2A7.5 7.5 0 0 0 2.2 12.8 7.5 7.5 0 0 0 12.8 2.2Zm-5.3.762a1.318 1.318 0 1 1-1.318 1.315A1.32 1.32 0 0 1 7.5 2.959Zm1.875 8.789H5.566v-.879h.615V7.354H5.6v-.879h3.218v4.395h.557Z" fill="currentColor"/></g></svg>
                    <span v-if="[1].includes(config.public?.TMPL_TYPE) && !['tasmama','jit99'].includes(config.public.MERCHANT)" class="ml-2 text-xs md:text-sm hint-text-color">{{ $t('password_must_be_a_six_digit') }}</span>
                    <span v-else class="ml-2 text-xs md:text-sm hint-text-color">{{ $t('password_must_contain_between_number_characters_and_numbers', {min: "6", max: "16"}) }}</span>
                    
                </div>

                <div class="mb-20">
                    <PasswordInput :onlyNumbers="ifNumber" :maxLengths="[1].includes(config.public?.TMPL_TYPE) && !['tasmama','jit99'].includes(config.public.MERCHANT) ? 6 : undefined" :placeholder="$t([1].includes(config.public?.TMPL_TYPE) && !['tasmama','jit99'].includes(config.public.MERCHANT) ? 'confirm_new_pin' : 'confirm_new_password')" v-model="form.confirm_pwd" selectClass="mobile-big input-light-content"></PasswordInput>
                    <DError v-model="form.confirm_pwd" required :equalto="form.new_pwd" />
                </div>

                <div v-if="!isMobile">
                    <div v-if="!submitting" class="flex gap-3">
                        <NuxtLink :to="localePath('/profile')" class="btn cancel !py-3 text-sm w-full text-center">{{ $t('cancel') }}</NuxtLink>
                        <button type="submit" class="btn btn-password-change !py-3 text-sm bg-main w-full mx-auto merchant_text_color">{{ $t('submit') }}</button>
                    </div>
                    <Spinner v-else />
                </div>
                <MobileSubmitFooter :loading="submitting" v-else></MobileSubmitFooter>
            </DForm>
        </div>
    </div>
</template>

<script setup>
const { $api, $toast } = useNuxtApp()
const config = useRuntimeConfig()
const { isMobile } = useDevice()
const router = useRouter()
const localePath = useLocalePath()

definePageMeta({
    layout: 'account',
    middleware: ['auth']
})

const backHandler = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/account'))
    }
    else {
        router.back()
    }
}

const submitting = ref(false)
const form = ref({
    new_pwd: "",
    current_pwd: "",
    confirm_pwd: ""
})
const submitHandler = async(e) => {
    if(!e.isValid) return
    submitting.value = true
    const res = await $api('user/update-user-password', {
        current_password: form.value.current_pwd,
        new_password: form.value.new_pwd,
        confirm_new_password: form.value.confirm_pwd
    })

    submitting.value = false
    $toast(res.status, res.msg)
    if(res.status) {
        router.replace(localePath('/profile/security'))
    }
}

const ifNumber = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) && !['tasmama','jit99'].includes(config.public.MERCHANT)) {
        return true
    }
    return false
})
</script>
