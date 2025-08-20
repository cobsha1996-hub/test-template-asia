<template>
    <div>
        <div v-if="isInHouseMerchant">
            <RebateStaging />
        </div>
        <div v-else>
            <div v-if="!isMobile" class="text-lg font-bold uppercase">{{ $t('rebate') }}</div>
            <MobileQuickNav v-else :title="$t('rebate')" @back="backHandler"></MobileQuickNav>

            <div :class="{'px-4': isMobile}" class="text-sm">
                <div class="flex gap-2">
                    <div v-for="tab in tabs">
                        <div v-if="typeof showTabs == 'object' && Object.keys(showTabs).includes(tab.value)" class="py-3 px-1 sm:px-3 text-sm whitespace-nowrap tab-link rebate-tab-button uppercase cursor-pointer" :class="{'active': activeTab == tab.value}" @click="handleSelectedTab(tab.value)">{{tab.label}}</div>
                    </div>
                </div>
                <div class="mt-5 rounded-md rebate-holder">
                    <div class="flex justify-between items-center py-2 px-3 md:px-6">
                        <div class="text-[10px] md:text-sm font-medium">{{$t('total_pending_claim')}}:&ensp;
                            <span v-if="!loading" class="font-bold text-[10px] md:text-base">{{ userStore.data.currency }}&ensp;{{ $fn(rakeback.rebate_amount, 2) }}</span>
                            <div v-else class="skeleton align-middle w-[100px] h-[20px] inline-block"></div>
                        </div>
                        <button v-if="rakeback && rakeback.rebate_amount > 0" @click="cliamAllHandler" class="btn text-[10px] md:text-sm !p-0 !underline decoration-solid !flex items-center text-primary rebate-claim-all">
                            <span class="mr-2">{{ $t('claim_all') }}</span>
                            <Tooltip direction="topleft" :width="300"> {{ $t('claim_tooltip') }}</Tooltip>
                        </button>
                    </div> 
                </div>
                <div class="text-[10px] md:text-sm flex justify-between mt-5">
                    <div>
                        <span class="md:pr-2">{{ $t('last_updated') }}</span>
                        <span v-if="!loading" class="block md:inline-block">{{ $fs(rakeback.last_updated) }}</span>
                        <div v-else class="skeleton align-middle w-[60px] h-[20px] inline-block"></div>
                    </div>
                    <div class="text-right">
                        <span class="md:pr-2">{{ $t('last_claimed') }}</span>
                        <span v-if="!loading" class="block md:inline-block">{{ $fs(rakeback.last_claimed) }}</span>
                        <div v-else class="skeleton align-middle w-[60px] h-[20px] inline-block"></div>
                    </div>
                </div>
                <div class="mt-5">
                    <div v-if="isInHouseMerchant" class="overflow-x-auto">
                        <RecordTable api="promotion/get-rebate-claim-history-new" :payload="payload" :key="filterKey" :modifier3="updateRes">
                            <template #head>
                                <th class="text-left">{{ $t('start_date') }}</th>
                                <th class="text-left">{{ $t('end_date') }}</th>
                                <th class="text-left">{{ $t('rebate_date') }}</th>
                                <th class="text-left">{{ $t('provider') }}</th>
                                <th class="text-left">{{ $t('total_valid_bet') }}</th>
                                <th class="text-left">{{ $t('total_promotion_valid_bet') }}</th>
                                <th class="text-left">{{ $t('total_eligible_valid_bet') }}</th>
                                <th class="text-left">{{ $t('rebate_percent') }}</th>
                                <th class="text-left">{{ $t('rebate_amount') }}</th>
                                <th class="text-left">{{ $t('release_amount') }}</th>
                                <th class="text-left">{{ $t('remaining_time') }}</th>
                                <th class="text-left">{{ $t('action') }}</th>
                            </template>
                            <template #body="{rows}">
                                <tr v-for="r in rows" :key="r.id">
                                    <td>{{ $fs(r.start_time) }}</td>
                                    <td>{{ $fs(r.end_time) }}</td>
                                    <td>{{ $fs(r.bonus_date) }}</td>
                                    <td>{{ $fs(r.provider_name) }}</td>
                                    <td>{{ $fn(r.total_valid_turnover, 2) }}</td>
                                    <td>{{ $fn(r.total_promo_turnover, 2) }}</td>
                                    <td>{{ $fn(r.total_eligible_turnover, 2) }}</td>
                                    <td>{{ $fn(r.rebate_rate, 2) }}</td>
                                    <td>{{ $fn(r.rebate_amount, 2) }}</td>
                                    <td>{{ $fn(r.release_amount, 2) }}</td>
                                    <td v-if="['approved', 'expired'].indexOf(r.status) > -1">-</td>
                                    <td v-else v-html="processTime(toRaw(r))"></td>
                                    <td class="text-end"><div class="whitespace-nowrap"><button @click="claimHandler(toRaw(r))" :class="{'rebate-btn-approved rounded-md': r.status == 'approved', 'btn btn-primary': r.status == 'pending'}" class="!p-2"><span>{{ r.status == 'approved' ? $t('claimed') : r.status == 'expired' ? $t('expired') : $t('claim_now') }}</span></button></div></td>
                                </tr>
                            </template>
                        </RecordTable>
                    </div>
                    <div v-else class="overflow-x-auto">
                        <RecordTable api="promotion/get-rebate-claim-history" :payload="payload" :key="filterKey">
                            <template #head>
                                <th class="text-left">{{ $t('start_date') }}</th>
                                <th class="text-left">{{ $t('end_date') }}</th>
                                <th class="text-left">{{ $t('rebate_date') }}</th>
                                <th class="text-left">{{ $t('provider') }}</th>
                                <th class="text-left">{{ $t('total_valid_bet') }}</th>
                                <th class="text-left">{{ $t('total_promotion_valid_bet') }}</th>
                                <th class="text-left">{{ config.public.MERCHANT == 'won66npr' ? $t('total_turnover') : $t('total_eligible_valid_bet') }}</th>
                                <th class="text-left">{{ $t('rebate_percent') }}</th>
                                <th class="text-left">{{ $t('rebate_amount') }}</th>
                                <th class="text-left">{{ $t('release_amount') }}</th>
                                <th class="text-left">{{ $t('remaining_time') }}</th>
                                <th class="text-left">{{ $t('action') }}</th>
                            </template>
                            <template #body="{rows}">
                                <tr v-for="r in rows" :key="r.id">
                                    <td>{{ $fs(r.start_time) }}</td>
                                    <td>{{ $fs(r.end_time) }}</td>
                                    <td>{{ $fs(r.bonus_date) }}</td>
                                    <td>{{ $fs(r.provider_name) }}</td>
                                    <td>{{ $fn(r.total_valid_turnover, 2) }}</td>
                                    <td>{{ $fn(r.total_promo_turnover, 2) }}</td>
                                    <td>{{ $fn(r.total_eligible_turnover, 2) }}</td>
                                    <td>{{ $fn(r.rebate_rate, 2) }}</td>
                                    <td>{{ $fn(r.rebate_amount, 2) }}</td>
                                    <td>{{ $fn(r.release_amount, 2) }}</td>
                                    <td v-if="['approved', 'expired'].indexOf(r.status) > -1">-</td>
                                    <td v-else v-html="processTime(toRaw(r))"></td>
                                    <td><button @click="claimHandler(toRaw(r))" :class="{'approved': r.status == 'approved', 'expired': r.status == 'expired'}" class="btn text-[10px] md:text-sm !p-0 !underline decoration-solid !flex items-center">
                                        <span v-if="rakeback.rebate_amount > 0" class="mr-2">{{ r.status == 'approved' ? $t('claimed') : r.status == 'expired' ? $t('expired') : $t('claim_now') }}</span>
                                        <span v-else></span>
                                    </button></td>
                                </tr>
                            </template>
                        </RecordTable>
                    </div>
                </div>
                <div class="mt-10">
                    <div class="bg-info rounded-md py-4 px-5 text-sm tnc-holder" v-bind:class = "(!loadedDis)?'invisible':''">
                        <div class="rebate-disclaimer-text pb-1 text-xs md:text-sm">*&ensp;{{ $t('disclaimer') }}</div>
                        <div class="html-content-wrapper">
                            <div v-if="loadedDis" v-html="textDis"></div>
                            <div v-else>
                                <div class="skeleton h-6 rounded mb-4"></div>
                                <div class="skeleton h-6 rounded mb-4"></div>
                                <div class="skeleton h-6 rounded mb-4"></div>
                                <div class="skeleton h-6 rounded mb-4"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Modal :show="showClaimSuccess" containerClass="w-full">
                <div>
                    <button @click="showClaimSuccess = false" class="absolute top-4 right-4"><img src="~/assets/img/icons/close.svg" alt="close" class="w-4 h-4"></button>
                    <div class="text-center">
                        <div class="mt-4">
                            <div class="relative mx-auto" style="width:200px;height:200px">
                                <div class="absolute z-[10] top-5 left-20">
                                    <Lottie v-if="showClaimSuccess" file="star.json" :width="35" />
                                </div>
                                <div class="absolute z-[10] bottom-14 right-0">
                                    <Lottie v-if="showClaimSuccess" file="star.json" :width="50" />
                                </div>
                                <div class="absolute z-[10] bottom-5 left-4">
                                    <Lottie v-if="showClaimSuccess" file="star.json" :width="70" />
                                </div>
                                <div class="absolute z-[10] bottom-2 right-[-38px]">
                                    <Lottie v-if="showClaimSuccess" file="celebrate.json" :width="200" />
                                </div>
                                <img src="~/assets/img/stickers/gifts.png" width="160" class="absolute z-[2] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            </div>
                        </div>
                        <div>
                            <div class="font-bold pb-3">{{ $t('successful_claim') }}</div>
                            <div class="text-sm">{{ $t('successful_claims_desc') }}</div>
                        </div>
                        <div class="mt-4">
                            <button class="mt-8 btn merchant_text_color text-sm !py-3 bg-main mx-auto !block uppercase" style="min-width:200px;" @click="showClaimSuccess=false">{{ $t('okay') }}</button>
                        </div>
                    </div>
                </div>
            </Modal>

            <StatusModal :success="false" :cta="$t('okay')" :show="showClaimFailed" @close="showClaimFailed=false">
                <div>{{ $t('claim_failed') }}</div>
                <div class="mt-4"><div>{{ $t('please_try_again_tq') }}</div></div>
            </StatusModal>
        </div>
    </div>
