<template>
  <div>
      <div v-if="!isMobile" class="state-adjustment">
          <ClientOnly>
              <RecordTable v-if="payload.date_from" api="deposit/get-adjustment-history" :payload="payload"
                  :key="filterKey">
                  <template #multiHead>
                      <tr>
                          <th class="border border-[--line]" rowspan="2">{{ $t('date') }}</th>
                          <th class="border border-[--line]" rowspan="2">{{ $t('reference_number') }}</th>
                          <th class="border border-[--line]" colspan="2">{{ $t('adjustment_type') }}</th>
                          <th class="border border-[--line]" rowspan="2">{{ $t('remark') }}</th>
                      </tr>
                      <tr>
                          <th class="border border-[--line]">{{ $t('adj_in') }}</th>
                          <th class="border border-[--line] !rounded-tr-none">{{ $t('adj_out') }}</th>
                      </tr>
                  </template>
                  <template #body="{ rows }">
                      <tr v-for="r in rows" :key="r.id" class="text-center">
                          <td class="whitespace-nowrap">{{ $fdl(r.created) || '-' }}</td>
                          <td>{{ r.id || '-' }}</td>
                          <td>{{ $fn(r.credit, 2) || "0.00" }}</td>
                          <td>{{ $fn(r.debit, 2) || "0.00" }}</td>
                          <td>{{ r.remarks || "-" }}</td>
                      </tr>
                  </template>
              </RecordTable>
          </ClientOnly>
      </div>
      <div v-else>
          <MobileStatementList hidePresets :title="$t('adjusment_record')" apiUrl="deposit/get-adjustment-history" @back="backHandler">
              <template #list="{ list }">
                  <div v-for="d in list" class="mb-4 border rounded-md bg-content-light">
                      <div class="m-4 pb-2 space-y-2 text-xs border-b border-[var(--line)]">
                          <div class="flex justify-start items-center gap-2">
                              <span>{{ $t('date') }}:</span>
                              <span>{{ $fdl(d.created) }}</span>
                          </div>
                          <div class="flex justify-start items-center gap-2">
                              <div>{{ $t('reference_number') }}:</div>
                              <div>{{ d.id }}</div>
                          </div>
                      </div>
                      <div class="m-4 pb-2 space-y-2 text-xs border-b border-[var(--line)]">
                          <div class="font-semibold">{{ $t('adjust_type') }}</div>
                          <div class="flex justify-start items-center gap-2">
                              <span>{{ $t('adjust_in') }}:</span>
                              <span>{{ $fn(d.credit, 2) || "0.00" }}</span>
                          </div>
                          <div class="flex justify-start items-center gap-2">
                              <span>{{ $t('adjust_out') }}:</span>
                              <span>{{ $fn(d.debit, 2) || "0.00" }}</span>
                          </div>
                      </div>
                      <div class="m-4 space-y-2 text-xs">
                          <div class="flex justify-between">
                              <span>{{ $t('remark') }}</span>
                              <span class="text-base font-semibold">{{ d.remarks || "-" }}</span>
                          </div>
                      </div>
                  </div>
              </template>
          </MobileStatementList>
      </div>
  </div>
</template>

<script setup>
const { isMobile } = useDevice();
const { $fdl, $fn } = useNuxtApp();
const dashboardStore = useDashboardStore();
definePageMeta({
  middleware: ['auth']
})

/* for desktop */
const startDate = inject('startDate')
const endDate = inject('endDate')

const userStore = useUserStore()
const payload = computed(() => {
  return {
      currency: userStore.data?.currency,
      date_from: startDate.value,
      date_to: endDate.value,
  }
})

const filterKey = inject('filterKey')

/* for mobile */
const router = useRouter()
const localePath = useLocalePath()
const backHandler = ({ startDate, endDate }) => {
  router.replace(`${localePath('/statement')}?startDate=${startDate}&endDate=${endDate}`)
}
</script>