<template>
    <div class="w-full h-full overflow-y-scroll overflow-x-hidden md:overflow-hidden relative">
        <template v-if="!['mooveebet'].includes(config.public.MERCHANT)">
            <img class="reg_img_1" :src="$pub('/img/register/reg_img_1.png')" alt="reg_img_1">
            <img class="reg_img_2" :src="$pub('/img/register/reg_img_2.png')" alt="reg_img_2">
            <img class="reg_img_3" :src="$pub('/img/register/reg_img_3.png')" alt="reg_img_3">
        </template>
        <div class="grid relative max-w-[650px] mx-auto md:mt-8 mb-12 gap-6 register_signup">
            <div v-if="dashboardStore.ready" v-show="showTop" class="relative">
                <div class="grid transition-grid-border-bottom" :class="`grid-cols-${tabs.length}`">
                    <button v-for="(t,i) in tabs" :key="t" type="button" @click="selectedTypeIndex = i" class="transition py-4 text-sm" :class="{'text-primary' : selectedTypeIndex == i}">{{ $t(`${t}_signup`) }}</button>
                </div>
                <div class="h-[3px] bg-primary transition-all duration-300 absolute bottom-0" :style="typeIndicatorPosition"></div>
            </div>
            <div class="text-center grid gap-1 px-4">
                <div class="register_label">{{ $t('register_memo') }}</div>
                <div class="register_desc">{{ $t('register_memo_2') }}</div>
            </div>
            <div class="max-w-[450px] mx-auto w-full px-4">
                <MerchantFull v-if="selectedTypeIndex == 0" />
                <MerchantQuick v-if="selectedTypeIndex == 1" />
            <div class="rounded-[10px] my-4 overflow-hidden">
                    <div v-if="!isMobile">
                        <div v-if="!bannerStore.ready" class="skeleton w-full">
                            <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                        </div>
                        <div v-if="bannerStore.ready && banners.length > 0" class="relative overflow-hidden">
                            <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="3.2">
                                <template #default={card}>
                                    <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                                        <div style="width: 100%; padding-top: calc(100% / 3.2);"></div>
                                        <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id" :src="card.desktop_img" :alt="`banner_${card.id}`"/>
                                    </div>
                                </template>
                            </CardSlider>
                        </div>
                    </div>
                    <div v-if="isMobile">
                        <div v-if="!bannerStore.ready" class="skeleton w-full">
                                <div :style="{ width: '100%', paddingTop: `calc(100% / 3.2)` }"></div>
                        </div>
                        <div v-if="bannerStore.ready && banners.length > 0" class="w-full overflow-hidden">
                            <CardSlider :cards="banners" v-model="slide" :config="{maxDegree: 0, cardDistance: 0, maxScale: 0}" :aspectStyle="3.2">
                                <template #default={card}>
                                    <div @click="goBannerURL(card.link)" class="relative overflow-hidden" :class="card.link ? 'cursor-pointer' : ''">
                                        <div :style="{ width: '100%', paddingTop: `calc(100% / 3.2)` }"></div>
                                        <img class="pointer-events-none w-full absolute top-0 left-0" :key="card.id" :src="card.mobile_img" :alt="`banner_${card.id}`"/>
                                    </div>
                                </template>
                            </CardSlider>
                        </div>
                    </div>
            </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
const {$api,$toast} = useNuxtApp()
const {t} = useI18n()
const dashboardStore = useDashboardStore()
const tabs = computed(() => {
    if (dashboardStore.ready && dashboardStore.data?.quick_register_setting?.display) {
        return ['full', 'quick']
    }
    return []
})

const selectedTypeIndex = ref(0)
watch(() => tabs.value, (v) => {
    //check if got quick default setting
    if (v.indexOf('quick') > -1 && dashboardStore.ready && dashboardStore.data?.quick_register_setting?.default) {
        selectedTypeIndex.value = tabs.value.indexOf('quick')
    }
})