</template>

<script setup>
import { getText } from '~/assets/js/cache';
const { t, locale } = useI18n()
const { $fs, $api, $toast } = useNuxtApp()
const config = useRuntimeConfig()
const { isMobile } = useDevice()
definePageMeta({
    layout: 'account',
    middleware: ['rebate-auth']

})

const activeTab = ref()
const showTabs = ref()

const tabs = [
    {
        value: 'daily',
        label: t('daily'),
    },
    {
        value: 'weekly',
        label: t('weekly'),
    },
    {
        value: 'monthly',
        label: t('monthly'),
    }
]

const isInHouseMerchant = computed(() => {
    if([1].includes(config.public?.TMPL_TYPE) || ['champ191','aw8','dis88','finbet8','gcwin99','goldbet888','jolibet','jw8','nepal','siam66','uea8','wawin8','ime88','khalti88','siam345','siam369','nex8v2','papua','jaya11','sanuk99'].includes(config.public.MERCHANT)) {
        return true 
    }
    return false
})

const dashboardStore = useDashboardStore()
const menuStore = useMenuStore()
const watcher = watchEffect(() => {
	if(!isInHouseMerchant.value && menuStore.ready) {
        if (typeof menuStore.data.rebate === 'undefined') {
            router.replace(localePath('/'))
        } else {
            if (dashboardStore.ready && menuStore.data.rebate[dashboardStore.data.currency] == '0') {
                router.replace(localePath('/'))
            }
        }
		watcher()
	}
}, {
    flush: 'post'
})

