<template>
    <div>
        <div v-if="!isMobile">
            <ClientOnly>
                <RecordTable v-if="payload.date_from" :api="moduleDeployment ? 'promotion/get-rebate-history-new' : 'promotion/get-rebate-history'" :payload="payload" :key="filterKey">
                    <template #head>
                        <th v-if="moduleDeployment" class="text-left">{{ $t('rebate_type') }}</th>
                        <th class="text-left">{{ $t('start_date') }}</th>
                        <th class="text-left">{{ $t('end_date') }}</th>
                        <th class="text-left">{{ $t('rebate_date') }}</th>
                        <th class="text-left">{{ $t('provider') }}</th>
                        <th class="text-left">{{ $t('total_valid_bet') }}</th>
                        <th class="text-left">{{ $t('total_promotion_valid_bet') }}</th>
                        <th class="text-left">{{ $t('total_eligible_valid_bet') }}</th>
                        <th class="text-left">{{ $t('rebate') }}</th>
                        <th class="text-left">{{ $t('rebate_amount') }}</th>
                        <th class="text-left">{{ $t('claimed_date') }}</th>
                        <th class="text-left">{{ $t('status') }}</th>
                    </template>
                    <template #body="{rows}">
                        <tr v-for="r in rows" :key="r.id">
                            <td v-if="moduleDeployment" class="capitalize">{{ r.rebate_type }}</td>
                            <td class="whitespace-nowrap">{{$UTCdateFormat( r.start_time) }}</td>
                            <td class="whitespace-nowrap">{{ $UTCdateFormat(r.end_time) }}</td>
                            <td class="whitespace-nowrap">{{ $UTCdateFormat(r.bonus_date) }}</td>
                            <td>{{ r.provider_name }}</td>
                            <td>{{ r.total_valid_turnover ? $fn(r.total_valid_turnover, 2) : '-' }}</td>
                            <td>{{ r.total_promo_turnover ? $fn(r.total_promo_turnover, 2) : '-' }}</td>
                            <td>{{ r.total_eligible_turnover ? $fn(r.total_eligible_turnover, 2) : -''}}</td>
                            <td>{{ r.rebate_rate ? $fn(r.rebate_rate, 2) : '-'}}</td>
                            <td>{{ r.rebate_amount ? $fn(r.rebate_amount, 2) : '-'}}</td>
                            <td>{{ r.transaction_date }}</td>
                            <td class="status-text" :class="r.status">{{ r.status ? $t(r.status) : $t('pending') }}</td>
                        </tr>
                    </template>
                </RecordTable>
            </ClientOnly>
        </div>
        <div v-else>
            <MobileStatementList :title="$t('rebate_history')" apiUrl="promotion/get-rebate-history-new" @back="backHandler">
                <template #list="{list}">
                    <div v-for="r in list" class="mb-6">
                        <div v-if="moduleDeployment" class="grid grid-cols-2 p-4 border-b items-center border-line">
                            <div class="text-xs">{{ $t('rebate_type') }}</div>
                            <div class="text-sm text-right capitalize">{{ r.rebate_type }}</div>
                        </div>
                        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
                            <div class="text-xs">{{ $t('start_date') }}</div>
                            <div class="text-sm text-right">{{ r.start_time }}</div>
                        </div>
                        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
                            <div class="text-xs">{{ $t('end_date') }}</div>
                            <div class="text-sm text-right">{{ r.end_time }}</div>
                        </div>
                        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
                            <div class="text-xs">{{ $t('rebate_date') }}</div>
                            <div class="text-sm text-right">{{ r.bonus_date }}</div>
                        </div>
                        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
                            <div class="text-xs">{{ $t('provider') }}</div>
                            <div class="text-sm text-right">{{ r.provider_name }}</div>
                        </div>
                        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
                            <div class="text-xs">{{ $t('total_valid_bet') }}</div>
                            <div class="text-sm text-right">{{ r.total_valid_turnover ? $fn(r.total_valid_turnover, 2) : '-' }}</div>
                        </div>
                        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
                            <div class="text-xs">{{ $t('total_promotion_valid_bet') }}</div>
                            <div class="text-sm text-right">{{ r.total_promo_turnover ? $fn(r.total_promo_turnover, 2) : '-' }}</div>
                        </div>
                        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
                            <div class="text-xs">{{ $t('total_eligible_valid_bet') }}</div>
                            <div class="text-sm text-right">{{ r.total_eligible_turnover ? $fn(r.total_eligible_turnover, 2) : -'' }}</div>
                        </div>
                        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
                            <div class="text-xs">{{ $t('rebate') }}</div>
                            <div class="text-sm text-right">{{ r.rebate_rate ? $fn(r.rebate_rate, 2) : '-' }}</div>
                        </div>
                        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
                            <div class="text-xs">{{ $t('rebate_amount') }}</div>
                            <div class="text-sm text-right">{{ r.rebate_amount ? $fn(r.rebate_amount, 2) : '-' }}</div>
                        </div>
                        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
                            <div class="text-xs">{{ $t('claimed_date') }}</div>
                            <div class="text-sm text-right">{{ r.transaction_date }}</div>
                        </div>
                        <div class="grid grid-cols-2 p-4 border-b items-center border-line">
                            <div class="text-xs">{{ $t('status') }}</div>
                            <div class="text-sm text-right status-text" :class="r.status">{{ r.status ? $t(r.status) : $t('pending') }}</div>
                        </div>
                    </div>
                </template>
            </MobileStatementList>
        </div>
    </div>
</template>

<script setup>
const config = useRuntimeConfig()
definePageMeta({
    middleware: ['auth']
})

const menuStore = useMenuStore()
const dashboardStore = useDashboardStore()
const watcher = watchEffect(() => {
	if(menuStore.ready) {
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

const { isMobile } = useDevice()

/* for desktop */
const startDate = inject('startDate')
const endDate = inject('endDate')

const userStore = useUserStore()
const payload = computed(() => {
    return {
        currency: userStore.data?.currency,
        date_from: startDate.value,
        date_to: endDate.value
    }
})

const filterKey = inject('filterKey')


/* for mobile */
const router = useRouter()
const localePath = useLocalePath()
const backHandler = ({startDate, endDate}) => {
    router.replace(`${localePath('/statement')}?startDate=${startDate}&endDate=${endDate}`)
}

const moduleDeployment = computed(() => {
    if (['champ191','gcwin99','aw8','finbet8','jolibet','jw8','wic11','nepal','nex8v2','siam66','uea8','wawin8','ime88','khalti88'].includes(config.public.MERCHANT) && config.public.ENV == 'production') {
        return true;
    }
    if (config.public.ENV != 'production') {
        return true;
    }
    return false;
})
</script>