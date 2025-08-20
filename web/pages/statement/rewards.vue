<template>
    <div>
        <div v-if="!isMobile">
            <ClientOnly>
                <RecordTable v-if="payload.start_date" type="2" :modifier2="mod" api="diary/get-reward-redemption-history" :payload="payload" :key="filterKey" containerClass="statement-reward">
                </RecordTable>
            </ClientOnly>
        </div>
        <div v-else>
            <MobileStatementList isReward hidePresets :modifier2="mod" :title="$t('reward_history')" apiUrl="diary/get-reward-redemption-history" @back="backHandler">
                <template #list="{list}">
                    <div v-for="entry in list" class="mb-6">
                        <div v-for="property in entry" class="grid grid-cols-2 p-4 border-b items-center border-line get-reward-redemption-history-text">
                            <div class="text-xs">{{ property[0] }}</div>
                            <div class="text-sm text-right">{{ property[1] }}</div>
                        </div>
                    </div>
                </template>
            </MobileStatementList>
        </div>
    </div>
</template>

<script setup>
definePageMeta({
    middleware: ['auth']
})

const { t } = useI18n()

const mod = (e) => {
    if (category.value == 'spin' || category.value == 'verifyReward' || category.value == 'tournament') {
        
        return [
            ...e.filter((f,i) => ![2].includes(i) ),
            e[2] == 1 ? t('redeemed') : e[2] == 0 ? t('expired') : e[2]
        ]
    } else if (category.value == 'daily' || category.value == 'accumative' || category.value == 'period') {
        return [
            ...e.filter((f,i) => ![4].includes(i) ),
            e[4] == 1 ? t('redeemed') : e[4] == 0 ? t('expired') : e[4]
        ]
    }
    else {
        return [
            ...e
        ]
    }
}

const { isMobile } = useDevice()
   
/* for desktop */
const startDate = inject('startDate')
const endDate = inject('endDate')

const category = inject('rewardCategory')

const userStore = useUserStore()
const payload = computed(() => {
    return {
        currency: userStore.data?.currency,
        start_date: startDate.value,
        end_date: endDate.value,
        category: category.value
    }
})

const filterKey = inject('filterKey')

/* for mobile */
const router = useRouter()
const route = useRoute()
const localePath = useLocalePath()
const backHandler = ({startDate, endDate}) => {
    if (route.query.fromDeposit) {
        router.replace(localePath('/deposit'))
    }
    else {
        router.replace(`${localePath('/statement')}?startDate=${startDate}&endDate=${endDate}`)
    }
}
</script>