<template>
   <div class="grid xl:grid-cols-5 gap-6">
        <div class="xl:col-span-3">
            <div v-if="!isMobile" class="text-lg font-bold uppercase">{{ $t('id_verification') }}</div>  
            <MobileQuickNav v-else :title="$t('id_verification')" @back="backHandler"></MobileQuickNav>

            <DForm @submit="submitHandler" novalidate>
                <div :class="{'px-3': isMobile}">
                    <div class="mt-5 mb-5">
                        <div class="text-xs md:text-sm mb-2">{{ $t('name_id') }}</div>
                        <div v-if="loading" class="rounded skeleton h-8"></div>
                        <div v-else>
                            <input v-model="form.name_id" class="mobile-big o-input" type="text" :placeholder="$t('name_id')" disabled />
                            <DError class="mt-1" v-model="form.name_id" required maxlength="128" minlength="3" />
                        </div>
                    </div>
                    <div class="mb-5">
                        <div class="text-xs md:text-sm mb-2">{{ $t('number_id') }}</div>
                        <div v-if="loading" class="rounded skeleton h-8"></div>
                        <div v-else>
                            <input v-model="form.number_id" class="mobile-big o-input" type="text" :placeholder="$t('number_id')" :disabled="disabled"/>
                            <DError class="mt-1" v-model="form.number_id" required maxlength="100" />
                        </div>
                    </div>
                    <div class="mb-5">
                        <div class="text-xs md:text-sm mb-2">{{ $t('date_of_birth') }}</div>
                        <div v-if="loading" class="rounded skeleton h-8"></div>
                        <div v-else>
                            <DateInput v-model="form.dob" :disabled="disabled"/>
                            <DError class="mt-1" v-model="form.dob" required />
                        </div>
                    </div>
                    <div class="mb-5">
                        <div class="text-xs md:text-sm">{{ $t('upload_id_photo') }}</div>
                        <div class="grid sm:grid-cols-2 mt-2 gap-6">
                            <div class="text-center" id="img_front">
                                <PhotoDrop
                                    @input="(e) => fileHandler(e, 'front')"
                                    :defaultImage="disabled ? info?.front_path : ''"
                                    accept="image/png, image/jpg, image/jpeg"
                                    :disabled="disabled"
                                />
                                <div v-if="config.public.MERCHANT == '8mbets'" class="font-bold pt-3 text-xs md:text-sm">{{ $t('nid_front_side') }}</div>
                                <div v-else class="font-bold pt-3 text-xs md:text-sm">{{ $t('front') }}</div>
                                <!-- <DError v-if="!(!form.img_front && info.front_path)" v-model="form.img_front" required accept="image/png, image/jpg, image/jpeg" maxsize="10485760" target="#img_front" /> -->
                                <DError v-model="form.img_front" required accept="image/png, image/jpg, image/jpeg" maxsize="10485760" target="#img_front" />
                            </div>
                            <div class="text-center" id="img_back">
                                <PhotoDrop
                                    @input="(e) => fileHandler(e, 'back')"
                                    :defaultImage="disabled ? info?.back_path : ''"
                                    accept="image/png, image/jpg, image/jpeg"
                                    :disabled="disabled"
                                />    
                                <div v-if="['pesobet','peso88','peso2u','aw8','champ191','pikaclub','jolibet','jw8','wic11','majubaji','qmoinc','uea8'].includes(config.public.MERCHANT)" class="font-bold pt-3 text-xs md:text-sm">{{ $t('selfie_with_id') }}</div>                    
                                <div v-else-if="config.public.MERCHANT == '8mbets' || config.public.MERCHANT == 'fuji9'" class="font-bold pt-3 text-xs md:text-sm">{{ $t('selfie_holding_nid') }}</div>
                                <div v-else-if="config.public.MERCHANT == 'changwin9'" class="font-bold pt-3 text-xs md:text-sm">{{ $t('picture_with_card') }}</div>
                                <div v-else-if="config.public.MERCHANT == 'khalti88'" class="font-bold pt-3 text-xs md:text-sm">{{ $t('holding_an_id') }}</div>
                                <div v-else-if="config.public.MERCHANT == 'majubaji' && ['BDT'].includes(dashboardStore.data?.currency)" class="font-bold pt-3 text-xs md:text-sm">{{ $t('selfie_with_nid') }}</div>
                                <div v-else class="font-bold pt-3 text-xs md:text-sm">{{ $t('back_img') }}</div>
                                <!-- <DError v-if="!(!form.img_back && info.back_path)" v-model="form.img_back" required accept="image/png, image/jpg, image/jpeg" maxsize="10485760" target="#img_back" /> -->
                                <DError v-model="form.img_back" required accept="image/png, image/jpg, image/jpeg" maxsize="10485760" target="#img_back" />
                            </div>
                        </div>
                    </div>
                    <div v-if="!isMobile && info?.status != 'approved' && !disabled" class="flex mt-20 mb-10 gap-3">
                        <Spinner v-if="submitting" />
                        <button v-if="!submitting && !loading" type="submit" class="btn btn-id-verification !py-3 text-sm bg-main w-[200px] uppercase mx-auto merchant_text_color shining">{{ $t('submit') }}</button>
                    </div>
                    <div class="mt-10">
                        <div class="bg-info rounded-md py-4 px-5">
                            <div class="id-verification-take-note-text pb-1 text-xs md:text-sm">{{ $t('please_take_note') }}</div>
                            <ul class="list-decimal pl-3 text-[11px] md:text-sm">
                                <li>{{ $t('verification_hints_1') }}</li>
                                <li class="pt-1">{{ $t('verification_hints_2') }}</li>
                                <li class="pt-1">{{ $t('verification_hints_3') }}</li>
                            </ul>
                        </div>
                    </div>
                    <div class="mt-10 mb-10 md:mb-0" :class="(config.public.MERCHANT == '8mbets' || config.public.MERCHANT == 'fuji9') ? 'is8mbets' : ''">
                        <div class="text-xs md:text-sm">{{$t("example")}}</div>
                        <div class="flex items-center flex-wrap mt-2 gap-5 verification_img_box">
                            <div class="text-center kyc_example_image_box">
                                <div class="position-relative">
                                    <img class="kyc_example_image" :src="frontImageDisplay" alt="kyc_front_img">
                                </div>
                                <div v-if="config.public.MERCHANT == '8mbets' || config.public.MERCHANT == 'fuji9'" class="font-bold pt-3 text-xs md:text-sm">{{ $t('nid_front_side') }}</div>
                                <div v-else class="font-bold pt-3 text-xs md:text-sm">{{ $t('front') }}</div>
                            </div>
                            <div class="text-center kyc_example_image_box">
                                <div class="position-relative">
                                    <img class="kyc_example_image" :src="backImageDisplay" alt="kyc_back_img">
                                </div>                     
                                <div v-if="config.public.MERCHANT == 'peso88' || config.public.MERCHANT == 'pesobet'" class="font-bold pt-3 text-xs md:text-sm">{{ $t('selfie_with_id') }}</div>
                                <div v-else-if="config.public.MERCHANT == '8mbets' || config.public.MERCHANT == 'fuji9'" class="font-bold pt-3 text-xs md:text-sm">{{ $t('selfie_holding_nid') }}</div>
                                <div v-else-if="config.public.MERCHANT == 'changwin9'" class="font-bold pt-3 text-xs md:text-sm">{{ $t('picture_with_card') }}</div>
                                <div v-else-if="config.public.MERCHANT == 'khalti88'" class="font-bold pt-3 text-xs md:text-sm">{{ $t('holding_an_id') }}</div>
                                <div v-else-if="config.public.MERCHANT == 'majubaji' && ['BDT'].includes(dashboardStore.data?.currency)" class="font-bold pt-3 text-xs md:text-sm">{{ $t('selfie_with_nid') }}</div>
                                <div v-else class="font-bold pt-3 text-xs md:text-sm">{{ $t('back_img') }}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <MobileSubmitFooter :loading="submitting" v-if="isMobile && info?.status != 'approved' && !disabled" @submit="submitHandler"/>
            </DForm>
        </div>
        <StatusModal :show="showSubmitSuccess" @close="closeHandler" :cta="$t('okay')">
            <div>{{ $t('submitted_successful') }}</div>
            <div class="mx-auto mt-4" style="max-width: 370px;">{{ $t('id_verification_success') }}</div>
        </StatusModal>
        <StatusModal :success="false" :show="showRequestFailed" :cta="$t('chat_now')">
            <div>{{ $t('opps') }}</div>
            <div class="mt-4">
                <div>{{ $t('id_verification_failed') }}</div>
                <div>{{ $t('id_verification_contact_cs') }}</div>
            </div>
        </StatusModal>
        <StatusModal :show="showVerifySuccess" :cta="$t('okay')">
            <div>{{ $t('congratulations') }}</div>
            <div class="mx-auto mt-4" style="max-width: 370px;">{{ $t('id_verification_verified') }}</div>
        </StatusModal>
        <FullnameCheckModal />
    </div>