const router = useRouter()
const localePath = useLocalePath()
const backHandler = () => {
    if (!window.history.state.back) {
        if(isInHouseMerchant.value) {
            router.replace(localePath('/reward-center'))
        } else {
            router.replace(localePath('/account'))
        }
    }
    else {
        router.back()
    }
}

const showClaimSuccess = ref(false)
const showClaimFailed = ref(false)
const payload = ref({})
const filterKey = ref(0)
const userStore = useUserStore()

const processTime = (r) => {
    if (r.remaining_year && r.remaining_year > 0) {
        return `${r.remaining_year}&ensp;${t('year_s')}<br>${r.remaining_month}&ensp;${t('month_s')}<br>${r.remaining_day}&ensp;${t('day_s')}<br>${r.remaining_hour}&ensp;${t('hour_s')}<br>${r.remaining_minute}&ensp;${t('min_s')}`
    } else if (r.remaining_month && r.remaining_month > 0){
        return `${r.remaining_month}&ensp;${t('month_s')}<br>${r.remaining_day}&ensp;${t('day_s')}<br>${r.remaining_hour}&ensp;${t('hour_s')}<br>${r.remaining_minute}&ensp;${t('min_s')}`
    } else if (r.remaining_day && r.remaining_day > 0){
        return `${r.remaining_day}&ensp;${t('day_s')}<br>${r.remaining_hour}&ensp;${t('hour_s')}<br>${r.remaining_minute}&ensp;${t('min_s')}`
    } else if (r.remaining_hour && r.remaining_hour > 0){
        return `${r.remaining_hour}&ensp;${t('hour_s')}<br>${r.remaining_minute}&ensp;${t('min_s')}`
    } else if (r.remaining_minute && r.remaining_minute > 0){
        return `${r.remaining_minute}&ensp;${t('min_s')}`
    }
}

