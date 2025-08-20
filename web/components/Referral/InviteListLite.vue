<template>
    <div>
        <div v-if="initBefore" class="pb-10 md:mb-0">
            <MobileScrollTable api="referral/get-referral-list" :payload="payload" @data="handleData">
                <template #body="{rows}">
                    <tr v-for="r in rows" :key="r.id">
                        <td class="text-left">
                            <div class="text-[12px] pt-1">{{ $t("username") }}</div>
                            <div class="text-[16px]"><b>{{ r.referee }}</b></div>
                            <div class="details text-[12px] pb-1 mt-1">
                                <p>{{ $t("registration_date") }}</p>
                                <p>{{ $t("target_deposit") }}</p>
                                <p>{{ $t("target_valid_bet") }}</p>
                            </div>
                        </td>
                        <td class="text-right">
                            <div></div>
                            <div class="flex justify-end status"><div :class="r.qualified_status == '1' ? 'qualified' : 'not-qualified'" class="text-white py-2 px-3 text-[12px]">{{ r.qualified_status == '1' ? $t("qualified") : $t("not_qualified") }}</div></div>
                            <div class="text-right mt-2">
                                <p>{{ $fds(r.register_date) || '-' }}</p>
                                <div class="flex justify-end mt-1"><img class="w-[16px]" :src="`${config.public.STATIC_ROOT}img/referral/${ r.deposit_status == '1' ? 'check' : 'cross'}.svg`" alt="status"></div>
                                <div class="flex justify-end mt-1"><img class="w-[16px]" :src="`${config.public.STATIC_ROOT}img/referral/${ r.bet_status == '1' ? 'check' : 'cross'}.svg`" alt="status"></div>
                            </div>
                        </td>
                    </tr>
                </template>
            </MobileScrollTable>
            <div class="total_table">
                <div class="total_table_content">
                    <div class="label">{{$t("total")}}</div>
                    <div class="text">{{ grandTotal }}</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice();
const config = useRuntimeConfig()
const { $fds } = useNuxtApp()
const props = defineProps({
    isShown: Boolean
})

const initBefore = ref(false)

watch(() => props.isShown, (shown) => {
    if (shown && !initBefore.value) {
        initBefore.value = true
    }

}, {immediate: true})

const userStore = useUserStore()
const startDate = inject('startDate')
const endDate = inject('endDate')
const InviteStatus = inject('InviteStatus')

const payload = computed(() => {
    return {
        register_from: startDate.value,
        register_to: endDate.value,
        qualified_status: InviteStatus.value
    }
})

const total = ref()
const grandTotal = ref()

const handleData = (data) => {
    if (data.status) {
        total.value = data.data.totalSummary.total
        grandTotal.value = data.data.totalSummary.grant_total
    }
}

const modalDetails = ref(false);
const modalDetailsList = ref({});
const openModalDetails = (e) => {
    modalDetailsList.value = e;
    modalDetails.value = true;
}
</script>