</template>

<script setup>
definePageMeta({
    layout: 'account',
    middleware: ['auth']
})

const config = useRuntimeConfig()
const { $api, $toast, $upload, $pub } = useNuxtApp()
const { t } = useI18n()
const { isMobile } = useDevice()
const { locale, locales } = useI18n()
const router = useRouter()
const localePath = useLocalePath()
const backHandler = () => {
    if (!window.history.state.back) {
        router.replace(localePath('/account'))
    }
    else {
        router.back()
    }
}

const form = ref({
    name_id : '',
    dob: '',
    number_id: '',
    img_front: '',
    img_back: ''
})

const showSubmitSuccess = ref(false)
const showRequestFailed =  ref(false)
const showVerifySuccess = ref(false)
const loading = ref(true)
const submitting = ref(false)

const fileHandler = (e, name) => {
    form.value[`img_${name}`] = e.map((f) => f.file)

    if (e.length < 1) {
        // when image is removed
        form.value[`img_${name}`] = ''
    }
}

const dashboardStore = useDashboardStore()
const info = ref()

const getInfo = async() => {
    loading.value = true
    const res = await $api('user/id-info', {})
    loading.value = false
    if(!res.status) {
        $toast(res.status, res.msg)
        return
    }

    if (res.data) {
        info.value = res.data
    }
}