const loading = ref(true)
const claimHandler = async(r) => {
    if (r.status == 'approved' || r.status == 'expired') {
        return
    }
    loading.value = true
    const res = await $api('promotion/claim-rebate', {
        id: r.id
    })
    loading.value = false
    if (!res.status) {
        showClaimFailed.value = true
        return
    }
    showClaimSuccess.value = true
    await getRakeback()
    filterKey.value++
}

//claism all 
const cliamAllHandler = async () => {
    loading.value = true
    const res = await $api('promotion/claim-pending-rebate', {})
    loading.value = false
    if (!res.status) {
        showClaimFailed.value = true
        return
    }
    showClaimSuccess.value = true
    await getRakeback()
    filterKey.value++
}

const rakeback = ref()
const getRakeback = async () => {
    loading.value = true
    const res = await $api('promotion/pending-rebate',{})
    loading.value = false
    if (!res.status) {
        $toast(res.status, res.msg)
        return
    }
    rakeback.value = res.data
}
onMounted(() => {
    if(!isInHouseMerchant.value) {
        getRakeback()
    }
})

//disclaimer
const loadedDis = ref(false)
const textDis = ref('')
onMounted(async () => {
	try {
        const res = await getText(`${config.public.PUBLIC_FE_BUCKET}backend/${config.public.ENV}/${locale.value}/rebate_disclaimer.html`, `rebate-disclaimer_${locale.value}`)
		if (res.status) {
			textDis.value = res.data
			loadedDis.value = true
		}
	}
	catch(err) {
		console.log(err)
	}
})


const handleSelectedTab = (tab) =>{
    activeTab.value = tab
    filterKey.value++
}

const updateRes = (e) => {
    showTabs.value = e.data.item
    Object.keys(showTabs.value).includes(activeTab.value) ? activeTab.value = activeTab.value : activeTab.value = Object.keys(showTabs.value)[0]
    if(e.status && e.data){
        return e.data.item[activeTab.value]
    }
}

// const moduleDeployment = computed(() => {
//     if (['champ191'].includes(config.public.MERCHANT) && config.public.ENV == 'production') {
//         return true;
//     }
//     if (config.public.ENV != 'production') {
//         return true;
//     }
//     return false;
// })
</script>

<style scoped>
.rakeback-claim {
    color: var(--primary);
    cursor: pointer;
    white-space: nowrap;
}
.rakeback-claim.approved {
    color: #7C7C7C;
    pointer-events: none;
}
.rakeback-claim.expired {
    color: #E67676;
    pointer-events: none;
}
</style>

<style scoped>
    :deep(.o-input) {
        border: none;
        padding: 0;
    }
</style>