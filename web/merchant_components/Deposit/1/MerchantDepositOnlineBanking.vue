<template>
    <div class="p-4" :class="{ 'md:p-0': !isMobile }">
        <div class="font-semibold">{{$t('bank_account')}}</div>
        <div class="mt-2">
            <div v-for="(channel, index) in channels" :key="channel.id" :class="{'mt-4': index != 0}">
                <DepositOnlineChannel :isExpanded="expandedChannel == index" @expand="expandedChannel = index" @select="selectChannel" :data="channel" />
            </div>
        </div>
        <div class="mt-6" v-if="selectedChannel">
            <div class="text-primary font-semibold hidden md:block">{{ $t('deposit_info') }}</div>
            <div class="mt-4 text-sm">
                <div>
                    <div>{{ $t('deposit_amount') }}</div>
                    <input class="mt-2 o-input mobile-big" type="number" v-model="depositAmount" @keydown="$filterAmountInput" step="any" inputmode="decimal" :placeholder="$t('minimum_deposit_amount', {amount: `${currency} ${minDeposit}`})" :disabled="requesting"/>
                    <div v-if="amountError" class="mt-1 _df_ErrMsg">{{ amountError }}</div>
                </div>
                <div class="mt-5" v-if="allowedPresetAmounts.length > 0">
                    <div>{{ $t('deposit_preset_amount') }}</div>
                    <div class="mt-2 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 md:gap-4">
                        <button :disabled="requesting" v-for="p in allowedPresetAmounts" :key="p"
                            class="border border-line rounded-[4rem] py-2 px-3 transition"
                            :class="depositAmount == p ? 'border-primary border-2': 'my-[1px]'"
                            @click="selectPresetAmount(p)"
                        >{{ $fn(p) }}</button>
                    </div>
                </div>
                <div class="hidden md:block mt-8">
                    <button v-if="!requesting" @click="requestDeposit" class="btn text-white text-sm !py-3 bg-main mx-auto !block uppercase shining slow deposit" style="width:200px;">{{ $t('submit') }}</button>
                    <Spinner v-else />
                </div>
            </div>
        </div>
        <div class="block md:hidden">
            <MobileSubmitFooter :loading="requesting" @submit="requestDeposit" :disabled="typeof amountError == 'string'" ctaClass="deposit" />
        </div>
    </div>
</template>

<script setup>
const { isMobile } = useDevice()
const currency = inject('currency')
const channels = inject('channels')

const expandedChannel = ref(-1)

const selectedChannel = ref()
provide('selectedChannel', selectedChannel)
const minDeposit = ref(50)
const maxDeposit = ref(2500)

const selectChannel = (e) => {
    /* if (e.id == selectedChannelId.value) {
        selectedChannelId.value = "-1"
    }
    else { */
        selectedChannel.value = e
        // selectedChannelId.value = e.id
        minDeposit.value = e.min_deposit
        maxDeposit.value = e.max_deposit
    // }
}

const presetAmounts = [50, 100, 200, 300, 400, 800, 1000, 1500, 2000, 2500]

const allowedPresetAmounts = computed(() => {
    if (!selectedChannel.value) {
        return presetAmounts
    }
    else {
        return presetAmounts.filter(p => p >= minDeposit.value && p <= maxDeposit.value)
    }
})

const depositAmount = ref()
const selectPresetAmount = (amount) => {
    depositAmount.value = amount
}

const amountError = ref('')
watch(depositAmount, () => {
    amountError.value = amountErrorCheck()
})

const {t} = useI18n()
const {$api, $fn, $trackEvent} = useNuxtApp()
const amountErrorCheck = () => {
    if (!depositAmount.value) {
        return t('error_required')
    }
    else if (depositAmount.value < minDeposit.value) {
        return t('error_min', {n: $fn(minDeposit.value, 2)})
    }
    else if (depositAmount.value > maxDeposit.value) {
        return t('error_max', {n: $fn(maxDeposit.value, 2)})
    }
    return null
}

const redirect_locale = useCookie('redirect_locale', {path: '/'});
const emit = defineEmits(['submit'])
const requesting = ref(false)
const requestDeposit = async () => {
    if (requesting.value) return 
    amountError.value = amountErrorCheck()
    if (amountError.value) return
    requesting.value = true
    const res = await $api('deposit/add-deposit', {
        amount: depositAmount.value,
        payment_type: selectedChannel.value.payment_type,
        bank_id: selectedChannel.value.id,
        pay_t: selectedChannel.value.payment_type,
        payment_code: selectedChannel.value.payment_code,
        payment_method: selectedChannel.value.payment_method || selectedChannel.value.payment_type,
        currency: currency.value
    })
    if (!res.status) {
        requesting.value = false
        emit('submit', res)
        return
    }

    $trackEvent('deposit', {
        currency: currency.value,
        value: depositAmount.value
    })

    if (res.data?.url) {
        try {
            redirect_locale.value = locale.value;
        }
        catch (err) {}
        window.location.href = res.data.url
    }
    else if (res.data?.data?.post_data) {
        const form = document.createElement("form");
        // form.setAttribute("target", "_blank");
        // form.setAttribute("id","pompayform");
        form.setAttribute("action",res.data.data.url);
        form.setAttribute("method","POST");
        for (const [key, value] of Object.entries(res.data.data.post_data)){
            let hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value || "");
            form.appendChild(hiddenField);
        }

        document.body.appendChild(form);
        form.submit();
        requesting.value = false
    }
    // emit('submit', true)
}
</script>