const profile = computed(() => {
    if(dashboardStore.ready) {
        return dashboardStore.data.profile
    }
})

const finalValue = computed(() => {
    let res = {
        name_id : info.value?.id_name || profile.value?.name || '',
        number_id : info.value?.id_number || profile.value?.id_number || '',
        dob: info.value?.dob || profile.value?.dob || '',
        img_front: '',
        img_back: ''
    }
    return res
})

watch(() => finalValue.value, (v) => {
    form.value = v
}, {immediate: true})

const disabled = computed(() => {
    return submitting.value || ['pending', 'approved'].indexOf(info.value?.status) > -1
})

onMounted(() => {
    getInfo()
})

const submitHandler = async(e) => {
    if(!e.isValid) return
    let param = {
        name: form.value.name_id,
        number: form.value.number_id,
        dob: form.value.dob
    }
    submitting.value = true
    let is_v3 = false;
    if (dashboardStore.ready && dashboardStore.is_v3) {
        is_v3 = dashboardStore.is_v3;
    }
    
    // upload front img
    if (form.value.img_front.length > 0 && form.value.img_front[0] instanceof File) {
        let upload = is_v3 ? await $upload(form.value.img_front[0], 0) : await $upload(form.value.img_front[0], 1)
        if (!upload.status) {
            $toast(false, t("upload_failed"))
            submitting.value = false
            return
        }
        param.front_path = upload.data.key
    }

    // upload back img
    if (form.value.img_back.length > 0 && form.value.img_back[0] instanceof File) {
        let upload = is_v3 ? await $upload(form.value.img_back[0], 0) : await $upload(form.value.img_back[0], 1)
        if (!upload.status) {
            $toast(false, t("upload_failed"))
            submitting.value = false
            return
        }
        param.back_path = upload.data.key
    }

    const res = await $api('user/upload-id', param)
    // submitting.value = false

    if(!res.status) {
        showRequestFailed.value = true
        submitting.value = false
        return
    }
    showSubmitSuccess.value = true
    await dashboardStore.init(true)
    // router.replace(localePath('/profile'))
}

const closeHandler = () => {
    showSubmitSuccess.value = false
    router.replace(localePath('/profile'))
}

const frontImageDisplay = computed(() => {
    if (config.public.MERCHANT == '8mbets' && locales.value && locale.value) {
        var findCurrency = locales.value.find(e => e.code == locale.value)?.currency;
        if (findCurrency && findCurrency == 'NPR') {
            return $pub('/img/nfr_1.png');
        }
        return $pub('/img/kyc_1.jpg');
    }
    if (config.public.MERCHANT == 'fuji9') {
        return $pub('/img/fuji_kyc_1.jpg');
    }
    return $pub('/img/kyc_1.jpg');
    
})

const backImageDisplay = computed(() => {
    if (config.public.MERCHANT == '8mbets' && locales.value && locale.value) {
        var findCurrency = locales.value.find(e => e.code == locale.value)?.currency;
        if (findCurrency && findCurrency == 'NPR') {
            return $pub('/img/nfr_2.png');
        }
        return $pub('/img/kyc_2.jpg');
    }
    if (config.public.MERCHANT == 'changwin9') {
        return $pub('/img/kyc_back.png');
    }
    if (config.public.MERCHANT == 'fuji9') {
        return $pub('/img/fuji_kyc_2.jpg');
    }
    if (config.public.MERCHANT == 'majubaji' && dashboardStore.data.currency == 'BDT') {
        return $pub('/img/selfie_with_nid.png');
    }
    return $pub('/img/kyc_2.jpg');
    
})
</script>

<style scoped>
.kyc_example_image_box {
    width: calc(50% - 10px);
}

.kyc_example_image {
    width: 100%;
}

.is8mbets .kyc_example_image_box {
    width: unset;
    margin-right: 18px;
}

.is8mbets .kyc_example_image {
    width: unset;
    height: 145px;
}
@media (max-width: 767px) {
    .kyc_example_image_box {
        width: 150px;
    }

    .is8mbets .kyc_example_image_box {
        width: unset;
        margin-right: 10px;
    }

    .is8mbets .kyc_example_image {
        width: unset;
        height: 100px;
    }
}
</style>