const typeIndicatorPosition = computed(() => {
    return {
        width: `${100 / tabs.value.length}%`, 
        left: `${selectedTypeIndex.value / tabs.value.length * 100}%`
    }
})

// Banner Section
const { isMobile } = useDevice();
const slide = ref(0);
const { locale } = useI18n()
const bannerStore = useBannerStore()
const banners = computed(() => {
    if (!bannerStore.ready) return []
    var bannerList = [];
    if (bannerStore.data?.[locale.value]?.signup) {
        var bannerPath = isMobile ? 'mobile_img' : 'desktop_img';
        for (let i = 0; i < bannerStore.data[locale.value].signup.length; i++) {
            if (bannerStore.data[locale.value].signup[i][bannerPath]) {
                bannerList.push(bannerStore.data[locale.value].signup[i]);
            }
        }
    }
    return bannerList;
})

const goBannerURL = (url) => {
    if (typeof url != 'string') {
        return
    }
    const now = Date.now()
    if (url.indexOf('?') > - 1) {
        url += `&qt=${now}`
    }
    else {
        url += `?qt=${now}`
    }
    if (url.indexOf('http') > -1) {
        window.open(url, '_blank');
    } else {
        window.open(`${window.location.origin}${url}`, '_blank');
    }
}
const showTop = ref(true)
const showTopToggle = (bool) => {
    showTop.value = bool
}
provide('showTopToggle', showTopToggle)
//handle affiliate
const refInput = ref('')
provide('refInput', refInput)
const isReferral = ref(false)
provide('isReferral', isReferral)
const toggleRef = () => {
    isReferral.value = !isReferral.value
}
provide('toggleRef',toggleRef)
const route = useRoute()
onMounted(() => {
    const aff = route.query.aff || route.query.ref || window.localStorage.getItem('aff') || ''
    if (aff) {
        refInput.value = aff
        localStorage.aff = aff
        isReferral.value = true
    }
})

//get register settings (follow api naming)
const displayInputs = ref(null)
provide('displayInputs', displayInputs)
const loading = ref(false)
const getSettings = async () => {
    if (!window.regSettings) {
        const res = await $api('register/get-regsier-setting', {})
        if (!res.status) {
            loading.value = false
            $toast(res.status, res.msg)
            return
        }
        window.regSettings = res
    }

    //show hide inputs
    if (window.regSettings.data) {
        let data = window.regSettings.data
        let obj = {}
        for (const [key, value] of Object.entries(data)) { 
            let tmp = {[key]: {}}
            for (let i = 0; i < value.length; i++) {
                tmp[key][value[i].name] = {
                    display: true,
                    required: value[i].type == 'force'
                }         
            }
            Object.assign(obj, tmp)
        }

        displayInputs.value = obj
    }
    loading.value = false
}
provide('getSettings', getSettings)

//get bank
const bankList = ref([])
provide('bankList', bankList)
const getBanks = async (currency) => {
    const res = await $api('user/get-bank-list', {
        currency
    })
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }

    let banks = [{text: t('please_select'), value: ''}, ...res.data.data.map(i => ({
        text: i.bank_name,
        value: i.id,
        type: i.type,
        verify: i.verify,
        branch_display: i.branch_display,
        max_bank_branch_number: i.max_bank_branch_number,
        min_bank_branch_number: i.min_bank_branch_number,
        bank_column_display: i.bank_column_display,
        bank_branch_required: i.bank_branch_required || '1',
        bank_branch_type: i.bank_branch_type || '',
    }))]

    bankList.value = banks
}
provide('getBanks', getBanks)
</script>

<style scoped>
    :deep(.referral_arrow) {
        width: 15px;
        margin-left: 10px;
        position: relative;
        transform: rotate(0deg);
        cursor: pointer;
        transition: all 0.3s;
    }
    :deep(.referral_arrow.close) {
        transform: rotate(180deg);
    }
</style>